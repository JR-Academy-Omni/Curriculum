import { useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, Slide, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 27 · 两个小时，怎么坐下来. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WelcomeSlide = () => (
  <Cover title={<>两个小时，<br />怎么坐下来？</>} lead="今天不讲新知识，只练坐法。四招，一道题，十分钟。" chips={["四招", "十分钟小考场"]}
    orbit={[{ text: "第 12 题" }, { text: "Select TWO" }, { text: "还剩几分钟？" }, { text: "先标记" }, { text: "第 35 题" }, { text: "问的是什么？" }]}>
    <div className="hero27"><Icon name="clock" /><strong>120<small>分钟</small></strong><p>一口气坐完 <b>70</b> 题</p><div aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} className={i < 35 ? "half" : ""} />)}</div></div></Cover>
);

/* ───────────── clock ───────────── */

const spent = (n: number) => Math.round((n * 120) / 70);
function ClockSlide() {
  const step = useStep("clock");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [pace, setPace] = useState<number | null>(null);
  const q = mine ?? (isClassroom && step < 1 ? 1 : 35);
  const m = spent(q);
  return (
    <Frame slideId="clock" eyebrow="讲解 · 节奏" title="一道题，一分四十二秒">
      <div className="clock27"><div className="dial27"><svg viewBox="0 0 200 200" aria-hidden><circle cx="100" cy="100" r="84" /><circle cx="100" cy="100" r="84" className="go" pathLength={120} strokeDasharray={`${m} 120`} transform="rotate(-90 100 100)" /></svg><b key={q}>{m}<small>分钟</small></b></div>
        <div className="sum27"><p>120 ÷ 70</p><strong>1 分 42 秒</strong><div>{["我快了", "我慢了"].map((t, i) => <button key={t} type="button" aria-pressed={pace === i} className={pace === i ? "on" : ""} onClick={() => setPace(pace === i ? null : i)}>{t}</button>)}</div><p className="tip27" aria-live="polite">{pace === 0 ? "多出来的，留给标记的题" : pace === 1 ? "别慌，多排除，少细读" : at(step, 2) >= 2 ? "你是哪一种？点一下" : "平均一道题"}</p></div></div>
      <Slide label={`第 ${q} 题，表上该走到 ${m} 分钟`} min={1} max={70} value={q} onChange={setMine} ends={["第 1 题", "第 70 题"]} />
      <p className={`foot-line ${show(step, 1)}`}>第 35 题，表上是 60 分钟，刚好一半</p>
    </Frame>
  );
}

/* ───────────── moves ───────────── */

const MOVES27: { name: string; icon: IconName; tip: string }[] = [{ name: "看最后一句", icon: "eye", tip: "问的是修法，只选一项" }, { name: "圈约束", icon: "search", tip: "这两处，是题眼" }, { name: "划掉", icon: "cross", tip: "都很忙，都没挡住数据" }, { name: "标记", icon: "flag", tip: "拿不准，先选一个，打旗，往下走" }];
const OPT27 = [{ t: "先脱敏再发，或把监控放回本地区", no: "" }, { t: "在 system prompt 里叮嘱别外发", no: "叮嘱只是请求" }, { t: "换一个更大的模型", no: "毛病不在模型" }, { t: "每周看一次日志", no: "事后才看见" }];
function MovesSlide() {
  const step = useStep("moves");
  const [k, setK] = useFocus(step, Math.min(at(step, 3), 3));
  return (
    <Frame slideId="moves" eyebrow="讲解 · 四招" title="同一道题，四招">
      <div className="moves27"><div className={`q27 k${k}`}><p>公司规定，客户数据<mark className={k >= 1 ? "ring" : ""}>必须留在本地区</mark>。团队的 trace 却<mark className={k >= 1 ? "ring" : ""}>发到了国外</mark>的监控服务。<b className="lit">哪项修法最直接？选一项。</b></p>{k >= 3 && <i className="pop"><Icon name="flag" /></i>}
        <ul>{OPT27.map((o, i) => <li key={o.t} className={k >= 2 && o.no ? "out" : k >= 2 ? "keep" : ""}><b>{"ABCD"[i]}</b><span>{o.t}</span>{k >= 2 && o.no && <em className="pop">{o.no}</em>}</li>)}</ul></div>
        <div className="keys27">{MOVES27.map((m, i) => <button key={m.name} type="button" aria-pressed={i === k} className={i === k ? "on" : i < k ? "past" : ""} onClick={() => setK(i)}><Icon name={m.icon} /><b>{m.name}</b></button>)}</div></div>
      <p className="foot-line" aria-live="polite">{MOVES27[k].tip}</p>
    </Frame>
  );
}

/* ───────────── worked ───────────── */

const WORK27 = [{ t: "超时从 10 秒调到 30 秒", no: "只是调参数" }, { t: "在 prompt 里提醒别重复退款", no: "模型看不到重试" }, { t: "退款工具带上幂等键", no: "" }, { t: "每周审一次退款日志", no: "事后补救" }];
function WorkedSlide() {
  const step = useStep("worked");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 3) : 3);
  return (
    <Frame slideId="worked" eyebrow="老师演示" title="一道题，一分钟" compact>
      <div className="work27"><div className="log27"><small>售后 agent · 订单、物流、退款</small>{["退款，超时", "自动重试", "第二次成功"].map((t, i) => <p key={t}><i>{i + 1}</i>{t}</p>)}<p className="bad"><Icon name="money" />客户收到两笔退款</p><b className={s >= 1 ? "lit" : ""}>哪项改动，最能防止再次发生？</b></div>
        <div className="side27"><div className={`note27 ${s >= 1 ? "" : "hid"}`}><small>草稿纸</small>{["有副作用", "超时", "重试", "重复执行"].map((t) => <span key={t}>{t}</span>)}</div>
          <ul>{WORK27.map((o) => <li key={o.t} className={s >= 2 && o.no ? "out" : s >= 3 && !o.no ? "win" : ""}><span>{o.t}</span>{s >= 2 && o.no && <em className="pop">{o.no}</em>}{s >= 3 && !o.no && <Icon name="check" />}</li>)}</ul></div></div>
      <div className="bar"><p aria-live="polite">{["先别急着读日志", "要找的是根本的控制，不是事后补救", "三个都在干活，都没打在要害上", "重试用同一个键，只退一次"][s]}</p><button type="button" className="run-btn" onClick={() => setMine(s >= 3 ? 0 : s + 1)}>{s >= 3 ? "从头看" : "往下走"}</button></div>
    </Frame>
  );
}

/* ───────────── multi ───────────── */

const MULTI27 = { en: "A shared assistant serves several companies. Which TWO controls help stop company A from seeing company B's data? (Select TWO.)", zh: "多家公司共用一个助手。哪两项能防止甲公司看到乙公司的数据？选两个。",
  opts: [{ t: "在 system prompt 里叮嘱别混公司" }, { t: "查询和缓存的键里，都带公司编号", ok: true }, { t: "换一个更大的模型" }, { t: "返回前，服务器核对调用者是哪家", ok: true }, { t: "把温度调低" }] as { t: string; ok?: boolean }[] };
function MultiSlide() {
  const [pick, setPick] = useState<number[]>([]);
  const n = pick.length;
  const ok = n === 2 && pick.every((i) => MULTI27.opts[i].ok);
  return (
    <Frame slideId="multi" eyebrow="讲解 · 多选题" title="先数，要选几个" compact>
      <div className="multi27"><p><b>{MULTI27.en}</b><small>{MULTI27.zh}</small></p><div className="count27" aria-hidden>{[0, 1, 2].map((i) => <i key={i} className={i < n ? (n > 2 ? "over" : "in") : i > 1 ? "none" : ""} />)}</div></div>
      <div className="opts27">{MULTI27.opts.map((o, i) => <button key={o.t} type="button" aria-pressed={pick.includes(i)} className={pick.includes(i) ? (ok ? "ok" : "on") : ""} onClick={() => setPick(pick.includes(i) ? pick.filter((x) => x !== i) : [...pick, i])}><b>{"ABCDE"[i]}</b><span>{o.t}</span></button>)}</div>
      <p className="foot-line" aria-live="polite">{n === 0 ? "题目要两个，你先选" : n === 1 ? "还差一个，题目写了选两个" : n > 2 ? "多了，题目只要两个" : ok ? "对，数量对，也正是这两个" : "数量对了，再看看是不是这两个"}</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="第 12 题，卡了三分钟" practiceId="stuck"
    question={inLang("你怎么办？", "What do you do now?")}
    options={[
      { label: inLang("再想两分钟，想通为止", "Think for two more minutes"), outcome: "wrong:push" },
      { label: inLang("选更像的，标记，往下走", "Pick the likelier one, mark it, move on"), outcome: "correct" },
      { label: inLang("后面都先蒙，快点做完", "Guess the rest to catch up"), outcome: "wrong:guess-all" }
    ]}
    rightNote="对，留了答案，也留了后路" retryNote="时间和答案，都别丢">
    <div className="stuck27"><p><small>第</small><strong>12</strong><small>题</small></p><div><Icon name="clock" /><b>二十分钟出头</b></div><div className="bad"><Icon name="lock" /><b>两个选项，分不开</b></div></div>
  </CheckPage>
);

/* ───────────── practice ───────────── */

const CARDS27: { t: string; feel: string; min: number }[] = [{ t: "整页陌生配置", feel: "没见过", min: 6 }, { t: "幂等键", feel: "一看就会", min: 1 }, { t: "最小权限", feel: "一看就会", min: 1 }, { t: "生僻新名词", feel: "没见过", min: 5 }, { t: "两项都像对", feel: "要想想", min: 2 }, { t: "驻留定部署", feel: "一看就会", min: 1 }, { t: "很长的日志", feel: "要想想", min: 3 }, { t: "又在叮嘱模型", feel: "一看就会", min: 1 }];
type Act27 = "do" | "flag" | "skip";
const ACTS27: { id: Act27; text: string }[] = [{ id: "do", text: "现在做" }, { id: "flag", text: "猜一个，标记" }, { id: "skip", text: "空着" }];
const RIGHT27 = CARDS27.map((c): Act27 => (c.min >= 5 ? "flag" : "do"));
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("ten-minutes");
  const [acts, setActs] = useState<{ i: number; a: Act27 }[]>([]);
  const [rang, setRang] = useState(false);
  const done = outcome === "correct" || revealed;
  const list = revealed && outcome !== "correct" ? RIGHT27.map((a, i) => ({ i, a })) : acts;
  const of = (i: number) => list.find((x) => x.i === i)?.a;
  const cost = (x: { i: number; a: Act27 }) => (x.a === "do" ? CARDS27[x.i].min : x.a === "flag" ? 0.5 : 0);
  const used = list.reduce((s, x) => s + cost(x), 0);
  let clock = 0;
  const got = new Set<number>();
  list.forEach((x) => { clock += cost(x); if (x.a === "do" && clock <= 10) got.add(x.i); });
  const seen = rang || done;
  const set = (i: number, a: Act27) => { setRang(false); setActs([...acts.filter((x) => x.i !== i), { i, a }]); };
  const bell = () => {
    if (acts.length < 8) return submit("other");
    setRang(true);
    if (used > 10) return submit("wrong:order");
    if (acts.some((x) => x.a === "skip")) return submit("wrong:blank");
    submit(acts.every((x) => x.a === RIGHT27[x.i]) ? "correct" : "wrong:timid");
  };
  const left = 10 - used;
  return (
    <Frame slideId="practice" eyebrow="你来做 · 一共十分钟" title="先做哪几张？" compact>
      <div className="exam27">{CARDS27.map((c, i) => { const a = of(i); return <div key={c.t} className={seen && a === "do" ? (got.has(i) ? "ok" : "late") : a ? `a-${a}` : ""}><p><b>{c.t}</b><small>{c.feel} · {c.min} 分钟</small></p><div role="group" aria-label={c.t}>{ACTS27.map((x) => <button key={x.id} type="button" aria-pressed={a === x.id} disabled={done} className={a === x.id ? "on" : ""} onClick={() => set(i, x.id)}>{x.text}</button>)}</div></div>; })}</div>
      <div className="bar"><div className="tank27"><i style={{ width: `${Math.min(100, used * 10)}%` }} className={left < 0 ? "over" : ""} /><b>{left < 0 ? `超了 ${-left} 分钟` : `还剩 ${left} 分钟`}</b></div>{seen ? <p className={done ? "done-line" : "retry-line"}>稳稳拿到 {got.size} 分{list.some((x) => x.a === "flag") ? `，还猜了 ${list.filter((x) => x.a === "flag").length} 道` : ""}</p> : <p>每张都是一分</p>}{!done && <button type="button" className="run-btn" onClick={bell}>打铃</button>}</div>
    </Frame>
  );
}

/* ───────────── after ───────────── */

const SEVEN27: { d: string; ok: number; n: number; why: [string, string][] }[] = [
  { d: "Integration", ok: 9, n: 15, why: [["读漏", "没注意工具有副作用"], ["读漏", "没注意多租户"], ["不会", "检索架构选错"], ["不会", "什么时候全放进上下文"], ["带跑", "选了在 prompt 里叮嘱"], ["读漏", "没看到预算上限"]] },
  { d: "Solution Design", ok: 9, n: 13, why: [["不会", "分不清 workflow 和 agent"], ["读漏", "漏看了不可逆"], ["带跑", "选了换更大的模型"], ["读漏", "没圈出部署面"]] },
  { d: "Evaluation", ok: 8, n: 12, why: [["不会", "不知道要测波动"], ["带跑", "选了模型自己说有把握"], ["读漏", "没看到评委没校准"], ["不会", "分不清评估维度"]] },
  { d: "Governance", ok: 9, n: 11, why: [["读漏", "没看到不可信内容"], ["带跑", "选了事后看日志"]] },
  { d: "Models & Context", ok: 7, n: 9, why: [["不会", "缓存顺序记反"], ["带跑", "选了调个参数"]] },
  { d: "Dev Productivity", ok: 4, n: 6, why: [["不会", "权限模式记混"], ["读漏", "没看到在生产环境"]] },
  { d: "Stakeholder", ok: 2, n: 4, why: [["读漏", "没找出做不到的承诺"], ["带跑", "选了最完整的那个"]] }
];
const WHY27: Record<string, string> = { 不会: "sky", 读漏: "sunshine", 带跑: "bubblegum" };
function AfterSlide() {
  const step = useStep("after");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [i, setI] = useFocus(step, at(step, 2) === 1 ? 6 : 0);
  const split = (mine ?? (isClassroom && step < 1 ? 0 : 1)) === 1;
  const c = SEVEN27[i];
  return (
    <Frame slideId="after" eyebrow="讲解 · 考完以后" title="考完，别只看总分">
      <Pills label="怎么看" value={split ? 1 : 0} onPick={setMine} options={[{ id: 0, text: "只看总分" }, { id: 1, text: "分七格看" }]} />
      {split ? <div className="seven27"><div className="cells27">{SEVEN27.map((x, k) => { const p = Math.round((x.ok / x.n) * 100); return <button key={x.d} type="button" aria-pressed={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}><small>{x.d}</small><b>{x.ok}/{x.n}</b><span>{p}%</span><i style={{ width: `${p}%` }} /></button>; })}</div>
        <ul key={i} className="rise">{c.why.map(([k, t]) => <li key={t} className={`tone-${WHY27[k]}`}><b>{k}</b>{t}</li>)}</ul></div>
        : <div className="total27 rise"><strong>69%</strong><p>哪儿有问题？看不出来</p></div>}
      <p className={`foot-line ${split ? "" : "hid"}`}>只有 4 题的那格，晃一题就差 25 个点</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="时间，花在拿得到分的题上" today="找二十分钟，照这四招做十道没做过的题"
    cards={[{ tone: "sky", name: "先看问什么", text: "再圈出决定性的约束", icon: "eye" }, { tone: "coral", name: "划掉", text: "看着在干活，却没打在要害上的", icon: "cross" }, { tone: "sunshine", name: "标记", text: "拿不准，先选一个，往下走", icon: "flag" }]}
    links={[{ href: "https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/certificate-quiz", title: "Deploying Claude Enterprise with confidence", note: "官方课程测验 · 约 10 分钟，讲团队落地，不是认证考题" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ClockSlide key="clock" />, <MovesSlide key="moves" />, <WorkedSlide key="worked" />, <MultiSlide key="multi" />, <CheckSlide key="check" />,
  <PracticeSlide key="practice" />, <AfterSlide key="after" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
