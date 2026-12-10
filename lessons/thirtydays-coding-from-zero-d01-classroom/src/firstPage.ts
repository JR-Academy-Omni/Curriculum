// Day 1's own material: the request to the AI, the page the teacher makes, and the checks a
// learner's pasted page has to pass. Deterministic only: the page is parsed, never run.

/** What the learner copies, fills in and sends to the AI. */
export const ASK =
  "请帮我写一个最简单的网页文件 index.html。浏览器标签和页面大标题都写我的名字：【你的名字】。大标题下面一段写我的一句话介绍：【你的一句话介绍】。只用 HTML，返回完整代码，不要省略。";

/** The teacher's request in the demo: the same words with his own name and line filled in. */
export const DEMO_ASK = ASK.replace("【你的名字】", "小飞").replace("【你的一句话介绍】", "我是小飞老师，今天陪你写出第一个网页");

/** The page the AI returns in the demo (11 lines; the narration points at lines 5, 8 and 9). */
export const DEMO_HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>小飞</title>
</head>
<body>
  <h1>小飞</h1>
  <p>我是小飞老师，今天陪你写出第一个网页。</p>
</body>
</html>`;

/** The page on the cover: the shape every learner's page takes. */
export const COVER_HTML = DEMO_HTML.replace("<title>小飞</title>", "<title>你的名字</title>")
  .replace("<h1>小飞</h1>", "<h1>你的名字</h1>")
  .replace("我是小飞老师，今天陪你写出第一个网页。", "这里是你的一句话介绍。");

/** Lines of DEMO_HTML that carry the learner's own words (1-based). */
export const CONTENT_LINES = { title: 5, heading: 8, intro: 9 } as const;

export const TEACHER_NAME = "小飞";

export type PageCheck = "title" | "heading" | "intro";
export type Inspection =
  | { kind: "empty" }
  | { kind: "not-html" }
  | { kind: "html"; title: string; heading: string; intro: string; passed: PageCheck[]; failed: PageCheck | "copied" | null };

const clean = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();

/** Reads a pasted page the way the browser would and says which of the three content checks pass. */
export function inspectPage(code: string): Inspection {
  if (!code.trim()) return { kind: "empty" };
  if (!/<\s*(!doctype|html|head|body|title|h1|p)\b/i.test(code)) return { kind: "not-html" };
  const doc = new DOMParser().parseFromString(code, "text/html");
  const title = clean(doc.title);
  const heading = clean(doc.querySelector("h1")?.textContent);
  const intro = clean([...doc.querySelectorAll("p")].map((p) => p.textContent).find((text) => clean(text)));
  const ok: Record<PageCheck, boolean> = {
    title: title.length > 0 && !title.includes("【"),
    heading: heading.length > 0 && !heading.includes("【") && heading !== TEACHER_NAME,
    intro: intro.length > 0 && !intro.includes("【") && !intro.includes("小飞老师")
  };
  const passed = (Object.keys(ok) as PageCheck[]).filter((key) => ok[key]);
  const firstFail = (["title", "heading", "intro"] as PageCheck[]).find((key) => !ok[key]) ?? null;
  // The demo's name left in place is its own mistake: the teacher's reply says so.
  const failed = firstFail === "heading" && heading === TEACHER_NAME ? "copied" : firstFail;
  return { kind: "html", title, heading, intro, passed, failed };
}
