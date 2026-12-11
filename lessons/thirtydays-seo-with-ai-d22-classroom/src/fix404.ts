// Day 22's own material and the program check for the practice. Source: jr-ai-learning
// seo-with-ai-days-5.ts (seo-fix-404) and seo-with-ai-materials.ts (old-page.html, index.html,
// not-indexed-urls.csv, pages.csv). Deterministic only: the pasted code is parsed, never run.

/** old-page.html as the course practice pack ships it. */
export const OLD_PAGE = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>夏季保养优惠</title>
</head>
<body>
<h1>夏季保养优惠</h1>
<p>2025 年 12 月 1 日至 2026 年 2 月 28 日，常规保养 $69（原价 $89）。</p>
<p><a href="spring-sale.html">上一期春季活动</a></p>
</body>
</html>`;

/** The line in index.html that links to the old page. */
export const INDEX_LINE = `<p><a href="old-page.html">点击这里</a>查看优惠。</p>`;

/** The lesson's redirect page (step 4), word for word. */
export const REDIRECT_PAGE = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>夏季保养优惠已结束</title>
<meta http-equiv="refresh" content="0; url=pricing.html">
</head>
<body>
<p>这个活动已经结束，请看<a href="pricing.html">保养价格</a>。</p>
</body>
</html>`;

/** The fixed index.html line (step 3). */
export const FIXED_LINE = `<p><a href="pricing.html">查看保养价格</a>。</p>`;

export type FixCheck = "spring" | "redirect" | "inner" | "text";
export type FixFailure = "spring" | "redirect" | "delay" | "target" | "inner" | "text";
export type FixResult =
  | { kind: "empty" }
  | { kind: "not-html" }
  | { kind: "checked"; passed: FixCheck[]; failed: FixFailure | null; delay: string; target: string; linkTo: string; linkText: string };

const looksLikeHtml = (code: string) => /<\s*(!doctype|html|head|body|meta|p|a)\b/i.test(code);
const clean = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();
/** "pricing.html", "./pricing.html", "/pricing.html" or a full address ending in /pricing.html. */
const isPricing = (href: string) => /^(?:https?:\/\/[^/]+)?(?:\.?\/)?(?:[\w-]+\/)*pricing\.html$/i.test(href.trim());

/** Reads both pasted pieces the way a browser would and says which of the four checks pass. */
export function inspectFix(oldPage: string, indexLine: string): FixResult {
  if (!oldPage.trim() || !indexLine.trim()) return { kind: "empty" };
  if (!looksLikeHtml(oldPage) || !looksLikeHtml(indexLine)) return { kind: "not-html" };

  const page = new DOMParser().parseFromString(oldPage, "text/html");
  const springLinked = [...page.querySelectorAll("a[href]")].some((a) => /spring-sale/i.test(a.getAttribute("href") ?? ""));
  const refresh = page.querySelector('meta[http-equiv="refresh" i]');
  const content = refresh?.getAttribute("content") ?? "";
  const match = /^\s*([^;,\s]*)\s*(?:[;,]\s*url\s*=\s*['"]?([^'"\s]*))?/i.exec(content);
  const delay = match?.[1] ?? "";
  const target = match?.[2] ?? "";

  const line = new DOMParser().parseFromString(indexLine, "text/html");
  const link = line.querySelector("a[href]");
  const linkTo = clean(link?.getAttribute("href"));
  const linkText = clean(link?.textContent);

  const redirectFailure: FixFailure | null = !refresh ? "redirect" : Number(delay) !== 0 || delay === "" ? "delay" : !isPricing(target) ? "target" : null;
  const ok: Record<FixCheck, boolean> = {
    spring: !springLinked,
    redirect: redirectFailure === null,
    inner: Boolean(link) && isPricing(linkTo),
    text: linkText.length > 0 && !linkText.includes("点击这里") && !linkText.includes("优惠")
  };
  const passed = (Object.keys(ok) as FixCheck[]).filter((key) => ok[key]);
  const first = (["spring", "redirect", "inner", "text"] as FixCheck[]).find((key) => !ok[key]) ?? null;
  const failed: FixFailure | null = first === "redirect" ? redirectFailure : first;
  return { kind: "checked", passed, failed, delay, target, linkTo, linkText };
}
