// Day 2's own material and the deterministic checks of the learner's commented page.
// Material and prompt: word for word from the course text (cfz-line-comments).

import { commentedFirstPage, firstPage } from "./pages";

/** lines-to-add.txt: the two lines pasted below the <p> line. */
export const LINES_TO_ADD = `  <img src="photo.jpg" alt="我的照片" width="200">
  <p><a href="https://developer.mozilla.org/zh-CN/docs/Web/HTML">我在看的 HTML 入门资料</a></p>`;

/** Step 3's request to the AI; the learner's file goes where the brackets are. */
export const ASK =
  "下面是我的网页文件 index.html。请在每一行末尾加一条 HTML 注释（写法是 <!-- 注释 -->），用一句大白话说这一行在做什么。标题、段落、图片、链接这四行的注释要以“标题：”“段落：”“图片：”“链接：”开头。原来的代码一个字都不要改，返回完整文件。\n\n（这里粘贴你的 index.html）";
export const askWith = (code: string) => ASK.replace("（这里粘贴你的 index.html）", code.trimEnd());

/** The teacher's page after pasting the two lines (step 2), before comments. */
export const WITH_TWO_LINES = firstPage.replace(
  "  <p>我是小飞老师，今天陪你写出第一个网页。</p>\n",
  `  <p>我是小飞老师，今天陪你写出第一个网页。</p>\n${LINES_TO_ADD.replace("我的照片", "小飞的照片")}\n`
);

export { commentedFirstPage, firstPage };

/** Lines of the finished file that show on the page (1-based): heading, paragraph, image, link. */
export const SHOWN_LINES = { heading: 8, paragraph: 9, image: 10, link: 11 } as const;

/** The commented page with the paragraph's comment left open: everything after it vanishes. */
export const HALF_PAGE = commentedFirstPage.replace("<!-- 段落：一段正文 -->", "<!-- 段落：一段正文");

export type CheckId = "add" | "every" | "match" | "closed";
export type Inspection =
  | { kind: "empty" }
  | { kind: "not-html" }
  | { kind: "html"; passed: CheckId[]; failed: CheckId | null; wrongLine: number | null };

const KEYWORD: { tag: RegExp; word: string }[] = [
  { tag: /<h1\b/i, word: "标题" },
  { tag: /<img\b/i, word: "图片" },
  { tag: /<a\b/i, word: "链接" },
  { tag: /<p\b/i, word: "段落" }
];

/** Reads the pasted page and says which of the four checks pass (the browser's own parser, nothing run). */
export function inspectCommented(code: string): Inspection {
  if (!code.trim()) return { kind: "empty" };
  if (!/<\s*(!doctype|html|head|body|h1|p)\b/i.test(code)) return { kind: "not-html" };
  const lines = code.split("\n").map((line, i) => ({ n: i + 1, text: line })).filter((line) => line.text.trim());
  const opens = (code.match(/<!--/g) ?? []).length;
  const closes = (code.match(/-->/g) ?? []).length;
  const closed = opens === closes && lines.every((line) => line.text.lastIndexOf("<!--") <= line.text.lastIndexOf("-->"));
  const doc = new DOMParser().parseFromString(code, "text/html");
  const img = doc.querySelector("img[src]");
  const link = [...doc.querySelectorAll("a[href]")].find((a) => /^https?:\/\//i.test(a.getAttribute("href") ?? ""));
  const added = /<img\b[^>]*\bsrc\s*=/i.test(code) && /<a\b[^>]*\bhref\s*=\s*["']https?:\/\//i.test(code);
  const every = lines.every((line) => /<!--[\s\S]*?(-->|$)/.test(line.text));
  // Each keyword sits on a line holding its tag; a line's comment is the text after its last <!--.
  let wrongLine: number | null = null;
  const commentOf = (text: string) => (text.includes("<!--") ? text.slice(text.lastIndexOf("<!--") + 4).replace(/-->\s*$/, "").trim() : "");
  const match = KEYWORD.every(({ tag, word }) => {
    const line = lines.find((l) => tag.test(l.text.split("<!--")[0]) && (word !== "段落" || !/<a\b/i.test(l.text.split("<!--")[0])));
    if (!line) return false;
    const ok = commentOf(line.text).startsWith(word);
    if (!ok && wrongLine === null) wrongLine = line.n;
    return ok;
  });
  const ok: Record<CheckId, boolean> = { add: added && (!closed || (!!img && !!link)), every, match, closed };
  const order: CheckId[] = ["add", "closed", "every", "match"];
  const passed = (["add", "every", "match", "closed"] as CheckId[]).filter((id) => ok[id]);
  return { kind: "html", passed, failed: order.find((id) => !ok[id]) ?? null, wrongLine };
}
