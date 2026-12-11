import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";
import { REFERENCE, STARTER, checkReport, type ReportCheck, type ReportResult } from "./report";

/*
 * 30 天入门 SEO · Day 28 (series seo-with-ai, day seo-monthly-report).
 * Source: jr-ai-learning plans/seo-with-ai.json Day 28 and the lesson text seo-with-ai-days-6.ts
 * (goal, 5 steps, the finished report, mistakes). Table rows are compare-14-days.csv and the reader is
 * business-brief.md (seo-with-ai-materials.ts). The practice checks the learner's report on the page.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The report in short: the cover and the wrap. */
function ReportCard() {
  return (
    <div className="report">
      <span className="report-title">SEO 月度报告（2026 年 11 月）</span>
      <p className="report-one"><b>一句话</b>本月改了 5 个页面、写了 1 篇新文章；点击率有好转的迹象，现在不下结论。</p>
      <ol className="report-parts">
        <li><b>做了什么</b>3 页标题和描述、7 条内链、5 张图</li>
        <li><b>数据</b>guide-1 点击率 0.9%→1.5%</li>
        <li><b>还太早</b>12-18、1-15 各看一次</li>
        <li><b>下个月</b>第 1 周：真空胎对比页改标题</li>
      </ol>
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
          <h1 className="hero-title cover-in"><span className="shine">一页 SEO 月报</span><br />老板看得懂</h1>
          <p className="lead cover-in">材料前面 27 天都备齐了。今天挑数字、写人话：每个数都能追回到你的表，不夸大，不承诺排名。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手写 1 份</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>读的人不看 Search Console，只看这一页</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["一句话", "做了什么", "真实数据", "还太早", "下个月"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <ReportCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (the reader, three flip cards) ───────────── */

const WANTS = [
  { tone: "coral", head: "这个月做了什么", note: "一行一件事，每行带一个能数出来的数" },
  { tone: "sky", head: "现在能看到什么", note: "两段一样长的对比，照抄表里的原数" },
  { tone: "mint", head: "下个月做什么", note: "4 周，每周一个能打开的具体页面" }
] as const;

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解 · 先想读者" title="读者只想知道三件事">
      <div className="reader">
        <div className="reader-card">
          <span className="task-label">读者：店主阿森</span>
          <p>两个人的社区单车维修店。最想多来的客人：<b className="reader-want">通勤族做定期保养</b>。</p>
          <p className="reader-src">课程资料 business-brief.md</p>
        </div>
        <div className="show-cards">
          {WANTS.map((item, i) => (
            <article key={item.head} className={`show-card wash-${item.tone} flip3d${at(step, 1)}`} style={{ transitionDelay: step === 1 ? `${i * 140}ms` : undefined }}>
              <span className="show-no">0{i + 1}</span>
              <strong>{item.head}</strong>
              <p>{item.note}</p>
            </article>
          ))}
        </div>
      </div>
      <p className={`data-note ${show(step, 3)}`}>截图放附件，不放正文。正文里每个数字，都要能回到你的某一张表。</p>
    </Frame>
  );
}

/* ───────────── 3 · read (compare-14-days.csv, rows lift in turn) ───────────── */

const ROWS = [
  { page: "guide-1.html", clicks: "14 → 23", ctr: "0.9% → 1.5%", pos: "9.0 → 7.6", line: "照抄这三组数", tone: "hot", at: 1 },
  { page: "pricing.html", clicks: "41 → 47", ctr: "4.9% → 5.5%", pos: "6.2 → 5.8", line: "照抄", tone: "", at: 1 },
  { page: "squeaky-disc-brakes.html", clicks: "0 → 1", ctr: "曝光 0 → 46", pos: "- → 24.3", line: "发布 7 天，46 次曝光", tone: "warm", at: 2 },
  { page: "services.html", clicks: "23 → 25", ctr: "3.8% → 3.9%", pos: "9.7 → 9.1", line: "先不看：抓取在改动前", tone: "warm", at: 2 },
  { page: "tubeless-vs-tubes.html", clicks: "6 → 6", ctr: "1.1% → 1.0%", pos: "14.9 → 13.8", line: "对照：没改过也动了 1.1", tone: "cool", at: 3 }
] as const;

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解 · 第 2 部分" title="数据照抄对比表，两段一样长" tone="night">
      <p className="range-pill">改动前 2026-10-30 至 11-12 ｜ 改动后 2026-11-13 至 11-26 · 各 14 天，太平洋时间</p>
      <div className="cmp-table on">
        <div className="cmp-row head"><span>页面</span><span>点击</span><span>点击率</span><span>平均排名</span><span>写进月报</span></div>
        {ROWS.map((row) => (
          <div key={row.page} className={`cmp-row ${row.tone}${step >= row.at ? " lit" : ""}`}>
            <span className="mono" lang="en">{row.page}</span>
            <span className="mono">{row.clicks}</span>
            <span className={/[\u4e00-\u9fff]/.test(row.ctr) ? "" : "mono"}>{row.ctr}</span>
            <span className="mono">{row.pos}</span>
            <span className="cmp-line">{row.line}</span>
          </div>
        ))}
      </div>
      <p className="table-src">课程资料 compare-14-days.csv（改动前后各 14 天）和 url-status-day26.csv</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-data-line"
          question={inLang("哪一句能直接写进月报的数据部分？", "Which line can go straight into the data section of the report?")}
          options={[
            { label: inLang("guide-1 点击率提升 67%，效果显著", "guide-1's click-through rate rose 67%, a big success"), outcome: "wrong:calc" },
            { label: inLang("guide-1 点击从 95 变成了 23", "guide-1's clicks went from 95 to 23"), outcome: "wrong:period" },
            { label: inLang("预计下个月 guide-1 排进前 5", "guide-1 should reach the top 5 next month"), outcome: "wrong:promise" },
            { label: inLang("guide-1：点击率 0.9%→1.5%，点击 14→23，平均排名 9.0→7.6", "guide-1: CTR 0.9%→1.5%, clicks 14→23, average position 9.0→7.6"), outcome: "correct" }
          ]}
          rightNote="三组数都在对比表里，读者翻表就能核对"
          retryNote="看右边：哪句的每个数都能在表里找到"
        />
        <div className="fact-card">
          <span className="task-label">guide-1.html · 改动前后各 14 天</span>
          <dl>
            <dt>点击</dt><dd className="mono">14 → 23</dd>
            <dt>点击率</dt><dd className="mono">0.9% → 1.5%</dd>
            <dt>平均排名</dt><dd className="mono">9.0 → 7.6</dd>
          </dl>
          <p className="fact-src">另一份：Day 2 的 3 个月数据里，guide-1 点击 95（pages.csv）</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (five nodes lift in turn, the summary types itself) ───────────── */

const STEPS = [
  { no: 1, head: "一句话总结", body: "自己写：做了几件、能确认什么", out: "放在最前面" },
  { no: 2, head: "做了什么", body: "每行一个能数出来的数", out: "5–6 行事实" },
  { no: 3, head: "数据", body: "照抄对比表，写清日期", out: "再放一个对照页" },
  { no: 4, head: "还太早和下月", body: "回头看的日期；每周一个页面", out: "不承诺排名" },
  { no: 5, head: "改成一页", body: "AI 压到一页，不许动数字", out: "拿 3 个数回表对" }
] as const;

const SUMMARY = "本月改了 5 个页面、写了 1 篇新文章，改过的页面里 4 个已经被 Google 重新读过，新文章已收录；点击率有好转的迹象，但数据太少，现在不下结论。";

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  const typed = useTypewriter(SUMMARY, step >= 0, !Number.isFinite(step) || step > 0);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="写月报，一共五步" tone="night">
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
      <div className="typed-card">
        <span className="task-label">一句话：</span>
        <p>{typed}<i className={step === 0 ? "caret" : "caret off"} /></p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (written on the page, checked by the program) ───────────── */

const CHECKS: { id: ReportCheck; text: string }[] = [
  { id: "summary", text: "一句话总结里有具体数量" },
  { id: "data", text: "数据是前后对比的原数，没有自己算的百分比" },
  { id: "early", text: "还太早的写了回头看的日期，没有承诺排名" },
  { id: "plan", text: "下个月 4 周都写了具体页面或关键词" }
];

const POLISH = (narration.sections.find((s) => s.id === "practice") as unknown as { practice: { spec: { prompt: string } } }).practice.spec.prompt;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("monthly-report");
  const [text, setText] = useState(STARTER);
  const [result, setResult] = useState<ReportResult | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setText(REFERENCE);
    setResult(checkReport(REFERENCE));
  }, [revealed, outcome]);

  const check = () => {
    const next = checkReport(text);
    setResult(next);
    if (next.kind === "empty") submit("other");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const stateOf = (id: ReportCheck) => {
    if (done) return "ticked";
    if (result?.kind !== "report") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了，存成 monthly-report.md" };
  else if (revealed) note = { tone: "right", text: "框里换成了写好的月报，对照着改你自己的" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "框里还是空模板，先写一句话总结" };
  else if (result?.kind === "report" && result.failed) note = { tone: "wrong", text: "标黄的那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice report-practice">
        <div className="stack">
          <div className="paste-head">
            <span className="task-label">在框里写你的月报（模板已经放好）</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
          <textarea className="paste-area" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} aria-label="你的 SEO 月度报告" disabled={done} />
        </div>
        <div className="stack">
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
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          <CopyBox label="过关后：让 AI 压成一页人话（不许动数字）" text={POLISH} lines />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 交之前" title="三个最常见的坑" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">截图和缩写</span>
          <p>读完不知道做了什么</p>
          <span className="pit-chip">第 1 部分一行一件事，每行一个数；截图放附件</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">3 个月 vs 14 天</span>
          <p>两段时间不一样长，或者没放对照页</p>
          <span className="pit-chip">两段一样长；放一个没改过的页面当对照</span>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">“预计翻倍”</span>
          <p>预计下个月排名上升、流量翻倍</p>
          <span className="pit-chip">明写：本报告不预测下月排名</span>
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
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><ReportCard /></div></div>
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
  <IdeaSlide key="idea" />,
  <ReadSlide key="read" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
