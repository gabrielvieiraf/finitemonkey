import { basename, join } from "node:path";

import { toAbsolutePath } from "../../core/brand.js";
import type { Runtime } from "../../core/runtime.js";
import type { SecretFinding } from "../engine.js";

type StashRuntime = Pick<Runtime, "readText" | "appendText" | "mkdir" | "homeDir">;

const NAMED = /([A-Za-z_][A-Za-z0-9_]{2,63})\s*[=:]\s*["'`]?$/;
const LINE = /^([A-Z0-9_]+)='(.*)'$/;
const BEFORE_VALUE = 80;

export interface Stashed {
  readonly file: string;
  readonly names: readonly string[];
}

const nameFor = (prompt: string, finding: SecretFinding): string => {
  const before = prompt.slice(Math.max(0, finding.start - BEFORE_VALUE), finding.start);
  return (NAMED.exec(before)?.[1] ?? finding.ruleId.replace(/[^A-Za-z0-9]+/g, "_")).toUpperCase();
};

const takenIn = (text: string): Map<string, string> =>
  new Map(
    text.split("\n").flatMap((line): [string, string][] => {
      const match = LINE.exec(line);
      return match === null ? [] : [[match[1] ?? "", match[2] ?? ""]];
    }),
  );

const uniqueName = (taken: ReadonlyMap<string, string>, base: string, value: string): string => {
  let name = base;
  let count = 1;
  while (taken.has(name) && taken.get(name) !== value) name = `${base}_${String((count += 1))}`;
  return name;
};

export const stashPromptSecrets = (
  runtime: StashRuntime,
  cwd: string,
  prompt: string,
  findings: readonly SecretFinding[],
): Stashed | undefined => {
  const dir = toAbsolutePath(join(runtime.homeDir(), ".config", "finitemonkey", "secrets"));
  const file = toAbsolutePath(join(dir, `${basename(cwd) || "project"}.env`));
  if (!runtime.mkdir(dir).ok) return undefined;
  const existing = runtime.readText(file);
  const taken = takenIn(existing.ok ? existing.value : "");
  const names: string[] = [];
  let added = "";
  for (const finding of findings) {
    const value = prompt.slice(finding.start, finding.end).replace(/'/g, "");
    const name = uniqueName(taken, nameFor(prompt, finding), value);
    if (!taken.has(name)) {
      taken.set(name, value);
      added += `${name}='${value}'\n`;
    }
    names.push(name);
  }
  if (added !== "" && !runtime.appendText(file, added).ok) return undefined;
  return { file, names: [...new Set(names)] };
};
