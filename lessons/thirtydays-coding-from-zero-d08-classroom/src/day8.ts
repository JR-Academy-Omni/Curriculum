// Day 8's own material: the request to the AI (from the lesson text) and the checks on a learner's
// style.css. The checks are measured, not guessed: the course's index.html is laid out with the
// learner's styles at 375 and at 1440 pixels (no scripts run), then the deck reads the boxes.

/** Step 3 of the lesson: what the learner sends to the AI, with their style.css pasted after it. */
export const ASK =
  "这是我个人主页的 style.css。手机宽度（375 像素）下，.about 里的照片和文字挤在一行。请只在文件末尾加样式，不要改已有的规则：1. main 最宽 760 像素，左右居中；2. .photo 加 max-width: 100%；3. 用 @media (max-width: 600px)，在窄屏时让 .about 变成上下排（flex-direction: column），nav a 变成 inline-block、上下留 8px 方便手指点。每段加一句中文注释，返回完整的 style.css。\n\n（把你的 style.css 贴在这里）";

export const PHONE = 375;
export const DESKTOP = 1440;
/** Lines of DAY8_CSS the read slide points at: main, .photo, the @media block. */
export const RULE_LINES = { main: [44, 48], photo: [50, 52], media: [54, 64] } as const;

export type Check = "keep" | "scroll" | "stack" | "center";
export const CHECK_ORDER: Check[] = ["keep", "scroll", "stack", "center"];

const ORIGINAL_RULES = ["body", "header", "nav a", ".about", ".photo"];
const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const looksLikeCss = (css: string) => /[a-z.#][^{}]*\{[^}]*:[^}]*\}/i.test(css);

/** The rules the learner had before (Day 7) are still in the file. */
export function missingRules(css: string): string[] {
  return ORIGINAL_RULES.filter((selector) => !new RegExp(`(^|[};\\s])${escape(selector)}\\s*\\{`).test(css));
}

/** At 375: is the page wider than the screen, and is the photo above the text? */
export function measurePhone(doc: Document) {
  const pageWidth = doc.documentElement.scrollWidth;
  const photo = doc.querySelector(".about .photo, .about img")?.getBoundingClientRect();
  const text = doc.querySelector(".about h2")?.getBoundingClientRect();
  // Stacked: the heading starts under the photo's left edge instead of to its right.
  const stacked = Boolean(photo && text && text.left < photo.right - 1);
  return { pageWidth, scrollOk: pageWidth <= PHONE + 1, stacked };
}

/** At 1440: is main at most 760 wide and centred? */
export function measureDesktop(doc: Document) {
  const main = doc.querySelector("main")?.getBoundingClientRect();
  if (!main) return { mainWidth: 0, centred: false };
  const left = main.left;
  const right = doc.documentElement.clientWidth - main.right;
  return { mainWidth: Math.round(main.width), centred: main.width <= 761 && Math.abs(left - right) <= 4 };
}
