// Day 26's material and the program check for the practice. Source: jr-ai-learning
// seo-with-ai-days-6.ts (seo-compare-gsc: steps, mistakes, reference table) and seo-with-ai-materials.ts
// (compare-14-days.csv, url-status-day26.csv, pages.csv). Deterministic only.

export const BEFORE = { from: "2026-10-30", to: "2026-11-12" };
export const AFTER = { from: "2026-11-13", to: "2026-11-26" };
export const CHECKED_ON = "2026-11-28";

export type Verdict = "hope" | "unknown" | "flat" | "small";
export const VERDICTS: { id: Verdict; label: string }[] = [
  { id: "hope", label: "有好转迹象" },
  { id: "unknown", label: "无法判断" },
  { id: "flat", label: "没变化" },
  { id: "small", label: "量太小" }
];

/** Changed pages: url-status-day26.csv (change and crawl dates) joined to compare-14-days.csv. */
export const PAGES = [
  { page: "guide-1.html", what: "标题、层级、5 张图、常见问题", changed: "11-14", crawled: "11-19", after: true, clicks: "14→23", imp: "1480→1510", ctr: "0.9%→1.5%", pos: "9.0→7.6", verdict: "hope" as Verdict | null },
  { page: "pricing.html", what: "标题和描述", changed: "11-13", crawled: "11-22", after: true, clicks: "41→47", imp: "830→860", ctr: "4.9%→5.5%", pos: "6.2→5.8", verdict: null },
  { page: "services.html", what: "标题和描述；3 条内链", changed: "11-13", crawled: "11-08", after: false, clicks: "23→25", imp: "600→640", ctr: "3.8%→3.9%", pos: "9.7→9.1", verdict: "unknown" as Verdict | null },
  { page: "squeaky-disc-brakes.html", what: "新文章，已请求编入索引", changed: "11-20", crawled: "11-21", after: true, clicks: "0→1", imp: "0→46", ctr: "—→2.2%", pos: "—→24.3", verdict: "small" as Verdict | null }
];

/** The page nobody touched, used to see normal movement (compare-14-days.csv). */
export const CONTROL = { page: "tubeless-vs-tubes.html", clicks: "6→6", imp: "540→580", ctr: "1.1%→1.0%", pos: "14.9→13.8" };

/** Day 2's three-month baseline for guide-1.html (pages.csv). */
export const DAY2_GUIDE = { clicks: 95, imp: 9870, ctr: "1.0%", pos: 8.9 };

/** Day number in November for a "11-08" style date, for the crawl timeline. */
export const dayOf = (md: string) => {
  const [m, d] = md.split("-").map(Number);
  return m === 10 ? d - 31 : d;
};

export type CrawlPick = "yes" | "no" | "";
export type JudgeResult =
  | { kind: "incomplete"; missing: number }
  | { kind: "checked"; failed: "crawl" | "unknown" | "small" | "hope" | "ctr" | null; wrongCrawl: number[]; wrongVerdict: number[]; ctrOk: boolean };

/** guide-1.html after: 23 clicks from 1510 impressions. */
export const CTR_TARGET = (23 / 1510) * 100;

/** Checks the crawl column, the three verdicts and the CTR the learner worked out. */
export function inspectJudgement(crawl: CrawlPick[], verdicts: (Verdict | "")[], ctr: string): JudgeResult {
  const needVerdict = PAGES.map((p) => p.verdict !== null);
  const missing = crawl.filter((c) => !c).length + verdicts.filter((v, i) => needVerdict[i] && !v).length + (ctr.trim() ? 0 : 1);
  if (missing) return { kind: "incomplete", missing };
  const wrongCrawl = PAGES.map((p, i) => ((crawl[i] === "yes") === p.after ? -1 : i)).filter((i) => i >= 0);
  const wrongVerdict = PAGES.map((p, i) => (p.verdict && verdicts[i] !== p.verdict ? i : -1)).filter((i) => i >= 0);
  const value = Number.parseFloat(ctr.replace(/[%％\s]/g, ""));
  const ctrOk = Number.isFinite(value) && Math.abs(value - CTR_TARGET) <= 0.06;
  let failed: Extract<JudgeResult, { kind: "checked" }>["failed"] = null;
  if (wrongCrawl.length) failed = "crawl";
  else if (wrongVerdict.includes(2)) failed = "unknown";
  else if (wrongVerdict.includes(3)) failed = "small";
  else if (wrongVerdict.includes(0)) failed = "hope";
  else if (!ctrOk) failed = "ctr";
  return { kind: "checked", failed, wrongCrawl, wrongVerdict, ctrOk };
}
