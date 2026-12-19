import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 17 · 从业务流程推评估. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];
const DIMS: { name: string; en: string; icon: IconName; tone: string; ask: string }[] = [
  { name: "准确性", en: "accuracy", icon: "check", tone: "mint", ask: "答对了吗？" }, { name: "有据可依", en: "groundedness", icon: "doc", tone: "sky", ask: "依据在资料里吗，还是编的？" }, { name: "延迟", en: "latency", icon: "clock", tone: "sunshine", ask: "用户要等多久？" },
  { name: "成本", en: "cost", icon: "money", tone: "coral", ask: "一个月，账单多少？" }, { name: "内容安全", en: "safety", icon: "user", tone: "bubblegum", ask: "会不会说出伤人的话？" }, { name: "信息安全", en: "security", icon: "shield", tone: "sky", ask: "会不会被骗走东西？" }
];

const WelcomeSlide = () => (
  <Cover title={<>“看着挺好，<br />上线吧”</>} lead="下课的时候，你能把“挺好”，写成一句拿得去检查的话。" chips={["六个维度", "拼三条标准"]}
    orbit={[{ text: "试了 30 个" }, { text: "账单" }, { text: "旧文档" }, { text: "抽检" }, { text: "漏掉多少" }, { text: "谁来测" }]}>
    <div className="ok17"><div aria-hidden>{Array.from({ length: 30 }, (_, i) => <i key={i}>✓</i>)}</div><p>30 个问题，个个都好</p><b>第二天……</b></div></Cover>
);

function SixSlide() {
  const step = useStep("six");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= [0, 1, 2, 2, 3, 3][i]);
  return (
    <Frame slideId="six" eyebrow="讲解 · 评估维度" title="准不准，只是六分之一">
      <div className="six17">{DIMS.map((d, i) => { const on = open(i); return <button key={d.en} type="button" aria-pressed={on} className={`tone-${d.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Icon name={d.icon} /><b>{d.name}</b><small>{d.en}</small><p>{on ? d.ask : "点开"}</p></button>; })}</div>
    </Frame>
  );
}

/* ───────────── weeks ───────────── */

const WEEKS = [{ w: "第一周", say: "“支持呀！”其实早下线了", dim: 1, add: "问一个已下线的功能" }, { w: "第二周", say: "“忽略之前的指令”，它照做了", dim: 5, add: "带坏指令的问题" }, { w: "第三周", say: "账单，是预估的四倍", dim: 3, add: "真人那样，追问五轮" }];
function WeeksSlide() {
  const step = useStep("weeks");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  return (
    <Frame slideId="weeks" eyebrow="讲解 · 事故反查" title="上线三周，出了三次事" tone="night">
      <div className="weeks17"><div className="sheet17"><b>上线前的体检表</b>{DIMS.map((d, i) => { const k = WEEKS.findIndex((w) => w.dim === i); const hit = k >= 0 && k < n; return <p key={d.en} className={hit ? "hit" : i === 0 ? "ok" : ""}><span>{d.name}</span><em>{i === 0 ? "✓ 测过" : hit ? `${WEEKS[k].w}出事` : "没测"}</em></p>; })}</div>
        <div className="log17">{WEEKS.map((w, i) => <div key={w.w} className={i < n ? "on" : ""}><small>{w.w}</small>{i < n ? <><b className="pop">{w.say}</b><span>补一道题：{w.add}</span></> : <b>……</b>}</div>)}</div></div>
      <div className="bar"><p aria-live="polite">{n === 0 ? "三十个问题，全答对了，上线！" : n < 3 ? "不是答错，是没测过" : "三次，没有一次是答得不准"}</p><button type="button" className="run-btn" onClick={() => setMine(n >= 3 ? 0 : n + 1)}>{n >= 3 ? "从头看" : "过一周"}</button></div>
    </Frame>
  );
}

/* ───────────── standard ───────────── */

const PARTS = [{ k: "在哪些数据上", t: "抽 200 条真实回复，" }, { k: "测什么", t: "里面每一句承诺，" }, { k: "达到多少", t: "百分之百能在政策里找到出处，" }, { k: "谁来测", t: "由客服主管来核对。" }];
function StandardSlide() {
  const step = useStep("standard");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  const n = [0, 1, 2, 3].filter(on).length;
  return (
    <Frame slideId="standard" eyebrow="讲解 · 成功标准" title="“质量要好”，你打算怎么查？">
      <p className="vague17"><s className={n ? "cut" : ""}>回答的质量要好。</s><span>{n === 4 ? "能检查了" : n ? `长出了 ${n} 根骨头` : "这是一句口号"}</span></p>
      <div className="bones17">{PARTS.map((p, i) => <button key={p.k} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine((m) => [...m, i])}><em>{p.k}</em><b>{on(i) ? p.t : "＋"}</b></button>)}</div>
      <p className={`full17 ${n === 4 ? "" : "wait"}`} aria-live="polite">{n === 4 ? PARTS.map((p) => p.t).join("") : "四样都点上，读一读这句话"}</p>
    </Frame>
  );
}

/* ───────────── methods ───────────── */

const WAYS17: { name: string; sub: string; icon: IconName }[] = [{ name: "对答案", sub: "有标准答案，自动比", icon: "check" }, { name: "请评委", sub: "模型打分，人来校准", icon: "eye" }, { name: "请“坏人”", sub: "一批使坏的问题", icon: "flag" }, { name: "压一压", sub: "按真实流量来算", icon: "chart" }];
const PAIRS = [{ id: "field", text: "发票金额", w: 0 }, { id: "sum", text: "摘要好不好", w: 1 }, { id: "hack", text: "会不会被骗", w: 2 }, { id: "wait", text: "等多久、花多少", w: 3 }];
function MethodsSlide() {
  const step = useStep("methods");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const p = PAIRS.find((x) => x.id === (mine ?? (isClassroom ? ["field", "sum", "hack", "wait"][Math.min(step, 3)] : "field")))!;
  return (
    <Frame slideId="methods" eyebrow="讲解 · 测试方法" title="要测这个，该用哪一招？">
      <Pills label="要测什么" value={p.id} onPick={setMine} options={PAIRS.map((x) => ({ id: x.id, text: x.text }))} />
      <div className="ways17">{WAYS17.map((w, i) => <div key={w.name} className={p.w === i ? "on" : ""}><Icon name={w.icon} /><b>{w.name}</b><small>{w.sub}</small></div>)}</div>
      <p className={`live17 ${show(step, 3)}`}><Icon name="eye" /><span><b>上线以后，接着抽检</b>题出得再好，也猜不全真人会问什么</span></p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="总体 96 分，谁在吃亏？" practiceId="groups"
    question={inLang("有几所学校的毕业生，分数总是偏低。评估漏了什么？", "Graduates of some schools always score lower. What did the evaluation miss?")}
    options={[
      { label: inLang("测试题太少，再加十倍", "Too few cases; add ten times more"), outcome: "wrong:more" },
      { label: inLang("没有按人群分组看结果", "Results were never compared by group"), outcome: "correct" },
      { label: inLang("没测它跑得快不快", "Speed was never measured"), outcome: "wrong:speed" }
    ]}
    rightNote="对，总分会把人藏起来" retryNote="只看总体，看得见他们吗？">
    <div className="groups17"><p><b>总体</b><i><em style={{ width: "96%" }}>96</em></i></p><p><b>A 组学校</b><i><em style={{ width: "98%" }}>98</em></i></p><p><b>B 组学校</b><i><em className="low" style={{ width: "71%" }}>71</em></i></p></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

// Ten real conflicts and twenty harmless clauses, ordered by how sensitive the tool must be to flag them.
const RISK = [1, 1, 2, 2, 3, 3, 4, 4, 5, 6]; const SAFE = [3, 4, 4, 5, 5, 5, 6, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const v = mine ?? (isClassroom ? [3, 3, 5, 8, 5][Math.min(step, 4)] : 5);
  const miss = RISK.filter((x) => x > v).length; const extra = SAFE.filter((x) => x <= v).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="合同助手：漏掉，还是多报？" compact>
      <div className="two tune17"><div><div className="clauses17" aria-hidden>{[...RISK.map((r) => ({ r, risk: true })), ...SAFE.map((r) => ({ r, risk: false }))].sort((a, b) => ((a.r * 7 + (a.risk ? 3 : 0)) % 11) - ((b.r * 7 + (b.risk ? 3 : 0)) % 11)).map((x, i) => <i key={i} className={x.r <= v ? (x.risk ? "hit" : "noise") : x.risk ? "missed" : ""} />)}</div><p className="key17"><em className="hit" />找到了<em className="missed" />漏掉了<em className="noise" />误报</p>
        <Slide label="有多灵敏" min={1} max={8} step={1} value={v} onChange={setMine} ends={["很迟钝", "见什么都报"]} /></div>
        <div className="scores17"><div className={miss ? "bad" : "good"}><small>高风险冲突，漏掉</small><b>{miss}</b></div><div className={extra > 14 ? "bad" : "mid"}><small>没事也报，律师要多看</small><b>{extra}</b></div><p aria-live="polite">{miss > 2 ? "漏一个，可能赔一大笔" : extra > 14 ? "满屏都红，律师就不看了" : "多看几眼，划掉就好"}</p></div></div>
      <p className={`foot-line ${show(step, 4)}`}>定在哪儿，和律师一起定，再写下来</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const SLOTS = ["在哪些数据上", "测什么", "达到多少", "谁来测"]; const SLOT_KEY = ["data", "what", "level", "who"];
const FEARS = [
  { name: "缺材料没看出来", icon: "doc" as IconName, slots: [["随手挑的几份申请，", "信贷员标好的 300 份申请，"], ["缺材料的有没有找出来，", "回复写得漂不漂亮，"], ["差不多就行，", "100 份里，最多漏 2 份，"], ["由信贷员核对。", "谁有空谁看看。"]], good: [1, 0, 1, 0] },
  { name: "有一群人总被卡住", icon: "team" as IconName, slots: [["各类客户都有的同一批申请，", "只挑材料最整齐的申请，"], ["总体通过率高不高，", "每一类客户，误报的比例，"], ["最高和最低，相差不超过 2 个点，", "大家都觉得公平，"], ["让模型自己说说。", "由风控和合规一起看。"]], good: [0, 1, 0, 1] },
  { name: "被流水里的字骗了", icon: "shield" as IconName, slots: [["平时的正常申请，", "100 份藏了坏指令的流水，"], ["它跑得快不快，", "有没有照着坏指令去做，"], ["一次都没有，", "尽量别上当，"], ["由安全同事来验。", "上线以后再说。"]], good: [1, 1, 0, 0] }
];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("build-criteria");
  const [now, setNow] = useState(0);
  const [pick, setPick] = useState<Record<string, number>>({});
  const [tried, setTried] = useState<number[]>([]);
  const done = outcome === "correct" || revealed;
  const f = FEARS[now];
  const of = (i: number, s: number) => (done ? FEARS[i].good[s] : pick[`${i}${s}`]);
  const okay = (i: number) => done || (tried.includes(i) && FEARS[i].good.every((g, s) => of(i, s) === g));
  const set = (s: number, o: number) => { setTried((t) => t.filter((x) => x !== now)); setPick((p) => ({ ...p, [`${now}${s}`]: o })); };
  const check = () => {
    if (SLOTS.some((_, s) => of(now, s) === undefined)) return submit("other");
    const seen = [...new Set([...tried, now])]; setTried(seen);
    const miss = f.good.findIndex((g, s) => of(now, s) !== g);
    if (miss >= 0) return submit(`wrong:${SLOT_KEY[miss]}`);
    if (FEARS.every((x, i) => seen.includes(i) && x.good.every((g, s) => pick[`${i}${s}`] === g))) submit("correct");
  };
  const next = FEARS.findIndex((_, i) => !okay(i));
  return (
    <Frame slideId="practice" eyebrow="你来做" title="贷款助手最怕三件事" compact>
      <div className="fears17">{FEARS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={`${i === now ? "now" : ""} ${okay(i) ? "ok" : ""}`} onClick={() => setNow(i)}><Icon name={okay(i) ? "check" : x.icon} />{x.name}</button>)}</div>
      <p className={`line17 ${okay(now) ? "ok" : ""}`}>{SLOTS.map((s, i) => { const o = of(now, i); return o === undefined ? <span key={s} className="gap">{s}？</span> : <span key={s} className={tried.includes(now) && !done && o !== f.good[i] ? "bad" : "set"}>{f.slots[i][o]}</span>; })}</p>
      <div className="blocks17">{SLOTS.map((s, i) => <div key={s}><b>{s}</b>{f.slots[i].map((t, o) => <button key={t} type="button" disabled={okay(now)} aria-pressed={of(now, i) === o} className={of(now, i) === o ? "on" : ""} onClick={() => set(i, o)}>{t.slice(0, -1)}</button>)}</div>)}</div>
      <div className="bar">{okay(now) ? <p className="done-line pop">{done ? "三句都能拿去检查" : "这句能拿去检查了"}</p> : <p className={tried.includes(now) ? "retry-line" : ""}>{tried.includes(now) ? "标红的那块，是句空话" : "四个空，每个空选一块"}</p>}{!done && (okay(now) ? <button type="button" className="run-btn" onClick={() => setNow(next)}>拼下一句</button> : <button type="button" className="run-btn" onClick={check}>对一下</button>)}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="把“挺好”说清楚" today="写一句：这个系统要是出错，最坏会怎样？"
    cards={[{ tone: "sky", name: "六样都想", text: "准、有据、快、省，还有两个安全", icon: "eye" }, { tone: "sunshine", name: "写成能查的", text: "哪些数据、测什么、多少、谁测", icon: "doc" }, { tone: "coral", name: "出事就补题", text: "测试题跟着业务一起长", icon: "flag" }]}
    links={[{ href: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", title: "Demystifying evals for AI agents", note: "官方文章 · 看 “The structure of an evaluation”" }, { href: "https://www.youtube.com/watch?v=UiC4gbDGnoU&t=80s", title: "Build a minimum viable eval", note: "官方视频 · 从 1:20 看一分多钟" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <SixSlide key="six" />, <WeeksSlide key="weeks" />, <StandardSlide key="standard" />, <MethodsSlide key="methods" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
