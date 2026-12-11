import { useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { BrowserWindow, prefersStill, useTurn } from "./components/kit";
import { type CalcCase, type CalcReport, CodeEditor, LivePage, fillCalculator, testCalculator, useSettled } from "./jsLab";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, Highlighted, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { CALC_DAY12, DAY12_REQUEST } from "./lessonCode";
import { useStep } from "./lessonContext";

/* ───────────── today's material ───────────── */

const LINES = CALC_DAY12.replace(/\n$/, "").split("\n");
/** The calculator with Number() taken out of both boxes: "12" + "3" joins into "123". */
const JOINED = CALC_DAY12.replace("Number(firstInput.value)", "firstInput.value").replace("Number(secondInput.value)", "secondInput.value");
/** The lesson's step-5 experiment: Number() taken out of the first box only. */
const ONE_OUT = CALC_DAY12.replace("Number(firstInput.value)", "firstInput.value");
/** The four sums the lesson checks: 12 and 3 → 15, 9, 36, 4. */
const FOUR: CalcCase[] = [["12", "+", "3"], ["12", "-", "3"], ["12", "*", "3"], ["12", "/", "3"]];
const EXPECTED = ["15", "9", "36", "4"];
const SIGN: Record<string, string> = { "+": "+", "-": "−", "*": "×", "/": "÷" };

/** Runs the four sums on a page once and keeps what the page showed. */
function useFour(html: string) {
  const [results, setResults] = useState<string[] | null>(null);
  useEffect(() => {
    let live = true;
    void testCalculator(html, FOUR).then((run) => {
      if (live && run.kind === "ran" && run.value.missing.length === 0) setResults(run.value.results);
    });
    return () => { live = false; };
  }, [html]);
  return results;
}

function Sums({ results, on = true }: { results: string[] | null; on?: boolean }) {
  return (
    <ol className="sums">
      {FOUR.map(([a, op, b], i) => (
        <li key={op} className={on && results ? "lit" : ""}>
          <span>{a} {SIGN[op]} {b}</span><b>{on && results ? results[i] : "?"}</b>
        </li>
      ))}
    </ol>
  );
}

/* ───────────── 1 · welcome：深色 3D 封面，中间是今天的成品（真的能算） ───────────── */

const ORBIT = [
  { text: "calculator.html", code: true },
  { text: "Number()", code: true },
  { text: "变量" },
  { text: "const a", code: true },
  { text: "+ − × ÷" },
  { text: "practice 文件夹" }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const page = <LivePage html={CALC_DAY12} title="迷你计算器：12 加 3 等于 15" setup={fillCalculator("12", "+", "3")} zoom={0.78} />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <BrowserWindow tab="迷你计算器" address="calculator.html" tilt="right">{page}</BrowserWindow>
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">做一个<br />迷你计算器</h1>
        <p className="lead cover-in">填两个数、选加减乘除、点「计算」，结果马上出来。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>practice 文件夹</b>新建一个，和 homepage 放在一起</p>
          <p><b>AI 助手</b>把要求发给它，让它写代码</p>
          <p><b>文本编辑器和浏览器</b>第 1 天起一直在用的那两个</p>
        </div>
        <div className="cover-result-phone">
          <BrowserWindow tab="迷你计算器" address="calculator.html">{page}</BrowserWindow>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：取 → 转 → 算，节点轮流抬起 ───────────── */

function MiniInput() {
  return <div className="mini-input" aria-hidden><span>12</span><i>"12" 是文字</i></div>;
}
function MiniTurn() {
  return <div className="mini-turn" aria-hidden><code>"12"</code><span>→</span><code className="num">12</code></div>;
}
function MiniSum() {
  return <div className="mini-sum" aria-hidden><code>12 + 3</code><b>15</b></div>;
}

const FLOW = [
  { verb: "取", title: "从输入框拿出你填的字", note: "getElementById 按 id 找到格子，.value 是格子里的字，永远是文字", art: <MiniInput /> },
  { verb: "转", title: "用 Number() 变成数字", note: "再起个名字存起来：const a = Number(…)。这个名字就叫变量", art: <MiniTurn /> },
  { verb: "算", title: "按选的运算算出结果", note: "加减乘除选哪个就算哪个，结果写进 id 是 result 的那一行", art: <MiniSum /> }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, FLOW.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="点一下「计算」，页面做了三件事">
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

/* ───────────── 3 · read：script 里的三段，对着右边真的在算的计算器 ───────────── */

const FOCUS = [
  { lines: [37, 38], note: "第 37–38 行 · 两个格子的字转成数字，起名 a 和 b" },
  { lines: [42, 43, 44, 45, 46, 47, 48, 49, 50], note: "第 42–50 行 · 选的是哪种运算，就算哪一种" },
  { lines: [51], note: "第 51 行 · 结果写进页面上的 result" }
];
const READ_FROM = 35;
const READ_TO = 51;

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, FOCUS.length);
  const focus = turn === null ? null : FOCUS[turn];
  return (
    <Frame slideId="read" eyebrow="讲解" title="代码里的三段，对着页面看" tone="night">
      <div className="read wide-code">
        <ol className="code-lines small" aria-label="calculator.html 第 35–51 行">
          {LINES.slice(READ_FROM - 1, READ_TO).map((line, i) => {
            const n = READ_FROM + i;
            const comment = line.trim().startsWith("//");
            return (
              <li key={n} className={`${comment ? "cmt" : ""} ${focus?.lines.includes(n) ? "focus" : ""}`}>
                <span className="ln">{n}</span><code>{line.slice(4)}</code>
              </li>
            );
          })}
        </ol>
        <div className="read-right">
          <BrowserWindow tab="迷你计算器" address="calculator.html" tilt="left">
            <LivePage html={CALC_DAY12} title="迷你计算器：12 加 3 等于 15" setup={fillCalculator("12", "+", "3")} zoom={0.8} />
          </BrowserWindow>
          <p className={`focus-note ${focus ? "on" : ""}`}>{focus ? focus.note : "灰色那几行是注释，写给人看的"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问，右边是真的算出 123 的页面 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="joined"
          question={inLang("填 12 和 3，选「加」，结果却是 123。最可能是哪里出了问题？", "You enter 12 and 3, choose Add, and get 123. What most likely went wrong?")}
          options={[
            { label: inLang("输入框的字没用 Number() 转成数字", "The box values were not turned into numbers with Number()"), outcome: "correct" },
            { label: inLang("输入框应该用 type=\"number\"", "The boxes should use type=\"number\""), outcome: "wrong:type" },
            { label: inLang("要先选运算，再填数字", "You must choose the operation before typing"), outcome: "wrong:order" }
          ]}
          rightNote={'对：输入框给的是文字，"12" + "3" 拼成了 "123"'}
          retryNote="想一想：输入框交给代码的，是数字还是文字？"
        />
        <div className="check-art rise">
          <BrowserWindow tab="迷你计算器" address="calculator.html" tilt="right">
            <LivePage html={JOINED} title="少了 Number() 的计算器：12 加 3 显示 123" setup={fillCalculator("12", "+", "3")} zoom={0.95} />
          </BrowserWindow>
          <p className="art-caption">12 加 3，页面上真的显示 123</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：要求 → 粘进编辑器 → 打开 → 四种运算各点一次 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(CALC_DAY12, step === 1, step >= 2);
  const results = useFour(CALC_DAY12);
  const opened = step >= 3;
  const code = useRef<HTMLPreElement>(null);
  useEffect(() => {
    if (code.current) code.current.scrollTop = code.current.scrollHeight;
  }, [typed]);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="从一段要求到一个能算的网页" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI 的要求（day12-ai-request.txt）</span></div>
            <p className="chat-text request"><Highlighted text={DAY12_REQUEST.trim()} marks={["type=\"text\"", "Number()"]} on={step >= 0} /></p>
          </div>
          <div className={`editor ${show(step, 1)}`}>
            <div className="editor-bar">
              <span>② 文本编辑器</span>
              <span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已存为 practice/calculator.html" : "正在粘贴"}</span>
            </div>
            <pre className="editor-code tall" ref={code}>{step >= 2 ? CALC_DAY12 : typed}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className={`demo-right ${lift(step, 2)}`}>
          <span className="task-label">③ 双击打开，12 和 3 四种运算各点一次</span>
          <BrowserWindow tab={opened ? "迷你计算器" : "新标签页"} address={opened ? "calculator.html" : ""}>
            {opened ? <LivePage html={CALC_DAY12} title="老师的迷你计算器" setup={fillCalculator("12", "+", "3")} zoom={1.1} /> : <p className="browser-empty">存好以后双击，就在这里打开</p>}
          </BrowserWindow>
          <Sums results={results} on={step >= 4} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴回代码，程序真的按四种运算点一遍 ───────────── */

type CheckId = "ids" | "text" | "math" | "opened";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "ids", text: "两个输入框、下拉选择、「计算」按钮和结果都在，id 和要求一样" },
  { id: "text", text: "两个输入框都是 type=\"text\"，不是 type=\"number\"" },
  { id: "math", text: "填 12 和 3：加减乘除得到 15、9、36、4" },
  { id: "opened", text: "双击你的 calculator.html，浏览器里是计算器，不是代码" }
];
const OPERATORS = ["+", "-", "*", "/"];

type Verdict = { passed: CheckId[]; failed: string | null; found: string };

function judge(report: CalcReport): Verdict {
  if (report.missing.length) return { passed: [], failed: "ids", found: `没找到 id：${report.missing.join("、")}` };
  const passed: CheckId[] = [];
  const idsOk = OPERATORS.every((op) => report.operators.includes(op));
  if (idsOk) passed.push("ids");
  const textOk = report.types.every((type) => type.toLowerCase() === "text");
  if (textOk) passed.push("text");
  const mathOk = report.results.every((value, i) => value === EXPECTED[i]);
  if (mathOk) passed.push("math");
  const found = `你的页面：${FOUR.map(([a, op, b], i) => `${a}${SIGN[op]}${b}=${report.results[i] || "（空）"}`).join("　")}`;
  let failed: string | null = null;
  if (!idsOk) failed = "ids";
  else if (!textOk) failed = "number-type";
  else if (report.results[0] === "123") failed = "joined";
  else if (!mathOk) failed = report.results.every((value) => value === report.results[0]) ? "no-click" : "math";
  return { passed, failed, found };
}

const looksLikeHtml = (code: string) => /<\s*(!doctype|html|body|input|button|script)\b/i.test(code);

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("calculator");
  const [code, setCode] = useState("");
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [problem, setProblem] = useState<"empty" | "not-html" | null>(null);
  const [opened, setOpened] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const preview = useSettled(code);
  const done = outcome === "correct" || revealed;
  const allPassed = verdict?.failed === null && verdict.passed.length === 3;

  const inspect = async (source: string, report: boolean) => {
    if (!source.trim()) { setProblem("empty"); setVerdict(null); return; }
    if (!looksLikeHtml(source)) { setProblem("not-html"); setVerdict(null); if (report) submit("error"); return; }
    setProblem(null);
    setBusy(true);
    const run = await testCalculator(source, FOUR);
    setBusy(false);
    const next: Verdict = run.kind === "ran" ? judge(run.value) : { passed: [], failed: "no-click", found: "页面没有反应" };
    setVerdict(next);
    if (!report) return;
    if (next.failed) submit(`wrong:${next.failed}`);
    else if (opened) submit("correct");
  };

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(CALC_DAY12);
    void inspect(CALC_DAY12, false);
  }, [revealed, outcome]);

  const confirmOpened = (yes: boolean) => {
    if (done) return;
    setOpened(yes);
    if (!yes) submit("wrong:txt");
    else if (allPassed) submit("correct");
  };

  const stateOf = (id: CheckId) => {
    if (done) return "ticked";
    if (id === "opened") return opened === true ? "ticked" : opened === false ? "missed" : "";
    if (!verdict) return "";
    return verdict.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：你的计算器会算数了" };
  else if (revealed) note = { tone: "right", text: "右边是做好的样子，对照着改你自己的那份" };
  else if (problem === "empty") note = { tone: "wrong", text: "先把 AI 给的整段代码贴进右边的框" };
  else if (problem === "not-html") note = { tone: "wrong", text: "这段不像网页代码，从 <!DOCTYPE 复制到 </html>" };
  else if (verdict?.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };
  else if (opened === false) note = { tone: "wrong", text: "文件名改成 calculator.html，再双击一次；看到计算器了再点「看到了」" };
  else if (allPassed && !opened) note = { tone: "right", text: "前三条都对了。最后一条在你的浏览器里确认后打勾" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="做出你自己的 calculator.html" compact>
      <div className="practice">
        <div className="stack">
          <ol className="steps">
            <li>新建 practice 文件夹，和 homepage 放在一起</li>
            <li>复制 ① 的要求，发给你用的 AI 助手</li>
            <li>代码存成 <code>practice/calculator.html</code>，双击打开</li>
            <li>把代码贴进 ②，点「检查」：程序会按四种运算各点一次</li>
          </ol>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{item.id === "math" && verdict && !revealed && <em className="found">{verdict.found}</em>}</span>
                  {item.id === "opened" && !done && (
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
          <CopyBox label="① 要求：整段复制，发给 AI" text={DAY12_REQUEST} compact />
          <div className="paste-box">
            <div className="paste-head">
              <span className="task-label">② 贴回 AI 给的代码，右边可以直接点着算</span>
              <button type="button" className="run-btn" onClick={() => void inspect(code, true)} disabled={done || busy}>{busy ? "检查中" : "检查"}</button>
            </div>
            <div className="paste-row">
              <CodeEditor value={code} onChange={setCode} disabled={done} label="粘贴你的 calculator.html 代码" placeholder={"从 <!DOCTYPE html> 开始\n到 </html> 结束"} />
              <div className="paste-preview">
                {preview.trim() ? <LivePage html={preview} title="你的计算器在浏览器里的样子" zoom={0.72} /> : <span>贴进来后，这里就是你的计算器</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三张卡依次翻入，数字都是页面真的算出来的 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const right = useFour(CALC_DAY12);
  const oneOut = useFour(ONE_OUT);
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="算错或没反应？看是哪一种" tone="night">
      <div className="verify">
        <article className={`fix-card ok ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">四种都对</span>
          <div className="fix-art"><Sums results={right} /></div>
          <p><b>15、9、36、4</b>四种运算都点过一遍，今天就成了</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">加法变成 123</span>
          <div className="fix-art"><Sums results={oneOut} /></div>
          <p><b>有一处没包 Number()</b>文字遇到加号会拼起来</p>
          <p className={`fix-how ${show(step, 2)}`}>搜 <code>Number(</code>，两个格子的值都要包在里面</p>
        </article>
        <article className={`fix-card again ${lift(step, 3, "flip")}`}>
          <span className="fix-tag">点了没反应</span>
          <div className="fix-art pair"><code>getElementById("calculate")</code><span>要和</span><code>id="calculate"</code></div>
          <p><b>多半是 id 对不上</b>引号里的字要和 id 一模一样</p>
          <p className={`fix-how ${show(step, 3)}`}>按 F12 打开 Console，红字发给 AI 看</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 4)}`}>
        <b>练习放 practice</b>计算器别写进主页的 index.html；已经写进去了，用第 11 天的备份恢复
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
