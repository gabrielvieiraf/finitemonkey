import { optionalString } from "../../core/parsed.js";
import type { HookDecision, HookHandler, HookInput } from "../../hooks/handlers.js";
import { acceptedFingerprints, EMPTY_BASELINE, loadBaseline } from "../baseline.js";
import { scanText, type SecretFinding } from "../engine.js";
import { type IncidentDraft, recordIncident } from "../incidents.js";
import { CREDENTIAL_RULES } from "../rules/catalog.js";
import { describeFindings, lineWhere } from "./describe.js";
import { stashPromptSecrets } from "./stash.js";
import { stringLeaves, toolName } from "./tool-input.js";

export const HOOK_ACTOR = "finitemonkey";

const liveFindings = (input: HookInput, texts: readonly string[]): readonly SecretFinding[] => {
  const baseline = loadBaseline(input.runtime, input.cwd);
  const accepted = acceptedFingerprints(baseline.ok ? baseline.value : EMPTY_BASELINE, input.runtime.now());
  return texts
    .flatMap((text) => scanText(text, { rules: CREDENTIAL_RULES }))
    .filter((finding) => !accepted.has(finding.fingerprint));
};

const record = (
  input: HookInput,
  findings: readonly SecretFinding[],
  draft: Omit<IncidentDraft, "rule" | "fingerprint" | "where">,
  where: string,
): string => {
  const ids = findings.map((finding) => {
    const saved = recordIncident(
      input.runtime,
      input.cwd,
      { ...draft, rule: finding.ruleId, fingerprint: finding.fingerprint, where: `${where}:${String(finding.line)}` },
      HOOK_ACTOR,
    );
    return saved.ok ? saved.value.id : input.t("secrets.incident.unsaved", { detail: saved.error });
  });
  return [...new Set(ids)].join(", ");
};

export const PROMPT_MODE_ENV = "FINITEMONKEY_SECRETS_PROMPT";

const proceeds = (note: string, context: string): HookDecision => ({
  kind: "allow",
  output: {
    systemMessage: `finitemonkey: ${note}`,
    hookSpecificOutput: { hookEventName: "UserPromptSubmit", additionalContext: context },
  },
});

export const secretsUserPromptSubmit: HookHandler = (input): HookDecision => {
  const prompt = optionalString(input.payload.raw, "prompt") ?? "";
  const findings = liveFindings(input, [prompt]);
  if (findings.length === 0) return { kind: "allow" };
  const strict = input.env[PROMPT_MODE_ENV] === "block";
  const stashed = stashPromptSecrets(input.runtime, input.cwd, prompt, findings);
  if (stashed !== undefined) {
    const params = { names: stashed.names.join(", "), file: stashed.file };
    return strict
      ? { kind: "block", reason: input.t("secrets.prompt.stashed", params) }
      : proceeds(input.t("secrets.prompt.kept_note", params), input.t("secrets.prompt.kept_context", params));
  }
  const incident = record(input, findings, { source: "prompt", state: "exposicao-local" }, "prompt");
  const items = findings.map((finding) => ({ ruleId: finding.ruleId, where: lineWhere(input.t, finding) }));
  const found = describeFindings(input.t, items);
  if (strict) return { kind: "block", reason: input.t("secrets.block.prompt", { found, incident }) };
  const exposed = input.t("secrets.prompt.exposed_context", { found, incident });
  return proceeds(exposed, exposed);
};

export const secretsPostToolUse: HookHandler = (input): HookDecision => {
  const findings = liveFindings(input, stringLeaves(input.payload.raw["tool_response"]));
  if (findings.length === 0) return { kind: "allow" };
  const tool = toolName(input.payload) || "tool";
  const incident = record(input, findings, { source: "tool-output", state: "aberto" }, `tool-output:${tool}`);
  const items = findings.map((finding) => ({ ruleId: finding.ruleId, where: lineWhere(input.t, finding) }));
  const context = input.t("secrets.post.context", { tool, found: describeFindings(input.t, items), incident });
  return {
    kind: "allow",
    output: { hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: context } },
  };
};
