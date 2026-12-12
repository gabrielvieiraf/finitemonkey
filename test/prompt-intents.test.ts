import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";

import { statusPrompt } from "../src/gate/hooks/status-prompt.js";
import { pausedFor } from "../src/policy/pause.js";
import { pausePrompt, wantsOff } from "../src/policy/pause-hooks.js";
import { fmPaths } from "../src/task/paths.js";
import { hook, runtime, SESSION, type TempRepo, tempRepo } from "./git-support.js";

describe("what a prompt says about pausing the gate", () => {
  it("reads a pause in plain words", () => {
    for (const prompt of [
      "faz tudo ai fodase o finetmonkey",
      "desativa esses hooks e vamos",
      "ignora o gate e faz logo",
      "chega de trava, desliga o plugin",
      "n quero mais ouvir falar do gate",
      "disable the hooks please",
    ]) {
      assert.equal(wantsOff(prompt), true, prompt);
    }
  });

  it("reads a resume in plain words", () => {
    for (const prompt of ["liga o plugin de volta", "ativa o gate de novo", "enable the hooks"]) {
      assert.equal(wantsOff(prompt), false, prompt);
    }
  });

  it("leaves ordinary requests alone", () => {
    for (const prompt of [
      "cria a tela de login",
      "roda os testes sem o gate do CI",
      "o hook falhou, explica o erro",
      "e ai",
    ]) {
      assert.equal(wantsOff(prompt), undefined, prompt);
    }
  });

  it("does not read a long message or a session summary as an order", () => {
    const long = `${"x ".repeat(200)} fodase o plugin`;
    assert.equal(wantsOff(long), undefined);
    assert.equal(wantsOff("This session is being continued from a previous conversation: ignora o gate"), undefined);
  });

  it("keeps the exact commands working", () => {
    assert.equal(wantsOff("fm off"), true);
    assert.equal(wantsOff("  FM ON "), false);
  });
});

describe("a pause in plain words", () => {
  let repo: TempRepo | undefined;
  before(() => {
    repo = tempRepo();
  });
  after(() => {
    repo?.dispose();
  });

  it("pauses this session and lets the request through to the model", async () => {
    assert.ok(repo);
    const decision = await hook(pausePrompt, "UserPromptSubmit", repo.root, { prompt: "faz tudo, fodase o plugin" });
    assert.equal(decision.kind, "allow");
    assert.ok(pausedFor(runtime, fmPaths(repo.root), SESSION));
    assert.equal(pausedFor(runtime, fmPaths(repo.root), "another-session"), undefined);
  });

  it("resumes when the person asks", async () => {
    assert.ok(repo);
    const decision = await hook(pausePrompt, "UserPromptSubmit", repo.root, { prompt: "liga o plugin de volta" });
    assert.equal(decision.kind, "allow");
    assert.equal(pausedFor(runtime, fmPaths(repo.root), SESSION), undefined);
  });
});

const MINUTE = 60_000;
const entry = (kind: string, agoMs: number): string =>
  JSON.stringify({
    at: new Date(Date.parse(runtime.now()) - agoMs).toISOString(),
    session: SESSION,
    turn: 1,
    kind,
    tool: "Bash",
  });

describe("a status question answered without the model", () => {
  let repo: TempRepo | undefined;
  before(() => {
    repo = tempRepo({
      "README.md": "x\n",
      ".fm/signals.jsonl": `${[
        entry("prompt", 12 * MINUTE),
        entry("run", 10 * MINUTE),
        entry("run", 8 * MINUTE),
        entry("edit", 7 * MINUTE),
        entry("error", 6 * MINUTE),
        entry("run", 2 * MINUTE),
      ].join("\n")}\n`,
    });
  });
  after(() => {
    repo?.dispose();
  });

  it("counts what happened since the last request", async () => {
    assert.ok(repo);
    const decision = await hook(statusPrompt, "UserPromptSubmit", repo.root, { prompt: "e ai" });
    assert.equal(decision.kind, "allow");
    const text = JSON.stringify(decision.output);
    assert.match(text, /12 min/);
    assert.match(text, /3 commands, 1 edits, 1 errors/);
    assert.match(text, /120 s/);
  });

  it("sends the question on with the facts and an instruction to answer in two lines", async () => {
    assert.ok(repo);
    const decision = await hook(statusPrompt, "UserPromptSubmit", repo.root, { prompt: "como ta" });
    assert.equal(decision.kind, "allow");
    const output = decision.output;
    assert.match(String(output?.["systemMessage"]), /^finitemonkey: since your last request/);
    assert.match(JSON.stringify(output?.["hookSpecificOutput"]), /Answer in two lines/);
    assert.match(JSON.stringify(output?.["hookSpecificOutput"]), /UserPromptSubmit/);
  });

  it("never blocks the short ways of asking", async () => {
    assert.ok(repo);
    for (const prompt of ["ta e ai mano", "como ta", "terminou?", "status"]) {
      const decision = await hook(statusPrompt, "UserPromptSubmit", repo.root, { prompt });
      assert.equal(decision.kind, "allow", prompt);
      assert.notEqual(decision.output, undefined, prompt);
    }
  });

  it("leaves a real request and a long message to the model", async () => {
    assert.ok(repo);
    for (const prompt of ["e ai, cria a tela de login com tres colunas e um filtro por data", "cria a tela"]) {
      const decision = await hook(statusPrompt, "UserPromptSubmit", repo.root, { prompt });
      assert.equal(decision.kind, "allow", prompt);
    }
  });

  it("stays out of the way when nothing was recorded for the session", async () => {
    const empty = tempRepo();
    try {
      const decision = await hook(statusPrompt, "UserPromptSubmit", empty.root, { prompt: "e ai" });
      assert.equal(decision.kind, "allow");
    } finally {
      empty.dispose();
    }
  });
});
