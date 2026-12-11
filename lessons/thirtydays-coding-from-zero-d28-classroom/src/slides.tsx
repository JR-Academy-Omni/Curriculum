import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { FileWindow, LivePage, MdDoc, clickDelete, showList, trackerDoc } from "./components/live";
import { MAT_DAY28_CHANGE_NOTE, NOTES_DAY27, PROMPT_STEP3, STARTER, TRACKER_HTML, TRACKER_JS, TRACKER_JS_FIXED } from "./course";
import { type FixCheck, type FixInspection, ORIGINAL_FN, cutDeleteEntry, inspectFix } from "./fix";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

const ADDRESS = "你的用户名.github.io/expense-tracker/";
/** Online now (Day 25): 删除 removes an entry at once. */
const BEFORE = trackerDoc(TRACKER_HTML, TRACKER_JS, { after: showList });
/** After today (Day 28): 删除 asks first. */
const AFTER = trackerDoc(TRACKER_HTML, TRACKER_JS_FIXED, { after: showList });
/** The cover: the question already on screen. */
const AFTER_ASKING = trackerDoc(TRACKER_HTML, TRACKER_JS_FIXED, { after: showList + clickDelete(0) });
const FIXED_FN = cutDeleteEntry(TRACKER_JS_FIXED)!.fn;
/** The demo's request: the lesson's words with the teacher's deleteEntry pasted in. */
const DEMO_ASK = PROMPT_STEP3.replace("【贴上 deleteEntry 整个函数】", "（贴进了整个 deleteEntry）");
const COMMON = NOTES_DAY27.slice(NOTES_DAY27.indexOf("## 我看到的共同问题"));

/* ───────────── 1 · welcome：深色 3D 封面，中间是改好的记账小工具 ───────────── */

const ORBIT = [
  { text: "deleteEntry", code: true },
  { text: "试用者 B" },
  { text: "confirm()", code: true },
  { text: "改之前" },
  { text: "Ctrl+Shift+R", code: true },
  { text: "改之后" }
];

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
            <BrowserWindow tab="记账小工具" address={ADDRESS} tilt="right">
              <LivePage doc={AFTER_ASKING} title="改好的记账小工具：点删除先问一句" zoom={0.8} />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">根据反馈<br />改好一处</h1>
        <p className="lead cover-in">从试用记录里挑最影响使用的一处，改好，重新上线，留下前后对比。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">要准备的</span>
          <p><b>试用记录</b>昨天的 user-test-notes.md</p>
          <p><b>文件夹</b>expense-tracker 和 GitHub 上的仓库</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="记账小工具" address={ADDRESS}>
            <LivePage doc={AFTER_ASKING} title="改好的记账小工具：点删除先问一句" zoom={0.8} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三层，从上往下改 ───────────── */

const TIERS = [
  { tone: "coral", label: "会让人丢东西", who: "B", text: "点错删除，那一笔一点就没，找不回来", quote: "“啊，删错了。能撤回吗？”" },
  { tone: "sky", label: "让人困惑", who: "A · C", text: "金额框不说只收数字；不知道数据存在哪", quote: "“要不要写单位？”" },
  { tone: "mint", label: "好看", who: "", text: "比如换个颜色", quote: "" }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先改会让人丢东西的">
      <div className="tiers">
        {TIERS.map((tier, i) => (
          <article key={tier.label} className={`tier tier-${tier.tone} ${lift(step, 0, "flip")} ${step === i + 1 ? "now" : ""}`}>
            <span className="tier-no">{i + 1}</span>
            <div className="tier-main">
              <strong>{tier.label}</strong>
              <p>{tier.who && <em>{tier.who}</em>}{tier.text}</p>
            </div>
            {tier.quote && <p className="tier-quote">{tier.quote}</p>}
          </article>
        ))}
      </div>
      <p className={`rule-foot ${show(step, 3)}`}>今天只改第 1 层那一条，其他的写进第 30 天的“下一步”</p>
    </Frame>
  );
}

/* ───────────── 3 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="fix-first"
          question={inLang("试用记录里有这三条，今天只改一处，先改哪一条？", "Your notes have these three. You fix only one today. Which first?")}
          options={[
            { label: inLang("A：金额填“15块”被拦住", "A: typing 15 bucks gets blocked"), outcome: "wrong:confuse" },
            { label: inLang("把按钮颜色改得好看点", "Make the button colours nicer"), outcome: "wrong:looks" },
            { label: inLang("B：点错删除，那一笔找不回来", "B: a wrong Delete cannot be undone"), outcome: "correct" }
          ]}
          rightNote="对：会让人丢东西的，永远排第一"
          retryNote="问自己：哪条会让人丢掉已经记下的账？"
        />
        <div className="check-art rise">
          <FileWindow name="user-test-notes.md" tilt="right">
            <MdDoc text={COMMON} />
          </FileWindow>
          <p className="art-caption">昨天记下的共同问题</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · read：改之前，在网上重现一次 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="改之前，先重现一次">
      <div className="read2">
        <div className={`stack ${lift(step, 2)}`}>
          <FileWindow name="day28-change-note.md" className="note-file">
            <MdDoc text={MAT_DAY28_CHANGE_NOTE} mark={(line) => line.startsWith("## 改之前") || line.startsWith("- 怎么操作") || line.startsWith("- 页面怎么反应")} />
          </FileWindow>
        </div>
        <div className={`read2-right ${lift(step, 0)}`}>
          <span className="task-label">现在线上这一版：点任意一行的「删除」试试</span>
          <BrowserWindow tab="记账小工具" address={ADDRESS} tilt="left">
            <LivePage doc={BEFORE} title="改之前的记账小工具：点删除，那一笔马上没了" zoom={0.8} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：要求 → 多 3 行的函数 → 本地试 ───────────── */

/** The comment and the 3 lines added today (0-based, in FIXED_FN). */
const NEW_LINES = [1, 2, 3, 4];

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(FIXED_FN, step === 1, step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="只加 3 行" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI 的要求</span></div>
            <p className="chat-text small"><Highlighted text={DEMO_ASK} marks={["只在这个函数里加一个删除前的确认", "只给我改好的这个函数"]} on /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar">
              <span>② AI 改好的 deleteEntry</span>
              <span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "只多了 3 行" : "正在打出"}</span>
            </div>
            {step >= 2 ? (
              <ol className="code-lines fn-lines">
                {FIXED_FN.split("\n").map((line, i) => (
                  <li key={i} className={NEW_LINES.includes(i) ? "focus" : step >= 3 && i > 4 ? "content" : ""}><span className="ln">{i + 1}</span><code>{line}</code></li>
                ))}
              </ol>
            ) : (
              <pre className="editor-code">{typed}<i className={step === 1 ? "caret" : "caret off"} /></pre>
            )}
          </div>
        </div>
        <div className={`demo-right ${lift(step, 3)}`}>
          <span className="task-label">③ 双击 index.html：点删除，先取消，再确定</span>
          <BrowserWindow tab="记账小工具" address="index.html">
            <LivePage doc={AFTER} title="改好的记账小工具：点删除会先问" zoom={0.8} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴回改好的函数 → 程序核对 → 在页面里真的点一次 → 上线后确认 ───────────── */

const CHECKS: { id: FixCheck | "tried" | "live"; text: string }[] = [
  { id: "confirm", text: "deleteEntry 开头先问一句，点取消就 return" },
  { id: "same", text: "下面的 filter、saveEntries、render 原样不动，别处没改" },
  { id: "tried", text: "在右边点删除：取消那一笔还在，确定才删掉" },
  { id: "live", text: "传到 GitHub，网上的网址强制刷新后也会先问；改动记录写好前后" }
];
/** The learner's deleteEntry put into the Day 25 app.js, the rest unchanged. */
const withFn = (fn: string) => STARTER.replace(ORIGINAL_FN, () => fn);

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("confirm-delete");
  const [code, setCode] = useState(ORIGINAL_FN);
  const [result, setResult] = useState<FixInspection | null>(null);
  const [previewFn, setPreviewFn] = useState<string | null>(null);
  const [tried, setTried] = useState({ cancel: false, ok: false });
  const [live, setLive] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const codeOk = result?.kind === "code" && !result.failed;
  const triedBoth = tried.cancel && tried.ok;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(FIXED_FN);
    setResult(inspectFix(FIXED_FN));
    setPreviewFn(FIXED_FN);
  }, [revealed, outcome]);

  // All four in place, in whatever order they happened: the task is done.
  useEffect(() => {
    if (!done && codeOk && triedBoth && live === true) submit("correct");
  }, [codeOk, triedBoth, live]);

  const check = () => {
    const next = inspectFix(code);
    setResult(next);
    if (next.kind !== "code") { submit("error"); return; }
    setPreviewFn(next.fn);
    setTried({ cancel: false, ok: false });
    if (next.failed) submit(`wrong:${next.failed}`);
  };
  const confirmLive = (yes: boolean) => {
    if (done) return;
    setLive(yes);
    if (!yes) submit("wrong:live");
  };

  const stateOf = (id: FixCheck | "tried" | "live") => {
    if (done) return "ticked";
    if (id === "live") return live === true ? "ticked" : live === false ? "missed" : "";
    if (id === "tried") return triedBoth ? "ticked" : "";
    if (result?.kind !== "code") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：网上那一版点删除会先问了" };
  else if (revealed) note = { tone: "right", text: "下面是改好的 deleteEntry，照着改你自己的 app.js" };
  else if (result && result.kind !== "code") note = { tone: "wrong", text: "从 function deleteEntry 复制到它最后那个大括号" };
  else if (result?.kind === "code" && result.failed === "no-confirm") note = { tone: "wrong", text: "开头还没有确认：if (!confirm(…)) { return; }" };
  else if (result?.kind === "code" && result.failed === "not-top") note = { tone: "wrong", text: "确认要放在 deleteEntry 的第一行" };
  else if (result?.kind === "code" && result.failed === "changed") note = { tone: "wrong", text: "只加那 3 行，别的一个字都别动" };
  else if (live === false) note = { tone: "wrong", text: "等一两分钟，强制刷新网上的网址再试" };
  else if (codeOk && !triedBoth) note = { tone: "right", text: "代码对了。在右边点一次删除：先取消，再确定" };
  else if (codeOk && live !== true) note = { tone: "right", text: "本地没问题了。上线后在网上试过，再点「看到了」" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="给删除加一句确认" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>复制 ① 的要求，贴上你的 deleteEntry，发给 AI</li>
            <li>把 AI 改好的函数贴进 ② 的框，点「检查」</li>
            <li>在右下的页面里点删除，先取消、再确定</li>
            <li>把 app.js 传到 GitHub，在网上的网址里强制刷新再试</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  {item.id === "live" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirmLive(true)}>看到了</button>
                      <button type="button" className="not-yet" onClick={() => confirmLive(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <CopyBox label="① 要求：把【】换成你的 deleteEntry" text={PROMPT_STEP3} />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 贴回改好的 deleteEntry</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <div className="paste-row">
              <textarea value={code} onChange={(event) => setCode(event.target.value)} spellCheck={false} aria-label="改好的 deleteEntry" disabled={done} />
              <div className="paste-preview">
                {previewFn ? (
                  <LivePage doc={trackerDoc(TRACKER_HTML, withFn(previewFn), { after: showList })} title="用你的 deleteEntry 跑起来的记账小工具" zoom={0.7}
                    onTracker={(answer) => setTried((t) => ({ ...t, [answer]: true }))} />
                ) : <span>点「检查」后，这里用你的代码跑起来</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：本地和网上是两份；三个坑 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="本地和网上，是两份" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">只在本地试</span>
          <div className="fix-art two-copies"><span>你电脑上的 app.js</span><b>≠</b><span>网上的 app.js</span></div>
          <p><b>上传 app.js，再到网上试</b>试用者打开的是网上那一份</p>
          <p className={`fix-how ${show(step, 1)}`}>强制刷新：Ctrl+Shift+R；Mac 上 Chrome 按 Cmd+Shift+R，Safari 按 Cmd+Option+R</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">一次改三四处</span>
          <div className="fix-art said"><span className="kept">今天只改一处</span></div>
          <p><b>出了新问题，分不清是哪处</b>其他的写进第 30 天的下一步</p>
        </article>
        <article className={`fix-card bad ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">先改了颜色</span>
          <div className="fix-art said"><s>换个好看的颜色</s></div>
          <p><b>先问：哪条会让人丢东西？</b>那一条排第一</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 1)}`}>
        <b>等了还是老样子</b>GitHub 重新发布要一点时间；仍不行，到仓库的 Settings → Pages 看最近一次发布完成没有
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
  <CheckSlide key="check" />,
  <ReadSlide key="read" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
