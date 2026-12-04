import { type ReactNode, useEffect, useMemo, useState } from "react";

import narration from "../narration/script.json";
import type { PracticeOutcome } from "./classroomBridge";
import { useLesson, useStep } from "./lessonContext";
import { type Cell, DEMO_QUERY, ORDERS, type QueryResult, WEB_PAID_ANSWER, gradeWebPaid, runQuery } from "./sql";

const asset = (path: string) => new URL(path, window.location.href).href;

function Frame({ slideId, eyebrow, title, tone = "canvas", children }: {
  slideId: string; eyebrow: string; title?: string; tone?: "canvas" | "coral" | "sky" | "mint" | "sunshine"; children: ReactNode;
}) {
  return (
    <main className={`slide tone-${tone}`} data-deck-page data-slide={slideId}>
      <header className="slide-head">
        <img className="brand-logo" src={asset("brand/logo-zh-full.svg")} alt="匠人学院" />
        <span className="course-chip">{narration.course} · 第 1 课</span>
      </header>
      <section className="slide-body">
        <span className="eyebrow">{eyebrow}</span>
        {title && <h1 className="slide-title">{title}</h1>}
        {children}
      </section>
    </main>
  );
}

const show = (step: number, at: number) => (step >= at ? "reveal on" : "reveal");

/* ───────────── orders table ───────────── */

type TableMarks = {
  columns?: (keyof (typeof ORDERS)[number])[];
  keep?: number[];
  drop?: number[];
  focusRow?: number;
  focusCell?: [number, string];
  compact?: boolean;
};

function OrdersTable({ columns, keep, drop, focusRow, focusCell, compact }: TableMarks) {
  const all = ["order_id", "channel", "status", "amount"] as const;
  return (
    <table className={`orders ${compact ? "compact" : ""}`}>
      <caption>orders</caption>
      <thead>
        <tr>{all.map((c) => <th key={c} className={columns && !columns.includes(c) ? "faded" : columns ? "picked" : ""}>{c}</th>)}</tr>
      </thead>
      <tbody>
        {ORDERS.map((row) => {
          const cls = [
            keep?.includes(row.order_id) ? "kept" : "",
            drop?.includes(row.order_id) ? "dropped" : "",
            focusRow === row.order_id ? "focus" : ""
          ].join(" ");
          return (
            <tr key={row.order_id} className={cls}>
              {all.map((c) => {
                const value = row[c];
                const isFocus = focusCell && focusCell[0] === row.order_id && focusCell[1] === c;
                return (
                  <td key={c} className={[columns && !columns.includes(c) ? "faded" : "", isFocus ? "cell-focus" : "", value === null ? "null" : ""].join(" ")}>
                    {value === null ? "NULL" : String(value)}
                  </td>
                );
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function ResultTable({ result }: { result: { columns: string[]; rows: Cell[][] } }) {
  if (result.columns.length === 0) return <p className="empty-result">没有返回任何行</p>;
  return (
    <table className="orders result">
      <thead><tr>{result.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>
        {result.rows.map((row, i) => (
          <tr key={i}>{row.map((cell, j) => <td key={j} className={cell === null ? "null" : ""}>{cell === null ? "NULL" : String(cell)}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

function Code({ children }: { children: string }) {
  // split() with a capture group puts each keyword at an odd index.
  const parts = children.split(/\b(SELECT|FROM|WHERE|AND|OR)\b/);
  return <pre className="code">{parts.map((part, i) => (i % 2 === 1 ? <b key={i}>{part}</b> : <span key={i}>{part}</span>))}</pre>;
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">第一条 SQL 查询</h1>
          <p className="lead">看懂一张表，用 SELECT 挑列、WHERE 挑行，最后自己写出一条能跑的查询。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>1 道随堂练习</li>
          </ul>
        </div>
        <figure className="welcome-art"><img src={asset("images/sql-cover.jpg")} alt="" /></figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · goals ───────────── */

function GoalsSlide() {
  const step = useStep("goals");
  const goals = [
    { tone: "coral", label: "看懂一张表", text: "行是一条记录，列是一个信息" },
    { tone: "sky", label: "SELECT 挑列", text: "只看你关心的那几列" },
    { tone: "mint", label: "WHERE 挑行", text: "只留下符合条件的记录" }
  ];
  return (
    <Frame slideId="goals" eyebrow="开场" title="今天要会的三件事">
      <div className="goals">
        {goals.map((goal, i) => (
          <article key={goal.label} className={`goal wash-${goal.tone}`}>
            <span className="goal-no">0{i + 1}</span>
            <strong>{goal.label}</strong>
            <p>{goal.text}</p>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 1)}`}>整节课只用一张表：一家店的 6 笔订单，每一步结果都能用眼睛核对。</p>
    </Frame>
  );
}

/* ───────────── 3 · table ───────────── */

function TableSlide() {
  const step = useStep("table");
  return (
    <Frame slideId="table" eyebrow="讲解" title="先看懂一张表">
      <div className="split">
        <OrdersTable focusRow={step === 1 ? 101 : undefined} focusCell={step >= 2 ? [106, "amount"] : undefined} />
        <div className="notes">
          <article className="note wash-coral"><b>一行</b><span>= 一笔订单</span></article>
          <article className="note wash-sky"><b>一列</b><span>= 订单的一个信息</span></article>
          <article className={`note wash-sunshine ${show(step, 2)}`}><b>NULL</b><span>不是 0，是“不知道”。这一行照样算一笔订单。</span></article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · select ───────────── */

function SelectSlide() {
  const step = useStep("select");
  return (
    <Frame slideId="select" eyebrow="讲解 · 关键词 1" title="SELECT：挑出要的列">
      <div className="split">
        <div className="stack">
          <Code>{`SELECT order_id, amount\nFROM orders;`}</Code>
          <div className="anatomy">
            <span><b>SELECT</b> 要看的列</span>
            <span><b>FROM</b> 从哪张表</span>
          </div>
          <div className={`tips ${show(step, 2)}`}>
            <p><b>逗号</b>隔开列名，最后一列后面不加</p>
            <p><b>*</b> 表示全部列，分析时尽量只选需要的</p>
          </div>
        </div>
        <OrdersTable columns={step >= 1 ? ["order_id", "amount"] : undefined} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · where ───────────── */

function WhereSlide() {
  const step = useStep("where");
  return (
    <Frame slideId="where" eyebrow="讲解 · 关键词 2" title="WHERE：留下要的行">
      <div className="split where">
        <div className="stack">
          <figure className="filter-art"><img src={asset("images/sql-filter.jpg")} alt="" /></figure>
          <Code>{`SELECT order_id, status\nFROM orders\nWHERE status = 'paid';`}</Code>
          <div className={`tips ${show(step, 2)}`}>
            <p><b>'paid'</b> 文字值加单引号，大小写要一样</p>
            <p className={show(step, 3)}><b>AND</b> 两个都成立 · <b>OR</b> 满足一个就行</p>
          </div>
        </div>
        <OrdersTable keep={step >= 1 ? [101, 102, 104, 105] : undefined} drop={step >= 1 ? [103, 106] : undefined} />
      </div>
    </Frame>
  );
}

/* ───────────── exercise state shared by check + practice ───────────── */

function usePractice(practiceId: string) {
  const { practiceCommand, reportPractice } = useLesson();
  const [attempt, setAttempt] = useState(0);
  const [outcome, setOutcome] = useState<PracticeOutcome | null>(null);
  const revealed = practiceCommand?.practiceId === practiceId && practiceCommand.state === "revealed";
  const submit = (next: PracticeOutcome) => {
    const nextAttempt = attempt + 1;
    setAttempt(nextAttempt);
    setOutcome(next);
    reportPractice(practiceId, next, nextAttempt);
  };
  return { attempt, outcome, revealed, submit };
}

/* ───────────── 6 · check (课堂提问) ───────────── */

function CheckSlide() {
  const { outcome, revealed, submit, attempt } = usePractice("check-store-rows");
  const [picked, setPicked] = useState<number | null>(null);
  const options = [
    { rows: 2, outcome: "wrong:null-dropped" as const },
    { rows: 3, outcome: "correct" as const },
    { rows: 4, outcome: "other" as const }
  ];
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <div className="stack">
          <Code>{`SELECT order_id\nFROM orders\nWHERE channel = 'Store';`}</Code>
          <p className="question">How many rows does this query return?</p>
          <div className="choices" role="group" aria-label="How many rows does this query return?">
            {options.map((option) => {
              const state = done && option.outcome === "correct" ? "right" : picked === option.rows ? (option.outcome === "correct" ? "right" : "wrong") : "";
              return (
                <button key={option.rows} type="button" className={`choice ${state}`} disabled={done}
                  onClick={() => { setPicked(option.rows); submit(option.outcome); }}>
                  {option.rows} rows
                </button>
              );
            })}
          </div>
          {attempt > 0 && !done && <p className="verdict wrong">还不对，再看看表里的 channel 列</p>}
          {done && <p className="verdict right">3 行：102、105、106。106 的金额是 NULL，但渠道是 Store。</p>}
        </div>
        <OrdersTable keep={done ? [102, 105, 106] : undefined} />
      </div>
    </Frame>
  );
}

/* ───────────── 7 · demo (老师演示) ───────────── */

function useTypewriter(text: string, active: boolean, instant: boolean) {
  const [count, setCount] = useState(instant ? text.length : 0);
  useEffect(() => {
    if (instant) { setCount(text.length); return; }
    if (!active) { setCount(0); return; }
    setCount(0);
    const timer = window.setInterval(() => setCount((n) => (n >= text.length ? n : n + 1)), 55);
    return () => window.clearInterval(timer);
  }, [active, instant, text]);
  return text.slice(0, count);
}

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(DEMO_QUERY, step === 1, step >= 2);
  const [result, setResult] = useState<QueryResult | null>(null);
  useEffect(() => { if (step >= 2) void runQuery(DEMO_QUERY).then(setResult); else setResult(null); }, [step]);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="列出所有已付款订单的订单号和金额">
      <div className="split">
        <div className="stack">
          <div className="editor demo">
            <div className="editor-bar"><span>query.sql</span><span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已运行" : "老师正在写"}</span></div>
            <pre className="editor-text">{typed}<i className={step === 1 ? "caret" : "caret off"} /></pre>
          </div>
          {result?.ok && <div className="result-wrap"><span className="result-label">结果 · {result.rows.length} 行</span><ResultTable result={result} /></div>}
        </div>
        <OrdersTable compact keep={step >= 2 ? [101, 102, 104, 105] : undefined} drop={step >= 2 ? [103, 106] : undefined} />
      </div>
    </Frame>
  );
}

/* ───────────── 8 · practice (你来写) ───────────── */

const SHORT_VERDICT: Record<string, string> = {
  correct: "正确：2 行，正好是 Web 且已付款的订单",
  "wrong:missing-status": "多了已取消的 103",
  "wrong:missing-channel": "Store 的订单也进来了",
  "wrong:or": "行数偏多，检查 AND / OR",
  "wrong:case": "没有返回行，检查大小写",
  "wrong:columns": "行对了，列不对",
  error: "没能运行，有语法问题",
  other: "结果和要求不一样"
};

function PracticeSlide() {
  const { isClassroom } = useLesson();
  const { outcome, revealed, submit, attempt } = usePractice("web-paid-orders");
  const [sql, setSql] = useState("SELECT ");
  const [result, setResult] = useState<QueryResult | null>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!revealed) return;
    setSql(WEB_PAID_ANSWER);
    void runQuery(WEB_PAID_ANSWER).then(setResult);
  }, [revealed]);

  const run = async () => {
    setRunning(true);
    const next = await runQuery(sql);
    setResult(next);
    setRunning(false);
    submit(gradeWebPaid(sql, next));
  };
  const passed = outcome === "correct";
  const verdict = useMemo(() => (outcome ? SHORT_VERDICT[outcome] ?? SHORT_VERDICT.other : null), [outcome]);

  return (
    <Frame slideId="practice" eyebrow="你来做 · 随堂练习">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">Exercise</span>
            <p>Return <code>order_id</code> and <code>amount</code> for every <b>paid</b> order from the <b>Web</b> channel.</p>
          </div>
          <div className={`editor ${passed ? "passed" : ""}`}>
            <div className="editor-bar">
              <span>your-query.sql</span>
              {attempt > 0 && <span className="attempts">第 {attempt} 次提交</span>}
            </div>
            <textarea
              className="editor-input"
              value={sql}
              spellCheck={false}
              aria-label="SQL editor"
              disabled={passed || revealed}
              onChange={(event) => setSql(event.target.value)}
              onKeyDown={(event) => { if ((event.metaKey || event.ctrlKey) && event.key === "Enter") { event.preventDefault(); void run(); } }}
            />
            <div className="editor-actions">
              <span className="hint">两个条件用 AND 连接 · ⌘/Ctrl + Enter 运行</span>
              <button type="button" className="run-btn" onClick={() => void run()} disabled={running || passed || revealed || sql.trim().length < 8}>
                {running ? "运行中…" : "运行"}
              </button>
            </div>
          </div>
          {verdict && !revealed && (
            <p className={`verdict ${passed ? "right" : "wrong"}`}>
              {verdict}{!passed && isClassroom ? "，小花老师在帮你看" : ""}
            </p>
          )}
          {revealed && <p className="verdict right">参考答案已填入编辑器</p>}
        </div>
        <div className="stack">
          {result ? (
            result.ok
              ? <div className="result-wrap"><span className="result-label">你的结果 · {result.rows.length} 行</span><ResultTable result={result} /></div>
              : <div className="error-box"><span className="result-label">报错</span><code>{result.message}</code></div>
          ) : (
            <div className="result-wrap"><span className="result-label">原表 · 写完运行后对照</span><OrdersTable compact /></div>
          )}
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
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">课后 · {narration.summary.homework.length} 道作业</span>
          <p className="next-title">下节课：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <GoalsSlide key="goals" />,
  <TableSlide key="table" />,
  <SelectSlide key="select" />,
  <WhereSlide key="where" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <WrapSlide key="wrap" />
];
