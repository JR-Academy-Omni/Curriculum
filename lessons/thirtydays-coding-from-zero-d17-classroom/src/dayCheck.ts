// Day 17's program check: runs the learner's app.js against today's index.html and does what the
// lesson's steps do — add lunch 32, bus 4.5, laundry liquid 18.9, then Add with the amount empty.

import { INDEX_HTML } from "./trackerCode";
import { type ConsoleLine, THREE, add, runScenario, snapshots } from "./trackerLab";

export type CheckId = "reload" | "count" | "fields" | "empty";
export const CHECK_ORDER: CheckId[] = ["reload", "count", "fields", "empty"];

export type DayResult =
  | { kind: "empty" }
  | { kind: "not-js" }
  | { kind: "ran"; passed: CheckId[]; failed: CheckId | "error" | null; errors: ConsoleLine[]; lines: string[] };

export async function checkDay(code: string): Promise<DayResult> {
  if (!code.trim()) return { kind: "empty" };
  if (/<!doctype|<html|<body/i.test(code)) return { kind: "not-js" };
  const report = await runScenario(INDEX_HTML, code, [
    add(THREE[0]), { do: "snapshot" },
    add(THREE[1]), add(THREE[2]), { do: "snapshot" },
    { do: "add", date: "2026-12-01", amount: "", category: "其他", note: "" }, { do: "snapshot" }
  ]);
  const [one, three, afterEmpty] = snapshots(report);
  const firstAdd = report.results.find((r) => r.do === "add");
  const ok: Record<CheckId, boolean> = {
    reload: !!firstAdd && "prevented" in firstAdd && firstAdd.prevented && (one?.items.length ?? 0) === 1,
    count: three?.items.length === 3,
    fields: three?.items.length === 3 && THREE.every((e, i) => {
      const line = three.items[i];
      const at = [e.date, e.category, e.amount, e.note].map((part) => line.indexOf(part));
      return at.every((pos) => pos >= 0) && at.every((pos, k) => k === 0 || pos > at[k - 1]);
    }),
    empty: !!afterEmpty && afterEmpty.message.includes("先填金额") && afterEmpty.items.length === (three?.items.length ?? -1)
  };
  const passed = CHECK_ORDER.filter((id) => ok[id]);
  const broken = report.errors.length > 0 || report.timedOut;
  const failed = broken && passed.length < CHECK_ORDER.length ? "error" : CHECK_ORDER.find((id) => !ok[id]) ?? null;
  return { kind: "ran", passed, failed, errors: report.errors, lines: three?.items ?? [] };
}
