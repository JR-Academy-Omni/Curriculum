// Day 15's own material: the four questions and answers from the lesson (seo-with-ai-days-3.ts faqZh,
// one data set for the visible FAQ and the JSON-LD), business-brief.md's customer questions, and the
// checks a learner's FAQ HTML and JSON-LD have to pass. Deterministic only: parsed, never run.

export type Faq = [question: string, answer: string][];

export const FAQ: Faq = [
  ["链条多久上一次油？", "每骑 300 公里左右清洗一次链条，雨天骑过就提前。下雨天骑过之后，当天把链条擦干再上油。"],
  ["刹车片多久换一次？", "没有固定月份，看厚度：刹车片剩不到 1.5 毫米就要换。刹车时有金属摩擦声，说明已经磨到底了。"],
  ["一年没保养过，会不会很贵？", "常规保养 $89，约 60 分钟；需要换的零件另算，换之前我们会先打电话告诉你价格。"],
  ["可以今天送来今天取吗？", "大部分常规保养当天取车，常规保养约 60 分钟。"]
];

/** business-brief.md: questions customers asked in the last 3 months (小周's notes, verbatim). */
export const BRIEF_QUESTIONS = [
  "保养一次多少钱？要多久？",
  "我的车刹车一直吱吱响，是不是要换刹车片？",
  "能不能今天送来今天取？",
  "补个胎多少钱，要不要预约？",
  "链条多久上一次油？",
  "电动车你们修吗？电池能换吗？",
  "我换挡老是跳，是不是链条要换了？",
  "真空胎好还是普通内胎好？我想换真空胎。",
  "冬天不骑了，车放阳台行不行？",
  "我的轮子有点摆，能修吗？",
  "你们周一开门吗？",
  "骑了一年没保养过，会不会很贵？",
  "刹车片多久换一次？",
  "你们卖二手车吗？（不卖）",
  "孩子的小车也能修吗？"
];
/** The four the lesson picks, by number in business-brief.md. */
export const PICKED = [5, 13, 12, 3];

export const faqHtml = (items: Faq) => `<h2>常见问题</h2>\n` + items.map(([q, a]) => `<h3>${q}</h3>\n<p>${a}</p>`).join("\n");

export const faqJson = (items: Faq) =>
  `<script type="application/ld+json">\n` +
  JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }, null, 2) +
  `\n</script>`;

export const HTML_START = `<h2>常见问题</h2>\n<h3></h3>\n<p></p>\n<h3></h3>\n<p></p>\n<h3></h3>\n<p></p>\n<h3></h3>\n<p></p>`;
export const JSON_START = `<script type="application/ld+json">\n\n</script>`;

export type FaqCheck = "visible" | "json" | "type" | "mismatch" | "promise";
export type Pair = { question: string; answer: string; jsonQuestion: string | null; jsonAnswer: string | null; same: boolean };
export type Inspection = { pairs: Pair[]; jsonError: string | null; passed: FaqCheck[]; failed: FaqCheck | null };

const clean = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();

/** The visible questions: each H3 under the FAQ heading with the paragraph after it. */
export function visiblePairs(html: string): { heading: boolean; pairs: { question: string; answer: string }[] } {
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
  const heading = [...doc.body.querySelectorAll("h2")].some((h) => clean(h.textContent).includes("常见问题"));
  const pairs = [...doc.body.querySelectorAll("h3")].map((h3) => {
    const next = h3.nextElementSibling;
    return { question: clean(h3.textContent), answer: next?.tagName === "P" ? clean(next.textContent) : "" };
  });
  return { heading, pairs };
}

type Entity = { "@type"?: unknown; name?: unknown; acceptedAnswer?: { "@type"?: unknown; text?: unknown } };

/** Reads the JSON inside the script tag; returns the parse error with its line when it is not JSON. */
export function readJson(code: string): { data: unknown; error: string | null } {
  const inner = code.replace(/^\s*<script[^>]*>/i, "").replace(/<\/script>\s*$/i, "").trim();
  if (!inner) return { data: null, error: "代码是空的" };
  if (/[“”]/.test(inner)) {
    const line = inner.slice(0, inner.search(/[“”]/)).split("\n").length;
    return { data: null, error: `第 ${line} 行有弯引号“”，JSON 只认直引号 "` };
  }
  try {
    return { data: JSON.parse(inner), error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const at = /position (\d+)/.exec(message);
    const line = at ? inner.slice(0, Number(at[1])).split("\n").length : null;
    return { data: null, error: line ? `第 ${line} 行附近读不出来：多半是逗号或引号` : "读不出来：多半是逗号或引号" };
  }
}

export function inspectFaq(html: string, code: string): Inspection {
  const visible = visiblePairs(html);
  const { data, error } = readJson(code);
  const root = (data ?? {}) as { "@type"?: unknown; mainEntity?: unknown };
  const entities: Entity[] = Array.isArray(root.mainEntity) ? (root.mainEntity as Entity[]) : [];
  const typed = !error && root["@type"] === "FAQPage" && entities.length >= 4 && entities.every((e) => e["@type"] === "Question" && typeof e.name === "string" && e.acceptedAnswer?.["@type"] === "Answer" && typeof e.acceptedAnswer?.text === "string");
  const pairs: Pair[] = visible.pairs.map((pair, i) => {
    const entity = entities.find((e) => typeof e.name === "string" && clean(e.name) === pair.question) ?? entities[i];
    const jsonQuestion = typeof entity?.name === "string" ? entity.name : null;
    const jsonAnswer = typeof entity?.acceptedAnswer?.text === "string" ? entity.acceptedAnswer.text : null;
    return { ...pair, jsonQuestion, jsonAnswer, same: jsonQuestion !== null && jsonAnswer !== null && clean(jsonQuestion) === pair.question && clean(jsonAnswer) === pair.answer };
  });
  const ok: Record<FaqCheck, boolean> = {
    visible: visible.heading && visible.pairs.length >= 4 && visible.pairs.every((p) => p.question && p.answer),
    json: error === null,
    type: typed,
    mismatch: typed && pairs.length === entities.length && pairs.every((p) => p.same),
    promise: !/保证|最便宜|最好/.test(html + code)
  };
  const order: FaqCheck[] = ["visible", "json", "type", "mismatch", "promise"];
  return { pairs, jsonError: error, passed: order.filter((key) => ok[key]), failed: order.find((key) => !ok[key]) ?? null };
}
