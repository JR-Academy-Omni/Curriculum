import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { CORE, FINDINGS, FIVE, RECORDS, VERDICTS, inspectAudit, type AuditResult, type Verdict } from "./audit";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 25 (series seo-with-ai, day seo-ai-search-audit).
 * Source: jr-ai-learning seo-with-ai-days-5.ts (why, steps 1–5, mistakes, reference table) and
 * seo-with-ai-materials.ts (queries.csv).
 * Visual: the Day 1 3D frame (dark cover, flip cards, rows rising, lifted nodes); question and practice flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in">AI 回答你的问题时<br /><span className="shine">引用了谁</span></h1>
          <p className="lead cover-in">前几天改的是自己的页面。今天去 AI Overviews 和 ChatGPT 里，看别人被引用的页面长什么样。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>审 4 行记录</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>目的不是证明你在不在里面，是拆出被引用的页面做对了什么</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["AI Overviews", "ChatGPT", "来源网址", "没出现", "5 项清单"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result wide float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <div className="result-card">
              <span className="record-title">AI 搜索引用观察表</span>
              <table className="mini">
                <thead><tr><th>问题</th><th>Google 的 AI 回答</th></tr></thead>
                <tbody>
                  {CORE.map((row) => (
                    <tr key={row.q}><td>{row.q}</td><td className={row.google === "出现了" ? "ok" : "muted"}>{row.google}</td></tr>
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

/* ───────────── 2 · what (flip cards) ───────────── */

const FACTS = [
  { tone: "sky", head: "偶尔出现在最上面", text: "Google 搜索结果顶部的 AI 回答，就是 AI Overviews" },
  { tone: "sunshine", head: "不是每次都有", text: "不是每个问题都出现，还会因国家和语言而不同" },
  { tone: "mint", head: "没有专门标记", text: "页面能被收录、能以摘要形式出现，就有机会" }
] as const;

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="AI Overviews：偶尔出现，没出现也照实记">
      <div className="show-cards solo">
        {FACTS.map((item, i) => (
          <article key={item.head} className={`show-card wash-${item.tone} flip3d${at(step, i)}`}>
            <span className="show-no">0{i + 1}</span>
            <strong>{item.head}</strong>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 1)}`}>没出现，就写“没出现”。这是有效的记录，不是空着</p>
    </Frame>
  );
}

/* ───────────── 3 · queries (dark rows rise) ───────────── */

function QueriesSlide() {
  const step = useStep("queries");
  const review = !Number.isFinite(step);
  return (
    <Frame slideId="queries" eyebrow="讲解 · 第一步" title="5 个关键词，改成 5 句问话" tone="night">
      <div className="report">
        <div className="report-head q5"><span>读者会问</span><span>queries.csv 里的词</span><span>曝光</span><span>点击率</span><span>排名</span></div>
        {CORE.map((row, i) => {
          const hot = (review || step >= 1) && (i === 0 || i === 4);
          return (
            <div key={row.q} className={`report-row q5 flip3d on${hot ? " todo" : ""}`} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="q-text">{row.q}</span>
              <span className="report-reason">{row.query}</span>
              <span className="num">{row.imp}</span><span className="num">{row.ctr}</span><span className="num">{row.pos}</span>
            </div>
          );
        })}
      </div>
      <p className={`night-note ${show(step, 2)}`}>表头写上：测试日期、所在国家、浏览器，用不登录的窗口</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-not-shown"
          question={inLang("搜“自行车保养多少钱”，最上面没有 AI 回答。这一行怎么记？", "No AI answer at the top. How do you record it?")}
          options={[
            { label: "这一行先空着", outcome: "wrong:blank" },
            { label: "用 ChatGPT 给的来源填上", outcome: "wrong:borrow" },
            { label: "写“没出现”，来源不写", outcome: "correct" },
            { label: "换个 VPN 国家，搜到为止", outcome: "wrong:vpn" }
          ]}
          rightNote={inLang("没出现本身就是一个结果", "Not shown is a result")}
          retryNote={inLang("想一想：没出现本身是不是一个结果？", "Is “not shown” a result in itself?")}
        />
        <div className="fact-card">
          <span className="task-label">这一行</span>
          <dl>
            <dt>问题</dt><dd>自行车保养多少钱？</dd>
            <dt>Google</dt><dd>最上面没有 AI 回答</dd>
            <dt>ChatGPT</dt><dd>引用了一个价格对比页</dd>
            <dt>我的页面</dt><dd>pricing.html，排名 5.9</dd>
          </dl>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (nodes lift in turn, then the five-item list) ───────────── */

const STEPS = [
  { no: 1, head: "Google 搜", body: "不登录的窗口，看最上面有没有 AI 回答", out: "复制每个来源的完整网址" },
  { no: 2, head: "ChatGPT 问", body: "一个问题开一个新对话", out: "复制链接，或写“没给来源”" },
  { no: 3, head: "拆页面", body: "打开被引用的页面，按 5 项打勾", out: "每个“有”都摘得出原文" },
  { no: 4, head: "写下一步", body: "只写页面里能改的地方", out: "一页一个具体改动" }
] as const;

/** demo-01..04 → node 1..4. */
const nodeOfStep = (step: number) => Math.min(step, 3);

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, nodeOfStep);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="测“碟刹异响”这一个问题" tone="night">
      <ol className="flow3d four">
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
      <div className={`five-list lift-in${at(step, 2)}`}>
        <span className="task-label">被引用页面 · 5 项清单</span>
        <ol>{FIVE.map((item) => <li key={item}>{item}</li>)}</ol>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): judge four draft rows, the deck checks them ───────────── */

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("audit-records");
  const [picks, setPicks] = useState<(Verdict | "")[]>(RECORDS.map(() => ""));
  const [result, setResult] = useState<AuditResult | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    const answers = RECORDS.map((row) => row.answer);
    setPicks(answers);
    setResult(inspectAudit(answers));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectAudit(picks);
    setResult(next);
    if (next.kind === "incomplete") submit("error");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const pick = (i: number, value: Verdict | "") => setPicks((all) => all.map((p, j) => (j === i ? value : p)));
  const rowState = (i: number) => {
    if (done) return " right";
    if (result?.kind !== "checked") return "";
    return result.wrongRows.includes(i) ? " wrong" : " right";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "4 行都判对了" };
  else if (revealed) note = { tone: "right", text: "每行已经标上了正确的判断" };
  else if (result?.kind === "incomplete") note = { tone: "wrong", text: `还有 ${result.missing} 行没选` };
  else if (result?.kind === "checked" && result.failed) note = { tone: "wrong", text: `标红的 ${result.wrongRows.length} 行再看一下` };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice audit">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>右边是 4 行观察记录，有对有错。每行选一个判断，再点“检查”。</p>
          </div>
          <ul className="rule-list">
            <li><b>没出现</b>：来源那格不写网址</li>
            <li><b>网址</b>：从地址栏或来源链接复制的完整网址</li>
            <li><b>下一步</b>：页面里能改的一个具体地方</li>
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          <div className="editor-tools">
            <span />
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
        <div className="records">
          {RECORDS.map((row, i) => (
            <div key={row.q} className={`record${rowState(i)}`}>
              <div className="record-top"><strong>{row.q}</strong><span className={row.google === "出现了" ? "pill ok" : "pill muted"}>Google：{row.google}</span></div>
              <dl>
                <dt>Google 来源</dt><dd className={row.source.startsWith("http") ? "code-font" : ""}>{row.source}</dd>
                <dt>下一步</dt><dd>{row.next}</dd>
              </dl>
              <select className="verdict-select" value={picks[i]} onChange={(e) => pick(i, e.target.value as Verdict | "")} disabled={done} aria-label={`${row.q} 的判断`}>
                <option value="">选一个判断</option>
                {VERDICTS.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · findings (dark cards rise in turn) ───────────── */

function FindingsSlide() {
  const step = useStep("findings");
  const review = !Number.isFinite(step);
  const tones = ["sunshine", "sky", "mint"];
  return (
    <Frame slideId="findings" eyebrow="讲解 · 总结" title="5 行里，重复出现的三个结构" tone="night">
      <div className="pitfalls">
        {FINDINGS.map((item, i) => (
          <article key={item.head} className={`pit tone-${tones[i]}${review || step >= 1 ? " on" : ""}`} style={{ transitionDelay: `${i * 150}ms` }}>
            <span className="pit-data">特点 {i + 1}</span>
            <span className="pit-big">{item.head}</span>
            <p>{item.proof}</p>
          </article>
        ))}
      </div>
      <p className={`night-note ${show(step, 2)}`}>看到别人被引用，不代表照着改就一定会被引用；要写出别人有、你没有的东西</p>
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
          <div className="shot-wrap"><div className="shot table-card tight">
            <span className="task-label">AI 搜索引用观察表 · 2026-11-26 · 澳大利亚</span>
            <table className="mini">
              <thead><tr><th>我的页面</th><th>Google</th><th>下一步</th></tr></thead>
              <tbody>
                {CORE.map((row) => (
                  <tr key={row.q}><td className="code-font">{row.page.replace(".html", "")}</td><td className={`nowrap ${row.google === "出现了" ? "ok" : "muted"}`}>{row.google}</td><td>{row.next}</td></tr>
                ))}
              </tbody>
            </table>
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
  <QueriesSlide key="queries" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <FindingsSlide key="findings" />,
  <WrapSlide key="wrap" />
];
