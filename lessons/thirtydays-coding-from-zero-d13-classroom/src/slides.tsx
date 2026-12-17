import { useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, prefersStill, useTurn } from "./components/kit";
import { CodeEditor, LivePage, runPage, useSettled } from "./jsLab";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, asset, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { HOME13_HTML, HOME_CSS, SCRIPT_DAY11, SCRIPT_DAY13 } from "./lessonCode";
import { useStep } from "./lessonContext";

/* ───────────── today's material ───────────── */

/** Today's index.html with style.css and a script.js put inline, as the browser would load the folder. */
function homepage(script: string, css = "") {
  return HOME13_HTML
    .replace('<link rel="stylesheet" href="style.css">', `<style>${HOME_CSS}${css}</style>`)
    .replace('<script src="script.js"></script>', `<script>${script.replace(/<\/script/gi, "<\\/script")}</script>`)
    .replace('src="photo.jpg"', `src="${asset("images/photo.jpg")}"`);
}
/** Scrolls the page to 做过的事, where the cards are. */
const TO_WORK = 'var go=function(){var w=document.getElementById("work");if(w)window.scrollTo(0,w.offsetTop-8)};go();addEventListener("resize",go);setTimeout(go,400);';

const LINES = SCRIPT_DAY13.replace(/\n$/, "").split("\n");
const at = (text: string) => LINES.findIndex((line) => line.startsWith(text));
/** Day 11's script plus today's list (the part a learner writes first). */
const LIST_PART = LINES.slice(at("// 做过的事"), at("];") + 1).join("\n");
/** From const projectList to the end: the loop the lesson tells you to copy from the finished file. */
const LOOP_PART = LINES.slice(at("const projectList")).join("\n").replace(/\n+$/, "") + "\n";

/** The lesson's step 5: a fourth item (the Day 12 calculator, no link). */
const FOURTH = `  {
    title: "迷你计算器",
    text: "填两个数、选加减乘除，点「计算」就出结果。",
    link: "",
    linkText: "没有网页版"
  }`;
const WITH_FOURTH = SCRIPT_DAY13.replace(`    linkText: "第 26 天上线"\n  }\n];`, `    linkText: "第 26 天上线"\n  },\n${FOURTH}\n];`);
/** The lesson's mistakes, made for real. */
const NO_COMMA = WITH_FOURTH.replace(`    linkText: "第 26 天上线"\n  },`, `    linkText: "第 26 天上线"\n  }`);
/**
 * The page as the browser shows it when script.js has a syntax error: the script never runs.
 * The script is kept but not executed, so the slide looks the same without throwing a real
 * SyntaxError into the lesson (the release QA fails any page error).
 */
const stoppedPage = (script: string) => homepage(script).replace("<script>", '<script type="text/plain">');
const OVERWRITE = SCRIPT_DAY13.replace("projectList.appendChild(card);", "projectList.innerHTML = card.outerHTML;");
const NO_CLASS = SCRIPT_DAY13.replace('card.className = "card";', 'card.className = "item";');

/* ───────────── 1 · welcome：深色 3D 封面，中间是数据变出来的卡片 ───────────── */

const ORBIT = [
  { text: "projects", code: true },
  { text: "for … of", code: true },
  { text: "数组" },
  { text: "script.js", code: true },
  { text: "循环" },
  { text: "appendChild", code: true }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <LivePage html={homepage(SCRIPT_DAY13)} title="小飞的主页：三张卡片由列表自动生成" setup={TO_WORK} zoom={0.72} />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="小飞的个人主页" address="homepage/index.html" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">用数据<br />自动生成卡片</h1>
        <p className="lead cover-in">卡片的内容写进一个列表，让循环一张张做出来。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>第 11 天的 homepage</b>先复制一份，改名 homepage-day11</p>
          <p><b>今天的 index.html</b>Day 页材料里下载，卡片换成了一个空盒子</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="小飞的个人主页" address="homepage/index.html">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：数据 → 循环 → 卡片 ───────────── */

function MiniList() {
  return (
    <div className="mini-list" aria-hidden>
      <code>{"{ title, text, … }"}</code><code>{"{ title, text, … }"}</code><code>{"{ title, text, … }"}</code>
    </div>
  );
}
function MiniLoop() {
  return <div className="mini-loop" aria-hidden><span>×3</span><code>for (… of projects)</code></div>;
}
function MiniCards() {
  return <div className="mini-cards" aria-hidden><i /><i /><i /></div>;
}

const FLOW = [
  { verb: "数据", title: "每张卡片写成列表里的一项", note: "数组就是按顺序排好的一串东西。每项有 title、text、link、linkText 四个字段", art: <MiniList /> },
  { verb: "循环", title: "对每一项做一次同样的事", note: "for (const project of projects)：列表里有几项，就做几次", art: <MiniLoop /> },
  { verb: "卡片", title: "做好一张，放进页面一张", note: "createElement 做出卡片，appendChild 放进 id 是 project-list 的空盒子", art: <MiniCards /> }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, FLOW.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="卡片不再手写，让列表变出来">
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

/* ───────────── 3 · read：列表里的一项 = 页面上的一张卡 ───────────── */

const ITEMS = [0, 1, 2].map((i) => {
  const start = at("  {") + i * 6;
  return Array.from({ length: 6 }, (_, k) => start + 1 + k);
});
const READ_FROM = at("const projects") + 1;
const READ_TO = at("];") + 1;
const outline = (i: number) => `#project-list .card:nth-child(${i + 1}){outline:5px solid #ffd43b;outline-offset:3px}`;

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, ITEMS.length);
  return (
    <Frame slideId="read" eyebrow="讲解" title="列表里的一项，就是页面上的一张卡" tone="night">
      <div className="read wide-code">
        <ol className="code-lines small tight" aria-label={`script.js 第 ${READ_FROM}–${READ_TO} 行`}>
          {LINES.slice(READ_FROM - 1, READ_TO).map((line, i) => {
            const n = READ_FROM + i;
            return (
              <li key={n} className={turn !== null && ITEMS[turn].includes(n) ? "focus" : ""}>
                <span className="ln">{n}</span><code>{line}</code>
              </li>
            );
          })}
        </ol>
        <div className="read-right">
          <BrowserWindow tab="小飞的个人主页" address="homepage/index.html" tilt="left">
            <LivePage html={homepage(SCRIPT_DAY13, turn === null ? "" : outline(turn))} title="主页上由列表生成的卡片" setup={TO_WORK} zoom={0.8} />
          </BrowserWindow>
          <p className={`focus-note ${turn !== null ? "on" : ""}`}>{turn === null ? "三项数据，三张卡片" : `第 ${ITEMS[turn][0]}–${ITEMS[turn][5]} 行 → 第 ${turn + 1} 张卡片`}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问，右边是真的少了逗号的页面 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="vanish"
          question={inLang("在 projects 里加了第 4 项，保存刷新，卡片全没了，深色按钮也不动了。最可能是？", "You add a fourth item to projects, save and refresh. Every card is gone and the dark mode button stops working. Most likely?")}
          options={[
            { label: inLang("第 4 张卡片还得在 index.html 里手写一段", "The fourth card also needs hand-written HTML in index.html"), outcome: "wrong:html" },
            { label: inLang("上一项的 } 后面少了一个逗号", "The comma after the previous item's } is missing"), outcome: "correct" },
            { label: inLang("列表最多只能放 3 项", "A list can hold only three items"), outcome: "wrong:limit" }
          ]}
          rightNote="对：少一个逗号，整个 script.js 都不运行了"
          retryNote="想一想：为什么连深色按钮也一起坏了？"
        />
        <div className="check-art rise">
          <BrowserWindow tab="小飞的个人主页" address="homepage/index.html" tilt="right">
            <LivePage html={stoppedPage(NO_COMMA)}title="少了逗号的主页：做过的事下面是空的" setup={TO_WORK} zoom={0.85} />
          </BrowserWindow>
          <p className="art-caption">加了第 4 项以后，「做过的事」下面空了</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：换 index.html → 写列表 → 粘循环 → 刷新 → 加第 4 项 ───────────── */

/** What the editor holds after each line the teacher says (the fourth item is added in the middle). */
const DEMO_STAGES = [SCRIPT_DAY11, `${SCRIPT_DAY11}\n${LIST_PART}\n`, SCRIPT_DAY13, SCRIPT_DAY13];
const [FOURTH_BEFORE, FOURTH_AFTER] = [WITH_FOURTH.slice(0, WITH_FOURTH.indexOf(FOURTH)), WITH_FOURTH.slice(WITH_FOURTH.indexOf(FOURTH) + FOURTH.length)];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Math.max(0, Math.min(4, Number.isFinite(step) ? step : 4));
  const target = DEMO_STAGES[Math.min(stage, 3)];
  const before = DEMO_STAGES[Math.max(0, Math.min(stage, 3) - 1)];
  const typing = stage === 1 || stage === 2;
  const typed = useTypewriter(target.slice(before.length), typing, !typing, 6);
  const shown = typing ? before + typed : target;
  // The page reloads at "刷新": before that it still runs the script saved before the list.
  const pageScript = stage >= 4 ? WITH_FOURTH : stage >= 3 ? SCRIPT_DAY13 : SCRIPT_DAY11;
  const code = useRef<HTMLPreElement>(null);
  const added = useRef<HTMLElement>(null);
  useEffect(() => {
    const box = code.current;
    if (!box) return;
    box.scrollTop = stage >= 4 && added.current ? added.current.offsetTop - 120 : box.scrollHeight;
  }, [shown, stage]);
  const labels = ["换好今天的 index.html", "写 projects 列表", "粘上循环", "保存，刷新", "加第 4 项，刷新"];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="同一页主页，卡片从列表里来" compact>
      <div className="demo">
        <div className="editor">
          <div className="editor-bar">
            <span>homepage/script.js</span>
            <span className={`run-pill ${stage >= 3 ? "on" : ""}`}>{labels[stage]}</span>
          </div>
          <pre className="editor-code fill" ref={code}>
            {stage >= 4 ? <>{FOURTH_BEFORE}<mark ref={added}>{FOURTH}</mark>{FOURTH_AFTER}</> : shown}
            <i className={typing ? "caret" : "caret off"} />
          </pre>
        </div>
        <div className="demo-right">
          <span className="task-label">{stage >= 3 ? `刷新后：${stage >= 4 ? 4 : 3} 张卡片，一行 HTML 都没写` : "「做过的事」下面现在是空的"}</span>
          <BrowserWindow tab="小飞的个人主页" address="homepage/index.html">
            <LivePage html={homepage(pageScript)} title="老师的主页" setup={TO_WORK} zoom={0.8} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上改 script.js，程序数卡片 ───────────── */

type CheckId = "list" | "cards" | "style" | "fourth";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "list", text: "有 projects 列表：至少 3 项，每项都有 title、text、link、linkText" },
  { id: "cards", text: "卡片数和列表项数一样，标题一字不差，深色按钮照常" },
  { id: "style", text: "卡片有边框和圆角（className 是 card）" },
  { id: "fourth", text: "在列表里加第 4 项，页面自动多出第 4 张" }
];
const FIELDS = ["title", "text", "link", "linkText"];

type Report = { items: { keys: string[]; title: string }[] | null; cards: { cls: string; title: string }[]; dark: boolean };
type Verdict = { passed: CheckId[]; failed: string | null; found: string };

const CARD_TEST = `
var list=document.getElementById("project-list");
var cards=list?[].map.call(list.children,function(c){var h=c.querySelector("h3");return {cls:String(c.className||""),title:h?h.textContent.trim():""}}):[];
var data=null;try{data=projects}catch(e){}
var items=Array.isArray(data)?data.map(function(p){return {keys:p&&typeof p==="object"?Object.keys(p):[],title:p&&typeof p.title==="string"?p.title.trim():""}}):null;
var btn=document.getElementById("theme-toggle"),dark=false;
if(btn){var was=document.body.classList.contains("dark");btn.click();dark=document.body.classList.contains("dark")!==was;btn.click()}
return {items:items,cards:cards,dark:dark};`;

function judge(report: Report, errors: string[]): Verdict {
  const syntax = errors.some((error) => /SyntaxError|Unexpected|missing/i.test(error));
  if (syntax) return { passed: [], failed: "syntax", found: `Console 红字：${errors[0]}` };
  const { items, cards } = report;
  if (!items) return { passed: [], failed: "list", found: "没找到叫 projects 的列表" };
  const passed: CheckId[] = [];
  const listOk = items.length >= 3 && items.every((item) => FIELDS.every((field) => item.keys.includes(field)));
  if (listOk) passed.push("list");
  const cardsOk = cards.length === items.length && cards.every((card, i) => card.title === items[i].title) && report.dark;
  if (cardsOk) passed.push("cards");
  const styleOk = cards.length > 0 && cards.every((card) => card.cls.split(/\s+/).includes("card"));
  if (styleOk) passed.push("style");
  if (cardsOk && styleOk && items.length >= 4) passed.push("fourth");
  const found = `列表 ${items.length} 项 · 页面上 ${cards.length} 张卡片${report.dark ? "" : " · 深色按钮没反应"}`;
  let failed: string | null = null;
  if (!listOk) failed = "list";
  else if (!report.dark) failed = "dark";
  else if (cards.length === 1 && items.length > 1) failed = "overwrite";
  else if (!cardsOk) failed = "cards";
  else if (!styleOk) failed = "class";
  return { passed, failed, found };
}

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/javascript;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("data-cards");
  const [code, setCode] = useState(SCRIPT_DAY11);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [fourthSeen, setFourthSeen] = useState(false);
  const [busy, setBusy] = useState(false);
  const preview = useSettled(code);
  const done = outcome === "correct" || revealed;

  const inspect = async (source: string, report: boolean) => {
    setBusy(true);
    const run = await runPage<Report>(homepage(source), CARD_TEST);
    setBusy(false);
    const next: Verdict = run.kind === "ran" ? judge(run.value, run.errors) : { passed: [], failed: "syntax", found: run.kind === "failed" ? run.message : "页面没有反应" };
    setVerdict(next);
    const fourth = fourthSeen || next.passed.includes("fourth");
    if (next.passed.includes("fourth")) setFourthSeen(true);
    if (!report) return;
    if (next.failed) submit(`wrong:${next.failed}`);
    else if (fourth) submit("correct");
  };

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(WITH_FOURTH);
    void inspect(WITH_FOURTH, false);
  }, [revealed, outcome]); // eslint-disable-line react-hooks/exhaustive-deps

  const stateOf = (id: CheckId) => {
    if (done) return "ticked";
    if (!verdict) return "";
    if (id === "fourth") return fourthSeen ? "ticked" : "";
    return verdict.passed.includes(id) ? "ticked" : "missed";
  };
  const threeOk = verdict?.failed === null;

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：下载这份 script.js，换进你的 homepage" };
  else if (revealed) note = { tone: "right", text: "左边是做好的样子，对照着改你自己的那份" };
  else if (verdict?.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };
  else if (threeOk && !fourthSeen) note = { tone: "right", text: "前三条都对了。在列表里加第 4 项，再点一次检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="把你的卡片写成列表" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>在 ② 第 14 行下面空一行，写 <code>const projects = [ … ];</code></li>
            <li>你的每张卡片写成一项：<code>{"{ title, text, link, linkText }"}</code>，项和项之间加逗号，没链接的 link 写 <code>""</code></li>
            <li>复制 ① 的循环，粘到列表下面，点「检查」</li>
            <li>加第 4 项再检查；都过了就下载，换掉 homepage 里的 script.js</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{item.id === "cards" && verdict && !revealed && <em className="found">{verdict.found}</em>}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <CopyBox label="① 循环：参考成品 script.js 从 const projectList 到末尾" text={LOOP_PART} compact />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 你的 script.js（第 11 天的代码已经在里面）</span>
              <span className="head-actions">
                {done && <button type="button" className="not-yet" onClick={() => download("script.js", code)}>下载 script.js</button>}
                <button type="button" className="run-btn" onClick={() => void inspect(code, true)} disabled={done || busy}>{busy ? "检查中" : "检查"}</button>
              </span>
            </div>
            <div className="paste-row">
              <CodeEditor value={code} onChange={setCode} disabled={done} label="编辑你的 script.js" />
              <div className="paste-preview">
                <LivePage html={homepage(preview)} title="你的主页在浏览器里的样子" setup={TO_WORK} zoom={0.62} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种翻车，都是真的跑出来的 ───────────── */

function useConsoleError(script: string) {
  const [error, setError] = useState("");
  useEffect(() => {
    let live = true;
    void runPage<null>(homepage(script), "return null;").then((run) => {
      if (live && run.kind !== "timeout") setError(run.errors[0] ?? "");
    });
    return () => { live = false; };
  }, [script]);
  return error;
}

function VerifySlide() {
  const step = useStep("verify");
  const syntaxError = useConsoleError(NO_COMMA);
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="卡片不对？看是哪一种" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">只剩最后一张</span>
          <div className="fix-art page"><LivePage html={homepage(OVERWRITE)} title="只剩最后一张卡片的主页" setup={TO_WORK} zoom={0.5} /></div>
          <p><b>每次都把前面的盖掉了</b>循环里写的是 <code>innerHTML =</code></p>
          <p className={`fix-how ${show(step, 1)}`}>改成每次 <code>projectList.appendChild(card)</code> 往后加</p>
        </article>
        <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">卡片全没了</span>
          <div className="fix-art console"><span>Console</span><code>{syntaxError || "…"}</code></div>
          <p><b>列表里少了逗号或括号</b>整个 script.js 停了，深色按钮也失灵</p>
          <p className={`fix-how ${show(step, 2)}`}>F12 看红字给的行号，先看逗号</p>
        </article>
        <article className={`fix-card again ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">没有边框和圆角</span>
          <div className="fix-art page"><LivePage html={homepage(NO_CLASS)} title="卡片没有样式的主页" setup={TO_WORK} zoom={0.5} /></div>
          <p><b>className 要写 "card"</b>和 style.css 里的 .card 对上</p>
          <p className={`fix-how ${show(step, 3)}`}>外面的盒子要有 <code>class="cards"</code></p>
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
