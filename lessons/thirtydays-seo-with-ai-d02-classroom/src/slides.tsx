import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 2 (series seo-with-ai, day seo-top-pages).
 * Source: jr-ai-learning seo-with-ai-days-1.ts Day 2 (zh) and the course file zh/data/pages.csv.
 * Visual: talk-deck-3d (dark cover, flip cards, lifted workflow nodes); the data table, question and
 * practice stay flat so every number reads cleanly.
 */

/** pages.csv, as shipped with the course (街角单车工坊, 2026-08-01 to 2026-10-31, Pacific Time). */
const PAGES = [
  { url: "/", clicks: 412, imp: 6850, ctr: 6.0, pos: 4.1 },
  { url: "pricing.html", clicks: 268, imp: 5420, ctr: 4.9, pos: 6.3 },
  { url: "puncture-repair-guide.html", clicks: 188, imp: 4310, ctr: 4.4, pos: 7.2 },
  { url: "services.html", clicks: 154, imp: 3980, ctr: 3.9, pos: 9.6 },
  { url: "booking.html", clicks: 120, imp: 1060, ctr: 11.3, pos: 3.2 },
  { url: "guide-1.html", clicks: 95, imp: 9870, ctr: 1.0, pos: 8.9 },
  { url: "brake-pads-guide.html", clicks: 77, imp: 2140, ctr: 3.6, pos: 11.3 },
  { url: "tubeless-vs-tubes.html", clicks: 41, imp: 3560, ctr: 1.2, pos: 14.8 },
  { url: "about.html", clicks: 36, imp: 720, ctr: 5.0, pos: 5.4 },
  { url: "contact.html", clicks: 28, imp: 430, ctr: 6.5, pos: 2.9 },
  { url: "gear-adjustment-guide.html", clicks: 22, imp: 1950, ctr: 1.1, pos: 18.6 },
  { url: "old-page.html", clicks: 9, imp: 610, ctr: 1.5, pos: 12.0 },
  { url: "blog.html", clicks: 6, imp: 390, ctr: 1.5, pos: 15.1 },
  { url: "winter-bike-storage.html", clicks: 4, imp: 880, ctr: 0.5, pos: 27.5 }
] as const;

const TOTAL_CLICKS = PAGES.reduce((sum, p) => sum + p.clicks, 0); // 1460
const TOTAL_IMP = PAGES.reduce((sum, p) => sum + p.imp, 0); // 42170
const LOW_CTR = PAGES.filter((p) => p.imp >= 1000 && p.ctr < 2).map((p) => p.url); // guide-1, tubeless, gear
const HOST = "https://www.example.com/";

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");
const fmt = (n: number) => n.toLocaleString("en-US");

/** The day's result: the top-10 note, cut to fit a card. `rows` limits the table. */
function TopTenCard({ rows = 5 }: { rows?: number }) {
  return (
    <div className="record top-card">
      <span className="record-title">近 3 个月前 10 页面</span>
      <span className="record-sub">2026-08-01 至 2026-10-31 · 太平洋时间</span>
      <table className="mini">
        <thead><tr><th>页面</th><th>点击</th><th>曝光</th><th>点击率</th><th>排名</th></tr></thead>
        <tbody>
          {PAGES.slice(0, rows).map((p) => (
            <tr key={p.url}><td lang="en">{p.url}</td><td>{p.clicks}</td><td>{fmt(p.imp)}</td><td>{p.ctr.toFixed(1)}%</td><td>{p.pos}</td></tr>
          ))}
        </tbody>
      </table>
      <span className="record-more">…… 共 10 行 · 另列“曝光高但点击率低”3 页</span>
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
          <h1 className="hero-title cover-in"><span className="shine">找出近 3 个月</span><br />前 10 的页面</h1>
          <p className="lead cover-in">昨天接上了 Search Console，今天第一次读它的数据：哪些页面在带来访客，哪些被看到很多次却没人点。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手算 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>没有 3 个月数据？用课程的 pages.csv：街角单车工坊的 14 个页面</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["点击", "曝光", "点击率", "平均排名", "前 10"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <TopTenCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · words (four flip cards) ───────────── */

const WORDS = [
  { tone: "sky", word: "曝光", value: "6,850", note: "你的页面在搜索结果里被看到的次数" },
  { tone: "mint", word: "点击", value: "412", note: "有人真的点进来的次数" },
  { tone: "sunshine", word: "点击率", value: "6.0%", note: "点击 ÷ 曝光：412 ÷ 6850" },
  { tone: "coral", word: "平均排名", value: "4.1", note: "在搜索结果里的平均位置，1 最靠前" }
] as const;

function WordsSlide() {
  const step = useStep("words");
  return (
    <Frame slideId="words" eyebrow="讲解" title="读表之前，先认 4 个词">
      <div className="word-cards">
        {WORDS.map((w, i) => (
          <article key={w.word} className={`word-card wash-${w.tone} flip3d${at(step, i)}`}>
            <strong>{w.word}</strong>
            <span className="word-value">{w.value}</span>
            <p>{w.note}</p>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 1)}`}>右下角的数都来自同一行：首页，近 3 个月。</p>
    </Frame>
  );
}

/* ───────────── 3 · table (the real pages.csv) ───────────── */

function TableSlide() {
  const step = useStep("table");
  return (
    <Frame slideId="table" eyebrow="讲解 · 原料" title="pages.csv：14 个页面，3 个月的数">
      <div className="table-split">
        <table className="data-table">
          <thead><tr><th>#</th><th>页面（<span lang="en">{HOST}</span> 后面）</th><th>点击</th><th>曝光</th><th>点击率</th><th>平均排名</th></tr></thead>
          <tbody>
            {PAGES.map((p, i) => {
              const top = step >= 2 && i < 10;
              const focus = step >= 3 && p.url === "guide-1.html";
              return (
                <tr key={p.url} className={`${top ? "top" : ""}${focus ? " focus" : ""}${step >= 2 && i >= 10 ? " dim" : ""}`}>
                  <td>{i + 1}</td><td lang="en">{p.url}</td><td>{p.clicks}</td><td>{fmt(p.imp)}</td><td>{p.ctr.toFixed(1)}%</td><td>{p.pos.toFixed(1)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="stack side-notes">
          <div className={`side-card wash-sky ${show(step, 1)}`}>
            <span className="task-label">日期范围（先写这个）</span>
            <p>2026-08-01 至 2026-10-31<br />按美国太平洋时间</p>
          </div>
          <div className={`side-card wash-mint ${show(step, 2)}`}>
            <span className="task-label">前 10</span>
            <p>表已经按点击从多到少排好，前 10 行就是今天要交的</p>
          </div>
          <div className={`side-card wash-sunshine ${show(step, 3)}`}>
            <span className="task-label">guide-1.html</span>
            <p>曝光 9,870 全站最高，点击率只有 1.0%</p>
          </div>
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
          practiceId="check-site-ctr"
          question={inLang("整个网站的点击率，应该怎么算？", "How do you work out the click-through rate of the whole site?")}
          options={[
            { label: inLang("把 14 页的点击率加起来，再除以 14", "Add up the 14 pages' CTRs and divide by 14"), outcome: "wrong:average" },
            { label: inLang("总点击 ÷ 总曝光", "Total clicks ÷ total impressions"), outcome: "correct" },
            { label: inLang("点击最多那一页的点击率", "The CTR of the page with the most clicks"), outcome: "wrong:one-page" },
            { label: inLang("总点击 ÷ 页面数", "Total clicks ÷ number of pages"), outcome: "other" }
          ]}
          rightNote="点击合计 ÷ 曝光合计，被看到多的页面分量才对"
          retryNote="点击率是点击除以曝光，整站就用合计来算"
        />
        <div className="stack">
          <span className="task-label">先回忆一下</span>
          <div className="formula-card">
            <span>点击率</span><b>=</b><span>点击 ÷ 曝光</span>
          </div>
          <p className="formula-note">首页：412 ÷ 6850 ≈ 6.0%。整个网站有 14 页，又该怎么算？</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "拿数据", body: "日期选最近 3 个月，按页面看，导出", out: "写下日期范围" },
  { no: 2, head: "挑前 10", body: "按点击排，AI 只抄不算", out: "10 行 × 4 个数" },
  { no: 3, head: "算合计", body: "点击、曝光各加起来，用计算器", out: "全站合计" },
  { no: 4, head: "定标准再筛", body: "曝光 ≥ 1000 且点击率 < 2%", out: "低点击率名单" },
  { no: 5, head: "存文件", body: "开头写日期范围和来源", out: "Day 26 拿回来对比" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="读这张表，一共五步" tone="night">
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
      <div className={`sums ${show(step, 2)}`}>
        <div className="sum-card"><small>14 页点击合计</small><b>{fmt(TOTAL_CLICKS)}</b></div>
        <div className="sum-card"><small>14 页曝光合计</small><b>{fmt(TOTAL_IMP)}</b></div>
        <p className="sum-tip">412 + 268 + 188 + … + 4，表格求和或计算器，别口算</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (program-checked on the page) ───────────── */

type CheckId = "ctr" | "share" | "missed" | "extra";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "ctr", text: "整站点击率 = 总点击 ÷ 总曝光" },
  { id: "share", text: "前 10 页的点击占全站的百分比" },
  { id: "missed", text: "符合标准的页面一个不漏" },
  { id: "extra", text: "名单里没有不符合标准的页面" }
];

const num = (text: string) => Number(text.replace(/[%\s,，]/g, ""));
const TOP10_CLICKS = PAGES.slice(0, 10).reduce((sum, p) => sum + p.clicks, 0); // 1419
const AVG_CTR = PAGES.reduce((sum, p) => sum + p.ctr, 0) / PAGES.length; // ≈ 3.74

type Result = { passed: CheckId[]; outcome: string };

/** Checks the learner's two numbers and picked rows against pages.csv. */
function judge(ctr: string, share: string, picked: string[]): Result | null {
  if (!ctr.trim() || !share.trim()) return null;
  const c = num(ctr), s = num(share);
  const rightCtr = Math.abs(c - (TOTAL_CLICKS / TOTAL_IMP) * 100) <= 0.06;
  const rightShare = Math.abs(s - (TOP10_CLICKS / TOTAL_CLICKS) * 100) <= 0.3;
  const missed = LOW_CTR.some((url) => !picked.includes(url));
  const extras = picked.filter((url) => !(LOW_CTR as readonly string[]).includes(url));
  const passed: CheckId[] = [];
  if (rightCtr) passed.push("ctr");
  if (rightShare) passed.push("share");
  if (!missed) passed.push("missed");
  if (extras.length === 0) passed.push("extra");
  let outcome = "correct";
  if (!rightCtr) outcome = Math.abs(c - AVG_CTR) <= 0.06 ? "wrong:average" : "wrong:ctr";
  else if (!rightShare) outcome = "wrong:share";
  else if (missed) outcome = "wrong:missed";
  else if (extras.includes("winter-bike-storage.html")) outcome = "wrong:threshold";
  else if (extras.length) outcome = "wrong:extra";
  return { passed, outcome };
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("top-pages-read");
  const [ctr, setCtr] = useState("");
  const [share, setShare] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [empty, setEmpty] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCtr("3.5"); setShare("97"); setPicked([...LOW_CTR]);
    setResult({ passed: CHECKS.map((c) => c.id), outcome: "correct" });
  }, [revealed, outcome]);

  const toggle = (url: string) => {
    if (done) return;
    setPicked((list) => (list.includes(url) ? list.filter((u) => u !== url) : [...list, url]));
  };
  const check = () => {
    const next = judge(ctr, share, picked);
    setEmpty(!next);
    setResult(next);
    submit(next ? (next.outcome as Parameters<typeof submit>[0]) : "error");
  };
  const stateOf = (id: CheckId) => (done ? "ticked" : !result ? "" : result.passed.includes(id) ? "ticked" : "missed");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：这就是你这个月的起点" };
  else if (revealed) note = { tone: "right", text: "答案已填好：3.5%、97%、三个页面" };
  else if (empty) note = { tone: "wrong", text: "先填上两个百分比，再点检查" };
  else if (result) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="算两个数，挑一份名单">
      <div className="practice-grid" data-outcome={outcome ?? ""}>
        <table className="data-table pick">
          <thead><tr><th>选</th><th>页面</th><th>点击</th><th>曝光</th><th>点击率</th></tr></thead>
          <tbody>
            {PAGES.map((p, i) => {
              const on = picked.includes(p.url);
              return (
                <tr key={p.url} className={`${on ? "picked" : ""}${i < 10 ? "" : " tail"}`} onClick={() => toggle(p.url)}>
                  <td><button type="button" className="pick-box" aria-pressed={on} disabled={done} aria-label={`选 ${p.url}`}>{on ? "✓" : ""}</button></td>
                  <td lang="en">{p.url}</td><td>{p.clicks}</td><td>{fmt(p.imp)}</td><td>{p.ctr.toFixed(1)}%</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot><tr><td /><td>14 页合计</td><td>{fmt(TOTAL_CLICKS)}</td><td>{fmt(TOTAL_IMP)}</td><td /></tr></tfoot>
        </table>
        <div className="stack">
          <div className="task compact-task">
            <span className="task-label">做法</span>
            <p>① 填两个数　② 在左边点出“曝光 ≥ 1000 且点击率 &lt; 2%”的页面　③ 点检查</p>
          </div>
          <div className="num-fields">
            <label>整站点击率<span><input inputMode="decimal" value={ctr} disabled={done} onChange={(e) => setCtr(e.target.value)} placeholder="填数字" aria-label="整站点击率" />%</span></label>
            <label>前 10 页点击占全站<span><input inputMode="decimal" value={share} disabled={done} onChange={(e) => setShare(e.target.value)} placeholder="填数字" aria-label="前 10 页点击占全站的百分比" />%</span></label>
          </div>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  <span />
                </li>
              );
            })}
          </ul>
          <div className="check-row">
            <span className="picked-count">已选 {picked.length} 页</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

const PITS = [
  { tone: "sunshine", big: "只截了图", body: "图里的数没法排序、求和、对比", fix: "导出成表格文件，或者抄进自己的表" },
  { tone: "sky", big: "日期没写", body: "Day 26 复盘时，不知道这是哪三个月", fix: "第一行写日期范围和时区" },
  { tone: "mint", big: "AI 的数没核", body: "合计和比例直接照 AI 的写进表里", fix: "计算器自己算，对不上以导出表为准" }
] as const;

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="三个坑，提前绕开" tone="night">
      <div className="pitfalls">
        {PITS.map((p, i) => (
          <article key={p.big} className={`pit tone-${p.tone}${shown(i) ? " on" : ""}${active === i ? " active" : ""}`}>
            <span className="pit-big">{p.big}</span>
            <p>{p.body}</p>
            <span className="pit-chip">{p.fix}</span>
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
          <div className="shot-wrap"><div className="shot"><TopTenCard rows={4} /></div></div>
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
  <WordsSlide key="words" />,
  <TableSlide key="table" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
