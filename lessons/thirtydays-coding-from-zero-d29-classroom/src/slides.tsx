import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { LivePage, trackerDoc } from "./components/live";
import { type CardCheck, type CardInspection, ITEM_AFTER, ITEM_BEFORE, homeDoc, inspectCard, withItem } from "./card";
import { HOME_JS_AFTER, HOME_JS_BEFORE, PROMPT_STEP6, TRACKER_HTML, TRACKER_JS } from "./course";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

const HOME_ADDRESS = "你的用户名.github.io/homepage/";
const TRACKER_ADDRESS = "https://你的用户名.github.io/expense-tracker/";
/** Scroll the homepage so the three cards are in view. */
const toWork = `<script>document.getElementById("work").scrollIntoView({ block: "start" });</script>`;
const HOME_BEFORE = homeDoc(HOME_JS_BEFORE);
const HOME_AFTER = homeDoc(HOME_JS_AFTER);
const HOME_AFTER_CARDS = HOME_AFTER.replace("</body>", () => `${toWork}\n</body>`);
const TRACKER = trackerDoc(TRACKER_HTML, TRACKER_JS);
/** The reference text, cut into the three sentences the lesson asks for. */
const CARD_TEXT = /text: "([^"]*)"/.exec(ITEM_AFTER)![1];

/* ───────────── 1 · welcome：深色 3D 封面，中间是主页上的作品卡片 ───────────── */

const ORBIT = [
  { text: "script.js", code: true },
  { text: "AI 写了第一版" },
  { text: "link", code: true },
  { text: "我定的规则" },
  { text: "linkText", code: true },
  { text: "做过的事" }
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
            <BrowserWindow tab="小飞的个人主页" address={HOME_ADDRESS} tilt="right">
              <LivePage doc={HOME_AFTER} title="个人主页：做过的事里多了记账小工具的链接" zoom={0.85} />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">把小工具<br />写进个人主页</h1>
        <p className="lead cover-in">卡片写清它解决什么、怎么做的、AI 和你各做了什么，点一下就打开。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">要准备的</span>
          <p><b>主页</b>第 13 天的 index.html 和 script.js</p>
          <p><b>记录</b>第 26 天的网址，第 23、28 天的改动记录</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="小飞的个人主页" address={HOME_ADDRESS}>
            <LivePage doc={HOME_AFTER} title="个人主页：做过的事里多了记账小工具的链接" zoom={0.85} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：3 句话，三张卡依次翻起 ───────────── */

const SENTENCES = [
  { tone: "sky", label: "解决什么", text: CARD_TEXT.split("。")[0] + "。", from: "" },
  { tone: "sunshine", label: "AI 做了什么", text: "AI 写了第一版。", from: "" },
  { tone: "mint", label: "你自己定了什么", text: "输入金额的毛病、删除前确认和导出 CSV 是我自己定的规则、自己测的。", from: "第 22 天修金额 · 第 23 天拒绝一处 AI 改动 · 第 28 天加删除确认" }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先写 3 句话">
      <ol className="sentences">
        {SENTENCES.map((s, i) => (
          <li key={s.label} className={lift(step, 0, "flip")}>
            <div className={`sentence-card wash-${s.tone} ${step === i + 1 ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <strong>{s.label}</strong>
              <p>{s.text}</p>
              {s.from && <span className="from">{s.from}</span>}
            </div>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/* ───────────── 3 · read：只改第 3 项的三个字段 ───────────── */

const FIELD_OF_STEP: Record<number, string[]> = { 1: ["text"], 2: ["link", "linkText"], 3: ["text", "link", "linkText"] };

function ReadSlide() {
  const step = useStep("read");
  const review = !Number.isFinite(step);
  const after = review || step >= 1;
  const item = after ? ITEM_AFTER : ITEM_BEFORE;
  const focus = review ? [] : FIELD_OF_STEP[step] ?? [];
  const rendered = review || step >= 3;
  return (
    <Frame slideId="read" eyebrow="讲解" title="只改第 3 项的三个字段" tone="night">
      <div className="read">
        <div className="stack">
          <span className="task-label">script.js · projects 第 3 项{after ? "（改之后）" : "（第 13 天的样子）"}</span>
          <ol className="code-lines item-lines" aria-label="projects 第 3 项">
            {item.split("\n").map((line, i) => {
              const name = /^\s*(\w+):/.exec(line)?.[1] ?? "";
              const changed = after && ["text", "link", "linkText"].includes(name);
              return (
                <li key={i} className={`${changed ? "content" : ""} ${focus.includes(name) ? "focus" : ""}`}>
                  <span className="ln">{i + 1}</span><code>{line}</code>
                </li>
              );
            })}
          </ol>
          <p className={`focus-note ${show(step, 1)}`}>中间要用引号，就用中文引号“”；英文双引号会把整行截断</p>
        </div>
        <div className="read-right">
          <BrowserWindow tab="小飞的个人主页" address={rendered ? HOME_ADDRESS : "index.html"} tilt="left">
            <LivePage doc={(rendered ? HOME_AFTER_CARDS : HOME_BEFORE.replace("</body>", () => `${toWork}\n</body>`))} title="主页上做过的事这一块" zoom={0.85} />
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
          practiceId="card-text"
          question={inLang("这三段卡片说明，哪一段最好？", "Which of these three card texts is best?")}
          options={[
            { label: inLang("全部由我独立开发完成，功能齐全。", "Built entirely by me on my own, fully featured."), outcome: "wrong:overclaim" },
            { label: inLang(CARD_TEXT, "Records each expense and adds up the total and each category, and keeps them after a refresh. AI wrote the first version; the amount check, the confirm-before-delete and the CSV export are rules I decided and tested myself."), outcome: "correct" },
            { label: inLang("一个记账工具。", "An expense tool."), outcome: "wrong:vague" }
          ]}
          rightNote="对：解决什么、AI 做的、你定的，三件事都在"
          retryNote="找那段把 AI 和你自己分开写的"
        />
        <div className="check-art rise">
          <BrowserWindow tab="小飞的个人主页" address={HOME_ADDRESS} tilt="right">
            <LivePage doc={HOME_BEFORE.replace("</body>", () => `${toWork}\n</body>`)} title="还没改的卡片：第 26 天上线" zoom={0.85} />
          </BrowserWindow>
          <p className="art-caption">第 3 张卡片现在只写着“第 26 天上线”</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：改好的四行 → 主页 → 点进记账小工具 → 请 AI 挑毛病 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ITEM_AFTER, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="改卡片，再上线" compact>
      <div className="demo">
        <div className="stack">
          <div className="editor">
            <div className="editor-bar">
              <span>① script.js · projects 第 3 项</span>
              <span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已保存" : "正在改"}</span>
            </div>
            <pre className="editor-code item-code">{step >= 1 ? ITEM_AFTER : typed}<i className={step === 0 ? "caret" : "caret off"} /></pre>
          </div>
          <div className={show(step, 3)}>
            <CopyBox label="④ 上传以后，把说明发给 AI 挑毛病" text={PROMPT_STEP6} />
          </div>
        </div>
        <div className="demo-right two-windows">
          <div className={lift(step, 1)}>
            <span className="task-label">② 双击主页：卡片上多了链接</span>
            <BrowserWindow tab="小飞的个人主页" address="index.html">
              <LivePage doc={HOME_AFTER_CARDS} title="改好的主页：卡片上是打开记账小工具" zoom={0.8} />
            </BrowserWindow>
          </div>
          <div className={lift(step, 2)}>
            <span className="task-label">③ 点一下：打开的是网上的记账小工具</span>
            <BrowserWindow tab="记账小工具" address={TRACKER_ADDRESS}>
              <LivePage doc={TRACKER} title="点卡片后打开的记账小工具" zoom={0.8} />
            </BrowserWindow>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：改第 3 项 → 程序核对 → 用你的代码画出卡片 → 上线后确认 ───────────── */

const CHECKS: { id: CardCheck | "live"; text: string }[] = [
  { id: "quote", text: "四行都是 名字: \"值\" 的样子，引号没坏" },
  { id: "text", text: "说明分开写了 AI 做的和你自己定的" },
  { id: "link", text: "link 是你自己的 https 网址，linkText 是能点的字" },
  { id: "live", text: "传到 homepage 仓库后，手机上点卡片能打开记账小工具" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("showcase-card");
  const [code, setCode] = useState(ITEM_BEFORE);
  const [result, setResult] = useState<CardInspection | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [live, setLive] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const codeOk = result?.kind === "item" && !result.failed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(ITEM_AFTER);
    setPreview(ITEM_AFTER);
  }, [revealed, outcome]);

  useEffect(() => {
    if (!done && codeOk && live === true) submit("correct");
  }, [codeOk, live]);

  const check = () => {
    const next = inspectCard(code);
    setResult(next);
    if (next.kind === "missing") { submit("error"); return; }
    setPreview(code);
    if (next.failed) submit(`wrong:${next.failed}`);
  };
  const confirmLive = (yes: boolean) => {
    if (done) return;
    setLive(yes);
    if (!yes) submit("wrong:live");
  };

  const stateOf = (id: CardCheck | "live") => {
    if (done) return "ticked";
    if (id === "live") return live === true ? "ticked" : live === false ? "missed" : "";
    if (result?.kind !== "item") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  const HINT: Record<string, string> = {
    quote: "每个值两头一个英文双引号，中间的引号换成中文“”",
    text: "写一句 AI 做了什么，再写一句你自己定了什么",
    overclaim: "别写全部独立完成，照实分开写",
    link: "换成你第 26 天的 https 网址，用你自己的用户名"
  };
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：主页上有了一张说得清、点得开的作品卡片" };
  else if (revealed) note = { tone: "right", text: "右边是小飞的第 3 项，网址换成你自己的用户名" };
  else if (result?.kind === "missing") note = { tone: "wrong", text: "把第 3 项从 { 到 } 整块贴回来" };
  else if (result?.kind === "item" && result.failed) note = { tone: "wrong", text: HINT[result.failed] };
  else if (live === false) note = { tone: "wrong", text: "关掉手机上的标签页重开，或等几分钟再看" };
  else if (codeOk && live !== true) note = { tone: "right", text: "代码对了。上传 script.js，在手机上点过卡片，再点「看到了」" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="把你的卡片改成真的" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>先写 3 句话：解决什么、AI 做了什么、你定了什么</li>
            <li>在 ② 的框里改 text、link、linkText，点「检查」</li>
            <li>同样改进你的 script.js，双击主页点一下卡片</li>
            <li>把 script.js 传到 homepage 仓库，在手机上再点一次</li>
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
          <CopyBox label="① 上线后发给 AI：只挑毛病，不替你重写" text={PROMPT_STEP6} />
        </div>
        <div className="paste-box">
          <div className="paste-head">
            <span className="task-label">② 你的 projects 第 3 项</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
          <textarea className="item-area" value={code} onChange={(event) => setCode(event.target.value)} spellCheck={false} aria-label="projects 第 3 项" disabled={done} />
          <div className="paste-preview card-preview">
            {preview !== null ? (
              <LivePage doc={homeDoc(withItem(preview)).replace("</body>", () => `${toWork}\n</body>`)} title="用你的第 3 项画出来的卡片" zoom={0.8} />
            ) : <span>点「检查」后，这里用你的代码画出卡片</span>}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个常见的错 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的错" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">链接还是空的</span>
          <div className="fix-art said"><s>linkText: "第 26 天上线"</s></div>
          <p><b>换成网址和能点的字</b>上传后在网上点一次确认</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">写成全部独立开发</span>
          <div className="fix-art said"><s>“全部独立开发”</s></div>
          <p><b>照实分开写</b>AI 写了第一版；规则是你定的、你测的</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">只在本地看</span>
          <div className="fix-art said"><span className="kept">script.js → homepage 仓库</span></div>
          <p><b>上传，再用手机打开网上的主页</b>手机上还是旧的：关掉标签页重开，或等几分钟</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>传之前看一眼</b>传的是主页的 script.js，不是记账小工具的 app.js；传错了，在仓库里点开那个文件，用垃圾桶图标删掉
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
