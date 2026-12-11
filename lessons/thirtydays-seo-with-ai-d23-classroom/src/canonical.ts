// Day 23's own material and the program check for the practice. Source: jr-ai-learning
// seo-with-ai-days-5.ts (seo-canonical-dupes) and seo-with-ai-materials.ts (index.html, pricing.html,
// guide-1.html, not-indexed-urls.csv). Deterministic only: the pasted head is parsed, never run.

export const SITE = "https://www.example.com/";
export const PRICING = "https://www.example.com/pricing.html";

/** index.html's head as the practice pack ships it. */
export const INDEX_HEAD = `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>首页</title>
<link rel="canonical" href="http://example.com/">
</head>`;

/** pricing.html's head as the practice pack ships it: no canonical. */
export const PRICING_HEAD = `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>街角单车工坊</title>
</head>`;

export const INDEX_FIXED = INDEX_HEAD.replace("http://example.com/", SITE);
export const PRICING_FIXED = PRICING_HEAD.replace("</head>", `<link rel="canonical" href="${PRICING}">\n</head>`);

/** The rows of not-indexed-urls.csv about duplicates and redirects (the course file, word for word). */
export const REPORT_ROWS = [
  { url: "https://www.example.com/?ref=newsletter", reason: "Alternate page with proper canonical tag", verdict: "正常", why: "带参数的版本，canonical 已指向主版本" },
  { url: "https://www.example.com/pricing.html?utm_source=facebook", reason: "Alternate page with proper canonical tag", verdict: "正常", why: "同上" },
  { url: "http://example.com/", reason: "Page with redirect", verdict: "正常", why: "会跳到正式地址" },
  { url: "http://www.example.com/", reason: "Page with redirect", verdict: "正常", why: "会跳到正式地址" },
  { url: "https://www.example.com/pricing-old.html", reason: "Duplicate without user-selected canonical", verdict: "要处理", why: "和 pricing.html 重复，Google 自己挑了主版本" }
] as const;

export type CanonCheck = "index" | "pricing" | "https" | "single";
export type CanonFailure = "two" | "http" | "index" | "missing" | "to-home" | "pricing";
export type CanonResult =
  | { kind: "empty" }
  | { kind: "not-html" }
  | { kind: "checked"; passed: CanonCheck[]; failed: CanonFailure | null; indexHref: string; pricingHref: string };

const canonicals = (head: string) => {
  const doc = new DOMParser().parseFromString(`<!doctype html><html>${head}<body></body></html>`, "text/html");
  return [...doc.querySelectorAll('link[rel~="canonical" i]')].map((link) => (link.getAttribute("href") ?? "").trim());
};
/** The same address, allowing a missing trailing slash on the home page. */
const same = (href: string, want: string) => href === want || `${href}/` === want;

/** Reads both heads the way a browser would and says which of the four checks pass. */
export function inspectCanonical(indexHead: string, pricingHead: string): CanonResult {
  if (!indexHead.trim() || !pricingHead.trim()) return { kind: "empty" };
  if (!/<\s*(head|meta|title|link)\b/i.test(indexHead) || !/<\s*(head|meta|title|link)\b/i.test(pricingHead)) return { kind: "not-html" };
  const inIndex = canonicals(indexHead);
  const inPricing = canonicals(pricingHead);
  const indexHref = inIndex[0] ?? "";
  const pricingHref = inPricing[0] ?? "";
  const all = [...inIndex, ...inPricing];
  const ok: Record<CanonCheck, boolean> = {
    index: inIndex.length > 0 && same(indexHref, SITE),
    pricing: inPricing.length > 0 && same(pricingHref, PRICING),
    https: all.length > 0 && all.every((href) => /^https:\/\//i.test(href)),
    single: inIndex.length <= 1 && inPricing.length <= 1
  };
  const passed = (Object.keys(ok) as CanonCheck[]).filter((key) => ok[key]);
  let failed: CanonFailure | null = null;
  if (!ok.single) failed = "two";
  else if (!ok.https && all.length > 0) failed = "http";
  else if (!ok.index) failed = "index";
  else if (!ok.pricing) failed = inPricing.length === 0 ? "missing" : same(pricingHref, SITE) ? "to-home" : "pricing";
  return { kind: "checked", passed, failed, indexHref, pricingHref };
}
