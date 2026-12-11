// Day 9's own material: the request to the AI (from the lesson text) and the checks on the
// <section id="work"> the learner pastes back. The checks read the HTML with DOMParser; nothing runs.

import { DAY8_HTML } from "./homepageCode";

/** Step 3 of the lesson: what the learner sends to the AI, with their Work section pasted after it. */
export const ASK =
  "这是我个人主页“做过的事”那一块的 HTML。请把里面的 <ul> 换成 3 张卡片：外面一个 <div class=\"cards\">，里面 3 个 <article class=\"card\">，每个有 <h3> 标题、<p> 一句话说明、一个 class=\"card-link\" 的链接位。第 1 张链接到 first-page.html，文字写“打开看看”；第 2 张没有网址，用 <span class=\"card-link\"> 写“没有网页版”；第 3 张是“记账小工具”，用 <span class=\"card-link\"> 写“第 26 天上线”。3 张都用同一个 class，文字照我原来的写，不要改。只返回这一个 section 的完整代码。\n\n（把你的 <section id=\"work\"> 整段贴在这里）";

export type Check = "three" | "same" | "parts" | "links";
export const CHECK_ORDER: Check[] = ["three", "same", "parts", "links"];

export type Inspection = { ok: Record<Check, boolean>; found: Record<Check, string>; section: string } | null;

/** null when the paste has no cards at all (no article and no section). */
export function inspectCards(code: string): Inspection {
  const doc = new DOMParser().parseFromString(`<body>${code}</body>`, "text/html");
  const articles = [...doc.querySelectorAll("article")];
  const section = doc.querySelector("section#work") ?? doc.querySelector("section");
  if (!articles.length && !section) return null;
  const wrap = doc.querySelector("div.cards");
  const inWrap = wrap ? [...wrap.children].filter((el) => el.tagName === "ARTICLE") : [];
  const classes = articles.map((a) => a.getAttribute("class") ?? "");
  const odd = classes.filter((c) => c !== "card");
  const missingParts = articles
    .map((a, i) => {
      const lack = [
        a.querySelector("h3") ? "" : "h3",
        a.querySelector("p") ? "" : "p",
        a.querySelector(".card-link") ? "" : "card-link"
      ].filter(Boolean);
      return lack.length ? `第 ${i + 1} 张少 ${lack.join("、")}` : "";
    })
    .filter(Boolean);
  const first = articles[0]?.querySelector(".card-link");
  const third = articles[2]?.querySelector(".card-link");
  const firstOk = first?.tagName === "A" && first.getAttribute("href") === "first-page.html";
  const thirdOk = third?.tagName === "SPAN" && /第\s*26\s*天/.test(third.textContent ?? "");
  const ok: Record<Check, boolean> = {
    three: Boolean(wrap) && inWrap.length === 3 && articles.length === 3,
    same: articles.length > 0 && odd.length === 0,
    parts: articles.length > 0 && missingParts.length === 0,
    links: firstOk && thirdOk
  };
  const found: Record<Check, string> = {
    three: wrap ? `div.cards 里有 ${inWrap.length} 个 article` : `没找到 div.cards，共 ${articles.length} 个 article`,
    same: !articles.length ? "还没有 article" : odd.length ? `有 class 写成了 ${odd.map((c) => c || "（空）").join("、")}` : `${articles.length} 张都是 card`,
    parts: !articles.length ? "还没有 article" : missingParts.length ? missingParts.join("；") : "标题、说明、链接位都有",
    links: !firstOk
      ? `第 1 张的链接位：${first ? `<${first.tagName.toLowerCase()}${first.getAttribute("href") ? ` href="${first.getAttribute("href")}"` : ""}>` : "没有"}`
      : !thirdOk
        ? `第 3 张的链接位：${third ? `<${third.tagName.toLowerCase()}>${third.textContent ?? ""}` : "没有"}`
        : "first-page.html；第 26 天上线"
  };
  const sectionHtml = section ? section.outerHTML : `<section id="work"><h2>做过的事</h2>${code}</section>`;
  return { ok, found, section: sectionHtml };
}

/** Day 8's index.html with the Work section swapped for `section`. */
export function withWork(section: string, html = DAY8_HTML) {
  return html.replace(/<section id="work">[\s\S]*?<\/section>/, section);
}
