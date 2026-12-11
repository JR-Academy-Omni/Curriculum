// Day 16's own material: rows of the practice pack's queries.csv, workshop-notes.md's 37 jobs,
// business-brief.md's customer line, the lesson's reference brief, and the checks a learner's brief
// has to pass. Deterministic only.

/** queries.csv (2026-08-01 to 2026-10-31): query, clicks, impressions, CTR, position. Rows near the brake words. */
export const QUERY_ROWS: [string, number, number, string, number][] = [
  ["自行车刹车片多久换", 27, 610, "4.4%", 9.2],
  ["真空胎和内胎哪个好", 12, 1410, "0.9%", 15.2],
  ["碟刹异响", 6, 1320, "0.5%", 21.7],
  ["夏季保养优惠", 5, 350, "1.4%", 11.6],
  ["碟刹异响怎么处理", 3, 840, "0.4%", 23.4]
];

/** workshop-notes.md: 37 "noisy brake" jobs, Sep–Oct 2026. */
export const JOBS = [
  { cause: "碟片上有油污", count: 21, fix: "擦碟片、轻磨刹车片", time: "15 分钟", price: "$25" },
  { cause: "刹车片不足 1.5 毫米", count: 9, fix: "换刹车片，磨合", time: "20 分钟", price: "$25 + $35–$55" },
  { cause: "刹车片被油浸透", count: 4, fix: "换刹车片，清洁碟片", time: "25 分钟", price: "$25 + $35–$55" },
  { cause: "卡钳没对正", count: 3, fix: "重新对正卡钳", time: "10 分钟", price: "$25" }
];
export const JOB_NOTES = ["21 单油污里，17 单是客人在家用喷雾式链条油，喷的时候没挡住碟片", "新刹车片要磨合：平路上从中速刹到慢速，重复 20 次左右"];

/** The lesson's top-3 comparison (types and .example addresses only; learners write what they really see). */
export const TOP3 = [
  { kind: "骑行论坛的提问帖", host: "forum.example", has: "十几个人各说各的原因", lacks: "没有哪种原因最常见，答案互相矛盾" },
  { kind: "网店的刹车片商品页", host: "shop.example", has: "推荐买新刹车片", lacks: "没说油污可以先擦，没说怎么判断要不要换" },
  { kind: "骑行杂志的保养文章", host: "cycling-mag.example", has: "列了 5 种可能原因和清洁步骤", lacks: "没有数字，没说磨合，没说去店里多少钱" }
];

export const CUSTOMER_LINE = "我的车刹车一直吱吱响，是不是要换刹车片？";
/** business-brief.md, first lines of the customer questions (verbatim, numbered as in the file). */
export const BRIEF_LINES = ["保养一次多少钱？要多久？", CUSTOMER_LINE, "能不能今天送来今天取？", "补个胎多少钱，要不要预约？"];

export type Brief = {
  keyword: string; impressions: string; position: string;
  related: string; relatedImpressions: string;
  quote: string;
  questions: string[];
  extras: string[];
  record: string; link1: string; link2: string;
};

export const emptyBrief = (): Brief => ({
  keyword: "", impressions: "", position: "", related: "", relatedImpressions: "", quote: "",
  questions: ["", "", "", "", ""], extras: ["", "", ""], record: "", link1: "", link2: ""
});

export const REFERENCE: Brief = {
  keyword: "碟刹异响", impressions: "1320", position: "21.7",
  related: "碟刹异响怎么处理", relatedImpressions: "840",
  quote: CUSTOMER_LINE,
  questions: ["碟刹为什么会响？", "自己在家能先做什么？", "什么时候要换刹车片？", "新换的刹车片为什么刹不太住？", "到店处理要多少钱、多久？"],
  extras: [
    "37 单的真实分布：21 单油污、9 单磨薄、4 单油浸透、3 单卡钳没对正",
    "21 单油污里 17 单是喷雾式链条油喷到碟片",
    "新刹车片磨合：中速刹到慢速，约 20 次",
    "每个刹车 $25，10–25 分钟，刹车片另算 $35–$55"
  ],
  record: "workshop-notes.md（阿森的工单记录，2026 年 9–10 月）",
  link1: "https://www.sram.com/en/learn/disc-brake-troubleshooting",
  link2: "https://www.liqui-moly.com/en/gb/bike-chain-spray-p003247.html"
};

export type BriefCheck = "words" | "reader" | "questions" | "extra" | "sources";
export type Inspection = { passed: BriefCheck[]; failed: BriefCheck | null; badQuestions: number[]; weakExtras: number[] };

const num = (text: string) => Number(text.replace(/[,，\s]/g, ""));
const norm = (text: string) => text.replace(/[\s?？。.!！]/g, "");
/** Textbook openings the lesson names as the wrong outline: start-from-scratch explainers. */
const TEXTBOOK = /什么是|的历史|的优点|的定义|的种类|哪个好|品牌/;

export function inspectBrief(brief: Brief): Inspection {
  const row = (query: string) => QUERY_ROWS.find(([q]) => norm(q) === norm(query));
  const main = row(brief.keyword);
  const related = row(brief.related);
  const words = Boolean(main && related && main !== related && num(brief.impressions) === main[2] && num(brief.position) === main[4] && num(brief.relatedImpressions) === related[2]);
  const reader = BRIEF_LINES.some((line) => line.includes("刹车") && norm(line) === norm(brief.quote.replace(/^[“"]|[”"]$/g, "")));
  const badQuestions = brief.questions.map((q, i) => (!q.trim() || !/[？?]\s*$/.test(q.trim()) || TEXTBOOK.test(q) ? i : -1)).filter((i) => i >= 0);
  const unique = new Set(brief.questions.map(norm)).size === brief.questions.length;
  const filled = brief.extras.filter((e) => e.trim());
  const weakExtras = brief.extras.map((e, i) => (e.trim() && !/\d/.test(e) ? i : -1)).filter((i) => i >= 0);
  const links = [brief.link1.trim(), brief.link2.trim()];
  const ok: Record<BriefCheck, boolean> = {
    words,
    reader,
    questions: badQuestions.length === 0 && unique,
    extra: filled.length >= 3 && weakExtras.length === 0,
    sources: brief.record.trim().length >= 4 && links.every((l) => /^https:\/\/[^\s/]+\.[^\s]+/.test(l)) && links[0] !== links[1]
  };
  const order: BriefCheck[] = ["words", "reader", "questions", "extra", "sources"];
  return { passed: order.filter((key) => ok[key]), failed: order.find((key) => !ok[key]) ?? null, badQuestions, weakExtras };
}
