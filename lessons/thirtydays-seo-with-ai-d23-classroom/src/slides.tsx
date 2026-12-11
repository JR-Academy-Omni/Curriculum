import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { INDEX_FIXED, INDEX_HEAD, PRICING, PRICING_FIXED, PRICING_HEAD, REPORT_ROWS, SITE, inspectCanonical, type CanonCheck, type CanonResult } from "./canonical";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 23 (series seo-with-ai, day seo-canonical-dupes).
 * Source: jr-ai-learning seo-with-ai-days-5.ts (why, steps 1–5, mistakes, reference table) and
 * seo-with-ai-materials.ts (index.html, pricing.html, guide-1.html, not-indexed-urls.csv).
 * Visual: the Day 1 3D frame (dark cover, flip cards, rows rising, lifted nodes); question and practice flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The three core pages: what their source says today and what it should say (reference table). */
const CORE = [
  { page: "index.html", now: "http://example.com/", state: "错", why: "http、缺 www，不是网站正式地址", fix: SITE },
  { page: "pricing.html", now: "没有", state: "缺", why: "head 里搜不到 canonical", fix: PRICING },
  { page: "guide-1.html", now: "https://www.example.com/guide-1.html", state: "对", why: "完整 https，是它自己的地址", fix: "不动" }
] as const;

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">检查规范链接</span><br />和重复页面</h1>
          <p className="lead cover-in">昨天用跳转修好了死链。今天看另一种麻烦：同一份内容，有好几个网址。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手改 2 页的 head</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>发布了练习网站的：练习包写的是 example.com，到你的 github.io 站要换成你自己的地址</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["canonical", "重复页", "http / https", "www", "源代码"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result wide float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <div className="result-card">
              <span className="record-title">规范链接与重复页排查表</span>
              <table className="mini">
                <thead><tr><th>页面</th><th>现在</th><th>对不对</th></tr></thead>
                <tbody>
                  {CORE.map((row) => (
                    <tr key={row.page}><td className="code-font">{row.page}</td><td className="code-font">{row.page === "guide-1.html" ? "自己的 https 地址" : row.now}</td>
                      <td className={row.state === "对" ? "ok" : "bad"}>{row.state}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (the canonical line + flip cards) ───────────── */

const VARIANTS = [
  { tone: "sky", head: "带参数", url: "/?ref=newsletter" },
  { tone: "mint", head: "http 和 https", url: "http://  https://" },
  { tone: "sunshine", head: "有没有 www", url: "example.com  www.example.com" }
] as const;

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="同一份内容几个网址，Google 只好自己猜">
      <div className="what">
        <div className={`tool-card lift-in${at(step, 1)}`}>
          <span className="tool-name">规范链接</span>
          <span className="tool-free">canonical</span>
          <p className="canon-note">写在页面的 head 里，替 Google 定下：哪个网址是主版本</p>
          <span className="tool-url code-font">{`<link rel="canonical"`}<br />{`  href="https://www.example.com/">`}</span>
        </div>
        <div className="show-cards">
          {VARIANTS.map((item, i) => (
            <article key={item.head} className={`show-card wash-${item.tone} flip3d${at(step, 0)}`} style={{ transitionDelay: `${i * 110}ms` }}>
              <span className="show-no">0{i + 1}</span>
              <strong>{item.head}</strong>
              <p className="code-font">{item.url}</p>
              <p>打开都是同一页</p>
            </article>
          ))}
        </div>
      </div>
      <p className={`data-note ${show(step, 2)}`}>写错比不写更糟：指向别的网站、测试域名或 404 页，等于说“主版本不在这里”</p>
    </Frame>
  );
}

/* ───────────── 3 · report (dark rows rise, verdicts light up) ───────────── */

function ReportSlide() {
  const step = useStep("report");
  const review = !Number.isFinite(step);
  return (
    <Frame slideId="report" eyebrow="讲解 · 第一步" title="报告里先分“正常”和“要处理”" tone="night">
      <div className="report">
        <div className="report-head"><span>网址（not-indexed-urls.csv）</span><span>报告里的原因</span><span>判断</span></div>
        {REPORT_ROWS.map((row, i) => {
          const last = i === REPORT_ROWS.length - 1;
          const judged = review || (last ? step >= 2 : step >= 1);
          return (
            <div key={row.url} className={`report-row flip3d on${judged ? (last ? " todo" : " fine") : ""}`} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="code-font report-url">{row.url}</span>
              <span className="report-reason" lang="en">{row.reason}</span>
              <span className="report-verdict">{judged ? row.verdict : "？"}</span>
            </div>
          );
        })}
      </div>
      <p className={`night-note ${show(step, 3)}`}>pricing-old.html：永久跳转到 pricing.html，做法同 Day 22；必须能打开，就加 canonical 指向 pricing.html</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-pricing-canonical"
          question={inLang("给 pricing.html 加 canonical，href 写哪个？", "Adding a canonical to pricing.html: which href?")}
          options={[
            { label: "https://www.example.com/", outcome: "wrong:home" },
            { label: "http://www.example.com/pricing.html", outcome: "wrong:http" },
            { label: "https://www.example.com/pricing.html", outcome: "correct" },
            { label: "https://www.example.com/pricing-old.html", outcome: "other" }
          ]}
          rightNote={inLang("写这一页自己的正式网址", "Its own main address")}
          retryNote={inLang("看右边：正式地址怎么写？这一页是谁？", "Look right: how is the main address written, and which page is this?")}
        />
        <div className="fact-card">
          <span className="task-label">练习网站</span>
          <dl>
            <dt>正式首页</dt><dd className="code-font">https://www.example.com/</dd>
            <dt>这一页</dt><dd>价格页 <span className="code-font">pricing.html</span></dd>
            <dt>现在</dt><dd>head 里没有 canonical</dd>
            <dt>重复页</dt><dd><span className="code-font">pricing-old.html</span> 和它内容重复</dd>
          </dl>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (nodes lift in turn, then the three pages) ───────────── */

const STEPS = [
  { no: 1, head: "看报告", body: "重复和跳转的网址，分正常和要处理", out: "只剩 1 个要处理" },
  { no: 2, head: "测 4 种写法", body: "http / https，有没有 www，看最后停在哪", out: "都停在正式地址" },
  { no: 3, head: "看源代码", body: "Ctrl+U 打开，Ctrl+F 搜 canonical，抄原文", out: "3 页的现状" },
  { no: 4, head: "改完复查", body: "发布后回源代码再看：一页一个、https、能打开", out: "复查结果进表" }
] as const;

/** demo-01 → node 2, demo-02/03 → node 3, demo-04 → node 4. */
const nodeOfStep = (step: number) => [1, 2, 2, 3][Math.min(step, 3)];

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, nodeOfStep);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="查 3 个核心页的 canonical" tone="night">
      <ol className="flow3d four">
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
      <div className="core-pages">
        {CORE.map((row, i) => (
          <div key={row.page} className={`core-page lift-in${at(step, 2)} state-${row.state === "对" ? "ok" : "bad"}`} style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="core-top"><span className="code-font">{row.page}</span><b>{row.state}</b></div>
            <span className="code-font core-now">{row.now}</span>
            <span className="core-why">{row.why}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): fix two heads, the deck checks them ───────────── */

const CHECKS: { id: CanonCheck; text: string }[] = [
  { id: "index", text: "首页的 canonical 是网站的正式首页地址" },
  { id: "pricing", text: "pricing.html 有 canonical，指向它自己" },
  { id: "https", text: "两个都是完整的 https 网址" },
  { id: "single", text: "每页只有一个 canonical" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("fix-canonical");
  const [indexHead, setIndexHead] = useState(INDEX_HEAD);
  const [pricingHead, setPricingHead] = useState(PRICING_HEAD);
  const [result, setResult] = useState<CanonResult | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setIndexHead(INDEX_FIXED);
    setPricingHead(PRICING_FIXED);
    setResult(inspectCanonical(INDEX_FIXED, PRICING_FIXED));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectCanonical(indexHead, pricingHead);
    setResult(next);
    if (next.kind !== "checked") submit("error");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const reset = () => { setIndexHead(INDEX_HEAD); setPricingHead(PRICING_HEAD); setResult(null); };

  const stateOf = (id: CanonCheck) => {
    if (done) return "ticked";
    if (result?.kind !== "checked") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };
  const found = (id: CanonCheck) => {
    if (result?.kind !== "checked" || revealed) return "";
    if (id === "index") return `找到：${result.indexHref || "没有"}`;
    if (id === "pricing") return `找到：${result.pricingHref || "没有"}`;
    return "";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：两页都指向自己的正式网址" };
  else if (revealed) note = { tone: "right", text: "右边换成了改好的样子，对照着看" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "两个框都要有代码，可以点“恢复原样”重来" };
  else if (result?.kind === "not-html") note = { tone: "wrong", text: "这不像 head 的代码，点“恢复原样”从原代码改" };
  else if (result?.kind === "checked" && result.failed) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>右边是练习网站两页的 head。改好首页的 canonical，给价格页加一行指向它自己，再点“检查”。</p>
          </div>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = found(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          <p className="site-note">练习网站的正式首页是 <span className="code-font">https://www.example.com/</span>。你发布的 github.io 站，写你自己的地址。</p>
        </div>
        <div className="stack">
          <div className={`code-editor${outcome === "correct" ? " passed" : ""}`}>
            <div className="editor-bar"><span className="file-name code-font">index.html</span><span className="bar-hint">head 部分</span></div>
            <textarea className="code-area code-font" rows={6} value={indexHead} onChange={(e) => setIndexHead(e.target.value)} spellCheck={false} disabled={done} aria-label="index.html 的 head" />
          </div>
          <div className={`code-editor${outcome === "correct" ? " passed" : ""}`}>
            <div className="editor-bar"><span className="file-name code-font">pricing.html</span><span className="bar-hint">加一行：<span className="code-font">{`<link rel="canonical" href="…">`}</span></span></div>
            <textarea className="code-area code-font" rows={6} value={pricingHead} onChange={(e) => setPricingHead(e.target.value)} spellCheck={false} disabled={done} aria-label="pricing.html 的 head" />
          </div>
          <div className="editor-tools">
            <span />
            <button type="button" className="ghost-btn" onClick={reset} disabled={done}>恢复原样</button>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (dark cards rise in turn) ───────────── */

/** pitfalls-01/02 → card 1, pitfalls-03 → card 2, pitfalls-04 → card 3. */
const cardOfStep = (step: number) => [0, 0, 1, 2][Math.min(step, 3)];

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, cardOfStep);
  const shown = (n: number) => (Number.isFinite(step) ? cardOfStep(step) >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错" title="三个常见错" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine wrong-way${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">写了别人的地址</span>
          <p>写成 <span className="code-font">http://example.com/</span>，或 github.io 站里写着别的网站</p>
          <span className="pit-fix">写这一页自己的正式网址：完整 https，能打开</span>
        </article>
        <article className={`pit tone-sky wrong-way${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">全指首页</span>
          <p>所有页面的 canonical 都写首页地址</p>
          <span className="pit-fix">每页指向它自己；只有真的重复页才指向主版本</span>
        </article>
        <article className={`pit tone-mint wrong-way${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">用 robots.txt 拦</span>
          <p>拦着 Google 读不到页面，也读不到 canonical</p>
          <span className="pit-fix">重复页用跳转，或加 canonical 指向主版本</span>
        </article>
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
      <div className="wrap3d table-right">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot table-card">
            <span className="task-label">规范链接与重复页排查表 · 2026-11-24</span>
            <table className="mini">
              <thead><tr><th>页面</th><th>对不对</th><th>改成</th></tr></thead>
              <tbody>
                {CORE.map((row) => (
                  <tr key={row.page}><td className="code-font">{row.page}</td><td className={row.state === "对" ? "ok" : "bad"}>{row.state}</td>
                    <td className="code-font">{row.fix}</td></tr>
                ))}
                <tr><td className="code-font">pricing-old.html</td><td className="bad">重复</td><td>永久跳转到 <span className="code-font">pricing.html</span></td></tr>
              </tbody>
            </table>
            <p className="src-note">复查：3 页源代码里 canonical 都是完整 https 地址，打开都是 200</p>
          </div></div>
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
  <WhatSlide key="what" />,
  <ReportSlide key="report" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
