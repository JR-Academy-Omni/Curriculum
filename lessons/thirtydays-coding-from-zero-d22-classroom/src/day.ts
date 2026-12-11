// Day 22's own material (course text cfz-fix-real-bug): the request to the AI, the rows of
// day22-checks.md, and the program that tries every row on a learner's app.js. Deterministic: the
// tracker runs in a sandboxed frame (trackerLab.ts); nothing is judged by a model.

import { HTML20, JS20, JS22 } from "./tracker";
import { type Run, type Snapshot, TEST_EXPENSES, runTracker } from "./trackerLab";

export { HTML20, JS20, JS22 };

/** Step 2's request, word for word from the course text. */
export const ASK =
  "我是编程零基础，在做一个记账小工具。问题描述和 app.js 在下面。请只改读取金额的部分：加一个 parseAmount(text) 函数，先去掉“元”字和首尾空格，转成数字；空的、不是数字的、小于等于 0 的都返回 null；其他的四舍五入到两位小数再返回。“添加”时用它，返回 null 就在 message 里提示“金额要填大于 0 的数字，比如 12.5 或 12.50。”并且不添加。另外，读取浏览器里的旧记录时，把金额不是数字的坏记录丢掉。其他代码不要动。改完告诉我改了哪几行、为什么。\n\n（粘贴 bug-report.md）\n\n（粘贴 app.js）";

export type CheckId = "yuan" | "stop" | "strict" | "total";

/** day22-checks.md, row by row: what is typed, what should happen, and which check it belongs to. */
export const ROWS: { input: string; typed?: string; should: string; check: CheckId; expect?: string }[] = [
  { input: "12.5元", typed: "12.5元", should: "记成 12.50", check: "yuan", expect: "12.50" },
  { input: "-5", typed: "-5", should: "拦住并提示", check: "stop" },
  { input: "0", typed: "0", should: "拦住并提示", check: "stop" },
  { input: "abc", typed: "abc", should: "拦住并提示", check: "stop" },
  { input: "（空着不填）", typed: "", should: "拦住并提示", check: "stop" },
  { input: "3.14159", typed: "3.14159", should: "记成 3.14", check: "strict", expect: "3.14" },
  { input: "12.50", typed: "12.50", should: "正常记成 12.50", check: "strict", expect: "12.50" },
  { input: "6 笔测试数据", should: "总支出 99.50", check: "total" },
  { input: "记完后刷新", should: "记录都在，Console 没有红字", check: "total" }
];

export type RowResult = { shown: string; ok: boolean };
export type Trial = { loadError: string | null; rows: RowResult[]; failed: CheckId | null };

const amountOf = (row: string) => row.split(" · ")[2] ?? row;

/** Tries every row of the table on `js` (with the Day 20 index.html), the way the learner would by hand. */
export async function tryRows(js: string): Promise<Trial> {
  const load = await runTracker({ html: HTML20, js });
  if (load.timedOut) return { loadError: "页面没有反应（代码可能卡住了）", rows: [], failed: null };
  if (load.errors.length) return { loadError: load.errors[0], rows: [], failed: null };

  const typedRows = ROWS.filter((row) => row.typed !== undefined);
  const typing: Run = await runTracker({
    html: HTML20, js,
    steps: typedRows.map((row) => ({ do: "add" as const, entry: { date: "2026-12-03", amount: row.typed!, category: "餐饮", note: "午饭" } }))
  });
  const results: RowResult[] = [];
  let before: Snapshot | null = typing.start;
  typedRows.forEach((row, i) => {
    const after = typing.after[i];
    if (!after || !before) { results.push({ shown: "没跑起来", ok: false }); return; }
    const added = after.rows.length - before.rows.length;
    if (added >= 1) {
      const amount = amountOf(after.rows[after.rows.length - 1]);
      results.push({ shown: `记成 ${amount}`, ok: row.expect !== undefined && amount === row.expect });
    } else {
      results.push({ shown: after.message ? `拦住：${after.message}` : "没有记，也没有提示", ok: row.expect === undefined && after.message !== "" });
    }
    before = after;
  });

  const six = await runTracker({ html: HTML20, js, steps: TEST_EXPENSES.map((entry) => ({ do: "add" as const, entry })) });
  const sixTotal = six.after[five(six)]?.total ?? "";
  results.push({ shown: sixTotal ? `总支出 ${sixTotal}` : "没有算出总支出", ok: sixTotal === "99.50" });

  const again = await runTracker({ html: HTML20, js, storage: typing.storage });
  const saved = countSaved(typing.storage);
  results.push(again.errors.length
    ? { shown: `红字：${again.errors[0]}`, ok: false }
    : { shown: `${again.start?.rows.length ?? 0} 条都在，没有红字`, ok: (again.start?.rows.length ?? -1) === saved && saved > 0 });

  const failed = (["yuan", "stop", "strict", "total"] as CheckId[]).find((id) => ROWS.some((row, i) => row.check === id && !results[i].ok)) ?? null;
  return { loadError: null, rows: results, failed };
}

const five = (run: Run) => run.after.length - 1;

function countSaved(storage: Record<string, string>) {
  try {
    const list = JSON.parse(storage["expense-entries"] ?? "[]") as unknown[];
    return list.length;
  } catch {
    return 0;
  }
}

/** What the browser itself says for the three steps of the bug (computed on the slide, not typed in). */
export function bugChain() {
  let error = "";
  try {
    (null as unknown as number).toFixed(2);
  } catch (e) {
    error = `Uncaught ${(e as Error).name}: ${(e as Error).message}`;
  }
  return {
    number: String(Number("12.5元")),
    saved: JSON.stringify({ amount: Number("12.5元") }),
    error
  };
}

/** Yesterday's broken entry as it sits in the browser: the six expenses plus 12.5元 saved as null. */
export const BROKEN_STORAGE: Record<string, string> = {
  "expense-entries": JSON.stringify([
    ...TEST_EXPENSES.map((e, i) => ({ id: 1764547200000 + i, date: e.date, amount: Number(e.amount), category: e.category, note: e.note })),
    { id: 1764547200006, date: "2026-12-03", amount: null, category: "餐饮", note: "午饭" }
  ])
};
