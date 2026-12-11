// Day 5's own material and the deterministic checks: which of the three breaks the learner's file
// shows right now, the record table, and whether the file is back to the backup.

import { styledFirstPage } from "./pages";
import { FOLDER_PICTURES } from "./pageLab";

export { styledFirstPage };

/** The three breaks, made on the finished Day 4 file exactly as the lesson describes. */
export const BROKEN = {
  h1: styledFirstPage.replace("<h1>你好，我是小飞</h1>", "<h1>你好，我是小飞"),
  color: styledFirstPage.replace("color: #2f6f4f;", "colr: #2f6f4f;"),
  image: styledFirstPage.replace('src="cat.jpg"', 'src="ct.jpg"')
};
/** Two breaks at once: the verify slide's "which one did it?" page. */
export const TWO_AT_ONCE = BROKEN.h1.replace('src="cat.jpg"', 'src="ct.jpg"');

export const LINE = { h1: 27, color: 18, image: 29 } as const;

/** What Chrome's Console printed for the missing picture (recorded from a file:// page). */
export const CONSOLE_LINE = "Failed to load resource: net::ERR_FILE_NOT_FOUND";

export type BreakId = keyof typeof BROKEN;
export const BREAK_LABEL: Record<BreakId, string> = { h1: "删掉 </h1>", color: "color 拼成 colr", image: "cat.jpg 写成 ct.jpg" };

/** The breaks the file shows right now. */
export function breaksIn(code: string): BreakId[] {
  const doc = new DOMParser().parseFromString(code, "text/html");
  const found: BreakId[] = [];
  if (doc.querySelector("h1 p, h1 img, h1 a")) found.push("h1");
  const h1Rule = /\bh1\s*\{([^}]*)\}/.exec(doc.querySelector("style")?.textContent ?? "")?.[1] ?? "";
  if (!/(^|[\s;{])color\s*:/.test(h1Rule.replace(/\/\*[\s\S]*?\*\//g, ""))) found.push("color");
  const src = doc.querySelector("img")?.getAttribute("src") ?? "";
  if (!FOLDER_PICTURES[src]) found.push("image");
  return found;
}

/** The missing picture's name, if the img points at a file the folder does not have. */
export function missingPicture(code: string) {
  const src = /<img\b[^>]*?\bsrc\s*=\s*["']([^"']*)["']/i.exec(code)?.[1] ?? "";
  return FOLDER_PICTURES[src] ? null : src || null;
}

/* ───────────── the record ───────────── */

export type Row = { what: string; how: string; fix: string; next: string };
export const EMPTY_ROW: Row = { what: "", how: "", fix: "", next: "" };
export const REFERENCE_ROWS: Row[] = [
  { what: "第 27 行：删掉了 </h1>", how: "标题下面的介绍、照片、链接全变成又大又绿的标题字", fix: "在标题文字后面补回 </h1>", next: "一大片字突然变成标题样子：查最近那个标题有没有结束标签" },
  { what: "第 18 行：把 color 拼成 colr", how: "大标题从深绿色变回深灰蓝，其他都正常", fix: "改回 color", next: "某一条样式没生效：先查那一行的名字拼写" },
  { what: "第 29 行：把 cat.jpg 写成 ct.jpg", how: "照片位置变成裂图小图标，旁边显示“我家的猫”这几个字（alt）", fix: "改回 cat.jpg", next: "裂图：对照文件夹里的真实文件名和 src" }
];

const VAGUE = /^(页面)?(坏了|有问题|不对|出错了?|变了|乱了)[。!！]?$/;
/** A row says which line, what the page turned into (in the learner's own words) and the fix. */
export function rowIsClear(row: Row) {
  const how = row.how.trim();
  return /\d/.test(row.what) && how.length >= 4 && !VAGUE.test(how) && row.fix.trim().length >= 2 && row.next.trim().length >= 2;
}

export function recordMarkdown(rows: Row[], backup: boolean) {
  const cell = (text: string) => text.replace(/\|/g, "\\|").replace(/\n/g, " ").trim();
  return [
    "# 第 5 天：故意改坏 3 处再修好", "",
    `备份文件夹：${backup ? "my-first-page-day4（动手前复制的一整份）" : ""}`, "",
    "| # | 我改了什么（第几行） | 页面怎么坏了 | 我怎么修好的 | 下次先查哪里 |",
    "|---|---|---|---|---|",
    ...rows.map((row, i) => `| ${i + 1} | ${cell(row.what)} | ${cell(row.how)} | ${cell(row.fix)} | ${cell(row.next)} |`),
    "", "修完后和备份对比：", ""
  ].join("\n");
}

/* ───────────── checking ───────────── */

export type CheckId = "backup" | "breaks" | "record" | "restore";
export type Fault = CheckId | "many";

export function inspect(state: { backup: string | null; seenAlone: BreakId[]; sawMany: boolean; rows: Row[]; code: string }) {
  const ok: Record<CheckId, boolean> = {
    backup: state.backup === styledFirstPage,
    breaks: (["h1", "color", "image"] as BreakId[]).every((id) => state.seenAlone.includes(id)),
    record: state.rows.length === 3 && state.rows.every(rowIsClear),
    restore: !!state.backup && state.code.trim() === state.backup.trim()
  };
  const passed = (Object.keys(ok) as CheckId[]).filter((id) => ok[id]);
  let failed: Fault | null = null;
  if (!ok.backup) failed = "backup";
  else if (!ok.breaks) failed = state.sawMany ? "many" : "breaks";
  else if (!ok.record) failed = "record";
  else if (!ok.restore) failed = "restore";
  return { passed, failed };
}
