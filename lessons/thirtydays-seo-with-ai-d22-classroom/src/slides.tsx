import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { FIXED_LINE, INDEX_LINE, OLD_PAGE, REDIRECT_PAGE, inspectFix, type FixCheck, type FixResult } from "./fix404";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 22 (series seo-with-ai, day seo-fix-404).
 * Source: jr-ai-learning seo-with-ai-days-5.ts (why, steps 1–5, mistakes, reference table) and
 * seo-with-ai-materials.ts (old-page.html, index.html, not-indexed-urls.csv row, pages.csv row).
 * Visual: the Day 1 3D frame (dark cover, flip cards, rising cards, lifted nodes); question and practice flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The day's result on the cover: the reference repair log, short. */
function RepairTable() {
  return (
    <table className="mini">
      <thead>
        <tr><th>旧网址</th><th>修法</th><th>新目标</th></tr>
      </thead>
      <tbody>
        <tr>
          <td className="code-font">spring-sale.html</td>
          <td>删链接，保持 404</td>
          <td>无</td>
        </tr>
        <tr>
          <td className="code-font">old-page.html</td>
          <td>永久跳转，不跳首页</td>
          <td className="code-font">pricing.html</td>
        </tr>
      </tbody>
    </table>
  );
}

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">找出死链和 404</span><br />用跳转修好</h1>
          <p className="lead cover-in">昨天核对了 robots.txt 和站点地图。今天把网站里打不开的链接找出来，每个定一个修法。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手改 2 处代码</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>练习网站里就有两个：早就没了的春季活动页，和讲过期优惠的 old-page.html</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["404", "死链", "301 跳转", "改链接", "状态码"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result wide float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <div className="result-card">
              <span className="record-title">404 与死链修复表</span>
              <RepairTable />
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (flip cards) ───────────── */

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="404 和死链：读的人和 Google 都会撞墙">
      <div className="show-cards solo">
        <article className={`show-card wash-sky flip3d${at(step, 0)}`}>
          <span className="show-no">01</span>
          <span className="big-num">404</span>
          <strong>找不到页面</strong>
          <p>网址打不开时，服务器回的状态。少数 404 本身不伤网站</p>
        </article>
        <article className={`show-card wash-mint flip3d${at(step, 1)}`}>
          <span className="show-no">02</span>
          <strong>死链</strong>
          <p>点了打不开的链接。页面里留着它，读的人和 Google 点进去都是一面墙</p>
        </article>
        <article className={`show-card wash-sunshine flip3d${at(step, 2)}`}>
          <span className="show-no">03</span>
          <strong>旧页面还有人来</strong>
          <p><span className="code-font">old-page.html</span> 近 3 个月 <b>610</b> 次曝光、<b>9</b> 次点击。直接让它 404，这些人就白来了</p>
        </article>
      </div>
      <p className={`data-note ${show(step, 2)}`}>数据来自课程的 pages.csv：2026-08-01 至 10-31 的表现报告导出</p>
    </Frame>
  );
}

/* ───────────── 3 · rule (dark cards rise in turn) ───────────── */

/** rule-01/02 → card 1, rule-03 → card 2, rule-04 → card 3. */
const cardOfStep = (step: number) => [0, 0, 1, 2][Math.min(step, 3)];

function RuleSlide() {
  const step = useStep("rule");
  const active = useActiveNode(step, 3, cardOfStep);
  const shown = (n: number) => (Number.isFinite(step) ? cardOfStep(step) >= n : true);
  return (
    <Frame slideId="rule" eyebrow="讲解 · 怎么修" title="没有替代就删链接，有同主题新页就跳过去" tone="night">
      <div className="pitfalls tight">
        <article className={`pit tone-sky${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="file code-font">spring-sale.html</span>
          <span className="pit-data">页面索引报告：未找到 (404)，2026-10-26 最后被抓取</span>
          <p>春季活动早就结束了，站里没有替代它的页面</p>
          <span className={`pit-fix ${show(step, 1)}`}>删掉指向它的链接，让它保持 404</span>
        </article>
        <article className={`pit tone-mint${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="file code-font">old-page.html</span>
          <span className="pit-data">3 个月 610 次曝光、9 次点击</span>
          <p>夏季优惠结束了，站里有同主题的价格页</p>
          <span className="pit-fix">永久跳转（301）到 pricing.html</span>
        </article>
        <article className={`pit tone-coral wrong-way${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">全部跳首页</span>
          <p>读者要找价格，被送回了大门口</p>
          <span className="pit-fix">内容对不上，Google 可能当成软 404：页面看着正常，其实没有对应内容</span>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-old-page"
          question={inLang("old-page.html 该怎么修？", "How do you fix old-page.html?")}
          options={[
            { label: inLang("跳转到首页 index.html", "Redirect it to the home page, index.html"), outcome: "wrong:home" },
            { label: inLang("删掉链接，让它保持 404", "Remove the links and let it stay a 404"), outcome: "wrong:delete" },
            { label: inLang("永久跳转到 pricing.html", "Redirect it for good to pricing.html"), outcome: "correct" },
            { label: inLang("不用管，等 Google 自己忘掉", "Leave it until Google forgets it"), outcome: "other" }
          ]}
          rightNote={inLang("还有人来、有同主题新页，就跳过去", "People still come and a page covers the topic: redirect there")}
          retryNote={inLang("看右边：它还有人来吗？站里有没有同主题的页面？", "Look right: do people still come? Is there a page on the same topic?")}
        />
        <div className="fact-card">
          <span className="task-label">old-page.html 的情况</span>
          <dl>
            <dt>讲什么</dt><dd>夏季保养优惠，活动已经结束</dd>
            <dt>近 3 个月</dt><dd>610 次曝光、9 次点击</dd>
            <dt>谁链到它</dt><dd>首页的“点击这里查看优惠”</dd>
            <dt>站内同主题</dt><dd>价格页 <span className="code-font">pricing.html</span></dd>
          </dl>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (five nodes lift in turn, then the code) ───────────── */

const STEPS = [
  { no: 1, head: "列死链", body: "404 报告、从首页手点、搜索结果里点开是 404 的", out: "一张死链清单" },
  { no: 2, head: "定修法", body: "没有替代就删链接；有同主题新页就跳过去", out: "每行一个修法" },
  { no: 3, head: "改链接", body: "站内链接直接指向新地址，文字写去哪里", out: "首页不再链旧页" },
  { no: 4, head: "设跳转", body: "旧页面换成 0 秒跳转，或在托管上设 301", out: "旧地址有去处" },
  { no: 5, head: "验状态码", body: "F12 打开开发者工具，看 Network", out: "结果写进修复表" }
] as const;

/** demo-01 → node 1, demo-02 → node 3, demo-03/04 → node 4, demo-05 → node 5. */
const nodeOfStep = (step: number) => [0, 2, 3, 3, 4][Math.min(step, 4)];

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, nodeOfStep);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="五步修好死链" tone="night">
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
      <div className="code-panels">
        <div className={`code-panel lift-in${at(step, 2)}`}>
          <div className="panel-bar"><span className="code-font">old-page.html</span><span>GitHub Pages：整页换成这段</span></div>
          <pre className="code-font">{`<head>
<meta charset="utf-8">
<title>夏季保养优惠已结束</title>
`}<b>{`<meta http-equiv="refresh" content="0; url=pricing.html">`}</b>{`
</head>`}</pre>
        </div>
        <div className={`code-panel lift-in${at(step, 3)}`}>
          <div className="panel-bar"><span className="code-font">_redirects</span><span>Cloudflare Pages</span></div>
          <pre className="code-font"><b>/old-page.html /pricing.html 301</b></pre>
          <p className="panel-note">content 里写 0。写成 5 就是等 5 秒再跳，Google 当临时跳转</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): edit two pieces of code, the deck checks them ───────────── */

const CHECKS: { id: FixCheck; text: string }[] = [
  { id: "spring", text: "old-page.html 里不再有指向 spring-sale.html 的链接" },
  { id: "redirect", text: "old-page.html 是 0 秒跳到 pricing.html 的跳转页" },
  { id: "inner", text: "首页那一行直接链到 pricing.html，不再经过 old-page.html" },
  { id: "text", text: "链接文字写清去哪里，不再是“点击这里”或“优惠”" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("fix-old-page");
  const [page, setPage] = useState(OLD_PAGE);
  const [line, setLine] = useState(INDEX_LINE);
  const [result, setResult] = useState<FixResult | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setPage(REDIRECT_PAGE);
    setLine(FIXED_LINE);
    setResult(inspectFix(REDIRECT_PAGE, FIXED_LINE));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectFix(page, line);
    setResult(next);
    if (next.kind !== "checked") submit("error");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const reset = () => { setPage(OLD_PAGE); setLine(INDEX_LINE); setResult(null); };

  const stateOf = (id: FixCheck) => {
    if (done && (revealed || outcome === "correct")) return "ticked";
    if (result?.kind !== "checked") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };
  const found = (id: FixCheck) => {
    if (result?.kind !== "checked" || revealed) return "";
    if (id === "redirect") return result.target || result.delay ? `找到：等 ${result.delay || "?"} 秒，跳到 ${result.target || "（没写）"}` : "";
    if (id === "inner") return result.linkTo ? `找到：链到 ${result.linkTo}` : "";
    if (id === "text") return result.linkText ? `找到：${result.linkText}` : "";
    return "";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：旧地址有了去处，首页不再绕路" };
  else if (revealed) note = { tone: "right", text: "右边换成了改好的样子，对照着看" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "两个框都要有代码，可以点“恢复原样”重来" };
  else if (result?.kind === "not-html") note = { tone: "wrong", text: "这不像网页代码：上面是整页 HTML，下面是带链接的一行" };
  else if (result?.kind === "checked" && result.failed) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>右边是练习网站的原代码。把 old-page.html 改成 0 秒跳到 pricing.html，首页那一行直接链到价格页，再点“检查”。</p>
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
        </div>
        <div className="stack">
          <div className={`code-editor${outcome === "correct" ? " passed" : ""}`}>
            <div className="editor-bar"><span className="file-name code-font">old-page.html</span><span className="bar-hint">跳转：<span className="code-font">{`<meta http-equiv="refresh" content="0; url=…">`}</span></span></div>
            <textarea className="code-area code-font" rows={12} value={page} onChange={(e) => setPage(e.target.value)} spellCheck={false} disabled={done} aria-label="old-page.html 的代码" />
          </div>
          <div className={`code-editor${outcome === "correct" ? " passed" : ""}`}>
            <div className="editor-bar"><span className="file-name code-font">index.html</span><span>链到旧页面的那一行</span></div>
            <textarea className="code-area code-font" rows={2} value={line} onChange={(e) => setLine(e.target.value)} spellCheck={false} disabled={done} aria-label="index.html 里那一行" />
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

/* ───────────── 7 · verify (two Network panels turn to face you) ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const left = Number.isFinite(step) ? step >= 1 : true;
  const right = Number.isFinite(step) ? step >= 2 : true;
  return (
    <Frame slideId="verify" eyebrow="讲解 · 改完验一遍" title="F12 打开 Network，看状态码" tone="night">
      <div className="nets">
        <div className={`net${left ? " on" : ""}`}>
          <div className="net-head"><span>用 0 秒 meta refresh</span><b>GitHub Pages</b></div>
          <div className="net-tabs"><span>Elements</span><span>Console</span><span className="active">Network</span><span className="keep">☑ 保留日志</span></div>
          <table>
            <thead><tr><th>Name</th><th>Status</th><th>Type</th></tr></thead>
            <tbody>
              <tr><td className="code-font">old-page.html</td><td><span className="status s200">200</span></td><td>document</td></tr>
              <tr><td className="code-font">pricing.html</td><td><span className="status s200">200</span></td><td>document</td></tr>
            </tbody>
          </table>
          <p className="net-note">这里不会显示 301，这是正常的，照实写 200</p>
        </div>
        <div className={`net right${right ? " on" : ""}`}>
          <div className="net-head"><span>服务器设了 301</span><b>Cloudflare Pages 等</b></div>
          <div className="net-tabs"><span>Elements</span><span>Console</span><span className="active">Network</span><span className="keep">☑ 保留日志</span></div>
          <table>
            <thead><tr><th>Name</th><th>Status</th><th>Type</th></tr></thead>
            <tbody>
              <tr><td className="code-font">old-page.html</td><td><span className="status s301">301</span></td><td>document</td></tr>
              <tr><td className="code-font">pricing.html</td><td><span className="status s200">200</span></td><td>document</td></tr>
            </tbody>
          </table>
          <p className="net-note">再随手点开 3 个改过的页面，确认没有红色的 404</p>
        </div>
      </div>
      <p className={`verify-foot ${show(step, 3)}`}>spring-sale.html 那行：删链接，打开仍是 404，也是合格的结果</p>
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
            <span className="task-label">404 与死链修复表 · 2026-11-23</span>
            <div className="log-rows">
              <div className="log-row"><span className="log-key code-font">spring-sale.html</span>
                <dl><dt>修法</dt><dd>删链接，没有替代内容，保持 404</dd><dt>验证</dt><dd>打开仍是 404；源代码里搜不到 spring-sale</dd></dl></div>
              <div className="log-row"><span className="log-key code-font">old-page.html</span>
                <dl><dt>修法</dt><dd>永久跳转到同主题的 pricing.html，不跳首页</dd><dt>验证</dt><dd>先 200（0 秒 meta refresh），随后 pricing.html 200</dd></dl></div>
            </div>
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
  <RuleSlide key="rule" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
