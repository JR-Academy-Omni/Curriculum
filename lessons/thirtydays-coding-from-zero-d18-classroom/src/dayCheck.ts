// Day 18's program check: runs the learner's app.js against today's index.html and does what the
// lesson's steps do — add lunch 32, bus 4.5, laundry liquid 18.9 (total 55.40), delete the bus
// (50.90), add a second lunch 32 and delete one of the two, then delete everything (0.00).

import { INDEX_HTML } from "./trackerCode";
import { type ConsoleLine, THREE, add, runScenario, snapshots } from "./trackerLab";

export type CheckId = "total" | "middle" | "same" | "zero";
export const CHECK_ORDER: CheckId[] = ["total", "middle", "same", "zero"];

export type DayResult =
  | { kind: "empty" }
  | { kind: "not-js" }
  | { kind: "ran"; passed: CheckId[]; failed: CheckId | "error" | null; errors: ConsoleLine[]; total: string | null };

export async function checkDay(code: string): Promise<DayResult> {
  if (!code.trim()) return { kind: "empty" };
  if (/<!doctype|<html|<body/i.test(code)) return { kind: "not-js" };
  const report = await runScenario(INDEX_HTML, code, [
    ...THREE.map(add), { do: "snapshot" },
    { do: "delete", match: "公交" }, { do: "snapshot" },
    add(THREE[0]), { do: "delete", match: "午饭" }, { do: "snapshot" },
    { do: "delete", match: "洗衣液" }, { do: "delete", match: "午饭" }, { do: "snapshot" }
  ]);
  const [three, middle, same, none] = snapshots(report);
  const lunches = (items: string[]) => items.filter((line) => line.includes("午饭")).length;
  const ok: Record<CheckId, boolean> = {
    total: three?.items.length === 3 && three.total === "55.40",
    middle: three?.buttons >= 3 && middle?.items.length === 2 && !middle.items.some((line) => line.includes("公交")) && middle.total === "50.90",
    same: same?.items.length === 2 && lunches(same.items) === 1,
    zero: none?.items.length === 0 && none.total === "0.00"
  };
  const passed = CHECK_ORDER.filter((id) => ok[id]);
  const broken = report.errors.length > 0 || report.timedOut;
  const failed = broken && passed.length < CHECK_ORDER.length ? "error" : CHECK_ORDER.find((id) => !ok[id]) ?? null;
  return { kind: "ran", passed, failed, errors: report.errors, total: three?.total ?? null };
}
