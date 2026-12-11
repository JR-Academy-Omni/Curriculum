// Day 4's own material and the deterministic checks of the learner's styles. The browser lays the
// learner's page out in a hidden frame (no scripts allowed) and the checks read the computed styles.

import { editedFirstPage, styledFirstPage } from "./pages";

export { editedFirstPage, styledFirstPage };

/** day04-style-request.txt, word for word. */
export const STYLE_REQUEST =
  "请在我的网页 index.html 的 <head> 里、</head> 前面加一段 <style>，只改外观，不改任何内容：\n- 背景暖白色，文字深灰蓝色\n- 正文字号 18px，行距 1.7\n- 内容最宽 640px，左右居中，上下留 40px\n- 大标题深绿色，40px\n- 图片圆角 12px\n每条规则后面用 /* 一句中文 */ 说明它管什么。在 <style> 上面加一行 HTML 注释说明这一段是样式。返回完整文件。";
/** Step 2's request as the course sends it; the learner's file goes where the brackets are. */
export const ASK =
  "请在我的网页 index.html 的 <head> 里、</head> 前面加一段 <style>，只改外观，不改任何内容：背景暖白色、文字深灰蓝色；正文 18px、行距 1.7；内容最宽 640px、左右居中、上下留 40px；大标题深绿色 40px；图片圆角 12px。每条规则后面用 /* 一句中文 */ 说明它管什么，<style> 上面加一行 HTML 注释。返回完整文件。\n\n（这里粘贴你的 index.html）";
export const askWith = (code: string) => ASK.replace("（这里粘贴你的 index.html）", code.trimEnd());

/** Lines of the styled file the read slide walks (1-based). */
export const RULE_LINES = { body: [8, 15], width: [13, 14], h1: [17, 20], img: [21, 23] } as const;

/** The styled page with max-width at 420px (the demo's experiment). */
export const NARROW = styledFirstPage.replace("max-width: 640px;", "max-width: 420px;");
/** The styled page with the semicolon after line-height left off: line-height and max-width both fail. */
export const NO_SEMICOLON = styledFirstPage.replace("line-height: 1.7;", "line-height: 1.7 ");
/** <!-- --> written inside <style> above the h1 rule. */
export const ANGLE_COMMENT = styledFirstPage.replace("    h1 {", "    <!-- 标题的样式 -->\n    h1 {");
/** A pretty but unreadable colour scheme. */
export const PALE = styledFirstPage.replace("color: #1f2430;", "color: #d8d2c0;");

/* ───────────── measuring ───────────── */

export type Measure = {
  bodyBg: string; bodyColor: string; fontSize: number; lineHeight: number; maxWidth: string; marginLeft: number; marginRight: number;
  h1Color: string; h1Size: number; imgRadius: number;
};

/** Lays the page out in a hidden frame (scripts off) and reads the styles the browser computed. */
export function measure(html: string): Promise<Measure | null> {
  return new Promise((resolve) => {
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-same-origin");
    frame.style.cssText = "position:fixed;left:-3000px;top:0;width:1000px;height:800px;visibility:hidden";
    frame.onload = () => {
      try {
        const doc = frame.contentDocument!;
        const view = frame.contentWindow!;
        const body = view.getComputedStyle(doc.body);
        const h1 = doc.querySelector("h1");
        const img = doc.querySelector("img");
        const h1s = h1 ? view.getComputedStyle(h1) : null;
        resolve({
          bodyBg: body.backgroundColor, bodyColor: body.color,
          fontSize: parseFloat(body.fontSize), lineHeight: parseFloat(body.lineHeight) || 0,
          maxWidth: body.maxWidth, marginLeft: parseFloat(body.marginLeft), marginRight: parseFloat(body.marginRight),
          h1Color: h1s?.color ?? "", h1Size: h1s ? parseFloat(h1s.fontSize) : 0,
          imgRadius: img ? parseFloat(view.getComputedStyle(img).borderTopLeftRadius) : 0
        });
      } catch {
        resolve(null);
      } finally {
        frame.remove();
      }
    };
    frame.srcdoc = html;
    document.body.appendChild(frame);
  });
}

const rgb = (value: string) => (value.match(/[\d.]+/g) ?? []).map(Number);
function luminance(value: string) {
  const [r, g, b] = rgb(value).map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** WCAG contrast ratio between two computed colours. A transparent page background counts as white. */
export function contrast(fg: string, bg: string) {
  const back = rgb(bg)[3] === 0 ? "rgb(255,255,255)" : bg;
  const [a, b] = [luminance(fg), luminance(back)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}

/* ───────────── checking ───────────── */

export type CheckId = "look" | "comments" | "contrast" | "try";
export type Fault = CheckId | "semicolon" | "body" | "content";
export type Inspection = { kind: "not-html" } | { kind: "html"; passed: CheckId[]; failed: Fault | null };

/** What the page says, ignoring how it looks: the words, the picture and the link. */
export function contentOf(code: string) {
  const doc = new DOMParser().parseFromString(code, "text/html");
  doc.querySelectorAll("style").forEach((el) => el.remove());
  const words = (doc.body.textContent ?? "").replace(/\s+/g, "");
  return `${words}|${doc.querySelector("img")?.getAttribute("src") ?? ""}|${doc.querySelector("a")?.getAttribute("href") ?? ""}`;
}

/** A declaration line inside <style> with no semicolon before the next declaration. */
function missingSemicolon(css: string) {
  const lines = css.split("\n").map((line) => line.replace(/\/\*.*?\*\//g, "").trim()).filter(Boolean);
  return lines.some((line, i) => /^[a-z-]+\s*:/i.test(line) && !line.endsWith(";") && !line.endsWith("{") && /^[a-z-]+\s*:/i.test(lines[i + 1] ?? ""));
}

const WHITE = /^rgba?\(255, 255, 255(, 1)?\)$|^rgba\(0, 0, 0, 0\)$/;

export async function inspectStyles(code: string, original: string, triedNarrow: boolean): Promise<Inspection> {
  if (!/<\s*(!doctype|html|head|body)\b/i.test(code)) return { kind: "not-html" };
  const doc = new DOMParser().parseFromString(code, "text/html");
  const style = doc.querySelector("style");
  const inHead = !!style && !!style.closest("head");
  const css = style?.textContent ?? "";
  const m = await measure(code);
  if (!m) return { kind: "not-html" };
  const sameContent = contentOf(code) === contentOf(original);
  const look = !!style && !WHITE.test(m.bodyBg) && Math.round(m.fontSize) === 18 && m.maxWidth !== "none" &&
    m.marginLeft > 0 && Math.abs(m.marginLeft - m.marginRight) < 2 && Math.round(m.h1Size) === 40 && m.h1Color !== m.bodyColor && m.imgRadius > 0;
  const comments = inHead && css.includes("/*") && !css.includes("<!--");
  const readable = contrast(m.bodyColor, m.bodyBg) >= 4.5;
  const tried = triedNarrow && /max-width\s*:\s*640px/i.test(css);
  const ok: Record<CheckId, boolean> = { look: look && sameContent, comments, contrast: readable, try: tried };
  const passed = (Object.keys(ok) as CheckId[]).filter((id) => ok[id]);
  let failed: Fault | null = null;
  if (!style) failed = "look";
  else if (!inHead) failed = "body";
  else if (!sameContent) failed = "content";
  else if (missingSemicolon(css)) failed = "semicolon";
  else if (css.includes("<!--")) failed = "comments";
  else if (!look) failed = "look";
  else if (!comments) failed = "comments";
  else if (!readable) failed = "contrast";
  else if (!tried) failed = "try";
  return { kind: "html", passed, failed };
}
