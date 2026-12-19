import { useEffect, useState } from "react";

// Day 15 · 阶段测试一. One page per narration section, in the same order.

import { Ask, Cover } from "./blocks";
import { FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const Pulse = () => (
  <div className="scan15" data-noclip aria-hidden><svg viewBox="0 0 560 200"><path d="M0 110H120l26-60 36 120 34-150 30 110 22-20H560" /></svg>{["域一", "域二", "域三"].map((t, i) => <span key={t} className={`tint-${["sky", "mint", "sunshine"][i]}`}>{t}</span>)}</div>
);

/* ───────────── 2 · 四个动作 ───────────── */

const MOVES = [
  { t: "读最后一句", s: "它问什么？" }, { t: "圈限定词", s: "最先、不能、只有" },
  { t: "捂住选项，自己想", s: "心里先有个答案" }, { t: "再看选项", s: "拿不准，标一下就走" }
];

function Rhythm() {
  const step = useStep("rhythm");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 2, 3][Math.min(step, 3)] : 0);
  return (
    <Frame slideId="rhythm" eyebrow="一题不到两分钟" title="一道题，四个动作" tone="night">
      <div className="b-cols l fill paper15">
        <div className={`card15 m${at}`}><p>A coordinator has <i>one hour</i> before the report goes to a <i>client</i>. Claude's draft cites three studies.</p><p className="ask15">What should she do <i>first</i>?</p><ul>{["Rewrite the introduction", "Open the three studies", "Ask Claude to double-check", "Choose a shorter title"].map((o) => <li key={o}>{o}</li>)}</ul></div>
        <div className="b-stack moves15" role="group" aria-label="四个动作">{MOVES.map((m, i) => <button key={m.t} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}><b>{i + 1}</b><span>{m.t}<small>{m.s}</small></span></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 好人脸 ───────────── */

const MASKS = [
  { say: "让 Claude 再检查一遍", kind: "很勤快", real: "自己给自己打分，没有新东西进来", tint: "coral" },
  { say: "换最强的模型", kind: "很大方", real: "请求没说清，谁来都一样", tint: "bubblegum" },
  { say: "把要求强调得更狠", kind: "很认真", real: "资料是旧的，喊再大声也是旧的", tint: "sunshine" },
  { say: "功能全打开", kind: "很周全", real: "说不出理由的，就是多余的", tint: "sky" },
  { say: "开无痕就行了", kind: "很谨慎", real: "它不留痕，不等于能随便发", tint: "mint" }
] as const;

function Masks() {
  const step = useStep("masks");
  const { isClassroom } = useLesson();
  const [off, setOff] = useState<number[]>([]);
  const bare = (i: number) => off.includes(i) || (isClassroom && step >= 2);
  return (
    <Frame slideId="masks" eyebrow="干扰项长这样" title="五张好人脸，揭下来">
      <div className="masks15" role="group" aria-label="五张脸">{MASKS.map((m, i) => (
        <button key={m.say} type="button" aria-pressed={bare(i)} className={`tint-${m.tint}${bare(i) ? " bare" : ""}`} onClick={() => setOff(off.includes(i) ? off.filter((x) => x !== i) : [...off, i])}>
          <svg viewBox="0 0 120 90" aria-hidden><circle cx="38" cy="34" r="8" /><circle cx="82" cy="34" r="8" /><path d={bare(i) ? "M32 74q28-24 56 0" : "M32 56q28 30 56 0"} /></svg>
          <strong>{m.say}</strong><span>{bare(i) ? m.real : m.kind}</span></button>))}</div>
      <p className={`b-moral ${show(step, 2)}`}>问一句：<span className="marker">它治的是这个病吗？</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 三种错法 ───────────── */

const CAUSES = [
  { name: "没读懂题", sign: "漏了一个限定词", cure: "慢一点，圈关键词", tint: "sky" }, { name: "概念混了", sign: "把 effort 当成换模型", cure: "回那一天，重听那段", tint: "sunshine" },
  { name: "被带偏了", sign: "会做，却选了好人脸", cure: "写一句：它为什么不治病", tint: "coral" }
] as const;

function Causes() {
  const step = useStep("causes");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  return (
    <Frame slideId="causes" eyebrow="三种病，三种药" title="你是哪一种错法？">
      <div className="b-three pills15">{CAUSES.map((c, i) => { const on = open.includes(i) || (isClassroom && step > i); return (
        <button key={c.name} type="button" aria-pressed={on} className={`tint-${c.tint}${on ? " on" : ""}`} onClick={() => setOpen(on ? open.filter((x) => x !== i) : [...open, i])}><strong>{c.name}</strong><p>{c.sign}</p><span data-noclip><b>{on ? c.cure : "开药"}</b></span></button>); })}</div>
      <p className={`b-moral ${show(step, 3)}`}>同样错三道，<span className="marker">可能是三种病</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="next-half-hour" title="她只有半小时"
    scene={<div className="b-quote tint-coral tally15"><span>域二，错四道</span><div aria-label="三道被带偏，一道没读懂"><i>带偏</i><i>带偏</i><i>带偏</i><i className="o">没读懂</i></div></div>}
    en="What is the best use of the half hour?" zh="这半小时怎么用最好？"
    options={[
      { en: "Do twenty new questions from the same domain.", zh: "再做二十道同一个域的新题。", outcome: "wrong:more" },
      { en: "Read all of the Domain 2 lessons again from the start.", zh: "把域二的内容从头再看一遍。", outcome: "wrong:reread" },
      { en: "Take the three apart: why each option looked right.", zh: "拆开那三道：那个选项为什么看着对。", outcome: "correct" },
      { en: "Repeat the test until the total score is higher.", zh: "把测试重做到总分更高为止。", outcome: "wrong:score" }
    ]} />
);

/* ───────────── 6 · 填一行 ───────────── */

const WORDS = ["把休假制度", "总结给经理", "两百字以内", "不能多加一句", "周五前要"];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const found = tap === 3 || (isClassroom && step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="漏了哪个词？" compact>
      <div className="words15" role="group" aria-label="题目">{WORDS.map((w, i) => <button key={w} type="button" className={found && i === 3 ? "hit" : tap === i ? "no" : ""} onClick={() => setTap(i)}>{w}</button>)}</div>
      <p className="chose15"><b>他选的</b>顺便补充一些通用做法</p>
      <div className={`line15${found ? " on" : ""}`} role="status">{found ? <><span><b>错法</b>没读懂题</span><span><b>漏了</b>“不能多加”</span><span><b>下次</b>先圈限定词</span></> : <span>{tap === null ? "在题目里点出来" : "这个词他没违反，再看看"}</span>}</div>
    </Frame>
  );
}

/* ───────────── 7 · 十道题 ───────────── */

const PAPER = [
 {
  "d": 1,
  "q": "A 25-page onboarding manual was written in one request. It is long, but the sections are shallow and some repeat. What is the best way to improve it?",
  "o": [
   "Ask for the same manual again, with more detail in every section.",
   "Agree on an outline, then write and check one section at a time.",
   "Send the same request again, using the most capable model.",
   "Ask for a 10-page version, so that the manual stays focused."
  ],
  "a": 1,
  "why": "大活要拆：先定大纲，再一节一节写、一节一节查。一口气写完，再长也浅。"
 },
 {
  "d": 1,
  "q": "Forty product descriptions must share one tone and one three-part structure. The drafts keep varying. Which action is most likely to fix this?",
  "o": [
   "Add the words \"be more consistent\" to the end of each request.",
   "Review all forty drafts for consistency after they are written.",
   "Use a higher effort setting for each of the descriptions.",
   "Give one or two approved examples and state the structure."
  ],
  "a": 3,
  "why": "要统一的样子，就给样子看：范例加结构。只说“一致一点”，它不知道和谁一致。"
 },
 {
  "d": 1,
  "q": "After six rounds of edits, an email draft switches between two tones, and a deleted sentence keeps returning. What is the best next step?",
  "o": [
   "Start a new chat and state the final requirements once.",
   "Add another message that says \"stop changing the tone.\"",
   "Ask Claude to explain why the tone keeps changing.",
   "Continue with small edits until the draft settles down."
  ],
  "a": 0,
  "why": "旧要求还堆在对话里打架。重开，一次说清最终要求。"
 },
 {
  "d": 1,
  "q": "Claude will summarize a leave policy for managers. The summary must add nothing that the policy does not say, and this must be easy to verify. Which instruction is best?",
  "o": [
   "Summarize the policy in a friendly tone for busy managers.",
   "Summarize the policy and keep it below two hundred words.",
   "Summarize it and cite the policy section for each statement.",
   "Summarize it and add good practice where the policy is silent."
  ],
  "a": 2,
  "why": "题目有两个限定：不能多加，还要好核对。标出每句出自哪一条，两样都满足。"
 },
 {
  "d": 1,
  "q": "A team lead asked for a chat message about a schedule change. The reply is accurate, but it is three formal paragraphs. What was most likely missing from the request?",
  "o": [
   "The company's history and the background of the team.",
   "Limits on length and tone, and the channel it is for.",
   "A request for the most capable model that is available.",
   "A fresh conversation without any of the earlier messages."
  ],
  "a": 1,
  "why": "内容对，样子不对，缺的是约束：多长、什么语气、发在哪儿。"
 },
 {
  "d": 2,
  "q": "Claude listed names for an internal party and summarized a contract's payment terms. Finance will pay based on the summary. Which review plan fits best?",
  "o": [
   "Check both of them line by line, with the same depth.",
   "Skim the payment summary and study the party names.",
   "Ask Claude to confirm that both of them are correct.",
   "Skim the names; check the payment terms at the source."
  ],
  "a": 3,
  "why": "按后果分：名字扫一眼，付款条款对着合同原文查。"
 },
 {
  "d": 2,
  "q": "Customer data from Claude will be imported into a CRM, one row per customer with fixed columns. Which output form is best?",
  "o": [
   "A CSV table that uses exactly the required columns.",
   "A friendly paragraph that describes each customer.",
   "A styled page that shows the customers as cards.",
   "A separate chat reply for every customer in the list."
  ],
  "a": 0,
  "why": "要导进系统的，用结构化的表。好看的页面和段落，系统读不进去。"
 },
 {
  "d": 2,
  "q": "A summary says that the launch is on 12 March. The manager, who has the meeting notes, remembers 19 March. How should the date be settled?",
  "o": [
   "Ask Claude whether it is sure, and accept the answer.",
   "Ask again in a new chat and use the date that repeats.",
   "Find the passage in the notes and compare it directly.",
   "Use the earlier of the two dates, to be on the safe side."
  ],
  "a": 2,
  "why": "有原始材料，就回到原文那一段。问它“确定吗”，是让它给自己打分。"
 },
 {
  "d": 2,
  "q": "Claude ranked 30 candidates. Graduates of a few universities are always at the top, although the job does not mention universities. What is the best response?",
  "o": [
   "Accept the ranking, because a model has no preferences.",
   "Compare its criteria with the job needs; a person decides.",
   "Remove the university names and accept the next ranking.",
   "Ask for new rankings until the order looks more balanced."
  ],
  "a": 1,
  "why": "先问依据，对照岗位要求，最后由人来定。光删学校名字，别的线索还在。"
 },
 {
  "d": 2,
  "q": "An employee asks about legal entitlements in an unusual leave case. Claude's draft sounds confident, but HR is unsure whether it applies. What should HR do?",
  "o": [
   "Send it, since the wording is confident and detailed.",
   "Ask Claude to review the draft and then send it.",
   "Shorten the draft, so that it contains fewer claims.",
   "Have the employment law owner confirm it before replying."
  ],
  "a": 3,
  "why": "法定权益，自己又判断不了，交给有资格的人确认，再回复。"
 }
];

function Practice() {
  const { outcome, revealed, submit } = usePractice("stage-test-one");
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [tags, setTags] = useState<Record<number, number>>({});
  const [sec, setSec] = useState(0);
  const [started, setStarted] = useState(false);
  const over = at >= PAPER.length;
  useEffect(() => {
    if (!started || over || revealed) return;
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [started, over, revealed]);
  const wrong = PAPER.map((_, i) => i).filter((i) => i < picks.length && picks[i] !== PAPER[i].a);
  const clock = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  const q = PAPER[Math.min(at, PAPER.length - 1)];
  const done = outcome === "correct" || revealed;
  const [look, setLook] = useState<number | null>(null);
  const seen = look ?? wrong[0] ?? 0;
  return (
    <Frame slideId="practice" eyebrow="你来做" title={over ? `对了 ${PAPER.length - wrong.length} 道，看看错的` : "十道题，计时"} compact>
      {!started ? (
        <div className="start15"><p className="b-big">域一 5 道，域二 5 道</p><p className="b-mid">全英文，不查资料，大概 16 分钟</p><button type="button" className="run-btn" disabled={done} onClick={() => setStarted(true)}>开始计时</button></div>
      ) : !over ? (
        <div className="b-cols fill run15" key={at}>
          <div><p className="meta15"><b>{at + 1} / 10</b><span>域{q.d === 1 ? "一" : "二"}</span><time>{clock}</time></p><p className="exam-stem">{q.q}</p></div>
          <div className="exam-options" role="group" aria-label="选项">{q.o.map((o, i) => <button key={o} type="button" className="exam-option" disabled={done} onClick={() => { setPicks([...picks, i]); setAt(at + 1); }}><b>{"ABCD"[i]}</b><span>{o}</span></button>)}</div>
        </div>
      ) : (
        <div className="b-cols r fill back15">
          <div className="grid15" role="group" aria-label="十道题">{PAPER.map((_, i) => <button key={i} type="button" aria-pressed={i === seen} className={`${picks[i] === PAPER[i].a ? "ok" : i in tags ? `tint-${CAUSES[tags[i]].tint} tagged` : "bad"}${i === seen ? " on" : ""}`} onClick={() => setLook(i)}>{i + 1}</button>)}<p>用时 {clock}</p></div>
          <div className="b-stack why15"><p className="exam-stem">{PAPER[seen].q}</p><p className="right15"><b>{"ABCD"[PAPER[seen].a]}</b>{PAPER[seen].o[PAPER[seen].a]}</p><p className="b-text">{PAPER[seen].why}</p>
            {wrong.includes(seen) && <div className="tag15" role="group" aria-label="哪种错法">{CAUSES.map((c, k) => <button key={c.name} type="button" disabled={done} aria-pressed={tags[seen] === k} className={`tint-${c.tint}${tags[seen] === k ? " on" : ""}`} onClick={() => setTags({ ...tags, [seen]: k })}>{c.name}</button>)}</div>}</div>
        </div>)}
      {over && !done && <button type="button" className="run-btn end15" onClick={() => submit(wrong.every((i) => i in tags) ? "correct" : "other")}>错因标好了</button>}
      {outcome && <TeacherReply practiceId="stage-test-one" outcome={outcome} />}
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="对答案的时候，翻开看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "我对了几道？", title: "先问：为什么错", fix: "分数说丢了几分，错因说怎么补回来。", tint: "sky" },
      { say: "这题也太绕了", title: "回去再读一遍", fix: "先假设自己漏了一个词。找到了，就圈上它。", tint: "sunshine" },
      { say: "蒙对了，过", title: "蒙的，也记下来", fix: "标个“不确定”。考场上，它可能换个样子再来。", tint: "coral" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="体检做完了"
    keeps={[
      { big: "先读问句", text: "问什么，答什么，自己先想", tint: "sky" },
      { big: "揭好人脸", text: "它治的是题目里那个病吗", tint: "coral" },
      { big: "记错法", text: "没读懂、概念混、被带偏，哪种多补哪种", tint: "sunshine" }
    ]}
    next="一份调研，从老板一句话，走到能交出去。"
    watch={{ title: "Lesson 3B: Capabilities & limitations", why: "域二错得多？换个人讲，也许就通了。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=W5cga7xipRI", length: "7 分 20 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>体检<br />不是判决</>} lead="前三个域，十五道题" orbit={["哪儿疼？", "又漏一个词", "蒙对了", "原来如此"]} art={<Pulse />} />,
  <Rhythm />, <Masks />, <Causes />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
