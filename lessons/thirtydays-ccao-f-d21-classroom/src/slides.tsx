import { useState } from "react";

// Day 21 · 配一个 Project. One page per narration section, in the same order.

import { Ask, Cover, Sheet } from "./blocks";
import { FlipCards, withQuiz, Wrap } from "./cert";
import { Frame } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* ───────────── 2 · 桌子 ───────────── */

const THINGS = [
  { id: "note", name: "指令", role: "每次都要守的规矩", eg: "语气亲切，别超过三百字", tint: "sunshine" }, { id: "shelf", name: "知识", role: "要用的时候去查", eg: "手册、价目表、课程大纲", tint: "sky" },
  { id: "recipe", name: "Skill", role: "照着做的步骤", eg: "先核对，再写，最后列变更", tint: "mint" }, { id: "book", name: "项目记忆", role: "聊过的，它自己记", eg: "别的 Project 翻不到", tint: "bubblegum" }
] as const;

/** The desk: a note on the wall, a shelf, a recipe card and a notebook. `on` marks what has been looked at. */
function Desk({ on, pick }: { on: (i: number) => boolean; pick?: (i: number) => void }) {
  const art = [
    <div key="n" className="note21" aria-hidden><i /><i /><i /></div>, <div key="s" className="shelf21" aria-hidden>{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>,
    <div key="r" className="recipe21" aria-hidden><b>1</b><b>2</b><b>3</b></div>, <div key="b" className="book21" aria-hidden><i /></div>
  ];
  return (
    <div className="desk21">
      {THINGS.map((t, i) => pick
        ? <button key={t.id} type="button" aria-pressed={on(i)} aria-label={t.name} className={`thing21 ${t.id}${on(i) ? ` on tint-${t.tint}` : ""}`} onClick={() => pick(i)}>{art[i]}<strong>{on(i) ? t.name : "这是什么？"}</strong></button>
        : <div key={t.id} className={`thing21 ${t.id} on tint-${t.tint}`}>{art[i]}</div>)}
      <div className="top21" aria-hidden />
    </div>
  );
}

function DeskPage() {
  const step = useStep("desk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const at = last ?? (isClassroom ? Math.min(step, 3) : -1);
  const T = at >= 0 ? THINGS[at] : null;
  return (
    <Frame slideId="desk" eyebrow="一个 Project" title="给新同事，收拾张桌子" tone="night">
      <Desk on={(i) => mine.includes(i) || (isClassroom && step >= i)} pick={(i) => { setLast(i); setMine([...new Set([...mine, i])]); }} />
      <div className={`tell21${T ? ` tint-${T.tint}` : ""}`} key={at} role="status">{T ? <><strong>{T.role}</strong><span>{T.eg}</span></> : <strong>点一样，看看它管什么</strong>}</div>
    </Frame>
  );
}

/* ───────────── 3 · 淹没 ───────────── */

function Bury() {
  const step = useStep("bury");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? [1, 4, 0, 0][Math.min(step, 3)] : 0);
  return (
    <Frame slideId="bury" eyebrow="看得见，不等于顾得上" title="那句规矩，去哪儿了？">
      <div className="b-cols wall-row21">
        <div className="wall21" data-noclip>
          <p className="rule21">别超过三百字</p>
          {Array.from({ length: n * 3 }, (_, i) => <i key={i} data-noclip aria-hidden style={{ left: `${(i * 37) % 62}%`, top: `${(i * 23) % 56}%`, transform: `rotate(${((i * 7) % 13) - 6}deg)` }} />)}
        </div>
        <div className="b-stack">
          <p className="b-num">{n * 10}<small> 页上墙</small></p>
          <p className="b-big" role="status">{n === 0 ? "规矩，一抬头就看见" : n < 3 ? "有点乱了……" : "规矩？什么规矩？"}</p>
          <div className="b-row"><button type="button" className="run-btn" disabled={n >= 4} onClick={() => setMine(n + 1)}>再贴十页</button><button type="button" className="b-pill" disabled={n === 0} onClick={() => setMine(0)}>搬回书架</button></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 下周 ───────────── */

const LINES = [{ t: "读者是报名的学员", keep: true }, { t: "周四晚上八点开课", keep: false }, { t: "三百字以内，要贴进群里", keep: true }, { t: "这周讲 Excel 函数", keep: false }, { t: "资料里没有，就说没有", keep: true }];

function Week() {
  const step = useStep("week");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [turned, setTurned] = useState(false);
  const flip = turned || (isClassroom && step >= 2);
  const right = LINES.every((l, i) => l.keep !== mine.includes(i));
  return (
    <Frame slideId="week" eyebrow="写进指令，还是当场说" title="下周，还成立吗？" tone="night">
      <div className="week21">
        <div className={`cal21${flip ? " flip" : ""}`} aria-hidden><b>{flip ? "下周" : "这周"}</b><i /></div>
        <div className="lines21" role="group" aria-label="五句交代">{LINES.map((l, i) => <button key={l.t} type="button" disabled={flip} aria-pressed={mine.includes(i)} className={`${mine.includes(i) ? "pick" : ""}${flip ? (l.keep ? " stay" : " fall") : ""}`} onClick={() => setMine(mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i])}><span>{l.t}</span>{flip && <em>{l.keep ? "写进指令" : "当场说"}</em>}</button>)}</div>
      </div>
      <div className="b-row end21"><button type="button" className="run-btn" disabled={!flip && !mine.length} onClick={() => { setTurned(!flip); if (flip) setMine([]); }}>{flip ? "再挑一次" : "翻到下周"}</button><p className="b-mid" role="status">{flip ? (mine.length ? (right ? "全挑对了！" : "对照一下，哪句看走眼了") : "三句留下，两句作废") : "点出下周就作废的"}</p></div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="onboarding-qa" title="新员工问答，怎么摆？"
    scene={<div className="b-quote tint-sky hands21"><div aria-hidden><i>三十页手册</i><i>用“你”，最多五句</i><i>先确认，再列，最后附</i></div><footer>三样东西<br />各放哪儿？</footer></div>}
    en="Which setup works best?" zh="怎么安排最好？"
    options={[
      { en: "Put all three in the instructions, where Claude always sees them.", zh: "三样都放指令，Claude 总能看到。", outcome: "wrong:all" },
      { en: "Handbook in knowledge, rule in instructions, sequence as a Skill.", zh: "手册进知识，规矩进指令，顺序做成 Skill。", outcome: "correct" },
      { en: "Put all three in knowledge, with the rule on the first page.", zh: "三样都进知识，规矩写在第一页。", outcome: "wrong:rule" },
      { en: "Upload the handbook, and type the rule and sequence each time.", zh: "手册上传，规矩和顺序每次都打一遍。", outcome: "wrong:type" }
    ]} />
);

/* ───────────── 6 · 通知助手 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const on = mine ?? !(isClassroom && step >= 3);
  const asked = !isClassroom || step >= 2 || mine !== null;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="课程通知助手" compact>
      <div className="b-cols fill demo21">
        <div className="slip21"><b>指令</b>{["写每周的课程通知", "给已经报名的成年学员看", "亲切，像班主任在群里提醒", "三百字以内，结尾留出报名链接"].map((x) => <p key={x}>{x}</p>)}
          <button type="button" aria-pressed={on} className={on ? "on" : ""} onClick={() => setMine(!on)}><span>资料里没有的，直接说没有</span><i aria-hidden /></button></div>
        <div className="b-stack chat21"><p className="b-me">周五补课几点？</p>{asked && <p className={`b-ai ${on ? "good" : "bad"}`} key={String(on)} role="status">{on ? "资料里没有补课安排，需要你补充。" : "周五晚上七点补课，别迟到哦！"}</p>}{asked && <p className="b-mid">{on ? "老实，好同事" : "七点？谁说的？"}</p>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 自己的桌子 ───────────── */

const Practice = () => (
  <Sheet practiceId="my-project" title="收拾你的桌子"
    fields={[
      { id: "job", label: "帮我做什么，给谁看", hint: "写每周课程通知，给报名的学员", tint: "coral" }, { id: "rule", label: "便签：规矩", hint: "三百字以内，因为要贴进群里；没有就说没有", tint: "sunshine", rows: 3 },
      { id: "doc", label: "书架：资料", hint: "课程大纲、上课时间表", tint: "sky" }, { id: "skill", label: "菜谱：步骤", hint: "核对时间，写通知，列出变更", tint: "mint" }
    ]}
    pick={{ ask: "又接了一家不相关的客户，怎么办？", options: ["放一起，省事", "另建一个"] }}
    empty="你的桌子，在这儿" copy="复制去用"
    check={(v, p) => p !== "另建一个" ? "wrong:mix" : (v.rule ?? "").length > 220 ? "wrong:paste" : /详尽|详细|完整/.test(v.rule ?? "") && /简短|简洁|以内|不超过/.test(v.rule ?? "") ? "wrong:fight" : ["job", "rule", "doc", "skill"].some((k) => (v[k] ?? "").length < 4) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="桌子，又乱了" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "指令写成小作文", title: "一眼能看完", fix: "只留每次都成立的。别的，上架，或者当场说。", tint: "sunshine" },
      { say: "知识和 Skill 分不清", title: "查，还是做？", fix: "价目表，拿来查。审稿清单，照着做。", tint: "sky" },
      { say: "一个 Project 装所有", title: "一件事，一张桌子", fix: "两家客户、两个班，分开。多建一个，不费事。", tint: "coral" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="桌子，收拾好了"
    keeps={[
      { big: "各就各位", text: "规矩上墙，资料上架，步骤成菜谱", tint: "sky" },
      { big: "下周呢？", text: "还成立，写进指令；作废的，当场说", tint: "sunshine" },
      { big: "分开", text: "不相关的活，各用各的桌子", tint: "coral" }
    ]}
    next="书架上那本，是不是过期了？"
    read={{ title: "Intro to Projects", why: "七分钟官方短片，边看边把自己的搭起来。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/intro-to-projects", length: "7 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>给新同事<br />收拾张桌子</>} lead="说一次，下周不用再说" orbit={["手册放哪？", "第三遍了", "照着做", "给谁看？"]} art={<Desk on={() => true} />} />,
  <DeskPage />, <Bury />, <Week />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
