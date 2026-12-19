import { type CSSProperties, useEffect, useState } from "react";

import { type Case, CaseBoard, CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 7 · 选模型档位. One slide per narration section, same ids and order.

const Gem = ({ size, tone }: { size: number; tone: string }) => <span className={`gem tone-${tone}`} style={{ "--s": `${size}px` } as CSSProperties} aria-hidden><i /><i /><i /></span>;

const WelcomeSlide = () => (
  <Cover title={<>这一次，<br />用哪一档？</>} lead="下课的时候，给你一个场景，你能选好档位，还说得出别的为什么不行。" chips={["拖一拖延迟", "给四个场景选档位"]}
    orbit={[{ text: "延迟" }, { text: "成本" }, { text: "质量" }, { text: "分流" }, { text: "兜底" }, { text: "账单" }]}>
    <div className="gem-row"><div><Gem size={64} tone="mint" /><b>轻</b></div><div><Gem size={100} tone="sky" /><b>中</b></div><div><Gem size={140} tone="coral" /><b>强</b></div></div>
  </Cover>
);

/* ───────────── tiers ───────────── */

const TIERS = [
  { name: "轻档", en: "Haiku 这一档", tone: "mint", size: 130, bars: [92, 94, 52], text: "分类、抽取、大批量的活" },
  { name: "中档", en: "Sonnet 这一档", tone: "sky", size: 190, bars: [66, 64, 76], text: "大多数日常任务，又快又够用" },
  { name: "强档", en: "Opus 这一档", tone: "coral", size: 250, bars: [34, 32, 96], text: "复杂推理，错了很疼的活" }
];
function TiersSlide() {
  const step = useStep("tiers");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? (step === 0 ? 2 : step === 1 ? 1 : 0) : 1);
  const t = TIERS[now];
  return (
    <Frame slideId="tiers" eyebrow="讲解 · 三件事换来换去" title="大一点更聪明，小一点更快更省" tone="night">
      <div className="tier-lab">
        <div className="gem-stage"><Gem size={t.size} tone={t.tone} /></div>
        <div className="tier-side">
          <Pills label="档位" value={now} onPick={pick} options={TIERS.map((x, i) => ({ id: i, text: x.name }))} />
          <p className="tier-name"><b>{t.name}</b>{t.en}</p>
          {["快不快", "省不省", "强不强"].map((l, i) => <div key={l} className="meter7"><span>{l}</span><i><em style={{ width: `${t.bars[i]}%` }} className={`m${i}`} /></i></div>)}
          <p className="tier-fit">{t.text}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── tightest ───────────── */

const ROPES = [
  { word: "成本", icon: "money", tone: "sunshine", stem: "“每天 300 万次调用，预算有上限。”", not: "用强档：任务简单，钱花得不值" },
  { word: "延迟", icon: "clock", tone: "sky", stem: "“用户在输入框里，等着建议弹出来。”", not: "用强档：等不起" },
  { word: "质量", icon: "eye", tone: "coral", stem: "“审并购合同里的责任条款。”", not: "用轻档：漏一条，赔得更多" }
];
function TightestSlide() {
  const step = useStep("tightest");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom && step >= 1 ? [0, 1, 2] : [])])];
  return (
    <Frame slideId="tightest" eyebrow="讲解 · 怎么选" title="先找绷得最紧的那根">
      <div className="ropes">{ROPES.map((r, i) => { const on = open.includes(i); return (
        <button key={r.word} type="button" aria-pressed={on} className={`rope tone-${r.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}>
          <b>{r.stem}</b>
          <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden><path d={on ? "M0 20H300" : "M0 12Q150 56 300 12"} /></svg>
          <span>{on ? <><Icon name={r.icon} />{r.word}最紧</> : "哪条最紧？"}</span>
        </button>); })}</div>
      <div className={`nots ${show(step, 3)}`}>{ROPES.map((r) => <p key={r.word}><Icon name="cross" />{r.not}</p>)}</div>
    </Frame>
  );
}

/* ───────────── typing ───────────── */

const CODE = "total = sum(item.price for item in cart)";
function TypingSlide() {
  const step = useStep("typing");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const wait = mine ?? (isClassroom ? (step >= 1 ? 18 : 2) : 2);
  const [typed, setTyped] = useState(8);
  useEffect(() => { setTyped(8); const id = setInterval(() => setTyped((n) => Math.min(n + 1, CODE.length)), 70); return () => clearInterval(id); }, [wait, step]);
  const came = typed >= 8 + wait * 1.6 || typed >= CODE.length;
  const late = wait >= 14;
  return (
    <Frame slideId="typing" eyebrow="讲解 · 重要，不等于最紧" title="同一条建议，晚来一会儿" tone="night">
      <div className="editor"><p className="ed-bar"><i /><i /><i />cart.py</p>
        <p className="ed-line"><span>{CODE.slice(0, typed)}</span>{came && !late && typed < CODE.length && <em>{CODE.slice(typed)}</em>}<b /></p>
        <div className={`tip7 ${came ? "in" : ""} ${late ? "late" : ""}`}><Icon name="bolt" /><span>{CODE.slice(0, 22)}…</span><b>{late ? "建议来了，人已经打完了" : "建议来了，按一下就补全"}</b></div></div>
      <div className="two push7"><Slide label="建议多久才来" min={2} max={20} value={wait} onChange={setMine} ends={["马上", "要等一会儿"]} /><p className={`verdict7 ${late ? "bad" : ""}`}>{late ? "再准也白搭" : "刚好接上"}</p></div>
      <p className={`foot-line ${show(step, 3)}`}>三条都重要，最紧的只有一条</p>
    </Frame>
  );
}

/* ───────────── routing ───────────── */

const HARD = [3, 7];
const MODES7 = [{ text: "全用强档", bill: 100, note: "都答对了，可是很贵" }, { text: "分流", bill: 34, note: "省下来了，有个难题送错了" }, { text: "分流 + 兜底", bill: 42, note: "多花一点，救回了那个难题" }];
function RoutingSlide() {
  const step = useStep("routing");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? Math.max(0, Math.min(step - 1, 2)) : 2);
  const up = (i: number) => now === 0 || i === 3 || (now === 2 && i === 7);
  return (
    <Frame slideId="routing" eyebrow="讲解 · 几个档位一起上" title="十个问题，八个是“年假怎么请”">
      <Pills label="怎么分" value={now} onPick={pick} options={MODES7.map((m, i) => ({ id: i, text: m.text }))} />
      <div className="flow7">
        <div className="lane7 top"><b>强档</b>{Array.from({ length: 10 }, (_, i) => <i key={i} className={`${up(i) ? "here" : ""} ${HARD.includes(i) ? "hard" : ""} ${now === 2 && i === 7 ? "saved" : ""}`}>{HARD.includes(i) ? "难" : "易"}</i>)}</div>
        <div className="lane7 low"><b>轻档</b>{Array.from({ length: 10 }, (_, i) => <i key={i} className={`${!up(i) ? "here" : ""} ${HARD.includes(i) ? "hard lost" : ""}`}>{HARD.includes(i) ? "难" : "易"}</i>)}</div>
      </div>
      <div className="bill7"><span>账单</span><i><em style={{ width: `${MODES7[now].bill}%` }} /></i><b aria-live="polite">{MODES7[now].note}</b></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="有一类问题，老被看错" practiceId="router-fix"
    question={inLang("要查好几份政策的问题，总被送去轻档。怎么改？", "Questions that span several policies keep going to the light tier. How do you fix it?")}
    options={[
      { label: inLang("全部换回最强档，一了百了", "Move everything back to the strongest tier"), outcome: "wrong:all" },
      { label: inLang("这类问题不回答了", "Stop answering this kind of question"), outcome: "wrong:off" },
      { label: inLang("没把握就往上送，再补分流规则", "Escalate unsure answers and add a routing rule"), outcome: "correct" }
    ]}
    rightNote="对，哪儿漏，补哪儿" retryNote="只有这一类错了，别的都好好的">
    <div className="policies rise">{["年假", "病假", "调岗"].map((p, i) => <span key={p} style={{ "--i": i } as CSSProperties}><Icon name="doc" />{p}政策</span>)}</div>
    <p className="quote">“我刚调岗，还在休病假，年假怎么算？”</p>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const SCENES = [
  { icon: "mail", name: "夜里分 50 万封邮件", tight: "成本", tier: ["轻"], not: "强档：量太大，钱不值" }, { icon: "doc", name: "审 80 页合同", tight: "质量", tier: ["强"], not: "轻档：漏一条，赔得更多" },
  { icon: "chat", name: "客服聊天", tight: "三条都要顾", tier: ["轻", "强"], not: "只用一档：不是太贵，就是答不好" }, { icon: "search", name: "研究 agent", tight: "成本和质量", tier: ["强", "轻", "轻", "轻"], not: "全用强档：摘要又多又机械" }
];
const SIZE: Record<string, [number, string]> = { 轻: [66, "mint"], 强: [130, "coral"] };
function DemoSlide() {
  const step = useStep("demo");
  const [now, pick] = useFocus(step, Math.min(at(step, 0), 3));
  const s = SCENES[now];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="选一个，再补半句" compact>
      <div className="scene-tabs">{SCENES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === now} className={i === now ? "on" : ""} onClick={() => pick(i)}><Icon name={x.icon} />{x.name}</button>)}</div>
      <div className="scene7" key={now}>
        <div className="tight7"><small>最紧的是</small><b>{s.tight}</b></div>
        <div className="tier7">{s.tier.map((t, i) => <span key={i} className="pop"><Gem size={SIZE[t][0]} tone={SIZE[t][1]} /><b>{t}档</b></span>)}</div>
      </div>
      <p className="half"><Icon name="cross" /><small>为什么不是别的</small>{s.not}</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const TIGHT = ["延迟", "成本", "质量", "延迟和质量"];
const CASES: Case[] = [
  { id: "bank", icon: "money", tone: "sky", title: "银行 App 理财问答", facts: ["监管要求回答准确", "用户正在屏幕前等"], why: "准是底线，快也要顾：档位够强，再用缓存和短一点的上下文省时间。",
    asks: [{ id: "t", text: "哪条最紧？", options: TIGHT, answer: 3, wrong: "tight" }, { id: "m", text: "怎么用档位？", options: ["轻档，越快越好", "够强的档，加缓存提速", "强档，慢就慢点"], answer: 1, wrong: "tier" }] },
  { id: "log", icon: "chart", tone: "mint", title: "每天 10 万条日志做摘要", facts: ["内部看，错一两条没关系", "第二天早上才有人看"], why: "没人等，活儿简单，量又大。强档做得了，可是不值。",
    asks: [{ id: "t", text: "哪条最紧？", options: TIGHT, answer: 1, wrong: "tight" }, { id: "m", text: "怎么用档位？", options: ["轻档，夜里批量跑", "强档，反正没人等", "中档加强档，各跑一遍"], answer: 0, wrong: "tier" }] },
  { id: "code", icon: "code", tone: "coral", title: "代码迁移 agent", facts: ["要改几百个文件", "跑几个小时", "改错会弄坏系统"], why: "规划错一步，后面几百个文件跟着错。机械修改量大，轻一点就够。",
    asks: [{ id: "t", text: "哪条最紧？", options: TIGHT, answer: 2, wrong: "tight" }, { id: "m", text: "怎么用档位？", options: ["全用轻档，改得多", "全用强档，一视同仁", "规划用强档，机械修改用轻档"], answer: 2, wrong: "tier" }] },
  { id: "talk", icon: "chat", tone: "bubblegum", title: "客服对话实时翻译", facts: ["两边的人都在等下一句", "每天几万句"], why: "两边干等着，对话就断了。强档译得更细，可慢得没法聊。",
    asks: [{ id: "t", text: "哪条最紧？", options: TIGHT, answer: 0, wrong: "tight" }, { id: "m", text: "怎么用档位？", options: ["强档，每句都精雕细琢", "又快又轻的档", "攒一小时再一起翻"], answer: 1, wrong: "tier" }] }
];
const PracticeSlide = () => <Frame slideId="practice" eyebrow="你来做" title="四个场景，你来选档位" compact><CaseBoard practiceId="pick-tier" cases={CASES} doneText="四个都选好了" /></Frame>;

/* ───────────── traps ───────────── */

const CALLS = [100, 1000, 10000, 100000, 1000000, 3000000];
const cn = (n: number) => (n >= 10000 ? `${n / 10000} 万` : `${n}`);
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? (isClassroom ? (step >= 1 ? 5 : 0) : 0);
  return (
    <Frame slideId="traps" eyebrow="讲解 · 考场读法" title="每次只差一分钱">
      <div className="multiply"><p><small>每次差</small><b>1 分钱</b></p><i>×</i><p><small>每天</small><b>{cn(CALLS[k])} 次</b></p><i>=</i><p className={`sum7 k${k}`} key={k}><small>每天差</small><b>{cn(CALLS[k] / 100)} 块</b></p></div>
      <Slide label="把每天的次数往右拖" min={0} max={5} value={k} onChange={setMine} ends={["100 次", "300 万次"]} />
      <div className={`three opts7 ${show(step, 3)}`}><p>全用最强</p><p>全用最便宜</p><p className="yes"><Icon name="check" />按难度分流，加兜底</p></div>
    </Frame>
  );
}

const MAPLINKS = { matrix: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model", short: "https://www.youtube.com/watch?v=FWtxyIlkIGc" };
const WrapSlide = () => (
  <WrapPage title="哪条最紧，先顾哪条" today="找一个你们在用的 AI 功能，写一句：它最紧的是哪条？"
    cards={[{ tone: "sky", name: "找最紧", text: "它一断，功能就白做", icon: "clock" }, { tone: "mint", name: "混着用", text: "分流省钱，兜底救急", icon: "team" }, { tone: "coral", name: "补半句", text: "别的档位为什么不行", icon: "cross" }]}
    links={[{ href: MAPLINKS.matrix, title: "Choosing the right model", note: "官方文档 · 看 “Model selection matrix”" }, { href: MAPLINKS.short, title: "When to use what model", note: "视频 · 不到 5 分钟，先定底线再比价" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <TiersSlide key="tiers" />, <TightestSlide key="tightest" />, <TypingSlide key="typing" />, <RoutingSlide key="routing" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
