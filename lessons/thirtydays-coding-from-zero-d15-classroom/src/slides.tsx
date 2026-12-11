import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { type CalcCase, type CalcReport, CodeEditor, LivePage, fillCalculator, testCalculator, useSettled } from "./jsLab";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { CALC_DAY14, CALC_DAY15, DAY15_REQUEST, NOTE_STARTER } from "./lessonCode";
import { useStep } from "./lessonContext";

/* ───────────── today's material ───────────── */

const LINES14 = CALC_DAY14.replace(/\n$/, "").split("\n");
const LINES15 = CALC_DAY15.replace(/\n$/, "").split("\n");
/** Line 73 of the Day 14 file: the one line we change today. */
const RESULT_LINE = LINES14.findIndex((line) => line.trim() === "resultText.textContent = result;") + 1;
const CHANGED_LINE = LINES15.findIndex((line) => line.includes("Math.round(result * 100) / 100")) + 1;
/** The lesson's step 3 example: delete line 42's return. */
const RETURN_LINE = 42;
const NO_RETURN = LINES14.filter((_, i) => i + 1 !== RETURN_LINE).join("\n") + "\n";

/** What the result line shows for 10 ÷ 3 and 0.1 + 0.2. */
const SUMS: CalcCase[] = [["10", "/", "3"], ["0.1", "+", "0.2"]];
/** The Day 14 inputs and the 12-and-3 sums that must still work. */
const KEEP: { input: CalcCase; expect: string }[] = [
  { input: ["12", "+", "3"], expect: "15" },
  { input: ["12", "-", "3"], expect: "9" },
  { input: ["12", "*", "3"], expect: "36" },
  { input: ["12", "/", "3"], expect: "4" },
  { input: ["", "+", ""], expect: "两个格子都要填数字。" },
  { input: ["abc", "+", "3"], expect: "请填数字，比如 12 或 3.5。" },
  { input: ["12", "/", "0"], expect: "不能除以 0。" }
];
const SIGN: Record<string, string> = { "+": "+", "-": "−", "*": "×", "/": "÷" };

function useResults(html: string, cases: CalcCase[]) {
  const [results, setResults] = useState<string[] | null>(null);
  useEffect(() => {
    let live = true;
    void testCalculator(html, cases).then((run) => {
      if (live && run.kind === "ran" && run.value.missing.length === 0) setResults(run.value.results);
    });
    return () => { live = false; };
  }, [html, cases]);
  return results;
}

function CodeWindow({ lines, from, to, focus = [], marks = {} }: { lines: string[]; from: number; to: number; focus?: number[]; marks?: Record<number, string> }) {
  return (
    <ol className="code-lines small tight" aria-label={`calculator.html 第 ${from}–${to} 行`}>
      {lines.slice(from - 1, to).map((line, i) => {
        const n = from + i;
        const comment = line.trim().startsWith("//");
        return (
          <li key={n} className={`${comment ? "cmt" : ""} ${focus.includes(n) ? "focus" : ""} ${marks[n] ?? ""}`}>
            <span className="ln">{n}</span><code>{line.replace(/^ {0,6}/, "")}</code>
          </li>
        );
      })}
    </ol>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "第 73 行" },
  { text: "Math.round", code: true },
  { text: "3.33" },
  { text: "return", code: true },
  { text: "day15-change-note.md", code: true },
  { text: "行号" }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <LivePage html={CALC_DAY15} title="改好的计算器：10 除以 3 显示 3.33" setup={fillCalculator("10", "/", "3")} zoom={0.78} />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="迷你计算器" address="practice/calculator.html" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">让 AI 解释代码<br />再自己改一处</h1>
        <p className="lead cover-in">AI 按行号讲，你亲手试一行、改一行，再写清楚为什么。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>第 14 天的 calculator.html</b>在 practice 文件夹里</p>
          <p><b>VS Code</b>左边能看到行号</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="迷你计算器" address="practice/calculator.html">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：问清楚 → 动手 → 写下来 ───────────── */

const FLOW = [
  { verb: "问清楚", title: "AI 按行号一段段解释", note: "每段写清第几行到第几行、在做什么、删掉会怎样。不给新代码", art: <code className="mini-tag">第 40–43 行</code> },
  { verb: "动手", title: "删一行试试，再自己改一行", note: "删掉、保存、刷新，看页面怎么变，然后放回去。改动由你来敲", art: <code className="mini-tag">return;</code> },
  { verb: "写下来", title: "说明里写行号和数字", note: "day15-change-note.md：改了第几行、改前改后、为什么、怎么确认", art: <code className="mini-tag">第 74 行</code> }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, FLOW.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先问清楚，再动手，最后写下来">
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
    </Frame>
  );
}

/* ───────────── 3 · read：第 73 行，和它算出来的长小数 ───────────── */

/** The three moves of Math.round(result * 100) / 100, worked out for 10 ÷ 3. */
const TEN_THIRDS = 10 / 3;
const MOVES = [
  { code: "result * 100", value: String(TEN_THIRDS * 100) },
  { code: "Math.round(…)", value: String(Math.round(TEN_THIRDS * 100)) },
  { code: "… / 100", value: String(Math.round(TEN_THIRDS * 100) / 100) }
];

function ReadSlide() {
  const step = useStep("read");
  const before = useResults(CALC_DAY14, SUMS);
  const turn = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="read" eyebrow="讲解" title="第 73 行把结果写到页面上" tone="night">
      <div className="read wide-code">
        <CodeWindow lines={LINES14} from={63} to={74} focus={turn >= 1 ? [RESULT_LINE] : []} />
        <div className="read-right">
          <div className={`sum-board ${lift(step, 1)}`}>
            {SUMS.map(([a, op, b], i) => (
              <p key={i}><span>{a} {SIGN[op]} {b} =</span><b>{before?.[i] ?? "…"}</b></p>
            ))}
            <em>改之前，页面真的这样显示</em>
          </div>
          <ol className={`moves ${show(step, 2)}`} aria-label="Math.round(result * 100) / 100 分三步">
            {MOVES.map((move, i) => (
              <li key={move.code} className={turn >= 3 || i === 0 ? "on" : ""}><code>{move.code}</code><b>{move.value}</b></li>
            ))}
          </ol>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：加了注释以后，行号是几 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="line-no"
          question={inLang(`改之前那行在第 ${RESULT_LINE} 行。你在它上面加了一行注释，再改了它。说明里“改完后在第几行”该写？`, `Before the change the line was line ${RESULT_LINE}. You add a comment above it and then change it. In your note, which line is it on now?`)}
          options={[
            { label: inLang(`第 ${RESULT_LINE} 行，行号不会变`, `Line ${RESULT_LINE}; line numbers never move`), outcome: "wrong:same" },
            { label: inLang(`第 ${RESULT_LINE - 1} 行`, `Line ${RESULT_LINE - 1}`), outcome: "wrong:up" },
            { label: inLang(`第 ${CHANGED_LINE} 行，注释把它往下挤了一行`, `Line ${CHANGED_LINE}; the comment pushed it down by one`), outcome: "correct" }
          ]}
          rightNote="对：写行号前先保存，再看编辑器里的数字"
          retryNote="看右边：注释加在哪儿，下面的行怎么动？"
        />
        <div className="check-art rise">
          <div className="editor-shot">
            <span className="editor-shot-bar">calculator.html · 改完</span>
            <CodeWindow lines={LINES15} from={71} to={75} marks={{ 73: "added-line" }} />
          </div>
          <p className="art-caption">第 73 行是新加的注释</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：发要求 → 删 return 试 → 记改之前 → 自己改 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? Math.min(step, 3) : 3;
  const before = useResults(CALC_DAY14, SUMS);
  const after = useResults(CALC_DAY15, SUMS);
  const labels = ["把要求发给 AI", `删掉第 ${RETURN_LINE} 行试试`, "记下改之前", "自己改一行"];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="问、试、改，都在同一份文件上" compact>
      <div className="demo">
        <div className="stack">
          <span className="task-label">{stage + 1} / 4 · {labels[stage]}</span>
          {stage === 0 && (
            <div className="chat">
              <div className="chat-head"><span className="task-label">day15-ai-request.txt，后面贴上整个 calculator.html</span></div>
              <p className="chat-text request">{DAY15_REQUEST.trim()}</p>
            </div>
          )}
          {stage === 1 && (
            <div className="editor-shot">
              <span className="editor-shot-bar">calculator.html · 第 {RETURN_LINE} 行先删掉</span>
              <CodeWindow lines={LINES14} from={39} to={43} marks={{ [RETURN_LINE]: "gone" }} />
            </div>
          )}
          {stage === 2 && (
            <div className="sum-board light">
              {SUMS.map(([a, op, b], i) => <p key={i}><span>{a} {SIGN[op]} {b} =</span><b>{before?.[i] ?? "…"}</b></p>)}
              <em>抄进 day15-change-note.md 的“改之前”</em>
            </div>
          )}
          {stage === 3 && (
            <div className="editor-shot">
              <span className="editor-shot-bar">calculator.html · 改完</span>
              <CodeWindow lines={LINES15} from={70} to={75} focus={[CHANGED_LINE]} marks={{ 73: "added-line" }} />
            </div>
          )}
          {stage === 3 && (
            <div className="sum-board light">
              {SUMS.map(([a, op, b], i) => <p key={i}><span>{a} {SIGN[op]} {b} =</span><s>{before?.[i] ?? "…"}</s><b>{after?.[i] ?? "…"}</b></p>)}
              <em>15、9、36、4 和三句提示，也要再试一遍</em>
            </div>
          )}
        </div>
        <div className="demo-right">
          {stage === 1 ? (
            <>
              <span className="task-label">两个格子空着点「计算」：提示被盖掉，变成 0</span>
              <BrowserWindow tab="迷你计算器" address="practice/calculator.html">
                <LivePage html={NO_RETURN} title="删掉 return 以后的计算器" setup={fillCalculator("", "+", "")} zoom={0.85} />
              </BrowserWindow>
            </>
          ) : (
            <>
              <span className="task-label">{stage === 3 ? `改之后：${after?.[0] ?? "…"} 和 ${after?.[1] ?? "…"}` : "10 ÷ 3"}</span>
              <BrowserWindow tab="迷你计算器" address="practice/calculator.html">
                <LivePage html={stage === 3 ? CALC_DAY15 : CALC_DAY14} title="老师的计算器" setup={fillCalculator("10", "/", "3")} zoom={0.85} />
              </BrowserWindow>
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：自己改那一行，程序检查 ───────────── */

type CheckId = "round" | "keep" | "one" | "line";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "round", text: "10 ÷ 3 显示 3.33，0.1 + 0.2 显示 0.3" },
  { id: "keep", text: "原来的都还对：15、9、36、4，三句提示都在" },
  { id: "one", text: "只改了一行代码（注释不算）" },
  { id: "line", text: "你写的行号，和改的那行对得上" }
];
const CASES: CalcCase[] = [...SUMS, ...KEEP.map((item) => item.input)];

/** Lines that do something: not blank, not a comment. */
const codeOnly = (text: string) => text.split("\n").map((line) => line.trim()).filter((line) => line && !line.startsWith("//"));
function changedLines(source: string) {
  const a = codeOnly(CALC_DAY14);
  const b = codeOnly(source);
  if (a.length !== b.length) return Math.abs(a.length - b.length) + 1;
  return a.filter((line, i) => line !== b[i]).length;
}
/** 1-based line of `resultText.textContent = <not a message>` in the learner's file. */
function resultLine(source: string) {
  return source.split("\n").findIndex((line) => /resultText\.textContent\s*=\s*[^"\s]/.test(line)) + 1;
}

type Verdict = { passed: CheckId[]; failed: string | null; found: string; at: number };

function judge(report: CalcReport, source: string, typed: string): Verdict {
  const at = resultLine(source);
  if (report.missing.length) return { passed: [], failed: "broken", found: `没找到 id：${report.missing.join("、")}`, at };
  const r = report.results;
  const passed: CheckId[] = [];
  const roundOk = r[0] === "3.33" && r[1] === "0.3";
  const keepOk = KEEP.every((item, i) => r[2 + i] === item.expect);
  const oneOk = changedLines(source) === 1;
  const lineOk = at > 0 && Number(typed.trim()) === at;
  if (roundOk) passed.push("round");
  if (keepOk) passed.push("keep");
  if (oneOk) passed.push("one");
  if (lineOk) passed.push("line");
  const found = `10 ÷ 3 = ${r[0]}　0.1 + 0.2 = ${r[1]}`;
  let failed: string | null = null;
  if (r.slice(0, 6).every((value) => value === "NaN")) failed = "nan";
  else if (r.every((value) => value === "还没算")) failed = "broken";
  else if (!roundOk) failed = r[0] === String(10 / 3) ? "unchanged" : "round";
  else if (!keepOk) failed = "keep";
  else if (!oneOk) failed = "many";
  else if (!typed.trim()) failed = "no-line";
  else if (!lineOk) failed = "line";
  return { passed, failed, found, at };
}

function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** The handed-out note with the "我改了哪一行" part filled from what you actually did. */
function noteFrom(source: string, at: number) {
  const after = source.split("\n")[at - 1]?.trim() ?? "";
  return NOTE_STARTER
    .replace("- 文件：\n", "- 文件：calculator.html\n")
    .replace("- 第几行：\n- 改之前", `- 第几行：第 ${at} 行\n- 改之前`)
    .replace("- 改之前：\n", "- 改之前：resultText.textContent = result;\n")
    .replace("- 改之后：\n", `- 改之后：${after}\n`);
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("change-one");
  const [code, setCode] = useState(CALC_DAY14);
  const [typed, setTyped] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [busy, setBusy] = useState(false);
  const preview = useSettled(code);
  const done = outcome === "correct" || revealed;

  const inspect = async (source: string, line: string, report: boolean) => {
    setBusy(true);
    const run = await testCalculator(source, CASES);
    setBusy(false);
    const next: Verdict = run.kind === "ran" ? judge(run.value, source, line) : { passed: [], failed: "broken", found: "页面没有反应", at: 0 };
    setVerdict(next);
    if (report) submit(next.failed ? `wrong:${next.failed}` : "correct");
  };

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(CALC_DAY15);
    setTyped(String(CHANGED_LINE));
    void inspect(CALC_DAY15, String(CHANGED_LINE), false);
  }, [revealed, outcome]); // eslint-disable-line react-hooks/exhaustive-deps

  const stateOf = (id: CheckId) => (done ? "ticked" : !verdict ? "" : verdict.passed.includes(id) ? "ticked" : "missed");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：下载改好的文件和说明，说明里剩下几段自己写" };
  else if (revealed) note = { tone: "right", text: "编辑器里是改好的样子，第 74 行就是那一行" };
  else if (verdict?.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title={`自己改第 ${RESULT_LINE} 行`} compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>先在右边预览里算 10 ÷ 3、0.1 + 0.2，记下改之前</li>
            <li>在编辑器里找到 <code>resultText.textContent = result;</code>，自己改成下面这句，上面加一行注释</li>
            <li>写下这行现在是第几行，点「检查」</li>
          </ol>
          <CopyBox label="改成这样（只改这一行）" text="resultText.textContent = Math.round(result * 100) / 100;" compact />
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{item.id === "round" && verdict && !revealed && <em className="found">{verdict.found}</em>}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">你的 calculator.html（第 14 天的）</span>
              <span className="head-actions">
                <label className="line-ask">改的那行在第<input value={typed} onChange={(event) => setTyped(event.target.value)} inputMode="numeric" disabled={done} aria-label="改的那行在第几行" />行</label>
                <button type="button" className="run-btn" onClick={() => void inspect(code, typed, true)} disabled={done || busy}>{busy ? "检查中" : "检查"}</button>
              </span>
            </div>
            <div className="paste-row">
              <CodeEditor value={code} onChange={setCode} disabled={done} label="编辑你的 calculator.html" />
              <div className="paste-preview">
                <LivePage html={preview} title="你的计算器，可以直接点着试" setup={fillCalculator("10", "/", "3")} zoom={0.72} />
              </div>
            </div>
            {done && verdict && (
              <div className="download-row">
                <button type="button" className="not-yet" onClick={() => download("calculator.html", code, "text/html")}>下载 calculator.html</button>
                <button type="button" className="not-yet" onClick={() => download("day15-change-note.md", noteFrom(code, verdict.at || CHANGED_LINE), "text/markdown")}>下载 day15-change-note.md</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种常见错 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const before = useResults(CALC_DAY14, SUMS);
  const after = useResults(CALC_DAY15, SUMS);
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="说明交出去之前，对一对" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">整段贴 AI 的解释</span>
          <div className="fix-art sums-art">
            <p><span>改之前</span><b>{before?.[0] ?? "…"}</b></p>
            <p><span>改之后</span><b>{after?.[0] ?? "…"}</b></p>
          </div>
          <p><b>这些数要你自己试出来</b>AI 的解释帮你看懂，不算交付</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">让 AI 直接改</span>
          <div className="fix-art diff-art">
            <code className="del">- resultText.textContent = result;</code>
            <code className="add">+ resultText.textContent = Math.round(result * 100) / 100;</code>
          </div>
          <p><b>今天只改这一行，自己敲</b>AI 改了好几处：回到第 14 天的文件重来</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">行号对不上</span>
          <div className="fix-art line-art">
            <p><span>改之前</span><b>第 {RESULT_LINE} 行</b></p>
            <p className="add"><span>加了注释后</span><b>第 {CHANGED_LINE} 行</b></p>
          </div>
          <p><b>注释会把下面的行往下挤</b>先保存，再看编辑器里的数字</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>结果全变成 NaN？</b>括号没配对：Math.round( 后面是 result * 100，接着一个 )，再 / 100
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
