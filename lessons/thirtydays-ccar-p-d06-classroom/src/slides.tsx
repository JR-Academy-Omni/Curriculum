import { type CSSProperties, useState } from "react";

import { CheckPage, Cover, Icon, MapBoard, type MapNode, Pills, QuizPage, Slide, WrapPage, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 6 · 审一张架构图. One slide per narration section, same ids and order.
// The case: 暖屋家居's support agent. 15x traffic, 90% within 5 s, 70,000 a month,
// model quota 3,000,000 input tokens a minute, 3,000 tokens per request, 200 requests a minute at today's peak,
// order DB 420 reads a minute with 60 today. One set of numbers, used everywhere.

const Cap = ({ used }: { used: number }) => <span className={`cap6 ${used > 100 ? "over" : used > 70 ? "near" : ""}`} style={{ "--u": `${Math.min(used, 100)}%` } as CSSProperties}><i /></span>;
/** A bar that is exactly full counts as full. */
const full = (u: number) => (u >= 99.99 ? 101 : u);

const WelcomeSlide = () => (
  <Cover title={<>六个框，<br />谁先倒？</>} lead="下课的时候，别人递来一张架构图，你能找出最先撑不住的框，再写成一段评审意见。" chips={["推流量看谁先红", "审一张作业批改图"]}
    orbit={[{ text: "15 倍流量" }, { text: "5 秒内" }, { text: "7 万预算" }, { text: "配额" }, { text: "主库" }, { text: "缓存" }]}>
    <div className="cover-stack6">{[["网关", 25], ["应用", 30], ["检索", 35], ["模型", 130], ["工具", 40], ["主库", 90]].map(([n, u]) => <div key={n} className={Number(u) > 100 ? "hit" : ""}><b>{n}</b><Cap used={Number(u)} /></div>)}</div>
  </Cover>
);

/* ───────────── conditions ───────────── */

const MAP: MapNode[] = [
  { id: "gate", icon: "gate", name: "网关", sub: "自动扩容", x: 10, y: 62, px: 26, py: 10 }, { id: "app", icon: "server", name: "应用服务", sub: "自动扩容", x: 29, y: 62, px: 74, py: 10 },
  { id: "search", icon: "search", name: "检索", sub: "托管，能扩", x: 50, y: 16, px: 74, py: 36 }, { id: "model", icon: "bolt", name: "模型调用", sub: "配额固定，没排队", x: 50, y: 62, px: 26, py: 36 },
  { id: "tool", icon: "tool", name: "订单工具", sub: "只认订单号", x: 70, y: 62, px: 26, py: 62 }, { id: "db", icon: "db", name: "订单主库", sub: "一台，没副本", x: 90, y: 62, px: 26, py: 88 }
];
const WIRES: [string, string][] = [["gate", "app"], ["app", "search"], ["app", "model"], ["model", "tool"], ["tool", "db"]];
const CONDS = [
  { text: "负载：流量是平时的 15 倍", hot: "model", say: "每个请求都要过模型，配额固定又没排队，它先顶到头" },
  { text: "信任：顾客能在对话里写任何话", hot: "tool", say: "订单工具只认订单号，不核对是不是这位顾客的" }
];
function ConditionsSlide() {
  const step = useStep("conditions");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? (step === 0 ? -1 : step === 1 ? 0 : 1) : 0);
  return (
    <Frame slideId="conditions" eyebrow="讲解 · 先圈条件" title="图没动，答案挪了窝" tone="night">
      <Pills label="条件" value={now} onPick={pick} options={CONDS.map((c, i) => ({ id: i, text: c.text }))} />
      <MapBoard nodes={MAP} links={WIRES} height={400} phoneHeight={560} look={(id) => (now >= 0 && CONDS[now].hot === id ? "down" : "")} linkLook={(_, b) => (now >= 0 && CONDS[now].hot === b ? "hot" : "")} />
      <p className="say6" aria-live="polite">{now >= 0 ? CONDS[now].say : "点一句条件，看哪个框先亮"}</p>
    </Frame>
  );
}

/* ───────────── chain ───────────── */

const BOXES = [
  { name: "网关", icon: "gate", limit: "自动扩容，加机器就行", fail: "请求进不来，多开一台就好", ok: true },
  { name: "应用服务", icon: "server", limit: "自动扩容", fail: "那一场对话中断，新容器很快补上", ok: true },
  { name: "检索", icon: "search", limit: "托管服务，能扩", fail: "这一次回答少了资料", ok: true },
  { name: "模型调用", icon: "bolt", limit: "每分钟输入 300 万 token，没排队", fail: "超了就报错，顾客看到失败", ok: false },
  { name: "订单工具", icon: "tool", limit: "跟着应用一起扩", fail: "自己不倒，压力全落到主库", ok: true },
  { name: "订单主库", icon: "db", limit: "一台，没有副本", fail: "所有查订单的对话都卡住", ok: false }
];
function ChainSlide() {
  const step = useStep("chain");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="chain" eyebrow="讲解 · 顺着请求走" title="每个框，问两句话" compact>
      <div className="ask6"><span><Icon name="clock" />你的上限是多少？</span><span><Icon name="cross" />你挂了会怎样？</span></div>
      <div className="three chain6">{BOXES.map((b, i) => { const on = open(i); return (
        <button key={b.name} type="button" aria-pressed={on} className={`${on ? (b.ok ? "ok" : "bad") : ""}`} onClick={() => setMine((m) => [...m, i])}>
          <span className="hd"><Icon name={b.icon} /><b>{b.name}</b></span>
          {on ? <><p className="pop"><em>上限</em>{b.limit}</p><p className="pop"><em>挂了</em>{b.fail}</p><strong className="pop">{b.ok ? "过" : "不过"}</strong></> : <p className="wait">点开，问它两句</p>}
        </button>
      ); })}</div>
    </Frame>
  );
}

/* ───────────── headroom ───────────── */

function HeadroomSlide() {
  const step = useStep("headroom");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const load = mine ?? (isClassroom ? [1, 1, 1, 6, 15][Math.min(step, 4)] : 1);
  const model = load * 20, db = (load * 60 * 100) / 420;
  const say = model >= 99.99 && db < 99.99 ? (model > 100 ? "模型调用先倒，主库还站着" : "模型调用刚好满了，主库还站着") : db >= 99.99 ? "主库也倒了，可它是第二个" : "都还站着，继续往大推";
  const rows = [
    { name: "模型调用", icon: "bolt", u: model, line: `每分钟 ${60 * load} 万 / 300 万 token`, room: "5 倍", at: 1 },
    { name: "订单主库", icon: "db", u: db, line: `每分钟 ${60 * load} 次 / 420 次`, room: "7 倍", at: 2 }
  ];
  return (
    <Frame slideId="headroom" eyebrow="讲解 · 比余量" title="两个都不过，谁先倒？">
      <div className="two push6"><Slide label="今天的流量是平时的几倍" min={1} max={15} value={load} onChange={setMine} ends={["平时", "15 倍"]} /><p className="times6"><b>{load}</b> 倍</p></div>
      <div className="head6">{rows.map((r) => { const down = r.u >= 99.99; return (
        <div key={r.name} className={`row6 ${down ? "down" : r.u > 70 ? "near" : ""}`}>
          <span className="who"><Icon name={r.icon} /><b>{r.name}</b></span>
          <Cap used={full(r.u)} />
          <span className="num">{down ? "满了" : `用了 ${Math.round(r.u)}%`}<small>{r.line}</small></span>
          <em className={show(step, r.at)}>离上限还有 {r.room}</em>
        </div>
      ); })}</div>
      <p className="foot-line" aria-live="polite">{say}</p>
    </Frame>
  );
}

/* ───────────── three fixes ───────────── */

type FixItem = { tone: string; k: string; t: string };
function Fix3({ step, ats, items }: { step: number; ats: number[]; items: FixItem[] }) {
  return <div className="three fix6">{items.map((f, i) => <div key={f.k} className={`tone-${f.tone} ${show(step, ats[i])}`}><b>{f.k}</b><p>{f.t}</p></div>)}</div>;
}

function RouteSlide() {
  const step = useStep("route");
  const [share, setShare] = useState(5);
  const big = (900 * (10 - share)) / 10, used = big / 3;
  return (
    <Frame slideId="route" eyebrow="改法一 · 简单问题走轻档" title="一半的问题，不必用最强的模型" compact>
      <div className="lab6">
        <Pills label="简单问题占" value={share} onPick={setShare} options={[{ id: 3, text: "简单问题占三成" }, { id: 5, text: "简单问题占五成" }, { id: 7, text: "简单问题占七成" }]} />
        <div className={`bigtier6 ${used > 100 ? "over" : "ok"}`}>
          <p><b>大档每分钟的输入</b><span>{big} 万 / 300 万 token</span></p>
          <Cap used={full(used)} />
          <p className="say" aria-live="polite">{used > 100 ? `用了 ${Math.round(used)}%，还是超了` : `用了 ${Math.round(used)}%，在配额以内`}</p>
        </div>
      </div>
      <Fix3 step={step} ats={[1, 2, 3]} items={[{ tone: "mint", k: "解决什么", t: "大档只剩一部分量，轻档有自己的配额" }, { tone: "sunshine", k: "代价", t: "要多一步分类，分错了难题会答不好" }, { tone: "coral", k: "对哪个条件没用", t: "信任。编出来的订单号，轻档一样去查" }]} />
    </Frame>
  );
}

const CSTATE = [
  { name: "不缓存", counted: 3000, used: 300, line: "3000 token 全算数：900 万 / 300 万", note: "每个请求都从头算" },
  { name: "缓存稳定前缀", counted: 500, used: 50, line: "2500 读缓存不算数，只剩 500：150 万 / 300 万", note: "读缓存的 token 不占输入限速" },
  { name: "前缀里夹了时间", counted: 3000, used: 300, line: "前缀每次都变，缓存对不上，3000 全算，还要多付写缓存的钱", note: "变化的内容要放在后面" }
];
function CacheSlide() {
  const step = useStep("cache");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? [0, 1, 1, 2, 1][Math.min(step, 4)] : 1);
  const c = CSTATE[s];
  return (
    <Frame slideId="cache" eyebrow="改法二 · 缓存稳定的前缀" title="每次都一样的开头，别每次都算" compact>
      <div className="lab6">
        <Pills label="缓存方式" value={s} onPick={setMine} options={CSTATE.map((x, i) => ({ id: i, text: x.name }))} />
        <div className={`req6 s${s}`}>
          <span className="pre"><b>稳定前缀 2500</b><small>{s === 1 ? "读缓存" : s === 2 ? "每次都变" : "系统提示加知识"}</small></span>
          <span className="ask"><b>顾客的问题 500</b></span>
        </div>
        <div className={`bigtier6 ${c.used > 100 ? "over" : "ok"}`}>
          <p><b>输入配额，15 倍时</b><span>{c.used}%</span></p>
          <Cap used={full(c.used)} />
          <p className="say" aria-live="polite">{c.line}</p>
        </div>
      </div>
      <Fix3 step={step} ats={[2, 4, 4]} items={[{ tone: "mint", k: "解决什么", t: "输入限速和账单，读缓存都算得少" }, { tone: "sunshine", k: "代价", t: "只管不变的部分；默认保留五分钟，用到会刷新" }, { tone: "coral", k: "对哪个条件没用", t: "信任，也不减少请求个数" }]} />
    </Frame>
  );
}

const ERRS = [
  { name: "429，有 retry-after", head: "你的账号撞上了限速", todo: "等够 retry-after 写的秒数，再重试" },
  { name: "529，服务过载", head: "整个服务暂时过载，和你的配额无关", todo: "加配额没用：退避重试，或者走降级" },
  { name: "429，没有 retry-after", head: "月度预算用完了", todo: "重试到月底也没用：直接降级" }
];
function QueueSlide() {
  const step = useStep("queue");
  const { isClassroom } = useLesson();
  const [e, setE] = useFocus(step, isClassroom ? [0, 0, 0, 2, 2][Math.min(step, 4)] : 0);
  return (
    <Frame slideId="queue" eyebrow="改法三 · 排队和降级" title="排不上的，别让顾客干等" compact>
      <div className="flow6">
        <span><Icon name="user" />请求涌进来</span><i>›</i><span><Icon name="clock" />排队，按配额放行</span><i>›</i><span><Icon name="bolt" />模型</span>
        <span className={`alt ${show(step, 1)}`}><Icon name="doc" />排不上：模板回复，或转人工</span>
      </div>
      <div className={`errs6 ${show(step, 2)}`}>
        <Pills label="错误" value={e} onPick={setE} options={ERRS.map((x, i) => ({ id: i, text: x.name }))} />
        <div className="res6 pop" key={e} aria-live="polite"><b>{ERRS[e].head}</b><p>{ERRS[e].todo}</p></div>
      </div>
      <Fix3 step={step} ats={[4, 4, 4]} items={[{ tone: "mint", k: "解决什么", t: "把突发的量摊平，保住 SLA" }, { tone: "sunshine", k: "代价", t: "顾客要等，或者只拿到模板回复" }, { tone: "coral", k: "对哪个条件没用", t: "信任。陌生人排了队，还是陌生人" }]} />
    </Frame>
  );
}

/* ───────────── class question 1 ───────────── */

const SEAT: MapNode[] = [
  { id: "gate", icon: "gate", name: "网关", sub: "自动扩容", x: 17, y: 26, px: 26, py: 10 }, { id: "app", icon: "server", name: "应用服务", sub: "自动扩容", x: 50, y: 26, px: 26, py: 38 },
  { id: "search", icon: "search", name: "座位搜索", sub: "自动扩容", x: 83, y: 26, px: 74, py: 24 }, { id: "seat", icon: "db", name: "座位库", sub: "一台，没副本", x: 50, y: 78, px: 74, py: 52 },
  { id: "reader", icon: "eye", name: "读网页", sub: "连着内部工具", x: 83, y: 78, px: 26, py: 70 }
];
const SEAT_WIRES: [string, string][] = [["gate", "app"], ["app", "search"], ["app", "seat"], ["app", "reader"]];
const SEAT_CONDS = [{ id: 0, text: "开票日流量 10 倍", say: "想一想：谁没有扩容方案，却被每次下单打到？" }, { id: 1, text: "会读用户给的任意网址", say: "陌生网页里的话，会被读网页这一层先碰到" }];
function SeatSlide() {
  const [c, setC] = useState(0);
  return (
    <CheckPage title="开票日，谁先倒？" practiceId="seat-db"
      question={inLang("每次下单都要写同一台座位库，开票日流量是平时的十倍。最先倒的是谁？", "Every order writes to one seat database. Launch day brings ten times the traffic. What fails first?")}
      options={[
        { label: inLang("网关", "The gateway"), outcome: "wrong:gate" },
        { label: inLang("座位库，它没有副本", "The seat database, which has no replica"), outcome: "correct" },
        { label: inLang("应用服务", "The app service"), outcome: "wrong:app" },
        { label: inLang("座位搜索", "The seat search"), outcome: "wrong:search" }
      ]}
      rightNote="对，没有扩容方案，又被每次下单打到" retryNote="谁没写扩容，却每次都被打到？">
      <Pills label="条件" value={c} onPick={setC} options={SEAT_CONDS.map((x) => ({ id: x.id, text: x.text }))} />
      <MapBoard nodes={SEAT} links={SEAT_WIRES} height={370} phoneHeight={420} look={(id) => (c === 1 && id === "reader" ? "down" : "")} linkLook={(_, b) => (c === 1 && b === "reader" ? "hot" : "")} />
      <p className="say6 dark" aria-live="polite">{SEAT_CONDS[c].say}</p>
    </CheckPage>
  );
}

/* ───────────── quota lab ───────────── */

const FIXES = [
  { id: "route", text: "简单问题走轻档", cost: "分错了会答不好" }, { id: "cache", text: "缓存稳定的前缀", cost: "只对不变的部分有用" },
  { id: "quota", text: "申请三倍配额", cost: "放进来的都按大档计费" }
];
/** 15x traffic. Quota and demand in millions of input tokens a minute; money in tens of thousands. */
function lab(on: string[]) {
  const route = on.includes("route"), cache = on.includes("cache"), quota = on.includes("quota");
  const share = route ? 0.5 : 1, demand = 900 * share * (cache ? 1 / 6 : 1), q = quota ? 900 : 300;
  const rejected = share * (1 - Math.min(1, q / demand));
  const month = (route ? 0.6 : 1) * (cache ? 0.55 : 1) * (5.8 + 3 * (1 - rejected));
  return [(demand / q) * 100, (month / 7) * 100, rejected * 100];
}
const GAUGE = ["输入配额", "大促月预算", "被拒的请求"];
function QuotaSlide() {
  const step = useStep("quota");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const on = mine ?? (isClassroom ? [[], ["quota"], [], ["quota"], ["route", "cache"]][Math.min(step, 4)] : []);
  const [u, b, r] = lab(on), levels = [u, b, r * 10], over = [u > 100.5, b > 100.5, r > 10];
  const bad = over.filter(Boolean).length;
  return (
    <Frame slideId="quota" eyebrow="老师演示 · 大促当天 15 倍流量" title="速率过了，预算呢？" compact>
      <div className="fixlab6">
        <div className="gauges6">{levels.map((l, i) => <div key={GAUGE[i]} className={over[i] ? "over" : ""}><span><i style={{ height: `${Math.min(l / 1.75, 100)}%` }} /><s /></span><b>{GAUGE[i]}</b><small>{Math.round([u, b, r][i])}%{over[i] ? " 超了" : ""}</small></div>)}</div>
        <div className="fixes6">{FIXES.map((f) => <button key={f.id} type="button" aria-pressed={on.includes(f.id)} className={on.includes(f.id) ? "on" : ""} onClick={() => setMine(on.includes(f.id) ? on.filter((x) => x !== f.id) : [...on, f.id])}><i className="switch" /><b>{f.text}</b><small>代价：{f.cost}</small></button>)}</div>
      </div>
      <p className={`rule6 ${bad ? "no" : "yes"}`} aria-live="polite">{!on.length ? "什么都不改：三分之二的顾客被挡在门外" : bad ? `还有 ${bad} 根在线上面` : "三条线都守住了"}</p>
    </Frame>
  );
}

/* ───────────── traps ───────────── */

const ILL = [{ id: 0, text: "量太大" }, { id: 1, text: "信任" }, { id: 2, text: "太花钱" }];
const CURE = [{ name: "加机器", icon: "server", heals: [0] }, { name: "订单工具核对订单归属", icon: "shield", heals: [1] }, { name: "缓存稳定的前缀", icon: "box", heals: [0, 2] }, { name: "简单问题走轻档", icon: "bolt", heals: [0, 2] }];
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [ill, setIll] = useFocus(step, isClassroom ? [0, 1, 2][Math.min(step, 2)] : 0);
  return (
    <Frame slideId="traps" eyebrow="讲解 · 常见的坑" title="每条改法，治的是哪个病？">
      <Pills label="哪个病" value={ill} onPick={setIll} options={ILL} />
      <div className="four cure6">{CURE.map((c) => { const ok = c.heals.includes(ill); return <div key={c.name} className={ok ? "ok" : "no"}><Icon name={c.icon} /><b>{c.name}</b><span><Icon name={ok ? "check" : "cross"} />{ok ? "管用" : "不管用"}</span></div>; })}</div>
      <p className={`foot-line ${show(step, 2)}`}>每条改法都问一句：它治量、信任，还是花钱</p>
    </Frame>
  );
}

/* ───────────── limits ───────────── */

const PLANS = [
  { name: "甲", text: "全用最强档，多查几轮再答", ok: 97, sec: 9, cost: 11, tone: "coral" }, { name: "乙", text: "全用大档，申请三倍配额", ok: 94, sec: 4, cost: 8.8, tone: "sunshine" },
  { name: "丙", text: "轻档分流，缓存前缀，高峰排队", ok: 92, sec: 3, cost: 2.9, tone: "mint" }, { name: "丁", text: "全部走轻档", ok: 83, sec: 1, cost: 1.8, tone: "sky" }
];
function LimitsSlide() {
  const step = useStep("limits");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ time?: boolean; budget?: boolean; value?: boolean }>({});
  const time = mine.time ?? (isClassroom && step >= 3), budget = mine.budget ?? (isClassroom && step >= 3), value = mine.value ?? (isClassroom && step >= 4);
  const cut = (p: (typeof PLANS)[number]) => (time && p.sec > 5) || (budget && p.cost > 7);
  const left = PLANS.filter((p) => !cut(p)), best = left.reduce((a, p) => (p.ok > a.ok ? p : a), left[0]);
  const both = time && budget;
  return (
    <Frame slideId="limits" eyebrow="讲解 · 挑方案" title="先筛上限，再比价值">
      <div className="limit6">
        <button type="button" aria-pressed={time} className={time ? "on" : ""} onClick={() => setMine((m) => ({ ...m, time: !time, value: false }))}><i className="switch" />九成请求 5 秒内</button>
        <button type="button" aria-pressed={budget} className={budget ? "on" : ""} onClick={() => setMine((m) => ({ ...m, budget: !budget, value: false }))}><i className="switch" />大促月不超过 7 万</button>
      </div>
      <div className="four plans6">{PLANS.map((p, i) => { const out = cut(p); return (
        <div key={p.name} className={`plan6 tone-${p.tone} ${show(step, i < 2 ? 1 : 2)} ${out ? "cut" : ""} ${value && both && p === best ? "win" : ""}`}>
          <b>{p.name}</b><p>{p.text}</p>
          <span>答对 {p.ok}%</span><span className={time && p.sec > 5 ? "bad" : ""}>{p.sec} 秒</span><span className={budget && p.cost > 7 ? "bad" : ""}>花 {p.cost} 万</span>
          {out && <em className="pop">划掉</em>}
        </div>
      ); })}</div>
      <div className="bar"><p>{!both ? "两条上限都打开，超的方案会被划掉" : !value ? "甲太慢，乙太贵。剩下丙和丁，该比价值了" : "丙答对更多，业务价值最大，选它"}</p><button type="button" className="run-btn" disabled={!both} onClick={() => setMine((m) => ({ ...m, value: !value }))}>{value ? "再看一遍" : "比业务价值"}</button></div>
    </Frame>
  );
}

/* ───────────── feasible vs valuable ───────────── */

const CELLS = [
  { id: "a", tone: "mint", feas: true, val: true, plan: "丙", line: "答对 92%，3 秒，花 2 万 9", say: "选它", at: 3 },
  { id: "b", tone: "sunshine", feas: true, val: false, plan: "丁", line: "答对 83%，1 秒，花 1 万 8", say: "能上线，只是答得太差", at: 2 },
  { id: "c", tone: "coral", feas: false, val: true, plan: "甲", line: "答对 97%，却要 9 秒", say: "纸面最好，上线就违约", at: 2 },
  { id: "d", tone: "sky", feas: false, val: false, plan: "只答营业时间的方案", line: "答不了几种问题，还要 9 秒", say: "直接放弃", at: 2 }
];
function ValueSlide() {
  const step = useStep("value");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[]>([]);
  const open = (c: (typeof CELLS)[number]) => mine.includes(c.id) || (isClassroom && step >= c.at);
  return (
    <Frame slideId="value" eyebrow="讲解 · 两个问题" title="可行，和值得，是两回事" compact>
      <div className={`order6 ${show(step, 1)}`}><span>先问：可行吗？</span><i>›</i><span>再问：值得吗？</span></div>
      <div className="two cells6">{CELLS.map((c) => { const o = open(c); return (
        <button key={c.id} type="button" aria-pressed={o} className={`tone-${c.tone} ${o ? "on" : ""}`} onClick={() => setMine((m) => [...m, c.id])}>
          <span className="tags"><em className={c.feas ? "y" : "n"}>{c.feas ? "可行" : "不可行"}</em><em className={c.val ? "y" : "n"}>{c.val ? "值得" : "不值得"}</em></span>
          {o ? <><strong className="pop">{c.plan}</strong><p>{c.line}</p><small>{c.say}</small></> : <p className="wait">这一格里放的是哪个方案？</p>}
        </button>
      ); })}</div>
    </Frame>
  );
}

/* ───────────── class question 2 ───────────── */

const TRACK = [{ n: "X", ok: 98, sec: 6, cost: 4 }, { n: "Y", ok: 90, sec: 2, cost: 4.5 }, { n: "Z", ok: 95, sec: 2, cost: 6 }, { n: "W", ok: 70, sec: 1, cost: 1 }];
const PlanCheck = () => (
  <CheckPage slideId="plancheck" title="物流查件助手，上线哪个？" practiceId="pick-plan"
    question={inLang("上限是九成请求 3 秒内、大促月预算 5 万。该上线哪个方案？", "The limits are 3 seconds for 90% of requests and a 50,000 monthly budget. Which plan should go live?")}
    options={[
      { label: inLang("方案 X，答得最准", "Plan X, the most accurate"), outcome: "wrong:slow" },
      { label: inLang("方案 W，最快也最便宜", "Plan W, the fastest and cheapest"), outcome: "wrong:cheap" },
      { label: inLang("方案 Y", "Plan Y"), outcome: "correct" },
      { label: inLang("方案 Z，答得比 Y 好", "Plan Z, better than Y"), outcome: "wrong:budget" }
    ]}
    rightNote="先筛上限，再比价值" retryNote="先看哪些方案超了上限，再比剩下的">
    <p className="tags6"><b>九成请求 3 秒内</b><b>大促月预算 5 万</b></p>
    <div className="track6">{TRACK.map((p) => <div key={p.n}><b>{p.n}</b><span>答对 {p.ok}%</span><span>{p.sec} 秒</span><span>花 {p.cost} 万</span></div>)}</div>
  </CheckPage>
);

/* ───────────── verdict ───────────── */

const NOTE = [
  { k: "条件", t: "按大促条件审：流量是平时的 15 倍，九成请求 5 秒内回复，大促月模型费用不超过 7 万。", why: "没有条件，谈不上最先" },
  { k: "最先失效", t: "模型调用。每个请求必经，配额固定，没排队没降级，离上限只有 5 倍。订单主库有 7 倍余量，排第二。", why: "理由要用余量说话" },
  { k: "改法", t: "简单问题走轻档，稳定前缀做缓存，高峰排队并用模板回复降级。", why: "三条各管一块，合起来才够" },
  { k: "代价", t: "分类会分错，缓存只管不变的部分，排队要等，降级体验打折。三条对信任条件都没用。", why: "少了这一句，只是在列愿望" },
  { k: "剩下的风险", t: "主库 15 倍时也会过线，状态查询读副本或加短缓存。不建议只申请更大配额：大促月会花 8 万 8，超出预算。", why: "没解决的，和不建议的，都写明" }
];
function VerdictSlide() {
  const step = useStep("verdict");
  const [now, pick] = useFocus(step, Math.min(step, 4));
  return (
    <Frame slideId="verdict" eyebrow="讲解 · 评审意见怎么写" title="一份评审意见，五句话" compact>
      <div className="doc6">{NOTE.map((n, i) => (
        <button key={n.k} type="button" aria-pressed={i === now} className={`${i === now ? "on" : ""} ${show(step, i)}`} onClick={() => pick(i)}>
          <em>{i + 1} {n.k}</em><span>{n.t}</span>{i === now && <small className="pop">{n.why}</small>}
        </button>
      ))}</div>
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

/* ───────────── exam ───────────── */

const STEM = [
  { t: "A travel-booking assistant must answer 90% of requests " }, { t: "within 4 seconds, and the monthly model budget is fixed", k: "上限", tone: "sunshine", at: 1 }, { t: ". " },
  { t: "Traffic will be ten times normal on launch day", k: "条件", tone: "sky", at: 1 }, { t: ". " }, { t: "Which change is LEAST appropriate?", k: "问什么", tone: "coral", at: 0 }
];
const CUES = [
  { at: 0, q: "第一步，看问什么", a: "LEAST：找最不合适的" }, { at: 1, q: "第二步，找条件", a: "十倍流量：负载，比余量" }, { at: 1, q: "第三步，找上限", a: "4 秒和固定预算：划超标的" },
  { at: 2, q: "看到“申请更大配额”", a: "先算有没有超预算" }
];
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[]>([]);
  const on = (k?: string, at = 0) => !!k && (mine.includes(k) || (isClassroom && step >= at));
  return (
    <Frame slideId="exam" eyebrow="讲解 · 考场上怎么读" title="先读问什么，再找条件" compact>
      <p className="read6" data-clip>{STEM.map((x, i) => x.k ? <button key={i} type="button" aria-pressed={on(x.k, x.at)} className={`tone-${x.tone} ${on(x.k, x.at) ? "on" : ""}`} onClick={() => setMine((m) => [...m, x.k!])}>{x.t}{on(x.k, x.at) && <em>{x.k}</em>}</button> : <span key={i}>{x.t}</span>)}</p>
      <div className="cues6">{CUES.map((c) => <div key={c.q} className={show(step, c.at)}><span>{c.q}</span><b>{c.a}</b></div>)}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="看图，先看条件" today="找一张你们公司的架构图，先圈条件，再问：十倍流量，谁先倒？"
    cards={[{ tone: "coral", name: "圈条件", text: "说的是量，还是信任", icon: "eye" }, { tone: "mint", name: "比余量", text: "每个框问上限，离上限最近的最先倒", icon: "server" }, { tone: "sky", name: "先筛再比", text: "超上限的划掉，再比业务价值", icon: "money" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/cost_optimization/cost_optimization.ipynb", title: "Cost Optimization on the Claude API", note: "官方笔记 · 看 “Before you start optimizing”" }, { href: "https://www.youtube.com/watch?v=y5TmF_6o6xk", title: "Building on Claude at GitHub scale", note: "视频 · 26 分钟，边听边猜谁先倒" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ConditionsSlide key="conditions" />, <ChainSlide key="chain" />, <HeadroomSlide key="headroom" />, <RouteSlide key="route" />, <CacheSlide key="cache" />, <QueueSlide key="queue" />,
  <SeatSlide key="check" />, <QuotaSlide key="quota" />, <TrapsSlide key="traps" />, <LimitsSlide key="limits" />, <ValueSlide key="value" />, <PlanCheck key="plancheck" />, <VerdictSlide key="verdict" />,
  <PracticeSlide key="practice" />, <ExamSlide key="exam" />, <QuizPage key="quiz" title="圈条件，比余量，再选" />, <WrapSlide key="wrap" />
];
