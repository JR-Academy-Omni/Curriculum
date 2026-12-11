// Day 24's material and the program check for the practice. Source: jr-ai-learning
// seo-with-ai-days-5.ts (seo-quick-answers) and seo-with-ai-materials.ts (pricing.html, guide-1.html,
// workshop-notes.md). Deterministic only: no model is asked anything.

/** pricing.html's price table, word for word. */
export const PRICE_ROWS = [
  ["常规保养", "$89", "约 60 分钟"],
  ["全面保养（含拆洗传动）", "$169", "约 2.5 小时"],
  ["补胎（人工，不含内胎）", "$20", "约 20 分钟"],
  ["刹车调整（每个）", "$25", "约 15 分钟"],
  ["变速调整", "$35", "约 20 分钟"],
  ["轮组调圈（每个）", "$30", "约 30 分钟"],
  ["电动自行车保养", "$119", "约 90 分钟"]
] as const;
export const PRICE_NOTE = "零件另算，换之前先打电话告诉你价格。";

/** The fact list for "自行车保养多少钱？", each with where it comes from (lesson step 2). */
export const PRICING_FACTS = [
  { fact: "常规保养 $89，约 60 分钟", from: "价格表" },
  { fact: "全面保养（含拆洗传动）$169，约 2.5 小时", from: "价格表" },
  { fact: "价格是澳元，含 GST", from: "价格表表头" },
  { fact: "零件另算，换之前先打电话告诉你价格", from: "价格表下面那句" }
] as const;

/** The course's quick answer for pricing.html (the lesson's reference table). */
export const PRICING_ANSWER = "常规保养 $89，约 60 分钟；全面保养（含拆洗传动）$169，约 2.5 小时。价格含 GST，零件另算，换零件之前我们会先打电话告诉你价格。";

/** All three course answers, from the reference table. */
export const ANSWERS = [
  { page: "guide-1.html", question: "自行车多久保养一次？", before: "标题下面没有独立的短答案段", text: "每周通勤骑 3 次以上的，每 3 个月做一次常规保养；周末偶尔骑的，每 6 个月一次；不管骑多少，每年做一次全面保养。下雨天骑过后，当天把链条擦干再上油。", from: "guide-1.html 正文" },
  { page: "pricing.html", question: "自行车保养多少钱？", before: "页面直接从价格表开始，没有问句标题和短答案", text: PRICING_ANSWER, from: "pricing.html 价格表" },
  { page: "squeaky-disc-brakes.html", question: "碟刹为什么会响？", before: "这个位置没有独立的短答案段", text: "碟刹异响最常见的原因是碟片沾了油：我们 2026 年 9–10 月接的 37 单里有 21 单是。先用异丙醇擦碟片，刹车片表面轻磨；刹车片被油浸透或不足 1.5 毫米就换新的。", from: "workshop-notes.md" }
] as const;

/** Characters counted the way the lesson says: every Chinese character, digit, letter and punctuation mark counts as 1, spaces do not. */
export const countChars = (text: string) => text.replace(/\s/g, "").length;

/** Every number that appears on pricing.html. */
const PAGE_NUMBERS = new Set(PRICE_ROWS.flatMap(([, price, time]) => [price.slice(1), time.replace(/[^\d.]/g, "")]));
const CONTEXT = /如上所述|如上|综上|上表|下表|见下|以下|我们公司|本公司/;
const SLOGAN = /专业|值得信赖|最好|一站式|顶级|最优惠|贴心|放心/;

export type QaCheck = "length" | "first" | "fact" | "plain";
export type QaFailure = "context" | "slogan" | "fact" | "first" | "length";
export type QaResult =
  | { kind: "empty" }
  | { kind: "checked"; passed: QaCheck[]; failed: QaFailure | null; count: number; first: string; strayNumbers: string[] };

/** Checks one quick answer for "自行车保养多少钱？" against pricing.html. */
export function inspectAnswer(text: string): QaResult {
  const clean = text.trim();
  if (!clean) return { kind: "empty" };
  const count = countChars(clean);
  const first = clean.split(/[。；;！？\n]/)[0] ?? "";
  const numbers = clean.match(/\d+(?:\.\d+)?/g) ?? [];
  const strayNumbers = [...new Set(numbers.filter((n) => !PAGE_NUMBERS.has(n)))];
  const context = CONTEXT.test(clean);
  const slogan = SLOGAN.test(clean);
  const ok: Record<QaCheck, boolean> = {
    length: count >= 40 && count <= 80,
    first: /\$?\s?(89|169)\b/.test(first) || /89|169/.test(first),
    fact: numbers.length > 0 && strayNumbers.length === 0,
    plain: !context && !slogan
  };
  const passed = (Object.keys(ok) as QaCheck[]).filter((key) => ok[key]);
  let failed: QaFailure | null = null;
  if (context) failed = "context";
  else if (slogan) failed = "slogan";
  else if (!ok.fact && strayNumbers.length > 0) failed = "fact";
  else if (!ok.first) failed = "first";
  else if (!ok.length) failed = "length";
  return { kind: "checked", passed, failed, count, first, strayNumbers };
}
