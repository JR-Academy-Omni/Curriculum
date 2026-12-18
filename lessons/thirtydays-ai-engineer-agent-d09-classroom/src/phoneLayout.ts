/**
 * The app's phone layout, derived from this lesson's own styles (shared by every AI 课堂 lesson).
 *
 * Every lesson's styles.css is written for the 1600 × 900 slide. In the AI 匠人 app (`?shell=app`,
 * portrait) the slide is drawn 560 px wide and scaled to the phone, so the same rules would give
 * two- and three-column layouts that do not fit and 18 px labels that read as 11 px. Instead of a
 * second stylesheet per lesson, this walks the lesson's rules once and adds phone overrides under
 * `.layout-phone`:
 *
 * - layout grids made only of `fr` columns (`1fr 1fr`, `repeat(3, 1fr)`, `1.15fr 1fr`) become one
 *   column; wider ones (four or more) become two. Label + value rows (`150px 1fr`, `44px 1fr auto`)
 *   keep their shape.
 * - small text is raised to a readable size and the very large titles come down.
 *
 * The website (16:9, `?mode=classroom` or opened on its own) never gets the `.layout-phone` class,
 * so none of this applies there. The overrides are written `:where(.layout-phone) <selector>`: they
 * weigh exactly what the rule they replace weighs and come after it, while a hand-written
 * `.layout-phone <selector>` rule (appMode.css, or a lesson's styles.css) weighs more and still wins.
 */

const STYLE_ID = "jr-phone-layout";
/** Phone text sizes in the 560 px wide layout (× ≈ 0.65 on an iPhone). */
const MIN_TEXT = 22;
const TITLE_FROM = 40;

/** Rules that are the deck's frame, not a slide's content. */
const FRAME = /(^|[\s>+~,(])(html|body|#root|\.stage|\.deck-canvas|\.slide-slot|\.review-nav|\.layout-|\.app-mode)\b/;

function columnsOnPhone(value: string): string | null {
  const v = value.trim().replace(/\s+/g, " ");
  const repeat = /^repeat\((\d+), ?([\d.]+)fr\)$/.exec(v);
  if (repeat) {
    const n = Number(repeat[1]);
    if (n < 2) return null;
    return n >= 4 ? "repeat(2, minmax(0, 1fr))" : "minmax(0, 1fr)";
  }
  const tracks = v.split(" ");
  if (tracks.length < 2 || !tracks.every((t) => /^[\d.]+fr$/.test(t) || /^minmax\(0, ?[\d.]+fr\)$/.test(t))) return null;
  return tracks.length >= 4 ? "repeat(2, minmax(0, 1fr))" : "minmax(0, 1fr)";
}

function textOnPhone(value: string): string | null {
  const px = /^([\d.]+)px$/.exec(value.trim());
  if (!px) return null;
  const size = Number(px[1]);
  if (size < MIN_TEXT) return `${MIN_TEXT}px`;
  if (size > TITLE_FROM) return `${Math.round(TITLE_FROM + (size - TITLE_FROM) * 0.3)}px`;
  return null;
}

function scoped(selectorText: string): string | null {
  if (FRAME.test(selectorText)) return null;
  // `.slide` (the page itself) keeps its own phone rules in appMode.css.
  const parts = selectorText.split(",").map((s) => s.trim()).filter((s) => s && s !== ".slide" && !s.startsWith(".slide::"));
  if (!parts.length) return null;
  return parts.map((s) => `:where(.layout-phone) ${s}`).join(", ");
}

function collect(rules: CSSRuleList, out: string[]) {
  for (const rule of Array.from(rules)) {
    if (rule instanceof CSSStyleRule) {
      const style = rule.style;
      const changes: string[] = [];
      const columns = style.getPropertyValue("grid-template-columns");
      if (columns) {
        const next = columnsOnPhone(columns);
        if (next) changes.push(`grid-template-columns: ${next}`);
      }
      const size = style.getPropertyValue("font-size");
      if (size) {
        const next = textOnPhone(size);
        if (next) changes.push(`font-size: ${next}`);
      }
      if (!changes.length) continue;
      const selector = scoped(rule.selectorText);
      if (selector) out.push(`${selector} { ${changes.join("; ")}; }`);
    }
  }
}

/** Adds the phone overrides once (idempotent); waits for the lesson's stylesheet if it is still loading. */
export function installPhoneLayout() {
  if (document.getElementById(STYLE_ID)) return;
  const loading = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).filter((link) => !link.sheet);
  if (loading.length) {
    loading.forEach((link) => link.addEventListener("load", installPhoneLayout, { once: true }));
    return;
  }
  const out: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // another site's sheet
    }
    collect(rules, out);
  }
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = out.join("\n");
  document.head.appendChild(style);
}
