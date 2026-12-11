// The homepage's projects list: the tracker item as it is before and after today, a runnable page
// built from the course's own files, and the check of the item the learner edits.
// Deterministic only: the item is read as text; it runs only inside the sandboxed preview.

import { HOME_CSS, HOME_HTML, HOME_JS_AFTER, HOME_JS_BEFORE } from "./course";

const ITEM = /  \{\n    title: "记账小工具",[\s\S]*?\n  \}/;
/** The third projects item on Day 13: no link yet. */
export const ITEM_BEFORE = ITEM.exec(HOME_JS_BEFORE)![0];
/** The same item after today (the lesson's reference). */
export const ITEM_AFTER = ITEM.exec(HOME_JS_AFTER)![0];

/**
 * The homepage as one document (index.html with style.css and script.js written in). Only the header
 * and 做过的事 are shown, and links do not leave the slide.
 */
export function homeDoc(js: string) {
  const keepHere = `document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("a"); if (a) e.preventDefault(); });`;
  return HOME_HTML
    .replace('<link rel="stylesheet" href="style.css">', () => `<style>${HOME_CSS}\n#about, #contact { display: none; }</style>`)
    .replace('<script src="script.js"></script>', () => `<script>${js}</script>\n  <script>${keepHere}</script>`);
}
/** Day 13's script.js with the learner's version of the third item. */
export const withItem = (item: string) => HOME_JS_BEFORE.replace(ITEM_BEFORE, () => item);

export type CardCheck = "quote" | "text" | "link";
export type CardFail = CardCheck | "overclaim";
export type CardInspection =
  | { kind: "missing" }
  | { kind: "item"; passed: CardCheck[]; failed: CardFail | null; text: string; link: string; linkText: string };

const FIELDS = ["title", "text", "link", "linkText"] as const;
const OVERCLAIM = /全部独立|独立开发|独立完成|全是我|全部是我|都是我(一个人)?(写|做)/;

export function inspectCard(code: string): CardInspection {
  const lines = Object.fromEntries(FIELDS.map((name) => [name, new RegExp(`^\\s*${name}\\s*:\\s*(.*)$`, "m").exec(code)?.[1] ?? null]));
  if (lines.text === null && lines.link === null) return { kind: "missing" };
  // A value is "…" with nothing after it but an optional comma; a straight quote inside cuts the string short.
  const value = (raw: string | null) => (raw === null ? null : /^"([^"]*)"\s*,?\s*$/.exec(raw.trim())?.[1] ?? null);
  const values = Object.fromEntries(FIELDS.map((name) => [name, value(lines[name])]));
  const text = values.text ?? "";
  const link = values.link ?? "";
  const linkText = values.linkText ?? "";
  const ok: Record<CardCheck, boolean> = {
    quote: FIELDS.every((name) => values[name] !== null),
    text: text.replace(/\s/g, "").length >= 20 && /AI/i.test(text) && /我|自己/.test(text) && !OVERCLAIM.test(text),
    link: /^https:\/\/[A-Za-z0-9-]+\.github\.io\/\S*$/.test(link) && !/你的用户名|YOUR-USERNAME/i.test(link) && linkText.trim() !== "" && !linkText.includes("第 26 天上线")
  };
  const passed = (Object.keys(ok) as CardCheck[]).filter((key) => ok[key]);
  const first = (Object.keys(ok) as CardCheck[]).find((key) => !ok[key]) ?? null;
  const failed: CardFail | null = first === "text" && OVERCLAIM.test(text) ? "overclaim" : first;
  return { kind: "item", passed, failed, text, link, linkText };
}
