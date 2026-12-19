import { useState } from "react";

// Day 20 · 跟不熟悉 AI 的人讲清楚. One page per narration section, in the same order.

import { Ask, Cover, Sheet, Swaps } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The boss. `mood` 0 = frown … 3 = relaxed: the brows level out and the mouth turns up. */
const Boss = ({ mood }: { mood: number }) => {
  const m = Math.min(mood, 3) / 3;
  return (
    <svg className="boss20" viewBox="0 0 300 320" aria-hidden>
      <path className="suit" d="M20 320c0-66 52-96 130-96s130 30 130 96z" /><path className="tie" d="M136 232h28l10 88h-48z" />
      <circle className="face" cx="150" cy="130" r="104" /><path className="hair" d="M46 130C40 46 96 14 150 14s110 32 104 116c-14-38-40-54-104-54s-90 16-104 54z" />
      <circle className="dot" cx="110" cy="138" r="11" /><circle className="dot" cx="190" cy="138" r="11" />
      <path className="line" d={`M82 ${100 + 8 * m}L130 ${122 - 16 * m}M218 ${100 + 8 * m}L170 ${122 - 16 * m}`} /><path className="line" d={`M108 192Q150 ${164 + 62 * m} 192 192`} />
    </svg>
  );
};

/* ───────────── 2 · 两头 ───────────── */

const SIDES = [
  { v: "都不信", t: "“AI 写的？全部重做！”", s: "省下的时间，又没了", tint: "sky" }, { v: "有点慌", t: "“我先从头看一遍……”", s: "他不知道该看哪儿", tint: "sky" },
  { v: "心里有数", t: "“数字查过了？那我看预算。”", s: "知道哪儿能信，哪儿要看", tint: "mint" },
  { v: "有点飘", t: "“别的报告也给它吧。”", s: "先问一句，哪些不该交", tint: "coral" }, { v: "都能做", t: "“裁谁，也让它定吧！”", s: "这个，可不能交", tint: "coral" }
];

function Two() {
  const step = useStep("two");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [4, 0, 2][Math.min(step, 2)] : 4);
  const S = SIDES[at];
  return (
    <Frame slideId="two" eyebrow="两种误会" title="把他，拉回中间" tone="night">
      <div className={`says20 tint-${S.tint}`} key={at} role="status"><strong>{S.t}</strong><span>{S.s}</span></div>
      <div className="seesaw20" aria-hidden><i style={{ transform: `rotate(${(at - 2) * 4.5}deg)` }}><b style={{ left: `${8 + at * 21}%` }} className={at === 2 ? "ok" : ""} /></i><u /></div>
      <input className="range20" type="range" min={0} max={4} value={at} aria-label="他站在哪一头" aria-valuetext={S.v} onChange={(e) => setMine(Number(e.target.value))} />
      <div className="ends20"><span>AI 都不能信</span><span>AI 什么都能做</span></div>
    </Frame>
  );
}

/* ───────────── 3 · 三件事 ───────────── */

const BRICKS = [
  { k: "它做了哪一步", t: "二十份记录整理成表，起草初稿", tint: "sky" }, { k: "什么没交给它", t: "它不了解每个人的处境，建议是我写的", tint: "coral" }, { k: "谁来把关", t: "数字我对过原表，涉及个人的，人事主管逐条看", tint: "mint" }
] as const;
const ASKS = ["“用 AI 辅助完成？什么意思？”", "“它还知道什么？”", "“那数字谁看过？”", "“行，我看看结论。”"];

function Three() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step > i);
  const n = BRICKS.filter((_, i) => on(i)).length;
  return (
    <Frame slideId="three" eyebrow="三件事" title="说一句，看他的脸">
      <div className="b-cols talk20">
        <div className="boss-box20"><Boss mood={n} /><p role="status">{ASKS[n]}</p></div>
        <div className="bricks20" role="group" aria-label="三件事">{BRICKS.map((b, i) => <button key={b.k} type="button" aria-pressed={on(i)} className={on(i) ? `on tint-${b.tint}` : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{b.k}</strong><span>{on(i) ? b.t : "说给他听"}</span></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · AI 说的 ───────────── */

function Said() {
  const step = useStep("said");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const fixed = mine ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="said" eyebrow="谁在负责" title="这句话，谁说的？" tone="night">
      <div className={`stage20${fixed ? " fixed" : ""}`}>
        <div className="line20" key={String(fixed)}>{fixed ? <><p><b>Claude</b>整理了三个市场的数据</p><p><b>我</b>核对了关键数字</p><p><b>我</b>的判断是，先试一个</p></> : <p className="lone">“Claude 分析了，我们该进这个市场。”</p>}</div>
        <button type="button" className="run-btn" aria-pressed={fixed} onClick={() => setMine(!fixed)}>{fixed ? "看原来那句" : "换个说法"}</button>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>“会出错吗？” <span className="marker">会，所以设了检查点</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="feedback-report" title="向主管汇报，怎么开口？"
    scene={<div className="b-quote tint-sunshine heap20"><div aria-hidden>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div><footer>三百条客户反馈<br />一份改进建议</footer></div>}
    en="Which opening fits best?" zh="哪一句开场最合适？"
    options={[
      { en: "“Claude analyzed the feedback, and its suggestions are reliable.”", zh: "“Claude 分析了反馈，建议很可靠。”", outcome: "wrong:reliable" },
      { en: "“I wrote this report. Claude only fixed a few words for me.”", zh: "“报告是我写的，Claude 就改了几个词。”", outcome: "wrong:small" },
      { en: "“AI did most of it, so please check anything that looks odd.”", zh: "“大部分是 AI 做的，哪儿怪你就看看。”", outcome: "wrong:push" },
      { en: "“Claude sorted it, I sampled 40, I wrote the advice; budget is yours.”", zh: "“Claude 归类，我抽查 40 条，建议我写，预算你定。”", outcome: "correct" }
    ]} />
);

/* ───────────── 6 · 多疑的老板 ───────────── */

const JABS = [{ q: "资料上传，合规吗？", a: "用公司允许的账号，没传客户个人信息" }, { q: "抽查够不够？", a: "抽了十份，每份对原文" }, { q: "错了，谁签字？", a: "我签" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [cut, setCut] = useState(false);
  const [mine, setMine] = useState<number[]>([]);
  const gone = cut || (isClassroom && step >= 1);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 3);
  const n = JABS.filter((_, i) => open(i)).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="请它演一个多疑的老板" compact>
      <button type="button" className={`cut20${gone ? " gone" : ""}`} aria-pressed={gone} onClick={() => setCut(true)}><s>“Claude 保证了分类准确。”</s><b>{gone ? "“我抽查了十份，和原文一致。”" : "太满了，点一下划掉"}</b></button>
      <div className="b-cols jab-row20">
        <Boss mood={n} />
        <div className="jabs20" role="group" aria-label="老板的三个问题">{JABS.map((j, i) => <button key={j.q} type="button" aria-pressed={open(i)} className={open(i) ? "on" : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{j.q}</strong><span>{open(i) ? j.a : "补一句"}</span></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 自己的一段 ───────────── */

const Practice = () => (
  <Sheet practiceId="explain-note" title="讲给没用过 AI 的人"
    fields={[
      { id: "did", label: "它做了哪一步", hint: "Claude 把二十份记录整理成表，起草了初稿", tint: "sky", rows: 3 }, { id: "not", label: "什么没交给它", hint: "它不了解每个人的处境，建议是我写的", tint: "coral", rows: 3 },
      { id: "who", label: "谁来把关", hint: "数字我对过原表，涉及个人的，人事主管逐条看", tint: "mint", rows: 3 }
    ]}
    compose={(v) => ["did", "not", "who"].map((k) => v[k]).filter(Boolean).join("\n")}
    empty="写好的一段话，在这儿"
    check={(v) => { const all = Object.values(v).join(""); return /保证|完全准确|绝对|百分之百|100%|不会出错|零错误/.test(all) ? "wrong:brag" : /^.{0,4}(人工审核|有人看|会审核|人工把关|人工复核).{0,3}$/.test(v.who ?? "") ? "wrong:who" : all.length > 260 ? "wrong:long" : ["did", "not", "who"].some((k) => (v[k] ?? "").length < 8) ? "other" : "correct"; }} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三种说法，换掉" tone="night">
    <Swaps items={[
      { say: "“就让它润色了一下”", title: "照实说", fix: "说小了，对方以后发现，连真的那部分也不信了。", tint: "coral" },
      { say: "“Claude 太厉害了！”", title: "你干了什么？", fix: "你核了数字，你做了判断。说出来，别人才知道找谁。", tint: "sunshine" },
      { say: "“会有人工审核的”", title: "谁？看什么？", fix: "“人事主管，逐条看涉及个人的内容。”这样才算有。", tint: "mint" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="老板，我来讲一下"
    keeps={[
      { big: "回中间", text: "不吹什么都能，不怕什么都错", tint: "sky" },
      { big: "三件事", text: "做了哪步、什么没交、谁把关", tint: "mint" },
      { big: "我负责", text: "别拿“AI 说的”当依据", tint: "coral" }
    ]}
    next="你的 Project，东西都放对了吗？"
    read={{ title: "What happens when you talk to AI?", why: "五分钟短片，学学它怎么给外行讲。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/what-happens-when-you-talk-to-ai", length: "5 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>老板问<br />这靠谱吗？</>} lead="三句话，讲到他点头" orbit={["数据对吗？", "AI 写的？", "谁负责？", "都让它来！"]} art={<div className="art20"><Boss mood={0} /></div>} />,
  <Two />, <Three />, <Said />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
