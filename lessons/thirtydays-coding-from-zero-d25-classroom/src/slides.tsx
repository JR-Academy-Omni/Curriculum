import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow } from "./components/kit";
import { ASK, type AcceptanceCheck, type CsvTrial, GOOD_CHECKS, HTML20, HTML25, JS23, JS25, VAGUE_CHECKS, checkAcceptance, tryCsv } from "./day";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";
import { TEST_EXPENSES, savedEntries } from "./trackerLab";
import { CodeLines, LiveTracker } from "./trackerView";

/* ───────────── shared: the exported CSV as a spreadsheet ───────────── */

function Sheet({ rows, className = "" }: { rows: string[][]; className?: string }) {
  const cols = ["A", "B", "C", "D"];
  return (
    <div className={`sheet ${className}`}>
      <div className="sheet-bar"><span>expenses.csv</span></div>
      <table>
        <thead><tr><th /> {cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i === 0 ? "head" : ""}><th>{i + 1}</th>{row.map((cell, j) => <td key={j} className={j === 1 && i > 0 ? "num" : ""}>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function useCsv(html: string, js: string, on = true) {
  const [trial, setTrial] = useState<CsvTrial | null>(null);
  useEffect(() => {
    if (!on) return;
    let live = true;
    void tryCsv(html, js).then((t) => { if (live) setTrial(t); });
    return () => { live = false; };
  }, [html, js, on]);
  return trial;
}

/** Adds the six test expenses inside a LiveTracker. */
const ADD_SIX = TEST_EXPENSES.map((e) =>
  `document.getElementById("date").value = ${JSON.stringify(e.date)}; document.getElementById("amount").value = ${JSON.stringify(e.amount)}; document.getElementById("category").value = ${JSON.stringify(e.category)}; document.getElementById("note").value = ${JSON.stringify(e.note)}; document.getElementById("entry-form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));`
).join(" ");
const SHOW_EXPORT = `setTimeout(function () { var b = document.getElementById("export"); if (b) { b.scrollIntoView({ block: "end" }); b.style.outline = "3px solid #ff7a66"; } }, 400);`;

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "acceptance.md", code: true },
  { text: "→" },
  { text: "expenses.csv", code: true },
  { text: "\\uFEFF", code: true },
  { text: "99.50" },
  { text: "Excel" }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const trial = useCsv(HTML25, JS25);
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <div className="cover-pair shot">
              <BrowserWindow tab="记账小工具" address="expense-tracker/index.html">
                <LiveTracker html={HTML25} js={JS25} storage={savedEntries()} script={SHOW_EXPORT} title="第 25 天的记账小工具：多了导出 CSV" zoom={0.6} />
              </BrowserWindow>
              {trial && <Sheet rows={trial.rows} className="cover-sheet" />}
            </div>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">自己加一个<br />想要的功能</h1>
        <p className="lead cover-in">先写 3 条验收标准，再和 AI 一起做出来，最后 3 条一条条试。今天以导出 CSV 为例。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手 2 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用的</span>
          <p><b>index.html、app.js</b>第 23 天的记账小工具</p>
          <p><b>acceptance.md</b>先写在这里，再写代码</p>
          <p><b>Excel 或 Numbers</b>导出后真打开看一眼</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先写怎样才算做完，再动手">
      <div className="accept-cards">
        {GOOD_CHECKS.map((check, i) => {
          const [action, result] = check.split(" → ");
          return (
            <article key={check} className={`accept-card ${i === 2 ? "old" : ""} ${lift(step, Math.min(i + 1, 2), "flip")}`}>
              <span className="accept-no">第 {i + 1} 条{i === 2 ? " · 原来的功能" : ""}</span>
              <p className="accept-do">{action}</p>
              <span className="accept-arrow" aria-hidden>↓</span>
              <p className="accept-see">{result}</p>
            </article>
          );
        })}
      </div>
      <div className={`rules ${show(step, 0)}`}>
        <p><b>没标准就开做</b>来回改 10 轮，越改越乱，还说不清哪里不对</p>
        <p className={show(step, 3)}><b>今天只加一个</b>别的想法写进 acceptance.md 最下面，留到以后</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="能试的标准，和试不了的标准" tone="night">
      <div className="vs">
        <div className={`vs-col bad ${lift(step, 0)}`}>
          <span className="vs-tag">试不了</span>
          {VAGUE_CHECKS.map((t) => <p key={t}>{t}</p>)}
          <em>怎么试？谁都能说“做完了”</em>
        </div>
        <div className={`vs-col good ${lift(step, 1)}`}>
          <span className="vs-tag">能试</span>
          {GOOD_CHECKS.slice(0, 2).map((t) => <p key={t}>{t}</p>)}
          <em>有动作，有能用眼睛判断的结果</em>
        </div>
      </div>
      <div className={`csv-what ${show(step, 2)}`}>
        <span className="task-label">CSV 是什么</span>
        <div className="csv-raw">
          <pre>{`"日期","金额","分类","备注"\n"2026-12-01","32.00","餐饮","午饭"\n"2026-12-01","4.50","交通","公交"`}</pre>
          <span className="csv-arrow" aria-hidden>→</span>
          <Sheet rows={[["日期", "金额", "分类", "备注"], ["2026-12-01", "32.00", "餐饮", "午饭"], ["2026-12-01", "4.50", "交通", "公交"]]} />
        </div>
        <p>用逗号把格子分开的纯文本表格，Excel 和 Numbers 都能直接打开</p>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · practice A：写 3 条验收标准 ───────────── */

const ACCEPT_START = "1. \n2. \n3. ";

function PracticeAcceptanceSlide() {
  const { outcome, revealed, submit } = usePractice("acceptance");
  const [text, setText] = useState(ACCEPT_START);
  const [result, setResult] = useState<AcceptanceCheck | null>(null);
  const reference = GOOD_CHECKS.map((c, i) => `${i + 1}. ${c}`).join("\n");
  const done = outcome === "correct" || revealed;
  const shown = revealed && outcome !== "correct" ? reference : text;
  const view = revealed && outcome !== "correct" ? checkAcceptance(reference) : result;

  const check = () => {
    const next = checkAcceptance(text);
    setResult(next);
    if (!next.rows.length) submit("other");
    else if (!next.count) submit("wrong:count");
    else if (next.rows.some((r) => !r.arrow)) submit("wrong:arrow");
    else if (next.rows.some((r) => r.vague)) submit("wrong:vague");
    else if (!next.old) submit("wrong:old");
    else submit("correct");
  };

  const notes: Record<string, string> = {
    "wrong:count": "要正好 3 条，每条一行",
    "wrong:arrow": "标红的那条缺了“→ 应该看到什么”",
    "wrong:vague": "标红的那条结果试不了：换成具体能看到的",
    "wrong:old": "第 3 条要写原来的功能照常",
    other: "框里还是空的：先写 3 条"
  };
  const verdict = outcome === "correct" ? { tone: "right", text: "3 条都能试，第 3 条护住了原来的功能" }
    : revealed ? { tone: "right", text: "参考写法：课文第 2 步的 3 条" }
    : outcome && notes[outcome] ? { tone: "wrong", text: notes[outcome] } : null;

  return (
    <Frame slideId="practice-acceptance" eyebrow="你来做 · 1" title="先写 3 条验收标准" compact>
      <div className="practice accept-practice">
        <div className="stack">
          <label className="field-label" htmlFor="accept">acceptance.md · 每条写成“我做什么 → 应该看到什么”</label>
          <textarea id="accept" className="code-area accept-area" spellCheck={false} value={shown} disabled={done} onChange={(e) => setText(e.target.value)} />
          <p className="hint-line">箭头可以打 → 或 -&gt;。第 3 条写原来的功能。</p>
          <button type="button" className="run-btn wide" onClick={check} disabled={done}>检查我的 3 条</button>
        </div>
        <div className="stack">
          <ul className="checklist" aria-label="检查结果">
            {(view?.rows ?? [null, null, null]).slice(0, 4).map((row, i) => (
              <li key={i} className={row ? (row.arrow && !row.vague && (i < 2 || view?.old) ? "ticked" : "missed") : ""}>
                <span className="tick" aria-hidden>{row ? (row.arrow && !row.vague && (i < 2 || view?.old) ? "✓" : "!") : ""}</span>
                <span>第 {i + 1} 条{row && <em className="found">{!row.arrow ? "缺了 → 后面的结果" : row.vague ? "结果试不了" : i === 2 && !view?.old ? "没写原来的功能" : row.text}</em>}</span>
              </li>
            ))}
          </ul>
          {verdict && <p className={`verdict ${verdict.tone}`}>{verdict.text}</p>}
          {done && <div className="copy-clamp"><CopyBox label="复制进 acceptance.md" text={shown} /></div>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

const BUTTON_LINE = '<button id="export" type="button">导出 CSV</button>';
const JS25_LINES = JS25.split("\n");
const EXPORT_FROM = JS25_LINES.findIndex((l) => l.includes("第 25 天的新功能")) + 1;
const EXPORT_BLOCK = JS25_LINES.slice(EXPORT_FROM - 1, EXPORT_FROM + 18).join("\n");

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(EXPORT_BLOCK, step === 2, step >= 3);
  const trial = useCsv(HTML25, JS25, step >= 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="带着 3 条标准找 AI" compact>
      <div className="demo demo-25">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI（连同 acceptance.md、index.html、app.js）</span></div>
            <p className="chat-text clamp"><Highlighted text={ASK.split("\n")[0]} marks={["原来的代码一行都不要改", "不装任何库"]} on /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar"><span>② index.html · 在 &lt;ul id="summary"&gt;&lt;/ul&gt; 下面加一行</span></div>
            <pre className="editor-code one">{BUTTON_LINE}</pre>
          </div>
          <div className={`editor ${show(step, 2)}`}>
            <div className="editor-bar"><span>③ app.js 末尾 · 最后那行 render(); 之前</span><span className={`run-pill ${step >= 3 ? "on" : ""}`}>{step >= 3 ? "已放进 app.js" : "AI 正在写"}</span></div>
            <pre className="editor-code short">{step >= 3 ? EXPORT_BLOCK : typed}<i className={step === 2 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className={`demo-right ${lift(step, 3)}`}>
          <span className="task-label">④ 记 6 笔、点导出，真的导出来的表</span>
          {trial ? <Sheet rows={trial.rows} /> : <div className="sheet placeholder">正在导出…</div>}
          {trial && <p className="sheet-facts">文件名 {trial.fileName} · 开头{trial.bom ? "有" : "没有"} \uFEFF · 网页总支出 {trial.total}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · check ───────────── */

function CheckSlide() {
  const trial = useCsv(HTML20, JS25);
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="null-button"
          question={inLang("只加了 app.js 那段、忘了加按钮。刷新以后 Console 会怎样？", "Only the app.js block was added, not the button. After a refresh, what does the Console show?")}
          options={[
            { label: inLang("报红字：Cannot read properties of null", "Red text: Cannot read properties of null"), outcome: "correct" },
            { label: inLang("什么都不报，等点了导出才出错", "Nothing until you click export"), outcome: "wrong:nothing" },
            { label: inLang("不报错，只是导出的表是空的", "No error, just an empty table"), outcome: "wrong:empty" }
          ]}
          rightNote="对：代码找不到 id 是 export 的按钮，拿到 null"
          retryNote="想一想：代码给一个不存在的按钮绑点击，会怎样？"
        />
        <div className="check-art rise">
          <div className="console">
            <div className="console-bar">Console · 只加了 app.js 那段，真的打开一次</div>
            {/* shown once the question is answered right (styles: .split:has(.verdict.right)) */}
            <p className="console-line error after-answer"><span className="out">{trial ? (trial.missingButton ? "Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')" : "（没有报错）") : "正在打开…"}</span></p>
            <p className="console-wait">选对答案后，这里显示真的打开一次看到的红字</p>
          </div>
          <p className="art-caption">index.html 没有导出按钮，app.js 加了导出那段</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice B：放进两处改动，按 3 条试 ───────────── */

function PracticeCsvSlide() {
  const { outcome, revealed, submit } = usePractice("csv-export");
  const [html, setHtml] = useState(HTML20);
  const [js, setJs] = useState(JS23);
  const [tab, setTab] = useState<"html" | "js">("html");
  const [opened, setOpened] = useState(false);
  const [trial, setTrial] = useState<CsvTrial | null>(null);
  const [running, setRunning] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setHtml(HTML25); setJs(JS25); setOpened(true);
    void tryCsv(HTML25, JS25).then(setTrial);
  }, [revealed, outcome]);

  const run = async () => {
    if (!html.trim() || !js.trim()) { submit("other"); return; }
    setRunning(true);
    const next = await tryCsv(html, js);
    setTrial(next);
    setRunning(false);
    if (next.missingButton) submit("wrong:button");
    else if (next.loadError) submit("error");
    else if (!next.fileName || !next.header || !next.rowsRight || !next.decimals) submit("wrong:csv");
    else if (!next.bom) submit("wrong:bom");
    else if (next.total !== "99.50" || next.afterDelete === "99.50") submit("wrong:old");
    else if (!opened) submit("wrong:opened");
    else submit("correct");
  };

  const ok1 = !!trial && !!trial.fileName;
  const ok2 = !!trial && trial.header && trial.rowsRight && trial.decimals && trial.bom;
  const ok3 = !!trial && trial.total === "99.50" && trial.afterDelete !== "99.50" && !trial.loadError;
  const found1 = trial ? (trial.missingButton ? "找不到 id 是 export 的按钮" : trial.fileName ? `下载了 ${trial.fileName}` : "点了没有下载出文件") : "";
  const found2 = trial ? (!trial.rows.length ? "没有表格" : !trial.header ? `第一行是：${trial.rows[0].join("、")}` : !trial.rowsRight ? `表头下面 ${trial.rows.length - 1} 行，应该 6 行` : !trial.decimals ? "金额不是两位小数" : !trial.bom ? "开头没有 \\uFEFF，Excel 会乱码" : "表头 + 6 行，两位小数，开头有 \\uFEFF") : "";
  const found3 = trial ? (trial.loadError ? `报错：${trial.loadError}` : `总支出 ${trial.total || "（空）"}，删一笔后 ${trial.afterDelete || "（空）"}`) : "";

  const notes: Record<string, string> = {
    error: "页面一打开就报错，看上面的红字",
    "wrong:button": "index.html 里还没有 id 是 export 的按钮",
    "wrong:csv": "导出的表不对，看第 1、2 条",
    "wrong:bom": "开头少了 \\uFEFF",
    "wrong:old": "老功能坏了：看第 3 条",
    "wrong:opened": "机器检查都过了，还差你真打开看一眼",
    other: "两个文件都要有内容"
  };
  const verdict = outcome === "correct" ? { tone: "right", text: "3 条全过，验收结果写“通过”" }
    : revealed ? { tone: "right", text: "参考答案：两处改动，原来的代码一行没动" }
    : outcome && notes[outcome] ? { tone: "wrong", text: notes[outcome] } : null;

  return (
    <Frame slideId="practice-csv" eyebrow="你来做 · 2" title="放进两处改动，按 3 条试" compact>
      <div className="practice csv-practice">
        <div className="stack">
          <div className="tabs" role="tablist">
            <button type="button" role="tab" aria-selected={tab === "html"} className={tab === "html" ? "on" : ""} onClick={() => setTab("html")}>index.html</button>
            <button type="button" role="tab" aria-selected={tab === "js"} className={tab === "js" ? "on" : ""} onClick={() => setTab("js")}>app.js</button>
          </div>
          {tab === "html"
            ? <textarea aria-label="index.html" className="code-area" spellCheck={false} value={html} disabled={done} onChange={(e) => setHtml(e.target.value)} />
            : <textarea aria-label="app.js" className="code-area" spellCheck={false} value={js} disabled={done} onChange={(e) => setJs(e.target.value)} />}
          <p className="hint-line">框里是你第 23 天的文件。把 AI 给的按钮和导出那段放进去。</p>
        </div>
        <div className="stack">
          <button type="button" className="run-btn wide" onClick={() => void run()} disabled={done || running}>{running ? "正在试…" : "按我的 3 条试"}</button>
          <ul className="checklist" aria-label="验收结果">
            <li className={trial ? (ok1 ? "ticked" : "missed") : ""}><span className="tick" aria-hidden>{trial ? (ok1 ? "✓" : "!") : ""}</span><span>1 · 点“导出 CSV”下载 expenses.csv{trial && <em className="found">{found1}</em>}</span></li>
            <li className={trial ? (ok2 ? "ticked" : "missed") : ""}><span className="tick" aria-hidden>{trial ? (ok2 ? "✓" : "!") : ""}</span><span>2 · 表头、6 行、两位小数、不乱码{trial && <em className="found">{found2}</em>}</span></li>
            <li className={trial ? (ok3 ? "ticked" : "missed") : ""}><span className="tick" aria-hidden>{trial ? (ok3 ? "✓" : "!") : ""}</span><span>3 · 原来的功能照常{trial && <em className="found">{found3}</em>}</span></li>
          </ul>
          <label className={`self-check ${opened ? "on" : ""}`}>
            <input type="checkbox" checked={opened} disabled={done} onChange={(e) => setOpened(e.target.checked)} />
            <span>我用 Excel 或 Numbers 真打开了下载的 expenses.csv，中文正常</span>
          </label>
          {verdict && <p className={`verdict ${verdict.tone}`}>{verdict.text}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const trial = useCsv(HTML25, JS25);
  const bomLine = JS25_LINES.findIndex((l) => l.includes("\\uFEFF\" + csv")) + 1;
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="导出的表，和三个坑" tone="night">
      <div className="verify-25">
        <div className={`stack ${lift(step, 0)}`}>
          <span className="task-label">真的导出的 expenses.csv，打开成表格</span>
          {trial ? <Sheet rows={trial.rows} /> : <div className="sheet placeholder">正在导出…</div>}
        </div>
        <div className={`stack ${lift(step, 1)}`}>
          <CodeLines code={JS25} from={bomLine - 1} to={bomLine} marks={{ [bomLine]: "focus" }} label="中文乱码：看这一行开头有没有 \uFEFF" />
          <p className="bom-note"><b>\uFEFF</b> 是写在文件最前面的一个看不见的记号，告诉 Excel：这是 UTF-8 编码。少了它，Excel 按别的编码读，中文就成了乱码。</p>
        </div>
        <div className="pits-row">
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}><span className="fix-tag">没写标准就开做</span><p>停下来先写 3 条，才说得清“哪一条还没过”</p></article>
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}><span className="fix-tag">只试新功能</span><p>第 3 条就是为这个写的：6 笔还是 99.50</p></article>
          <article className={`fix-card again ${lift(step, 2, "flip")}`}><span className="fix-tag">一次加好几个</span><p>今天只加一个，别的写进 acceptance.md 最下面</p></article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 9 · wrap ───────────── */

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
  <PracticeAcceptanceSlide key="practice-acceptance" />,
  <DemoSlide key="demo" />,
  <CheckSlide key="check" />,
  <PracticeCsvSlide key="practice-csv" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];

