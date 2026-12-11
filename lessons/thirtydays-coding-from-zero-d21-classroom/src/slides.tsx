import { useCallback, useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { useTurn } from "./components/kit";
import { saveFile } from "./components/PracticeLab";
import { LiveTracker, type PlayStep } from "./components/Tracker";
import { ChoiceQuestion, DAY_LABEL, Frame, inLang, lift, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";
import { AI_REQUEST, INDEX_HTML, REPORT_REFERENCE, REPORT_STARTER, TRACKER_JS } from "./trackerCode";
import { TEST_EXPENSES } from "./trackerLab";

const SCROLL = { do: "scroll" as const };
const REFRESH = { do: "refresh" as const };
const ADD_BAD = { do: "add" as const, date: "2026-12-03", amount: "12.5元", category: "餐饮", note: "午饭" };
const PASTE_NOTE = "（这里粘贴 bug-report.md 的全文）";

/** The six test expenses as the Day 20 tracker saves them: the known-good start, total 99.50. */
const SAVED_SIX = {
  "expense-entries": JSON.stringify(TEST_EXPENSES.map((e, i) => ({ id: i + 1, date: e.date, amount: Number(e.amount), category: e.category, note: e.note })))
};

/** Splits a bug-report.md into its "## " sections, keyed by the start of each heading. */
function sections(markdown: string) {
  const out: { title: string; body: string }[] = [];
  for (const line of markdown.split("\n")) {
    if (line.startsWith("## ")) out.push({ title: line.slice(3).trim(), body: "" });
    else if (out.length) out[out.length - 1].body += `${line}\n`;
  }
  return out;
}
const bodyOf = (markdown: string, start: string) => sections(markdown).find((s) => s.title.startsWith(start))?.body.trim() ?? "";

/* ───────────── 1 · welcome：深色 3D 封面，12.5元把总支出变成 NaN ───────────── */

const ORBIT = [
  { text: "12.5元" },
  { text: "NaN", code: true },
  { text: "预期" },
  { text: "实际" },
  { text: "toFixed", code: true },
  { text: "一步一行" }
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
          <div className={`cover-result tall float ${step >= 1 ? "lit" : ""}`}>
            <LiveTracker html={INDEX_HTML} js={TRACKER_JS} storage={SAVED_SIX} play={[ADD_BAD, SCROLL]} zoom={0.62} tilt="right" />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">给 AI 写一份<br />问题描述</h1>
        <p className="lead cover-in">找出记账工具里一个真实的小毛病，写成别人照着做就能看到同样问题的描述。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>记账工具</b>第 20 天做好的那份，这页上就有</p>
          <p><b>测试数据</b>6 笔，总支出 99.50</p>
          <p><b>AI 助手</b>开一个新的对话</p>
        </div>
        <div className="cover-result-phone">
          <LiveTracker html={INDEX_HTML} js={TRACKER_JS} storage={SAVED_SIX} play={[ADD_BAD, SCROLL]} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：一份好描述的四块，轮流抬起 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, 4);
  const cards = [
    { verb: "做了什么", sample: ["1. 记好 6 笔，总支出 99.50", "2. 金额填 12.5元，点添加", "3. 按 F5 刷新"], note: "一步一行，别人照着能做一遍" },
    { verb: "输入的值", sample: ["金额：12.5元"], note: "原样照抄，不写“输了个金额”" },
    { verb: "预期和实际", sample: ["预期：112.00", "实际：NaN，刷新后 0.00"], note: "分开写，想看到的和真看到的" },
    { verb: "报错原文", sample: ["Uncaught TypeError: Cannot read properties of null (reading 'toFixed')"], note: "Console 里的红字整行复制" }
  ];
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一份好描述，分开写四块">
      <ol className="flow four">
        {cards.map((card, i) => (
          <li key={card.verb} className={lift(step, i + 1, "flip")}>
            <div className={`flow-card ${lifted === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <div className={`flow-art report-art ${i === 3 ? "err" : ""}`}>{card.sample.map((line) => <span key={line}>{line}</span>)}</div>
              <strong className="flow-title"><em>{card.verb}</em></strong>
              <p>{card.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={`flow-foot ${show(step, 0)}`}>找同事、找客服、在论坛提问，都是这四块</p>
    </Frame>
  );
}

/* ───────────── 3 · read：一份写好的描述，三段轮流亮起 ───────────── */

const READ_FOCUS = ["我做了什么", "实际看到", "报错原文"];

function ReportDoc({ markdown, focus }: { markdown: string; focus?: string }) {
  const title = markdown.split("\n")[0].replace(/^# /, "");
  return (
    <article className="report-doc">
      <h3>{title}</h3>
      <div className="report-cols">
        {sections(markdown).map((s) => (
          <section key={s.title} className={focus && s.title.startsWith(focus) ? "on" : focus ? "dim" : ""}>
            <h4>{s.title}</h4>
            {s.body.trim().split("\n").filter(Boolean).map((line, i) => <p key={i} className={/toFixed|TypeError/.test(line) ? "err" : ""}>{line}</p>)}
          </section>
        ))}
      </div>
    </article>
  );
}

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, READ_FOCUS.length);
  return (
    <Frame slideId="read" eyebrow="讲解" title="看一份写好的描述" tone="night" compact>
      <ReportDoc markdown={REPORT_REFERENCE} focus={turn === null ? undefined : READ_FOCUS[turn]} />
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="best-line"
          question={inLang("只能发一句给 AI，哪一句最有用？", "If you could send the AI only one line, which is most useful?")}
          options={[
            { label: inLang("记账算错了，帮我修一下", "The tracker adds up wrong, please fix it"), outcome: "wrong:vague" },
            { label: inLang("金额填 12.5元，点添加后总支出显示 NaN", "I typed 12.5元 as the amount, clicked Add, and the total shows NaN"), outcome: "correct" },
            { label: inLang("控制台有红字，页面坏了", "There is red text in the console and the page is broken"), outcome: "wrong:no-text" }
          ]}
          rightNote="对：有输入值、有动作、有实际结果"
          retryNote="想一想：哪一句里有你输入的原样数值？"
        />
        <div className="check-art rise">
          <div className="flash-art">
            <div className="flash-frame">
              <span className="flash-row filled">总支出：99.50</span>
              <span className="flash-row filled">餐饮：44.50</span>
              <span className="flash-label">金额填 12.5元，点添加</span>
            </div>
            <span className="flash-arrow" aria-hidden>→</span>
            <div className="flash-frame blank">
              <span className="flash-row filled stale">总支出：NaN</span>
              <span className="flash-row filled stale">餐饮：NaN</span>
              <span className="flash-label">交通、日用正常</span>
            </div>
          </div>
          <p className="art-caption">同一个毛病，三种说法</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：起点 99.50 → 12.5元 → 刷新 → 红字 → 写下来 ───────────── */

const DEMO_STEPS: Record<number, PlayStep[]> = {
  0: [SCROLL],
  1: [ADD_BAD, SCROLL],
  2: [ADD_BAD, REFRESH, SCROLL],
  3: [ADD_BAD, REFRESH, SCROLL],
  4: [ADD_BAD, REFRESH, SCROLL]
};
const DEMO_STEPS_TEXT = bodyOf(REPORT_REFERENCE, "我做了什么");

function DemoSlide() {
  const step = useStep("demo");
  const at = Number.isFinite(step) ? Math.min(step, 4) : 4;
  const notes = ["起点：6 笔，99.50", "填 12.5元：NaN", "开着 Console 刷新：0.00", "复制那行红字", "一步一行写下来"];
  const typed = useTypewriter(DEMO_STEPS_TEXT, at === 4, at > 4 || !Number.isFinite(step));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="把毛病做出来，再写下来" compact>
      <div className="demo">
        <div className="stack">
          <ol className="demo-timeline">
            {notes.map((note, i) => <li key={note} className={i <= at ? (i === at ? "now" : "done") : ""}>{note}</li>)}
          </ol>
          <div className={`editor ${show(step, 4)}`}>
            <div className="editor-bar"><span>bug-report.md · 我做了什么</span></div>
            <pre className="editor-code short report-typed">{typed}<i className={at === 4 ? "caret" : "caret off"} /></pre>
          </div>
        </div>
        <div className={`demo-right ${at === 3 ? "console-focus" : ""}`}>
          <span className="task-label">右边是第 20 天的工具，真的在跑</span>
          <LiveTracker html={INDEX_HTML} js={TRACKER_JS} storage={SAVED_SIX} play={DEMO_STEPS[at]} playKey={`step-${at}`} zoom={0.56} consoleOpen={at >= 2} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上做出毛病，写描述，程序逐段检查 ───────────── */

type CheckId = "reproduced" | "steps" | "value" | "expected" | "error" | "retell";
const ORDER: CheckId[] = ["reproduced", "steps", "value", "expected", "error", "retell"];
const CHECK_TEXT: Record<CheckId, string> = {
  reproduced: "在记账工具里真的做出毛病：填一个带字的金额，看到 NaN",
  steps: "“我做了什么”一步一行，至少 3 步",
  value: "写着你输入的原样数值",
  expected: "预期和实际都写了，而且不一样",
  error: "贴了报错原文（带 toFixed 的那行）",
  retell: "新的 AI 对话复述的步骤和你做的一样"
};
const isBadAmount = (value: string) => value.trim() !== "" && Number.isNaN(Number(value.trim()));

function gradeReport(report: string, typed: string[], retell: "same" | "asked" | null): Record<CheckId, boolean> {
  const bad = typed.filter(isBadAmount);
  const stepLines = bodyOf(report, "我做了什么").split("\n").filter((line) => /^\s*\d+[.、．)]\s*\S/.test(line));
  const value = bodyOf(report, "我输入的值");
  const expected = bodyOf(report, "我预期看到");
  const actual = bodyOf(report, "实际看到");
  const error = bodyOf(report, "报错原文");
  return {
    reproduced: bad.length > 0,
    steps: stepLines.length >= 3,
    value: bad.length > 0 ? bad.some((v) => value.includes(v.trim())) : /\d\s*[^\d\s.,，。]/.test(value),
    expected: expected.length > 1 && actual.length > 1 && expected !== actual,
    error: /toFixed|null|not an object/i.test(error),
    retell: retell === "same"
  };
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("bug-report");
  const [report, setReport] = useState(REPORT_STARTER);
  const [typed, setTyped] = useState<string[]>([]);
  const [retell, setRetell] = useState<"same" | "asked" | null>(null);
  const [graded, setGraded] = useState<Record<CheckId, boolean> | null>(null);
  const [copied, setCopied] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (revealed) setReport(REPORT_REFERENCE);
  }, [revealed]);

  const onSubmitted = useCallback((amount: string) => setTyped((list) => [...list, amount]), []);

  const check = () => {
    const next = gradeReport(report, typed, retell);
    setGraded(next);
    const failed = ORDER.find((id) => !next[id]);
    submit(failed ? `wrong:${failed}` : "correct");
  };

  const copyForAi = async () => {
    const text = AI_REQUEST.replace(PASTE_NOTE, report.trim());
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement("textarea");
      field.value = text;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const stateOf = (id: CheckId) => (done ? "ticked" : !graded ? "" : graded[id] ? "ticked" : "missed");
  const failed = graded && !done ? ORDER.find((id) => !graded[id]) : null;

  return (
    <Frame slideId="practice" eyebrow="你来做" title="把一个真毛病写清楚" compact>
      <div className="practice report-practice">
        <div className="stack">
          <ul className="checklist" aria-label="检查">
            {ORDER.map((id) => (
              <li key={id} className={stateOf(id)}>
                <span className="tick" aria-hidden>{stateOf(id) === "ticked" ? "✓" : stateOf(id) === "missed" ? "!" : ""}</span>
                <span>{CHECK_TEXT[id]}</span>
              </li>
            ))}
          </ul>
          <div className="retell-pick" role="group" aria-label="新的 AI 对话复述得怎么样">
            <span>发给新的 AI 对话以后：</span>
            <button type="button" className={retell === "same" ? "on" : ""} onClick={() => setRetell("same")} disabled={done}>它复述的和我做的一样</button>
            <button type="button" className={retell === "asked" ? "on" : ""} onClick={() => setRetell("asked")} disabled={done}>它反问了我一些信息</button>
          </div>
          {outcome === "correct" && <p className="verdict right">全过了：别人照着做，能看到同样的毛病</p>}
          {revealed && outcome !== "correct" && <p className="verdict right">左边换成了写好的描述，对照看看少了哪一段</p>}
          {failed && <p className="verdict wrong">{failed === "reproduced" ? "先在记账工具里把毛病做出来" : "红色那条还没写好，补上再点检查"}</p>}
          <div className="report-actions">
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            {done && <button type="button" className="save-btn" onClick={() => saveFile("bug-report.md", report, "text/markdown")}>把 bug-report.md 存到电脑</button>}
          </div>
        </div>
        <div className="report-row">
          <div className="paste-box report-box">
            <div className="paste-head">
              <span className="task-label">② 按小标题填 bug-report.md</span>
              <button type="button" className="copy-btn" onClick={() => void copyForAi()}>{copied ? "已复制" : "复制给新的 AI"}</button>
            </div>
            <textarea value={report} onChange={(event) => setReport(event.target.value)} spellCheck={false} aria-label="问题描述" disabled={done} />
            <p className="copy-note">复制的是“只复述、先别改”的要求，加上你这份描述</p>
          </div>
          <div className="report-live">
            <span className="task-label">① 先在这里做出毛病，再点刷新</span>
            <LiveTracker html={INDEX_HTML} js={TRACKER_JS} storage={SAVED_SIX} zoom={0.56} refreshable consoleOpen onSubmitted={onSubmitted} play={[SCROLL]} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="描述没写清？先看这三处" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">只写一句</span>
          <div className="fix-art tail-art"><s>记账算错了，帮我修</s><b>12.5元 → NaN</b></div>
          <p><b>给原样数值和实际结果</b>AI 才知道从哪查，不用瞎猜</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">没有报错原文</span>
          <div className="fix-art console-art"><span>Cannot read properties of null (reading 'toFixed')</span></div>
          <p><b>整行复制</b>连 app.js 和行号一起；null 和 toFixed 就是线索</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">好几个毛病写一起</span>
          <div className="fix-art keys"><kbd>一份</kbd><span>=</span><kbd>一个问题</kbd></div>
          <p><b>一个毛病一份</b>另一个另写，改的时候才不会搅在一起</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>怎么检验</b>只发描述、不发代码，请新的 AI 对话复述；它反问哪一项，就补哪一项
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
