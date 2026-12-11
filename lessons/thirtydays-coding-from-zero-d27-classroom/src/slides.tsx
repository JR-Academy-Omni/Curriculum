import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { FileWindow, LivePage, MdDoc, showList, trackerDoc, typeEntry } from "./components/live";
import { MAT_TEST_TASK, PROMPT_STEP5, REFERENCE, STARTER, TRACKER_HTML, TRACKER_JS } from "./course";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { type NoteCheck, type NotesInspection, inspectNotes } from "./notes";
import { useStep } from "./lessonContext";

const ADDRESS = "你的用户名.github.io/expense-tracker/";
/** The tracker as the testers open it: Day 25's index.html and app.js, three entries already in. */
const TRACKER = trackerDoc(TRACKER_HTML, TRACKER_JS);
/** Tester A's moment, replayed by the real code: 15块 in the amount box, then 添加. */
const TRACKER_A = trackerDoc(TRACKER_HTML, TRACKER_JS, { after: typeEntry("15块", "午饭") });
/** The same tracker scrolled to its list, where B clicked 删除. */
const TRACKER_LIST = trackerDoc(TRACKER_HTML, TRACKER_JS, { after: showList });
/** The opening line testers hear, from test-task.md. */
const OPENING = MAT_TEST_TASK.split("\n").find((line) => line.startsWith("> "))!.slice(2);
/** One tester's part of the teacher's notes. */
const testerPart = (who: "A" | "B" | "C") => {
  const start = REFERENCE.indexOf(`## 试用者 ${who}`);
  const end = REFERENCE.indexOf("\n## ", start + 4);
  return REFERENCE.slice(start, end);
};
const field = (part: string, name: string) => part.split("\n").find((line) => line.startsWith(`- ${name}`))!.split("：").slice(1).join("：");

/* ───────────── 1 · welcome：深色 3D 封面，中间是今天的成品：试用记录 ───────────── */

const ORBIT = [
  { text: "试用者 A" },
  { text: "“能撤回吗？”" },
  { text: "试用者 B" },
  { text: "test-task.md", code: true },
  { text: "试用者 C" },
  { text: "停 10 秒就记" }
];
const COVER_NOTES = REFERENCE.slice(0, REFERENCE.indexOf("## 试用者 C")).replace("网址：https://你的用户名.github.io/expense-tracker/\n", "");

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <FileWindow name="user-test-notes.md" tilt="right">
              <MdDoc text={COVER_NOTES} className="small" />
            </FileWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">找 3 个人试用<br />记下卡点</h1>
        <p className="lead cover-in">一份试用记录：3 个人打开你的网址，分别卡在哪里、问了什么。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">要准备的</span>
          <p><b>网址</b>昨天上线的记账小工具</p>
          <p><b>3 个人</b>每人 5 分钟，当面或视频通话都行</p>
        </div>
        <div className="cover-result-phone">
          <FileWindow name="user-test-notes.md">
            <MdDoc text={COVER_NOTES} className="small" />
          </FileWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：试用时的四条规矩，卡片轮流抬起 ───────────── */

const RULES = [
  { no: "1", title: "只说一句任务", say: OPENING.split("。")[1] + "。", note: "不加“按钮在下面”这种提示" },
  { no: "2", title: "不碰，不指", say: "你觉得应该怎么弄？", note: "对方问怎么弄，只回这一句" },
  { no: "3", title: "停 10 秒就记", say: "停在哪里？看着什么？", note: "停下来就是卡住了" },
  { no: "4", title: "原话照抄", say: "有没有哪里让你犹豫？", note: "用完再问这一句，回答也照抄" }
];

function IdeaSlide() {
  const step = useStep("idea");
  const review = !Number.isFinite(step);
  // In class: all four cards are on the table; segment 2 raises card 1, 3 card 2, 4 cards 3 and 4.
  const isUp = (i: number) => !review && (step === i + 1 || (step === 3 && i >= 2));
  return (
    <Frame slideId="idea" eyebrow="讲解" title="坐在旁边，闭上嘴">
      <ol className="rules">
        {RULES.map((rule, i) => (
          <li key={rule.no} className={lift(step, 0, "flip")}>
            <div className={`rule-card ${isUp(i) ? "up" : ""}`}>
              <span className="flow-no">{rule.no}</span>
              <strong className="rule-title">{rule.title}</strong>
              <p className="rule-say">{rule.say}</p>
              <p className="rule-note">{rule.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={`rule-foot ${show(step, 0)}`}>你今天不是老师，是坐在旁边的记录员</p>
    </Frame>
  );
}

/* ───────────── 3 · read：空话 vs 具体动作，右边是真的记账小工具 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="卡点要写成具体动作">
      <div className="read2">
        <div className="stack">
          <div className="vague-card rise">
            <span className="tag bad">没法用</span>
            <p>“整体还行，有点不好用”</p>
          </div>
          <div className={`concrete-card ${lift(step, 2)}`}>
            <span className="tag ok">能拿来改</span>
            <dl>
              <dt>哪一步</dt><dd>记一笔午饭，填金额</dd>
              <dt>做了什么</dt><dd>金额框填了“15块”，点添加</dd>
              <dt>页面怎么反应</dt><dd>下面出现一行红字，A 盯着看了一会儿，删掉“块”字才成功</dd>
            </dl>
          </div>
          <div className={`quote-card ${lift(step, 3)}`}>
            <span className="tag quote">原话，放进引号</span>
            <p>{field(testerPart("A"), "原话")}</p>
          </div>
        </div>
        <div className={`read2-right ${lift(step, 1)}`}>
          <span className="task-label">试用者 A 看到的</span>
          <BrowserWindow tab="记账小工具" address={ADDRESS} tilt="left">
            <LivePage doc={TRACKER_A} title="记账小工具：金额填 15块 后点添加" zoom={0.85} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="how-to-answer"
          question={inLang("试用者盯着屏幕问你：“这个怎么弄？”你该怎么回？", "A tester stares at the screen and asks you: How do I do this? What do you answer?")}
          options={[
            { label: inLang("金额框在上面，填好点添加", "The amount box is at the top, fill it in and click Add"), outcome: "wrong:hint" },
            { label: inLang("你觉得应该怎么弄？", "How do you think it works?"), outcome: "correct" },
            { label: inLang("来，我帮你点一下", "Here, let me click it for you"), outcome: "wrong:touch" }
          ]}
          rightNote="对：把问题还给他，接着看他怎么想"
          retryNote="想一想：今天是来看他自己会怎么用的"
        />
        <div className="check-art rise">
          <BrowserWindow tab="记账小工具" address={ADDRESS} tilt="right">
            <LivePage doc={TRACKER} title="试用者打开的记账小工具" />
          </BrowserWindow>
          <p className="art-caption">试用者看着的就是这个页面</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：小飞的 3 份记录 + 让 AI 找共同问题 ───────────── */

const TESTERS = (["A", "B", "C"] as const).map((who) => {
  const part = testerPart(who);
  return { who, device: field(part, "设备"), time: field(part, "用时"), stuck: field(part, "卡在哪里"), words: field(part, "原话") };
});

function DemoSlide() {
  const step = useStep("demo");
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="我的 3 份记录" compact>
      <div className="demo2">
        <div className="tester-stack">
          {TESTERS.map((t, i) => (
            <article key={t.who} className={`tester-card ${lift(step, i, "flip")} ${step === i ? "now" : ""}`}>
              <header><span className="who">试用者 {t.who}</span><span className="meta">{t.device} · {t.time}</span></header>
              <p className="stuck">{t.stuck}</p>
              <p className="words">{t.words}</p>
            </article>
          ))}
        </div>
        <div className="stack">
          <div className={lift(step, 1)}>
            <span className="task-label">B 的那一下：列表里已有 3 笔，点任意一行的删除试试</span>
            <div className="demo2-browser">
              <BrowserWindow tab="记账小工具" address={ADDRESS}>
                <LivePage doc={TRACKER_LIST} title="记账小工具：点删除，那一笔马上没了" zoom={0.8} />
              </BrowserWindow>
            </div>
          </div>
          <div className={show(step, 3)}>
            <CopyBox label="3 份都记好后，发给 AI 找共同问题" text={PROMPT_STEP5} />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在课堂里写试用记录，程序逐条核对 ───────────── */

const CHECKS: { id: NoteCheck; text: string }[] = [
  { id: "testers", text: "3 位试用者 A、B、C 都有一节，不写全名和手机号" },
  { id: "concrete", text: "每人至少一处具体卡点：哪一步、做了什么、页面怎么反应" },
  { id: "quote", text: "每人至少一句原话，放在引号里" },
  { id: "common", text: "共同问题写 2 到 3 条，每条标着是谁遇到的" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("test-notes");
  const [notes, setNotes] = useState(STARTER);
  const [result, setResult] = useState<NotesInspection | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setNotes(REFERENCE);
    setResult(inspectNotes(REFERENCE));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectNotes(notes);
    setResult(next);
    if (next.kind === "empty") submit("error");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };

  const stateOf = (id: NoteCheck) => {
    if (done) return "ticked";
    if (result?.kind !== "notes") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：这份记录明天就能用来挑要改的地方" };
  else if (revealed) note = { tone: "right", text: "右边是小飞的记录，照这个样子写你自己的 3 个人" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "先请一位试用，把看到的写进试用者 A" };
  else if (result?.kind === "notes" && result.failed) note = { tone: "wrong", text: result.hint };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="写下你的试用记录" compact>
      <div className="practice">
        <div className="stack">
          <div className="opening">
            <span className="task-label">① 开场白：照着念，一个字都别加</span>
            <p>{OPENING}</p>
          </div>
          <ol className="steps">
            <li>把网址发给试用者 A，念开场白，然后闭嘴看</li>
            <li>A 一停下、一开口，就记进右边的框；B、C 一样</li>
            <li>用完问一句“有没有哪里让你犹豫？”，回答也照抄</li>
            <li>写好共同问题，点「检查」</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="paste-box notes-box">
          <div className="paste-head">
            <span className="task-label">② 你的 user-test-notes.md</span>
            <span className="head-btns">
              <CopyButton text={notes} />
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </span>
          </div>
          <textarea className="notes-area" value={notes} onChange={(event) => setNotes(event.target.value)} spellCheck={false} aria-label="试用记录" disabled={done} />
        </div>
      </div>
    </Frame>
  );
}

/** Copies the learner's own notes so they can keep them as user-test-notes.md. */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch { return; }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return <button type="button" className="ghost-btn" onClick={() => void copy()}>{copied ? "已复制" : "复制整份"}</button>;
}

/* ───────────── 7 · verify：三个常见错，卡片依次翻入 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个最常见的错" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">边看边解释</span>
          <div className="fix-art said"><s>“这里要先选日期”</s></div>
          <p><b>忍住，等对方用完再说</b>你一开口，真正的卡点就被你填平了</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">写成空话</span>
          <div className="fix-art said"><s>“整体还行，有点不好用”</s></div>
          <p><b>写具体动作</b>在哪个框填了什么、点了什么、页面显示了什么</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">改写原话</span>
          <div className="fix-art said"><span className="kept">“啊，删错了。能撤回吗？”</span></div>
          <p><b>照抄，放进引号</b>原话里的疑问，比你的总结更能说明问题</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>AI 加了没人提过的建议</b>比如加图表、加登录：删掉。共同问题每条都要能在某位试用者的记录里找到出处
      </p>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${lift(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ReadSlide key="read" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
