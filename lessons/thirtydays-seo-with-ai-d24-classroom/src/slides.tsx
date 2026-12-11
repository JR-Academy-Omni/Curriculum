import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ANSWERS, PRICE_NOTE, PRICE_ROWS, PRICING_ANSWER, PRICING_FACTS, countChars, inspectAnswer, type QaCheck, type QaResult } from "./quickAnswer";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 24 (series seo-with-ai, day seo-quick-answers).
 * Source: jr-ai-learning seo-with-ai-days-5.ts (why, steps 1–5, mistakes, reference table) and
 * seo-with-ai-materials.ts (pricing.html, guide-1.html, workshop-notes.md).
 * Visual: the Day 1 3D frame (dark cover, a page whose quick answer lifts off, formula blocks flipping in,
 * lifted nodes); question and practice flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/** pricing.html as a page: the H1, the new H2 + quick answer, then the first rows of the price table. */
function PricingPage({ question, answer, lifted, rows = 3, compact = false }: { question: string; answer: string; lifted: boolean; rows?: number; compact?: boolean }) {
  return (
    <div className={`page-mock${compact ? " compact" : ""}`}>
      <div className="page-bar"><i /><i /><i /><span className="code-font">pricing.html</span></div>
      <div className="page-body">
        <h3 className="page-h1">价格</h3>
        <div className={`qa-block${lifted ? " lifted" : ""}`}>
          <span className="qa-h2">{question}</span>
          <p className="qa-text">{answer || "（速答段写在这里）"}</p>
        </div>
        <table className="mini page-table">
          <thead><tr><th>项目</th><th>价格（澳元，含 GST）</th><th>时长</th></tr></thead>
          <tbody>{PRICE_ROWS.slice(0, rows).map(([item, price, time]) => <tr key={item}><td>{item}</td><td>{price}</td><td>{time}</td></tr>)}</tbody>
        </table>
        {!compact && <p className="page-note">{PRICE_NOTE}</p>}
      </div>
    </div>
  );
}

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in">给 3 个页面<br />加上<span className="shine">速答段</span></h1>
          <p className="lead cover-in">前两天修的是网址。今天回到内容：问题标题下面，第一段直接给答案。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手写 1 段速答</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>三个问题：自行车多久保养一次，保养多少钱，碟刹为什么会响</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["问题标题", "结论", "数字", "例外", "独立成段"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result wide float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <div className="result-card">
              <span className="record-title">速答段改前 / 改后</span>
              <table className="mini">
                <thead><tr><th>页面</th><th>问题标题</th><th>字数</th></tr></thead>
                <tbody>
                  {ANSWERS.map((row) => (
                    <tr key={row.page}><td className="code-font">{row.page.replace(".html", "")}</td><td>{row.question}</td><td>{countChars(row.text)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (the quick answer lifts off the page) ───────────── */

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="AI 要摘一段话，就摘标题下面那段">
      <div className="split what-qa">
        <div className="stack">
          <article className={`show-card wash-sky flip3d on`}>
            <span className="show-no">01</span>
            <strong>有人在搜索框里问</strong>
            <p>“自行车保养多少钱？”</p>
          </article>
          <article className={`show-card wash-mint flip3d${at(step, 1)}`}>
            <span className="show-no">02</span>
            <strong>问题标题 + 第一段</strong>
            <p>价格表上方加一个问题标题，下面第一段直接答，独立成段</p>
          </article>
          <p className={`data-note ${show(step, 2)}`}>不用加任何特殊标记，也不保证会被引用</p>
        </div>
        <div className="page-stage">
          <PricingPage question="自行车保养多少钱？" answer={PRICING_ANSWER} lifted={step >= 1} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · formula (dark; three blocks flip in, then join) ───────────── */

const PARTS = [
  { tone: "coral", head: "结论", text: "碟刹异响最常见的原因是碟片沾了油" },
  { tone: "sky", head: "条件或数字", text: "我们 2026 年 9–10 月接的 37 单里有 21 单是" },
  { tone: "mint", head: "例外或边界", text: "先用异丙醇擦碟片，刹车片表面轻磨；刹车片被油浸透或不足 1.5 毫米就换新的" }
] as const;

function FormulaSlide() {
  const step = useStep("formula");
  const review = !Number.isFinite(step);
  const shown = (n: number) => review || step >= n + 1;
  const disc = ANSWERS[2];
  return (
    <Frame slideId="formula" eyebrow="讲解 · 公式" title="结论 + 条件或数字 + 例外，40–80 字" tone="night">
      <div className="formula">
        {PARTS.map((part, i) => (
          <article key={part.head} className={`pit tone-${part.tone} flip3d${shown(i) ? " on" : ""}${step === i + 1 ? " active" : ""}`}>
            <span className="pit-big">{part.head}</span>
            <p>{part.text}</p>
            {i < PARTS.length - 1 && <span className="plus" aria-hidden>+</span>}
          </article>
        ))}
      </div>
      <div className={`joined lift-in${at(step, 3)}`}>
        <span className="task-label">碟刹为什么会响？· {countChars(disc.text)} 字 · 出处 {disc.from}</span>
        <p>{disc.text}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-quick-answer"
          question={inLang("“自行车保养多少钱？”下面，哪一段能当速答段？", "Under “How much is a bike service?”, which can be the quick answer?")}
          options={[
            { label: "我们是专业的单车工坊，价格透明、值得信赖，欢迎随时到店咨询保养。", outcome: "wrong:slogan" },
            { label: "价格如上所述，具体请见下表，不同项目收费不同。", outcome: "wrong:context" },
            { label: "常规保养 $89，约 60 分钟；全面保养 $169，约 2.5 小时。价格含 GST，零件另算。", outcome: "correct" },
            { label: "常规保养 $79，约 30 分钟；全面保养 $169，约 2.5 小时，价格含 GST。", outcome: "wrong:fact" }
          ]}
          rightNote={inLang("结论在前，每个数字都能在价格表里找到", "Conclusion first, every number is in the table")}
          retryNote={inLang("对照右边的价格表：有没有数字，数字对不对，单独读懂不懂", "Check against the table on the right")}
        />
        <div className="table-card price-card">
          <span className="task-label">pricing.html 价格表</span>
          <table className="mini">
            <thead><tr><th>项目</th><th>价格（澳元，含 GST）</th><th>时长</th></tr></thead>
            <tbody>{PRICE_ROWS.slice(0, 2).map(([item, price, time]) => <tr key={item}><td>{item}</td><td>{price}</td><td>{time}</td></tr>)}</tbody>
          </table>
          <p className="src-note">{PRICE_NOTE}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (nodes lift in turn, then the fact list) ───────────── */

const STEPS = [
  { no: 1, head: "选问题", body: "做成问题标题，像读者在搜索框里打的话", out: "自行车保养多少钱？" },
  { no: 2, head: "列事实", body: "先列要用的事实，每条写明出处", out: "一张事实清单" },
  { no: 3, head: "照公式写", body: "结论 + 条件或数字 + 例外", out: "40–80 字一段" },
  { no: 4, head: "独立性测试", body: "单独拿给没看过原文的人", out: "说对了问题" },
  { no: 5, head: "放进页面", body: "紧跟问题标题，源代码里搜得到", out: "真文字，不是图片" }
] as const;

/** demo-01 → node 1, demo-02 → node 2, demo-03 → node 3, demo-04 → node 5. */
const nodeOfStep = (step: number) => [0, 1, 2, 4][Math.min(step, 3)];

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, nodeOfStep);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="价格页这一段，五步写好" tone="night">
      <ol className="flow3d five">
        {STEPS.map((s, i) => (
          <li key={s.no} className={`node${i === active ? " active" : ""}${i < active ? " done" : ""}`}>
            <span className="node-no">{s.no}</span>
            <strong>{s.head}</strong>
            <p>{s.body}</p>
            <span className="node-out"><small>做完</small>{s.out}</span>
            {i < STEPS.length - 1 && <span className="node-arrow" aria-hidden>→</span>}
          </li>
        ))}
      </ol>
      <div className={`facts-row lift-in${at(step, 1)}`}>
        {PRICING_FACTS.map((item) => (
          <div key={item.fact} className="fact-chip"><strong>{item.fact}</strong><span>出处：pricing.html {item.from}</span></div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): write the pricing quick answer, the deck checks it ───────────── */

const CHECKS: { id: QaCheck; text: string }[] = [
  { id: "length", text: "40–80 字（数字和标点都算）" },
  { id: "first", text: "第一句就给出价格" },
  { id: "fact", text: "每个数字都能在价格表里找到" },
  { id: "plain", text: "不靠上下文，不写口号" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("write-quick-answer");
  const [text, setText] = useState("");
  const [result, setResult] = useState<QaResult | null>(null);
  const done = outcome === "correct" || revealed;
  const count = countChars(text);

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setText(PRICING_ANSWER);
    setResult(inspectAnswer(PRICING_ANSWER));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectAnswer(text);
    setResult(next);
    if (next.kind === "empty") submit("error");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };

  const stateOf = (id: QaCheck) => {
    if (done) return "ticked";
    if (result?.kind !== "checked") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };
  const found = (id: QaCheck) => {
    if (result?.kind !== "checked" || revealed) return "";
    if (id === "length") return `现在 ${result.count} 字`;
    if (id === "fact" && result.strayNumbers.length) return `价格表里没有：${result.strayNumbers.join("、")}`;
    if (id === "first") return `第一句：${result.first}`;
    return "";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了。另外两页照这个办法写" };
  else if (revealed) note = { tone: "right", text: "右边放上了课程的那一段，对照着看" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "框里还是空的，先写一句价格的结论" };
  else if (result?.kind === "checked" && result.failed) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>给 pricing.html 写速答段，回答“自行车保养多少钱？”。只用下面的事实，写好点“检查”。</p>
          </div>
          <ul className="fact-list">
            {PRICING_FACTS.map((item) => <li key={item.fact}><span>{item.fact}</span><em>{item.from}</em></li>)}
          </ul>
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
          <div className="write-box">
            <div className="write-head"><span className="task-label">速答段</span><span className={`counter ${count === 0 ? "" : count >= 40 && count <= 80 ? "good" : "bad"}`}>{count} 字</span></div>
            <textarea className="text-input" rows={3} value={text} onChange={(e) => setText(e.target.value)} disabled={done} placeholder="例如先写：常规保养多少钱、多长时间……" aria-label="速答段" />
            <div className="editor-tools">
              <span />
              <button type="button" className="ghost-btn" onClick={() => { setText(""); setResult(null); }} disabled={done}>清空</button>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </div>
          </div>
          <PricingPage question="自行车保养多少钱？" answer={text} lifted={outcome === "correct" || revealed} rows={1} compact />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify (dark; three questions rise in turn) ───────────── */

/** verify-01/02 → card 1–3 in a row, verify-03 → fixes, verify-04 → the three-pages note. */
function VerifySlide() {
  const step = useStep("verify");
  const review = !Number.isFinite(step);
  const asks = [
    { tone: "sunshine", q: "它在回答什么问题？", fix: "说错了：结论挪到第一句" },
    { tone: "sky", q: "哪个词要看上下文才懂？", fix: "“这”“它”指不清：换成名词" },
    { tone: "mint", q: "有没有没依据的夸大？", fix: "删掉，或者换成资料里的数字" }
  ];
  return (
    <Frame slideId="verify" eyebrow="讲解 · 独立性测试" title="只复制这一段，拿给没看过的人" tone="night">
      <div className="pitfalls">
        {asks.map((item, i) => (
          <article key={item.q} className={`pit tone-${item.tone}${review || step >= 1 ? " on" : ""}`} style={{ transitionDelay: `${i * 140}ms` }}>
            <span className="pit-data">问 {i + 1}</span>
            <span className="pit-big">{item.q}</span>
            <span className={`pit-fix${review || step >= 2 ? "" : " hidden-fix"}`}>{item.fix}</span>
          </article>
        ))}
      </div>
      <p className={`night-note ${show(step, 3)}`}>测过再放进页面。一次只改 3 页，不然看不出是哪处改动起了作用</p>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap3d table-right">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot table-card">
            <span className="task-label">速答段改前 / 改后 · 2026-11-25</span>
            <div className="log-rows">
              {ANSWERS.map((row) => (
                <div key={row.page} className="log-row"><span className="log-key">{row.question} <small className="code-font">{row.page}</small></span>
                  <dl><dt>改后</dt><dd>{countChars(row.text)} 字，出处 {row.from}</dd></dl></div>
              ))}
            </div>
          </div></div>
          <div className={`next-card ${show(step, 1)}`}>
            <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
            <p className="next-title">明天：{narration.summary.next}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <WhatSlide key="what" />,
  <FormulaSlide key="formula" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
