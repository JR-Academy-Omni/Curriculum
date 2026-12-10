import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, RenderedPage, prefersStill, useTurn } from "./components/kit";
import { ASK, CONTENT_LINES, COVER_HTML, DEMO_ASK, DEMO_HTML, type Inspection, type PageCheck, inspectPage } from "./firstPage";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── 1 · welcome：深色 3D 封面，中间是今天的成品 ───────────── */

const ORBIT = [
  { text: "index.html", code: true },
  { text: "<h1>", code: true },
  { text: "浏览器" },
  { text: "<p>", code: true },
  { text: "文本编辑器" },
  { text: "<title>", code: true }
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
            <BrowserWindow tab="你的名字" address="index.html" tilt="right">
              <RenderedPage html={COVER_HTML} title="你的第一个网页：名字和一句话介绍" zoom={1.7} />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">让 AI 写出<br />第一个网页</h1>
        <p className="lead cover-in">一个 index.html，在浏览器里打开，写着你的名字和一句话介绍。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">只要准备两样，电脑上本来就有</span>
          <p><b>浏览器</b>Chrome、Edge、Safari 都行</p>
          <p><b>文本编辑器</b>Windows 记事本、Mac 文本编辑</p>
        </div>
        {/* AI 匠人 App portrait: no 3D scene, the result sits under the text. */}
        <div className="cover-result-phone">
          <BrowserWindow tab="你的名字" address="index.html">
            <RenderedPage html={COVER_HTML} title="你的第一个网页：名字和一句话介绍" zoom={1.4} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：写 → 存 → 打开，节点轮流抬起 ───────────── */

function MiniEditor() {
  return (
    <div className="mini-editor" aria-hidden>
      <i className="w60" /><i className="w40 hot" /><i className="w80 hot" /><i className="w50" />
    </div>
  );
}
function MiniFile() {
  return (
    <div className="mini-file" aria-hidden>
      <svg viewBox="0 0 60 76"><path d="M4 2h36l16 16v56H4z" fill="currentColor" opacity=".14" /><path d="M4 2h36l16 16v56H4z M40 2v16h16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" /></svg>
      <span>index<b>.html</b></span>
    </div>
  );
}
function MiniBrowser() {
  return (
    <div className="mini-browser" aria-hidden>
      <span className="mini-bar"><i /><i /><i /></span>
      <strong>你的名字</strong>
      <span className="mini-line" />
    </div>
  );
}

const FLOW = [
  { verb: "写", title: "在文本编辑器里写 HTML", note: "HTML 是网页的骨架：用尖括号标出哪是标题、哪是一段话", art: <MiniEditor /> },
  { verb: "存", title: "存成 index.html", note: "最后那截 .html 叫文件扩展名，告诉电脑：这是一个网页", art: <MiniFile /> },
  { verb: "开", title: "用浏览器打开", note: "浏览器读懂尖括号，把文字画成网页", art: <MiniBrowser /> }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, FLOW.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="网页就是一个文本文件">
      <ol className="flow">
        {FLOW.map((node, i) => (
          <li key={node.verb} className={lift(step, i + 1, "flip")}>
            <div className={`flow-card ${lifted === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <div className="flow-art">{node.art}</div>
              <strong className="flow-title"><em>{node.verb}</em>{node.title}</strong>
              <p>{node.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <svg className={`flow-line ${show(step, 3)}`} viewBox="0 0 1456 40" aria-hidden>
        <path d="M240 20 H1216" fill="none" strokeWidth="3" strokeDasharray="10 9">{!prefersStill() && <animate attributeName="stroke-dashoffset" from="38" to="0" dur="1.2s" repeatCount="indefinite" />}</path>
        <path d="M1204 10 L1218 20 L1204 30" fill="none" strokeWidth="3" />
      </svg>
    </Frame>
  );
}

/* ───────────── 3 · read：文件里的哪一行 → 浏览器里的哪个字 ───────────── */

const FOCUS_ORDER: PageCheck[] = ["heading", "intro", "title"];
const FOCUS_NOTE: Record<PageCheck, string> = {
  heading: "第 8 行 · h1 大标题 → 页面上最大的字",
  intro: "第 9 行 · p 一段话 → 下面的正文",
  title: "第 5 行 · title → 浏览器标签上的字"
};
const FOCUS_STYLE: Record<PageCheck, string> = {
  heading: "h1{outline:4px solid #ffd43b;outline-offset:4px;border-radius:4px}",
  intro: "p{outline:4px solid #ffd43b;outline-offset:4px;border-radius:4px}",
  title: ""
};

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, FOCUS_ORDER.length);
  const focus = turn === null ? null : FOCUS_ORDER[turn];
  const focusLine = focus ? CONTENT_LINES[focus] : null;
  const contentLines = Object.values(CONTENT_LINES) as number[];
  const html = focus ? DEMO_HTML.replace("</head>", `<style>${FOCUS_STYLE[focus]}</style></head>`) : DEMO_HTML;
  return (
    <Frame slideId="read" eyebrow="讲解" title="看到的每个字，都在文件里某一行" tone="night">
      <div className="read">
        <ol className="code-lines" aria-label="index.html 的内容">
          {DEMO_HTML.split("\n").map((line, i) => {
            const n = i + 1;
            return (
              <li key={n} className={`${contentLines.includes(n) ? "content" : ""} ${focusLine === n ? "focus" : ""}`}>
                <span className="ln">{n}</span><code>{line}</code>
              </li>
            );
          })}
        </ol>
        <div className="read-right">
          <BrowserWindow tab={<span className={focus === "title" ? "tab-focus" : ""}>小飞</span>} address="index.html" tilt="left">
            <RenderedPage html={html} title="index.html 在浏览器里的样子" zoom={1.6} />
          </BrowserWindow>
          <p className={`focus-note ${focus ? "on" : ""}`}>{focus ? FOCUS_NOTE[focus] : "黄色三行写着内容，其余是固定格式"}</p>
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
          practiceId="raw-code"
          question={inLang("你双击打开 index.html，浏览器里却是一整页尖括号代码。最可能是哪里出了问题？", "You double-click index.html, but the browser shows a page full of angle-bracket code. What most likely went wrong?")}
          options={[
            { label: inLang("文件其实存成了 index.html.txt", "The file was actually saved as index.html.txt"), outcome: "correct" },
            { label: inLang("名字是中文，浏览器认不出来", "The name is in Chinese and the browser cannot read it"), outcome: "wrong:chinese" },
            { label: inLang("浏览器太旧了，要换一个", "The browser is too old and needs replacing"), outcome: "wrong:browser" }
          ]}
          rightNote="对：文件名后面多了 .txt，浏览器就把它当普通文本"
          retryNote="想一想：问题会不会藏在文件名里？"
        />
        <div className="check-art rise">
          <BrowserWindow tab="" address="" tilt="right">
            <pre className="raw-code">{DEMO_HTML}</pre>
          </BrowserWindow>
          <p className="art-caption">双击以后，看到的是这样</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：要求 → 粘进编辑器 → 存好 → 浏览器真的打开 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(DEMO_HTML, step === 1, step >= 2);
  const opened = step >= 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="从一句要求到一个网页" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI 的要求</span></div>
            <p className="chat-text"><Highlighted text={DEMO_ASK} marks={["只用 HTML，返回完整代码"]} on /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar">
              <span>② 文本编辑器</span>
              <span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已存为 index.html" : "正在粘贴"}</span>
            </div>
            <pre className="editor-code">{step >= 2 ? DEMO_HTML : typed}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className={`demo-right ${lift(step, 2)}`}>
          <span className="task-label">③ 双击 index.html，浏览器打开</span>
          <BrowserWindow tab={opened ? "小飞" : "新标签页"} address={opened ? "index.html" : ""}>
            {opened ? <RenderedPage html={DEMO_HTML} title="老师的第一个网页" zoom={1.6} /> : <p className="browser-empty">存好以后双击，就在这里打开</p>}
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：程序检查贴回来的网页 + 自己确认在浏览器里打开 ───────────── */

const CHECKS: { id: PageCheck | "txt"; text: string }[] = [
  { id: "title", text: "title 里写着你的名字（浏览器标签上的字）" },
  { id: "heading", text: "h1 大标题写着你的名字" },
  { id: "intro", text: "p 段落写着你的一句话介绍" },
  { id: "txt", text: "双击 index.html，浏览器里看到的是网页，不是代码" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("first-page");
  const [code, setCode] = useState("");
  const [result, setResult] = useState<Inspection | null>(null);
  const [opened, setOpened] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const allPassed = result?.kind === "html" && result.passed.length === 3;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(DEMO_HTML);
    setResult(inspectPage(DEMO_HTML));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectPage(code);
    setResult(next);
    if (next.kind === "not-html") submit("error");
    else if (next.kind === "html") {
      if (next.failed) submit(`wrong:${next.failed}`);
      else if (opened) submit("correct");
    }
  };
  const confirmOpened = (yes: boolean) => {
    if (done) return;
    setOpened(yes);
    if (!yes) submit("wrong:txt");
    else if (allPassed) submit("correct");
  };

  const stateOf = (id: PageCheck | "txt") => {
    if (done) return "ticked";
    if (id === "txt") return opened === true ? "ticked" : opened === false ? "missed" : "";
    if (result?.kind !== "html") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };
  const found = (id: PageCheck) => (result?.kind === "html" && !revealed ? { title: result.title, heading: result.heading, intro: result.intro }[id] : "");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：这是你自己的第一个网页" };
  else if (revealed) note = { tone: "right", text: "右边是做好的样子，把小飞换成你自己的名字和介绍" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "先把 AI 给的整段代码贴进右边的框" };
  else if (result?.kind === "not-html") note = { tone: "wrong", text: "这段不像网页代码，从 <!DOCTYPE 复制到 </html>" };
  else if (result?.kind === "html" && result.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };
  else if (opened === false) note = { tone: "wrong", text: "把文件名改成 index.html，再双击一次；看到网页了再点「看到了」" };
  else if (allPassed && !opened) note = { tone: "right", text: "前三条都对了。最后一条在你的浏览器里确认后打勾" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="做出你自己的 index.html" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>新建一个空文件夹</li>
            <li>复制 ① 的要求，填上名字和介绍，发给 AI</li>
            <li>把代码粘进文本编辑器，存成 <code>index.html</code>，双击打开</li>
            <li>把代码贴进 ② 的框，点「检查」</li>
          </ol>
          <p className="save-tip">存文件：Windows 记事本的「保存类型」选「所有文件」；Mac 文本编辑先点「格式 → 制作纯文本」</p>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = item.id === "txt" ? "" : found(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">找到：{value}</em>}</span>
                  {item.id === "txt" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirmOpened(true)}>看到了</button>
                      <button type="button" className="not-yet" onClick={() => confirmOpened(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <CopyBox label="① 要求：把【】换成你的名字和介绍" text={ASK} />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 贴回你的代码，看看浏览器会显示什么</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <div className="paste-row">
              <textarea value={code} onChange={(event) => setCode(event.target.value)} placeholder={"从 <!DOCTYPE html> 开始\n到 </html> 结束"} spellCheck={false} aria-label="粘贴你的 index.html 代码" disabled={done} />
              <div className="paste-preview">
                {code.trim() ? <RenderedPage html={code} title="你的网页在浏览器里的样子" /> : <span>贴进来后，这里显示网页</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三张卡依次翻入 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="打开不对？先看文件全名" tone="night">
      <div className="verify">
        <article className={`fix-card ok ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">看到网页</span>
          <div className="fix-art">
            <BrowserWindow tab="你的名字" address="index.html">
              <RenderedPage html={COVER_HTML} title="做对的样子：名字和介绍" zoom={0.9} />
            </BrowserWindow>
          </div>
          <p><b>名字和介绍都在</b>今天就做成了</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">看到一堆代码</span>
          <div className="fix-art file-name">index.html<s>.txt</s></div>
          <p><b>文件名其实多了 .txt</b>电脑默认把最后那截藏起来，看着像是对的</p>
          <p className={`fix-how ${show(step, 2)}`}>打开「显示文件扩展名」，删掉 .txt。Mac 文本编辑先「格式 → 制作纯文本」再存</p>
        </article>
        <article className={`fix-card again ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">改了字没变化</span>
          <div className="fix-art keys"><kbd>保存</kbd><span>→</span><kbd>刷新浏览器</kbd></div>
          <p><b>先保存，再刷新</b>不刷新，浏览器给你看的还是旧的那份</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 2)}`}>
        <b>显示文件扩展名</b>Windows：文件资源管理器 → 查看 → 显示 → 文件扩展名　·　Mac：访达 → 设置 → 高级 → 显示所有文件扩展名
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
