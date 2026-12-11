// Checks the deleteEntry the learner pastes back: a confirm at the top, everything else as it was.
// Deterministic only: the code is read as text here; it runs only inside the sandboxed preview.

import { STARTER } from "./course";

export type FixCheck = "confirm" | "same";
export type FixFail = "no-confirm" | "not-top" | "changed";
export type FixInspection =
  | { kind: "empty" }
  | { kind: "no-function" }
  | { kind: "code"; fn: string; passed: FixCheck[]; failed: FixFail | null };

const HEAD = /function\s+deleteEntry\s*\(\s*id\s*\)\s*\{/;

/** `function deleteEntry(id) { … }` cut out of a text, braces matched. */
export function cutDeleteEntry(text: string): { fn: string; start: number; end: number } | null {
  const head = HEAD.exec(text);
  if (!head) return null;
  let depth = 0;
  for (let i = head.index + head[0].length - 1; i < text.length; i++) {
    if (text[i] === "{") depth++;
    else if (text[i] === "}" && --depth === 0) return { fn: text.slice(head.index, i + 1), start: head.index, end: i + 1 };
  }
  return null;
}

/** Code with comments and all spacing removed, so only what runs is compared. */
const bare = (code: string) => code.replace(/\/\/[^\n]*/g, "").replace(/\s+/g, "");

/** The Day 25 deleteEntry: what the learner starts from. */
export const ORIGINAL_FN = cutDeleteEntry(STARTER)!.fn;
const ORIGINAL_BODY = bare(ORIGINAL_FN).replace(/^functiondeleteEntry\(id\)\{/, "").replace(/\}$/, "");
/** The rest of app.js, for when the whole file is pasted back. */
const ORIGINAL_REST = bare(STARTER.slice(0, cutDeleteEntry(STARTER)!.start) + STARTER.slice(cutDeleteEntry(STARTER)!.end));

const GUARD = /^if\(!(?:window\.)?confirm\((["'`])[^"'`]+\1\)\)(?:\{return;?\}|return;?)/;
const WRAP = /^if\((?:window\.)?confirm\((["'`])[^"'`]+\1\)\)\{(.*)\}$/;

export function inspectFix(text: string): FixInspection {
  if (!text.trim()) return { kind: "empty" };
  const cut = cutDeleteEntry(text);
  if (!cut) return { kind: "no-function" };
  const body = bare(cut.fn).replace(/^functiondeleteEntry\(id\)\{/, "").replace(/\}$/, "");
  // Whole file pasted: everything outside deleteEntry must be exactly as before.
  const outside = bare(text.slice(0, cut.start) + text.slice(cut.end));
  const restSame = outside === "" || outside === ORIGINAL_REST;

  const guard = GUARD.exec(body);
  const wrap = WRAP.exec(body);
  const hasConfirm = /confirm\(/.test(body);
  const confirmOk = Boolean(guard) || Boolean(wrap);
  const bodySame = guard ? body.slice(guard[0].length) === ORIGINAL_BODY : wrap ? wrap[2] === ORIGINAL_BODY : false;
  const same = restSame && (confirmOk ? bodySame : body.replace(/if\(!?(?:window\.)?confirm\([^)]*\)\)(\{return;?\}|return;?)/, "") === ORIGINAL_BODY);

  const passed: FixCheck[] = [];
  if (confirmOk) passed.push("confirm");
  if (same) passed.push("same");
  const failed: FixFail | null = !hasConfirm ? "no-confirm" : !confirmOk ? "not-top" : !same ? "changed" : null;
  return { kind: "code", fn: cut.fn, passed, failed };
}
