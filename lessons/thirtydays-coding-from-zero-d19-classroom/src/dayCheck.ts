// Day 19's program check: runs the learner's app.js against index.html and does what the lesson's
// steps do — record lunch 32, bus 4.5, laundry liquid 18.9, refresh (all 3 and 55.40 still there),
// delete the bus, refresh again (2 left, 50.90, the bus does not come back).

import { INDEX_HTML } from "./trackerCode";
import { type ConsoleLine, THREE, add, runScenario, snapshots } from "./trackerLab";

export type CheckId = "kept" | "key" | "deleted";
export const CHECK_ORDER: CheckId[] = ["kept", "key", "deleted"];
export const STORAGE_KEY = "expense-entries";

export type DayResult =
  | { kind: "empty" }
  | { kind: "not-js" }
  | { kind: "ran"; passed: CheckId[]; failed: CheckId | "error" | null; errors: ConsoleLine[] };

export async function checkDay(code: string): Promise<DayResult> {
  if (!code.trim()) return { kind: "empty" };
  if (/<!doctype|<html|<body/i.test(code)) return { kind: "not-js" };
  const report = await runScenario(INDEX_HTML, code, [
    ...THREE.map(add), "refresh", { do: "snapshot" },
    { do: "delete", match: "公交" }, "refresh", { do: "snapshot" }
  ]);
  const [kept, deleted] = snapshots(report);
  let savedCount = -1;
  try {
    const saved = report.storage[STORAGE_KEY];
    savedCount = saved === undefined ? -1 : (JSON.parse(saved) as unknown[]).length;
  } catch {
    // Not a list: the key check below fails on it.
  }
  const ok: Record<CheckId, boolean> = {
    kept: kept?.items.length === 3 && kept.total === "55.40",
    key: savedCount >= 0,
    deleted: deleted?.items.length === 2 && !deleted.items.some((line) => line.includes("公交")) && deleted.total === "50.90"
  };
  const passed = CHECK_ORDER.filter((id) => ok[id]);
  const broken = report.errors.length > 0 || report.timedOut;
  const failed = broken && passed.length < CHECK_ORDER.length ? "error" : CHECK_ORDER.find((id) => !ok[id]) ?? null;
  return { kind: "ran", passed, failed, errors: report.errors };
}

/** The lesson's last step: one sentence on where the data lives and when you would not see it. */
export const sentenceOk = (text: string) =>
  /浏览器/.test(text) && /(换|别的|另一|其他|不同|别人)[^，。；]{0,6}(电脑|浏览器|设备)/.test(text);
