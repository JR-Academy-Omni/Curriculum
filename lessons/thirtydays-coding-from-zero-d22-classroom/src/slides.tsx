import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { ASK, BROKEN_STORAGE, HTML20, JS20, JS22, ROWS, type CheckId, type Trial, bugChain, tryRows } from "./day";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";
import { savedEntries } from "./trackerLab";
import { CodeLines, LiveTracker, typeAndAdd, useTrackerRefresh } from "./trackerView";

/* ───────────── shared: the day22-checks.md table, filled by really running the code ───────────── */

function useTrial(js: string, active = true) {
  const [trial, setTrial] = useState<Trial | null>(null);
  useEffect(() => {
    if (!active) return;
    let live = true;
    void tryRows(js).then((result) => { if (live) setTrial(result); });
    return () => { live = false; };
  }, [js, active]);
  return trial;
}

function ChecksTable({ before, after, shownRows = ROWS.length, compact }: {
  before?: Trial | null | "blank"; after?: Trial | null | "blank"; shownRows?: number; compact?: boolean;
}) {
  const cell = (trial: Trial | null | "blank" | undefined, i: number) => {
    if (trial === undefined) return null;
    if (trial === "blank" || i >= shownRows) return <td className="blank" />;
    if (!trial) return <td className="pending-cell">正在试…</td>;
    const row = trial.rows[i];
    return <td className={row?.ok ? "ok" : "bad"}>{row ? row.shown : trial.loadError}</td>;
  };
  return (
    <table className={`checks-table ${compact ? "compact" : ""}`}>
      <thead>
        <tr><th>输入的金额</th><th>应该怎样</th>{before !== undefined && <th>修复前</th>}{after !== undefined && <th>修复后</th>}</tr>
      </thead>
      <tbody>
        {ROWS.map((row, i) => (
          <tr key={row.input}>
            <td className="in">{row.input}</td><td>{row.should}</td>{cell(before, i)}{cell(after, i)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ───────────── 1 · welcome：深色 3D 封面，中间是修好的记账小工具 ───────────── */

const ORBIT = [
  { text: "12.5元" },
  { text: "parseAmount", code: true },
  { text: "NaN", code: true },
  { text: "-5", code: true },
  { text: "99.50", code: true },
  { text: "对照表" }
];

/** The fixed tracker with the six test expenses, after typing abc and clicking Add. */
const COVER = { html: HTML20, js: JS22, storage: savedEntries(), script: `${typeAndAdd("abc")} setTimeout(function () { document.getElementById("message").scrollIntoView({ block: "center" }); }, 400);` };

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
            <BrowserWindow tab="记账小工具" address="expense-tracker/index.html" tilt="right">
              <LiveTracker {...COVER} title="修好的记账小工具：填 abc 不记，还提示怎么填" zoom={0.72} />
            </BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">修好一个<br />真实问题</h1>
        <p className="lead cover-in">输入 12.5元 记成 12.50；-5、abc 被拦住并提示；原来的 99.50 一分不少。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手修 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用的三样</span>
          <p><b>bug-report.md</b>第 21 天写的问题描述</p>
          <p><b>app.js</b>第 20 天的记账小工具代码</p>
          <p><b>test-expenses.md</b>6 笔测试数据，总支出 99.50</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="记账小工具" address="expense-tracker/index.html">
            <LiveTracker {...COVER} title="修好的记账小工具" zoom={0.72} />
          </BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：对照表拆成三张卡，轮流抬起 ───────────── */

const GROUPS: { tag: string; tone: string; rows: [string, string][] }[] = [
  { tag: "该记对的", tone: "sky", rows: [["12.5元", "记成 12.50"], ["3.14159", "记成 3.14"]] },
  { tag: "该拦住的", tone: "coral", rows: [["-5", "拦住"], ["0", "拦住"], ["abc", "拦住"], ["空着不填", "拦住"]] },
  { tag: "原来就好的，不能坏", tone: "mint", rows: [["12.50", "照样记成 12.50"], ["6 笔测试数据", "总支出 99.50"], ["记完后刷新", "记录都在，没有红字"]] }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step + 1, GROUPS.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先写好修完该怎样，再动代码">
      <div className="groups">
        {GROUPS.map((group, i) => (
          <article key={group.tag} className={`group-card tone-${group.tone} ${lift(step, i, "flip")} ${lifted === i ? "up" : ""}`}>
            <span className="group-tag">{group.tag}</span>
            <ul>
              {group.rows.map(([input, result]) => (
                <li key={input}><code>{input}</code><span>→</span><b>{result}</b></li>
              ))}
            </ul>
            {i === 1 && <p className="group-note">提示：金额要填大于 0 的数字，比如 12.5 或 12.50。</p>}
          </article>
        ))}
      </div>
      <p className={`file-strip ${show(step, 3)}`}>
        <code>day22-checks.md</code>这 9 行就是今天的对照表：<span className="marker">先填“修复前”一列，再改代码</span>，修完再填“修复后”
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：Number("12.5元") → NaN → null → 报错 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  const chain = bugChain();
  const marks: Record<number, string> = step >= 3 ? { 22: "focus", 23: "focus", 24: "focus", 35: "focus" } : { 22: "focus", 35: "focus" };
  return (
    <Frame slideId="read" eyebrow="讲解" title="毛病出在 Number 这一行" tone="night">
      <div className="read">
        <div className="stack">
          <span className="task-label">第 20 天的 app.js · 点“添加”后读金额、存记录的那段</span>
          <CodeLines code={JS20} from={22} to={38} marks={marks} label="app.js 第 22 到 38 行" />
        </div>
        <div className="console">
          <div className="console-bar">Console · 浏览器当场算出来的</div>
          <div className={`console-line ${show(step, 0)}`}><code className="in">Number("12.5元")</code><code className="out">{chain.number}</code></div>
          <div className={`console-line ${show(step, 1)}`}><code className="in">{"JSON.stringify({ amount: NaN })"}</code><code className="out">{chain.saved}</code></div>
          <div className={`console-line error ${show(step, 2)}`}><code className="in">null.toFixed(2)</code><code className="out">{chain.error}</code></div>
          <ol className={`chain ${show(step, 0)}`}>
            <li className={step >= 0 ? "on" : ""}><b>添加时</b>12.5元 变成 NaN，总支出跟着 NaN</li>
            <li className={step >= 1 ? "on" : ""}><b>存进浏览器</b>NaN 被存成 null（空）</li>
            <li className={step >= 2 ? "on" : ""}><b>刷新后</b>对 null 保留两位小数，报错</li>
          </ol>
          <p className={`fix-scope ${show(step, 3)}`}>要改的只有黄色这几行：读金额，加一道检查</p>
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
          practiceId="done-yet"
          question={inLang("AI 帮你改完，你试了 12.5元，记成了 12.50。现在能说修好了吗？", "The AI changed the code. You tried 12.5$ and it was saved as 12.50. Can you call it fixed now?")}
          options={[
            { label: inLang("能，问题描述里写的就是 12.5元", "Yes, the report was about 12.5$"), outcome: "wrong:only-bug" },
            { label: inLang("还不能：表里每一行都要重试，包括原来就正常的 12.50", "Not yet: try every row again, including 12.50 that already worked"), outcome: "correct" },
            { label: inLang("能，AI 说已经修好了", "Yes, the AI says it is fixed"), outcome: "wrong:ai-said" }
          ]}
          rightNote="对：九行都试过、两列都填满，才算修完"
          retryNote="想一想：右边这张表，你才填了几行？"
        />
        <div className="check-art rise">
          <ChecksTable before="blank" after={{ loadError: null, failed: null, rows: [{ shown: "记成 12.50", ok: true }] }} shownRows={1} compact />
          <p className="art-caption">才试了一行</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：要求 → parseAmount → 换掉 Number → 对照表真的跑一遍 ───────────── */

const PARSE_LINES = JS22.split("\n").slice(122, 131).join("\n");
const ADD_LINES = JS22.split("\n").slice(21, 26).join("\n");

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(PARSE_LINES, step === 1, step >= 2);
  const trial = useTrial(JS22, step >= 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="只改读金额的那几行" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI 的要求（连同 bug-report.md 和 app.js）</span></div>
            <p className="chat-text clamp"><Highlighted text={ASK.split("\n")[0]} marks={["请只改读取金额的部分", "其他代码不要动"]} on /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar"><span>② AI 给的 parseAmount · app.js 第 123–131 行</span><span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已放进 app.js" : "AI 正在写"}</span></div>
            <pre className="editor-code short">{step >= 2 ? PARSE_LINES : typed}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
          <div className={`editor ${show(step, 2)}`}>
            <div className="editor-bar"><span>③ “添加”那段：Number(amountText) 换成 parseAmount</span><span className="run-pill on">第 22–26 行</span></div>
            <pre className="editor-code short">{ADD_LINES}</pre>
          </div>
        </div>
        <div className={`demo-right ${lift(step, 3)}`}>
          <span className="task-label">④ 存好、刷新，对照表一行行重试</span>
          <ChecksTable after={step >= 3 ? trial : "blank"} compact />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上改 app.js，程序把九行替你试一遍 ───────────── */

const CHECKS: { id: CheckId; text: string; rows: number[] }[] = [
  { id: "yuan", text: "12.5元 记成 12.50", rows: [0] },
  { id: "stop", text: "-5、0、abc、空着都被拦住", rows: [1, 2, 3, 4] },
  { id: "strict", text: "12.50 照样能记，3.14159 记成 3.14", rows: [5, 6] },
  { id: "total", text: "6 笔总支出 99.50，刷新后不报错", rows: [7, 8] }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("fix-amount");
  const [code, setCode] = useState(JS20);
  const [trial, setTrial] = useState<Trial | null>(null);
  const [running, setRunning] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(JS22);
    void tryRows(JS22).then(setTrial);
  }, [revealed, outcome]);

  const run = async () => {
    setRunning(true);
    const next = await tryRows(code);
    setTrial(next);
    setRunning(false);
    if (next.loadError) submit("error");
    else if (next.failed) submit(`wrong:${next.failed}`);
    else submit("correct");
  };

  const stateOf = (id: CheckId) => {
    if (done && !trial) return "ticked";
    if (!trial || trial.loadError) return "";
    return CHECKS.find((c) => c.id === id)!.rows.every((i) => trial.rows[i]?.ok) ? "ticked" : "missed";
  };
  const found = (id: CheckId) => {
    if (!trial || trial.loadError) return "";
    const check = CHECKS.find((c) => c.id === id)!;
    const bad = check.rows.find((i) => !trial.rows[i]?.ok);
    const i = bad ?? check.rows[0];
    return `${ROWS[i].input}：${trial.rows[i]?.shown ?? ""}`;
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "九行全对：问题修好了，原来的功能也没坏" };
  else if (revealed) note = { tone: "right", text: "框里是修好的 app.js，对照看看多了哪几行" };
  else if (trial?.loadError) note = { tone: "wrong", text: `一打开就报错：${trial.loadError}` };
  else if (trial?.failed) note = { tone: "wrong", text: "红色那条没过，按老师说的改，再跑一遍" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="修好你的 app.js" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>复制 ① 的要求，连同 bug-report.md 和 app.js 发给 AI</li>
            <li>照 AI 的回答，把改动放进 ② 的 app.js</li>
            <li>点「跑对照表」，九行我替你一行行试</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              const value = found(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{value && <em className="found">{value}</em>}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <div className="copy-clamp"><CopyBox label="① 发给 AI 的要求（课文原话）" text={ASK} /></div>
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② app.js（已放好第 20 天的版本）</span>
              <button type="button" className="run-btn" onClick={() => void run()} disabled={done || running}>{running ? "正在试…" : "跑对照表"}</button>
            </div>
            <textarea className="code-area" value={code} onChange={(event) => setCode(event.target.value)} spellCheck={false} aria-label="你的 app.js" disabled={done} />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：修复前、修复后两列，都是真的跑出来的 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const before = useTrial(JS20);
  const after = useTrial(JS22);
  const oldWithFilter = useTrackerRefresh({ html: HTML20, js: JS22, storage: BROKEN_STORAGE });
  const reopened = oldWithFilter?.first;
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="修复前后，每一行都亲手试" tone="night">
      <div className="verify-grid">
        <div className={`table-card ${lift(step, 0, "rise")}`}>
          <ChecksTable before={before} after={step >= 1 ? after : "blank"} compact />
        </div>
        <div className="old-entry">
          <article className={`fix-card bad ${lift(step, 2, "flip")}`}>
            <span className="fix-tag">修好了，一刷新还报错</span>
            <p><b>昨天那条坏记录还在浏览器里</b>修代码不会自动清掉它</p>
          </article>
          <article className={`fix-card ok ${lift(step, 3, "flip")}`}>
            <span className="fix-tag">loadEntries 里的 filter</span>
            <p><b>{reopened ? (reopened.errors.length ? `红字：${reopened.errors[0]}` : `带着坏记录打开：${reopened.start?.rows.length ?? 0} 条都在，没有红字`) : "正在打开…"}</b>金额不是数字的那条被丢掉</p>
            <p className="fix-how">没有这段：在 Console 运行 <code>localStorage.removeItem("expense-entries")</code>，清掉重记</p>
          </article>
        </div>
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
