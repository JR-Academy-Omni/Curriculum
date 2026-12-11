import { useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, RenderedPage, useTurn } from "./components/kit";
import { ANGLE_COMMENT, type CheckId, type Inspection, NARROW, NO_SEMICOLON, PALE, RULE_LINES, askWith, editedFirstPage, inspectStyles, styledFirstPage } from "./day";
import { ChoiceQuestion, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { CodeEditor, CodeLines, FOLDER_PICTURES, copyText, inFolder } from "./pageLab";

const pic = (html: string) => inFolder(html, FOLDER_PICTURES);
const BEFORE = pic(editedFirstPage);
const AFTER = pic(styledFirstPage);
const range = ([from, to]: readonly [number, number]) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

/* ───────────── 1 · welcome：加样式前、后 ───────────── */

const ORBIT = [
  { text: "<style>", code: true },
  { text: "font-size", code: true },
  { text: "CSS" },
  { text: "max-width", code: true },
  { text: "/* */", code: true },
  { text: "640px", code: true }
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
          <div className={`cover-before ${step >= 1 ? "lit" : ""}`}>
            <span className="cover-tag">加样式前</span>
            <BrowserWindow tab="小飞" address="index.html" tilt="left">
              <RenderedPage html={BEFORE} title="加样式前的网页" zoom={0.6} />
            </BrowserWindow>
          </div>
          <div className={`cover-result float ${step >= 2 ? "lit" : ""}`}>
            <span className="cover-tag after">加样式后</span>
            <BrowserWindow tab="小飞" address="index.html" tilt="right">
              <RenderedPage html={AFTER} title="加样式后的网页" zoom={0.62} />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">用样式<br />换个样子</h1>
        <p className="lead cover-in">字一个不改，只换颜色、字号和留白。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>在课上动手 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 3)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>第 3 天的网页</b>改好的 index.html 和两张照片</p>
          <p><b>你用的 AI 助手</b>帮你写第一段样式</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="小飞" address="index.html">
            <RenderedPage html={AFTER} title="加样式后的网页" zoom={0.62} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：head 放样式，body 放内容；一条规则的样子 ───────────── */

const GROUPS = [
  { name: "body", what: "整页：背景、文字颜色、字号、宽度" },
  { name: "h1", what: "大标题：颜色、字号" },
  { name: "img", what: "图片：圆角" }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="长什么样，和写了什么，分开放">
      <div className="two-boxes">
        <article className={`box-card head ${lift(step, 1, "flip")}`}>
          <span className="flow-tag">head 里的 &lt;style&gt;</span>
          <strong>管长什么样</strong>
          <code>{"<style>\n  body { … }\n  h1 { … }\n</style>\n</head>"}</code>
        </article>
        <article className={`box-card body ${lift(step, 2, "flip")}`}>
          <span className="flow-tag">body 里的内容</span>
          <strong>管写了什么，今天一个字不动</strong>
          <code>{"<h1>你好，我是小飞</h1>\n<p>我是小飞老师……</p>\n<img src=\"cat.jpg\" …>"}</code>
        </article>
      </div>
      <div className={`anatomy ${lift(step, 3)}`}>
        <span className="part"><code>font-size</code><small>名字</small></span>
        <span className="part"><code>:</code><small>冒号</small></span>
        <span className="part"><code>18px</code><small>值</small></span>
        <span className="part semi"><code>;</code><small>分号结尾</small></span>
        <span className="means">正文字号 18 像素</span>
      </div>
      <ul className={`groups ${show(step, 4)}`}>
        {GROUPS.map((g) => <li key={g.name}><code>{g.name} {"{ }"}</code>{g.what}</li>)}
      </ul>
    </Frame>
  );
}

/* ───────────── 3 · read：规则一组一组对到页面上 ───────────── */

const READ_FOCUS = [
  { lines: range(RULE_LINES.body), css: "", note: "第 8–15 行 · body：底色、字色、字号、行距" },
  { lines: range(RULE_LINES.width), css: "body{outline:4px dashed #ffd43b;outline-offset:6px}", note: "第 13–14 行 · 最宽 640，上下留 40，左右居中" },
  { lines: range(RULE_LINES.h1), css: "h1{outline:4px solid #ffd43b;outline-offset:4px;border-radius:4px}", note: "第 17–20 行 · h1：深绿色、40 像素" },
  { lines: range(RULE_LINES.img), css: "img{outline:4px solid #ffd43b;outline-offset:4px}", note: "第 21–23 行 · img：圆角 12 像素" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, READ_FOCUS.length);
  const focus = turn === null ? null : READ_FOCUS[turn];
  const html = focus?.css ? AFTER.replace("</style>", `${focus.css}</style>`) : AFTER;
  return (
    <Frame slideId="read" eyebrow="讲解" title="每条规则管页面上的哪一样" tone="night" compact>
      <div className="read wide">
        <CodeLines code={styledFirstPage} from={6} to={25} hot={focus?.lines ?? []} label="index.html 里的样式（第 6–25 行）" className="wrap-lines css" />
        <div className="read-right">
          <BrowserWindow tab="小飞" address="index.html" tilt="left">
            <RenderedPage html={html} title="加了样式的网页" zoom={0.62} />
          </BrowserWindow>
          <p className={`focus-note ${focus ? "on" : ""}`}>{focus ? focus.note : "每条规则后面的 /* */ 说它管什么"}</p>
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
          practiceId="dead-rules"
          question={inLang("背景和字号都对了，可内容还是铺满整页，没有收在中间。最该先查哪里？", "The background and font size are right, but the content still fills the whole width instead of sitting in the middle. What do you check first?")}
          options={[
            { label: inLang("浏览器不认识 max-width", "The browser does not know max-width"), outcome: "wrong:browser" },
            { label: inLang("把样式挪进 body 里", "Move the styles into body"), outcome: "wrong:body" },
            { label: inLang("max-width 上面那一行漏了分号", "The line above max-width is missing its semicolon"), outcome: "correct" }
          ]}
          rightNote="对：漏了分号，它和 max-width 一起失效了"
          retryNote="想一想：从第一条没生效的规则，往上看一行"
        />
        <div className="check-art rise">
          <code className="code-card">{"line-height: 1.7      /* 行距 */\nmax-width: 640px;     /* 内容最宽 640 像素 */"}</code>
          <BrowserWindow tab="小飞" address="index.html" tilt="right">
            <RenderedPage html={pic(NO_SEMICOLON)} title="内容铺满整页的网页" zoom={0.62} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：发要求 → 替换刷新 → 640 改 420 → 改回 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const styled = step >= 2;
  const narrow = step === 3;
  const code = narrow ? NARROW : styledFirstPage;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="加一段样式，再自己改一个数字" compact>
      <div className="demo wide">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI：index.html 加上这段要求</span></div>
            <p className="chat-text small"><Highlighted text="背景暖白色、文字深灰蓝色；正文 18px、行距 1.7；内容最宽 640px、左右居中、上下留 40px；大标题深绿色 40px；图片圆角 12px。只改外观，不改任何内容。" marks={["只改外观，不改任何内容"]} on /></p>
          </div>
          <div className={`editor ${show(step, 2)}`}>
            <div className="editor-bar">
              <span>② AI 加的 &lt;style&gt;（第 7–24 行）</span>
              <span className={`run-pill ${styled ? "on" : ""}`}>{narrow ? "改成 420px，已保存" : "已保存"}</span>
            </div>
            <CodeLines code={code} from={7} to={24} hot={step >= 3 ? [13] : []} focus={step >= 3 ? 13 : null} label="AI 加的样式" className="in-editor wrap-lines css" />
          </div>
        </div>
        <div className="demo-right">
          <span className="task-label">{narrow ? "③ max-width: 420px：中间一栏变窄" : styled ? "刷新：换了样子" : "加样式前"}</span>
          <BrowserWindow tab="小飞" address="index.html">
            <RenderedPage html={pic(styled ? code : editedFirstPage)} title="老师的网页" zoom={0.62} />
          </BrowserWindow>
          <p className={`width-pill ${step >= 3 ? "on" : ""}`}>max-width：{narrow ? "420px" : "640px"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上加样式、改一个数字，浏览器算出来的样式来检查 ───────────── */

const CHECKS: { id: CheckId; text: string }[] = [
  { id: "look", text: "背景、字号、最宽、标题颜色都变了，内容没改" },
  { id: "comments", text: "<style> 在 head 里，里面的注释用 /* */" },
  { id: "contrast", text: "深色字配浅色底，读起来不费劲" },
  { id: "try", text: "自己把 max-width 改成 420px 看过，再改回 640px" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("first-styles");
  const [code, setCode] = useState(editedFirstPage);
  const [result, setResult] = useState<Inspection | null>(null);
  const [before, setBefore] = useState(false);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const tried = useRef(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(styledFirstPage);
    setBefore(false);
  }, [revealed, outcome]);

  const edit = (next: string) => {
    if (/max-width\s*:\s*420px/i.test(next)) tried.current = true;
    setCode(next);
  };
  const check = async () => {
    setBusy(true);
    const next = await inspectStyles(code, editedFirstPage, tried.current);
    setBusy(false);
    setResult(next);
    if (next.kind === "not-html") submit("error");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const copyAsk = async () => { await copyText(askWith(code)); setCopied(true); window.setTimeout(() => setCopied(false), 2000); };

  const stateOf = (id: CheckId) => (done ? "ticked" : result?.kind !== "html" ? "" : result.passed.includes(id) ? "ticked" : "missed");
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：内容没动，样子全换了" };
  else if (revealed) note = { tone: "right", text: "编辑器里是加好样式的文件，样式在第 7–24 行" };
  else if (result?.kind === "not-html") note = { tone: "wrong", text: "这段不像网页代码，从 <!DOCTYPE 贴到 </html>" };
  else if (result?.kind === "html" && result.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="就在这一页，给网页加样式" compact>
      <div className="practice lab">
        <div className="stack">
          <ol className="steps">
            <li>点「看加样式前」，记住原来的样子</li>
            <li>点「复制要求和代码」，发给你的 AI 助手</li>
            <li>把返回的整段贴回编辑器</li>
            <li>把 <code>max-width</code> 改成 420px 看一眼，再改回 640px，点「检查」</li>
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
        <div className="stack">
          <div className="lab-row tall">
            <CodeEditor value={code} onChange={edit} disabled={done} label="index.html"
              tools={<span className="bar-tools">
                <button type="button" className="mini-btn" onClick={() => void copyAsk()}>{copied ? "已复制" : "复制要求和代码"}</button>
                <button type="button" className={`mini-btn ${before ? "" : "ghost"}`} onClick={() => setBefore((b) => !b)}>{before ? "看现在" : "看加样式前"}</button>
              </span>} />
            <div className="live">
              <BrowserWindow tab={before ? "加样式前" : "小飞"} address="index.html">
                <RenderedPage html={pic(before ? editedFirstPage : code)} title={before ? "加样式前的网页" : "你的网页"} zoom={0.45} />
              </BrowserWindow>
            </div>
          </div>
          <div className="check-row">
            <span className="hint">右边按约 800 像素宽的窗口画，改宽度看得出来</span>
            <button type="button" className="run-btn" onClick={() => void check()} disabled={done || busy}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种不对的样子（都是浏览器真画出来的） ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const cards = [
    { tag: "内容没收到中间", html: NO_SEMICOLON, title: "漏了分号", body: "它和下一条规则一起失效。从第一条没生效的规则往上一行找" },
    { tag: "标题没变绿", html: ANGLE_COMMENT, title: "<style> 里写了 <!-- -->", body: "样式里的注释只认 /* 一句话 */，尖括号注释挪到 <style> 外面" },
    { tag: "字看不清", html: PALE, title: "浅色字配浅色底", body: "正文用深色字配浅色底，离屏幕一臂远看着费劲就调深" }
  ];
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="样式不对？先查这三样" tone="night">
      <div className="verify">
        {cards.map((card, i) => (
          <article key={card.tag} className={`fix-card bad ${lift(step, i + 1, "flip")}`}>
            <span className="fix-tag">{card.tag}</span>
            <div className="fix-art">
              <BrowserWindow tab="小飞" address="index.html">
                <RenderedPage html={pic(card.html)} title={card.tag} zoom={0.42} />
              </BrowserWindow>
            </div>
            <p><b>{card.title}</b>{card.body}</p>
          </article>
        ))}
      </div>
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
