// Day 12's own material: guide-1.html from the course practice site (jr-ai-learning
// apps/app/public/jr/thirty-days/seo-with-ai/zh/practice-site/guide-1.html), the page the lesson's
// reference ends with, and the checks a learner's edited page has to pass. Deterministic only: the
// page is parsed, never run.

/** The body of guide-1.html exactly as the practice pack ships it. */
export const ORIGINAL_BODY = `<h3>前言</h3>
<p>在当今快速发展的时代，骑行已经成为越来越多人的生活方式。无论你是初学者还是资深骑友，单车保养都是至关重要的。让我们一起深入探讨这个话题吧！</p>
<p>单车就像我们的好朋友，需要我们用心呵护。只有全面掌握保养知识，才能让爱车始终保持最佳状态。</p>
<h1>自行车多久保养一次？</h1>
<p>我们店的建议：每周骑 3 次以上通勤的，每 3 个月做一次常规保养；周末偶尔骑的，每 6 个月一次；每年做一次全面保养。下雨天骑过之后，当天把链条擦干再上油。</p>
<img src="images/IMG_4821.jpg">
<h3>刹车片</h3>
<p>刹车片剩不到 1.5 毫米就要换。刹车时有金属摩擦声，说明已经磨到底了。</p>
<img src="images/IMG_4835.jpg">
<h3>链条</h3>
<p>每骑 300 公里左右清洗一次链条，雨天骑过就提前。</p>
<img src="images/IMG_4840.jpg" alt="自行车 自行车维修 自行车保养 便宜 最好">
<h3>轮胎气压</h3>
<p>公路车一般 70–100 psi，山地车 25–35 psi，以外胎侧面印的范围为准。</p>
<img src="images/DSC00912.jpg" alt="图片">
<h2>变速</h2>
<p>换挡时有咔咔声或者跳档，先别自己拧，越拧越乱。</p>
<img src="images/screenshot-2026-07-02.png">
<p>总之，定期保养非常重要，希望这篇文章对你有所帮助！</p>`;

/** The same body after the lesson's five steps (reference outline and opening paragraph). */
export const FIXED_BODY = `<h1>自行车多久保养一次？</h1>
<p>每周骑 3 次以上通勤的，每 3 个月做一次常规保养；周末偶尔骑的，每 6 个月一次；另外每年做一次全面保养。下雨天骑过之后，当天把链条擦干再上油。</p>
<img src="images/IMG_4821.jpg">
<h2>刹车片什么时候该换？</h2>
<p>刹车片剩不到 1.5 毫米就要换。刹车时有金属摩擦声，说明已经磨到底了。</p>
<img src="images/IMG_4835.jpg">
<h2>链条多久清洗一次？</h2>
<p>每骑 300 公里左右清洗一次链条，雨天骑过就提前。</p>
<img src="images/IMG_4840.jpg" alt="自行车 自行车维修 自行车保养 便宜 最好">
<h2>轮胎气压打多少？</h2>
<p>公路车一般 70–100 psi，山地车 25–35 psi，以外胎侧面印的范围为准。</p>
<img src="images/DSC00912.jpg" alt="图片">
<h2>换挡跳档怎么办？</h2>
<p>换挡时有咔咔声或者跳档，先别自己拧，越拧越乱。</p>
<img src="images/screenshot-2026-07-02.png">
<p>总之，定期保养非常重要，希望这篇文章对你有所帮助！</p>`;

/** The page as a browser shows it, images left out (the practice pack has no image files). */
export const renderable = (body: string) =>
  `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>
body{font-family:-apple-system,"PingFang SC","Noto Sans SC",sans-serif;margin:28px 36px;color:#1f1b2d;line-height:1.6;font-size:17px}
h1{font-size:30px;margin:18px 0 10px}h2{font-size:24px;margin:16px 0 8px}h3{font-size:19px;margin:14px 0 6px}p{margin:0 0 10px}
</style></head><body>${body.replace(/<img[^>]*>/g, "")}</body></html>`;

/** The filler the lesson deletes: two openers without a number or an action. */
const FILLER = ["在当今快速发展的时代", "单车就像我们的好朋友"];

export type HeadingCheck = "h1" | "skip" | "filler" | "lead" | "img";
export type Heading = { level: number; text: string; skipped: boolean };
export type Inspection =
  | { kind: "empty" }
  | { kind: "html"; headings: Heading[]; images: number; passed: HeadingCheck[]; failed: HeadingCheck | null };

const clean = (text: string | null | undefined) => (text ?? "").replace(/\s+/g, " ").trim();

/** The headings in page order, each marked when it sits more than one level below the one before. */
export function outlineOf(body: string): Heading[] {
  const doc = new DOMParser().parseFromString(`<body>${body}</body>`, "text/html");
  let previous = 0;
  return [...doc.body.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((node) => {
    const level = Number(node.tagName.slice(1));
    const skipped = previous > 0 && level > previous + 1;
    previous = level;
    return { level, text: clean(node.textContent), skipped };
  });
}

/** Reads an edited body the way the browser would and says which of the five checks pass. */
export function inspectBody(body: string): Inspection {
  const doc = new DOMParser().parseFromString(`<body>${body}</body>`, "text/html");
  const headings = outlineOf(body);
  if (!body.trim() || (headings.length === 0 && doc.body.querySelectorAll("p").length === 0)) return { kind: "empty" };
  const h1 = doc.body.querySelectorAll("h1");
  const images = doc.body.querySelectorAll("img").length;
  const firstSentence = (() => {
    const lead = h1[0]?.nextElementSibling;
    if (!lead || lead.tagName !== "P") return "";
    return clean(lead.textContent).split(/[。！？]/)[0] ?? "";
  })();
  const ok: Record<HeadingCheck, boolean> = {
    h1: h1.length === 1 && headings[0]?.level === 1,
    skip: headings.length > 0 && headings.every((heading) => !heading.skipped),
    filler: !FILLER.some((line) => body.includes(line)),
    lead: /\d/.test(firstSentence),
    img: images >= 5
  };
  const order: HeadingCheck[] = ["h1", "skip", "filler", "lead", "img"];
  return { kind: "html", headings, images, passed: order.filter((key) => ok[key]), failed: order.find((key) => !ok[key]) ?? null };
}
