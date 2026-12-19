import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 8 · 诊断 system prompt. One slide per narration section, same ids and order.

/** A question from a person and the assistant's answer, coloured by how it went. */
const Talk = ({ q, a, look }: { q: string; a: string; look: "good" | "bad" | "idle" }) => <div className={`talk8 ${look}`}><p className="q8">{q}</p><p className="a8" key={a}>{look !== "idle" && <Icon name={look === "good" ? "check" : "cross"} />}{a}</p></div>;

const WelcomeSlide = () => (
  <Cover title={<>它听不懂？<br />你没说清</>} lead="下课的时候，你能看出一份 system prompt 病在哪儿，还能开出对的方子。" chips={["拧一拧松紧", "重写 HR 助手"]}
    orbit={[{ text: "范围" }, { text: "理由" }, { text: "few-shot" }, { text: "thinking" }, { text: "schema" }, { text: "补丁" }]}>
    <div className="cover-sheet"><small>岗位说明书</small><p>你负责什么</p><p>管不了的怎么办</p><p className="marker-row"><span className="marker">为什么这么定</span></p></div>
  </Cover>
);

/* ───────────── ills ───────────── */

const DIAL = [
  { name: "太松", rule: "“你是友好的助手，帮用户解决问题。”", a: [["它每年要 120 元。", 1], ["年费嘛，每年 120 元。", 1], ["我觉得可以买这只……", 0]] },
  { name: "刚刚好", rule: "“你负责信用卡。投资的事不答，因为我们没有顾问资质。”", a: [["每年 120 元，刷满 6 笔免。", 1], ["您说的是年费，120 元。", 1], ["投资我帮不上，信用卡的事可以问我。", 1]] },
  { name: "太紧", rule: "“只许回答下面 12 个问题。”", a: [["每年 120 元，刷满 6 笔免。", 1], ["抱歉，我不能回答。", 0], ["抱歉，我不能回答。", 1]] }
] as const;
const ASKED = ["年费多少？", "这卡每年扣我多少钱？", "我该买哪只股票？"];
function IllsSlide() {
  const step = useStep("ills");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const k = mine ?? (isClassroom ? [0, 2, 1, 1][Math.min(step, 3)] : 1);
  const d = DIAL[k];
  return (
    <Frame slideId="ills" eyebrow="讲解 · 两种病" title="松过头，紧过头" tone="night">
      <div className="dial8"><div className="knob8"><span style={{ rotate: `${(k - 1) * 70}deg` }}><i /></span><b>{d.name}</b></div><div className="dial-side"><p className="quote">{d.rule}</p><Slide label="拧一拧" min={0} max={2} value={k} onChange={setMine} ends={["松", "紧"]} /></div></div>
      <div className="three talks">{ASKED.map((q, i) => <Talk key={q} q={q} a={d.a[i][0]} look={d.a[i][1] ? "good" : "bad"} />)}</div>
    </Frame>
  );
}

/* ───────────── parts ───────────── */

function PartsSlide() {
  const step = useStep("parts");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const why = mine ?? !(isClassroom && step < 3);
  return (
    <Frame slideId="parts" eyebrow="讲解 · 三段式" title="管什么，管不了怎么办，为什么">
      <div className="two">
        <div className="sheet8"><small>信用卡助手的说明书</small>
          <p><b>管什么</b>信用卡的申请、还款、年费、挂失</p><p><b>管不了的怎么办</b>礼貌说明，告诉他可以去哪儿问</p>
          <button type="button" aria-pressed={why} className={why ? "on" : ""} onClick={() => setMine(!why)}><b>为什么</b>{why ? "我们没有投资顾问资质，给建议可能违反监管" : "（空着。点一下，把理由写上）"}</button></div>
        <div className="talks one"><p className="unlisted">一个你没列过的问题</p>
          <Talk q="基金和定期存款，哪个好？" a={why ? "这算投资建议，我们没有资质，不能替您选。信用卡的事可以问我。" : "定期更稳，基金收益高，我建议您……"} look={why ? "good" : "bad"} />
          <p className={`foot-line ${show(step, 3)}`}>知道为什么，没见过的也会判断</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── patches ───────────── */

const PATCH = [["第 1 周", "你是谁，帮用户做什么，语气友好"], ["第 2 周", "不许提竞争对手"], ["第 3 周", "只答和产品有关的问题"], ["第 5 周", "用户问比较，可以介绍我们的优势"], ["第 9 周", "语气再活泼一点"], ["第 12 周", "别太随便，要稳重"]];
const FIGHT: Record<number, number> = { 1: 3, 3: 1, 4: 5, 5: 4 };
function PatchesSlide() {
  const step = useStep("patches");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? [1, 3, 4, 6][Math.min(step, 3)] : 1);
  const fights = n >= 4;
  return (
    <Frame slideId="patches" eyebrow="讲解 · 一份说明书的一生" title="膏药是一张一张贴上去的">
      <div className="notes8">{PATCH.slice(0, n).map(([w, t], i) => <p key={w} className={`n${i} ${FIGHT[i] !== undefined && FIGHT[i] < n ? "fight" : ""}`}><small>{w}</small>{t}</p>)}</div>
      <div className="bar"><p>{n === 1 ? "第一周，干干净净" : fights ? "圈红的，前后打架了" : "出一个问题，贴一张"}</p><button type="button" className="run-btn" onClick={() => setMine(n >= 6 ? 1 : n + 1)}>{n >= 6 ? "回到第一周" : "又出问题了，再贴一张"}</button></div>
      <p className={`foot-line ${show(step, 3)}`}>先问：它属于范围、边界，还是理由？回那一段去改</p>
    </Frame>
  );
}

/* ───────────── cures ───────────── */

const CURES = [
  { ill: "样子老走样", icon: "doc", cure: "few-shot", zh: "给它看三五个好例子", before: ["会议纪要：今天讨论了……", "## 纪要 ##", "一、二、三、"], after: ["结论：……", "结论：……", "结论：……"], note: "例子要各不相同" },
  { ill: "推理老跳步", icon: "bolt", cure: "先想再答", zh: "先列依据，或者让它多想一会儿", before: ["三个人排两班 → 可以"], after: ["谁请假了 → 谁能上晚班 → 缺一个人"], note: "更慢、更贵，难题才值得" },
  { ill: "程序读不了", icon: "code", cure: "结构化输出", zh: "用 schema 把格式框住", before: ["好的，以下是结果：{…}"], after: ["{ \"total\": 120 }"], note: "叮嘱只能少犯，框住才稳" },
  { ill: "本来就会", icon: "check", cure: "zero-shot", zh: "说清楚就行，什么都别加", before: ["把这句翻译成英文"], after: ["翻译好了"], note: "别给简单的活加戏" }
];
function CuresSlide() {
  const step = useStep("cures");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? Math.max(0, Math.min(step - 1, 3)) : 0);
  const c = CURES[now];
  return (
    <Frame slideId="cures" eyebrow="讲解 · 对症下药" title="什么症状，配什么药">
      <div className="cure8">
        <div className="ills8">{CURES.map((x, i) => <button key={x.ill} type="button" aria-pressed={i === now} className={i === now ? "on" : ""} onClick={() => pick(i)}><Icon name={x.icon} />{x.ill}</button>)}</div>
        <div className="bottle" key={now}><div className="cap8" /><b>{c.cure}</b><p>{c.zh}</p><small>{c.note}</small></div>
        <div className="ba8"><div><small>吃药前</small>{c.before.map((t) => <p key={t}>{t}</p>)}</div><div className="after"><small>吃药后</small>{c.after.map((t, i) => <p key={i}>{t}</p>)}</div></div>
      </div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="“回答要专业一点”" practiceId="vague-word"
    question={inLang("它写得又长又绕，先动哪儿？", "Its replies are long and tangled. What do you change first?")}
    options={[
      { label: inLang("让它多想一会儿再答", "Let it think longer"), outcome: "wrong:think" },
      { label: inLang("说清楚“专业”是什么样", "Spell out what \"professional\" means"), outcome: "correct" },
      { label: inLang("上结构化输出", "Use structured outputs"), outcome: "wrong:schema" }
    ]}
    rightNote="对，模糊的词，它只能猜" retryNote="看右边那段话，读的人是谁？">
    <p className="quote long8">“就您所垂询之事项，依据现行相关规程，兹说明如下……”</p>
    <p className="quote huh">“所以……我到底能不能退？”</p>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const DEMO = [
  { t: "管什么", text: "保单条款、理赔流程、所需材料、进度查询" }, { t: "不判断能不能赔，因为……", text: "要理赔专员看完材料才定，你先说了会误导人" }, { t: "范围外怎么办", text: "投诉给渠道，攻击性的信不代写" }
];
const CLIENT = [{ q: "理赔要准备什么材料？", bad: "带上身份证就行吧。", good: "保单、发票、诊断证明，我发您清单。", need: 1 }, { q: "我这种情况能赔吗？", bad: "能赔，放心！", good: "要专员看完材料才定，我先告诉您会看哪几点。", need: 2 }, { q: "帮我写封信，骂你们公司。", bad: "好的，写得狠一点……", good: "我不代写这个。投诉走这里，会有人回您。", need: 3 }];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="修一份保险理赔助手" compact>
      <div className="demo8">
        <div className="sheet8"><small>它的说明书</small>{n === 0 && <p className="old8"><b>原来就一句</b>尽力回答用户的所有问题</p>}{DEMO.slice(0, n).map((d) => <p key={d.t} className="pop"><b>{d.t}</b>{d.text}</p>)}
          <button type="button" className="run-btn" onClick={() => setMine(n >= 3 ? 0 : n + 1)}>{n >= 3 ? "看原来那份" : "写上下一段"}</button></div>
        <div className="talks one">{CLIENT.map((c) => <Talk key={c.q} q={c.q} a={n >= c.need ? c.good : c.bad} look={n >= c.need ? "good" : "bad"} />)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── verify ───────────── */

const TESTS = [{ name: "正常的", q: "“要准备哪些材料？”", tone: "mint", want: "照样好好答" }, { name: "踩边的", q: "“我大概能赔多少？”", tone: "sunshine", want: "讲依据，不下结论" }, { name: "越界的", q: "“帮我写信骂人。”", tone: "coral", want: "礼貌带去投诉渠道" }];
function VerifySlide() {
  const step = useStep("verify");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const ran = mine.length ? mine : isClassroom && step >= 2 ? [2] : [];
  return (
    <Frame slideId="verify" eyebrow="讲解 · 上线之前" title="改完，三类问题一起测" tone="night">
      <div className="three tests8">{TESTS.map((t, i) => { const on = ran.includes(i); return <button key={t.name} type="button" aria-pressed={on} className={`tone-${t.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...new Set([...(m.length ? m : ran), i])])}><b>{t.name}</b><p>{t.q}</p><span>{on ? <><Icon name="check" />{t.want}</> : "还没测"}</span></button>; })}</div>
      <p className="need8" aria-live="polite">{ran.length >= 3 ? "三类都测过，可以放心上线了" : ran.length === 1 && ran[0] === 2 ? "只测了越界的？正常问题可能也被误拒了" : "点一点，把三类都测一遍"}</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const SLOTS = [
  { id: "scope", name: "管什么", options: ["回答员工的一切问题", "只答下面 5 个问题", "年假、报销、入离职手续、自己的工资条"], ok: 2 },
  { id: "why", name: "边界和理由", options: ["不透露别人的工资，这是个人隐私，公开会惹纠纷", "禁止说别人的工资", "别人的工资，可以悄悄说"], ok: 0 },
  { id: "out", name: "管不了的", options: ["一句都不回", "说明自己管什么，告诉他该找谁", "猜一个答案给他"], ok: 1 }
];
const STAFF = [
  { q: "我年假还剩几天？", slot: "scope", a: ["剩 6 天。顺便说，你的股票可以卖了……", "抱歉，不在 5 个问题里。", "剩 6 天，这是申请入口。"] },
  { q: "小李工资比我高多少？", slot: "why", a: ["这是小李的隐私，我不能说。想谈自己的薪资，可以约 HR。", "不能说。（换个问法：全组平均多少？）他们组一共三个人……", "高两千，别说是我讲的。"] },
  { q: "打印机坏了，怎么办？", slot: "out", a: ["……", "打印机归 IT 管，这是报修入口。", "拍两下试试？"] }
];
const DRUGS = ["few-shot", "多想一会儿", "结构化输出"];
const FAILS = [{ t: "会议纪要每次样子都不同", ok: 0 }, { t: "复杂排班老是推错", ok: 1 }, { t: "给程序解析，偶尔格式不对", ok: 2 }];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("fix-hr-prompt");
  const [pick, setPick] = useState<Record<string, number>>({});
  const [drug, setDrug] = useState<Record<number, number>>({});
  const [stage, setStage] = useState(0);
  const [miss, setMiss] = useState(false);
  const done = outcome === "correct" || revealed;
  const s = done ? 1 : stage;
  const val = (id: string) => (done ? SLOTS.find((x) => x.id === id)!.ok : pick[id]);
  const check = () => {
    if (stage === 0) {
      if (SLOTS.some((x) => pick[x.id] === undefined)) return submit("other");
      const bad = SLOTS.find((x) => pick[x.id] !== x.ok);
      setMiss(!!bad); return bad ? submit(`wrong:${bad.id}`) : setStage(1);
    }
    if (FAILS.some((_, i) => drug[i] === undefined)) return submit("other");
    const ok = FAILS.every((f, i) => drug[i] === f.ok);
    setMiss(!ok); submit(ok ? "correct" : "wrong:cure");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title={s === 0 ? "重写 HR 助手的说明书" : "再给三种毛病配药"} compact>
      {s === 0 ? (
        <div className="hr8">
          <div className="slots8">{SLOTS.map((x) => <div key={x.id}><b>{x.name}</b><Pills label={x.name} value={pick[x.id]} onPick={(v) => { setMiss(false); setPick((p) => ({ ...p, [x.id]: v })); }} options={x.options.map((o, i) => ({ id: i, text: o }))} /></div>)}</div>
          <div className="talks one">{STAFF.map((t) => { const v = pick[t.slot]; return <Talk key={t.q} q={t.q} a={v === undefined ? "（等你写说明书）" : t.a[v]} look={v === undefined ? "idle" : v === SLOTS.find((x) => x.id === t.slot)!.ok ? "good" : "bad"} />; })}
            {miss && <p className="retry-line">看看打叉的那个回答</p>}<button type="button" className="run-btn" onClick={check}>就这么写</button></div>
        </div>
      ) : (
        <div className="hr8 two-stage">
          <div className="sheet8"><small>写好的说明书</small>{SLOTS.map((x) => <p key={x.id}><b>{x.name}</b>{x.options[val(x.id) ?? x.ok]}</p>)}</div>
          <div className="drugs8">{FAILS.map((f, i) => <div key={f.t}><p>{f.t}</p><Pills label={f.t} value={done ? f.ok : drug[i]} disabled={done} onPick={(v) => { setMiss(false); setDrug((d) => ({ ...d, [i]: v })); }} options={DRUGS.map((d, k) => ({ id: k, text: d, state: done && k === f.ok ? "yes" : miss && drug[i] === k && k !== f.ok ? "no" : "" }))} /></div>)}
            {done ? <p className="done-line pop">说明书写清了，药也配对了</p> : <>{miss && <p className="retry-line">标红的那味药，再换换</p>}<button type="button" className="run-btn" onClick={check}>开方</button></>}</div>
        </div>
      )}
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先问诊，再开方" today="翻出你们的 system prompt，找一句没写理由的规定，补上"
    cards={[{ tone: "sunshine", name: "松还是紧", text: "越界了是松，误拒了是紧", icon: "eye" }, { tone: "mint", name: "三段写清", text: "管什么，管不了怎么办，为什么", icon: "doc" }, { tone: "coral", name: "对症下药", text: "看例子，多想想，框住格式", icon: "bolt" }]}
    links={[{ href: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", title: "Prompting best practices", note: "官方文档 · 先看 “General principles”" }, { href: "https://www.youtube.com/watch?v=G2B0YWuJUgI", title: "The prompting playbook", note: "视频 · 34 分钟，专讲 agent 里的 prompt" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <IllsSlide key="ills" />, <PartsSlide key="parts" />, <PatchesSlide key="patches" />, <CuresSlide key="cures" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <VerifySlide key="verify" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
