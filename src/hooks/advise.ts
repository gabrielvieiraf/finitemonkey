import type { Env } from "../core/context.js";
import type { JsonObject } from "../core/parsed.js";
import type { HookEvent } from "./events.js";
import type { HookDecision, HookInput } from "./handlers.js";

export const ADVISE_ENV = "FINITEMONKEY_ADVISE";
export const ADVISE_GATE_BUDGET_MS = 30_000;

const NOTE_LIMIT = 700;
const SHOWN_LINES = 4;
const ON = new Set(["1", "true", "yes", "on"]);
const LEADING = /^(?:blocked|bloqueado|bloqueó):\s*/i;
const ADVISED_EVENTS: ReadonlySet<HookEvent> = new Set([
  "PreToolUse",
  "PostToolUse",
  "PostToolUseFailure",
  "Stop",
  "SubagentStop",
]);

export const adviseOn = (env: Env): boolean => ON.has((env[ADVISE_ENV] ?? "").toLowerCase());

export const advisesEvent = (event: HookEvent, env: Env): boolean => ADVISED_EVENTS.has(event) && adviseOn(env);

export const adviseOutput = (input: HookInput, decision: Extract<HookDecision, { kind: "block" }>): JsonObject => {
  const reason =
    decision.reason.length <= NOTE_LIMIT ? decision.reason : `${decision.reason.slice(0, NOTE_LIMIT - 1)}…`;
  const shown = reason.replace(LEADING, "").split("\n").slice(0, SHOWN_LINES).join(" ");
  const systemMessage = input.t("advise.human", { reason: shown });
  if (input.event === "Stop" || input.event === "SubagentStop") return { systemMessage };
  return {
    systemMessage,
    hookSpecificOutput: { hookEventName: input.event, additionalContext: input.t("advise.note", { reason }) },
  };
};
