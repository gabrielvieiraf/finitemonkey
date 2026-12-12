import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { toAbsolutePath } from "../src/core/brand.js";
import { listIncidents } from "../src/secrets/incidents.js";
import { SAMPLES } from "./secret-samples.js";
import { assertNoLeak, fire, ROOT } from "./secrets-guard-support.js";
import { fakeRuntime } from "./support.js";

describe("UserPromptSubmit secrets guard", () => {
  const STASH = "/home/test/.config/finitemonkey/secrets/project.env";
  const STRICT = { FINITEMONKEY_SECRETS_PROMPT: "block" } as const;

  it("stores a pasted key outside the project and lets the request through, naming only the variable", async () => {
    const runtime = fakeRuntime();
    const prompt = `please deploy\nANTHROPIC_API_KEY=${SAMPLES.anthropic} thanks`;
    const outcome = await fire("UserPromptSubmit", { prompt }, runtime);
    assert.equal(outcome.verdict, "allow");
    assert.equal(outcome.exitCode, 0);
    assert.match(outcome.stdout, /ANTHROPIC_API_KEY/);
    assert.match(outcome.stdout, /\.config[\\/]+finitemonkey[\\/]+secrets[\\/]+project\.env/);
    assert.match(outcome.stdout, /additionalContext/);
    assert.match(outcome.stdout, /Use only the variable name/);
    assertNoLeak(outcome);
    const stored = runtime.readText(toAbsolutePath(STASH));
    assert.ok(stored.ok);
    assert.equal(stored.value, `ANTHROPIC_API_KEY='${SAMPLES.anthropic}'\n`);
    assert.equal(listIncidents(runtime, ROOT).length, 0);
  });

  it("in strict mode stores the key, blocks the prompt and opens no incident", async () => {
    const runtime = fakeRuntime();
    const prompt = `please deploy\nANTHROPIC_API_KEY=${SAMPLES.anthropic} thanks`;
    const outcome = await fire("UserPromptSubmit", { prompt }, runtime, STRICT);
    assert.equal(outcome.verdict, "block");
    assert.match(outcome.stderr, /ANTHROPIC_API_KEY/);
    assert.match(outcome.stderr, /\.config[\\/]+finitemonkey[\\/]+secrets[\\/]+project\.env/);
    assertNoLeak(outcome);
    const stored = runtime.readText(toAbsolutePath(STASH));
    assert.ok(stored.ok);
    assert.equal(stored.value, `ANTHROPIC_API_KEY='${SAMPLES.anthropic}'\n`);
    assert.equal(listIncidents(runtime, ROOT).length, 0);
  });

  it("keeps a second key under its own name and does not store the same one twice", async () => {
    const runtime = fakeRuntime();
    const prompt = `TOKEN=${SAMPLES.anthropic}\nTOKEN=${SAMPLES.githubPat}\nTOKEN=${SAMPLES.anthropic}`;
    await fire("UserPromptSubmit", { prompt }, runtime);
    const stored = runtime.readText(toAbsolutePath("/home/test/.config/finitemonkey/secrets/project.env"));
    assert.ok(stored.ok);
    assert.deepEqual(
      stored.value
        .trim()
        .split("\n")
        .map((line) => line.split("=")[0]),
      ["TOKEN", "TOKEN_2"],
    );
  });

  it("opens a local exposure incident and still lets the request through when the key cannot be stored", async () => {
    const runtime = { ...fakeRuntime(), mkdir: () => ({ ok: false, error: "EACCES" }) as const };
    const prompt = `please deploy\nuse this key ${SAMPLES.anthropic} thanks`;
    const outcome = await fire("UserPromptSubmit", { prompt }, runtime);
    assert.equal(outcome.verdict, "allow");
    assert.match(outcome.stdout, /could not be stored outside the project/);
    assert.match(outcome.stdout, /anthropic-api-key at line 2, column 14/);
    assertNoLeak(outcome);
    const incident = listIncidents(runtime, ROOT).at(0);
    assert.ok(incident !== undefined);
    assert.equal(incident.state, "exposicao-local");
    assert.equal(incident.source, "prompt");
    assert.match(outcome.stdout, new RegExp(incident.id));
  });

  it("in strict mode falls back to a local exposure incident and blocks when the key cannot be stored", async () => {
    const runtime = { ...fakeRuntime(), mkdir: () => ({ ok: false, error: "EACCES" }) as const };
    const prompt = `please deploy\nuse this key ${SAMPLES.anthropic} thanks`;
    const outcome = await fire("UserPromptSubmit", { prompt }, runtime, STRICT);
    assert.equal(outcome.verdict, "block");
    assert.match(outcome.stderr, /not sent to the model/);
    assert.match(outcome.stderr, /anthropic-api-key at line 2, column 14/);
    assert.match(outcome.stderr, /rotate it/);
    assert.match(outcome.stderr, /put it in \.env/);
    assert.match(outcome.stderr, /Never paste keys/);
    assertNoLeak(outcome);
    const incident = listIncidents(runtime, ROOT).at(0);
    assert.ok(incident !== undefined);
    assert.equal(incident.state, "exposicao-local");
    assert.equal(incident.source, "prompt");
    assert.match(outcome.stderr, new RegExp(incident.id));
  });

  const passing = [
    "my .env has ASAAS_API_KEY=$aact_YOUR_KEY_HERE, why does it fail?",
    "set const key = process.env.ENCRYPTION_KEY ?? '0000' as a fallback?",
    "the token is in GITHUB_TOKEN, please use it",
  ] as const;
  for (const prompt of passing) {
    it(`lets "${prompt.slice(0, 30)}..." through`, async () => {
      assert.equal((await fire("UserPromptSubmit", { prompt })).verdict, "allow");
    });
  }
});
