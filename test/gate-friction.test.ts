import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { toAbsolutePath } from "../src/core/brand.js";
import type { ExecRequest } from "../src/core/runtime.js";
import { PLACEHOLDER } from "../src/gate/checks/placeholders.js";
import { secretsCheck } from "../src/gate/checks/secrets.js";
import { gitAt, TREE_HASH_TIMEOUT_MS, treeHash } from "../src/gate/git.js";
import {
  readSlowChecks,
  rememberDuration,
  skippedSeconds,
  SLOW_CHECK_MS,
  SLOW_CHECK_RETRY_SKIPS,
  slowKey,
} from "../src/gate/slow-checks.js";
import { recordIncident } from "../src/secrets/incidents.js";
import { fmPaths } from "../src/task/paths.js";
import { execResult, fakeRuntime, gitMissing } from "./support.js";

const ROOT = toAbsolutePath("/home/ana/project");
const PATHS = fmPaths(ROOT);

describe("placeholder markers", () => {
  it("flags a TODO or FIXME marker and a stub", () => {
    for (const line of [
      "// TODO: handle the empty case",
      "# FIXME later",
      'throw new Error("not implemented")',
      "raise NotImplementedError",
      "lorem ipsum dolor",
    ]) {
      assert.ok(PLACEHOLDER.test(line), line);
    }
  });

  it("lets the word todo through when it is not a marker", () => {
    for (const line of [
      'export type StepState = "done" | "current" | "todo" | "optional"',
      'const late = state === "todo" ? "text-soft" : "text-fg"',
      "const todo = []",
    ]) {
      assert.equal(PLACEHOLDER.test(line), false, line);
    }
  });
});

describe("slow checks at Stop", () => {
  const runtime = () => fakeRuntime();
  const key = slowKey("C1", "pnpm check:all");

  it("skips a check that took longer than the limit, then retries it after a few skips", () => {
    const fake = runtime();
    rememberDuration(fake, PATHS, key, SLOW_CHECK_MS + 1000, false);
    for (let skip = 0; skip < SLOW_CHECK_RETRY_SKIPS; skip += 1) {
      assert.equal(skippedSeconds(fake, PATHS, key), 61);
    }
    assert.equal(skippedSeconds(fake, PATHS, key), undefined);
  });

  it("skips a check that was cut off after the limit, and not one cut off early by the budget", () => {
    const fake = runtime();
    rememberDuration(fake, PATHS, key, 90_000, true);
    assert.equal(skippedSeconds(fake, PATHS, key), 90);
    const early = runtime();
    rememberDuration(early, PATHS, key, 5000, true);
    assert.equal(skippedSeconds(early, PATHS, key), undefined);
  });

  it("forgets a check that became fast", () => {
    const fake = runtime();
    rememberDuration(fake, PATHS, key, SLOW_CHECK_MS * 2, false);
    rememberDuration(fake, PATHS, key, 2000, false);
    assert.deepEqual(readSlowChecks(fake, PATHS), {});
    assert.equal(skippedSeconds(fake, PATHS, key), undefined);
  });

  it("never skips a check it has not seen run slowly", () => {
    assert.equal(skippedSeconds(runtime(), PATHS, key), undefined);
  });
});

describe("tree hash on a slow drive", () => {
  it("gives the diff behind the hash its own, longer timeout", () => {
    const seen: ExecRequest[] = [];
    const fake = fakeRuntime({
      exec: (request) => {
        seen.push(request);
        return execResult(0, "", "");
      },
    });
    treeHash(gitAt(fake, ROOT));
    const diff = seen.find((request) => request.args.includes("--binary"));
    assert.equal(diff?.timeoutMs, TREE_HASH_TIMEOUT_MS);
    assert.ok(
      seen
        .filter((request) => !request.args.includes("--binary"))
        .every((request) => request.timeoutMs < TREE_HASH_TIMEOUT_MS),
    );
  });
});

describe("secret incidents at Stop", () => {
  const git = (args: readonly string[]) =>
    args[0] === "diff" || args[0] === "ls-files" ? { found: true, ok: true, stdout: "" } : gitMissing;
  const check = { id: "secrets", kind: "secrets" } as const;

  it("holds a stop for an incident opened in the last day and lets an old one pass", () => {
    const opened = fakeRuntime({ git, now: "2026-11-01T10:00:00.000Z" });
    recordIncident(
      opened,
      ROOT,
      {
        rule: "generic-api-key",
        fingerprint: "ab",
        where: "tool-output:Bash:4",
        source: "tool-output",
        state: "aberto",
      },
      "finitemonkey",
    );
    const sameDay = { ...opened, now: () => "2026-11-01T18:00:00.000Z" };
    const weeks = { ...opened, now: () => "2026-11-20T10:00:00.000Z" };
    assert.equal(secretsCheck(check, { runtime: sameDay, paths: PATHS }).status, "failed");
    assert.equal(secretsCheck(check, { runtime: weeks, paths: PATHS }).status, "passed");
  });
});
