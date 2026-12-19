import { type CSSProperties, useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, Slide, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 28 · 先补哪一块. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WEIGHT28: [string, number][] = [["Integration", 21], ["Solution Design", 18], ["Evaluation", 17], ["Governance", 16], ["Models & Context", 13], ["Dev Productivity", 8], ["Stakeholder", 7]];

function WelcomeSlide() {
  const s = at(useStep("welcome"), 2);
  return (
    <Cover title={<>最低分那块，<br />先别急着冲</>} lead="先找漏得最凶的地方，再动手补。" chips={["一道乘法", "排今晚的时间"]}
      orbit={[{ text: "不会？" }, { text: "读漏了" }, { text: "先补谁？" }, { text: "只剩三小时" }, { text: "又选错这个" }, { text: "50%" }]}>
      <div className="hero28">{[["Stakeholder", 7, 50], ["Integration", 21, 58]].map(([n, w, p], i) => <div key={n} className={i ? "big" : "small"}><small>{n}</small><p aria-hidden>{Array.from({ length: i ? 7 : 2 }, (_, k) => <i key={k} style={{ animationDelay: `${k * 170}ms` }} />)}</p><b>答对 {p}%</b><span className={s >= 1 ? "" : "hid"}>占 {w}%</span></div>)}</div></Cover>
  );
}

/* ───────────── multiply ───────────── */

const GOT28: Record<string, number> = { Stakeholder: 50, Integration: 58, Evaluation: 62, "Solution Design": 70, Governance: 75, "Models & Context": 80, "Dev Productivity": 85 };
const ROWS28 = WEIGHT28.map(([d, w]) => ({ d, w, got: GOT28[d], loss: w * (100 - GOT28[d]) }));
function MultiplySlide() {
  const step = useStep("multiply");
  const [m, setM] = useFocus(step, at(step, 3) >= 1 ? 1 : 0);
  const rows = [...ROWS28].sort((a, b) => (m ? b.loss - a.loss : a.got - b.got));
  return (
    <Frame slideId="multiply" eyebrow="讲解 · 先补谁" title={m ? "占比 × 丢分，第一名换了" : "分最低的，排第一？"}>
      <Pills label="怎么排" value={m} onPick={setM} options={[{ id: 0, text: "按分最低排" }, { id: 1, text: "按占比 × 丢分排" }]} />
      <div className="rank28">{ROWS28.map((r) => { const k = rows.indexOf(r); return <div key={r.d} style={{ "--k": k } as CSSProperties} className={k === 0 ? "top" : ""}><em>{k + 1}</em><b>{r.d}</b><p><i style={{ width: `${m ? r.loss / 9 : r.got}%` }} /></p><span>{m ? `${r.w} × ${100 - r.got} = ${r.loss}` : `答对 ${r.got}%`}</span></div>; })}</div>
      <p className={`foot-line ${show(step, 3)}`}>{m ? "Stakeholder 分最低，却掉到了第五" : "切过去，看看第一名还是不是它"}</p>
    </Frame>
  );
}

/* ───────────── heaps ───────────── */

const HEAP28: { name: string; say: string; fix: string; tone: string; icon: IconName }[] = [{ name: "不会", say: "这个知识点，真的不知道", fix: "重听那一天，重做练习", tone: "sky", icon: "doc" }, { name: "读漏", say: "没看到决定性的约束", fix: "先写下约束，再选答案", tone: "sunshine", icon: "search" }, { name: "带跑", say: "被好看的选项拉走了", fix: "抄进清单，考前看一遍", tone: "bubblegum", icon: "flag" }];
const MISS28: [string, number][] = [["不知道零数据保留管不了驻留", 0], ["没注意工具会扣款", 1], ["选了在 prompt 里叮嘱", 2], ["分不清 compaction 和 context editing", 0], ["漏看了“多租户”三个字", 1], ["选了换更大的模型，觉得保险", 2]];
function HeapsSlide() {
  const step = useStep("heaps");
  const [open, setOpen] = useState<number[]>([]);
  const last = open[open.length - 1];
  const hot = last === undefined ? -1 : MISS28[last][1];
  return (
    <Frame slideId="heaps" eyebrow="讲解 · 错题三堆" title="错题分三堆，各补各的">
      <div className="three bins28">{HEAP28.map((h, i) => <div key={h.name} className={`tone-${h.tone} ${hot === i ? "hot" : ""}`}><Icon name={h.icon} /><b>{h.name}</b><span>{h.say}</span><p className={show(step, 1)}>{h.fix}</p></div>)}</div>
      <div className={`cards28 ${show(step, 2)}`}>{MISS28.map(([t, h], i) => <button key={t} type="button" aria-pressed={open.includes(i)} className={open.includes(i) ? `tone-${HEAP28[h].tone} open` : ""} onClick={() => setOpen([...open.filter((x) => x !== i), i])}>{open.includes(i) && <small className="pop">{HEAP28[h].name}</small>}<b>{t}</b></button>)}</div>
      <p className={`foot-line ${show(step, 2)}`} aria-live="polite">{last === undefined ? "点一张错题，看它进哪一堆" : open.length === 6 ? "六张里，只有两张是真的不会" : `${HEAP28[hot].name}：${HEAP28[hot].fix}`}</p>
    </Frame>
  );
}

/* ───────────── traps ───────────── */

const TRAP28: { name: string; icon: IconName; pro: string; con: string }[] = [{ name: "叮嘱模型", icon: "chat", pro: "简单，又不花钱", con: "叮嘱只是请求" }, { name: "换大模型", icon: "bolt", pro: "更强，听着更稳", con: "毛病不在模型" }, { name: "事后看日志", icon: "eye", pro: "听着很负责", con: "事情已经发生了" }, { name: "模型说有把握", icon: "check", pro: "像是有依据", con: "自信不是检查" }, { name: "调个参数", icon: "tool", pro: "看着在干活", con: "没打在要害上" }];
function TrapsSlide() {
  const step = useStep("traps");
  const [i, setI] = useFocus(step, [0, 2, 4][Math.min(at(step, 0), 2)]);
  const t = TRAP28[i];
  return (
    <Frame slideId="traps" eyebrow="讲解 · 干扰项" title="五种老长相，见到停一下">
      <div className="faces28">{TRAP28.map((x, k) => <button key={x.name} type="button" aria-pressed={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}><Icon name={x.icon} /><b>{x.name}</b></button>)}</div>
      <div className="two why28" key={i}><div className="ok rise"><small>看着对，因为</small><b>{t.pro}</b></div><div className="bad rise"><small>其实</small><b>{t.con}</b></div></div>
      <p className={`foot-line ${show(step, 2)}`}>多问一句，题目要的是不是硬控制？</p>
    </Frame>
  );
}

/* ───────────── split ───────────── */

function SplitSlide() {
  const step = useStep("split");
  const [h, setH] = useState(3);
  return (
    <Frame slideId="split" eyebrow="讲解 · 时间怎么分" title="一半，四分之一，四分之一">
      <div className="pie28">{["第一名", "第二名", "第三名"].map((n, i) => <div key={n} className={i && at(step, 1) < 1 ? "dim" : ""}><small>{n}</small><strong>{h * (i ? 15 : 30)}</strong><span>分钟</span></div>)}</div>
      <Slide label={`今天有 ${h} 小时`} min={1} max={6} value={h} onChange={setH} ends={["1 小时", "6 小时"]} />
      <p className={`foot-line ${show(step, 2)}`}>这几天，别开新资料。学过的用熟，更划算</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="三块，先补谁" practiceId="which-first"
    question={inLang("先算一算，再选", "Work it out, then choose")}
    options={[
      { label: inLang("先补 Dev Productivity", "Dev Productivity first"), outcome: "wrong:lowest" },
      { label: inLang("先补 Governance", "Governance first"), outcome: "correct" },
      { label: inLang("先补 Evaluation", "Evaluation first"), outcome: "wrong:favorite" }
    ]}
    rightNote="对，16 × 35 = 560，最大" retryNote="占比，乘上丢掉的分">
    <div className="score28">{[["Governance", 16, 65], ["Dev Productivity", 8, 40], ["Evaluation", 17, 80]].map(([n, w, g]) => <p key={n}><b>{n}</b><span>占 {w}%</span><span>答对 {g}%</span></p>)}</div>
  </CheckPage>
);

/* ───────────── practice ───────────── */

const MATE28: Record<string, number> = { Integration: 55, "Solution Design": 80, Evaluation: 65, Governance: 70, "Models & Context": 85, "Dev Productivity": 90, Stakeholder: 45 };
const TOP28 = ["Integration", "Evaluation", "Governance"];
const CUTS28 = ["60，60，60", "45，45，90", "90，45，45"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("plan-it");
  const [pick, setPick] = useState<string[]>([]);
  const [cut, setCut] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const chosen = done ? TOP28 : pick;
  const tap = (d: string) => { setNote(""); setPick(pick.includes(d) ? pick.filter((x) => x !== d) : pick.length < 3 ? [...pick, d] : pick); };
  const check = () => {
    if (pick.length < 3 || cut === null) { setNote(pick.length < 3 ? "还没点满三块" : "还没分时间"); return submit("other"); }
    const off = pick.find((d) => !TOP28.includes(d));
    if (off) { const w = WEIGHT28.find(([d]) => d === off)![1]; setNote(`${off}，${w} × ${100 - MATE28[off]}，只有 ${w * (100 - MATE28[off])}`); return submit("wrong:pick"); }
    if (cut !== 2) { setNote("前三块对了，时间再分一分"); return submit("wrong:time"); }
    submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做 · 假设有位同学考成这样" title="今晚三小时，怎么排" compact>
      <div className="mate28">{WEIGHT28.map(([d, w]) => { const k = chosen.includes(d); return <button key={d} type="button" aria-pressed={k} disabled={done} className={k ? (done ? "ok" : "on") : ""} onClick={() => tap(d)}><b>{d}</b><p><span>占 {w}%</span><span>答对 {MATE28[d]}%</span></p>{done && <em className="pop">{w} × {100 - MATE28[d]} = {w * (100 - MATE28[d])}</em>}</button>; })}
        <div className="cut28"><small>三小时，按名次分（分钟）</small><div>{CUTS28.map((c, i) => <button key={c} type="button" aria-pressed={done ? i === 2 : cut === i} disabled={done} className={(done ? i === 2 : cut === i) ? "on" : ""} onClick={() => { setNote(""); setCut(i); }}>{c}</button>)}</div></div></div>
      <div className="bar">{done ? <p className="done-line pop">先补漏得最多的，再补下两块</p> : note ? <p className="retry-line">{note}</p> : <p>点出前三块，再分时间</p>}{!done && <button type="button" className="run-btn" onClick={check}>检查</button>}</div>
    </Frame>
  );
}

/* ───────────── mine ───────────── */

function MineSlide() {
  const { isClassroom } = useLesson();
  const step = useStep("mine");
  const [v, setV] = useState<number[]>(WEIGHT28.map(() => 70));
  const top = WEIGHT28.map(([d, w], i) => ({ d, w, loss: w * (100 - v[i]) })).sort((a, b) => b.loss - a.loss || b.w - a.w).slice(0, 3);
  return (
    <Frame slideId="mine" eyebrow="你来做 · 你的七格" title="拖一拖，看先补谁" compact>
      <div className="mine28"><div className="sl28">{WEIGHT28.map(([d, w], i) => <label key={d}><b>{d}</b><small>占 {w}%</small><input type="range" min={0} max={100} step={5} value={v[i]} aria-label={`${d} 答对率`} style={{ "--p": `${v[i]}%` } as CSSProperties} onChange={(e) => setV(v.map((x, k) => (k === i ? Number(e.target.value) : x)))} /><span>{v[i]}%</span></label>)}</div>
        <div className={`top28 ${isClassroom && step < 1 ? "dim" : ""}`} aria-live="polite"><small>先补这三块</small>{top.map((t, i) => <p key={t.d} className={i ? "" : "first"}><em>{i + 1}</em><b>{t.d}</b><span>{t.loss}</span></p>)}</div></div>
      <p className="foot-line">还没有成绩？先按感觉拖</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先堵漏得最凶的那个口" today="把手上的错题分成三堆，数一数哪堆最多"
    cards={[{ tone: "sky", name: "先补谁", text: "占比 × 丢分，从大到小", icon: "chart" }, { tone: "sunshine", name: "怎么补", text: "不会、读漏、带跑，三种补法", icon: "doc" }, { tone: "mint", name: "补多久", text: "一半给第一名", icon: "clock" }]}
    links={[{ href: "https://www.anthropic.com/engineering/building-effective-agents", title: "Building effective agents", note: "官方文章 · 约 10 分钟，方案总选得太重，重读 “Summary”" }, { href: "https://platform.claude.com/docs/en/about-claude/pricing", title: "Pricing", note: "官方文档 · 约 10 分钟，看 “Cost optimization strategies”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <MultiplySlide key="multiply" />, <HeapsSlide key="heaps" />, <TrapsSlide key="traps" />, <SplitSlide key="split" />, <CheckSlide key="check" />,
  <PracticeSlide key="practice" />, <MineSlide key="mine" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
