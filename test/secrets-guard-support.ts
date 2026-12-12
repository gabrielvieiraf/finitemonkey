import assert from "node:assert/strict";

import { toAbsolutePath } from "../src/core/brand.js";
import type { Runtime } from "../src/core/runtime.js";
import { DEFAULT_HANDLERS } from "../src/hooks/handlers.js";
import { type HookOutcome, runHook } from "../src/hooks/runner.js";
import { createTranslator } from "../src/i18n/translate.js";
import { SAMPLES } from "./secret-samples.js";
import { fakeRuntime, stdinFrom } from "./support.js";

export const ROOT = toAbsolutePath("/home/ana/project");

export type Event = "PreToolUse" | "UserPromptSubmit" | "PostToolUse";

export const fire = (
  event: Event,
  body: Readonly<Record<string, unknown>>,
  runtime: Runtime = fakeRuntime(),
  env: Readonly<Record<string, string>> = {},
): Promise<HookOutcome> =>
  runHook(event, {
    stdin: stdinFrom(JSON.stringify({ hook_event_name: event, session_id: "s1", cwd: ROOT, ...body })),
    deadlineMs: 2000,
    handlers: DEFAULT_HANDLERS,
    cwd: ROOT,
    t: createTranslator("en"),
    startTimer: runtime.startTimer,
    runtime,
    env,
  });

export const tool = (name: string, input: Readonly<Record<string, unknown>>): Readonly<Record<string, unknown>> => ({
  tool_name: name,
  tool_input: input,
});

export const assertNoLeak = (outcome: HookOutcome): void => {
  for (const secret of Object.values(SAMPLES)) {
    assert.ok(!`${outcome.stdout}${outcome.stderr}`.includes(secret), "hook output leaked a secret");
  }
};
