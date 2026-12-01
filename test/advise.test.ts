import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import { gateBudget } from "../src/gate/hooks/common.js";
import { ADVISE_GATE_BUDGET_MS, adviseOn } from "../src/hooks/advise.js";
import { composeDecisions, DEFAULT_HANDLERS, type HookHandler } from "../src/hooks/handlers.js";
import { bash, hook, reasonOf, type TempRepo, tempRepo } from "./git-support.js";

const ADVISE = { FINITEMONKEY_ADVISE: "1" };

const blocker: HookHandler = () => ({
  kind: "block",
  reason: "blocked: `thing` is not allowed.\nrequires: ask first.\nnot enough: nothing was asked.",
  output: { decision: "block" },
});

const through = (event: "PreToolUse" | "PostToolUse" | "Stop" | "SubagentStop" | "UserPromptSubmit", env = {}) =>
  hook((input) => composeDecisions(input, [blocker]), event, tempRoot(), {}, undefined, env);

let repo: TempRepo | undefined;
before(() => {
  repo = tempRepo({ "README.md": "x\n", ".env": "KEY=value\n" });
});
after(() => {
  repo?.dispose();
});
const tempRoot = () => {
  assert.ok(repo);
  return repo.root;
};

const outputOf = (decision: Awaited<ReturnType<typeof through>>): Record<string, unknown> =>
  decision.kind === "allow" && decision.output !== undefined ? decision.output : {};

describe("advise mode switch", () => {
  it("is off unless asked for", () => {
    assert.equal(adviseOn({}), false);
    assert.equal(adviseOn({ FINITEMONKEY_ADVISE: "0" }), false);
    for (const value of ["1", "true", "YES", "on"]) assert.equal(adviseOn({ FINITEMONKEY_ADVISE: value }), true);
  });

  it("blocks as before when it is off", async () => {
    assert.equal((await through("PreToolUse")).kind, "block");
    assert.equal((await through("Stop")).kind, "block");
  });
});

describe("a guard that would block, in advise mode", () => {
  it("lets a tool call through with a line for the person and a note for the model", async () => {
    const decision = await through("PreToolUse", ADVISE);
    assert.equal(decision.kind, "allow");
    const out = outputOf(decision);
    assert.match(
      String(out["systemMessage"]),
      /^warning, nothing was blocked: `thing` is not allowed\. requires: ask first\./,
    );
    const specific = out["hookSpecificOutput"] as Record<string, unknown>;
    assert.equal(specific["hookEventName"], "PreToolUse");
    assert.match(String(specific["additionalContext"]), /did not block it/);
    assert.match(String(specific["additionalContext"]), /not enough: nothing was asked\./);
  });

  it("lets a stop through and shows the person what was flagged", async () => {
    for (const event of ["Stop", "SubagentStop"] as const) {
      const decision = await through(event, ADVISE);
      assert.equal(decision.kind, "allow");
      const out = outputOf(decision);
      assert.match(String(out["systemMessage"]), /nothing was blocked/);
      assert.equal(out["hookSpecificOutput"], undefined);
    }
  });

  it("leaves a reply to a prompt alone: pause, status and a stored key are not guards", async () => {
    assert.equal((await through("UserPromptSubmit", ADVISE)).kind, "block");
  });
});

describe("the real guards in advise mode", () => {
  it("lets a force push through with a warning that names it", async () => {
    const command = bash("git push --force origin main");
    const strict = await hook(
      (input) => composeDecisions(input, DEFAULT_HANDLERS.PreToolUse ?? []),
      "PreToolUse",
      tempRoot(),
      command,
    );
    assert.equal(strict.kind, "block");
    const advised = await hook(
      (input) => composeDecisions(input, DEFAULT_HANDLERS.PreToolUse ?? []),
      "PreToolUse",
      tempRoot(),
      command,
      undefined,
      ADVISE,
    );
    assert.equal(advised.kind, "allow");
    assert.match(String(outputOf(advised)["systemMessage"]), /git push --force/);
  });

  it("still holds a read of the secrets file, because a leaked key cannot be undone", async () => {
    const read = { tool_name: "Read", tool_input: { file_path: `${tempRoot()}/.env` } };
    const decision = await hook(
      (input) => composeDecisions(input, DEFAULT_HANDLERS.PreToolUse ?? []),
      "PreToolUse",
      tempRoot(),
      read,
      undefined,
      ADVISE,
    );
    assert.equal(decision.kind, "block");
    assert.notEqual(reasonOf(decision), "");
  });
});

describe("the Stop gate budget in advise mode", () => {
  const input = (env: Record<string, string>) => ({ env });

  it("is capped so an advisory gate does not cost minutes", () => {
    assert.ok(gateBudget(input({})) > ADVISE_GATE_BUDGET_MS);
    assert.equal(gateBudget(input(ADVISE)), ADVISE_GATE_BUDGET_MS);
  });

  it("never raises a smaller budget the person set", () => {
    assert.equal(gateBudget(input({ ...ADVISE, FINITEMONKEY_GATE_BUDGET_MS: "10000" })), 10_000);
  });
});
