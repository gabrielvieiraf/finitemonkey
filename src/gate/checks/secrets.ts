import { envHygiene, type HygieneProblem } from "../../creds/hygiene.js";
import { loadBaseline } from "../../findings/baseline.js";
import { secretsGateStatus } from "../../secrets/gate.js";
import { blocking, isWarning } from "../../secrets/rules/types.js";
import type { AcceptanceCheck } from "../../task/types.js";
import { readSession } from "../baseline.js";
import { type CheckOutcome, failed, type GateContext, note, passed, unverified } from "../types.js";

const MAX_LISTED = 10;
const EPOCH = "1970-01-01T00:00:00.000Z";

type SecretsGateContext = Pick<GateContext, "runtime" | "paths">;

const INCIDENT_WINDOW_MS = 24 * 60 * 60 * 1000;

const sinceOf = (ctx: SecretsGateContext): string => {
  const session = readSession(ctx.runtime, ctx.paths);
  const floor = new Date(Date.parse(ctx.runtime.now()) - INCIDENT_WINDOW_MS).toISOString();
  const started = session === undefined ? EPOCH : new Date(session.at).toISOString();
  return started > floor ? started : floor;
};

const envNote = (problem: HygieneProblem): ReturnType<typeof note> | undefined => {
  if (problem.kind === "unignored") return note("env.unignored", { file: problem.file });
  if (problem.kind === "public") return note("env.public", { name: problem.name, where: problem.where });
  return undefined;
};

const envNotes = (ctx: SecretsGateContext): readonly ReturnType<typeof note>[] =>
  envHygiene(ctx.runtime, ctx.paths.root, { full: false }).flatMap((problem) => {
    const found = envNote(problem);
    return found === undefined ? [] : [found];
  });

const grewNotes = (ctx: SecretsGateContext): readonly ReturnType<typeof note>[] => {
  const before = readSession(ctx.runtime, ctx.paths)?.findings;
  const now = loadBaseline(ctx.runtime, ctx.paths.root);
  if (before === undefined || !now.ok || now.value.entries.length <= before) return [];
  return [note("gate.findings.grew", { before, after: now.value.entries.length })];
};

export const secretsCheck = (_check: AcceptanceCheck, ctx: SecretsGateContext): CheckOutcome => {
  const status = secretsGateStatus(ctx.runtime, ctx.paths.root, sinceOf(ctx));
  if (!status.ok) return unverified("tool_missing", [note("gate.secrets.unavailable")]);
  const { findings, openIncidents } = status.value;
  const warnings = [
    ...grewNotes(ctx),
    ...findings
      .filter(isWarning)
      .slice(0, MAX_LISTED)
      .map((finding) => note("gate.secrets.warning", { file: finding.file, line: finding.line, rule: finding.ruleId })),
  ];
  const notes = [
    ...blocking(findings)
      .slice(0, MAX_LISTED)
      .map((finding) => note("gate.secrets.finding", { file: finding.file, line: finding.line, rule: finding.ruleId })),
    ...openIncidents
      .slice(0, MAX_LISTED)
      .map((incident) => note("gate.secrets.incident", { id: incident.id, state: incident.state })),
    ...envNotes(ctx).slice(0, MAX_LISTED),
  ];
  if (notes.length > 0) return failed([...notes, ...warnings]);
  return passed(warnings.length > 0 ? warnings : [note("gate.secrets.clean")]);
};
