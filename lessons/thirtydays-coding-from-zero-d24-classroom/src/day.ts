// Day 24's own material (course text cfz-git-versions). The terminal lines below were recorded by
// really running git 2.51.0 on the course's Day 17–23 files (the ids are made up by git and differ
// every run); only the folder path was replaced by “你的路径”.

import { HTML17, HTML18, HTML20, JS17, JS18, JS19, JS20, JS22, JS23 } from "./tracker";

export type Version = { no: number; day: number; files: string; message: string; id: string; stat: string; html: string; js: string; added: string };

/** The six saves, oldest first, with what git answered for each commit. */
export const VERSIONS: Version[] = [
  { no: 1, day: 17, files: "index.html、app.js", message: "第一版：能新增记录", id: "054be22", stat: "2 files changed, 93 insertions(+)", html: HTML17, js: JS17, added: "能新增记录" },
  { no: 2, day: 18, files: "index.html、app.js", message: "能删除每一笔，自动算总支出", id: "c17e47f", stat: "2 files changed, 27 insertions(+), 2 deletions(-)", html: HTML18, js: JS18, added: "每一笔能删除，自动算总支出" },
  { no: 3, day: 19, files: "app.js", message: "刷新后数据还在：存进浏览器本地存储", id: "41b3a50", stat: "1 file changed, 21 insertions(+), 2 deletions(-)", html: HTML18, js: JS19, added: "刷新后数据还在" },
  { no: 4, day: 20, files: "index.html、app.js", message: "按分类统计，没有记录时显示提示", id: "4296ec6", stat: "2 files changed, 31 insertions(+), 1 deletion(-)", html: HTML20, js: JS20, added: "按分类统计" },
  { no: 5, day: 22, files: "app.js", message: "修好“12.5元”算成 NaN 的问题，坏记录不再让页面报错", id: "02012dc", stat: "1 file changed, 18 insertions(+), 5 deletions(-)", html: HTML20, js: JS22, added: "修好 12.5元 算成 NaN" },
  { no: 6, day: 23, files: "app.js（从 expense-tracker-now 放回）", message: "第 23 天：记完一笔光标回到金额框", id: "013cc81", stat: "1 file changed, 1 insertion(+)", html: HTML20, js: JS23, added: "记完一笔光标回到金额框" }
];

export type Line = { kind: "cmd" | "out" | "warn"; text: string };

/** The terminal session in four parts, as the demo reveals it. */
export const SESSION: Line[][] = [
  [
    { kind: "cmd", text: "git --version" },
    { kind: "out", text: "git version 2.51.0" },
    { kind: "cmd", text: "cd 你的路径/expense-tracker" },
    { kind: "cmd", text: "git init" },
    { kind: "out", text: "Initialized empty Git repository in 你的路径/expense-tracker/.git/" }
  ],
  [
    { kind: "cmd", text: "git add index.html app.js" },
    { kind: "cmd", text: 'git commit -m "第一版：能新增记录"' },
    { kind: "out", text: "[main (root-commit) 054be22] 第一版：能新增记录" },
    { kind: "out", text: " 2 files changed, 93 insertions(+)" }
  ],
  [
    { kind: "cmd", text: "git add index.html app.js" },
    { kind: "cmd", text: 'git commit -m "刷新后数据还在：存进浏览器本地存储"' },
    { kind: "out", text: "[main 41b3a50] 刷新后数据还在：存进浏览器本地存储" },
    { kind: "out", text: " 1 file changed, 21 insertions(+), 2 deletions(-)" }
  ],
  [
    { kind: "cmd", text: 'git commit -m "再存一次"' },
    { kind: "warn", text: "On branch main" },
    { kind: "warn", text: "nothing to commit, working tree clean" }
  ]
];

/** What git really says when it does not know who you are (first lines). */
export const WHO = ["Author identity unknown", "*** Please tell me who you are."];

/** The real `git log --oneline` after all six saves. */
export const LOG = [...VERSIONS].reverse().map((v) => `${v.id} ${v.message}`);

export const GIT_COMMANDS: { cmd: string; note: string }[] = [
  { cmd: "git --version", note: "看装没装" },
  { cmd: "cd 你的路径/expense-tracker", note: "进入文件夹" },
  { cmd: "git init", note: "开始管这个文件夹（只做一次）" },
  { cmd: "git add index.html app.js", note: "放进“这一版”" },
  { cmd: 'git commit -m "一句人话说明"', note: "存下这一版" },
  { cmd: "git log --oneline", note: "看存过的所有版本" }
];

/* ── checking the learner's pasted log ── */

const VAGUE = /^(fix(ed)?|update[sd]?|修改|更新|改了?|修复|test|测试|ok|done|wip|\.+|[0-9]+|v?[0-9.]+|版本\s*[0-9一二三四五六]*|第?\s*[0-9一二三四五六]+\s*版?)$/i;

export type LogRow = { id: string | null; message: string; problem: "vague" | "same" | null };
export type LogCheck = { rows: LogRow[]; enough: boolean; vague: number; same: number };

/** Reads `git log --oneline` output (or one message per line copied from GitHub Commits). */
export function checkLog(text: string): LogCheck {
  const lines = text.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#") && !/^用的是/.test(l) && !/^前面那串/.test(l));
  const seen = new Map<string, number>();
  const rows: LogRow[] = lines.map((line) => {
    const m = line.match(/^([0-9a-f]{7,40})\s+(.*)$/i);
    const message = (m ? m[2] : line).replace(/^\(.*?\)\s*/, "").trim();
    return { id: m ? m[1] : null, message, problem: null };
  });
  for (const row of rows) {
    const key = row.message.replace(/\s+/g, "");
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  for (const row of rows) {
    const key = row.message.replace(/\s+/g, "");
    if (VAGUE.test(row.message) || key.length < 4) row.problem = "vague";
    else if ((seen.get(key) ?? 0) > 1) row.problem = "same";
  }
  return { rows, enough: rows.length >= 5, vague: rows.filter((r) => r.problem === "vague").length, same: rows.filter((r) => r.problem === "same").length };
}
