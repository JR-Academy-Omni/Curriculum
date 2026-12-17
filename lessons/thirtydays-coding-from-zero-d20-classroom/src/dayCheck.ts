// Day 20's program check: runs the learner's app.js against today's index.html and does what the
// lesson's steps do — start empty (hint, no NaN), enter the 6 test expenses (44.50 / 29.50 / 25.50,
// total 99.50), delete the taxi (Transport 4.50, total 74.50), delete the other 5 and refresh (hint back).

import { INDEX_HTML } from "./trackerCode";
import { type ConsoleLine, type Snapshot, TEST_EXPENSES, add, runScenario, snapshots } from "./trackerLab";

export type CheckId = "empty-hint" | "six" | "after-delete" | "all-deleted";
export const CHECK_ORDER: CheckId[] = ["empty-hint", "six", "after-delete", "all-deleted"];

export type DayResult =
  | { kind: "empty" }
  | { kind: "not-js" }
  | { kind: "ran"; passed: CheckId[]; failed: CheckId | "error" | null; errors: ConsoleLine[] };

const BROKEN = /NaN|undefined/;

/** Does the By category block show exactly these subtotals, e.g. 餐饮：44.50? */
function shows(snap: Snapshot | undefined, want: Record<string, string>) {
  if (!snap || snap.summary.length !== Object.keys(want).length) return false;
  return Object.entries(want).every(([category, amount]) =>
    snap.summary.some((line) => new RegExp(`${category}\\s*[：:]\\s*${amount.replace(".", "\\.")}$`).test(line)));
}

const quiet = (snap: Snapshot | undefined) => !!snap && !BROKEN.test(snap.pageText);

export async function checkDay(code: string): Promise<DayResult> {
  if (!code.trim()) return { kind: "empty" };
  if (/<!doctype|<html|<body/i.test(code)) return { kind: "not-js" };
  const report = await runScenario(INDEX_HTML, code, [
    { do: "snapshot" },
    ...TEST_EXPENSES.map(add), { do: "snapshot" },
    { do: "delete", match: "打车" }, { do: "snapshot" },
    ...Array.from({ length: 5 }, () => ({ do: "delete" as const, match: "" })), "refresh", { do: "snapshot" }
  ]);
  const [empty, six, afterTaxi, cleared] = snapshots(report);
  const ok: Record<CheckId, boolean> = {
    "empty-hint": empty?.emptyShown === true && empty.summary.length === 0 && quiet(empty),
    six: shows(six, { 餐饮: "44.50", 交通: "29.50", 日用: "25.50" }) && six?.total === "99.50" && six.emptyShown === false && quiet(six),
    "after-delete": shows(afterTaxi, { 餐饮: "44.50", 交通: "4.50", 日用: "25.50" }) && afterTaxi?.total === "74.50",
    "all-deleted": cleared?.emptyShown === true && cleared.items.length === 0 && cleared.summary.length === 0 && cleared.total === "0.00" && quiet(cleared)
  };
  const passed = CHECK_ORDER.filter((id) => ok[id]);
  const broken = report.errors.length > 0 || report.timedOut;
  const failed = broken && passed.length < CHECK_ORDER.length ? "error" : CHECK_ORDER.find((id) => !ok[id]) ?? null;
  return { kind: "ran", passed, failed, errors: report.errors };
}
