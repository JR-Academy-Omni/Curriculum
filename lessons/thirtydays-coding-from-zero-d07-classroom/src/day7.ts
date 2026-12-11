// Day 7's own material: the request to the AI (from the lesson text) and the checks a learner's
// pasted index.html has to pass. Deterministic only: the page is parsed, never run.

import { DAY7_HTML } from "./homepageCode";

/** Step 2 of the lesson: what the learner sends to the AI, with their Day 6 draft pasted after it. */
export const ASK =
  "请根据下面的内容草稿，帮我写一个个人主页文件 index.html。要求：1. 只用 HTML，在 head 里用 <link rel=\"stylesheet\" href=\"style.css\"> 引用样式，并加上 <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">；2. 顶部 header 里是我的名字（h1）和 nav，nav 里三个链接：关于我（#about）、做过的事（#work）、联系我（#contact）；3. main 里三个 section，id 分别是 about、work、contact；about 这块的 section 加 class=\"about\"，里面放 <img class=\"photo\" src=\"photo.jpg\" alt=\"我的照片\">；4. 做过的事用 ul 列出 3 件；5. 联系我用 mailto 链接；6. 文字一个字都不要改，返回完整代码。\n\n（把你的草稿贴在这里）";

export const SECTION_IDS = ["about", "work", "contact"] as const;
/** Lines of DAY7_HTML the read slide points at: each menu link and the section it jumps to. */
export const PAIRS = { about: [13, 19], work: [14, 26], contact: [15, 34] } as const;

export type Check = "sections" | "nav" | "css" | "list";
export const CHECK_ORDER: Check[] = ["sections", "nav", "css", "list"];
export type Inspection =
  | { kind: "empty" }
  | { kind: "not-html" }
  | { kind: "html"; passed: Check[]; failed: Check | null; found: Record<Check, string> };

/** Reads a pasted index.html the way the browser would and says which of the four checks pass. */
export function inspectHomepage(code: string): Inspection {
  if (!code.trim()) return { kind: "empty" };
  if (!/<\s*(!doctype|html|head|body|section|header|nav)\b/i.test(code)) return { kind: "not-html" };
  const doc = new DOMParser().parseFromString(code, "text/html");
  const sections = [...doc.querySelectorAll("section")];
  const ids = sections.map((s) => s.id).filter(Boolean);
  const sectionsOk = SECTION_IDS.every((id) => sections.some((s) => s.id === id && s.querySelector("h2")));

  const links = [...doc.querySelectorAll("nav a, header a")].map((a) => a.getAttribute("href") ?? "").filter((h) => h.startsWith("#"));
  const navOk = SECTION_IDS.every((id) => links.includes(`#${id}`)) && links.every((h) => ids.includes(h.slice(1)));

  const sheets = [...doc.querySelectorAll("link")].filter((l) => (l.getAttribute("rel") ?? "").toLowerCase() === "stylesheet");
  const cssOk = sheets.some((l) => (l.getAttribute("href") ?? "").trim() === "style.css");

  const items = doc.querySelector("section#work ul")?.querySelectorAll("li").length ?? 0;
  const listOk = items === 3;

  const ok: Record<Check, boolean> = { sections: sectionsOk, nav: navOk, css: cssOk, list: listOk };
  const found: Record<Check, string> = {
    sections: ids.length ? `section 的 id：${ids.join("、")}` : "没找到 section",
    nav: links.length ? `导航：${links.join("  ")}` : "导航里没有 # 开头的链接",
    css: sheets.length ? `link：${sheets.map((l) => l.getAttribute("href")).join("、")}` : "head 里没有 link",
    list: `做过的事：${items} 条`
  };
  const passed = CHECK_ORDER.filter((key) => ok[key]);
  return { kind: "html", passed, failed: CHECK_ORDER.find((key) => !ok[key]) ?? null, found };
}

/** The finished page of the lesson ("做完是这样"). */
export const REFERENCE_HTML = DAY7_HTML;
