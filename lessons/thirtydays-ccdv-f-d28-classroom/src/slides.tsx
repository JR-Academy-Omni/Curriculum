import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Range, Say, Sorter, SpotLine, Steps, Tabs, Verdicts } from "./play";

/* 本页的状态：学员点了就以学员为准，换到下一段旁白时再跟着老师走 */
function useTaught<T>(step: number, taught: (s: number) => T, initial: T) {
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const value = own ?? (isClassroom && Number.isFinite(step) ? taught(step) : initial);
  return [value, setOwn, own !== null] as const;
}

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

function WelcomeSlide() {
  const step = useStep("welcome");
  const qs = ["哪个域最弱？", "时间够不够？", "错在哪一种？"];
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 28 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["70 题", "120 分钟", "复盘表", "八个域"].map((text) => ({ text }))}><CoverSlab big={<>70</>} stamp="道题，一张表" tone="sunshine" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">考完，你<br />最想知道什么</h1>
        <div className="w28-qs">{qs.map((q, i) => <span key={q} className={lift(step, i + 1)}>{q}</span>)}</div>
        <p className={`cover-take ${lift(step, 4)}`}>今天带走：一张<b>复盘表</b></p>
      </div>
    </Frame>
  );
}

/* ───────────── 不查，不问，不停 ───────────── */

function RulesSlide() {
  const step = useStep("rules");
  return (
    <Frame slideId="rules" eyebrow="按真考的样子考：不查，不问，不停" title="这样做，行不行？" compact>
      <Verdicts slideId="rules" items={[
        { say: "做到第 40 题，顺手翻了一下文档", ok: false, why: "真考闭卷。查了，复盘表就看不出你哪里不会。" },
        { say: "中途接了个电话，把计时器停了", ok: false, why: "120 分钟要连着用完，别拆成两半。" },
        { say: "没把握的题，先标记，做完回头", ok: true, why: "先放一放，后面的题不用替它垫背。" }
      ]} />
      <p className={`foot-line ${show(step, 3)}`}>平台模考的分数，换算不成 720 的量表分</p>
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
const PACE_T = [2, 2, 4, 1.5, 3, 1.5];

function PaceSlide() {
  const step = useStep("pace");
  const [t, setT] = useTaught<number>(step, (s) => PACE_T[Math.min(s, PACE_T.length - 1)], 2);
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
        <Range label="每道难题磨几分钟" min={1} max={5} step={0.5} value={t} onChange={setT} />
      </div>
      <Say>{finished ? `第一遍用 ${fmt(r.total)} 分钟，回看剩 ${fmt(spare)} 分钟` : `120 分钟到了，还有 ${r.left} 题没看到`}</Say>
      <p className={`foot-line pc-rule ${show(step, 4)}`}>超过 3 分钟没头绪：先选，标记，走</p>
    </Frame>
  );
}

/* ───────────── 多选题：先找数字，再逐项判断 ───────────── */

const MQ = [
  { t: "Check in code that the order belongs to the signed-in customer.", ok: true, tag: "对 · 代码拦住了" },
  { t: "Tell the model in the system prompt to double-check order IDs.", ok: false, tag: "不对 · 叮嘱不是控制" },
  { t: "Let refund_order accept only IDs from this customer's own lookup.", ok: true, tag: "对 · 别人的号进不来" },
  { t: "Raise max_tokens so the model can reason for longer.", ok: false, tag: "不对 · 想久也没用" },
  { t: "Retry the refund call whenever it fails.", ok: false, tag: "不对 · 没失败，是退错了" }
];
const MQ_SHOWN = [0, 0, 2, 3, 5, 5];

function MultiSlide() {
  const step = useStep("multi");
  const { isClassroom } = useLesson();
  const [n, setN] = useTaught<number>(step, (s) => MQ_SHOWN[Math.min(s, MQ_SHOWN.length - 1)], 0);
  const ring = n > 0 || (isClassroom && step >= 1);
  const say = n === 0 ? (ring ? "先圈数字：选两个" : "先找数字：这道题选几个？") : n >= 5 ? "选 A 和 C，正好两个，数目对上了" : "每一项都问一句：这句话对不对？";
  return (
    <Frame slideId="multi" eyebrow="多选题" title="先找数字，再逐项判断" compact>
      <p className="mq28-stem">A support agent refunded the wrong order. The trace shows that the refund_order call used an order ID from an earlier customer in the same conversation. Which TWO changes address the cause?</p>
      <div className="mq28-bar">
        <span className={`mq28-badge ${ring ? "on" : ""}`}>Select TWO.</span>
        <button type="button" className="big-btn step-btn" onClick={() => setN(n >= 5 ? 0 : n + 1)}>{n >= 5 ? "再看一遍" : "判断下一项"}</button>
      </div>
      <div className="mq28-opts">
        {MQ.map((o, k) => (
          <p key={o.t} className={`mq28-opt ${k < n ? (o.ok ? "yes" : "no") : ""}`}><b>{"ABCDE"[k]}</b><span>{o.t}</span><em>{o.tag}</em></p>
        ))}
      </div>
      <Say>{say}</Say>
    </Frame>
  );
}

/* ───────────── 读题四个动作 ───────────── */

type Tok = { t: string; k?: "last" | "con" | "clue" };
const STEM: Tok[] = [
  { t: "A shipping assistant calls a search_orders tool. " }, { t: "Every customer is signed in, and the tool receives their customer ID", k: "con" },
  { t: ". Some replies show another customer's address. The trace shows that the tool " }, { t: "returns every order that matches the surname", k: "clue" },
  { t: ", and the model " }, { t: "then picks the right one", k: "clue" }, { t: ". The team needs a fix " }, { t: "that still works if the model picks wrongly", k: "con" },
  { t: ". " }, { t: "Which change best addresses the cause?", k: "last" }
];
const OPTS = [
  { t: "Add a system prompt rule: never show another customer's address.", why: "叮嘱，不是控制", ok: false },
  { t: "Lower the temperature so the model picks more consistently.", why: "只是选得更稳", ok: false },
  { t: "Filter the results in code by the signed-in customer's ID.", why: "", ok: true },
  { t: "Make customers type their surname twice before each lookup.", why: "绕开，数据还在", ok: false }
];
const MOVES = ["读最后一句", "圈约束", "找线索", "排除"];
const NOTES = ["先看这道题，要你做什么", "问的是：哪个改动最解决根因", "边界：模型选错时，修法也要有效", "线索：全返回，再让模型挑", "留下 C。约束才是你的尺子"];

function ReadSlide() {
  const step = useStep("read");
  const [lit, setLit] = useTaught<number>(step, (s) => Math.min(s, 4), 0);
  return (
    <Frame slideId="read" eyebrow="一道长题" title="读题的四个动作" tone="night" compact>
      <div className={`rd-card l${lit}`}>
        <p className="rd-stem">{STEM.map((x, k) => <span key={k} className={x.k ? `rd-${x.k}` : ""}>{x.t}</span>)}</p>
      </div>
      <div className={`rd-opts l${lit}`}>
        {OPTS.map((o, k) => (
          <p key={o.t} className={`rd-opt ${o.ok ? "answer" : "cut"}`}><b>{"ABCD"[k]}</b><span>{o.t}</span>{o.why && <em>{o.why}</em>}</p>
        ))}
      </div>
      <div className="rd-row">
        <div className="rd-moves">{MOVES.map((m, k) => <i key={m} className={k < lit ? "on" : ""}>{k + 1} {m}</i>)}</div>
        <button type="button" className="big-btn step-btn" onClick={() => setLit(lit >= 4 ? 0 : lit + 1)}>{lit >= 4 ? "再看一遍" : `点：${MOVES[lit]}`}</button>
      </div>
      <Say>{NOTES[lit]}</Say>
    </Frame>
  );
}

/* ───────────── 四种看着对的选项 ───────────── */

const TO = [
  { name: "只减轻症状", en: "Add an apology line to every reply that quotes a policy.", lure: "客户看了舒服一点，也确实动了手", gap: "旧政策照样被引用，一点没变" },
  { name: "绕开问题", en: "Send all refund questions to a human agent.", lure: "答错的事立刻没有了，很干脆", gap: "过期文档还在检索里，别的话题照样错" },
  { name: "叮嘱代替控制", en: "Tell the model to check that every policy is current.", lure: "只要一行，读起来最负责", gap: "它只看得到检索回来的字，不知道过没过期" },
  { name: "对，但没问到", en: "Log every policy lookup to a dashboard.", lure: "好习惯，排查的时候真用得上", gap: "题目问怎么停止引用旧政策，日志做不到" }
];

function TrapOptSlide() {
  const step = useStep("trapopt");
  const [now, setNow] = useTaught<number>(step, (s) => clamp(s - 1, 0, 3), 0);
  const o = TO[now];
  return (
    <Frame slideId="trapopt" eyebrow="选项里的四种陷阱" title="它属于哪一种？" compact>
      <Tabs names={TO.map((x) => x.name)} now={now} pick={setNow} />
      <p className="to28-q">Which change stops the bot from quoting the old refund policy?</p>
      <div className="to28-card" key={now}>
        <p className="to28-opt">{o.en}</p>
        <p className="to28-row lure"><i>为什么诱人</i>{o.lure}</p>
        <p className="to28-row gap"><i>差在哪</i>{o.gap}</p>
      </div>
      <div className={`to28-ans ${show(step, 5)}`}>
        <b>Replace the old policy in the search index with the current one.</b>
        <small>改的是源头。上一页：A 叮嘱，B 减轻症状，D 绕开</small>
      </div>
    </Frame>
  );
}

/* ───────────── 先补哪个域：柱子高矮 vs 丢的分 ───────────── */

const DOM = [{ n: "Agents", w: 17 }, { n: "应用", w: 20 }, { n: "Code", w: 8 }, { n: "评估", w: 10 }, { n: "模型", w: 12 }, { n: "提示", w: 15 }, { n: "安全", w: 8 }, { n: "工具", w: 10 }];
const ACC = [[75, 60, 40, 70, 80, 70, 65, 55], [50, 85, 70, 60, 75, 55, 30, 80]];
const lost = (g: number, k: number) => Math.round(DOM[k].w * (100 - ACC[g][k])) / 100;
const worst = (g: number) => DOM.reduce((m, _, k) => (lost(g, k) > lost(g, m) ? k : m), 0);
type LossState = { g: number; loss: boolean; pick: number | null };
const LOSS_AT: LossState[] = [
  { g: 0, loss: false, pick: null }, { g: 0, loss: false, pick: null }, { g: 0, loss: true, pick: 2 }, { g: 0, loss: true, pick: 1 },
  { g: 1, loss: false, pick: null }, { g: 1, loss: true, pick: 6 }, { g: 1, loss: true, pick: null }
];

function LossSlide() {
  const step = useStep("loss");
  const [{ g, loss, pick }, setOwn] = useTaught<LossState>(step, (s) => LOSS_AT[Math.min(s, LOSS_AT.length - 1)], LOSS_AT[0]);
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
      <Sorter slideId="why" at={6} bins={[{ id: "dk", name: "不知道" }, { id: "jg", name: "知道但判断错" }, { id: "rd", name: "读题失误" }, { id: "tm", name: "时间不够" }]} items={[
        { text: "题里那个设置项的名字，我从来没见过", bin: "dk", why: "知识缺口：回课文补" },
        { text: "两个办法我都会，题里写没人等结果，我没留意", bin: "jg", why: "该拿题目的约束去比较" },
        { text: "题目问哪个做法有问题，我按哪个最好选了", bin: "rd", why: "没读清问的是什么，练读题动作" },
        { text: "最后十五分钟，还有十二题没读", bin: "tm", why: "练节奏：卡住就标记，走" },
        { text: "缓存和批处理都能省钱，这题我选错了", bin: "jg", why: "概念都会，判断没跟上" }
      ]} done="四种原因，四种补法" />
    </Frame>
  );
}

/* ───────────── 蒙对的也要进表：对错 × 把握 ───────────── */

const LK = [
  { name: "真会的", act: "放过它", keep: false, note: "答对，也有把握：不用再花时间" },
  { name: "蒙对的", act: "进表，归因", keep: true, note: "答对，没把握：下一次手气不一定在" },
  { name: "以为会", act: "进表，最该看", keep: true, note: "答错，却有把握：脑子里有条错的认识" },
  { name: "不会", act: "进表，归因", keep: true, note: "答错，也没把握：按归因去补" }
];
const LK_AT = [-1, 0, 3, 2, 1, 1];

function LuckySlide() {
  const step = useStep("lucky");
  const [now, setNow] = useTaught<number>(step, (s) => LK_AT[Math.min(s, LK_AT.length - 1)], -1);
  const cell = (k: number) => (
    <button key={LK[k].name} type="button" className={`lk28-cell ${LK[k].keep ? "keep" : ""} ${now === k ? "on" : ""}`} aria-pressed={now === k} onClick={() => setNow(k)}>
      <b>{LK[k].name}</b><span>{LK[k].act}</span>
    </button>
  );
  return (
    <Frame slideId="lucky" eyebrow="对错 × 把握" title="哪几格要进复盘表？" compact>
      <div className="lk28-grid">
        <i /><i className="lk28-h">有把握</i><i className="lk28-h">没把握</i>
        <i className="lk28-h">答对</i>{cell(0)}{cell(1)}
        <i className="lk28-h">答错</i>{cell(2)}{cell(3)}
      </div>
      <Say>{now < 0 ? "点一格，看看该怎么办" : LK[now].note}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="蒙对了六题" compact>
      <ExamQuestion practiceId="guess-six"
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
  const [n, setN] = useTaught<number>(step, (s) => Math.min(s, ROW.length), 0);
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
        <button type="button" className="big-btn step-btn" onClick={() => setN(n >= ROW.length ? 0 : n + 1)}>{n >= ROW.length ? "再填一遍" : "填下一格"}</button>
        <Say>{n === 0 ? "一格一格来" : n < ROW.length ? `第 ${n} 格` : "一行填完，两分钟"}</Say>
      </div>
    </Frame>
  );
}

/* ───────────── 什么时候填：当晚记录，第二天再补 ───────────── */

const SC = [
  { name: "考完当晚", say: "当晚只记录，趁印象还热", items: [{ t: "对答案，标出蒙对的" }, { t: "填前三格：哪一题，我选的，正确答案" }, { t: "写一句：当时怎么想的" }, { t: "把整套题重新做一遍", bad: true }] },
  { name: "第二天", say: "人冷静了，再做要动脑的", items: [{ t: "按域算丢分" }, { t: "逐题归因" }, { t: "写漏掉的线索，回看哪一天" }, { t: "挑出两个要补的域" }] },
  { name: "第三天起", say: "补过的东西，要时间沉一沉", items: [{ t: "第 29 天：只补那两个域" }, { t: "隔开两天以上，再做下一套" }, { t: "第 31 天：模考 B" }] }
];
const SC_AT = [0, 0, 0, 1, 2];

function SecondSlide() {
  const step = useStep("second");
  const [now, setNow] = useTaught<number>(step, (s) => SC_AT[Math.min(s, SC_AT.length - 1)], 0);
  const tab = SC[now];
  return (
    <Frame slideId="second" eyebrow="复盘分两次" title="什么时候填？" compact>
      <Tabs names={SC.map((x) => x.name)} now={now} pick={setNow} />
      <div className="sc28-list" key={now}>
        {tab.items.map((it) => (
          <p key={it.t} className={`sc28-item ${it.bad ? "bad" : ""}`}><i>{it.bad ? "×" : "✓"}</i><span>{it.t}</span>{it.bad && <em>当晚别做</em>}</p>
        ))}
      </div>
      <Say>{tab.say}</Say>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="mock-plan" title="你的模考计划" file="CCDV-F Day 28 · 模考计划"
    teacher={["周六上午，整块的 120 分钟", "通知、笔记、AI 助手、搜索", "100 分钟做第一遍，留 20 分钟回看", "当晚对答案，第二天算丢分、归因、挑域", "时间不够，最后十几题只能蒙"]}
    foot="把时间块写进日历，到点就去考"
    steps={[
      { kind: "pick", label: "哪个时段", ask: "你哪天、哪个时段去考？", options: [{ text: "周六上午" }, { text: "周日下午" }, { text: "工作日晚上" }] },
      { kind: "multi", label: "关掉什么", ask: "闭卷。开考前，关掉哪些？", outcome: "wrong:close", hint: "倒计时可以留着", keep: "通知、笔记、AI 助手、搜索", options: [{ text: "手机和电脑的通知", ok: true }, { text: "笔记和课文标签页", ok: true }, { text: "AI 助手和搜索", ok: true }, { text: "屏幕上的倒计时", ok: false }] },
      { kind: "pick", label: "时间怎么分", ask: "120 分钟，怎么分？", outcome: "wrong:pace", hint: "第一遍要留出回看的时间", options: [{ text: "100 分钟做第一遍，留 20 分钟回看", ok: true }, { text: "前面慢慢磨，最后十分钟冲刺", ok: false }, { text: "每题磨到有把握再走", ok: false }] },
      { kind: "order", label: "做完先干什么", ask: "做完以后，按顺序排", outcome: "wrong:order", hint: "当晚先对答案，最后才挑要补的域", options: ["当晚：对答案，标出蒙对的", "第二天：按域算丢分", "第二天：逐题归因", "第二天：挑出两个域"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "最担心的事", ask: "你最担心的一件事是什么？", like: "比如：时间不够，最后十几题只能蒙", hint: "写具体一点", min: 6 }
    ]} />
);

/* ───────────── 找出那一行 ───────────── */

const TP = [
  { name: "总分", lines: ["对答案，记下总分", "总分高，就不用往下复盘", "按域算丢分", "逐题归因，挑出两个域"], bad: 1, hit: "总分只给结果，哪里丢的分它一个字不说", misses: { 0: "记下总分没毛病，再找找" } as Record<number, string> },
  { name: "补课顺序", lines: ["安全 占 8%，对了 30%，丢 5.6", "Agents 占 17%，对了 50%，丢 8.5", "提示 占 15%，对了 55%，丢 6.75", "补课先后：安全，提示，Agents"], bad: 3, hit: "按正确率排的。该按丢分排：Agents，提示，安全", misses: { 0: "这一行算对了，再找找" } as Record<number, string> },
  { name: "蒙对的", lines: ["第 8 题 选错 → 进表，归因", "第 19 题 蒙对 → 对了，跳过", "第 33 题 选错 → 进表，归因", "第 41 题 蒙对 → 进表，归因"], bad: 1, hit: "蒙对的也要进表，不然就把运气记成了实力" },
  { name: "当晚", lines: ["当晚：对答案，写前三格", "当晚：把整套题再做一遍", "第二天：算丢分，逐题归因", "第三天起：只补两个域"], bad: 1, hit: "答案还记着，分数好看，却什么也诊断不出" }
];
const TP_TAB = [0, 0, 1, 1, 2, 2, 3, 3];

function TrapsSlide() {
  const step = useStep("traps");
  const [now, setNow] = useTaught<number>(step, (s) => TP_TAB[Math.min(s, TP_TAB.length - 1)], 0);
  const c = TP[now];
  return (
    <Frame slideId="traps" eyebrow="四份复盘笔记，各藏一行错的" title="点出做错的那一行" compact>
      <Tabs names={TP.map((x) => x.name)} now={now} pick={setNow} />
      <SpotLine key={now} slideId="traps" at={2 * now + 1} lines={c.lines} bad={c.bad} hit={c.hit} misses={c.misses} />
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["看丢分", "蒙对也记", "隔天复盘"]} links={[
    { name: "Final Assessment", from: "Claude Academy", note: "官方课程测验，不是认证考题", url: "https://academy.claude.com/courses/building-with-the-claude-api/final-assessment" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <RulesSlide key="rules" />, <PaceSlide key="pace" />, <MultiSlide key="multi" />, <ReadSlide key="read" />, <TrapOptSlide key="trapopt" />,
  <LossSlide key="loss" />, <WhySlide key="why" />, <LuckySlide key="lucky" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, <SecondSlide key="second" />, practice,
  <TrapsSlide key="traps" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
