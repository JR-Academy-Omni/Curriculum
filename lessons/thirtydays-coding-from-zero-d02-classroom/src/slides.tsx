import { useEffect, useMemo, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, RenderedPage, useTurn } from "./components/kit";
import { ASK, type CheckId, HALF_PAGE, type Inspection, LINES_TO_ADD, SHOWN_LINES, WITH_TWO_LINES, askWith, commentedFirstPage, firstPage, inspectCommented } from "./day";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";
import { CodeEditor, CodeLines, FOLDER_PICTURES, type Folder, copyText, inFolder } from "./pageLab";

const PAGE = inFolder(commentedFirstPage, FOLDER_PICTURES);

/* ───────────── 1 · welcome：深色 3D 封面，带注释的文件 + 多了照片和链接的网页 ───────────── */

const ORBIT = [
  { text: "<!-- -->", code: true },
  { text: "<img>", code: true },
  { text: "photo.jpg", code: true },
  { text: "注释" },
  { text: "<a>", code: true },
  { text: "MDN" }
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
            <BrowserWindow tab="小飞" address="my-first-page/index.html" tilt="right">
              <RenderedPage html={PAGE} title="加了照片和链接的第一个网页" zoom={1.2} />
            </BrowserWindow>
          </div>
          <div className={`cover-code ${step >= 2 ? "lit" : ""}`}>
            <CodeLines code={commentedFirstPage} from={8} to={11} label="带注释的第 8 到 11 行" />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">给网页<br />每一行加注释</h1>
        <p className="lead cover-in">加照片、加链接，再给每一行写一句大白话。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>在课上动手 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>第 1 天的网页</b>my-first-page 文件夹里的 index.html</p>
          <p><b>一张照片</b>你自己的，改名叫 photo.jpg</p>
          <p><b>你用的 AI 助手</b>帮你写注释</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="小飞" address="index.html">
            <RenderedPage html={PAGE} title="加了照片和链接的第一个网页" zoom={1.1} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三张卡依次抬起 ───────────── */

const CARDS = [
  {
    tag: "<img>", title: "图片", note: "src 写图片的文件名，照片和 index.html 放在同一个文件夹",
    art: <img className="idea-photo" src={FOLDER_PICTURES["photo.jpg"]} alt="photo.jpg：小飞的照片" />
  },
  {
    tag: "<a>", title: "链接", note: "href 写网址，中间写别人能点的那几个字",
    art: <span className="idea-link">我在看的 HTML 入门资料</span>
  },
  {
    tag: "<!-- -->", title: "注释", note: "写给人看的一句话，浏览器直接跳过",
    art: <code className="idea-comment">&lt;!-- 标题：页面上最大的那行字 --&gt;</code>
  }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, CARDS.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="今天多三样：图片、链接、注释">
      <ol className="flow">
        {CARDS.map((card, i) => (
          <li key={card.tag} className={lift(step, i + 1, "flip")}>
            <div className={`flow-card ${lifted === i ? "up" : ""}`}>
              <span className="flow-tag">{card.tag}</span>
              <div className="flow-art">{card.art}</div>
              <strong className="flow-title">{card.title}</strong>
              <p>{card.note}</p>
              {i === 2 && <span className={`skip-badge ${show(step, 4)}`}>页面上一个字都不多</span>}
            </div>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/* ───────────── 3 · read：第 8–11 行 → 页面上的哪一块 ───────────── */

const FOCUS = [
  { line: SHOWN_LINES.heading, css: "h1", note: "第 8 行 · 标题 → 最大的那行字" },
  { line: SHOWN_LINES.paragraph, css: "body > p:first-of-type", note: "第 9 行 · 段落 → 下面那句介绍" },
  { line: SHOWN_LINES.image, css: "img", note: "第 10 行 · 图片 → 文件夹里的 photo.jpg" },
  { line: SHOWN_LINES.link, css: "a", note: "第 11 行 · 链接 → 能点的那行字" }
];

function ReadSlide() {
  const step = useStep("read");
  // Segment 1 introduces the file; segments 2–5 walk lines 8–11.
  const turn = useTurn(Number.isFinite(step) ? step - 1 : step, FOCUS.length);
  const focus = turn === null ? null : FOCUS[turn];
  const html = focus ? PAGE.replace("</head>", `<style>${focus.css}{outline:4px solid #ffd43b;outline-offset:4px;border-radius:4px}</style></head>`) : PAGE;
  return (
    <Frame slideId="read" eyebrow="讲解" title="标题、段落、图片、链接，各在第几行" tone="night" compact>
      <div className="read wide">
        <CodeLines code={commentedFirstPage} hot={Object.values(SHOWN_LINES)} focus={focus?.line ?? null} label="带注释的 index.html" className="wrap-lines" />
        <div className="read-right">
          <BrowserWindow tab="小飞" address="index.html" tilt="left">
            <RenderedPage html={html} title="index.html 在浏览器里的样子" zoom={1.25} />
          </BrowserWindow>
          <p className={`focus-note ${focus ? "on" : ""}`}>{focus ? focus.note : "灰色是注释，黄色四行是看得见的内容"}</p>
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
          practiceId="half-page"
          question={inLang("加完注释一刷新，介绍下面的照片不见了，链接还在。最可能是哪里出了问题？", "After adding comments and refreshing, the photo under the intro is gone but the link is still there. What most likely went wrong?")}
          options={[
            { label: inLang("上面那条注释少了结尾的 -->", "The comment above it is missing its closing -->"), outcome: "correct" },
            { label: inLang("照片太大，浏览器放不下", "The photo is too big for the browser"), outcome: "wrong:photo" },
            { label: inLang("注释里写了中文", "The comments are written in Chinese"), outcome: "wrong:chinese" }
          ]}
          rightNote="对：少了 -->，照片那一行被当成注释一起跳过了"
          retryNote="想一想：照片上面那一行的注释，是怎么结尾的？"
        />
        <div className="check-art rise">
          <BrowserWindow tab="小飞" address="index.html" tilt="right">
            <RenderedPage html={inFolder(HALF_PAGE, FOLDER_PICTURES)} title="照片不见了的页面" zoom={1.25} />
          </BrowserWindow>
          <p className="art-caption">刷新以后，看到的是这样</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：加两行 → 发给 AI → 比一眼 → 刷新 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(commentedFirstPage, step === 2, step >= 3);
  const commented = step >= 2;
  const page = step >= 3 ? PAGE : inFolder(WITH_TWO_LINES, FOLDER_PICTURES);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="让 AI 只加注释，不碰代码" compact>
      <div className="demo wide">
        <div className="stack">
          <div className={`chat ${show(step, 1)}`}>
            <div className="chat-head"><span className="task-label">② 发给 AI 的要求（连同整个文件）</span></div>
            <p className="chat-text small"><Highlighted text={ASK.split("\n")[0]} marks={["原来的代码一个字都不要改"]} on /></p>
          </div>
          <div className="editor">
            <div className="editor-bar">
              <span>{commented ? "③ AI 返回的 index.html" : "① 粘好两行的 index.html"}</span>
              <span className={`run-pill ${step >= 3 ? "on" : ""}`}>{step >= 3 ? "标题、图片、链接没被改" : commented ? "正在返回" : "已保存"}</span>
            </div>
            {step === 2
              ? <pre className="editor-code wrap">{typed}<i className="caret" /></pre>
              : step >= 3
                ? <CodeLines code={commentedFirstPage} hot={[8, 10, 11]} label="AI 返回的 index.html" className="in-editor" />
                : <CodeLines code={WITH_TWO_LINES} hot={[10, 11]} label="粘好两行的 index.html" className="in-editor" />}
          </div>
        </div>
        <div className={`demo-right ${lift(step, 0)}`}>
          <span className="task-label">{step >= 3 ? "④ 替换、保存、刷新：页面一点没变" : "刷新浏览器"}</span>
          <BrowserWindow tab="小飞" address="index.html">
            <RenderedPage html={page} title="老师的网页" zoom={1.2} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上加两行、贴回 AI 加好注释的文件，程序检查 ───────────── */

const CHECKS: { id: CheckId; text: string }[] = [
  { id: "add", text: "页面上加了图片和链接" },
  { id: "every", text: "每一行后面都有 <!-- 注释 -->" },
  { id: "match", text: "标题、段落、图片、链接四条注释在对应那一行" },
  { id: "closed", text: "注释都结尾了，页面上看不到注释的字" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("commented-page");
  const [code, setCode] = useState(firstPage);
  const [result, setResult] = useState<Inspection | null>(null);
  const [mine, setMine] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(commentedFirstPage);
    setResult(inspectCommented(commentedFirstPage));
  }, [revealed, outcome]);
  useEffect(() => () => { if (mine) URL.revokeObjectURL(mine); }, [mine]);

  const folder: Folder = useMemo(() => ({ "photo.jpg": mine ?? FOLDER_PICTURES["photo.jpg"] }), [mine]);
  const check = () => {
    const next = inspectCommented(code);
    setResult(next);
    if (next.kind === "not-html") submit("error");
    else if (next.kind === "html") submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const copyAsk = async () => { await copyText(askWith(code)); setCopied(true); window.setTimeout(() => setCopied(false), 2000); };

  const stateOf = (id: CheckId) => (done ? "ticked" : result?.kind !== "html" ? "" : result.passed.includes(id) ? "ticked" : "missed");
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：每一行都会说人话了" };
  else if (revealed) note = { tone: "right", text: "编辑器里是做好的文件，四个关键词在第 8–11 行" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "编辑器是空的，先把网页代码放回来" };
  else if (result?.kind === "not-html") note = { tone: "wrong", text: "这段不像网页代码，从 <!DOCTYPE 贴到 </html>" };
  else if (result?.kind === "html" && result.failed === "match" && result.wrongLine) note = { tone: "wrong", text: `第 ${result.wrongLine} 行的注释和这一行对不上，自己挪一挪` };
  else if (result?.kind === "html" && result.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="就在这一页，给你的网页加注释" compact>
      <div className="practice lab">
        <div className="stack">
          <ol className="steps">
            <li>复制下面两行，粘到编辑器里 <code>&lt;p&gt;</code> 那一行下面</li>
            <li>点「复制要求和代码」，发给你的 AI 助手</li>
            <li>把 AI 返回的整段贴回编辑器，点「检查」</li>
          </ol>
          <CopyBox label="① lines-to-add.txt 里的两行" text={LINES_TO_ADD} />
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
          <div className="folder">
            <span className="task-label">my-first-page 文件夹</span>
            <span className="file-chip doc">index.html</span>
            <span className="file-chip"><img src={folder["photo.jpg"]} alt="" />photo.jpg</span>
            <label className="pick-btn">换成我的照片
              <input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setMine(URL.createObjectURL(file)); }} />
            </label>
          </div>
          <div className="lab-row">
            <CodeEditor value={code} onChange={setCode} disabled={done} label="② index.html"
              tools={<button type="button" className="mini-btn" onClick={() => void copyAsk()}>{copied ? "已复制" : "复制要求和代码"}</button>} />
            <div className="live">
              <BrowserWindow tab="小飞" address="index.html">
                <RenderedPage html={inFolder(code, folder)} title="你的网页在浏览器里的样子" />
              </BrowserWindow>
            </div>
          </div>
          <div className="check-row">
            <span className="hint">改了就会重画右边的网页，像保存后刷新一样</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种不对的样子，依次翻入 ───────────── */

const BROKEN_PICTURE = inFolder(commentedFirstPage.replace('src="photo.jpg"', 'src="photo.jpeg"'), FOLDER_PICTURES);

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="页面不对？对着这三种样子查" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">照片不见了</span>
          <div className="fix-art">
            <BrowserWindow tab="小飞" address="index.html">
              <RenderedPage html={inFolder(HALF_PAGE, FOLDER_PICTURES)} title="少了 --> 的页面" zoom={0.75} />
            </BrowserWindow>
          </div>
          <p><b>有条注释没结尾</b>从消失的地方往上找，第一条没有 --&gt; 的就是它</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">照片是个裂图</span>
          <div className="fix-art">
            <BrowserWindow tab="小飞" address="index.html">
              <RenderedPage html={BROKEN_PICTURE} title="src 写成 photo.jpeg 的页面" zoom={0.75} />
            </BrowserWindow>
          </div>
          <p><b>名字对不上</b>src 写的是 photo.jpeg，文件夹里是 photo.jpg</p>
          <p className={`fix-how ${show(step, 3)}`}>iPhone 照片常是 .heic：Mac 用「预览」打开，「文件 → 导出」选 JPEG</p>
        </article>
        <article className={`fix-card again ${lift(step, 4, "flip")}`}>
          <span className="fix-tag">名字被 AI 换了</span>
          <div className="fix-art diff">
            <code><span>你的</span>&lt;h1&gt;小飞&lt;/h1&gt;</code>
            <code className="bad-line"><span>AI 的</span>&lt;h1&gt;Xiaofei&lt;/h1&gt;</code>
          </div>
          <p><b>粘贴前先比一眼</b>回它一句：只加注释，原来的代码保持不变</p>
        </article>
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
