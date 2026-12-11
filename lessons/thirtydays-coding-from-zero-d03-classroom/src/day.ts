// Day 3's own material and the deterministic checks of the learner's three hand edits.
// Material: word for word from the course text (cfz-manual-edits).

import { MDN_CSS, commentedFirstPage, editedFirstPage } from "./pages";

export { commentedFirstPage, editedFirstPage };

/** day03-three-edits.txt */
export const THREE_EDITS = [
  { line: 8, what: "标题", short: "只换 <h1> 和 </h1> 中间的字，改成一句招呼", how: "把 <h1> 和 </h1> 中间的名字，改成一句打招呼的话，比如“你好，我是小飞”。" },
  { line: 10, what: "图片", short: "新照片放进文件夹，起英文小写的名字；src 改成它，alt 描述新照片", how: "把新照片放进文件夹，起一个英文小写的名字（比如 cat.jpg）；把 src=\"photo.jpg\" 改成新名字，alt 改成描述新照片的一句话。" },
  { line: 11, what: "链接", short: "href 换成 MDN 的 CSS 页面，链接文字也换掉，网址从 https:// 开始", how: `把 href 改成 ${MDN_CSS} ，链接文字改成“下一步要学的 CSS 资料”。` }
] as const;

/** The teacher's file after each of the three edits, in order (index 0 = before). */
const lines = (code: string) => code.split("\n");
export const STAGES: string[] = (() => {
  const before = lines(commentedFirstPage);
  const after = lines(editedFirstPage);
  const out = [commentedFirstPage];
  const current = [...before];
  for (const n of [8, 10, 11]) {
    current[n - 1] = after[n - 1];
    out.push(current.join("\n"));
  }
  return out;
})();

/** The link with https:// left off (the class question). */
export const NO_HTTPS_LINE = `<a href="developer.mozilla.org/zh-CN/docs/Web/CSS">下一步要学的 CSS 资料</a>`;

export type CheckId = "heading" | "image" | "link" | "comments";
export type Fault = CheckId | "closing" | "broken" | "https";
export type Inspection =
  | { kind: "not-html" }
  | { kind: "html"; passed: CheckId[]; failed: Fault | null };

const BEFORE = new DOMParser().parseFromString(commentedFirstPage, "text/html");
const text = (el: Element | null | undefined) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

/** Checks the three edits against the Day 2 file. `files` = the picture names in the folder. */
export function inspectEdits(code: string, files: string[]): Inspection {
  if (!/<\s*(!doctype|html|body|h1)\b/i.test(code)) return { kind: "not-html" };
  const doc = new DOMParser().parseFromString(code, "text/html");
  const h1 = doc.querySelector("h1");
  // </h1> deleted: the browser keeps the heading open, so the paragraph ends up inside it.
  const closing = !!h1 && !h1.querySelector("p, img, a") && /<\/h1>/i.test(code);
  const heading = closing && text(h1).length > 0 && text(h1) !== text(BEFORE.querySelector("h1"));
  const img = doc.querySelector("img");
  const src = img?.getAttribute("src") ?? "";
  const imageChanged = !!img && src !== "photo.jpg" && (img.getAttribute("alt") ?? "") !== (BEFORE.querySelector("img")?.getAttribute("alt") ?? "");
  const shows = files.includes(src);
  const a = doc.querySelector("a");
  const href = a?.getAttribute("href") ?? "";
  const https = /^https:\/\//i.test(href);
  const linkChanged = !!a && /developer\.mozilla\.org\/[a-z-]+\/docs\/Web\/CSS\/?$/i.test(href) && text(a) !== text(BEFORE.querySelector("a"));
  const imgLine = code.split("\n").find((line) => /<img\b/i.test(line.split("<!--")[0])) ?? "";
  const comment = imgLine.includes("<!--") ? imgLine.slice(imgLine.indexOf("<!--")) : "";
  const comments = !!src && src !== "photo.jpg" && comment.includes(src) && !comment.includes("photo.jpg");
  const ok: Record<CheckId, boolean> = { heading, image: imageChanged && shows, link: linkChanged && https, comments };
  const passed = (Object.keys(ok) as CheckId[]).filter((id) => ok[id]);
  let failed: Fault | null = null;
  if (!closing) failed = "closing";
  else if (!heading) failed = "heading";
  else if (!imageChanged) failed = "image";
  else if (!shows) failed = "broken";
  else if (!https && a) failed = /developer\.mozilla\.org/i.test(href) ? "https" : "link";
  else if (!ok.link) failed = "link";
  else if (!comments) failed = "comments";
  return { kind: "html", passed, failed };
}
