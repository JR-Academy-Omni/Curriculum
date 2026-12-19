import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Range, Say, Sorter, Steps, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 28 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["70 题", "120 分钟", "复盘表", "八个域"].map((text) => ({ text }))}><CoverSlab big={<>720</>} stamp="不等于 72%" tone="sunshine" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">今天不看<br />分数</h1>
        <p className="lead cover-in">只看，哪里丢的分</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一张<b>复盘表</b></p>
      </div>
    </Frame>
  );
}

/* ───────────── 时间滑杆：每道难题磨几分钟 ───────────── */

const EASY = 1.4;
const isHard = (i: number) => Math.floor((i * 15) / 70) > Math.floor(((i - 1) * 15) / 70);
function plan(t: number) {
  let clock = 0, done = 0;
  const cells = Array.from({ length: 70 }, (_, k) => {
    const i = k + 1, hard = isHard(i), cost = hard ? t : EASY;
    const seen = done === k && clock + cost <= 120;
    if (seen) { clock += cost; done += 1; }
    return { hard, seen };
  });
  const total = 55 * EASY + 15 * t;
  return { cells, done, total, left: 70 - done };
}
const fmt = (x: number) => String(Math.round(x * 10) / 10);
const PACE_T = [2, 2, 4, 1.5];

function PaceSlide() {
  const step = useStep("pace");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const t = own ?? (isClassroom && Number.isFinite(step) ? PACE_T[Math.min(step, PACE_T.length - 1)] : 2);
  const r = plan(t);
  const finished = r.left === 0;
  const spare = 120 - r.total;
  return (
    <Frame slideId="pace" eyebrow="70 题，120 分钟" title="每道难题，磨几分钟？" compact>
      <div className="pc-main">
        <div className="pc-left">
          <div className="pc-grid" aria-label="70 道题">{r.cells.map((c, k) => <i key={k} className={c.seen ? (c.hard ? "ph" : "pe") : "pn"} />)}</div>
          <div className="pc-bar" aria-label="120 分钟">
            <b style={{ width: `${Math.min(r.total, 120) / 1.2}%` }} className={finished ? "pf" : "po"} />
            <em style={{ left: `${100 / 1.2}%` }}>100</em>
          </div>
        </div>
        <div className="pc-right">
          <p className="pc-num"><b>{r.done}</b><span>道，做到了</span></p>
          <p className={`pc-num ${r.left ? "warn" : ""}`}><b>{r.left}</b><span>道，没看到</span></p>
          <p className="pc-key"><i className="pe" />普通题<i className="ph" />难题<i className="pn" />没看到</p>
        </div>
      </div>
      <div className="pc-ctl">
        <p className="pc-val"><b>{fmt(t)}</b> 分钟</p>
        <Range label="每道难题磨几分钟" min={1} max={5} step={0.5} value={t} onChange={setOwn} />
      </div>
      <Say>{finished ? `第一遍用 ${fmt(r.total)} 分钟，回看剩 ${fmt(spare)} 分钟` : `120 分钟到了，还有 ${r.left} 题没看到`}</Say>
      <p className={`foot-line pc-rule ${show(step, 3)}`}>超过 3 分钟没头绪：先选，标记，走</p>
    </Frame>
  );
}

/* ───────────── 读题四个动作 ───────────── */

type Tok = { t: string; k?: "last" | "con" | "clue" };
const STEM: Tok[] = [
  { t: "A team runs a job " }, { t: "every night at 2:00 AM", k: "con" }, { t: " that sends " }, { t: "5,000 support tickets", k: "con" }, { t: " to Claude for summaries. Several requests fail with " },
  { t: "429 errors", k: "clue" }, { t: ". " }, { t: "Nobody reads the summaries until", k: "clue" }, { t: " " }, { t: "9:00 the next morning", k: "con" }, { t: ". " },
  { t: "Which change fits this workload best?", k: "last" }
];
const OPTS = [
  { t: "Retry each failed request after a short wait.", why: "还是一条一条去抢额度" },
  { t: "Send the job through the Message Batches API.", why: "" },
  { t: "Spread the requests over several API keys.", why: "只是绕开限流" },
  { t: "Switch to a smaller model for all tickets.", why: "429 照样来" }
];
const MOVES = ["读最后一句", "圈约束", "找线索", "排除"];
const NOTES = ["先看这道题，要你做什么", "问的是：哪个改法最合适", "边界：每晚、五千条、第二天早上才看", "线索：429 是限流；没有人在等结果", "留下批处理。约束才是你的尺子"];

function ReadSlide() {
  const step = useStep("read");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const lit = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, 4) : 0);
  return (
    <Frame slideId="read" eyebrow="一道长题" title="读题的四个动作" tone="night" compact>
      <div className={`rd-card l${lit}`}>
        <p className="rd-stem">{STEM.map((x, k) => <span key={k} className={x.k ? `rd-${x.k}` : ""}>{x.t}</span>)}</p>
      </div>
      <div className={`rd-opts l${lit}`}>
        {OPTS.map((o, k) => (
          <p key={o.t} className={`rd-opt ${k === 1 ? "answer" : "cut"}`}><b>{"ABCD"[k]}</b><span>{o.t}</span>{o.why && <em>{o.why}</em>}</p>
        ))}
      </div>
      <div className="rd-row">
        <div className="rd-moves">{MOVES.map((m, k) => <i key={m} className={k < lit ? "on" : ""}>{k + 1} {m}</i>)}</div>
        <button type="button" className="big-btn step-btn" onClick={() => setOwn(lit >= 4 ? 0 : lit + 1)}>{lit >= 4 ? "再看一遍" : `点：${MOVES[lit]}`}</button>
      </div>
      <Say>{NOTES[lit]}</Say>
    </Frame>
  );
}

/* ───────────── 先补哪个域：柱子高矮 vs 丢的分 ───────────── */

const DOM = [{ n: "Agents", w: 17 }, { n: "应用", w: 20 }, { n: "Code", w: 8 }, { n: "评估", w: 10 }, { n: "模型", w: 12 }, { n: "提示", w: 15 }, { n: "安全", w: 8 }, { n: "工具", w: 10 }];
const ACC = [[75, 60, 40, 70, 80, 70, 65, 55], [50, 85, 70, 60, 75, 55, 30, 80]];
const lost = (g: number, k: number) => Math.round(DOM[k].w * (100 - ACC[g][k])) / 100;
const worst = (g: number) => DOM.reduce((m, _, k) => (lost(g, k) > lost(g, m) ? k : m), 0);
const LOSS_AT: { g: number; loss: boolean; pick: number | null }[] = [
  { g: 0, loss: false, pick: null }, { g: 0, loss: false, pick: null }, { g: 0, loss: true, pick: 2 }, { g: 0, loss: true, pick: 2 },
  { g: 1, loss: false, pick: null }, { g: 1, loss: true, pick: null }, { g: 1, loss: true, pick: null }
];

function LossSlide() {
  const step = useStep("loss");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ g: number; loss: boolean; pick: number | null } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const { g, loss, pick } = own ?? (isClassroom && Number.isFinite(step) ? LOSS_AT[Math.min(step, LOSS_AT.length - 1)] : LOSS_AT[0]);
  const top = worst(g);
  const say = !loss ? (pick === null ? "点一根：你觉得该先补哪个？" : `你点了域 ${pick + 1}，再看丢了多少分`)
    : pick === null ? `丢得最多的是域 ${top + 1}：${lost(g, top)} 分`
    : pick === top ? `对，域 ${top + 1} 丢得最多：${lost(g, top)} 分`
    : `你点的丢 ${lost(g, pick)} 分；最多的是域 ${top + 1}：${lost(g, top)} 分`;
  return (
    <Frame slideId="loss" eyebrow="权重 × 错的比例 = 丢的分" title="先补哪个域？" compact>
      <Tabs names={["第一组", "第二组"]} now={g} pick={(i) => setOwn({ g: i, loss: false, pick: null })} />
      <div className="ls-chart">
        {DOM.map((d, k) => {
          const h = loss ? (lost(g, k) / 10) * 100 : ACC[g][k];
          return (
            <button key={d.n} type="button" className={`ls-col ${pick === k ? "pick" : ""} ${loss && k === top ? "top" : ""}`} aria-pressed={pick === k} onClick={() => setOwn({ g, loss, pick: k })}>
              <span className="ls-val">{loss ? lost(g, k) : `${ACC[g][k]}%`}</span>
              <span className="ls-track"><i style={{ height: `${h}%` }} /></span>
              <b>{k + 1} {d.n}</b><small>占 {d.w}%</small>
            </button>
          );
        })}
      </div>
      <div className="row ls-row">
        <button type="button" className="big-btn step-btn" onClick={() => setOwn({ g, loss: !loss, pick })}>{loss ? "换回正确率" : "换成丢分"}</button>
        <Say>{say}</Say>
      </div>
    </Frame>
  );
}

function WhySlide() {
  return (
    <Frame slideId="why" eyebrow="每道错题，先问一句" title="它属于哪一种？" compact>
      <Sorter slideId="why" at={2} bins={[{ id: "dk", name: "不知道" }, { id: "jg", name: "知道但判断错" }, { id: "rd", name: "读题失误" }, { id: "tm", name: "时间不够" }]} items={[
        { text: "题里的参数名，我从来没见过", bin: "dk", why: "知识缺口：回课文补" },
        { text: "两个都能用，我挑了更熟的，答案是另一个", bin: "jg", why: "该用题目的约束去比较" },
        { text: "题目要选两个，我只点了一个", bin: "rd", why: "多选题，先圈出选几个" },
        { text: "最后十五分钟，还有十二题没读", bin: "tm", why: "练节奏：卡住就标记，走" },
        { text: "缓存和批处理都能省钱，这题我选错了", bin: "jg", why: "概念都会，判断没跟上" }
      ]} done="四种原因，四种补法" />
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="蒙对了六题" compact>
      <ExamQuestion practiceId="lucky"
        en="After a practice test, a candidate realises that six of the correct answers were pure guesses. What is the best way to treat them?"
        zh="一套练习做完，考生发现有六道对的题其实是蒙的。最好怎么处理？"
        options={[
          { en: "Ignore them, because they were answered correctly.", zh: "不管，反正是对的。", outcome: "wrong:skip" },
          { en: "Retake the same test immediately to confirm the answers.", zh: "马上把同一套再做一遍确认。", outcome: "wrong:again" },
          { en: "Add them to the review table with the wrong answers and note the cause.", zh: "和错题一起写进复盘表，写明原因。", outcome: "correct" },
          { en: "Restudy all eight domains from the beginning.", zh: "八个域从头重学。", outcome: "wrong:all" }
        ]} />
    </Frame>
  );
}

/* ───────────── 填一行复盘表 ───────────── */

const ROW = [
  { k: "哪一题", v: "夜间汇总撞上 429（域 2）", g: "sky" }, { k: "我选的", v: "等一等再重试", g: "coral" },
  { k: "正确答案", v: "改成批处理", g: "mint" }, { k: "归因", v: "知道但判断错", g: "sunshine" },
  { k: "漏掉的线索", v: "第二天早上才看", g: "bubblegum" }, { k: "回看哪里", v: "第 10 天", g: "sky" }
];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const n = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, ROW.length) : 0);
  return (
    <Frame slideId="demo" eyebrow="一行，六格" title="复盘表，填一行" tone="night" compact>
      <div className="dm28-table">
        {ROW.map((c, k) => (
          <div key={c.k} className={`dm28-cell ${k < n ? "full" : ""} ${k === n - 1 ? "fresh" : ""}`}>
            <span className={`g-${c.g}`}>{c.k}</span>
            <b>{k < n ? c.v : ""}</b>
          </div>
        ))}
      </div>
      <div className="row">
        <button type="button" className="big-btn step-btn" onClick={() => setOwn(n >= ROW.length ? 0 : n + 1)}>{n >= ROW.length ? "再填一遍" : "填下一格"}</button>
        <Say>{n === 0 ? "一格一格来" : n < ROW.length ? `第 ${n} 格` : "一行填完，两分钟"}</Say>
      </div>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="mock-plan" title="你的模考计划" file="CCDV-F Day 28 · 模考计划"
    teacher={["周六上午，整块的 120 分钟", "通知、笔记、AI 助手、搜索", "100 分钟做第一遍，留 20 分钟回看", "对答案、按域算丢分、逐题归因、挑两个域", "时间不够，最后十几题只能蒙"]}
    foot="把时间块写进日历，到点就去考"
    steps={[
      { kind: "pick", label: "哪个时段", ask: "你哪天、哪个时段去考？", options: [{ text: "周六上午" }, { text: "周日下午" }, { text: "工作日晚上" }] },
      { kind: "multi", label: "关掉什么", ask: "闭卷。开考前，关掉哪些？", outcome: "wrong:close", hint: "倒计时可以留着", keep: "通知、笔记、AI 助手、搜索", options: [{ text: "手机和电脑的通知", ok: true }, { text: "笔记和课文标签页", ok: true }, { text: "AI 助手和搜索", ok: true }, { text: "屏幕上的倒计时", ok: false }] },
      { kind: "pick", label: "时间怎么分", ask: "120 分钟，怎么分？", outcome: "wrong:pace", hint: "第一遍要留出回看的时间", options: [{ text: "100 分钟做第一遍，留 20 分钟回看", ok: true }, { text: "前面慢慢磨，最后十分钟冲刺", ok: false }, { text: "每题磨到有把握再走", ok: false }] },
      { kind: "order", label: "做完先干什么", ask: "做完以后，按顺序排", outcome: "wrong:order", hint: "先对答案，最后才挑要补的域", options: ["对答案", "按域算丢分", "逐题归因", "挑两个域"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "最担心的事", ask: "你最担心的一件事是什么？", like: "比如：时间不够，最后十几题只能蒙", hint: "写具体一点", min: 6 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["不看总分", "按丢分排", "蒙对也记"]} links={[
    { name: "Final Assessment", from: "Claude Academy", note: "官方课程测验，不是认证考题", url: "https://academy.claude.com/courses/building-with-the-claude-api/final-assessment" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PaceSlide key="pace" />, <ReadSlide key="read" />, <LossSlide key="loss" />, <WhySlide key="why" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="想当然" title="三句话，翻过来看" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "score", front: "只看总分，就知道考得怎么样", back: "分数只是开头", more: "哪里丢的分，复盘表才会说" },
      { id: "rate", front: "正确率最低的域，先补", back: "按丢分排", more: "最矮的安全只丢 5.6，Agents 丢 8.5" },
      { id: "luck", front: "蒙对的，反正对了，不用管", back: "一样要看", more: "手气不会每次都站你这边" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
