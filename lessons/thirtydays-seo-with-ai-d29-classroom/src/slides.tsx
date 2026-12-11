import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import type { PracticeOutcome } from "./classroomBridge";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 29 (series seo-with-ai, day seo-next-month-plan).
 * Source: jr-ai-learning plans/seo-with-ai.json Day 29 and the lesson text seo-with-ai-days-6.ts
 * (goal, 5 steps, the finished 4-week list, mistakes). Query rows are queries.csv (seo-with-ai-materials.ts).
 * The practice is a planner on the page: the learner places 12 jobs into 4 weeks or "not this month",
 * and the program checks count, minutes, what to drop and when the recheck can happen.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");
const LIMIT = 180;

type Week = 1 | 2 | 3 | 4 | 0;
type Job = { id: string; text: string; page: string; min: number; ref: Week };

/** The 9 jobs of the lesson's finished list, plus 3 things the lesson says to drop. */
const JOBS: Job[] = [
  { id: "tubeless-title", text: "改标题和描述", page: "tubeless-vs-tubes.html", min: 45, ref: 1 },
  { id: "tubeless-answer", text: "开头加速答段", page: "tubeless-vs-tubes.html", min: 30, ref: 1 },
  { id: "tubeless-links", text: "加 2 条内链指向它", page: "puncture-repair-guide.html、services.html", min: 30, ref: 1 },
  { id: "recheck", text: "复查新文章（满 4 周是 12-18）", page: "squeaky-disc-brakes.html", min: 30, ref: 2 },
  { id: "gear", text: "改写开头并整理标题", page: "gear-adjustment-guide.html", min: 90, ref: 2 },
  { id: "ebike", text: "加“电动自行车保养”一节", page: "services.html", min: 60, ref: 3 },
  { id: "reindex", text: "链接到价格页，请求重新编入索引", page: "services.html、pricing.html", min: 30, ref: 3 },
  { id: "audit", text: "月度技术巡检", page: "全站", min: 45, ref: 4 },
  { id: "report", text: "导出 14 天对比，写 12 月月报", page: "同 Day 26、28", min: 60, ref: 4 },
  { id: "x-guide", text: "重写 guide-1 的标题", page: "guide-1.html（11 月刚改）", min: 45, ref: 0 },
  { id: "x-article", text: "再写一篇新文章", page: "新页面", min: 120, ref: 0 },
  { id: "x-vague", text: "继续优化内容", page: "没写页面", min: 60, ref: 0 }
];
const DROP = new Set(JOBS.filter((j) => j.ref === 0).map((j) => j.id));
const REFERENCE_PLAN = Object.fromEntries(JOBS.map((j) => [j.id, j.ref])) as Record<string, Week>;

type Check = "count" | "time" | "stop" | "recheck";
function checkPlan(plan: Record<string, Week | undefined>): { outcome: PracticeOutcome; failed: Check[] } {
  if (JOBS.some((j) => plan[j.id] === undefined)) return { outcome: "other", failed: [] };
  const weeks = [1, 2, 3, 4] as const;
  const jobsIn = (w: Week) => JOBS.filter((j) => plan[j.id] === w);
  const failed: Check[] = [];
  if (JOBS.some((j) => DROP.has(j.id) && plan[j.id] !== 0)) failed.push("stop");
  if (weeks.some((w) => jobsIn(w).length < 2 || jobsIn(w).length > 3)) failed.push("count");
  if (weeks.some((w) => jobsIn(w).reduce((n, j) => n + j.min, 0) > LIMIT)) failed.push("time");
  if (plan.recheck === 1) failed.push("recheck");
  return { outcome: failed.length ? (`wrong:${failed[0]}` as PracticeOutcome) : "correct", failed };
}

/** The finished 4 weeks: the cover and the wrap. */
function PlanCard() {
  return (
    <div className="plan-card">
      <span className="plan-title">下月 4 周清单（2026 年 12 月）· 每周 3 小时</span>
      {[1, 2, 3, 4].map((w) => {
        const jobs = JOBS.filter((j) => j.ref === w);
        return (
          <div key={w} className="plan-week">
            <b>第 {w} 周</b>
            <span>{jobs.map((j) => j.text.replace(/（.*）/, "")).join(" · ")}</span>
            <em>{jobs.reduce((n, j) => n + j.min, 0)} 分</em>
          </div>
        );
      })}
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
          <h1 className="hero-title cover-in">下个月<br /><span className="shine">排得下</span>的 4 周</h1>
          <p className="lead cover-in">SEO 做一个月就停，前面的功夫就白放着。今天挑出下个月的事，每周两三件，按你真有的时间排。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手排 12 件事</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>每周合计不超过 3 小时</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["每周 3 小时", "具体页面", "几分钟", "做完怎么算", "这个月不做"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <PlanCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (three flip cards) ───────────── */

const TRAITS = [
  { tone: "coral", head: "指向具体页面", note: "打开清单就知道从哪下手", eg: "tubeless-vs-tubes.html" },
  { tone: "sky", head: "写了几分钟", note: "估保守一点，AI 估的常偏少", eg: "改标题和描述 45 分钟" },
  { tone: "mint", head: "加起来排得下", note: "不超过正常一周真能用的时间", eg: "每周 ≤ 3 小时" }
] as const;

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="坚持得下去的清单，有三个特点">
      <div className="three-traits">
        {TRAITS.map((item, i) => (
          <article key={item.head} className={`show-card wash-${item.tone} flip3d${at(step, i === 0 ? 1 : 2)}`}>
            <span className="show-no">0{i + 1}</span>
            <strong>{item.head}</strong>
            <p>{item.note}</p>
            <span className="trait-eg">{item.eg}</span>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 3)}`}>清单第一行先写一个诚实的数字：每周可用时间 3 小时。</p>
    </Frame>
  );
}

/* ───────────── 3 · read (queries.csv, filtered) ───────────── */

const QUERIES = [
  { q: "自行车多久保养一次", imp: 3240, pos: 8.4, state: "done", note: "本月已处理" },
  { q: "链条多久清洗一次", imp: 1470, pos: 10.1, state: "cand", note: "候选" },
  { q: "真空胎和内胎哪个好", imp: 1410, pos: 15.2, state: "pick", note: "→ tubeless-vs-tubes.html" },
  { q: "电动自行车保养", imp: 1180, pos: 12.7, state: "pick", note: "→ services.html" },
  { q: "自行车保养清单", imp: 1050, pos: 9.7, state: "cand", note: "候选" },
  { q: "自行车掉链 跳档", imp: 880, pos: 17.9, state: "pick", note: "→ gear-adjustment-guide.html" },
  { q: "碟刹异响怎么处理", imp: 840, pos: 23.4, state: "far", note: "排名在 20 以后" }
] as const;

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解 · 挑候选" title="排名 8–20、曝光超过 500" tone="night">
      <div className="q-table">
        <div className="q-row head"><span>查询词</span><span>曝光</span><span>平均排名</span><span>下个月</span></div>
        {QUERIES.map((row) => {
          const cls = row.state === "done" ? (step >= 1 ? " struck" : "") : row.state === "far" ? (step >= 0 ? " struck" : "") : row.state === "pick" && step >= 2 ? " lit" : "";
          return (
            <div key={row.q} className={`q-row ${row.state}${cls}`}>
              <span>{row.q}</span>
              <span className="mono">{row.imp}</span>
              <span className="mono">{row.pos}</span>
              <span className="q-note">{row.note}</span>
            </div>
          );
        })}
      </div>
      <p className="table-src">课程资料 queries.csv（3 个月，摘 7 行）；本月已处理的 5 个词不进候选</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-candidate"
          question={inLang("哪个词能进下个月的候选？", "Which query belongs on next month's candidate list?")}
          options={[
            { label: inLang("自行车多久保养一次（3240 次曝光，排名 8.4）", "how often to service a bike (3,240 impressions, position 8.4)"), outcome: "wrong:handled" },
            { label: inLang("真空胎和内胎哪个好（1410 次曝光，排名 15.2）", "tubeless vs inner tubes (1,410 impressions, position 15.2)"), outcome: "correct" },
            { label: inLang("单车维修 预约（390 次曝光，排名 2.7）", "bike repair booking (390 impressions, position 2.7)"), outcome: "wrong:rank" },
            { label: inLang("碟刹异响怎么处理（840 次曝光，排名 23.4）", "how to fix squeaky disc brakes (840 impressions, position 23.4)"), outcome: "wrong:far" }
          ]}
          rightNote="三个条件都满足，这个月也没碰过它"
          retryNote="对照右边三个条件再看一遍"
        />
        <div className="fact-card">
          <span className="task-label">候选的三个条件</span>
          <ol className="rule-list">
            <li>平均排名在 8 到 20 位</li>
            <li>曝光超过 500</li>
            <li>这个月还没处理过</li>
          </ol>
          <p className="fact-src">课文 Day 29 第 2 步；数字来自 queries.csv</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (five nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "写时间", body: "正常一周真能用几小时", out: "每周 180 分钟" },
  { no: 2, head: "挑候选", body: "排名 8–20、曝光 > 500、没做过", out: "3 个词 + 2 件固定的事" },
  { no: 3, head: "变成动作", body: "做什么、哪个页面、几分钟、做完怎么算", out: "9 行动作" },
  { no: 4, head: "排进 4 周", body: "先改标题，复查等满 4 周", out: "每周 2–3 件" },
  { no: 5, head: "这个月不做", body: "明确放弃的事", out: "不重写、不新写、不动首页" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="排下个月，一共五步" tone="night">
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
      <div className="action-row">
        <span className="task-label">一行动作长这样</span>
        <span><b>改标题和描述</b></span>
        <span className="mono" lang="en">tubeless-vs-tubes.html</span>
        <span><b>45 分钟</b></span>
        <span>做完：线上标题已改，记下日期</span>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (the planner) ───────────── */

const SLOTS: { w: Week; label: string }[] = [
  { w: 1, label: "1" }, { w: 2, label: "2" }, { w: 3, label: "3" }, { w: 4, label: "4" }, { w: 0, label: "不做" }
];
const CHECK_TEXT: { id: Check; text: string }[] = [
  { id: "count", text: "每周 2–3 件" },
  { id: "time", text: "每周 ≤ 180 分钟" },
  { id: "stop", text: "该放弃的放进“不做”" },
  { id: "recheck", text: "复查不排第 1 周" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("next-month-plan");
  const [plan, setPlan] = useState<Record<string, Week | undefined>>({});
  const [result, setResult] = useState<{ outcome: PracticeOutcome; failed: Check[] } | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setPlan(REFERENCE_PLAN);
    setResult(checkPlan(REFERENCE_PLAN));
  }, [revealed, outcome]);

  const pick = (id: string, w: Week) => { if (!done) { setPlan((p) => ({ ...p, [id]: w })); setResult(null); } };
  const check = () => { const r = checkPlan(plan); setResult(r); submit(r.outcome); };
  const minutes = (w: Week) => JOBS.filter((j) => plan[j.id] === w).reduce((n, j) => n + j.min, 0);
  const count = (w: Week) => JOBS.filter((j) => plan[j.id] === w).length;
  const placed = JOBS.filter((j) => plan[j.id] !== undefined).length;

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了，存成下月清单，底下留一栏“12 月底回头看”" };
  else if (revealed) note = { tone: "right", text: "换成了参考排法，对照看每周怎么搭配" };
  else if (result?.outcome === "other") note = { tone: "wrong", text: `还有 ${JOBS.length - placed} 件没选，每一件都要排` };
  else if (result && result.failed.length) note = { tone: "wrong", text: "标黄的那条没过，挪一挪再检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="planner">
        <div className="job-list" role="list">
          <div className="job-head"><span>动作 · 页面</span><span>分钟</span><span>排在第几周</span></div>
          {JOBS.map((j) => (
            <div key={j.id} className="job-row" role="listitem">
              <span className="job-text"><b>{j.text}</b><small>{j.page}</small></span>
              <span className="mono job-min">{j.min}</span>
              <span className="slot-group" role="group" aria-label={`${j.text} 排在第几周`}>
                {SLOTS.map((s) => (
                  <button key={s.label} type="button" className={`slot-btn${s.w === 0 ? " drop" : ""}${plan[j.id] === s.w ? " picked" : ""}`} aria-pressed={plan[j.id] === s.w} onClick={() => pick(j.id, s.w)} disabled={done}>{s.label}</button>
                ))}
              </span>
            </div>
          ))}
        </div>
        <div className="stack">
          <div className="week-bars" aria-label="每周合计">
            {[1, 2, 3, 4].map((w) => {
              const m = minutes(w as Week);
              return (
                <div key={w} className={`week-bar${m > LIMIT ? " over" : ""}`}>
                  <span className="bar-track"><i style={{ height: `${Math.min(m, 240) / 240 * 100}%` }} /><em className="limit" style={{ bottom: `${LIMIT / 240 * 100}%` }} /></span>
                  <b className="mono">{m}</b>
                  <small>第 {w} 周 · {count(w as Week)} 件</small>
                </div>
              );
            })}
          </div>
          <ul className="checklist mini" aria-label="检查">
            {CHECK_TEXT.map((c) => {
              const state = done ? "ticked" : result && result.outcome !== "other" ? (result.failed.includes(c.id) ? "missed" : "ticked") : "";
              return (
                <li key={c.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{c.text}</span>
                  <span />
                </li>
              );
            })}
          </ul>
          <div className="plan-actions">
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · sum (bars against the dashed 180 line) ───────────── */

function SumSlide() {
  const step = useStep("sum");
  const weeks = [1, 2, 3, 4].map((w) => ({ w, m: JOBS.filter((j) => j.ref === w).reduce((n, j) => n + j.min, 0) }));
  return (
    <Frame slideId="sum" eyebrow="核对" title="每周加一加，都在线下面" tone="night">
      <div className="sum-grid">
        <div className={`sum-chart${step >= 0 ? " on" : ""}`}>
          <em className={`limit-line${at(step, 1)}`} style={{ bottom: `${LIMIT / 240 * 100}%` }}><span>180 分钟</span></em>
          {weeks.map(({ w, m }, i) => (
            <div key={w} className="sum-col">
              <span className="sum-bar" style={{ height: `${m / 240 * 100}%`, transitionDelay: `${i * 120}ms` }}><b className="mono">{m}</b></span>
              <small>第 {w} 周</small>
            </div>
          ))}
        </div>
        <div className="stack">
          <div className={`not-card${at(step, 2)}`}>
            <span className="task-label">这个月不做</span>
            <ul>
              <li>不重写 guide-1 和价格页的标题（12-18 再看）</li>
              <li>不再写新文章</li>
              <li>不动首页</li>
            </ul>
          </div>
          <div className={`look-back${at(step, 2)}`}>
            <span className="task-label">12 月底回头看</span>
            <p>做了 / 没做 ── 明天放进结课档案</p>
          </div>
          <p className={`data-note night ${show(step, 1)}`}>一共 7 小时，四周都在 3 小时以内</p>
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
          <div className="shot-wrap"><div className="shot"><PlanCard /></div></div>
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
  <SumSlide key="sum" />,
  <WrapSlide key="wrap" />
];
