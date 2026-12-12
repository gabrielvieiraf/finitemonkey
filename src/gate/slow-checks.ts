import { dirname } from "node:path";

import { toAbsolutePath } from "../core/brand.js";
import { isRecord } from "../core/parsed.js";
import type { Runtime } from "../core/runtime.js";
import type { FmPaths } from "../task/paths.js";
import { readJsonFile, writeJsonFile } from "../task/state.js";

export const SLOW_CHECK_MS = 60_000;
export const SLOW_CHECK_RETRY_SKIPS = 5;
const SLOW_FILE = "slow-checks.json";

export interface SlowEntry {
  readonly ms: number;
  readonly skips: number;
}

type SlowRuntime = Pick<Runtime, "readText" | "writeText" | "mkdir">;

export const slowKey = (checkId: string, run: string): string => `${checkId}::${run}`;

const entryOf = (value: unknown): SlowEntry | undefined => {
  if (!isRecord(value) || typeof value["ms"] !== "number") return undefined;
  return { ms: value["ms"], skips: typeof value["skips"] === "number" ? value["skips"] : 0 };
};

export const readSlowChecks = (runtime: SlowRuntime, paths: FmPaths): Readonly<Record<string, SlowEntry>> => {
  const table = readJsonFile(runtime, paths.cache(SLOW_FILE))?.["table"];
  if (!isRecord(table)) return {};
  return Object.fromEntries(
    Object.entries(table).flatMap(([key, value]): [string, SlowEntry][] => {
      const entry = entryOf(value);
      return entry === undefined ? [] : [[key, entry]];
    }),
  );
};

const save = (runtime: SlowRuntime, paths: FmPaths, table: Readonly<Record<string, SlowEntry>>): void => {
  runtime.mkdir(toAbsolutePath(dirname(paths.cache(SLOW_FILE))));
  writeJsonFile(runtime, paths.cache(SLOW_FILE), { table });
};

export const skippedSeconds = (runtime: SlowRuntime, paths: FmPaths, key: string): number | undefined => {
  const table = readSlowChecks(runtime, paths);
  const known = table[key];
  if (known === undefined || known.ms <= SLOW_CHECK_MS || known.skips >= SLOW_CHECK_RETRY_SKIPS) return undefined;
  save(runtime, paths, { ...table, [key]: { ...known, skips: known.skips + 1 } });
  return Math.round(known.ms / 1000);
};

export const rememberDuration = (
  runtime: SlowRuntime,
  paths: FmPaths,
  key: string,
  ms: number,
  timedOut: boolean,
): void => {
  const table = readSlowChecks(runtime, paths);
  const slow = timedOut || ms > SLOW_CHECK_MS;
  if (!slow && table[key] === undefined) return;
  const others = Object.fromEntries(Object.entries(table).filter(([name]) => name !== key));
  save(runtime, paths, slow ? { ...others, [key]: { ms, skips: 0 } } : others);
};
