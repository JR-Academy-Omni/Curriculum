import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 19 · 两种配置怎么比，trace 怎么读. One slide per narration section, same ids and order.

const WelcomeSlide = () => (
  <Cover title={<>涨了三个点，<br />先别开香槟</>} lead="下课的时候，你能说清差别是不是真的，还能在 trace 里找到根因。" chips={["600 次怎么花", "三段坏 trace"]}
    orbit={[{ text: "82 → 85" }, { text: "再跑一遍" }, { text: "波动" }, { text: "检索" }, { text: "工具" }, { text: "最早那一步" }]}>
    <div className="hero19"><p><small>旧版</small><b>82</b></p><p className="up"><small>新版</small><b>85</b></p><p className="again"><small>旧版，再跑一遍</small><b>85？</b></p></div></Cover>
);

/* ───────────── noise ───────────── */

const RUNS = [82, 84, 81, 83, 84, 80, 83];
const px = (v: number) => ((v - 76) / 14) * 100;
function NoiseSlide() {
  const step = useStep("noise");
  const { isClassroom } = useLesson();
  const [extra, setExtra] = useState(0);
  const base = isClassroom ? [2, 5, 5][Math.min(step, 2)] : 5;
  const n = Math.min(base + extra, RUNS.length);
  const seen = RUNS.slice(0, n); const lo = Math.min(...seen); const hi = Math.max(...seen);
  return (
    <Frame slideId="noise" eyebrow="讲解 · 波动" title="一个字都没改，分数自己会晃">
      <div className="line19"><span className="band19" style={{ left: `${px(lo)}%`, width: `${px(hi) - px(lo)}%` }} />
        {seen.map((v, i) => <i key={i} className="pop" style={{ left: `${px(v)}%`, top: `${30 + seen.slice(0, i).filter((x) => x === v).length * 62}px` }}>{v}</i>)}
        {step >= 2 && <em className="pop" style={{ left: `${px(85)}%` }}>新版 85</em>}<u /></div>
      <div className="bar"><p aria-live="polite">{n < 3 ? "又跑了一遍，不一样" : `跑了 ${n} 遍，从 ${lo} 晃到 ${hi}`}</p><button type="button" className="run-btn" disabled={n >= RUNS.length} onClick={() => setExtra((e) => e + 1)}>什么都不改，再跑一遍</button></div>
      <p className={`foot-line ${show(step, 2)}`}>高出一个点，是本事，还是运气？</p>
    </Frame>
  );
}

/* ───────────── repeats ───────────── */

const CASES19 = [["查营业时间", "1111111111"], ["退货要几天", "1111111111"], ["两张券一起用", "1011010110"], ["改收货地址", "1111111111"], ["跨店退一半", "0110100101"], ["查发票", "1111111111"]] as const;
function RepeatsSlide() {
  const step = useStep("repeats");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const v = mine ?? (isClassroom ? ["all", "calm", "shaky"][Math.min(step, 2)] : "shaky");
  return (
    <Frame slideId="repeats" eyebrow="讲解 · 每道题跑几次" title="哪些题，值得多跑几次？" compact>
      <Pills label="看哪些题" value={v} onPick={setMine} options={[{ id: "all", text: "全部" }, { id: "calm", text: "很稳的" }, { id: "shaky", text: "会晃的" }]} />
      <div className="runs19">{CASES19.map(([name, r]) => { const ok = [...r].filter((x) => x === "1").length; const shaky = ok < 10; const on = v === "all" || (v === "shaky") === shaky; return <div key={name} className={on ? "" : "dim"}><b>{name}</b><span>{[...r].map((x, i) => <i key={i} className={x === "1" ? "ok" : "no"} />)}</span><em>{ok}/10</em></div>; })}</div>
      <p className="foot-line" aria-live="polite">{{ all: "每道跑十次，谁在晃？", calm: "十次都对：跑一两次就够", shaky: "忽对忽错：多跑几次，看通过率" }[v]}</p>
    </Frame>
  );
}

/* ───────────── spread ───────────── */

const hill = (mid: number, sd: number) => Array.from({ length: 81 }, (_, i) => { const x = i / 80 * 20 + 73.5; const y = Math.exp(-((x - mid) ** 2) / (2 * sd * sd)) / sd; return `${(i / 80) * 1000},${300 - y * 235}`; }).join(" ");
function SpreadSlide() {
  const step = useStep("spread");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom && step === 0 ? 1 : 10);
  const sd = 2.6 / Math.sqrt(n);
  return (
    <Frame slideId="spread" eyebrow="讲解 · 分得开，才算数" title="跑得越多，两座山越瘦" tone="night">
      <svg className="hills19" viewBox="0 0 1000 310" preserveAspectRatio="none" aria-hidden><polygon points={`0,300 ${hill(82, sd)} 1000,300`} className="old" /><polygon points={`0,300 ${hill(85, sd)} 1000,300`} className="new" /></svg>
      <div className="names19"><span>旧版 82</span><span>新版 85</span><b aria-live="polite">{n < 3 ? "叠在一起，分不清" : n < 7 ? "开始分开了" : "分开了，差别还在"}</b></div>
      <Slide label={`每道题跑 ${n} 次`} min={1} max={10} step={1} value={n} onChange={setMine} ends={["1 次", "10 次"]} />
      <p className={`foot-line ${show(step, 2)}`}>差别没有波动大，先别庆祝</p>
    </Frame>
  );
}

/* ───────────── order ───────────── */

const DOORS = [["检索", "资料里，有没有正确答案？", "search", "sky"], ["工具、子 agent", "报错了吗？返回空的吗？", "tool", "mint"], ["prompt", "要求写清楚了吗？", "doc", "sunshine"], ["幻觉", "有没有凭空编的？", "chat", "bubblegum"], ["模型不合适", "前面都没事，还是反复错？", "bolt", "coral"]] as const;
function OrderSlide() {
  const step = useStep("order");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const upto = mine ?? (isClassroom ? [0, 2, 5, 5][Math.min(step, 3)] : 5);
  return (
    <Frame slideId="order" eyebrow="讲解 · 五扇门" title="坏结果，一扇一扇敲过去">
      <div className="doors19">{DOORS.map(([t, d, icon, tone], i) => <button type="button" key={t} aria-expanded={i < upto} className={`tone-${tone} ${i < upto ? "open" : ""}`} style={{ marginTop: i * 26 }} onClick={() => setMine(i < upto && upto === i + 1 ? i : i + 1)}><i>{i + 1}</i><Icon name={icon} /><b>{t}</b>{i < upto && <span className="pop">{d}</span>}</button>)}</div>
      <p className={`foot-line ${show(step, 3)}`}>前面的更常见、更好查。怪模型，放最后</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="两个数字，说反了" practiceId="swap"
    question={inLang("按顺序，下一步查哪儿？", "Following the order, what do you check next?")}
    options={[
      { label: inLang("重新查检索，看资料对不对", "Go back and check retrieval"), outcome: "wrong:search" },
      { label: inLang("换一个更大的模型", "Switch to a larger model"), outcome: "wrong:big" },
      { label: inLang("看 prompt 有没有写清楚", "Check whether the prompt is clear"), outcome: "correct" }
    ]}
    rightNote="对，前两扇门都敲过了，轮到 prompt" retryNote="数一数，哪几扇门已经敲过了？">
    <div className="swap19"><p><Icon name="search" />检索 <b>对的</b></p><p><Icon name="tool" />工具 <b>上月 120，本月 95</b></p><p className="bad"><Icon name="chat" />回答 <b>“上月 95，本月 120”</b></p></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const fixed = mine ?? (isClassroom ? step >= 3 : true);
  const docs = fixed ? ["病假怎么请", "调休怎么算", "年假不能留到明年"] : ["病假怎么请", "调休怎么算", "年假申请流程"];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="它编了个“五天”，怪谁？">
      <div className="chain19"><div><small>1 员工问</small><p>年假能留到明年吗？</p></div><div className={`${show(step, 1)} ${fixed ? "good" : "bad"}`}><small>2 检索找回来</small>{docs.map((d, i) => <p key={d} className={fixed && i === 2 ? "hit pop" : ""}>{d}</p>)}</div><div className={fixed ? "good" : "bad"}><small>3 模型回答</small><p key={String(fixed)} className="pop">{fixed ? "按规定，不能留到明年" : "可以，最多五天"}</p></div></div>
      <div className="bar"><p aria-live="polite">{fixed ? "资料对了，它就不编了" : step >= 1 ? "没有一段讲“留到明年”" : "听着挺像那么回事"}</p><button type="button" className="run-btn" onClick={() => setMine(!fixed)}>{fixed ? "换回原来的资料" : "要是资料找对了呢？"}</button></div>
      <p className={`foot-line ${show(step, 3)}`}>根因是最早出错的那一步：检索</p>
    </Frame>
  );
}

/* ───────────── design ───────────── */

const PLANS = [{ id: "both", text: "两个一起改，跟旧版比", sets: 2 }, { id: "split", text: "分开改，各自跟旧版比", sets: 3 }];
function DesignSlide() {
  const { outcome, revealed, submit } = usePractice("budget-600");
  const [plan, setPlan] = useState<string | null>(null);
  const [calm, setCalm] = useState(4);
  const [shaky, setShaky] = useState(4);
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const p = revealed && outcome !== "correct" ? "split" : plan; const a = revealed && outcome !== "correct" ? 2 : calm; const b = revealed && outcome !== "correct" ? 10 : shaky;
  const sets = p ? PLANS.find((x) => x.id === p)!.sets : 3;
  const ca = 40 * a * sets; const cb = 10 * b * sets; const sum = ca + cb; const over = sum > 600;
  const go = () => {
    const bad = (o: Parameters<typeof submit>[0], t: string) => { setNote(t); submit(o); };
    if (!plan) return bad("other", "先选怎么改");
    if (plan === "both") return bad("wrong:both", "涨了，算谁的功劳？");
    if (over) return bad("wrong:over", `超了 ${sum - 600} 次`);
    if (shaky < 8) return bad("wrong:few", "会晃的题，跑得还不够");
    if (calm > 2) return bad("wrong:easy", "稳的题不用跑这么多");
    setNote(""); submit("correct");
  };
  return (
    <Frame slideId="design" eyebrow="你来做 · 1" title="600 次调用，怎么花？" compact>
      <div className="two plan19"><div>{PLANS.map((x) => <button key={x.id} type="button" disabled={done} aria-pressed={p === x.id} className={`opt19 ${p === x.id ? "on" : ""}`} onClick={() => { setNote(""); setPlan(x.id); }}>{x.text}</button>)}
        <Slide label={`40 道稳的题，每道跑 ${a} 次`} min={1} max={6} step={1} value={a} onChange={(v) => { if (!done) { setNote(""); setCalm(v); } }} ends={["1 次", "6 次"]} />
        <Slide label={`10 道会晃的题，每道跑 ${b} 次`} min={1} max={16} step={1} value={b} onChange={(v) => { if (!done) { setNote(""); setShaky(v); } }} ends={["1 次", "16 次"]} /></div>
        <div className="purse19"><p className={over ? "over" : ""}><b>{sum}</b> / 600 次</p><div><span style={{ width: `${Math.min(ca / 10, 100)}%` }}>稳的</span><span style={{ width: `${Math.min(cb / 10, Math.max(100 - ca / 10, 0))}%` }}>会晃的</span><u /></div><small>{sets} 种配置 ×（40 题 × {a} + 10 题 × {b}）</small>
          {done ? <p className="done-line pop">分开改，次数花在会晃的题上</p> : <>{note && <p className="retry-line">{note}</p>}<button type="button" className="run-btn" onClick={go}>就这么跑</button></>}</div></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const TRACES = [
  { name: "退货天数", steps: ["客人问：耳机能退吗？", "检索：找到《退货规定》去年的旧版，写着 7 天", "工具：查到订单，买了 10 天", "回答：超过 7 天，不能退"], bad: 1, hint: "今年的规定是 15 天", fixes: ["换更大的模型", "把旧版文件清掉，检索按日期筛"], right: 1, why: "检索拿了旧文件，后面全跟着错" },
  { name: "代码检查", steps: ["任务：检查三个模块", "子 agent 甲：没发现问题", "子 agent 乙：超时，什么也没返回", "汇总：三个模块都没问题"], bad: 2, hint: "乙根本没查完", fixes: ["失败要明说，汇总时标出没查的", "把汇总写得更长"], right: 0, why: "没查完，被当成了没问题" },
  { name: "合同比对", steps: ["system prompt：“简要总结差异”", "检索：两份条款都找对了", "工具：全部正常", "回答：漏掉一个关键的例外"], bad: 0, hint: "要求里没提例外", fixes: ["多找几段资料回来", "写明：例外和限制条件必须列出"], right: 1, why: "没人告诉它，例外也要写" }
];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("three-traces");
  const [at, setAt] = useState(0);
  const [found, setFound] = useState<boolean[]>([false, false, false]);
  const [ok, setOk] = useState<boolean[]>([false, false, false]);
  const [note, setNote] = useState("");
  const all = outcome === "correct" || revealed;
  const t = TRACES[at]; const isFound = all || found[at]; const isOk = all || ok[at];
  const pick = (i: number) => { if (isFound) return; if (i !== t.bad) { setNote(i === 3 ? "这是结果，再往前找" : "这一步没毛病，再看看"); return submit("wrong:step"); } setNote(""); setFound((f) => f.map((x, k) => (k === at ? true : x))); };
  const fix = (i: number) => { if (i !== t.right) { setNote("这样修，下次还会错"); return submit("wrong:fix"); } setNote(""); const next = ok.map((x, k) => (k === at ? true : x)); setOk(next); if (next.every(Boolean)) submit("correct"); };
  return (
    <Frame slideId="practice" eyebrow="你来做 · 2" title="最早错的，是哪一步？" compact>
      <Pills label="三段 trace" value={String(at)} onPick={(v) => { setAt(Number(v)); setNote(""); }} options={TRACES.map((x, i) => ({ id: String(i), text: `${all || ok[i] ? "✓ " : ""}${x.name}` }))} />
      <div className="trace19"><div key={at}>{t.steps.map((s, i) => <button type="button" key={s} className={isFound && i === t.bad ? "bad" : ""} onClick={() => pick(i)}><i>{i + 1}</i>{s}</button>)}</div>
        <div className="note19">{isOk ? <><p className="done-line pop">{t.why}</p><p>{t.fixes[t.right]}</p>{!all && <button type="button" className="run-btn" onClick={() => { setAt(ok.indexOf(false)); setNote(""); }}>看下一段</button>}</> : isFound ? <><b>找到了：{t.hint}</b><p>该怎么修？</p>{t.fixes.map((f, i) => <button type="button" key={f} className="opt19" onClick={() => fix(i)}>{f}</button>)}</> : <><b>点出最早出错的那一步</b><p>线索：{t.hint}</p></>}{note && <p className="retry-line">{note}</p>}</div></div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先问波动，再找源头" today="拿一组你常用的题，什么都不改，跑三遍"
    cards={[{ tone: "sky", name: "比配置", text: "先量波动，一次只改一样", icon: "chart" }, { tone: "sunshine", name: "花次数", text: "会晃的题多跑，稳的少跑", icon: "bolt" }, { tone: "coral", name: "找根因", text: "最早出错的那一步", icon: "search" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/opentelemetry_tracing.ipynb", title: "Trace Claude API requests with OpenTelemetry", note: "官方 Notebook · 20 分钟，看怎么读一段 trace" }, { href: "https://www.youtube.com/watch?v=rjI-Xieb9v8", title: "Hill climbing with Claude Code", note: "官方视频 · 6 分钟，五个会让分数骗人的坑" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <NoiseSlide key="noise" />, <RepeatsSlide key="repeats" />, <SpreadSlide key="spread" />, <OrderSlide key="order" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <DesignSlide key="design" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
