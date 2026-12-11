import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { type Inspection, type LinkCheck, type LinkRow, ORPHANS, PLACES, REFERENCE, SOURCES, TARGETS, emptyRow, inspectLog } from "./linkLog";

/*
 * 30 天入门 SEO · Day 13 (series seo-with-ai, day seo-internal-links).
 * Source: jr-ai-learning seo-with-ai-days-3.ts Day 13 (why, prepare, five steps, mistakes, reference)
 * and the practice pack's index.html / services.html / pricing.html / guide-1.html. Visual: talk-deck-3d
 * (dark cover, 3D page cards, lifted step nodes); the question and the practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The day's result: the first rows of the link log. */
function ResultCard({ rows = 4 }: { rows?: number }) {
  return (
    <div className="record">
      <span className="record-title">内链记录表 · 共 {REFERENCE.length} 条</span>
      <table className="log-mini">
        <thead><tr><th>来源页</th><th>目标页</th><th>链接文字</th></tr></thead>
        <tbody>
          {REFERENCE.slice(0, rows).map((row) => (
            <tr key={`${row.source}-${row.target}`}><td lang="en">{row.source}</td><td lang="en">{row.target}</td><td>{row.text}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="log-more">还有 {REFERENCE.length - rows} 条，每条都写了放在哪一段和上线日期</p>
    </div>
  );
}

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">加上 6 条内链</span><br />给孤立页面开路</h1>
          <p className="lead cover-in">内链就是同一个网站里页面互指的链接。今天先数谁没人指，再补上至少 6 条。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>填 1 张记录表</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>只用课程资料：在练习站的 index、services、pricing、guide-1 四页上加</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["来源页", "目标页", "链接文字", "正文", "被指向"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <ResultCard rows={3} />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (code + two link texts) ───────────── */

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="链接上的字，要说清点过去是什么">
      <div className="what13">
        <div className={`anchor-code ${show(step, 1)}`}>
          <pre className="code"><span className="dim">&lt;a href="</span><b className="part-target">guide-1.html</b><span className="dim">"&gt;</span><b className="part-text">自行车多久保养一次</b><span className="dim">&lt;/a&gt;</span></pre>
          <div className="anchor-keys">
            <span><i className="key-target" />href 里是目标页</span>
            <span><i className="key-text" />中间能点的字是链接文字</span>
          </div>
        </div>
        <div className="anchor-cards">
          <article className={`anchor-card bad flip3d${at(step, 2)}`}>
            <span className="anchor-label">看不出去哪</span>
            <p className="anchor-demo"><u>点击这里</u></p>
            <p>只说了怎么做，没说点过去是什么</p>
          </article>
          <article className={`anchor-card good flip3d${at(step, 2)}`}>
            <span className="anchor-label">一看就懂</span>
            <p className="anchor-demo">不确定多久该保养一次？看看<u>自行车多久保养一次</u>。</p>
            <p>读者和搜索引擎都知道目标页讲什么</p>
          </article>
        </div>
      </div>
      <p className={`data-note ${show(step, 0)}`}>内链：同一个网站里，从一个页面指向另一个页面的链接。搜索引擎顺着它找页面，读者靠它找下一步。</p>
    </Frame>
  );
}

/* ───────────── 3 · look (page cards with incoming counts) ───────────── */

const BEFORE = [
  { page: "guide-1.html", count: 0, from: "没有页面指向它", note: "9870 次曝光", tone: "coral" },
  { page: "services.html", count: 3, from: "首页导航和页脚、价格页导航", note: "练习站里", tone: "sky" },
  { page: "winter-bike-storage.html", count: 0, from: "没有页面指向它", note: "完整网站上", tone: "mint" }
] as const;

function LookSlide() {
  const step = useStep("look");
  const hot = (i: number) => (i === 0 ? step >= 1 : i === 2 ? step >= 2 : false);
  return (
    <Frame slideId="look" eyebrow="讲解 · 改前" title="先数每个页面被几条链接指向" tone="night">
      <div className="page-wall">
        {BEFORE.map((item, i) => (
          <article key={item.page} className={`page-card tone-${item.tone} flip3d on${hot(i) ? " hot" : ""}`}>
            <span className="page-name mono" lang="en">{item.page}</span>
            <span className="page-count"><b>{item.count}</b>条链接指向它</span>
            <p>{item.from}</p>
            <span className="page-note">{item.note}</span>
          </article>
        ))}
      </div>
      <div className="look13-row">
        <div className={`search-box ${show(step, 1)}`}>
          <span className="night-label">在另外四个文件里搜</span>
          <code className="mono" lang="en">href="guide-1.html"</code>
          <span className="search-result">0 个结果</span>
        </div>
        <div className={`search-box footer-code ${show(step, 3)}`}>
          <span className="night-label">首页页脚，原样</span>
          <code className="mono" lang="en">&lt;a href="services.html"&gt;<b>了解更多</b>&lt;/a&gt; | &lt;a href="pricing.html"&gt;<b>了解更多</b>&lt;/a&gt;</code>
        </div>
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
          practiceId="check-anchor"
          question={inLang("这条指向保养指南的链接，链接文字选哪个最好？", "Which link text is best for this link to the service guide?")}
          options={[
            { label: inLang("点击这里", "Click here"), outcome: "wrong:click-here" },
            { label: inLang("了解更多", "Learn more"), outcome: "wrong:more" },
            { label: "https://www.example.com/guide-1.html", outcome: "other" },
            { label: inLang("自行车多久保养一次", "How often to service a bike"), outcome: "correct" }
          ]}
          rightNote="链接文字单独读，也看得出点过去是什么"
          retryNote="只看这几个字，能猜到点过去讲什么吗？"
        />
        <div className="stack">
          <span className="task-label">首页“我们能做什么”下面，加一句话</span>
          <div className="sentence-card">
            <p>不确定多久该保养一次？看看<span className="blank">链接文字</span>。</p>
            <span className="sentence-target mono" lang="en">→ guide-1.html</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "数现状", body: "逐个搜 href=，记下谁指向谁", out: "guide-1 是 0" },
  { no: 2, head: "挑 7 条", body: "读者读到这句，真想看目标页", out: "先给 0 的页面加" },
  { no: 3, head: "写链接文字", body: "2–8 个字，说清目标页讲什么", out: "放进通顺的一句话" },
  { no: 4, head: "加进页面", body: "用 <a href> 包住那几个字", out: "至少 4 条在正文" },
  { no: 5, head: "逐条点一遍", body: "能打开再记进表；404 先查地址", out: "记录表补全" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="五步加内链" tone="night">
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
      <div className={`demo-code ${show(step, 3)}`}>
        <span className="night-label">index.html“我们能做什么”下面加的一句</span>
        <code className="mono">&lt;p&gt;不确定多久该保养一次？看看&lt;a href="guide-1.html"&gt;<b>自行车多久保养一次</b>&lt;/a&gt;。&lt;/p&gt;</code>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): fill the link log here, the page checks it ───────────── */

const CHECKS: { id: LinkCheck | "click"; text: string }[] = [
  { id: "count", text: "至少 6 行，每行都填完整" },
  { id: "anchor", text: "没有“点击这里”“了解更多”" },
  { id: "footer", text: "至少一半放在正文的句子里" },
  { id: "orphan", text: "原来是 0 的两页都有人指了" },
  { id: "dupe", text: "没有重复，也没有自己链自己" },
  { id: "click", text: "加进页面、发布，逐条点开过" }
];

const START_ROWS = 6;
const MAX_ROWS = 8;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("link-log");
  const [rows, setRows] = useState<LinkRow[]>(() => Array.from({ length: START_ROWS }, emptyRow));
  const [result, setResult] = useState<Inspection | null>(null);
  const [clicked, setClicked] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const allPassed = result !== null && result.failed === null;
  const live = inspectLog(rows);

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setRows(REFERENCE);
    setResult(inspectLog(REFERENCE));
  }, [revealed, outcome]);

  const edit = (index: number, patch: Partial<LinkRow>) => setRows((previous) => previous.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  const check = () => {
    const next = inspectLog(rows);
    setResult(next);
    if (next.failed) submit(`wrong:${next.failed}`);
    else if (clicked) submit("correct");
  };
  const confirm = (yes: boolean) => {
    if (done) return;
    setClicked(yes);
    if (!yes) submit("wrong:click");
    else if (allPassed) submit("correct");
  };
  const stateOf = (id: LinkCheck | "click") => {
    if (done) return "ticked";
    if (id === "click") return clicked === true ? "ticked" : clicked === false ? "missed" : "";
    if (!result) return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "六条都过了：孤立的页面有路可走了" };
  else if (revealed) note = { tone: "right", text: "左边是课程填好的 7 条，对照看看" };
  else if (result?.failed) note = { tone: "wrong", text: "标黄的那条按老师说的改，改好再点检查" };
  else if (clicked === false) note = { tone: "wrong", text: "加进页面、发布、逐条点开后，再点“点过了”" };
  else if (allPassed && !clicked) note = { tone: "right", text: "表填对了。加进页面、逐条点开后，点“点过了”" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice-edit links">
        <div className="editor-card">
          <div className="editor-head">
            <span className="task-label">你的内链记录表：每行一条链接</span>
            <span className="editor-actions-row">
              <button type="button" className="ghost-btn" onClick={() => setRows((r) => [...r, emptyRow()])} disabled={done || rows.length >= MAX_ROWS}>加一行</button>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </span>
          </div>
          <table className="log-form">
            <thead><tr><th>#</th><th>来源页</th><th>目标页</th><th>链接文字</th><th>放在哪</th></tr></thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  <td className="no">{i + 1}</td>
                  <td>
                    <select value={row.source} onChange={(e) => edit(i, { source: e.target.value })} disabled={done} aria-label={`第 ${i + 1} 行来源页`}>
                      <option value="">选来源页</option>
                      {SOURCES.map((page) => <option key={page} value={page}>{page}</option>)}
                    </select>
                  </td>
                  <td>
                    <select value={row.target} onChange={(e) => edit(i, { target: e.target.value })} disabled={done} aria-label={`第 ${i + 1} 行目标页`}>
                      <option value="">选目标页</option>
                      {TARGETS.map((t) => <option key={t.file} value={t.file}>{t.file}{t.full ? "（完整网站）" : ""}</option>)}
                    </select>
                  </td>
                  <td><input value={row.text} onChange={(e) => edit(i, { text: e.target.value })} disabled={done} placeholder="点过去是什么" aria-label={`第 ${i + 1} 行链接文字`} /></td>
                  <td>
                    <select value={row.place} onChange={(e) => edit(i, { place: e.target.value as LinkRow["place"] })} disabled={done} aria-label={`第 ${i + 1} 行位置`}>
                      <option value="">选位置</option>
                      {PLACES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="form-note">目标页带“完整网站”的，练习包里没有这一页，点不开是正常的；在练习站上真正点得开的，再补 5 页之间的互链。</p>
        </div>
        <div className="stack">
          <div className="orphan-meters">
            {ORPHANS.map((page) => (
              <div key={page} className={`meter${live.incoming[page] > 0 ? " fed" : ""}`}>
                <span className="mono" lang="en">{page}</span>
                <span className="meter-count">改前 0 → 现在 <b>{live.incoming[page]}</b></span>
              </div>
            ))}
          </div>
          <ul className="checklist compact" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  {item.id === "click" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirm(true)}>点过了</button>
                      <button type="button" className="not-yet" onClick={() => confirm(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

const PITS = [
  { tone: "sunshine", big: "全堆页脚", body: "6 条全放在页脚或导航里，正文里一条也没有", fix: "至少一半放进正文的句子里" },
  { tone: "sky", big: "点击这里", body: "链接文字全写“点击这里”“了解更多”", fix: "写目标页讲什么：“服务价格”" },
  { tone: "mint", big: "只往外链", body: "只从新页面往外链，孤立的老页面还是没人指", fix: "先数谁是 0，再让相关页面指向它" }
] as const;

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="三个坑，加之前先认一认" tone="night">
      <div className="pitfalls">
        {PITS.map((pit, i) => (
          <article key={pit.big} className={`pit tone-${pit.tone}${shown(i) ? " on" : ""}${active === i ? " active" : ""}`}>
            <span className="pit-big">{pit.big}</span>
            <p>{pit.body}</p>
            <span className="pit-chip">{pit.fix}</span>
          </article>
        ))}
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
          <div className="shot-wrap"><div className="shot"><ResultCard rows={4} /></div></div>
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
  <LookSlide key="look" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
