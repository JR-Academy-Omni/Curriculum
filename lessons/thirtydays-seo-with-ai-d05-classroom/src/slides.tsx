import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 5 (series seo-with-ai, day seo-health-card).
 * Source: jr-ai-learning seo-with-ai-days-1.ts Day 5 (zh) — its finished card — and Days 2–4's finished
 * records, which come from the course files pages.csv, site-search.md, indexing-summary.csv,
 * not-indexed-urls.csv and pagespeed.csv. The practice's draft card has four planted mistakes, each one
 * a mistake the lesson names (site: estimate as indexed count, a miscopied number, two lines with no number).
 * Visual: talk-deck-3d (dark cover, source cards flowing into the card, lifted nodes); practice flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The finished health card, as in the lesson (shortened rows). `compact` drops the top-10 table. */
function HealthCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="record health">
      <span className="record-title">网站健康卡</span>
      <span className="record-sub">基线日期 2026-11-06 · 街角单车工坊</span>
      <div className="health-block">
        <b>1 收录</b>
        <span>site: 约 16（估算）· 已编入索引 14 页 · 未编入 10 页 · 要处理 5 条</span>
      </div>
      <div className="health-block">
        <b>2 速度</b>
        <span>首页手机 LCP 3.4 秒 · pricing 手机 CLS 0.31 · guide-1 手机 LCP 4.6 秒</span>
      </div>
      <div className="health-block">
        <b>3 手机端</b>
        <span>手机 5 / 9 没达标，电脑 2 / 9；3 个页面都是手机更差</span>
      </div>
      {!compact && (
        <div className="health-block">
          <b>4 前 10</b>
          <span>2026-08-01 至 10-31 · 全站点击 1460、曝光 42170 · guide-1 曝光 9870、点击率 1.0%</span>
        </div>
      )}
      <div className="health-block todo">
        <b>先动手</b>
        <span>① guide-1 的 5 张大图（Day 14）② spring-sale 的 404（Day 22）③ pricing-old 重复（Day 23）</span>
      </div>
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
          <h1 className="hero-title cover-in"><span className="shine">三份记录</span><br />汇成一页健康卡</h1>
          <p className="lead cover-in">前 4 天的前 10 页面、收录清单、测速表，今天汇成一页：别人看一眼，就知道这个网站现在什么状况。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手核对 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>自己的数据缺哪块，就用课程文件补上，在卡里写明</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["收录", "速度", "手机端", "前 10", "先动手"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <HealthCard compact />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · sources (three originals flow into one card) ───────────── */

const SOURCES = [
  { tone: "sky", day: "Day 2", name: "前 10 页面表", to: "→ 第 4 块：近 3 个月前 10 页面" },
  { tone: "mint", day: "Day 3", name: "收录清单", to: "→ 第 1 块：收录现状" },
  { tone: "sunshine", day: "Day 4", name: "测速记录", to: "→ 第 2、3 块：速度、手机端体验" }
] as const;

function SourcesSlide() {
  const step = useStep("sources");
  return (
    <Frame slideId="sources" eyebrow="讲解" title="三份原件，汇成一页" tone="night">
      <div className="merge">
        <div className="merge-sources">
          {SOURCES.map((s, i) => (
            <article key={s.day} className={`merge-card wash-${s.tone} flip3d${at(step, i)}`}>
              <span className="merge-day">{s.day}</span>
              <strong>{s.name}</strong>
              <span className="merge-to">{s.to}</span>
            </article>
          ))}
        </div>
        <div className={`merge-target${at(step, 2)}`}>
          <div className="merge-blocks">
            <span className={step >= 1 ? "lit" : ""}>1 收录现状</span>
            <span className={step >= 2 ? "lit" : ""}>2 速度</span>
            <span className={step >= 2 ? "lit" : ""}>3 手机端体验</span>
            <span className={step >= 0 ? "lit" : ""}>4 近 3 个月前 10 页面</span>
            <span className="todo">先动手的 3 件事</span>
          </div>
          <span className="merge-label">网站健康卡</span>
        </div>
      </div>
      <p className={`night-note ${show(step, 3)}`}>卡只汇总原件：今天不新测，也不新编</p>
    </Frame>
  );
}

/* ───────────── 3 · card (the finished card, block by block) ───────────── */

function CardSlide() {
  const step = useStep("card");
  const blocks = [
    { n: 0, tone: "mint", head: "1 收录现状", lines: ["site: 估算约 16（2026-11-05，粗略估计）", "已编入索引 14 页｜未编入索引 10 页", "最主要原因：Page with redirect、Alternate page with proper canonical tag（都正常）", "要处理 5 条：spring-sale、pricing-old、tubeless-setup-video、blog-page-2、tools-checklist"] },
    { n: 1, tone: "sunshine", head: "2 速度 · 3 手机端", lines: ["首页 手机 3.4 秒 / 180 毫秒 / 0.02", "pricing 手机 2.1 秒 / 90 毫秒 / 0.31", "guide-1 手机 4.6 秒 / 240 毫秒 / 0.19", "手机 5 / 9 没达标，电脑 2 / 9"] },
    { n: 2, tone: "sky", head: "4 近 3 个月前 10 页面", lines: ["2026-08-01 至 2026-10-31，太平洋时间", "全站点击 1460，曝光 42170", "guide-1.html 曝光 9870、点击率 1.0%：曝光最高、点击率低", "tubeless-vs-tubes.html 曝光 3560、点击率 1.2%"] },
    { n: 3, tone: "coral", head: "先动手的 3 件事", lines: ["guide-1.html 的 5 张大图压缩（手机 LCP 4.6 秒；Day 14）", "spring-sale.html 的 404：去掉指向它的链接（Day 22）", "pricing-old.html 重复：指定主版本（Day 23）"] }
  ] as const;
  return (
    <Frame slideId="card" eyebrow="讲解 · 做好的样子" title="一页健康卡：四块数，加三件事">
      <div className="card-grid">
        {blocks.map((b) => (
          <article key={b.head} className={`card-block wash-${b.tone} ${show(step, b.n)}`}>
            <b>{b.head}</b>
            <ul>{b.lines.map((line) => <li key={line}>{line}</li>)}</ul>
          </article>
        ))}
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
          practiceId="check-retest"
          question={inLang("做卡时你又测了一次首页，手机 LCP 变成 3.1 秒。卡上怎么写？", "While making the card you retest the home page and mobile LCP is now 3.1 s. What goes on the card?")}
          options={[
            { label: inLang("直接把卡上改成 3.1 秒", "Change the card to 3.1 s"), outcome: "wrong:card-only" },
            { label: inLang("先更新 Day 4 原件并写新日期，再改卡", "Update Day 4's log with the new date first, then the card"), outcome: "correct" },
            { label: inLang("写两次的平均 3.25 秒", "Write the average, 3.25 s"), outcome: "wrong:average" },
            { label: inLang("3.4 和 3.1 都写在卡上", "Put both 3.4 and 3.1 on the card"), outcome: "other" }
          ]}
          rightNote="原件先改，卡和原件永远对得上"
          retryNote="卡只汇总原件：先想想该改哪一份"
        />
        <div className="stack">
          <span className="task-label">Day 4 测速记录里的这一行</span>
          <div className="report-line">
            <span>首页 · 手机 · 2026-11-03</span>
            <span className="metric-row"><b>LCP 3.4 秒</b><span>INP 180 毫秒</span><span>CLS 0.02</span></span>
            <span className="report-meta">今天重测：LCP 3.1 秒</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "摆原件", body: "三份记录摆在一起，抄模板", out: "写今天的日期" },
  { no: 2, head: "写收录", body: "site: 单独一行，原因用原话", out: "第 1 块" },
  { no: 3, head: "写速度", body: "每页一行，没有 INP 写无数据", out: "第 2、3 块" },
  { no: 4, head: "前 10 + 三件事", body: "照抄 10 行，三件事写具体", out: "第 4 块 + 页尾" },
  { no: 5, head: "当核对员", body: "每个数回原件找，空话删掉", out: "一页基线" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="做健康卡，一共五步" tone="night">
      <ol className="flow3d five short">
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
      <div className={`sums ${show(step, 4)}`}>
        <p className="sum-tip">核对员只问一句：这个数，在原件第几行？找不到，就是卡错了，不是原件错了。</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (program-checked: flag the lines that do not hold) ───────────── */

type Flaw = "site" | "copy" | "vague" | null;
const DRAFT: { id: string; block: string; text: string; flaw: Flaw }[] = [
  { id: "indexed", block: "收录", text: "已编入索引：16 页", flaw: "site" },
  { id: "not-indexed", block: "收录", text: "未编入索引：10 页", flaw: null },
  { id: "home-lcp", block: "速度", text: "首页手机 LCP 3.4 秒", flaw: null },
  { id: "pricing-cls", block: "速度", text: "pricing.html 手机 CLS 0.13", flaw: "copy" },
  { id: "overall", block: "速度", text: "网站速度整体还可以", flaw: "vague" },
  { id: "mobile", block: "手机端", text: "手机没达标的项：5 / 9", flaw: null },
  { id: "guide", block: "前 10", text: "guide-1.html 曝光 9,870、点击率 1.0%", flaw: null },
  { id: "todo-vague", block: "先动手", text: "优化网站速度", flaw: "vague" },
  { id: "todo-404", block: "先动手", text: "spring-sale.html 的 404：去掉指向它的链接（Day 22）", flaw: null }
];

const ORIGINALS = [
  { day: "Day 2 前 10 页面", lines: ["guide-1.html：曝光 9870，点击率 1.0%", "全站点击 1460，曝光 42170"] },
  { day: "Day 3 收录清单", lines: ["site: 约 16 条（粗略估计）", "Search Console：已编入索引 14 页，未编入索引 10 页", "要处理：spring-sale.html Not found (404) 等 5 条"] },
  { day: "Day 4 测速记录", lines: ["首页 手机：LCP 3.4 秒，INP 180 毫秒，CLS 0.02", "pricing.html 手机：LCP 2.1 秒，INP 90 毫秒，CLS 0.31", "手机 9 项里 5 项没达标"] }
];

type CheckId = "site" | "copy" | "vague" | "extra";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "site", text: "site: 估算被写成收录的那行" },
  { id: "copy", text: "抄错的数字" },
  { id: "vague", text: "没有数字或地址的评价句" },
  { id: "extra", text: "找得到出处的行没有误点" }
];
type Result = { passed: CheckId[]; outcome: string };

function judge(flagged: string[]): Result | null {
  if (!flagged.length) return null;
  const caught = (flaw: Flaw) => DRAFT.filter((d) => d.flaw === flaw).every((d) => flagged.includes(d.id));
  const extra = DRAFT.some((d) => d.flaw === null && flagged.includes(d.id));
  const passed: CheckId[] = [];
  if (caught("site")) passed.push("site");
  if (caught("copy")) passed.push("copy");
  if (caught("vague")) passed.push("vague");
  if (!extra) passed.push("extra");
  const first = (["site", "copy", "vague"] as const).find((f) => !caught(f));
  return { passed, outcome: first ? `wrong:${first}` : extra ? "wrong:extra" : "correct" };
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("card-audit");
  const [flagged, setFlagged] = useState<string[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [empty, setEmpty] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setFlagged(DRAFT.filter((d) => d.flaw).map((d) => d.id));
    setResult({ passed: CHECKS.map((c) => c.id), outcome: "correct" });
  }, [revealed, outcome]);

  const toggle = (id: string) => { if (!done) setFlagged((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])); };
  const check = () => {
    const next = judge(flagged);
    setEmpty(!next);
    setResult(next);
    submit(next ? (next.outcome as Parameters<typeof submit>[0]) : "error");
  };
  const stateOf = (id: CheckId) => (done ? "ticked" : !result ? "" : result.passed.includes(id) ? "ticked" : "missed");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：4 行要改或删，其余都找得到出处" };
  else if (revealed) note = { tone: "right", text: "答案已标好：16 页、0.13 和两句空话" };
  else if (empty) note = { tone: "wrong", text: "先点出找不到出处的行，再点检查" };
  else if (result) note = { tone: "wrong", text: "黄色那条回原件再找一遍，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="当核对员：哪几行在原件里找不到？">
      <div className="practice-grid audit" data-outcome={outcome ?? ""}>
        <div className="originals">
          <span className="task-label">原件摘录</span>
          {ORIGINALS.map((o) => (
            <div key={o.day} className="original">
              <b>{o.day}</b>
              <ul>{o.lines.map((line) => <li key={line}>{line}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="stack">
          <ul className="draft-lines" aria-label="草稿健康卡">
            {DRAFT.map((d) => {
              const on = flagged.includes(d.id);
              return (
                <li key={d.id}>
                  <button type="button" className={`draft-line${on ? " on" : ""}`} aria-pressed={on} disabled={done} onClick={() => toggle(d.id)}>
                    <small>{d.block}</small><span>{d.text}</span><em>{on ? "找不到" : ""}</em>
                  </button>
                </li>
              );
            })}
          </ul>
          <ul className="checklist two-col" aria-label="检查">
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
            {note ? <p className={`verdict ${note.tone}`}>{note.text}</p> : <span className="picked-count">已点出 {flagged.length} 行</span>}
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

const PITS = [
  { tone: "sunshine", big: "空评价", body: "“速度一般”“收录还可以”，没有数字和地址", fix: "每句都要能回到一个数或一个地址" },
  { tone: "sky", big: "做卡时重测", body: "数字和 Day 3、Day 4 的原件对不上", fix: "先更新原件写新日期，再回来改卡" },
  { tone: "mint", big: "site: 当收录", body: "把估算的 16 写进收录一栏", fix: "收录以 Search Console 为准，site: 单独一行" }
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
          <div className="shot-wrap"><div className="shot"><HealthCard compact /></div></div>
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
  <SourcesSlide key="sources" />,
  <CardSlide key="card" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
