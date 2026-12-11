import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, useTurn } from "./components/kit";
import { type CalcCase, type CalcReport, CodeEditor, LivePage, fillCalculator, testCalculator, useSettled } from "./jsLab";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { CALC_DAY12, CALC_DAY14, CHECK1_PROMPT } from "./lessonCode";
import { useStep } from "./lessonContext";

/* ───────────── today's material ───────────── */

const SIGN: Record<string, string> = { "+": "加", "-": "减", "*": "乘", "/": "除" };
const shown = (value: string) => (value === "" ? "空" : value.trim() === "" ? "三个空格" : value);

/** day14-test-cases.txt: the 7 inputs and what each should show. */
const SEVEN: { input: CalcCase; expect: string }[] = [
  { input: ["", "+", ""], expect: "两个格子都要填数字。" },
  { input: ["   ", "+", "3"], expect: "两个格子都要填数字。" },
  { input: ["abc", "+", "3"], expect: "请填数字，比如 12 或 3.5。" },
  { input: ["12", "/", "0"], expect: "不能除以 0。" },
  { input: ["12", "+", "3"], expect: "15" },
  { input: ["12", "/", "3"], expect: "4" },
  { input: ["3.5", "*", "2"], expect: "7" }
];
/** The lesson's step 1: what the Day 12 file shows for the three bad inputs. */
const PROBLEMS: CalcCase[] = [["", "+", ""], ["abc", "+", "3"], ["12", "/", "0"]];
const SEVEN_INPUTS: CalcCase[] = SEVEN.map((item) => item.input);
const SPACES_CASE: CalcCase[] = [["   ", "+", "3"]];
const EMPTY_CASE: CalcCase[] = [["", "+", ""]];

/** Check 1 without .trim(): three spaces get through (lesson mistake 1). */
const NO_TRIM = CALC_DAY14.replace("firstInput.value.trim()", "firstInput.value").replace("secondInput.value.trim()", "secondInput.value");
/** Check 1 without its return: the message is overwritten by 0 (lesson mistake 2). */
const NO_RETURN = CALC_DAY14.replace("两个格子都要填数字。\";\n        return;", "两个格子都要填数字。\";");

/** Runs inputs on a page once and keeps what the result line showed. */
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

function SevenTable({ results, on = true }: { results: string[] | null; on?: boolean }) {
  return (
    <table className="cases">
      <thead><tr><th>#</th><th>第一个数 / 运算 / 第二个数</th><th>页面显示</th></tr></thead>
      <tbody>
        {SEVEN.map(({ input: [a, op, b] }, i) => (
          <tr key={i} className={on && results ? (results[i] === SEVEN[i].expect ? "ok" : "bad") : ""}>
            <td>{i + 1}</td>
            <td>{shown(a)} / {SIGN[op]} / {shown(b)}</td>
            <td>{on && results ? results[i] : "…"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "if", code: true },
  { text: "return", code: true },
  { text: ".trim()", code: true },
  { text: "Number.isNaN", code: true },
  { text: "不能除以 0" },
  { text: "7 种输入" }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <LivePage html={CALC_DAY14} title="迷你计算器：两个格子空着，提示要填数字" setup={fillCalculator("", "+", "")} zoom={0.78} />;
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
        <h1 className="hero-title cover-in">输入框为空时<br />给提示</h1>
        <p className="lead cover-in">空着、只敲空格、填字母、除以 0，页面都说清楚哪里不对。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>第 12 天的 calculator.html</b>在 practice 文件夹里</p>
          <p><b>day14-test-cases.txt</b>要试的 7 种输入，Day 页材料里有</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="迷你计算器" address="practice/calculator.html">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：先看问题（第 12 天的文件真的算出来的） ───────────── */

const WHY = [
  "Number(\"\") 的结果就是 0，所以“空”得最先查",
  "NaN 的意思是“不是一个数”",
  "Infinity 是无穷大，除以 0 算出来的"
];

function IdeaSlide() {
  const step = useStep("idea");
  const results = useResults(CALC_DAY12, PROBLEMS);
  return (
    <Frame slideId="idea" eyebrow="讲解 · 先看问题" title="第 12 天的计算器，会给出奇怪的结果">
      <div className="odd">
        {PROBLEMS.map(([a, op, b], i) => (
          <article key={i} className={`odd-card ${lift(step, i + 1, "flip")}`}>
            <span className="odd-input">{shown(a)} {SIGN[op]} {shown(b)}</span>
            <b className="odd-value">{results ? results[i] : "…"}</b>
            <p>{WHY[i]}</p>
          </article>
        ))}
      </div>
      <p className={`odd-foot ${show(step, 3)}`}>这些都是页面真的显示出来的。用户看不懂，还以为算错了。</p>
    </Frame>
  );
}

/* ───────────── 3 · read：三道关，按顺序拦（第 14 天成品第 36–61 行） ───────────── */

const CODE14 = CALC_DAY14.replace(/\n$/, "").split("\n");
const GATES = [
  { lines: [36, 37, 38, 39, 40, 41, 42, 43], note: "关 1 · 第 36–43 行：去掉空格后是空的，就提示并 return" },
  { lines: [45, 46, 47, 48, 49, 50, 51, 52, 53], note: "关 2 · 第 45–53 行：转成数字后是 NaN，就提示并 return" },
  { lines: [55, 56, 57, 58, 59, 60, 61], note: "关 3 · 第 55–61 行：选的是除、第二个数是 0，就提示并 return" }
];
const READ_FROM = 36;
const READ_TO = 61;

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, GATES.length);
  const gate = turn === null ? null : GATES[turn];
  const inputs: CalcCase[] = [["   ", "+", "3"], ["abc", "+", "3"], ["12", "/", "0"]];
  const input = turn === null ? inputs[0] : inputs[turn];
  return (
    <Frame slideId="read" eyebrow="讲解" title="算之前，先过三道关" tone="night">
      <div className="read wide-code">
        <ol className="code-lines small tight" aria-label="calculator.html 第 36–61 行">
          {CODE14.slice(READ_FROM - 1, READ_TO).map((line, i) => {
            const n = READ_FROM + i;
            if (!line.trim()) return null;
            const comment = line.trim().startsWith("//");
            return (
              <li key={n} className={`${comment ? "cmt" : ""} ${gate?.lines.includes(n) ? "focus" : ""}`}>
                <span className="ln">{n}</span><code>{line.slice(6)}</code>
              </li>
            );
          })}
        </ol>
        <div className="read-right">
          <BrowserWindow tab="迷你计算器" address="calculator.html" tilt="left">
            <LivePage html={CALC_DAY14} title="加了三道检查的计算器" setup={fillCalculator(...input)} zoom={0.8} />
          </BrowserWindow>
          <p className={`focus-note ${gate ? "on" : ""}`}>{gate ? gate.note : "每道关都是：if 不对 → 提示 → return 停下"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问，右边是真的没 trim 的页面 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="spaces"
          question={inLang("加了第 1 个检查。第一个格子只敲 3 个空格，第二个填 3，点「计算」，结果是 3，没有提示。最可能是？", "You added check 1. With three spaces in the first box and 3 in the second, Calculate shows 3 and no message. Most likely?")}
          options={[
            { label: inLang("空格就是 0，本来就该得 3", "Spaces count as 0, so 3 is right"), outcome: "wrong:zero" },
            { label: inLang("输入框应该改成 type=\"number\"", "The boxes should be type=\"number\""), outcome: "wrong:type" },
            { label: inLang("比较之前没用 .trim() 去掉空格", "The text was compared without .trim()"), outcome: "correct" }
          ]}
          rightNote="对：先 .trim()，三个空格就变成了空字符串"
          retryNote="想一想：三个空格，和什么都没填，在代码眼里一样吗？"
        />
        <div className="check-art rise">
          <BrowserWindow tab="迷你计算器" address="calculator.html" tilt="right">
            <LivePage html={NO_TRIM} title="没有 trim 的计算器：三个空格加 3 显示 3" setup={fillCalculator("   ", "+", "3")} zoom={0.95} />
          </BrowserWindow>
          <p className="art-caption">三个空格 + 3，页面真的显示 3</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：一次加一道关，加完就试；最后 7 种输入全试 ───────────── */

const DEMO_INPUTS: CalcCase[] = [["", "+", ""], ["abc", "+", "3"], ["12", "/", "0"]];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  const results = useResults(CALC_DAY14, SEVEN_INPUTS);
  const input = DEMO_INPUTS[Math.max(0, Math.min(2, stage))];
  const added = (n: number) => GATES.findIndex((gate) => gate.lines.includes(n));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一次只加一道关，加完就试" compact>
      <div className="demo">
        <ol className="code-lines light" aria-label="calculator.html 第 36–61 行">
          {CODE14.slice(READ_FROM - 1, READ_TO).map((line, i) => {
            const n = READ_FROM + i;
            if (!line.trim()) return null;
            const gate = added(n);
            const state = gate < 0 ? "" : gate <= stage ? (gate === stage ? "focus" : "added") : "later";
            return <li key={n} className={`${state} ${line.trim().startsWith("//") ? "cmt" : ""}`}><span className="ln">{n}</span><code>{line.slice(6)}</code></li>;
          })}
        </ol>
        <div className="demo-right">
          {stage < 3 ? (
            <>
              <span className="task-label">加完关 {stage + 1}，马上试：{shown(input[0])} {SIGN[input[1]]} {shown(input[2])}</span>
              <BrowserWindow tab="迷你计算器" address="practice/calculator.html">
                <LivePage html={CALC_DAY14} title="老师的计算器" setup={fillCalculator(...input)} zoom={0.85} />
              </BrowserWindow>
            </>
          ) : (
            <>
              <span className="task-label">三道关都加好：按 day14-test-cases.txt 试 7 种</span>
              <SevenTable results={results} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上改，程序把 7 种输入都试一遍 ───────────── */

type CheckId = "empty" | "nan" | "zero" | "normal";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "empty", text: "空着点、只敲空格点：都提示要填数字" },
  { id: "nan", text: "填 abc：提示要填数字，不再显示 NaN" },
  { id: "zero", text: "12 ÷ 0 提示不能除以 0；12 × 0 照常得 0" },
  { id: "normal", text: "原来的都还对：15、9、36、4，3.5 × 2 = 7" }
];
const CASES: CalcCase[] = [
  ["", "+", ""], ["   ", "+", "3"], ["abc", "+", "3"], ["12", "/", "0"], ["12", "*", "0"],
  ["12", "+", "3"], ["12", "-", "3"], ["12", "*", "3"], ["12", "/", "3"], ["3.5", "*", "2"]
];
/** A message, not a number: anything that is not 0, NaN, Infinity or digits, and not the untouched "还没算". */
const isMessage = (value: string) => value !== "" && value !== "还没算" && !/^(-?[\d.]+(e[+-]?\d+)?|NaN|-?Infinity)$/i.test(value);

type Verdict = { passed: CheckId[]; failed: string | null; found: string };

function judge(report: CalcReport): Verdict {
  if (report.missing.length) return { passed: [], failed: "broken", found: `没找到 id：${report.missing.join("、")}` };
  if (report.types.some((type) => type.toLowerCase() === "number")) return { passed: [], failed: "number-type", found: "输入框是 type=\"number\"" };
  const r = report.results;
  const passed: CheckId[] = [];
  const emptyOk = isMessage(r[0]) && isMessage(r[1]);
  const nanOk = isMessage(r[2]);
  const zeroOk = isMessage(r[3]) && r[4] === "0";
  const normalOk = ["15", "9", "36", "4", "7"].every((value, i) => r[5 + i] === value);
  if (emptyOk) passed.push("empty");
  if (nanOk) passed.push("nan");
  if (zeroOk) passed.push("zero");
  if (normalOk) passed.push("normal");
  const found = `空：${r[0] || "（空）"}　空格：${r[1] || "（空）"}　abc：${r[2]}　12÷0：${r[3]}　12×0：${r[4]}`;
  let failed: string | null = null;
  if (r.every((value) => value === "还没算")) failed = "broken";
  else if (!isMessage(r[0])) failed = "empty";
  else if (!isMessage(r[1])) failed = "spaces";
  else if (!nanOk) failed = "nan";
  else if (!isMessage(r[3])) failed = "zero";
  else if (r[4] !== "0") failed = "zero-times";
  else if (!normalOk) failed = "normal";
  return { passed, failed, found };
}

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/html;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("empty-check");
  const [code, setCode] = useState(CALC_DAY12);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [busy, setBusy] = useState(false);
  const preview = useSettled(code);
  const done = outcome === "correct" || revealed;

  const inspect = async (source: string, report: boolean) => {
    setBusy(true);
    const run = await testCalculator(source, CASES);
    setBusy(false);
    const next: Verdict = run.kind === "ran" ? judge(run.value) : { passed: [], failed: "broken", found: "页面没有反应" };
    setVerdict(next);
    if (report) submit(next.failed ? `wrong:${next.failed}` : "correct");
  };

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(CALC_DAY14);
    void inspect(CALC_DAY14, false);
  }, [revealed, outcome]); // eslint-disable-line react-hooks/exhaustive-deps

  const stateOf = (id: CheckId) => (done ? "ticked" : !verdict ? "" : verdict.passed.includes(id) ? "ticked" : "missed");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：下载这份，换掉 practice 里的 calculator.html" };
  else if (revealed) note = { tone: "right", text: "编辑器里是做好的样子，对照着改你自己的那份" };
  else if (verdict?.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="给你的计算器加上三道关" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>关 1：在点击那段最前面，用 <code>.trim()</code> 取两个格子的字，是 <code>""</code> 就提示并 <code>return</code></li>
            <li>关 2：转成数字以后，<code>Number.isNaN(a) || Number.isNaN(b)</code> 就提示并 <code>return</code></li>
            <li>关 3：选的是除、第二个数是 0，就提示并 <code>return</code></li>
            <li>一次加一道，点「检查」：程序把 7 种输入和原来的算式都试一遍</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{item.id === "empty" && verdict && !revealed && <em className="found">{verdict.found}</em>}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
        <div className="stack">
          <CopyBox label="关 1 拿不准？把这段和你的文件一起发给 AI" text={CHECK1_PROMPT} compact />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">你的 calculator.html（第 12 天的已经在里面）</span>
              <span className="head-actions">
                {done && <button type="button" className="not-yet" onClick={() => download("calculator.html", code)}>下载</button>}
                <button type="button" className="run-btn" onClick={() => void inspect(code, true)} disabled={done || busy}>{busy ? "检查中" : "检查"}</button>
              </span>
            </div>
            <div className="paste-row">
              <CodeEditor value={code} onChange={setCode} disabled={done} label="编辑你的 calculator.html" />
              <div className="paste-preview">
                <LivePage html={preview} title="你的计算器，可以直接点着试" zoom={0.72} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种常见错，数字都是真的跑出来的 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const noTrim = useResults(NO_TRIM, SPACES_CASE);
  const noReturn = useResults(NO_RETURN, EMPTY_CASE);
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="提示不出来？看是哪一种" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">空格放过去了</span>
          <div className="fix-art result-art"><span>三个空格 加 3</span><b>{noTrim?.[0] ?? "…"}</b></div>
          <p><b>只比较了 === ""</b>先 .trim() 再比较，三个空格就变成空的</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">提示一闪就没</span>
          <div className="fix-art result-art"><span>两个格子都空着</span><b>{noReturn?.[0] ?? "…"}</b></div>
          <p><b>if 里少了 return</b>代码接着往下算，把提示盖掉了</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">改成 type="number"</span>
          <div className="fix-art pair"><code>type="text"</code><span>保持不变，自己检查</span></div>
          <p><b>有的浏览器不让敲字母</b>你就测不到 abc 这种情况，手机上也不一样</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>顺序很重要</b>先查空，再转数字查 NaN，最后查除以 0；每个 if 里都要有 return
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
