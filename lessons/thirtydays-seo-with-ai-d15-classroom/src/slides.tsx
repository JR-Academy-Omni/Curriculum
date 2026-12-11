import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { BRIEF_QUESTIONS, FAQ, type FaqCheck, HTML_START, type Inspection, JSON_START, PICKED, faqHtml, faqJson, inspectFaq } from "./faq";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 15 (series seo-with-ai, day seo-faq-schema).
 * Source: jr-ai-learning seo-with-ai-days-3.ts Day 15 (why incl. Google's 2023 / May 2026 FAQ changes,
 * prepare, five steps, mistakes, reference, faqZh) and the practice pack's business-brief.md. Visual:
 * talk-deck-3d (dark cover, two stacked layers, lifted step nodes); the question and the practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");
const REF_HTML = faqHtml(FAQ);
const REF_JSON = faqJson(FAQ);

/** The day's result: two visible questions, the JSON-LD summary and the validator line. */
function ResultCard() {
  return (
    <div className="record">
      <span className="record-title">guide-1 · 常见问题</span>
      <div className="faq-mini">
        {FAQ.slice(0, 2).map(([q, a]) => (<div key={q} className="faq-mini-item"><strong>{q}</strong><span>{a}</span></div>))}
      </div>
      <div className="validator-line"><span className="mono" lang="en">FAQPage 1 · Question 4</span><span className="verified">错误 0</span></div>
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
          <h1 className="hero-title cover-in"><span className="shine">加 4 条常见问题</span><br />代码校验到 0 错误</h1>
          <p className="lead cover-in">页面上给读者看的问答，配一段逐字一致、写给搜索引擎看的 JSON-LD。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>写 2 段代码</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>校验用 validator.schema.org，免费，不用登录；问题从 business-brief.md 里挑</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["H2", "H3", "FAQPage", "Question", "0 错误"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <ResultCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (two stacked layers) ───────────── */

function WhatSlide() {
  const step = useStep("what");
  const [q, a] = FAQ[0];
  return (
    <Frame slideId="what" eyebrow="讲解" title="一层给人看，一层给机器读，两层一字不差">
      <div className="layers">
        <div className={`layer-stack${at(step, 1)}`}>
          <div className="layer back">
            <span className="layer-tag">结构化数据 · 读者看不到</span>
            <pre className="mono" lang="en">{`"@type": "Question",
"name": "`}<mark className="cjk">{q}</mark>{`",
"acceptedAnswer": {
  "@type": "Answer",
  "text": "`}<mark className="cjk">{a.slice(0, 18)}…</mark>{`"
}`}</pre>
          </div>
          <div className="layer front">
            <span className="layer-tag">页面上的常见问题</span>
            <strong><mark>{q}</mark></strong>
            <p><mark>{a}</mark></p>
          </div>
        </div>
        <div className="layer-notes">
          <article className={`layer-note wash-sky rise ${show(step, 0)}`}><b>常见问题</b><p>客人反复问的事，页面上直接给答案</p></article>
          <article className={`layer-note wash-mint rise ${show(step, 1)}`}><b>结构化数据</b><p>用固定格式写给搜索引擎看的页面信息；这里用 JSON-LD，放在一对 script 标签里</p></article>
          <article className={`layer-note wash-sunshine rise ${show(step, 2)}`}><b>一条规矩</b><p>代码里的问题和答案，和页面上显示的一字不差</p></article>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · look (the customers' questions + what not to expect) ───────────── */

function LookSlide() {
  const step = useStep("look");
  return (
    <Frame slideId="look" eyebrow="讲解 · 准备" title="问题从客人原话里挑，别指望搜索结果多一块" tone="night">
      <div className="look15">
        <div className="stack">
          <span className="night-label">business-brief.md · 最近 3 个月被问到的问题（原话）</span>
          <ol className={`brief-list${at(step, 1)}`}>
            {BRIEF_QUESTIONS.map((question, i) => (
              <li key={question} className={PICKED.includes(i + 1) ? "picked" : ""}><span className="no">{i + 1}</span>{question}</li>
            ))}
          </ol>
        </div>
        <div className="timeline15">
          <article className={`tl-card flip3d${at(step, 2)}`}><span className="tl-year">2023</span><p>Google 把常见问题的展开样式，限制在权威的政府和健康网站</p></article>
          <article className={`tl-card flip3d${at(step, 2)}`}><span className="tl-year">2026 年 5 月</span><p>Google 宣布这种展开样式不再出现在 Google 搜索里</p></article>
          <p className={`look-note ${show(step, 3)}`}>常见问题的用处：直接回答读者</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  const [q, a] = FAQ[3];
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-verbatim"
          question={inLang("把这条问答写进 JSON-LD，答案 text 该怎么写？", "Writing this Q&A into JSON-LD, what goes in the answer text?")}
          options={[
            { label: inLang("比页面上多写几个卖点", "Add a few selling points the page doesn't have"), outcome: "wrong:extra" },
            { label: inLang("和页面上显示的答案一字不差", "Exactly the answer shown on the page"), outcome: "correct" },
            { label: inLang("写个大概意思就行", "Roughly the same meaning"), outcome: "wrong:paraphrase" },
            { label: inLang("页面上不放，只写在 JSON 里", "Leave it off the page, only in the JSON"), outcome: "wrong:hidden" }
          ]}
          rightNote="页面上看得见的是准的，代码逐字照抄"
          retryNote="代码和页面，要一样到什么程度？"
        />
        <div className="stack">
          <span className="task-label">guide-1 页面上的一条问答</span>
          <div className="qa-card"><strong>{q}</strong><p>{a}</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "挑 4 个问题", body: "客人真问过的，写上出处编号", out: "第 5、13、12、3 条" },
  { no: 2, head: "写答案", body: "1–3 句，只用网站上写明的事实", out: "300 公里 · 1.5 毫米 · $89" },
  { no: 3, head: "放进页面", body: "H2 常见问题，问题 H3，答案 p", out: "看得见，不折叠" },
  { no: 4, head: "加 JSON-LD", body: "FAQPage，name 和 text 逐字复制", out: "1 个 FAQPage，4 个 Question" },
  { no: 5, head: "校验", body: "validator.schema.org 贴网址或代码", out: "错误 0，记下日期" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="五步加常见问题" tone="night">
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
      <div className={`validator-card ${show(step, 4)}`}>
        <span className="night-label">校验记录</span>
        <dl>
          <dt>工具</dt><dd lang="en">validator.schema.org（Schema Markup Validator）</dd>
          <dt>找到</dt><dd>FAQPage 1 个，Question 4 个</dd>
          <dt>错误</dt><dd><span className="verified">0</span>　警告不是错误，先读一读</dd>
        </dl>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): write both, the page compares them ───────────── */

const CHECKS: { id: FaqCheck | "validator"; text: string }[] = [
  { id: "visible", text: "H2 常见问题 + 4 个 H3 问题和答案" },
  { id: "json", text: "代码能读出来：逗号、引号都对" },
  { id: "type", text: "FAQPage，每个 Question 有答案" },
  { id: "mismatch", text: "两边问答逐字一致" },
  { id: "promise", text: "没有“保证”“最便宜”" },
  { id: "validator", text: "validator.schema.org 校验错误 0" }
];

const AI_ASK = (html: string) =>
  `下面是我页面上显示的 4 组问答，原文：\n\n${html}\n\n请生成 FAQPage 的 JSON-LD，放在 <script type="application/ld+json"> 里。每个问题的 name 和答案的 text 必须逐字复制页面上的文字，不改标点、不改字、不缩写，也不要加我没给的问答。只输出这段 script 代码。`;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("faq-schema");
  const [html, setHtml] = useState(HTML_START);
  const [code, setCode] = useState(JSON_START);
  const [result, setResult] = useState<Inspection | null>(null);
  const [validated, setValidated] = useState<boolean | null>(null);
  const [copied, setCopied] = useState(false);
  const done = outcome === "correct" || revealed;
  const allPassed = result !== null && result.failed === null;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setHtml(REF_HTML);
    setCode(REF_JSON);
    setResult(inspectFaq(REF_HTML, REF_JSON));
  }, [revealed, outcome]);

  const copyAsk = async () => {
    const text = AI_ASK(html);
    try { await navigator.clipboard.writeText(text); } catch {
      const field = document.createElement("textarea");
      field.value = text; document.body.appendChild(field); field.select(); document.execCommand("copy"); field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  const check = () => {
    const next = inspectFaq(html, code);
    setResult(next);
    if (next.failed) submit(`wrong:${next.failed}`);
    else if (validated) submit("correct");
  };
  const confirm = (yes: boolean) => {
    if (done) return;
    setValidated(yes);
    if (!yes) submit("wrong:validator");
    else if (allPassed) submit("correct");
  };
  const stateOf = (id: FaqCheck | "validator") => {
    if (done) return "ticked";
    if (id === "validator") return validated === true ? "ticked" : validated === false ? "missed" : "";
    if (!result) return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "六条都过了：读者和机器看到的是同一份答案" };
  else if (revealed) note = { tone: "right", text: "左边换成了参考答案，右边逐条对上了" };
  else if (result?.failed === "json" && result.jsonError) note = { tone: "wrong", text: result.jsonError };
  else if (result?.failed) note = { tone: "wrong", text: "标黄的那条按老师说的改，改好再点检查" };
  else if (validated === false) note = { tone: "wrong", text: "校验到错误 0、记下日期后，再点“错误 0”" };
  else if (allPassed && !validated) note = { tone: "right", text: "两段都对了。去 validator.schema.org 校验后，点“错误 0”" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice15">
        <div className="editors">
          <div className="editor-card">
            <div className="editor-head">
              <span className="task-label">① 页面上的问答（HTML）</span>
              <span className="editor-actions-row">
                <button type="button" className="ghost-btn" onClick={() => void copyAsk()} disabled={done}>{copied ? "已复制" : "复制给 AI 的话"}</button>
                <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
              </span>
            </div>
            <textarea className="code-input" value={html} onChange={(e) => setHtml(e.target.value)} spellCheck={false} aria-label="页面上的常见问题 HTML" disabled={done} />
          </div>
          <div className="editor-card">
            <span className="task-label">② JSON-LD（写给搜索引擎看）</span>
            <textarea className="code-input" lang="en" value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} aria-label="JSON-LD 代码" disabled={done} />
          </div>
        </div>
        <div className="stack">
          <div className="pairs-card">
            <span className="task-label">逐条对照：页面上 ↔ JSON 里</span>
            {result && result.pairs.length > 0 ? (
              <ol className="pairs">
                {result.pairs.slice(0, 4).map((pair, i) => (
                  <li key={i} className={pair.same ? "same" : "diff"}>
                    <span className="pair-mark" aria-hidden>{pair.same ? "✓" : "≠"}</span>
                    <span className="pair-q">{pair.question || "（空）"}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="pairs-empty">点“检查”后，这里逐条显示两边的问答是否一字不差</p>
            )}
          </div>
          <ul className="checklist compact" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  {item.id === "validator" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirm(true)}>错误 0</button>
                      <button type="button" className="not-yet" onClick={() => confirm(false)}>没做到</button>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

const PITS = [
  { tone: "sunshine", big: "两边不一样", body: "JSON 里的问答改了几个字，或页面上根本没有这条", fix: "页面是准的，JSON 逐字复制" },
  { tone: "sky", big: "以为会展开", body: "以为校验通过，搜索结果里就一定多一块常见问题", fix: "0 错误只说明代码格式对" },
  { tone: "mint", big: "让 AI 编", body: "编几个“热门问题”，写上页面上没有的价格和保证", fix: "问题来自真客人，数字来自你的页面" }
] as const;

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="三个坑，写之前先认一认" tone="night">
      <div className="pitfalls">
        {PITS.map((pit, i) => (
          <article key={pit.big} className={`pit tone-${pit.tone}${shown(i) ? " on" : ""}${active === i ? " active" : ""}`}>
            <span className="pit-big">{pit.big}</span>
            <p>{pit.body}</p>
            <span className="pit-chip">{pit.fix}</span>
          </article>
        ))}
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
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><ResultCard /></div></div>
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
  <LookSlide key="look" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
