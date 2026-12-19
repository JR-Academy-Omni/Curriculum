import { type CSSProperties, useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 15 · 可靠性. One slide per narration section, same ids and order.

const WelcomeSlide = () => (
  <Cover title={<>一笔退款，<br />退了两次</>} lead="下课的时候，你看一段出错的记录，就知道该加哪种控制。" chips={["四种控制", "跑一遍早上九点"]}
    orbit={[{ text: "超时" }, { text: "排队" }, { text: "429" }, { text: "重试" }, { text: "幂等键" }, { text: "备用路" }]}>
    <div className="slips15"><div><small>订单 A-1029</small><b>退款 300 元</b><em>成功</em></div><div><small>订单 A-1029</small><b>退款 300 元</b><em>又成功</em></div></div></Cover>
);

/* ───────────── four ───────────── */

const ART = [
  <svg key="0" viewBox="0 0 200 110" aria-hidden>{[24, 60, 96, 132].map((x) => <circle key={x} cx={x} cy="62" r="14" />)}<path d="M166 18v76M184 18v76" /></svg>,
  <svg key="1" viewBox="0 0 200 110" aria-hidden><path d="M8 84H192" /><path d="M20 84V50M44 84V50M88 84V50M172 84V50" className="thick" /></svg>,
  <svg key="2" viewBox="0 0 200 110" aria-hidden><rect x="58" y="18" width="84" height="76" rx="16" /><path d="M78 56l16 18 30-34" className="thick" /></svg>,
  <svg key="3" viewBox="0 0 200 110" aria-hidden><path d="M8 80H74M128 80H192M84 62l34 36M118 62L84 98" /><path d="M56 80C56 10 146 10 146 76" className="dash" /></svg>
];
const PILLS4 = [{ tone: "sky", ill: "太挤了", name: "限流排队", how: "按对面说的时间等，一个一个进" }, { tone: "sunshine", ill: "抖了一下", name: "重试退避", how: "一次比一次等得久，有个上限" }, { tone: "bubblegum", ill: "做了两遍", name: "幂等", how: "同一个键，只办一次" }, { tone: "mint", ill: "躺下了", name: "降级", how: "换条路，先简单回，或者转给人" }];
function FourSlide() {
  const step = useStep("four");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  return (
    <Frame slideId="four" eyebrow="讲解 · 四种控制" title="四种病，四种药">
      <div className="four meds15">{PILLS4.map((p, i) => { const on = mine.includes(i) || (isClassroom && step >= i); return <button key={p.name} type="button" aria-pressed={on} className={`tone-${p.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><small>症状</small><b>{p.ill}</b>{ART[i]}{on ? <span className="pop"><em>{p.name}</em>{p.how}</span> : <span className="hint15">该吃什么药？点开</span>}</button>; })}</div>
    </Frame>
  );
}

/* ───────────── retry ───────────── */

const SPREAD = [0, 7, 11, 16, 24, 29, 38, 45, 52, 61, 70, 82];
function RetrySlide() {
  const step = useStep("retry");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [times, setTimes] = useState("3");
  const spread = (mine ?? (isClassroom && step < 2 ? "now" : "back")) === "back";
  return (
    <Frame slideId="retry" eyebrow="讲解 · 重试" title="十点整，大家一起撞墙" tone="night">
      <div className="knob15"><Pills label="怎么重试" value={spread ? "back" : "now"} onPick={setMine} options={[{ id: "now", text: "失败马上重试" }, { id: "back", text: "越等越久，再加点随机" }]} /></div>
      <div className={`lane15 ${spread ? "calm" : ""}`}><div className="dots15" aria-hidden>{SPREAD.map((x, i) => <i key={i} style={{ "--x": `${spread ? x : 0}%`, "--y": spread ? "0px" : `${(i % 6) * 38 - 100}px`, "--dx": spread ? "0px" : `${Math.floor(i / 6) * 44}px` } as CSSProperties} />)}</div><p><span>10:00:01</span><span>10:00:08</span><span>10:00:20</span></p></div>
      <div className="two amp15"><div><p>每次失败，再试几次？</p><Pills label="再试几次" value={times} onPick={setTimes} options={["0", "1", "3"].map((t) => ({ id: t, text: `${t} 次` }))} /></div><div className="mult15"><b>1 个请求，最多变 {+times + 1} 个</b><span aria-hidden>{Array.from({ length: +times + 1 }, (_, i) => <i key={i} className={i ? "extra" : ""} />)}</span></div></div>
      <p className="foot-line" aria-live="polite">{spread ? "错开了，对面喘得过气" : "挤在同一秒，对面更慢了"}</p>
    </Frame>
  );
}

/* ───────────── key ───────────── */

type Mode = "none" | "new" | "same";
const MODE: Record<Mode, string> = { none: "没有键", new: "每次换新键", same: "同一个键" };
function KeySlide() {
  const step = useStep("key");
  const { isClassroom } = useLesson();
  const [m, setM] = useState<Mode | null>(null);
  const [n, setN] = useState<number | null>(null);
  const mode: Mode = m ?? (isClassroom ? (step < 2 ? "none" : step === 3 ? "new" : "same") : "none");
  const tries = n ?? (isClassroom ? (step === 0 ? 1 : 2) : 0);
  const paid = mode === "same" ? Math.min(tries, 1) : tries;
  const keyOf = (i: number) => (mode === "none" ? "没带键" : mode === "same" ? "键 RF-88" : `键 RF-${88 + i}`);
  return (
    <Frame slideId="key" eyebrow="讲解 · 幂等" title="回信迟到了，你会再发一次吗？">
      <Pills label="带不带键" value={mode} onPick={(v) => { setM(v); setN(0); }} options={(Object.keys(MODE) as Mode[]).map((id) => ({ id, text: MODE[id] }))} />
      <div className="post15"><div className="mine15"><b><Icon name="code" />你的应用</b>{tries === 0 ? <p>还没发</p> : Array.from({ length: tries }, (_, i) => <p key={i} className="pop">第 {i + 1} 次：退 300<em>{keyOf(i)}</em></p>)}</div>
        <div className="way15" aria-hidden><span>→</span><small>{tries === 1 ? "回信迟到，超时了" : tries > 1 ? "这次回信到了" : ""}</small></div>
        <div className="bank15"><b><Icon name="money" />支付服务的账本</b>{tries === 0 ? <p>空的</p> : Array.from({ length: tries }, (_, i) => { const dup = mode === "same" && i > 0; return <p key={i} className={`pop ${dup ? "dup" : "paid"}`}>{dup ? "这个键办过了，给你上次的结果" : "新的一笔，退 300"}</p>; })}</div></div>
      <div className="bar"><p aria-live="polite" className={paid > 1 ? "red15" : ""}>{tries === 0 ? "客户该收到 300 元" : `客户收到 ${paid * 300} 元${paid > 1 ? "，多退了" : "，正好"}`}</p><button type="button" className="run-btn" onClick={() => setN(tries >= 3 ? 0 : tries + 1)}>{tries === 0 ? "发起退款" : tries >= 3 ? "从头来" : "没等到回信，再发一次"}</button></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="“请求已收到，结果未知”" practiceId="unknown"
    question={inLang("发短信的服务这样回你，不支持幂等键，怎么办？", "The SMS service replies: accepted, result unknown. It has no idempotency keys. What next?")}
    options={[
      { label: inLang("再发一次，保险一点", "Send it again to be safe"), outcome: "wrong:retry" },
      { label: inLang("当它发成了，往下走", "Assume it was sent and move on"), outcome: "wrong:done" },
      { label: inLang("先查这条的状态，再决定", "Look up its status, then decide"), outcome: "correct" }
    ]}
    rightNote="对，未知不等于失败" retryNote="未知，是成了，还是没成？">
    <div className="sms15"><Icon name="mail" /><p>验证码 ······</p><span>发出去了？</span><span>没发出去？</span></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const TRACE = ["用户：请帮我退款，订单 300 元", "Claude 请求调用退款工具", "应用调支付服务，退款 300", "等了 10 秒，超时", "应用自动重试，再调一次", "2 秒，返回成功", "Claude 告诉用户：已退款"];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? step : 4);
  const upto = s === 0 ? 2 : s === 1 ? 4 : 7;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一段退款记录" compact>
      <div className="read15"><ol>{TRACE.map((t, i) => <li key={t} className={`${i < upto ? "" : "later"} ${s >= 3 && (i === 3 || i === 4) ? "crack" : ""}`}><span>{i + 1}</span><b>{t}</b>{s >= 4 && i === 2 && <em className="pop">先生成键 RF-88</em>}{s >= 4 && i === 4 && <em className="pop">带着同一个键</em>}</li>)}</ol>
        <div className="side15"><div className={`sum15 ${s >= 4 ? "ok" : s >= 3 ? "bad" : ""}`}><small>{s >= 4 ? "修好以后再对账" : "第二天，财务对账"}</small><b>{s >= 4 ? "300 元" : s >= 3 ? "600 元" : "？"}</b></div>
          {s >= 5 && <p className="quote pop">对面不支持键？自己先记一笔，重试前查状态</p>}
          <button type="button" className="run-btn" onClick={() => setMine(s >= 5 ? 0 : s + 1)}>{s >= 5 ? "从头读" : ["往下读", "再往下", "去对账", "怎么修", "对面不支持呢"][s]}</button></div></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const KNOBS = [
  { id: "key", name: "每封信的键", opts: ["没有", "每次新的", "同一个"], good: 2 }, { id: "wait", name: "失败以后", opts: ["马上再试", "越等越久，加随机"], good: 1 }, { id: "queue", name: "九点高峰", opts: ["一起发", "排队发"], good: 1 },
  { id: "which", name: "哪些错误重试", opts: ["全部", "只有一时的"], good: 1 }, { id: "down", name: "邮件服务躺下了", opts: ["一直试", "先存着，晚点再发"], good: 1 }
];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("nine-oclock");
  const [set, setSet] = useState([0, 0, 0, 0, 0]);
  const [ran, setRan] = useState(false);
  const done = outcome === "correct" || revealed;
  const v = done ? KNOBS.map((k) => k.good) : set;
  const [key, wait, queue, which, down] = v;
  const out = [
    { t: "客户收到的信", bad: key !== 2, say: key === 2 ? "每人一封" : "有人收到三封" }, { t: "九点的限流错误", bad: !(wait && queue), say: wait && queue ? "很少，等等就好" : queue || wait ? "少了一些，还在挤" : "一大片" },
    { t: "地址写错的信", bad: !which, say: which ? "记下来，请人改" : "试了又试，白忙" }, { t: "服务躺下的四十分钟", bad: !down, say: down ? "存好了，恢复再发" : "还在一遍遍敲门" }
  ];
  const run = () => { setRan(true); const i = out.findIndex((o) => o.bad); submit(i < 0 ? "correct" : `wrong:${["dup", "storm", "bad", "down"][i]}`); };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="发续费提醒的 agent" compact>
      <div className="panel15"><div className="knobs15">{KNOBS.map((k, i) => <div key={k.id}><b>{k.name}</b><Pills label={k.name} value={v[i]} disabled={done} onPick={(o) => { setRan(false); setSet((s) => s.map((x, j) => (j === i ? o : x))); }} options={k.opts.map((t, o) => ({ id: o, text: t }))} /></div>)}</div>
        <div className="screen15"><p><Icon name="clock" />明天早上 9:00</p>{ran || done ? <ul aria-live="polite">{out.map((o) => <li key={o.t} className={o.bad ? "bad" : "ok"}><small>{o.t}</small><b>{o.say}</b></li>)}</ul> : <div className="idle15">拨好开关，跑一遍看看</div>}{done ? <p className="done-line pop">安安静静的早上</p> : <button type="button" className="run-btn" onClick={run}>跑一遍</button>}</div></div>
    </Frame>
  );
}

/* ───────────── errors ───────────── */

const ERRS = [{ t: "超时", c: "timeout", ok: true, s: "一时的，再试试" }, { t: "参数写错了", c: "400", ok: false, s: "先改请求" }, { t: "太快了，请等 20 秒", c: "429", ok: true, s: "等够 20 秒再试" }, { t: "没有权限", c: "403", ok: false, s: "找人开权限" }, { t: "对面太忙", c: "529", ok: true, s: "等久一点再试" }, { t: "这个月额度花完了", c: "429", ok: false, s: "等也白等" }];
function ErrorsSlide() {
  const step = useStep("errors");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && (step >= 2 || (step >= 0 && i === 1)));
  return (
    <Frame slideId="errors" eyebrow="讲解 · 不是都能重试" title="再试一次，有用吗？" tone="night">
      <div className="errs15">{ERRS.map((e, i) => { const on = open(i); return <button key={e.t} type="button" aria-pressed={on} className={on ? (e.ok ? "yes" : "no") : ""} onClick={() => setMine((m) => [...m, i])}><code>{e.c}</code><b>{e.t}</b><span>{on ? <><em>{e.ok ? "有用" : "没用"}</em>{e.s}</> : "猜一猜，再点开"}</span></button>; })}</div>
      <p className={`foot-line ${show(step, 3)}`}>看见“执行了两次”，先找幂等</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先认病，再吃药" today="找一段带重试的代码，问一句：它做的事，能做两遍吗？"
    cards={[{ tone: "sky", name: "挤了、抖了", text: "排队，等一等再试", icon: "clock" }, { tone: "bubblegum", name: "怕做两遍", text: "同一个键，重试也用它", icon: "key" }, { tone: "mint", name: "躺下了", text: "别敲门了，换条路", icon: "flag" }]}
    links={[{ href: "https://platform.claude.com/docs/en/api/errors", title: "Claude API errors", note: "官方文档 · 看 “HTTP errors”" }, { href: "https://platform.claude.com/docs/en/api/rate-limits", title: "Rate limits", note: "官方文档 · 看 “Response headers”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <FourSlide key="four" />, <RetrySlide key="retry" />, <KeySlide key="key" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <ErrorsSlide key="errors" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
