// Day 25's material and the program check for the practice. Source: jr-ai-learning
// seo-with-ai-days-5.ts (seo-ai-search-audit: steps, mistakes, reference table) and
// seo-with-ai-materials.ts (queries.csv). The reference table writes sources as a type plus an
// .example domain; the practice rows reuse those, and three of the four carry one of the lesson's
// listed mistakes. Deterministic only.

/** The five core questions with their Search Console numbers (queries.csv) and the reference result. */
export const CORE = [
  { q: "自行车多久保养一次？", query: "自行车多久保养一次", imp: 3240, ctr: "1.0%", pos: 8.4, page: "guide-1.html", google: "出现了", next: "再加一张按骑行频率分档的表" },
  { q: "自行车保养多少钱？", query: "自行车保养多少钱", imp: 1720, ctr: "5.1%", pos: 5.9, page: "pricing.html", google: "没出现", next: "价格表旁边加“最后更新”日期" },
  { q: "刹车调整服务有哪些？", query: "刹车调整 服务", imp: 920, ctr: "3.6%", pos: 8.8, page: "services.html", google: "没出现", next: "“刹车调整”一节补包含的步骤和用时" },
  { q: "碟刹为什么会响？", query: "碟刹异响", imp: 1320, ctr: "0.5%", pos: 21.7, page: "新文章", google: "出现了", next: "保持一手数据和照片，等收录后再看" },
  { q: "冬天自行车怎么存放？", query: "冬天自行车怎么存放", imp: 540, ctr: "0.4%", pos: 26.8, page: "winter-bike-storage.html", google: "出现了", next: "照编号清单结构补内容" }
] as const;

/** The five things to look for on a cited page (lesson step 4). */
export const FIVE = ["问句标题，下面马上给答案", "表格或编号步骤", "一手数据（自己测的数字、自己拍的照片）", "日期或作者", "条件和例外"] as const;

/** The three patterns the reference table found. */
export const FINDINGS = [
  { head: "问句标题 + 马上给答案", proof: "多久保养、碟刹、冬天存放三行都是" },
  { head: "价格类：有表，写了日期", proof: "保养多少钱：价格对比页按服务列价格区间，写了更新日期" },
  { head: "步骤类：编号步骤和照片", proof: "碟刹：维修帮助文章先列原因再给做法，有照片；厂商页有规格" }
] as const;

export type Verdict = "good" | "ghost" | "url" | "vague";
export const VERDICTS: { id: Verdict; label: string }[] = [
  { id: "good", label: "合格" },
  { id: "ghost", label: "没出现却写了来源" },
  { id: "url", label: "网址不是复制来的" },
  { id: "vague", label: "下一步没法下手" }
];

/** Four draft observation rows: one sound, three each with one of the lesson's mistakes. */
export const RECORDS: { q: string; google: string; source: string; next: string; answer: Verdict }[] = [
  { q: "自行车多久保养一次？", google: "出现了", source: "https://brand-care.example/bike-service-guide", next: "再加一张按骑行频率分档的表", answer: "good" },
  { q: "自行车保养多少钱？", google: "没出现", source: "https://price-guide.example/bike-service-prices", next: "价格表旁边加“最后更新”日期", answer: "ghost" },
  { q: "碟刹为什么会响？", google: "出现了", source: "某个维修网站", next: "保持一手数据和照片，等收录后再看", answer: "url" },
  { q: "冬天自行车怎么存放？", google: "出现了", source: "https://club.example/winter-bike-storage", next: "优化内容，争取被引用", answer: "vague" }
];

export type AuditResult =
  | { kind: "incomplete"; missing: number }
  | { kind: "checked"; wrongRows: number[]; failed: Verdict | null };

/** Compares the learner's picks with the answers; the first wrong row decides the feedback. */
export function inspectAudit(picks: (Verdict | "")[]): AuditResult {
  const missing = picks.filter((p) => !p).length;
  if (missing) return { kind: "incomplete", missing };
  const wrongRows = RECORDS.map((row, i) => (picks[i] === row.answer ? -1 : i)).filter((i) => i >= 0);
  return { kind: "checked", wrongRows, failed: wrongRows.length ? RECORDS[wrongRows[0]].answer : null };
}
