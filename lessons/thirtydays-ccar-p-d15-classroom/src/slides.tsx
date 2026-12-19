import { type CSSProperties, useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, WrapPage, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 15 · 可靠性. One slide per narration section, same ids and order.

const WelcomeSlide = () => (
  <Cover title={<>一笔退款，<br />退了两次</>} lead="下课的时候，你看一段出错的记录，就知道该加哪种控制。" chips={["四种控制", "把一晚重放一遍"]}
    orbit={[{ text: "超时" }, { text: "排队" }, { text: "429" }, { text: "重试" }, { text: "幂等键" }, { text: "备用路" }]}>
    <div className="slips15" data-clip><div><small>订单 A-1029</small><b>退款 300 元</b><em>成功</em></div><div><small>订单 A-1029</small><b>退款 300 元</b><em>又成功</em></div></div></Cover>
);

/* ───────────── night ───────────── */

const MOMENTS = [
  { t: "两点整", pay: "变慢了，十几秒才回", payBad: false, load: 25, n: "每分钟 100 个", nBad: false, dup: "还没出事", dupBad: false },
  { t: "两点十分", pay: "更慢了", payBad: true, load: 100, n: "最多 400 个", nBad: true, dup: "悄悄在重复", dupBad: true },
  { t: "两点二十", pay: "快撑不住了", payBad: true, load: 100, n: "还在 400 上下", nBad: true, dup: "悄悄在重复", dupBad: true },
  { t: "第二天对账", pay: "两点四十就恢复了", payBad: false, load: 25, n: "回到每分钟 100 个", nBad: false, dup: "30 笔退了两次，多退 9000 元", dupBad: true }
];
function NightSlide() {
  const step = useStep("night");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const now = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  const m = MOMENTS[now];
  return (
    <Frame slideId="night" eyebrow="讲解 · 一晚上" title="凌晨两点，一晚上发生了什么" compact>
      <Pills label="哪个时间" value={now} onPick={setMine} options={MOMENTS.map((x, i) => ({ id: i, text: x.t }))} />
      <div className="three night15">
        <div className={`tone-sky ${m.payBad ? "bad" : ""}`} key={`a${now}`}><small>支付服务</small><b>{m.pay}</b></div>
        <div className={`tone-sunshine ${m.nBad ? "bad" : ""}`} key={`b${now}`}><small>发给它的请求</small><b>{m.n}</b><i aria-hidden><em style={{ width: `${m.load}%` }} /></i></div>
        <div className={`tone-bubblegum ${m.dupBad ? "bad" : ""}`} key={`c${now}`}><small>退款对账</small><b>{m.dup}</b></div>
      </div>
      <div className={`chips15 ${show(step, 4)}`}><span>请求挤成一团</span><span>重试没有节制</span><span>没有防重复</span><span>对面不健康还在敲门</span></div>
    </Frame>
  );
}

/* ───────────── limit ───────────── */

function LimitSlide() {
  const step = useStep("limit");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"all" | "queue" | null>(null);
  const mode = mine ?? (isClassroom && step >= 2 ? "queue" : "all");
  return (
    <Frame slideId="limit" eyebrow="讲解 · 第一种：限流排队" title="十点整，一百个请求同时到" compact>
      <Pills label="怎么放行" value={mode} onPick={setMine} options={[{ id: "all", text: "一起发" }, { id: "queue", text: "排队，每秒放 20 个" }]} />
      <div className={`crowd15 ${mode}`} aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={mode === "all" ? (i < 20 ? "ok" : "no") : `ok w${Math.floor(i / 20)}`} />)}</div>
      <p className="say15" aria-live="polite">{mode === "all" ? "对面每秒只接 20 个：20 个进去了，80 个被拒，收到四二九" : "100 个都办成了，最慢的等了 5 秒，一个没被拒"}</p>
      <div className="three lim15">
        <div className={`tone-sky ${show(step, 3)}`}><b>用量猛涨，也会被拒</b>批量任务从低速开始，匀着往上加</div>
        <div className={`tone-coral ${show(step, 4)}`}><b>治不了对面生病</b>排得再整齐，对面撑不住，请求照样超时</div>
        <div className={`tone-sunshine ${show(step, 5)}`}><b>加错的代价</b>队列没上限，退款排几个小时；并发卡太紧，把自己锁死</div>
      </div>
    </Frame>
  );
}

/* ───────────── shape ───────────── */

const W = 32;
const rnd = (c: number, k: number) => { let x = (c * 374761393 + k * 668265263 + 3 * 2246822519 + 12345) | 0; x = Math.imul(x ^ (x >>> 13), 1274126177); x ^= x >>> 16; x = Math.imul(x, 2654435761); x ^= x >>> 15; return (x >>> 0) / 4294967296; };
function attempts(c: number, back: boolean, jitter: boolean, cap: boolean) {
  const waits = back ? [1, 2, 4, 8, 16] : Array.from({ length: 15 }, () => 2);
  const out: number[] = [];
  let t = 0;
  for (let k = 0; k < (cap ? 4 : waits.length); k++) { t += waits[k] * (jitter ? 0.1 + 0.9 * rnd(c, k) : 1); if (t > W - 0.5) break; out.push(t); }
  return out;
}
function ShapeSlide() {
  const step = useStep("shape");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ back?: boolean; jitter?: boolean; cap?: boolean }>({});
  const taught = { back: isClassroom && step >= 2, jitter: isClassroom && step >= 3, cap: isClassroom && step >= 4 };
  const v = { ...taught, ...mine };
  const rows = Array.from({ length: 12 }, (_, c) => attempts(c, v.back, v.jitter, v.cap));
  const bucket = new Map<number, number>();
  rows.forEach((r) => r.forEach((t) => bucket.set(Math.floor(t * 4), (bucket.get(Math.floor(t * 4)) ?? 0) + 1)));
  const worst = Math.max(...bucket.values());
  const total = rows.reduce((n, r) => n + r.length, 0);
  const set = (k: "back" | "jitter" | "cap") => (x: number) => setMine((m) => ({ ...m, [k]: x === 1 }));
  return (
    <Frame slideId="shape" eyebrow="讲解 · 第二种：重试加退避" title="十二个请求同时失败，各自什么时候再来" compact>
      <div className="knob15 three">
        <Pills label="等多久" value={v.back ? 1 : 0} onPick={set("back")} options={[{ id: 0, text: "固定间隔" }, { id: 1, text: "越等越久" }]} />
        <Pills label="随机" value={v.jitter ? 1 : 0} onPick={set("jitter")} options={[{ id: 0, text: "不随机" }, { id: 1, text: "加随机" }]} />
        <Pills label="次数" value={v.cap ? 1 : 0} onPick={set("cap")} options={[{ id: 0, text: "不设上限" }, { id: 1, text: "最多试 4 次" }]} />
      </div>
      <div className="rows15" aria-hidden>{rows.map((r, c) => <div key={c}><b />{r.map((t, k) => <i key={k} style={{ left: `${(t / W) * 100}%` }} />)}</div>)}<p><span>失败的一刻</span><span>过了 30 秒</span></p></div>
      <p className="hit15" aria-live="polite">最挤的一刻，同时撞上来 <b>{worst}</b> 个，十二个请求一共试了 <b>{total}</b> 次</p>
      <div className="three lim15">
        <div className={`tone-coral ${show(step, 1)}`}><b>马上再试 3 次</b>1 个请求最多变 4 个，每分钟 100 个，最坏 400 个</div>
        <div className={`tone-sky ${show(step, 5)}`}><b>重试预算，熔断</b>重试别超过正常量的一小部分；连着失败，先停一阵</div>
        <div className={`tone-sunshine ${show(step, 6)}`}><b>治不了的</b>重复执行，还有躺了很久的对面</div>
      </div>
    </Frame>
  );
}

/* ───────────── rush ───────────── */

const RushSlide = () => (
  <CheckPage slideId="rush" title="每天十点整，大家一起被拒" practiceId="ten-oclock"
    question={inLang("大量请求收到四二九，又都在同一秒重试，再一起失败。最该加什么？", "Many requests get a 429 at 10:00, all retry in the same second and fail again. What should be added?")}
    options={[
      { label: inLang("重试次数从三次加到十次", "Raise retries from three to ten"), outcome: "wrong:more" },
      { label: inLang("请求排队放行，重试越等越久，再加随机", "Queue the requests, and retry with growing, randomised waits"), outcome: "correct" },
      { label: inLang("把每个请求的超时调长", "Lengthen every request's timeout"), outcome: "wrong:timeout" }
    ]}
    rightNote="排队，再错开" retryNote="问题出在哪儿？是等得不够久，还是大家挤在同一秒？">
    <div className="spike15" aria-hidden>{["10:00:00", "10:00:01", "10:00:02"].map((t, i) => <div key={t}><small>{t}</small><span>{Array.from({ length: 12 }, (_, k) => <i key={k} />)}</span><em>{i === 0 ? "一起撞墙" : i === 1 ? "又一起回头" : "再撞一次"}</em></div>)}</div>
  </CheckPage>
);

/* ───────────── layers ───────────── */

type Layers = { sdk: number; code: number; queue: number };
function LayersSlide() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Partial<Layers>>({});
  const taught: Layers = !isClassroom ? { sdk: 3, code: 4, queue: 3 } : step === 0 ? { sdk: 3, code: 1, queue: 1 } : step === 1 ? { sdk: 3, code: 4, queue: 1 } : step <= 3 ? { sdk: 3, code: 4, queue: 3 } : { sdk: 3, code: 1, queue: 1 };
  const v = { ...taught, ...mine };
  const total = v.sdk * v.code * v.queue;
  const set = (k: keyof Layers) => (n: number) => setMine((m) => ({ ...m, [k]: n }));
  return (
    <Frame slideId="layers" eyebrow="讲解 · 重试在哪一层" title="三层各试几次，乘起来是多少" compact>
      <div className="three lay15">
        <div className="tone-sky"><b>SDK 自带</b><Pills label="SDK" value={v.sdk} onPick={set("sdk")} options={[{ id: 3, text: "默认，共 3 次" }, { id: 1, text: "关掉，1 次" }]} /></div>
        <div className="tone-sunshine"><b>你的代码</b><Pills label="你的代码" value={v.code} onPick={set("code")} options={[{ id: 1, text: "不再包，1 次" }, { id: 4, text: "再试 3 次，共 4 次" }]} /></div>
        <div className="tone-mint"><b>任务队列</b><Pills label="队列" value={v.queue} onPick={set("queue")} options={[{ id: 1, text: "不重投，1 次" }, { id: 3, text: "重投 2 次，共 3 次" }]} /></div>
      </div>
      <div className="sum15 prod15" aria-live="polite"><p>{v.sdk} × {v.code} × {v.queue} = <b>{total}</b></p><small>一条消息，对面最多接到 {total} 次请求</small></div>
      <div className="swarm15" aria-hidden>{Array.from({ length: Math.min(total, 36) }, (_, i) => <i key={i} className={total > 6 ? "many" : ""} />)}</div>
      <p className={`foot-line ${show(step, 4)}`}>一件事，只在一层重试</p>
    </Frame>
  );
}

/* ───────────── unknown ───────────── */

const STATES = [
  { tone: "mint", name: "没送到", sub: "请求在路上丢了", book: "账本是空的", again: "再发一次：正好", good: true },
  { tone: "coral", name: "办成了，回信没到", sub: "回信在路上耽搁了", book: "账本上有：退 300", again: "再发一次：又退 300", good: false },
  { tone: "sunshine", name: "还在办", sub: "排在队里，或办到一半", book: "账本上：300 办到一半", again: "再发一次：两笔并排，说不准", good: false }
];
function UnknownSlide() {
  const step = useStep("unknown");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="unknown" eyebrow="讲解 · 结果未知" title="等了 10 秒，超时了，然后呢？">
      <div className="three card3">{STATES.map((s, i) => <button key={s.name} type="button" aria-pressed={on(i)} className={`card15 tone-${s.tone} ${on(i) ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><small>第 {i + 1} 种可能</small><b>{s.name}</b><span>{s.sub}</span>{on(i) ? <p className="pop"><em>{s.book}</em><strong className={s.good ? "fine" : "oops"}>{s.again}</strong></p> : <p className="hint15">对面的账本上是什么？点开</p>}</button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>从你这里看，三种一模一样：超时，等于结果未知</p>
      <div className={`two ways15 ${show(step, 5)}`}><div className="tone-sky"><Icon name="key" /><p><b>让对面来分</b>幂等键</p></div><div className="tone-mint"><Icon name="search" /><p><b>自己去查</b>这笔到底办没办</p></div></div>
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
  const mode: Mode = m ?? (isClassroom ? (step === 3 || step >= 5 ? "same" : step === 4 ? "new" : "none") : "none");
  const tries = n ?? (isClassroom ? (step === 0 ? 0 : step === 1 ? 1 : 2) : 0);
  const paid = mode === "same" ? Math.min(tries, 1) : tries;
  const keyOf = (i: number) => (mode === "none" ? "没带键" : mode === "same" ? "键 RF-88" : `键 RF-${88 + i}`);
  return (
    <Frame slideId="key" eyebrow="讲解 · 第三种：幂等" title="回信迟到了，你会再发一次吗？">
      <Pills label="带不带键" value={mode} onPick={(v) => { setM(v); setN(0); }} options={(Object.keys(MODE) as Mode[]).map((id) => ({ id, text: MODE[id] }))} />
      <div className="post15"><div className="mine15"><b><Icon name="code" />你的应用</b>{tries === 0 ? <p>还没发</p> : Array.from({ length: tries }, (_, i) => <p key={i} className="pop">第 {i + 1} 次：退 300<em>{keyOf(i)}</em></p>)}</div>
        <div className="way15" aria-hidden><span>→</span><small>{tries === 1 ? "回信迟到，超时了" : tries > 1 ? "这次回信到了" : ""}</small></div>
        <div className="bank15"><b><Icon name="money" />支付服务的账本</b>{tries === 0 ? <p>空的</p> : Array.from({ length: tries }, (_, i) => { const dup = mode === "same" && i > 0; return <p key={i} className={`pop ${dup ? "dup" : "paid"}`}>{dup ? "这个键办过了，给你上次的结果" : "新的一笔，退 300"}</p>; })}</div></div>
      <div className="bar"><p aria-live="polite" className={paid > 1 ? "red15" : ""}>{tries === 0 ? "客户该收到 300 元" : `客户收到 ${paid * 300} 元${paid > 1 ? "，多退了" : "，正好"}`}</p><button type="button" className="run-btn" onClick={() => setN(tries >= 3 ? 0 : tries + 1)}>{tries === 0 ? "发起退款" : tries >= 3 ? "从头来" : "没等到回信，再发一次"}</button></div>
    </Frame>
  );
}

/* ───────────── keyid ───────────── */

function KeyIdSlide() {
  const step = useStep("keyid");
  const { isClassroom } = useLesson();
  const [mode, setMode] = useState<"order" | "ask" | null>(null);
  const [mineStage, setMineStage] = useState<number | null>(null);
  const k = mode ?? (isClassroom && step >= 3 ? "ask" : "order");
  const stage = mineStage ?? (isClassroom ? (step <= 0 ? 0 : step === 4 ? 2 : 1) : 0);
  const judged = mineStage !== null || !isClassroom || step >= 2;
  const second = k === "order" ? { ok: false, say: "A-1029 办过了，不办，还你今天的结果" } : { ok: true, say: "新的意图 RF-91，办成了，退 300" };
  const want = stage >= 1 ? 600 : 300, got = stage >= 1 && k === "order" ? 300 : want;
  return (
    <Frame slideId="keyid" eyebrow="讲解 · 键用什么做" title="订单号当键，行不行？">
      <Pills label="键用什么" value={k} onPick={setMode} options={[{ id: "order", text: "用订单号 A-1029" }, { id: "ask", text: "用这次退款的请求编号" }]} />
      <div className="ledger15">
        <div className="ok"><small>今天</small><b>退一个耳机，300 元</b><em>键 {k === "order" ? "A-1029" : "RF-88"}</em><span>办成了</span></div>
        {stage >= 1 && <div className={`pop ${judged ? (second.ok ? "ok" : "bad") : ""}`}><small>一周后</small><b>第二个也坏了，再退 300 元</b><em>键 {k === "order" ? "A-1029" : "RF-91"}</em><span>{judged ? second.say : "对面会怎么办？"}</span></div>}
        {stage >= 2 && <div className="pop ok"><small>今天那笔又超时，重试</small><b>同一个意图，同一个键</b><em>键 {k === "order" ? "A-1029" : "RF-88"}</em><span>办过了，还你上次的结果</span></div>}
      </div>
      <div className="bar"><p aria-live="polite" className={judged && got < want ? "red15" : ""}>{stage === 0 ? "客户该收到 300 元" : judged ? `客户该收到 ${want} 元，实际收到 ${got} 元` : "再退一个耳机，看看会怎样"}</p><button type="button" className="run-btn" onClick={() => setMineStage(stage >= 2 ? 0 : stage + 1)}>{stage === 0 ? "一周后，再退一个" : stage === 1 ? "今天那笔重试一次" : "从头来"}</button></div>
    </Frame>
  );
}

/* ───────────── keylife ───────────── */

const STATIONS = [
  { name: "生成", do: "退款请求一创建就生成，在第一次调用之前，存进你的数据库", trap: "没存下来，重启后只能现生成，对面当成新的" },
  { name: "每次都带", do: "SDK、你的代码、队列重投，带的都是同一个键", trap: "有一层换了键，就等于没加" },
  { name: "对面认出", do: "同一个键再来，不再办，把第一次的结果还给你", trap: "把这个回复当成错误，会白白报警" },
  { name: "记多久", do: "要比你最长的重试窗口记得更久", trap: "对面只记 24 小时，队列 3 天后重投，会再退一笔" },
  { name: "换了金额", do: "同一个键，内容变了，常见做法是对面报错", trap: "别换个键硬发：先查第一笔，改金额用新编号" }
];
function KeyLifeSlide() {
  const step = useStep("keylife");
  const [now, pick] = useFocus(step, [0, 1, 2, 3, 4, 4][Math.min(Number.isFinite(step) ? step : 0, 5)]);
  const s = STATIONS[now];
  return (
    <Frame slideId="keylife" eyebrow="讲解 · 键的一生" title="一个键，走过五站">
      <div className="stops15" role="group" aria-label="第几站">{STATIONS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={i === now ? "on" : ""} onClick={() => pick(i)}><span>{i + 1}</span>{x.name}</button>)}</div>
      <div className="two stop15" key={now}>
        <div className="tone-mint pop"><Icon name="key" /><small>这一站要做到</small><b>{s.do}</b></div>
        <div className="tone-coral pop"><Icon name="cross" /><small>常见的坑</small><b>{s.trap}</b></div>
      </div>
      <p className="foot-line">这次退款的键：RF-88，订单 A-1029，300 元</p>
    </Frame>
  );
}

/* ───────────── nokey ───────────── */

const WAYS = [
  { tone: "sky", name: "先查再做", how: "重试之前，拿订单号和请求编号去查，办了就用结果，没办才发", hole: "查和做之间有时间差：第一次还在对面排队，账上没有，你就重发了" },
  { tone: "sunshine", name: "自己记账", how: "发之前先在自己的库里写一行：A-1029，RF-88，发起中。重试前先看这一行", hole: "两个进程同时看不到这一行，要靠唯一约束抢；写回结果前崩了，要去对面查" },
  { tone: "mint", name: "做几遍都一样", how: "把退 300 元，改成把这个请求的状态设为已退款，金额 300", hole: "要对面的接口真有这种写法，不是所有服务都给，你也改不了它" }
];
function NoKeySlide() {
  const step = useStep("nokey");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const how = (i: number) => mine.includes(i) || (isClassroom && step >= [1, 3, 5][i]);
  const hole = (i: number) => mine.includes(i) || (isClassroom && step >= [2, 4, 5][i]);
  return (
    <Frame slideId="nokey" eyebrow="讲解 · 对面不认键" title="三种办法，三个漏洞">
      <div className="three card3">{WAYS.map((w, i) => <button key={w.name} type="button" aria-pressed={how(i)} className={`card15 tone-${w.tone} ${how(i) ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><small>办法 {i + 1}</small><b>{w.name}</b>{how(i) ? <><p className="pop">{w.how}</p>{hole(i) && <p className="pop hole15"><em>漏洞</em>{w.hole}</p>}</> : <p className="hint15">怎么做？点开</p>}</button>)}</div>
      <p className={`foot-line ${show(step, 6)}`}>重试之前，先弄清上一次到底做没做成；弄不清，就转给人</p>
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

/* ───────────── degrade ───────────── */

const OPS = [
  { id: "look", text: "查订单状态", can: true, plan: "先给最近一次查到的状态，写明是几分钟前的信息", see: "客户看到：订单状态（几分钟前），可以接着问" },
  { id: "note", text: "写售后摘要", can: true, plan: "换小一点的模型，或者先存着，晚点再写", see: "客户看到：对话照常，摘要稍后补上" },
  { id: "refund", text: "退款", can: false, plan: "不能降成假装成功：排进队列，转给人核对，带着原来的键", see: "客户看到：退款已受理，处理好会通知你" }
];
function DegradeSlide() {
  const step = useStep("degrade");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const id = mine ?? (isClassroom ? (step >= 3 ? "refund" : "look") : "refund");
  const op = OPS.find((o) => o.id === id)!;
  return (
    <Frame slideId="degrade" eyebrow="讲解 · 第四种：降级" title="支付服务倒了，各个操作怎么办" compact>
      <div className="deg-top15"><span><Icon name="cloud" />支付服务：两点到两点四十，起不来</span><Pills label="哪个操作" value={id} onPick={setMine} options={OPS.map((o) => ({ id: o.id, text: o.text }))} /></div>
      <div className={`two deg15 ${show(step, 1)}`} key={id}>
        <div className={op.can ? "tone-mint" : "tone-coral"}><small>{op.can ? "可以降" : "不能降"}</small><b>{op.plan}</b></div>
        <div className="tone-sky quoteBox15"><small>告诉用户，要老实</small><b>{op.see}</b></div>
      </div>
      <div className={`back15 ${show(step, 5)}`}><span>放一小部分请求试探</span><i aria-hidden>→</i><span>连着成功，慢慢放量</span><i aria-hidden>→</i><span>全部切回来</span></div>
      <p className={`foot-line ${show(step, 6)}`}>治不了：已经重复的退款，你自己代码里的 bug。别对不该降的操作降级</p>
    </Frame>
  );
}

/* ───────────── errors ───────────── */

type Verdict = "ok" | "no" | "cond";
const ERRS: { t: string; c: string; v: Verdict; s: string; at: number }[] = [
  { t: "参数写错了", c: "400", v: "no", s: "先改请求", at: 0 }, { t: "没有权限", c: "401 · 403", v: "no", s: "找人开权限", at: 1 }, { t: "账单有问题，余额不够", c: "402", v: "no", s: "先处理账单", at: 1 },
  { t: "对面太忙", c: "529", v: "ok", s: "等久一点再试", at: 2 }, { t: "对面内部出错", c: "500", v: "ok", s: "多半有用；对面说别试，就听它的", at: 2 },
  { t: "太快了，请等 20 秒", c: "429", v: "ok", s: "等够 20 秒再试", at: 3 }, { t: "这个月额度花完了", c: "429", v: "no", s: "没有等待秒数，等也白等", at: 3 }, { t: "超时", c: "timeout", v: "cond", s: "查询随便试；退款先要有键", at: 5 }
];
const VERDICT = { ok: "有用", no: "没用", cond: "看操作" };
function ErrorsSlide() {
  const step = useStep("errors");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= ERRS[i].at);
  return (
    <Frame slideId="errors" eyebrow="讲解 · 不是都能重试" title="再试一次，有用吗？" tone="night" compact>
      <div className="errs15">{ERRS.map((e, i) => { const on = open(i); return <button key={e.t} type="button" aria-pressed={on} className={on ? e.v : ""} onClick={() => setMine((m) => [...m, i])}><code>{e.c}</code><b>{e.t}</b><span>{on ? <><em>{VERDICT[e.v]}</em>{e.s}</> : "先猜，再点开"}</span></button>; })}</div>
      <div className="notes15"><p className={show(step, 4)}>官方 SDK 会自动重试：连接错误、超时、408、409、429、5xx，最多 2 次</p><p className={show(step, 6)}>流式输出到一半出错，SDK 不替你重试</p></div>
    </Frame>
  );
}

/* ───────────── trace ───────────── */

const TRACE = ["用户：请退订单 A-1029，300 元", "Claude 请求调用退款工具", "应用调支付服务，退款 300", "等了 10 秒，超时", "应用自动重试，再调一次", "2 秒，返回成功", "工具结果回到 Claude：退款成功", "Claude 告诉用户：已退款"];
const ASKS = [{ q: "错误类型", a: "超时，暂时的毛病", at: 2 }, { q: "有副作用吗", a: "有，这是退款", at: 2 }, { q: "坏了多久", a: "就这一次，不用降级", at: 7 }];
const NEXT = ["往下读", "再往下", "读到最后", "去对账", "怎么修", "对面不支持呢", "回答第三问", "从头读"];
function TraceSlide() {
  const step = useStep("trace");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 7) : 7);
  const upto = [0, 3, 4, 8, 8, 8, 8, 8][s];
  return (
    <Frame slideId="trace" eyebrow="老师演示" title="一单退款的 trace" compact>
      <div className="read15"><ol>{TRACE.map((t, i) => <li key={t} className={`${i < upto ? "" : "later"} ${s >= 4 && (i === 3 || i === 4) ? "crack" : ""}`}><span>{i + 1}</span><b>{t}</b>{s >= 5 && i === 2 && <em className="pop">先生成键 RF-88</em>}{s >= 5 && i === 4 && <em className="pop">带着同一个键</em>}</li>)}</ol>
        <div className="side15"><div className="asks15">{ASKS.map((a) => <p key={a.q} className={s >= a.at ? "got" : ""}><small>{a.q}</small><b>{s >= a.at ? a.a : "？"}</b></p>)}</div>
          <div className={`sum15 ${s >= 5 ? "ok" : s >= 4 ? "bad" : ""}`}><small>{s >= 5 ? "修好以后再对账" : "第二天，财务对账"}</small><b>{s >= 5 ? "300 元" : s >= 4 ? "600 元" : "？"}</b></div>
          {s >= 6 && <p className="quote pop">{s >= 7 ? "答案：幂等，加有限的重试" : "对面不支持键：重试前先查这一笔"}</p>}
          <button type="button" className="run-btn" onClick={() => setMine(s >= 7 ? 0 : s + 1)}>{NEXT[s]}</button></div></div>
    </Frame>
  );
}

/* ───────────── replay ───────────── */

const REPLAY = [
  { k: "对面的压力", v: ["每分钟最多 400 个，挤在同一秒", "排着队进，不再一股脑冲", "排队，错开着进，不再翻倍", "排队，错开着进，不再翻倍", "排队，错开着进，退款先不压上去"], good: [0, 1, 1, 1, 1] },
  { k: "重复的退款", v: ["30 笔，多退 9000 元", "30 笔，多退 9000 元", "30 笔，多退 9000 元", "0 笔，对账一分不差", "0 笔，对账一分不差"], good: [0, 0, 0, 1, 1] },
  { k: "客户看到的", v: ["转圈四十分钟，有人点了两遍", "转圈，还是不知道成没成", "转圈，还是不知道成没成", "转圈，还是不知道成没成", "退款已受理，处理好会通知你"], good: [0, 0, 0, 0, 1] }
];
const PARTS = ["限流排队", "退避加随机", "幂等键", "降级"];
function ReplaySlide() {
  const step = useStep("replay");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? [0, 1, 2, 3, 4, 4][Math.min(step, 5)] : 4);
  return (
    <Frame slideId="replay" eyebrow="讲解 · 重放" title="把这一晚，重放一遍" compact>
      <Pills label="装了几种" value={n} onPick={setMine} options={["一种都没装", "装到限流", "装到退避", "装到幂等", "四种都装"].map((text, i) => ({ id: i, text }))} />
      <div className="parts15" aria-hidden>{PARTS.map((p, i) => <span key={p} className={i < n ? "on" : ""}>{p}</span>)}</div>
      <div className="three rep15">{REPLAY.map((r) => <div key={r.k + n} className={`${r.good[n] ? "tone-mint" : "tone-coral"} pop`}><small>{r.k}</small><b>{r.v[n]}</b></div>)}</div>
    </Frame>
  );
}

/* ───────────── tell ───────────── */

const MSGS = [
  { tone: "coral", said: "退款失败。", next: "“抱歉，没成功，我再帮你退一次。”", bad: true },
  { tone: "sunshine", said: "超时。", next: "“好像超时了，我再提交一次吧。”", bad: true },
  { tone: "mint", said: "结果未知：退款请求 RF-88 已发出，系统会自动核对。请不要再发起退款，告诉客户已受理。", next: "“退款已受理，处理好会通知你。”", bad: false }
];
function TellSlide() {
  const step = useStep("tell");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= [1, 2, 3][i]);
  return (
    <Frame slideId="tell" eyebrow="讲解 · 工具报错" title="工具结果里，写什么给 Claude 看" compact>
      <div className="three card3">{MSGS.map((m, i) => <button key={m.said} type="button" aria-pressed={on(i)} className={`card15 tone-${m.tone} ${on(i) ? "on" : ""}`} onClick={() => setMine((x) => [...x, i])}><small>工具结果</small><b className="said15">{m.said}</b>{on(i) ? <p className={`pop ${m.bad ? "oops" : "fine"}`}><em>它下一步可能是</em>{m.next}</p> : <p className="hint15">Claude 会怎么做？点开</p>}</button>)}</div>
      <div className={`chips15 ${show(step, 3)}`}><span>发生了什么</span><span>系统在做什么</span><span>它该做什么</span></div>
    </Frame>
  );
}

/* ───────────── traps ───────────── */

const TRAPS = [
  { tone: "sky", name: "把超时调长", looks: "超时少了，重试也跟着少", fails: "对面第 31 秒才回呢？照样超时，照样重复" },
  { tone: "sunshine", name: "把重试减到一次", looks: "次数少了，重复也少", fails: "只要还剩一次重试，第一次成了、回信晚了，坑就在" },
  { tone: "bubblegum", name: "prompt 里叮嘱模型", looks: "最聪明：让它别重复退款", fails: "重试在你的代码里，模型看不到，也管不了" }
];
const CUES = [{ q: "执行了两次，重复，收到多封", a: "幂等" }, { q: "速率限制，429", a: "排队，退避加随机" }, { q: "依赖挂了很久", a: "降级" }, { q: "参数错误，没有权限", a: "别重试" }];
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="traps" eyebrow="讲解 · 考场上怎么读" title="三个看着对的选项" compact>
      <div className="three card3">{TRAPS.map((t, i) => <button key={t.name} type="button" aria-pressed={on(i)} className={`card15 tone-${t.tone} ${on(i) ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><small>选项</small><b>{t.name}</b>{on(i) ? <><p className="pop"><em>看着对</em>{t.looks}</p><p className="pop hole15"><em>其实不行</em>{t.fails}</p></> : <p className="hint15">为什么不行？点开</p>}</button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>都只是降低概率。只有幂等键，重试一百次也只退一笔</p>
      <div className={`cues15 ${show(step, 6)}`}>{CUES.map((c) => <div key={c.q}><span>{c.q}</span><b>{c.a}</b></div>)}</div>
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

const WrapSlide = () => (
  <WrapPage title="先认病，再吃药" today="找一段带重试的代码，问一句：它做的事，能做两遍吗？"
    cards={[{ tone: "sky", name: "挤了，抖了", text: "排队，读等待秒数；一次比一次久，加随机和上限", icon: "clock" }, { tone: "bubblegum", name: "怕做两遍", text: "同一个键，第一次就定好，重试也用它", icon: "key" }, { tone: "mint", name: "躺下了", text: "换条路；退款宁可排队转人工", icon: "flag" }]}
    links={[{ href: "https://platform.claude.com/docs/en/api/errors", title: "Claude API errors", note: "官方文档 · 看 “HTTP errors” 和 “Retries”" }, { href: "https://platform.claude.com/docs/en/api/rate-limits", title: "Rate limits", note: "官方文档 · 看 “Response headers”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <NightSlide key="night" />, <LimitSlide key="limit" />, <ShapeSlide key="shape" />, <RushSlide key="rush" />, <LayersSlide key="layers" />, <UnknownSlide key="unknown" />,
  <KeySlide key="key" />, <KeyIdSlide key="keyid" />, <KeyLifeSlide key="keylife" />, <NoKeySlide key="nokey" />, <CheckSlide key="check" />, <DegradeSlide key="degrade" />, <ErrorsSlide key="errors" />,
  <TraceSlide key="trace" />, <ReplaySlide key="replay" />, <TellSlide key="tell" />, <TrapsSlide key="traps" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" title="先找病，再找药" />, <WrapSlide key="wrap" />
];
