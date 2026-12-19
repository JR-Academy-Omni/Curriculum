import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 16 · 系统先改哪里，从漏掉的事故倒推监控. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];
const Dial = ({ turn }: { turn: number }) => <svg className="dial16" viewBox="0 0 140 140" aria-hidden><path d="M28 112A58 58 0 1 1 112 112" /><g style={{ rotate: `${turn}deg` }}><circle cx="70" cy="70" r="38" /><path d="M70 60V40" /></g></svg>;

const WelcomeSlide = () => (
  <Cover title={<>又慢又不准，<br />先砍哪一刀？</>} lead="下课的时候，给你一组数据，你能找出最划算的那一刀。" chips={["四个旋钮", "五盏灯"]}
    orbit={[{ text: "换个模型？" }, { text: "检索" }, { text: "缓存" }, { text: "排队" }, { text: "告警" }, { text: "账单" }]}>
    <div className="meet16"><p>又慢，又不准，怎么办？</p><p className="loud">换个更好的模型试试！</p><p className="soft">……有人看过数据吗？</p></div></Cover>
);

/* ───────────── knobs ───────────── */

const KNOBS = [
  { tone: "sky", name: "找资料", sub: "找多少，找几遍", acc: "会变准", time: "找太多会变慢", turn: -40 }, { tone: "bubblegum", name: "模型档位", sub: "轻、中、强", acc: "可能变准", time: "越强越慢，也越贵", turn: 20 },
  { tone: "sunshine", name: "缓存", sub: "不重复读前面", acc: "没变化", time: "变快，也省钱", turn: 70 }, { tone: "mint", name: "怎么调用", sub: "排队，还是一起跑", acc: "没变化", time: "常常快最多", turn: 110 }
];
function KnobsSlide() {
  const step = useStep("knobs");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= [0, 1, 1, 2][i]);
  return (
    <Frame slideId="knobs" eyebrow="讲解 · 准确率和延迟" title="你手里有四个旋钮">
      <div className="four dials16">{KNOBS.map((k, i) => { const on = open(i); return <button key={k.name} type="button" aria-pressed={on} className={`tone-${k.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Dial turn={on ? k.turn : -120} /><b>{k.name}</b><small>{k.sub}</small>{on ? <div className="pop"><p><em>准不准</em>{k.acc}</p><p><em>快不快</em>{k.time}</p></div> : <div className="hint16">拧一下试试</div>}</button>; })}</div>
    </Frame>
  );
}

/* ───────────── latency ───────────── */

type Seg = { t: string; s: number; at: number; kind?: string };
const QUEUE: Seg[] = [{ t: "检索", s: 1, at: 0 }, { t: "模型调用 1", s: 2, at: 1, kind: "m" }, { t: "模型调用 2", s: 2, at: 3, kind: "m" }, { t: "模型调用 3", s: 2, at: 5, kind: "m" }, { t: "工具", s: 1, at: 7 }];
const TOGETHER: Seg[] = [QUEUE[0], { ...QUEUE[1], at: 1 }, { ...QUEUE[2], at: 1 }, { ...QUEUE[3], at: 1 }, { ...QUEUE[4], at: 3 }];
const Waterfall = ({ segs, max }: { segs: Seg[]; max: number }) => <div className="fall16">{segs.map((g) => <div key={g.t}><span>{g.t}</span><i><em className={g.kind ?? ""} style={{ marginLeft: `${(g.at / max) * 100}%`, width: `${(g.s / max) * 100}%` }}>{g.s} 秒</em></i></div>)}</div>;
function LatencySlide() {
  const step = useStep("latency");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const par = mine ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="latency" eyebrow="讲解 · 慢在哪儿" title="八秒，花在哪儿了？" tone="night">
      <div className="clock16"><b>{par ? 4 : 8}</b><span>秒</span><p>{par ? "三个一起跑，谁也不等谁" : "三次模型调用，一个等一个"}</p></div>
      <Waterfall segs={par ? TOGETHER : QUEUE} max={8} />
      <div className="bar"><p aria-live="polite">{par ? "快了一半，一分钱没多花" : "六秒都在排队"}</p><button type="button" className="run-btn" onClick={() => setMine(!par)}>{par ? "还是排队" : "让它们一起跑"}</button></div>
    </Frame>
  );
}

/* ───────────── miss ───────────── */

const HAVE = [false, false, true, false, true, false, false, true, false, true];
function MissSlide() {
  const step = useStep("miss");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [fix, setFix] = useState<string | null>(null);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 1);
  const n = HAVE.filter((_, i) => open(i)).length;
  const f = fix ?? (isClassroom && step === 1 ? "model" : null);
  const all = n === 10;
  return (
    <Frame slideId="miss" eyebrow="讲解 · 错在哪儿" title="十张答错的，翻开看看">
      <div className="wrongs16">{HAVE.map((h, i) => { const on = open(i); const ok = all && f === "find" && !h; return <button key={i} type="button" aria-pressed={on} className={`${on ? (h ? "have" : "none") : ""} ${ok ? "fixed" : ""}`} onClick={() => setMine((m) => (m.includes(i) ? m : [...m, i]))}>{on ? <><Icon name={ok ? "check" : h ? "doc" : "search"} /><span>{ok ? "这下找到了" : h ? "资料在手里" : "没找到资料"}</span></> : <><b>✗</b><span>错题 {i + 1}</span></>}</button>; })}</div>
      {all ? <div className="then16"><p>接下来，动哪儿？</p><Pills label="动哪儿" value={f} onPick={setFix} options={[{ id: "model", text: "换更大的模型" }, { id: "find", text: "先改检索" }]} /><p className="foot-line" aria-live="polite">{f === "model" ? "那六张还是没资料，只会编得更像" : f === "find" ? "六张先救回来，再看剩下四张" : "六张没资料，四张有"}</p></div>
        : <p className="foot-line">它手里，有没有那份资料？翻了 {n} / 10</p>}
    </Frame>
  );
}

/* ───────────── monitor ───────────── */

const LAMPS: { name: string; sub: string; icon: IconName }[] = [{ name: "系统", sub: "报错、超时", icon: "server" }, { name: "业务结果", sub: "退款额、包邮承诺", icon: "money" }, { name: "回答质量", sub: "抽检、点踩", icon: "check" }, { name: "用量成本", sub: "token、调用次数", icon: "chart" }, { name: "工具调用", sub: "谁突然变多了", icon: "bolt" }];
const EVENTS = [{ id: "ship", text: "三天乱承诺包邮", on: [1, 2], say: "机器全绿，话说错了" }, { id: "loop", text: "agent 陷进循环", on: [3, 4], say: "没报错，账单在跑" }, { id: "slow", text: "接口大面积超时", on: [0], say: "这盏灯，大家都装了" }, { id: "worse", text: "满意度慢慢往下掉", on: [2], say: "资料旧了，没人抽检" }];
function MonitorSlide() {
  const step = useStep("monitor");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const e = EVENTS.find((x) => x.id === (mine ?? (isClassroom && step < 2 ? "" : "ship")));
  return (
    <Frame slideId="monitor" eyebrow="讲解 · 从事故倒推监控" title="当天就发现的话，哪盏灯会亮？" tone="night">
      <Pills label="选一个事故" value={e?.id ?? null} onPick={setMine} options={EVENTS.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="lamps16">{LAMPS.map((l, i) => { const on = !!e?.on.includes(i); return <div key={l.name} className={on ? "lit" : e ? "green" : ""}><span><Icon name={l.icon} /></span><b>{l.name}</b><small>{l.sub}</small></div>; })}</div>
      <p className="foot-line" aria-live="polite">{e ? e.say : "选一个事故，倒着推"}</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="灯亮了三天，没人动" practiceId="alarm"
    question={inLang("告警响在 400 人的群里，没人理。先补什么？", "Alerts go to a 400-person chat and nobody acts. What do you fix first?")}
    options={[
      { label: inLang("再多加几条告警", "Add more alerts"), outcome: "wrong:more" },
      { label: inLang("换一个更好的监控工具", "Buy a better monitoring tool"), outcome: "wrong:tool" },
      { label: inLang("写清阈值、发给谁、第一步做什么", "Set a threshold, an owner and a first action"), outcome: "correct" }
    ]}
    rightNote="对，灯亮了，得有人起身" retryNote="缺的是声音，还是人？">
    <div className="group16"><b>技术大群（400）</b><p><em>告警</em>索引更新失败</p><p><em>告警</em>索引更新失败</p><p className="chat">中午吃啥？</p><p><em>告警</em>索引更新失败</p></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const STAGES: { segs: Seg[]; total: string; note: string }[] = [
  { total: "9 秒", note: "三次调用，一个等一个", segs: [{ t: "检索", s: 1, at: 0 }, { t: "判断问题", s: 2.5, at: 1, kind: "m" }, { t: "改写问题", s: 2.5, at: 3.5, kind: "m" }, { t: "写回答", s: 2.5, at: 6, kind: "m" }, { t: "工具", s: 0.5, at: 8.5 }] },
  { total: "6.5 秒", note: "两件小活，合成一次", segs: [{ t: "检索", s: 1, at: 0 }, { t: "判断加改写", s: 2.5, at: 1, kind: "m" }, { t: "写回答", s: 2.5, at: 3.5, kind: "m" }, { t: "工具", s: 0.5, at: 6 }] }
];
const CUTS = [{ name: "怎么调用", cost: "今天就能上", gain: "延迟" }, { name: "缓存", cost: "今天就能上", gain: "延迟、成本" }, { name: "检索", cost: "要几周，同时开工", gain: "准确率" }, { name: "说明书", cost: "改一改，再测", gain: "准确率" }, { name: "写回答那步换强模型", cost: "最贵，最后再说", gain: "准确率" }];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? [0, 1, 2, 3, 3, 5][step] ?? 5 : 5);
  const st = STAGES[n >= 1 ? 1 : 0];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="政策问答，九秒，还答不准" compact>
      <div className="plan16"><div><div className="clock16 dark"><b>{st.total.split(" ")[0]}</b><span>秒</span><p>{st.note}{n >= 2 ? "，再靠缓存短一截" : ""}</p></div><Waterfall segs={st.segs} max={9} /></div>
        <ol>{CUTS.map((c, i) => <li key={c.name} className={i < n ? "on" : ""}><span>{i + 1}</span><b>{i < n ? c.name : "？"}</b>{i < n && <small className="pop">{c.gain} · {c.cost}</small>}</li>)}</ol></div>
      <div className="bar"><p>{n >= 5 ? "换模型，排在最末尾" : n >= 3 ? "快的先上，慢的同时开工" : "先砍又快又便宜的"}</p><button type="button" className="run-btn" onClick={() => setMine(n >= 5 ? 0 : n + 1)}>{n >= 5 ? "从头排" : "砍下一刀"}</button></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const CARDS16 = [
  { t: "换成最大的模型", c: "又贵又慢", ok: false }, { t: "三个查询一起跑", c: "改几行代码", ok: true }, { t: "给检索加关键词和来历", c: "要重建索引", ok: true }, { t: "每次多检索一倍", c: "塞进更多不相关的", ok: false },
  { t: "给每次调用加重试", c: "没有超时的毛病", ok: false }, { t: "缓存固定的规则", c: "改个设置", ok: true }, { t: "把回答写长一点", c: "用户读得更久", ok: false }
];
const LIGHTS = ["接口错误率", "索引上次更新的时间", "服务器内存"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("three-cuts");
  const [pick, setPick] = useState<number[]>([]);
  const [cut, setCut] = useState(false);
  const [bad, setBad] = useState(false);
  const [light, setLight] = useState<number | null>(null);
  const done = outcome === "correct" || revealed;
  const shown = done ? [1, 2, 5] : pick;
  const tap = (i: number) => { setBad(false); setPick((p) => (p.includes(i) ? p.filter((x) => x !== i) : p.length < 3 ? [...p, i] : p)); };
  const go = () => {
    if (pick.length < 3) return submit("other");
    if (pick.every((i) => CARDS16[i].ok)) return setCut(true);
    setBad(true); submit(pick.includes(0) ? "wrong:model" : "wrong:waste");
  };
  const lamp = (i: number) => { setLight(i); submit(i === 1 ? "correct" : "wrong:light"); };
  return (
    <Frame slideId="practice" eyebrow="你来做" title={cut && !done ? "再给它装一盏灯" : "客服 agent，只能砍三刀"} compact>
      <div className="cuts16"><div className="data16"><p>一次请求，10 秒</p><div className="mini16"><i style={{ flex: 1 }}>检索 1</i><i className="m" style={{ flex: 6 }}>三个查询排队 6</i><i style={{ flex: 2.5 }} className="w">回答 2.5</i><i style={{ flex: .5 }} /></div><p>答错的 10 个里</p><div className="tens16" aria-label="7 个没找到资料，3 个资料在手里">{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < 7 ? "no" : ""} />)}</div><small><em className="no" />没找到资料 7 <em />资料在手里 3</small><p className="soft16">固定的规则，每次都从头读</p></div>
        {cut && !done ? <div className="light16"><p>索引更新失败了五天，新商品都查不到，没人发现。盯哪个数，第一天就会响？</p>{LIGHTS.map((t, i) => <button key={t} type="button" aria-pressed={light === i} className={light === i ? "no" : ""} onClick={() => lamp(i)}><Icon name="clock" />{t}</button>)}{light !== null && light !== 1 && <p className="retry-line">那五天，它一直是绿的</p>}</div>
          : <div className="hand16"><div>{CARDS16.map((c, i) => <button key={c.t} type="button" disabled={done} aria-pressed={shown.includes(i)} className={shown.includes(i) ? (bad && !c.ok ? "bad" : "in") : ""} onClick={() => tap(i)}><b>{c.t}</b><small>{c.c}</small></button>)}</div>{done ? <p className="done-line pop">三刀砍准了，灯装在索引更新时间上</p> : <div className="go16"><button type="button" className="run-btn" onClick={go}>砍下去（{pick.length}/3）</button>{bad && <span className="retry-line">红色的砍偏了，换一张</span>}</div>}</div>}</div>
    </Frame>
  );
}

/* ───────────── stage ───────────── */

const HEAPS = [{ tone: "sky", name: "不会的", fix: "回去看那一天" }, { tone: "sunshine", name: "读漏的", fix: "练圈数字、圈条件" }, { tone: "bubblegum", name: "被带跑的", fix: "说出它错在哪儿" }];
function StageSlide() {
  const step = useStep("stage");
  return (
    <Frame slideId="stage" eyebrow="讲解 · Domain 3 阶段测" title="数字多的题，先找最大的那个">
      <div className="stem16"><p>一次请求 9 秒：检索 1 秒，三个<u>互不依赖</u>的调用<mark>各 2.5 秒，排着队</mark>，工具 0.5 秒。</p><span className={show(step, 1)}>↑ 冲着它去的选项，才是答案</span></div>
      <div className="three pace16"><div><Icon name="lock" /><b>关掉资料</b></div><div><Icon name="clock" /><b>一题不到 1 分 45 秒</b></div><div><Icon name="flag" /><b>先写“我为什么选它”</b></div></div>
      <div className={`three heaps16 ${show(step, 2)}`}>{HEAPS.map((h) => <div key={h.name} className={`tone-${h.tone}`}><b>{h.name}</b><span>{h.fix}</span></div>)}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先看，再动刀" today="挑一个慢请求，把它每一步花的时间写下来"
    cards={[{ tone: "mint", name: "慢", text: "找最长的那段，别排队了", icon: "clock" }, { tone: "sky", name: "不准", text: "先看资料有没有送到", icon: "search" }, { tone: "coral", name: "没发现", text: "倒着问，哪盏灯该亮", icon: "eye" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/latency_optimization/latency_optimization.ipynb", title: "Latency Optimization on the Claude API", note: "官方笔记 · 看最后的 “Takeaways”" }, { href: "https://www.youtube.com/watch?v=qpSyAg0_lHY&t=117s", title: "Evals in production: CI, batch, and drift", note: "官方视频 · 从 1:57 看一分钟" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <KnobsSlide key="knobs" />, <LatencySlide key="latency" />, <MissSlide key="miss" />, <MonitorSlide key="monitor" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
