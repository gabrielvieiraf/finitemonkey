import { comesFromPerson } from "../../guards/release/markers.js";
import { textField } from "../../hooks/fields.js";
import type { HookHandler } from "../../hooks/handlers.js";
import { readEntries, type SignalEntry, signalFiles } from "../../signals/store.js";
import { allowWith, contextOutput, human, projectPaths } from "./common.js";

const ASK =
  /^\s*(?:ta\s+)?(?:e\s+a[ií]|como\s+(?:t[aá]|est[aá]|anda)|terminou|j[aá]\s+(?:acabou|terminou|foi)|status)\b[^\n]{0,40}$/i;
const MAX_ASK_CHARS = 60;
const MS_PER_MINUTE = 60_000;
const MS_PER_SECOND = 1000;

const countOf = (rows: readonly SignalEntry[], kind: SignalEntry["kind"]): string =>
  String(rows.filter((row) => row.kind === kind).length);

export const statusPrompt: HookHandler = (input) => {
  const prompt = textField(input.payload.raw, "prompt", "prompt_text") ?? "";
  if (prompt.length > MAX_ASK_CHARS || !ASK.test(prompt) || !comesFromPerson(prompt)) return { kind: "allow" };
  const paths = projectPaths(input);
  const sessionId = input.payload.sessionId;
  if (paths === undefined || sessionId === undefined) return { kind: "allow" };
  const rows = readEntries(input.runtime, signalFiles(paths)).filter((row) => row.session === sessionId);
  const asked = rows.filter((row) => row.kind === "prompt").at(-1);
  if (asked === undefined) return { kind: "allow" };
  const after = rows.filter((row) => row.at > asked.at && row.kind !== "prompt");
  const now = Date.parse(input.runtime.now());
  const lastAt = Math.max(Date.parse(asked.at), ...after.map((row) => Date.parse(row.at)));
  const facts = input.t("status.quick", {
    mins: String(Math.max(0, Math.round((now - Date.parse(asked.at)) / MS_PER_MINUTE))),
    runs: countOf(after, "run"),
    edits: countOf(after, "edit"),
    errors: countOf(after, "error"),
    idle: String(Math.max(0, Math.round((now - lastAt) / MS_PER_SECOND))),
  });
  return allowWith(contextOutput("UserPromptSubmit", input.t("status.context", { facts }), human(facts)));
};
