import { useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { type Check, type Inspection, REPORTER, inspectToggle } from "./day11";
import { CodeView, LivePage, pageDoc } from "./homekit";
import { DAY11_CSS, DAY11_HTML, DAY11_JS } from "./homepageCode";
import { ChoiceQuestion, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

const LIGHT = pageDoc(DAY11_HTML, { css: DAY11_CSS });
/** What the page looks like after one click: body has dark and the button says 切换浅色. */
const DARK = pageDoc(DAY11_HTML.replace("<body>", "<body class=\"dark\">").replace(">切换深色</button>", ">切换浅色</button>"), { css: DAY11_CSS });
/** The working page with its script running and a reporter watching it. */
const run = (html: string) => pageDoc(html, { css: DAY11_CSS, js: DAY11_JS, head: REPORTER });
const RUNNING = run(DAY11_HTML);
const TYPO = run(DAY11_HTML.replace("id=\"theme-toggle\"", "id=\"theme_toggle\""));
const IN_HEAD = run(DAY11_HTML.replace("  <script src=\"script.js\"></script>\n", "").replace("</head>", "  <script src=\"script.js\"></script>\n</head>"));

type Report = { deckDay11: "error"; message: string } | { deckDay11: "click"; dark: boolean; label: string };

/** Messages from one running preview (matched by its window, so several previews can share a slide). */
function useReports(onReport: (report: Report) => void) {
  const frame = useRef<HTMLIFrameElement | null>(null);
  const handler = useRef(onReport);
  handler.current = onReport;
  useEffect(() => {
    const listen = (event: MessageEvent) => {
      if (!frame.current || event.source !== frame.current.contentWindow) return;
      const data = event.data as Report | undefined;
      if (data && (data.deckDay11 === "error" || data.deckDay11 === "click")) handler.current(data);
    };
    window.addEventListener("message", listen);
    return () => window.removeEventListener("message", listen);
  }, []);
  return (el: HTMLIFrameElement | null) => { frame.current = el; };
}

/** A running page plus the red text its Console would show. */
function ConsolePage({ html, width, height, title }: { html: string; width: number; height: number; title: string }) {
  const [error, setError] = useState("");
  const frameRef = useReports((report) => { if (report.deckDay11 === "error") setError(report.message); });
  return (
    <div className="console-page">
      <LivePage html={html} device={900} width={width} height={height} mode="scripts" frameRef={frameRef} title={title} />
      <div className={`console-line ${error ? "red" : ""}`}><span>Console</span>{error || "没有红字"}</div>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "script.js", code: true },
  { text: "getElementById", code: true },
  { text: "addEventListener", code: true },
  { text: "classList.toggle", code: true },
  { text: "body.dark", code: true },
  { text: "Console" }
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
          <div className={`cover-result theme-pair float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="小飞的个人主页" address="浅色" tilt="right">
              <LivePage html={LIGHT} device={1000} width={460} height={230} title="浅色的主页" />
            </BrowserWindow>
            <BrowserWindow tab="小飞的个人主页" address="点一下：深色" tilt="right">
              <LivePage html={DARK} device={1000} width={460} height={230} title="深色的主页" />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">浅色/深色<br />切换按钮</h1>
        <p className="lead cover-in">在主页上加一个按钮：点一下整页变深色，再点一下变回浅色。你写的第一段 JavaScript。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">要准备的</span>
          <p><b>文件夹</b>你的 homepage：index.html、style.css</p>
          <p><b>今天的材料</b>script.js、新的 style.css</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三步套路 ───────────── */

const PATTERN = [
  { title: "找到它", code: "getElementById", note: "按 id 找到切换按钮" },
  { title: "等它被点", code: "addEventListener", note: "点一下，就运行一段代码" },
  { title: "改它的样子", code: "classList.toggle", note: "给 body 加上或去掉 dark" }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="找到它，等它被点，改它的样子">
      <div className="split js-idea">
        <div className="stack">
          <ol className="key-steps">
            {PATTERN.map((item, i) => (
              <li key={item.title} className={`key-step ${lift(step, i === 0 ? 0 : 2, "flip")}`}>
                <span className="flow-no">{i + 1}</span>
                <div>
                  <strong>{item.title}</strong>
                  <code className="pattern-code">{item.code}</code>
                  <p>{item.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={`art-caption left ${show(step, 1)}`}>展开菜单、点赞、切换标签，都是这三步</p>
        </div>
        <div className={`stack ${lift(step, 3)}`}>
          <div className="snippet-card">
            <span className="task-label">颜色写在 style.css 里</span>
            <code className="snippet">{"body.dark {\n  background: #1f2430;\n  color: #f3f4f6;\n}"}</code>
          </div>
          <BrowserWindow tab="小飞的个人主页" address="body 有了 dark">
            <LivePage html={DARK} device={1000} width={560} height={180} title="body 有了 dark 之后的主页" />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：script.js ───────────── */

const READ_PARTS = [
  { lines: [2], note: "第 2 行：按 id 找到按钮，起名叫 themeButton", dark: false },
  { lines: [5], note: "第 5 行：等它被点，点一下就运行大括号里的代码", dark: false },
  { lines: [7], note: "第 7 行：body 上没有 dark 就加上，有就去掉", dark: true },
  { lines: [9, 10, 11, 12, 13], note: "后几行只管按钮上的字", dark: true }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, READ_PARTS.length);
  const part = turn === null ? null : READ_PARTS[turn];
  return (
    <Frame slideId="read" eyebrow="讲解" title="读 script.js 的三行" tone="night" compact>
      <div className="read read-css">
        <CodeView code={DAY11_JS} show={[[1, 14]]} marked={[2, 5, 7]} focus={part ? part.lines : []} label="script.js" className="code-compact code-small" />
        <div className="read-right">
          <BrowserWindow tab="小飞的个人主页" address={part?.dark ? "点了一下" : "还没点"}>
            <LivePage html={part?.dark ? DARK : LIGHT} device={1000} width={600} height={280} title="按钮点之前和点之后" />
          </BrowserWindow>
          <p className={`focus-note ${part ? "on" : ""}`}>{part ? part.note : "黄色三行：找到、等点、切换"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：红字是什么意思 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="null-error"
          question={inLang("点按钮没反应，Console 里是右边这行红字。它在说什么？", "Clicking does nothing, and the Console shows the red line on the right. What is it saying?")}
          options={[
            { label: inLang("按 id 没找到按钮", "The button was not found by its id"), outcome: "correct" },
            { label: inLang("深色的颜色写错了", "The dark colours are wrong"), outcome: "wrong:css" },
            { label: inLang("浏览器坏了", "The browser is broken"), outcome: "wrong:browser" }
          ]}
          rightNote="对：null 就是没找到"
          retryNote="null 的意思是“什么都没有”"
        />
        <div className="check-art rise">
          <span className="task-label">这一页真的在跑：按钮 id 写成了 theme_toggle</span>
          <ConsolePage html={TYPO} width={600} height={240} title="id 拼错的主页" />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="加按钮，接上 script" compact>
      <div className="demo">
        <div className="stack">
          <ul className="folder-row tight">
            <li className="on">homepage</li>
            <li>homepage-day10</li>
            <li className={step >= 2 ? "on" : ""}>script.js</li>
          </ul>
          <div className={lift(step, 1)}>
            <CodeView code={DAY11_HTML} show={[[16, 18]]} marked={[17]} label="index.html：</nav> 下面加按钮" className="code-lines light code-small" />
          </div>
          <div className={lift(step, 2)}>
            <CodeView code={DAY11_HTML} show={[[51, 53]]} marked={[52]} label="</body> 正上方接上 script" className="code-lines light code-small" />
          </div>
        </div>
        <div className={`demo-right ${lift(step, 3)}`}>
          <span className="task-label">刷新，点按钮（这一页真的在跑，可以点）</span>
          <ConsolePage html={RUNNING} width={560} height={330} title="能切换的主页" />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS: { id: Check | "run" | "shots"; text: string }[] = [
  { id: "button", text: "header 里有 id 是 theme-toggle 的按钮" },
  { id: "script", text: "<script src=\"script.js\"> 在按钮后面、</body> 正上方" },
  { id: "run", text: "在预览里点：变深色、按钮写“切换浅色”；再点变回来" },
  { id: "shots", text: "在你电脑上截了两张图：浅色一张、深色一张" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("dark-toggle");
  const [code, setCode] = useState("");
  const [preview, setPreview] = useState("");
  const [result, setResult] = useState<Inspection>(null);
  const [notHtml, setNotHtml] = useState(false);
  const [runError, setRunError] = useState("");
  const [sawDark, setSawDark] = useState(false);
  const [backLight, setBackLight] = useState(false);
  const [shots, setShots] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const staticOk = Boolean(result?.ok.button && result.ok.script);
  const ran = sawDark && backLight && !runError;

  const state = useRef({ staticOk, ran, shots, done });
  state.current = { staticOk, ran, shots, done };

  const frameRef = useReports((report) => {
    if (report.deckDay11 === "error") {
      setRunError(report.message);
      if (!state.current.done && state.current.staticOk) submit("wrong:null");
      return;
    }
    if (report.dark && report.label.includes("切换浅色")) setSawDark(true);
    else if (!report.dark && report.label.includes("切换深色") && sawDarkRef.current) setBackLight(true);
  });
  const sawDarkRef = useRef(false);
  sawDarkRef.current = sawDark;

  // The clicks can come after the learner confirms the screenshots: report success when both are in.
  useEffect(() => {
    if (ran && staticOk && shots && !done) submit("correct");
  }, [ran, staticOk, shots, done, submit]);

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(DAY11_HTML);
    setResult(inspectToggle(DAY11_HTML));
    setPreview(run(DAY11_HTML));
  }, [revealed, outcome]);

  const check = () => {
    const found = inspectToggle(code);
    setResult(found);
    setNotHtml(!found);
    setRunError("");
    setSawDark(false);
    setBackLight(false);
    if (!found) { setPreview(""); submit("error"); return; }
    setPreview(run(code) + `<!-- ${Date.now()} -->`);
    if (!found.ok.button) submit("wrong:button");
    else if (!found.ok.script) submit("wrong:script");
  };
  const confirm = (yes: boolean) => {
    if (done) return;
    setShots(yes);
    if (!yes) { submit("wrong:shots"); return; }
    if (staticOk && !ran && !runError) submit("wrong:click");
  };

  const stateOf = (id: Check | "run" | "shots") => {
    if (done) return "ticked";
    if (id === "shots") return shots === true ? "ticked" : shots === false ? "missed" : "";
    if (id === "run") return ran ? "ticked" : runError ? "missed" : "";
    if (!result) return "";
    return result.ok[id] ? "ticked" : "missed";
  };
  const foundOf = (id: Check | "run" | "shots") => {
    if (done || id === "shots") return "";
    if (id === "run") return runError ? `红字：${runError.replace(/^Uncaught\s+/, "")}` : sawDark && !backLight ? "变深色了，再点一次" : "";
    return result ? result.found[id] : "";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "全过了：你写的第一段 JavaScript 跑起来了" };
  else if (revealed) note = { tone: "right", text: "右边是做好的页面，点预览里的按钮试试" };
  else if (notHtml) note = { tone: "wrong", text: "这段不像 index.html，全选整个文件复制过来" };
  else if (result && !staticOk) note = { tone: "wrong", text: "红色那条先改好，再点检查" };
  else if (runError) note = { tone: "wrong", text: "预览里出了红字：按 id 没找到按钮，对一下 id" };
  else if (shots === false) note = { tone: "wrong", text: "浅色、深色各截一张，存好再点「做到了」" };
  else if (staticOk && !ran) note = { tone: "right", text: "位置都对。在右边预览里点按钮，点两次" };
  else if (ran && !shots) note = { tone: "right", text: "切换成功。截好两张图再确认最后一条" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="给你的主页加上切换按钮" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>备份 homepage，在 <code>{"</nav>"}</code> 下面加按钮</li>
            <li>放进 <code>script.js</code>，<code>{"</body>"}</code> 正上方加 script 那行，换上今天的 <code>style.css</code></li>
            <li>把 <code>index.html</code> 整个贴进来，点「检查」，再在预览里点按钮</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const st = stateOf(item.id);
              const value = foundOf(item.id);
              return (
                <li key={item.id} className={st}>
                  <span className="tick" aria-hidden>{st === "ticked" ? "✓" : st === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                  {item.id === "shots" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirm(true)}>做到了</button>
                      <button type="button" className="not-yet" onClick={() => confirm(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">贴上你的 index.html</span>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
            <textarea className="paste-tall short" value={code} onChange={(event) => setCode(event.target.value)} placeholder={"从 <!DOCTYPE html> 开始\n到 </html> 结束"} spellCheck={false} aria-label="粘贴你的 index.html" disabled={done} />
          </div>
          <div className="paste-box">
            <span className="task-label">预览：用今天的 script.js 和 style.css 跑你的页面</span>
            {preview ? (
              <div className="toggle-preview">
                <LivePage html={preview} device={900} width={600} height={210} mode="scripts" frameRef={frameRef} title="你的主页，可以点按钮" />
              </div>
            ) : <p className="preview-empty">点「检查」后，你的页面在这里跑起来</p>}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="没反应？看是哪一种" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">id 拼错了</span>
          <div className="fix-art">
            <ConsolePage html={TYPO} width={390} height={110} title="id 写成 theme_toggle" />
          </div>
          <p><b>theme_toggle → theme-toggle</b>HTML 和 script.js 一个字符都不能差</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">script 放进了 head</span>
          <div className="fix-art">
            <ConsolePage html={IN_HEAD} width={390} height={110} title="script 在 head 里" />
          </div>
          <p><b>挪到 &lt;/body&gt; 正上方</b>浏览器从上往下读，那时按钮还没出现</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">改了一点没变</span>
          <div className="fix-art">
            <ul className="folder-row tight">
              <li className="on">homepage</li>
              <li>homepage-day10</li>
            </ul>
          </div>
          <p><b>先保存再刷新</b>看清改的是 homepage，不是备份那一份</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>看不懂的红字</b>原样复制发给 AI，问它是什么意思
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
