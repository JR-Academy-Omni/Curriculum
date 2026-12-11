// Day 25's own material (course text cfz-custom-feature): checking the learner's three acceptance
// checks, and trying their index.html + app.js against the CSV-export checks by really running them.

import { HTML20, HTML25, JS23, JS25 } from "./tracker";
import { TEST_EXPENSES, runTracker } from "./trackerLab";

export { HTML20, HTML25, JS23, JS25 };

/** The AI prompt from the course text, step 3. */
export const ASK = "我是编程零基础，在做一个记账小工具。下面是我写好的 3 条验收标准、index.html 和 app.js。请按这 3 条加上导出 CSV 的功能：只加新的按钮和新的代码，原来的代码一行都不要改；只用浏览器自带的功能，不装任何库。中文要能在 Excel 里正常显示。改完告诉我在哪个文件加了哪几行，并对照 3 条标准说明每条怎么试。\n\n（粘贴 acceptance.md）\n\n（粘贴 index.html）\n\n（粘贴 app.js）";

/** The three checks for CSV export, as the course text writes them (step 2). */
export const GOOD_CHECKS = [
  "点“导出 CSV” → 下载一个 expenses.csv",
  "用 Excel 或 Numbers 打开 expenses.csv → 中文不乱码，第一行是 日期、金额、分类、备注，行数是记录数加 1",
  "新增、删除、总计、分类统计 → 照常，记 6 笔测试数据总支出还是 99.50"
];

export const VAGUE_CHECKS = ["导出功能正常", "按钮好用", "表格好看"];

/* ── acceptance checks ── */

const VAGUE = /(正常|好用|好看|没问题|没有问题|可以用|能用|方便|完美|顺利)/;
const OLD = /(新增|删除|总计|总支出|分类|99\.5|原来|以前|老功能|照常)/;

export type AcceptanceRow = { text: string; arrow: boolean; vague: boolean };
export type AcceptanceCheck = { rows: AcceptanceRow[]; count: boolean; old: boolean };

export function checkAcceptance(text: string): AcceptanceCheck {
  const lines = text.split("\n").map((l) => l.replace(/^\s*(\d+[.、)）]|[-*])\s*/, "").trim()).filter(Boolean);
  const rows = lines.map((line) => {
    const parts = line.split(/→|->|=>|⇒/);
    const arrow = parts.length >= 2 && parts[0].trim().length > 0 && parts.slice(1).join("").trim().length > 0;
    const result = arrow ? parts.slice(1).join("") : line;
    return { text: line, arrow, vague: VAGUE.test(result) && result.replace(VAGUE, "").replace(/[，,。\s]/g, "").length < 6 };
  });
  return { rows, count: rows.length === 3, old: rows.length >= 3 && OLD.test(rows[2].text) };
}

/* ── the CSV trial ── */

export type CsvTrial = {
  loadError: string | null;
  missingButton: boolean;
  fileName: string | null;
  bom: boolean;
  header: boolean;
  rows: string[][];
  rowsRight: boolean;
  decimals: boolean;
  total: string;
  afterDelete: string;
};

function parseCsv(csv: string): string[][] {
  return csv.split(/\r?\n/).filter((l) => l.length).map((line) => {
    const cells: string[] = [];
    let cell = "", quoted = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') { cell += '"'; i++; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ",") { cells.push(cell); cell = ""; }
      else cell += ch;
    }
    cells.push(cell);
    return cells;
  });
}

/** Clears the entries, adds the 6 test expenses, exports, then deletes one. */
export async function tryCsv(html: string, js: string): Promise<CsvTrial> {
  const run = await runTracker({
    html, js, storage: {},
    steps: [...TEST_EXPENSES.map((entry) => ({ do: "add" as const, entry })), { do: "export" as const }, { do: "delete" as const, index: 0 }]
  });
  const exported = run.after[TEST_EXPENSES.length];
  const deleted = run.after[TEST_EXPENSES.length + 1];
  const missingButton = run.errors.some((e) => /reading 'addEventListener'/.test(e)) || !/id=["']export["']/.test(html);
  const loadError = run.errors.find((e) => !/reading 'addEventListener'/.test(e)) ?? (run.start ? null : run.errors[0] ?? "页面没有打开");
  const rows = exported?.csv ? parseCsv(exported.csv) : [];
  const body = rows.slice(1);
  return {
    loadError: loadError ?? null,
    missingButton,
    fileName: exported?.fileName ?? null,
    bom: exported?.bom ?? false,
    header: rows[0]?.join(",") === "日期,金额,分类,备注",
    rows,
    rowsRight: body.length === TEST_EXPENSES.length && body.every((r, i) => r[0] === TEST_EXPENSES[i].date && r[2] === TEST_EXPENSES[i].category && r[3] === TEST_EXPENSES[i].note),
    decimals: body.length > 0 && body.every((r, i) => r[1] === TEST_EXPENSES[i].amount),
    total: exported?.total ?? "",
    afterDelete: deleted?.total ?? ""
  };
}
