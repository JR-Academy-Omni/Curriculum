import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 20 (series seo-with-ai, day seo-publish-submit).
 * Source: jr-ai-learning docs/30-days-series/plans/seo-with-ai.json day 20 and content/thirty-days/
 * seo-with-ai-days-4.ts (publish record, URL Inspection wording, the two internal links, mistakes);
 * link spots from the course's practice site guide-1.html and services.html.
 * Visual: Day 1's talk-deck-3d look; the question and the practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");
const PAGE = "squeaky-disc-brakes.html";

/** The day's result: the publish record. */
function RecordCard() {
  return (
    <div className="record">
      <span className="record-title">发布记录</span>
      <dl>
        <dt>网址</dt><dd className="mono url-dd" lang="en">{PAGE}</dd>
        <dt>打开状态</dt><dd><span className="verified">200</span></dd>
        <dt>网址检查</dt><dd>网址不在 Google 上 · 已请求编入索引</dd>
        <dt>内链</dt><dd>guide-1.html、services.html 各 1 条</dd>
      </dl>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">发布新文章</span><br />并提交收录</h1>
          <p className="lead cover-in">把写了四天的《碟刹异响怎么处理？》发布上线，确认能打开，加 2 条内链，再到 Search Console 请求编入索引。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="cover-stage">
          <Orbit items={["200", "内链", "网址检查", "实时测试", "第 26 天"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <RecordCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · why ───────────── */

const THREE = [
  { no: "01", head: "能打开", body: "发布，确认状态码是 200", tone: "sky" },
  { no: "02", head: "有人链到它", body: "从 2 个旧页面加内链，免得成了没人链接的孤岛", tone: "mint" },
  { no: "03", head: "请求编入索引", body: "Search Console 网址检查里提交", tone: "sunshine" }
] as const;

function WhySlide() {
  const step = useStep("why");
  return (
    <Frame slideId="why" eyebrow="讲解" title="写好了，不等于搜得到">
      <div className="show-cards">
        {THREE.map((item, i) => (
          <article key={item.no} className={`show-card wash-${item.tone} flip3d${at(step, i === 0 ? 0 : i === 1 ? 1 : 2)}`}>
            <span className="show-no">{item.no}</span>
            <strong>{item.head}</strong>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 2)}`}>Google 的文档说：抓取可能要几天到几周；请求编入索引也不保证一定收录。</p>
    </Frame>
  );
}

/* ───────────── 3 · inspect (night: three result lines) ───────────── */

const LINES = [
  { where: "检查结果", says: "网址不在 Google 上", means: "还没收录。新页面多半是这句，正常", tone: "sunshine" },
  { where: "实时测试", says: "网址可供 Google 使用", means: "Google 现在能读到这一页，不等于已收录", tone: "sky" },
  { where: "请求编入索引", says: "已请求", means: "排上队了：什么时候收录、收不收录，Google 决定", tone: "mint" }
] as const;

function InspectSlide() {
  const step = useStep("inspect");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="inspect" eyebrow="讲解 · 网址检查" title="三句原话，各是什么意思" tone="night">
      <div className="pitfalls">
        {LINES.map((line, i) => (
          <article key={line.says} className={`pit tone-${line.tone}${shown(i) ? " on" : ""}${active === i ? " active" : ""}`}>
            <span className="pit-where">{line.where}</span>
            <span className="pit-big">“{line.says}”</span>
            <span className="pit-chip">{line.means}</span>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-record"
          question={inLang("照右边的原话，发布记录这一行怎么写？", "Going by the wording on the right, what goes in the publish record?")}
          options={[
            { label: inLang("已收录", "Indexed"), outcome: "wrong:indexed" },
            { label: inLang("不在 Google 上｜可供 Google 使用｜已请求", "Not on Google | Available to Google | Requested"), outcome: "correct" },
            { label: inLang("还没收录，明天再点一次请求", "Not indexed; request again tomorrow"), outcome: "wrong:repeat" },
            { label: inLang("先不写，等收录了再记", "Write nothing until it's indexed"), outcome: "other" }
          ]}
          rightNote="照原话记，第 26 天拿来对比"
          retryNote="三样原话，各是什么意思？"
        />
        <div className="gsc-panel">
          <span className="gsc-url mono" lang="en">https://www.example.com/{PAGE}</span>
          <p><small>检查结果</small>网址不在 Google 上</p>
          <p><small>实时测试</small>网址可供 Google 使用</p>
          <p><small>请求编入索引</small>已请求</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

const STEPS = [
  { no: 1, head: "发布前自查", body: "title、description、1 个 H1、作者日期、链接、图片 alt", out: "5 项都过" },
  { no: 2, head: "发布看 200", body: "新建 squeaky-disc-brakes.html 提交；F12 → 网络 → 刷新", out: "状态 200" },
  { no: 3, head: "加内链", body: "guide-1.html 和 services.html 各加一条", out: "2 条内链" },
  { no: 4, head: "请求编入索引", body: "检查框粘贴完整网址 → 实时测试 → 请求编入索引", out: "已请求" },
  { no: 5, head: "写记录", body: "每一步原话抄下来，写第 26 天要复查的", out: "发布记录" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="发布五步：先查，再发，再提交" tone="night">
      <ol className="flow3d five">
        {STEPS.map((s, i) => (
          <li key={s.no} className={`node${i === active ? " active" : ""}${i < active ? " done" : ""}`}>
            <span className="node-no">{s.no}</span>
            <strong>{s.head}</strong>
            <p>{s.body}</p>
            <span className="node-out"><small>做完</small>{s.out}</span>
            {i < STEPS.length - 1 && <span className="node-arrow" aria-hidden>→</span>}
          </li>
        ))}
      </ol>
      <p className={`night-note ${show(step, 1)}`}>打开是 404：多半是文件名大小写或路径不对；练习网站的地址带仓库名，别漏了 /仓库名/</p>
    </Frame>
  );
}

/* ───────────── 6 · links (the real practice-site pages) ───────────── */

function LinksSlide() {
  const step = useStep("links");
  return (
    <Frame slideId="links" eyebrow="讲解 · 课程练习站" title="内链加在讲到这件事的那句话里">
      <div className="link-pages">
        <article className={`page-card flip3d${at(step, 0)}`}>
          <span className="doc-file">guide-1.html · “刹车片什么时候该换？”</span>
          <p className="page-text">刹车片剩不到 1.5 毫米就要换。刹车时有金属摩擦声，说明已经磨到底了。<a className={`new-link${at(step, 0)}`}>碟刹异响怎么处理</a></p>
          <code className="code-line" lang="en">&lt;a href="{PAGE}"&gt;碟刹异响怎么处理&lt;/a&gt;</code>
        </article>
        <article className={`page-card flip3d${at(step, 1)}`}>
          <span className="doc-file">services.html · “刹车调整”</span>
          <p className="page-text">碟刹和圈刹都能做：调整、换刹车片、处理异响（<a className={`new-link${at(step, 1)}`}>碟刹为什么会响</a>）。</p>
          <code className="code-line" lang="en">&lt;a href="{PAGE}"&gt;碟刹为什么会响&lt;/a&gt;</code>
        </article>
      </div>
      <div className={`dont ${show(step, 2)}`}>
        <span>别这样</span><s>页脚、导航里的链接</s><s>点击这里</s><s>了解更多</s>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice (flat, program-checked HTML + one self-check) ───────────── */

type CheckId = "title" | "h1" | "byline" | "links" | "alt";
type Inspection = { kind: "empty" } | { kind: "not-html" } | { kind: "html"; passed: CheckId[]; failed: CheckId | null; found: Partial<Record<CheckId, string>> };

const ORDER: CheckId[] = ["title", "h1", "byline", "links", "alt"];

/** Reads the pasted article the way the lesson's step 1 checks it (DOMParser; nothing is run). */
function inspectPage(html: string): Inspection {
  if (!html.trim()) return { kind: "empty" };
  if (!/<\s*(html|body|h1|p|head)\b/i.test(html)) return { kind: "not-html" };
  const doc = new DOMParser().parseFromString(html, "text/html");
  const title = doc.querySelector("title")?.textContent?.trim() ?? "";
  const description = doc.querySelector('meta[name="description"]')?.getAttribute("content")?.trim() ?? "";
  const h1s = doc.querySelectorAll("h1").length;
  const bodyText = doc.body?.textContent ?? "";
  const hasDate = /\d{4}-\d{1,2}-\d{1,2}|\d{4}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日/.test(bodyText);
  const hasAuthor = /作者|Author|By\s/i.test(bodyText);
  const anchors = [...doc.querySelectorAll("a")];
  const broken = anchors.filter((a) => { const h = (a.getAttribute("href") ?? "").trim(); return !h || h === "#"; }).length;
  const sources = anchors.filter((a) => /^https?:\/\/\S+\.\S+/.test(a.getAttribute("href") ?? "")).length;
  const imgs = [...doc.querySelectorAll("img")];
  const noAlt = imgs.filter((img) => !(img.getAttribute("alt") ?? "").trim()).length;
  const result: Record<CheckId, boolean> = {
    title: !!title && !!description,
    h1: h1s === 1,
    byline: hasAuthor && hasDate,
    links: broken === 0 && sources >= 2,
    alt: noAlt === 0
  };
  return {
    kind: "html",
    passed: ORDER.filter((id) => result[id]),
    failed: ORDER.find((id) => !result[id]) ?? null,
    found: {
      title: title ? `title：${title}` : "没找到 title",
      h1: `${h1s} 个 H1`,
      byline: `${hasAuthor ? "有作者" : "没找到作者"}，${hasDate ? "有日期" : "没找到日期"}`,
      links: `${sources} 条完整的来源链接${broken ? `，${broken} 条 href 是空的` : ""}`,
      alt: imgs.length ? `${imgs.length} 张图，${noAlt} 张没写 alt` : "没有图片"
    }
  };
}

const CHECKS: { id: CheckId | "submit"; text: string }[] = [
  { id: "title", text: "有 title 和 meta description" },
  { id: "h1", text: "只有 1 个 H1" },
  { id: "byline", text: "作者和日期写在页面正文里" },
  { id: "links", text: "至少 2 条来源链接，href 完整" },
  { id: "alt", text: "每张图片都有替代文字" },
  { id: "submit", text: "发布后打开是 200，已在网址检查里请求编入索引" }
];

/** A passing article built from the lesson's Day 18–19 final text and Day 20 title/description. */
const REFERENCE_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>碟刹异响怎么处理？37 单工单里的 4 个原因｜街角单车工坊</title>
<meta name="description" content="碟刹一刹就响，最常见是碟片沾了油：我们 9–10 月 37 单里有 21 单。看什么时候要换刹车片、新刹车片怎么磨合、到店多少钱。">
</head>
<body>
<h1>碟刹异响怎么处理？</h1>
<p>作者：林森（客人都叫他阿森），街角单车工坊店主、单车维修师傅。本文的 37 单都是他 2026 年 9–10 月在店里亲手处理的。</p>
<p>发布：2026-11-20｜最后更新：2026-11-20</p>
<p>碟刹一刹就吱吱响，最常见的原因是碟片沾了油。</p>
<h2>自己在家能先做什么？</h2>
<p>给链条上油时挡住碟片（<a href="https://www.lube-maker.example/chain-lube-spray">链条油厂商的产品说明</a>）。</p>
<h2>什么时候要换刹车片？</h2>
<img src="brake-pads-oil.jpg" alt="同一副刹车片对比：左边正常，右边被油浸透发黑">
<h2>新换的刹车片为什么刹不太住？</h2>
<p>新刹车片装上以后要磨合（<a href="https://www.brake-maker.example/manuals/disc-brake-pads">刹车厂商的刹车片使用说明</a>）。</p>
</body>
</html>`;

type PracticeSpec = { prompt: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("publish-check");
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Inspection | null>(null);
  const [submitted, setSubmitted] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const allPassed = result?.kind === "html" && !result.failed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(REFERENCE_HTML);
    setResult(inspectPage(REFERENCE_HTML));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectPage(code);
    setResult(next);
    if (next.kind !== "html") submit("error");
    else if (next.failed) submit(`wrong:${next.failed}`);
    else if (submitted) submit("correct");
  };
  const confirm = (yes: boolean) => {
    if (done) return;
    setSubmitted(yes);
    if (!yes) submit("wrong:submit");
    else if (allPassed) submit("correct");
  };

  const stateOf = (id: CheckId | "submit") => {
    if (done) return "ticked";
    if (id === "submit") return submitted === true ? "ticked" : submitted === false ? "missed" : "";
    if (result?.kind !== "html") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "六条都过了：上线了，也挂上号了" };
  else if (revealed) note = { tone: "right", text: "框里是一份能通过的文章 HTML" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "先把文章的整段 HTML 贴进右边的框" };
  else if (result?.kind === "not-html") note = { tone: "wrong", text: "这段不像网页代码，从 <!doctype 贴到 </html>" };
  else if (result?.kind === "html" && result.failed) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };
  else if (submitted === false) note = { tone: "wrong", text: "能打开、提交了以后，再点「做到了」" };
  else if (allPassed && !submitted) note = { tone: "right", text: "前五条都过了。发布、提交后，确认最后一条" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="发布前自查，发布后提交">
      <div className="practice">
        <div className="stack">
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = item.id !== "submit" && result?.kind === "html" && !done ? result.found[item.id] : "";
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                  {item.id === "submit" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirm(true)}>做到了</button>
                      <button type="button" className="not-yet" onClick={() => confirm(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          {!note && <CopyBox label="想让 AI 再看一遍，发这段" text={ASK} lines />}
        </div>
        <div className="stack">
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">贴上你准备发布的文章 HTML</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <textarea className="paste-area code" value={code} onChange={(event) => setCode(event.target.value)} placeholder={"<!doctype html>\n<html>…</html>"} spellCheck={false} aria-label="粘贴文章 HTML" disabled={done} />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><RecordCard /></div></div>
          <div className={`next-card ${show(step, 1)}`}>
            <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
            <p className="next-title">明天：{narration.summary.next}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <WhySlide key="why" />,
  <InspectSlide key="inspect" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <LinksSlide key="links" />,
  <PracticeSlide key="practice" />,
  <WrapSlide key="wrap" />
];
