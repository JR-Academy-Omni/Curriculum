// Day 23's own material (course text cfz-review-ai-diff): the three places where the AI's
// app-ai-suggested.js differs from the Day 22 app.js, a way to put together app.js from the
// learner's keep / undo choices, and the program that opens it and reads what the page shows.

import { AI_SUGGESTED, HTML20, JS22, JS23 } from "./tracker";
import { type Run, TEST_EXPENSES, runTracker, savedEntries } from "./trackerLab";

export { AI_SUGGESTED, HTML20, JS22, JS23 };

export type HunkId = "focus" | "key" | "round";
export type Effect = "gone" | "cents" | "cursor";

/** The three differences, in file order as the compare view lists them. Line numbers are app.js (Day 22). */
export const HUNKS: { id: HunkId; no: number; where: string; line: number; before: string | null; after: string; effect: Effect }[] = [
  { id: "focus", no: 1, where: "“添加”那段末尾", line: 44, before: null, after: "  amountInput.focus(); // 光标回到金额框，接着记下一笔", effect: "cursor" },
  { id: "key", no: 2, where: "文件第 2 行", line: 2, before: 'const STORAGE_KEY = "expense-entries";', after: 'const STORAGE_KEY = "expenses";', effect: "gone" },
  { id: "round", no: 3, where: "render 函数里算总计那行", line: 69, before: "  totalText.textContent = total.toFixed(2); // 保留两位小数", after: "  totalText.textContent = Math.round(total); // 保留两位小数", effect: "cents" }
];
export const HUNK_ORDER: HunkId[] = ["focus", "key", "round"];

/** What the learner can pick as the reason for undoing a change: effects seen when trying it. */
export const EFFECTS: { id: Effect; text: string }[] = [
  { id: "gone", text: "刷新后以前记的账不见了" },
  { id: "cents", text: "总支出变成整数，分钱丢了" },
  { id: "cursor", text: "记完一笔，光标回到金额框" }
];

/** app.js put together from the Day 22 file and the changes the learner keeps. */
export function compose(keep: Record<HunkId, boolean>): string {
  const lines = JS22.split("\n");
  const out: string[] = [];
  lines.forEach((line, i) => {
    const n = i + 1;
    if (n === 2 && keep.key) out.push(HUNKS[1].after);
    else if (n === 69 && keep.round) out.push(HUNKS[2].after);
    else out.push(line);
    if (n === 44 && keep.focus) out.push(HUNKS[0].after);
  });
  return out.join("\n");
}

export type Trial = { earlier: number; startTotal: string; afterTotal: string; cursorBack: boolean; errors: string[] };

/**
 * Opens the page with the six earlier entries saved under expense-entries (the learner's own data),
 * then adds one entry: how many earlier entries show, what the total says, where the cursor goes.
 */
export async function tryVersion(js: string): Promise<Trial> {
  const run: Run = await runTracker({
    html: HTML20, js, storage: savedEntries("expense-entries"),
    steps: [{ do: "add", entry: { date: "2026-12-04", amount: "32.00", category: "餐饮", note: "午饭" } }]
  });
  const after = run.after[0];
  return {
    earlier: run.start?.rows.length ?? 0,
    startTotal: run.start?.total ?? "",
    afterTotal: after?.total ?? "",
    cursorBack: after?.focused === "amount",
    errors: run.errors
  };
}

/** The same six expenses, this time saved where the AI's version looks (to see the total it shows). */
export async function totalOfSix(js: string, key: string): Promise<string> {
  const run = await runTracker({ html: HTML20, js, storage: savedEntries(key) });
  return run.start?.total ?? "";
}

export { TEST_EXPENSES };

/** ai-review.md from the learner's choices, in the course's table format. */
export function reviewMarkdown(keep: Record<HunkId, boolean>, reasons: Partial<Record<HunkId, Effect>>): string {
  const effectText: Record<Effect, string> = { gone: "换了名字以后刷新，以前记的 6 笔全不见了。", cents: "总支出从 99.50 变成了 100，分钱丢了。", cursor: "记完一笔，光标回到金额框，连着记不用再点一下。" };
  const rows = HUNKS.map((h) => `| ${h.no} | ${h.where} | ${h.before?.split(" //")[0].trim() ?? "（没有这一行）"} | ${h.after.split(" //")[0].trim()} | ${keep[h.id] ? "留" : "不留，撤回"} | ${keep[h.id] ? effectText.cursor : effectText[reasons[h.id] ?? h.effect]} |`);
  return ["# AI 改动对比记录（第 23 天）", "", "| # | 在哪 | 改前 | 改后 | 留不留 | 理由 |", "|---|---|---|---|---|---|", ...rows].join("\n");
}
