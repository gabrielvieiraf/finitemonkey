import { allowWith, human, projectPaths } from "../gate/hooks/common.js";
import { comesFromPerson } from "../guards/release/markers.js";
import { textField } from "../hooks/fields.js";
import type { HookHandler } from "../hooks/handlers.js";
import { clearPause, pausedFor, setPause } from "./pause.js";

const COMMAND = /^\s*(fm|finitemonkey)\s+(off|on)\s*$/i;
const NATURAL_MAX_CHARS = 240;
const CONTINUED = /^\s*This session is being continued/;

const TARGET = String.raw`(?:fin[\s-]*ite[\s-]*monkey|finet\w*|monkey|plugin|extens[aã]o|hooks?|gate|port[aã]o|travas?|bloqueios?)`;
const FILL = String.raw`(?:(?:o|a|os|as|the|esse|essa|esses|essas|do|da|dos|das|de|com|pro|pra|isso)\s+){0,3}`;
const OFF_WORDS = String.raw`(?:\bfod[ae]-?se\b|\bignor(?:a|e|ar)\b|\bdesativ(?:a|e|ar)\b|\bdesliga(?:r)?\b|\bpausa(?:r)?\b|\bchega d[eo]\b|\bpara d[eo] (?:me )?(?:travar|falar|encher)|\b(?:n[aã]o|n) quero (?:mais )?(?:ouvir|saber|falar)(?: falar)? d[eo]|\b(?:disable|ignore|turn off)\b|\bdesactiva(?:r)?\b)`;
const ON_WORDS = String.raw`(?:\bliga(?:r)?\b|\bativa(?:r)?\b|\breativa(?:r)?\b|\bvolta(?:r)?\b|\bresume\b|\benable\b|\bturn on\b)`;

const NATURAL_OFF = new RegExp(String.raw`${OFF_WORDS}\s+${FILL}${TARGET}`, "i");
const NATURAL_ON = new RegExp(String.raw`${ON_WORDS}\s+${FILL}${TARGET}`, "i");

const naturalIntent = (prompt: string): boolean | undefined => {
  if (prompt.length > NATURAL_MAX_CHARS || CONTINUED.test(prompt)) return undefined;
  if (NATURAL_OFF.test(prompt)) return true;
  return NATURAL_ON.test(prompt) ? false : undefined;
};

export const wantsOff = (prompt: string): boolean | undefined => {
  const command = COMMAND.exec(prompt);
  return command === null ? naturalIntent(prompt) : (command[2] ?? "").toLowerCase() === "off";
};

export const pausePrompt: HookHandler = (input) => {
  const prompt = textField(input.payload.raw, "prompt", "prompt_text") ?? "";
  if (!comesFromPerson(prompt)) return { kind: "allow" };
  const off = wantsOff(prompt);
  const paths = projectPaths(input);
  const sessionId = input.payload.sessionId;
  if (off === undefined || paths === undefined || sessionId === undefined) return { kind: "allow" };
  if (off) setPause(input.runtime, paths, sessionId, "prompt");
  else clearPause(input.runtime, paths, "prompt");
  const text = human(input.t(off ? "pause.off" : "pause.on"));
  return COMMAND.test(prompt) ? { kind: "block", reason: text } : allowWith({ systemMessage: text });
};

export const unlessPaused =
  (handler: HookHandler): HookHandler =>
  (input) => {
    const paths = projectPaths(input);
    const pause = paths === undefined ? undefined : pausedFor(input.runtime, paths, input.payload.sessionId);
    if (pause === undefined) return handler(input);
    return allowWith({ systemMessage: human(input.t("pause.report", { since: pause.since })) });
  };
