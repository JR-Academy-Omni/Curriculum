import { type CSSProperties, useState } from "react";

import { CheckPage, Cover, Icon, MapBoard, type MapNode, Pills, QuizPage, Slide, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 6 · 审一张架构图. One slide per narration section, same ids and order.

const Cap = ({ used }: { used: number }) => <span className={`cap ${used > 100 ? "over" : used > 70 ? "near" : ""}`} style={{ "--u": `${Math.min(used, 100)}%` } as CSSProperties}><i /></span>;

const WelcomeSlide = () => (
  <Cover title={<>压力一来，<br />谁先倒？</>} lead="下课的时候，别人递来一张架构图，你能一眼指出最先撑不住的那个框。" chips={["推流量看谁先红", "审一张作业批改图"]}
    orbit={[{ text: "15 倍流量" }, { text: "5 秒内" }, { text: "预算上限" }, { text: "任意文件" }, { text: "主库" }, { text: "缓存" }]}>
    <div className="cover-stack">{[["网关", 30], ["应用", 42], ["模型调用", 130], ["主库", 66]].map(([n, u]) => <div key={n} className={Number(u) > 100 ? "hit" : ""}><b>{n}</b><Cap used={Number(u)} /></div>)}</div>
  </Cover>
);

/* ───────────── conditions ───────────── */

const MAP: MapNode[] = [
  { id: "user", icon: "user", name: "用户", x: 8, y: 50, px: 22, py: 10 }, { id: "gate", icon: "gate", name: "网关", x: 27, y: 50, px: 70, py: 10 },
  { id: "app", icon: "server", name: "应用服务", x: 49, y: 50, px: 50, py: 40 }, { id: "parse", icon: "doc", name: "文件解析", x: 49, y: 13, px: 18, py: 40 },
  { id: "vec", icon: "search", name: "知识库", x: 71, y: 13, px: 82, py: 40 }, { id: "model", icon: "bolt", name: "模型调用", x: 77, y: 50, px: 30, py: 76 }, { id: "db", icon: "db", name: "订单主库", x: 71, y: 87, px: 75, py: 76 }
];
const WIRES: [string, string][] = [["user", "gate"], ["gate", "app"], ["app", "parse"], ["app", "vec"], ["app", "model"], ["app", "db"]];
const CONDS = [
  { text: "流量是平时的 20 倍", kind: "量", hot: "model", say: "速率有上限，没有排队，它先顶到头" },
  { text: "用户可以上传任意文件", kind: "信任", hot: "parse", say: "陌生文件，是它第一个打开的" },
  { text: "几家客户共用一套系统", kind: "信任", hot: "vec", say: "没分开放，甲家会搜到乙家的资料" }
];
function ConditionsSlide() {
  const step = useStep("conditions");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? (step === 0 ? -1 : step === 1 ? 0 : 1) : 0);
  return (
    <Frame slideId="conditions" eyebrow="讲解 · 先圈条件" title="图没动，答案挪了窝" tone="night">
      <div className="conds">{CONDS.map((c, i) => <button key={c.text} type="button" aria-pressed={i === now} className={i === now ? "on" : ""} onClick={() => pick(i)}><small>{c.kind}</small>{c.text}</button>)}</div>
      <MapBoard nodes={MAP} links={WIRES} height={400} phoneHeight={500} look={(id) => (now >= 0 && CONDS[now].hot === id ? "down" : "")} linkLook={(_, b) => (now >= 0 && CONDS[now].hot === b ? "hot" : "")} />
      <p className="say-line" aria-live="polite">{now >= 0 ? CONDS[now].say : "点一句条件，看哪个框先亮"}</p>
    </Frame>
  );
}

/* ───────────── walk ───────────── */

const CHAIN = [
  { name: "网关", icon: "gate", base: 0, note: "自动扩容" }, { name: "应用服务", icon: "server", base: 0, note: "自动扩容" }, { name: "向量库", icon: "search", base: 4, note: "只有一台" },
  { name: "模型调用", icon: "bolt", base: 8, note: "没有排队" }, { name: "订单主库", icon: "db", base: 5, note: "没有副本" }
];
function WalkSlide() {
  const step = useStep("walk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const load = mine ?? (isClassroom ? [1, 6, 14, 14][Math.min(step, 3)] : 1);
  const first = load * 8 > 100;
  return (
    <Frame slideId="walk" eyebrow="讲解 · 顺着请求走" title="推一推流量，看谁先满">
      <div className="chain">{CHAIN.map((c) => { const u = c.base ? c.base * load : 34; const down = u > 100; return <div key={c.name} className={`link6 ${down ? "down" : u > 70 ? "near" : ""}`}><Icon name={c.icon} /><b>{c.name}</b><small>{c.note}</small><Cap used={u} /><em>{down ? "撑不住了" : c.base ? `用了 ${u}%` : "不够就加"}</em></div>; })}</div>
      <div className="two push"><Slide label="今天的流量" min={1} max={20} value={load} onChange={setMine} ends={["平时", "20 倍"]} /><p className="times"><b>{load}</b> 倍</p></div>
      <p className={`foot-line ${first ? "" : "soft"}`} aria-live="polite">{load * 5 > 100 ? "主库也倒了，可它不是最先的" : first ? "最先倒的是模型调用，它离上限最近" : "都还站着，继续往右推"}</p>
    </Frame>
  );
}

/* ───────────── meeting ───────────── */

const REPLY = [
  { name: "网关", icon: "gate", text: "能自动扩，扛得住 20 倍", ok: true }, { name: "应用服务", icon: "server", text: "容器会自己加", ok: true },
  { name: "订单主库", icon: "db", text: "呃……这个……好像没人测过", ok: false }, { name: "日志", icon: "chart", text: "慢一点没关系，能补", ok: true }
];
function MeetingSlide() {
  const step = useStep("meeting");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom ? (step >= 3 ? [0, 1, 2, 3] : step >= 2 ? [0, 1] : []) : [])])];
  return (
    <Frame slideId="meeting" eyebrow="讲解 · 上线前一周" title="先别说“没问题”" tone="night">
      <div className={`two firsts ${show(step, 1)}`}><p className="quote">“最高峰是平时的多少倍？”</p><p className="quote">“谁能往里送内容？员工、用户，还是任何人？”</p></div>
      <p className="ask-all">再挨个问：你的上限是多少？</p>
      <div className="four replies">{REPLY.map((r, i) => <button key={r.name} type="button" aria-pressed={open.includes(i)} className={open.includes(i) ? (r.ok ? "ok" : "umm") : ""} onClick={() => setMine((m) => [...m, i])}><Icon name={r.icon} /><b>{r.name}</b><span>{open.includes(i) ? r.text : "问问它"}</span></button>)}</div>
      {open.includes(2) && <p className="foot-line pop">支支吾吾的那个框，就是你要重点看的</p>}
    </Frame>
  );
}

/* ───────────── limits ───────────── */

const PLANS = [
  { name: "甲", text: "几乎什么都答对", time: 8, cost: 9, tone: "coral" }, { name: "乙", text: "常见问题都能答，难的转人工", time: 1, cost: 4, tone: "mint" },
  { name: "丙", text: "答得又快又好", time: 2, cost: 24, tone: "sky" }, { name: "丁", text: "只会答营业时间", time: 1, cost: 1, tone: "sunshine" }
];
function LimitsSlide() {
  const step = useStep("limits");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const stage = mine ?? (isClassroom ? Math.min(step, 2) : 0);
  return (
    <Frame slideId="limits" eyebrow="讲解 · 挑方案" title="先筛上限，再比价值">
      <p className="limit-tags"><b>上限一：3 秒内回答</b><b>上限二：每月 1 万</b></p>
      <div className="four plans">{PLANS.map((p) => { const out = p.time > 3 || p.cost > 10; return <div key={p.name} className={`plan tone-${p.tone} ${stage >= 1 && out ? "cut" : ""} ${stage >= 2 && p.name === "乙" ? "win" : ""}`}><b>{p.name}</b><p>{p.text}</p><span className={stage >= 1 && p.time > 3 ? "bad" : ""}>{p.time} 秒</span><span className={stage >= 1 && p.cost > 10 ? "bad" : ""}>每月 {p.cost >= 10 ? `${p.cost / 10} 万` : `${p.cost} 千`}</span>{stage >= 1 && out && <em className="pop">划掉</em>}</div>; })}</div>
      <div className="bar"><p>{stage === 0 ? "四个方案，哪个该上？" : stage === 1 ? "甲太慢，丙太贵。剩两个，比价值" : "乙能帮到更多的人，选它"}</p><button type="button" className="run-btn" onClick={() => setMine(stage >= 2 ? 0 : stage + 1)}>{["按上限筛一遍", "再比价值", "从头再来"][stage]}</button></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="条件换了，答案呢？" practiceId="trust-condition"
    question={inLang("现在最该担心哪里？", "Where is the weak point now?")}
    options={[
      { label: inLang("订单主库，它没有副本", "The order database, which has no replica"), outcome: "wrong:db" },
      { label: inLang("读网页的那层，和它连着的工具", "The page reader and the tools behind it"), outcome: "correct" },
      { label: inLang("网关，所有请求都从它进来", "The gateway, where all traffic arrives"), outcome: "wrong:gate" }
    ]}
    rightNote="对，陌生内容从这里进来" retryNote="流量没变，变的是谁能送内容进来">
    <p className="quote cond-card">“系统会读用户给的<span className="marker">任意网址</span>，再去调内部工具。”</p>
    <div className="mini-chain">{[["cloud", "任意网页"], ["eye", "读网页"], ["tool", "内部工具"]].map(([ic, n]) => <span key={n}><Icon name={ic} />{n}</span>)}</div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const FIX = [
  { id: "route", text: "简单问题走轻档", cost: "分错了会答不好", d: [-50, -45, -35] }, { id: "cache", text: "缓存不变的开头", cost: "只对不变的部分有用", d: [-12, -22, -22] },
  { id: "queue", text: "高峰排队加模板", cost: "体验打点折扣", d: [-22, -8, -10] }, { id: "quota", text: "申请更大的配额", cost: "钱花得更快", d: [-75, 22, 0] }
];
const GAUGE = ["调用速率", "每月预算", "回复时间"];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const on = mine ?? (isClassroom ? [[], [], ["route", "cache"], ["route", "cache", "queue"], ["quota"]][Math.min(step, 4)] : []);
  const level = [150, 138, 145].map((v, i) => Math.max(34, v + FIX.filter((f) => on.includes(f.id)).reduce((s, f) => s + f.d[i], 0)));
  const bad = level.filter((l) => l > 100).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示 · 大促当天 15 倍流量" title="三根柱子，都要压到线下" compact>
      <div className="fixlab">
        <div className="gauges">{level.map((l, i) => <div key={GAUGE[i]} className={l > 100 ? "over" : ""}><span><i style={{ height: `${l / 1.75}%` }} /></span><b>{GAUGE[i]}</b><small>{l > 100 ? "超了" : "在线下"}</small></div>)}<p className="cap-line"><em>上限</em></p></div>
        <div className="fixes6">{FIX.map((f) => <button key={f.id} type="button" aria-pressed={on.includes(f.id)} className={on.includes(f.id) ? "on" : ""} onClick={() => setMine(on.includes(f.id) ? on.filter((x) => x !== f.id) : [...on, f.id])}><i className="switch" /><b>{f.text}</b><small>代价：{f.cost}</small></button>)}</div>
      </div>
      <p className={`rule6 ${bad ? "no" : "yes"}`} aria-live="polite">{!on.length ? "全用最强的模型，没缓存，没排队" : bad ? `还有 ${bad} 根在线上面` : "三条线都守住了"}</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const EDU: MapNode[] = [
  { id: "up", icon: "user", name: "学生上传", sub: "任意格式", x: 10, y: 24, px: 22, py: 13 }, { id: "gate", icon: "gate", name: "网关", sub: "自动扩容", x: 37, y: 24, px: 73, py: 13 },
  { id: "parse", icon: "doc", name: "解析服务", sub: "2 台，用了 40%", x: 68, y: 24, px: 27, py: 49 }, { id: "model", icon: "bolt", name: "模型批改", sub: "用了 6%", x: 68, y: 76, px: 73, py: 49 },
  { id: "score", icon: "db", name: "成绩库", sub: "用了 3%", x: 30, y: 76, px: 50, py: 86 }
];
const EDU_WIRES: [string, string][] = [["up", "gate"], ["gate", "parse"], ["parse", "model"], ["model", "score"]];
const CURES = [
  { id: "scale", text: "解析服务多开几台，自动加", use: "管量。代价：高峰多花机器钱", ok: true }, { id: "quota", text: "给模型申请更大的配额", use: "模型十倍也才 60%，没必要" },
  { id: "line", text: "作业先排队，一小时内批完", use: "管量。代价：学生要等一会儿", ok: true }, { id: "best", text: "全换成最强的模型", use: "更贵，也治不了解析服务" },
  { id: "box", text: "限定格式，关在隔离环境里解析", use: "管信任。代价：有些格式会被退回", ok: true }, { id: "db", text: "给成绩库加副本", use: "它十倍也才 30%，先不用动" }
];
const ASKS = ["作业量 10 倍，谁先倒？点图上的框", "学生什么文件都能传，谁先碰到麻烦？", "挑三条管用的改法"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("review-homework");
  const [stage, setStage] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [cures, setCures] = useState<string[]>([]);
  const [miss, setMiss] = useState(false);
  const done = outcome === "correct" || revealed;
  const s = done ? 3 : stage;
  const check = () => {
    if (stage < 2) {
      if (!picked) return submit("other");
      if (picked !== "parse") { setMiss(true); return submit(stage ? "wrong:trust" : "wrong:load"); }
      setMiss(false); setPicked(null); return setStage(stage + 1);
    }
    if (cures.length !== 3) return submit("other");
    const ok = CURES.every((c) => !!c.ok === cures.includes(c.id));
    setMiss(!ok); submit(ok ? "correct" : "wrong:fix");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="开学第一周，审这张图" compact>
      <div className="review6">
        <div><ul className="cond-tags"><li>作业量是平时 10 倍</li><li>任意格式都能传</li><li>1 小时内出结果</li></ul>
          <MapBoard nodes={EDU} links={EDU_WIRES} height={470} phoneHeight={430} onPick={(id) => { if (s < 2) { setPicked(id); setMiss(false); } }} look={(id) => (id === "parse" && s >= 2 ? "down" : id === picked ? (miss ? "warm picked" : "picked") : "")} /></div>
        <div className={`review-side ${s === 3 ? "fin" : ""}`}>
          <p className="step6">{[0, 1, 2].map((i) => <i key={i} className={i < s ? "ok" : i === s ? "now" : ""} />)}</p>
          <p className="big-line">{s === 3 ? "管量的管量，管信任的管信任" : ASKS[s]}</p>
          {s >= 2 && <div className="cures">{CURES.map((c) => <button key={c.id} type="button" disabled={s === 3} aria-pressed={cures.includes(c.id)} className={s === 3 ? (c.ok ? "yes" : "dim") : cures.includes(c.id) ? "on" : ""} onClick={() => { setMiss(false); setCures((x) => (x.includes(c.id) ? x.filter((y) => y !== c.id) : [...x, c.id])); }}>{c.text}{s === 3 && <small>{c.use}</small>}</button>)}</div>}
          {s === 1 && !miss && <p className="done-line">对，40% 乘以 10，早就过线了</p>}
          {miss && s < 3 && <p className="retry-line">{s === 2 ? "有一条没治到病，再看看" : "这个框还撑得住，再想想"}</p>}
          {s < 3 && <button type="button" className="run-btn" onClick={check}>{s === 2 ? `就这三条（${cures.length}/3）` : "就是它"}</button>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── traps ───────────── */

const ILL = [{ id: 0, text: "量太大" }, { id: 1, text: "信任" }, { id: 2, text: "太花钱" }];
const CURE = [{ name: "加机器", icon: "server", heals: [0] }, { name: "隔离陌生文件", icon: "shield", heals: [1] }, { name: "缓存不变的开头", icon: "box", heals: [0, 2] }, { name: "简单问题走轻档", icon: "bolt", heals: [0, 2] }];
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [ill, setIll] = useFocus(step, isClassroom ? (step >= 1 ? 1 : 0) : 0);
  return (
    <Frame slideId="traps" eyebrow="讲解 · 常见的坑" title="每条改法，治的是哪个病？">
      <Pills label="哪个病" value={ill} onPick={setIll} options={ILL} />
      <div className="four cure4">{CURE.map((c) => { const ok = c.heals.includes(ill); return <div key={c.name} className={ok ? "ok" : "no"}><Icon name={c.icon} /><b>{c.name}</b><span><Icon name={ok ? "check" : "cross"} />{ok ? "管用" : "不管用"}</span></div>; })}</div>
      <p className={`foot-line ${show(step, 3)}`}>考场顺序：问什么 → 什么条件 → 最后看图</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="看图，先看条件" today="找一张你们公司的架构图，问它：十倍流量，谁先倒？"
    cards={[{ tone: "coral", name: "圈条件", text: "说的是量，还是信任", icon: "eye" }, { tone: "mint", name: "跟着走", text: "每个框问上限，比余量", icon: "server" }, { tone: "sky", name: "先筛再比", text: "超上限的，再好也划掉", icon: "money" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/cost_optimization/cost_optimization.ipynb", title: "Cost Optimization on the Claude API", note: "官方笔记 · 看 “Before you start optimizing”" }, { href: "https://www.youtube.com/watch?v=y5TmF_6o6xk", title: "Building on Claude at GitHub scale", note: "视频 · 26 分钟，边听边猜谁先倒" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ConditionsSlide key="conditions" />, <WalkSlide key="walk" />, <MeetingSlide key="meeting" />, <LimitsSlide key="limits" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
