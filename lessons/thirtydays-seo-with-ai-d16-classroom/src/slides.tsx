import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { type Brief, BRIEF_LINES, type BriefCheck, type Inspection, JOB_NOTES, JOBS, QUERY_ROWS, REFERENCE, TOP3, emptyBrief, inspectBrief } from "./brief";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 16 (series seo-with-ai, day seo-content-brief).
 * Source: jr-ai-learning seo-with-ai-days-4.ts Day 16 (why, prepare, brief template, five steps, mistakes,
 * reference brief) and the practice pack's queries.csv, workshop-notes.md and business-brief.md. Visual:
 * talk-deck-3d (dark cover, six flip blocks, 3D job columns, lifted step nodes); question and practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");
const TOTAL_JOBS = JOBS.reduce((sum, job) => sum + job.count, 0);

/** The day's result: a one-page brief, summarised. */
function ResultCard() {
  return (
    <div className="record">
      <span className="record-title">内容简报 · 碟刹异响</span>
      <div className="brief-mini">
        <p><b>词</b>碟刹异响 · 1320 次曝光 · 排名 21.7</p>
        <p><b>5 个 H2</b>为什么会响？自己能先做什么？什么时候换刹车片？……</p>
        <p><b>多给</b>37 单里 21 单是碟片沾油</p>
        <p><b>来源</b>工单记录 + 2 份厂商说明</p>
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
          <h1 className="hero-title cover-in"><span className="shine">先写一页简报</span><br />再写新文章</h1>
          <p className="lead cover-in">这篇接哪个词、回答哪 5 个问题、比前 3 名多给什么，45 分钟写清楚。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>在这页上写简报</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>课程资料：queries.csv、workshop-notes.md、business-brief.md</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["词", "读者", "5 个问题", "前 3 名", "一手来源"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <ResultCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (six blocks flip in two rows) ───────────── */

const BLOCKS = [
  { tone: "coral", head: "词", body: "主关键词、相关词，曝光和排名照查询表抄" },
  { tone: "sky", head: "读者", body: "谁在搜、想办成什么事，用一句客人原话开头" },
  { tone: "mint", head: "5 个问题", body: "按读者想知道的先后排，就是文章的 5 个 H2" },
  { tone: "sunshine", head: "前 3 名", body: "真搜一次，记下各回答了什么、没回答什么" },
  { tone: "bubblegum", head: "多给什么", body: "只写你的材料里有、前 3 名没有的" },
  { tone: "sky", head: "一手来源", body: "自己的记录 + 2 个亲手打开过的官方文档" }
] as const;

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="一页简报，六块">
      <div className="what16">
        <div className={`ai-plain ${show(step, 0)}`}>
          <span className="task-label">直接让 AI 写，常见开头</span>
          <p>“碟刹是一种常见的刹车系统，具有制动力强、散热好等优点……”</p>
        </div>
        <div className="blocks">
          {BLOCKS.map((block, i) => (
            <article key={block.head} className={`block wash-${block.tone} flip3d${at(step, i < 3 ? 1 : 2)}`}>
              <span className="block-no">{i + 1}</span>
              <strong>{block.head}</strong>
              <p>{block.body}</p>
            </article>
          ))}
        </div>
        <p className={`what-foot ${show(step, 3)}`}>后面 4 天：写初稿 → 删套话 → 补作者和来源 → 发布，全照这一页</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · look (top 3 vs the shop's 37 jobs, 3D columns) ───────────── */

function LookSlide() {
  const step = useStep("look");
  const max = Math.max(...JOBS.map((job) => job.count));
  return (
    <Frame slideId="look" eyebrow="讲解 · 前 3 名和你的材料" title="前 3 名各漏一块，你的工单谁都没有" tone="night">
      <div className="look16">
        <div className="top3">
          <span className="night-label">搜“碟刹异响”的前 3 名（课程里只写类型和 .example 地址）</span>
          {TOP3.map((item, i) => (
            <article key={item.host} className={`top-card rise ${show(step, 0)}`} style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="top-no">{i + 1}</span>
              <div>
                <strong>{item.kind}</strong> <span className="mono top-host" lang="en">{item.host}</span>
                <p><span className="has">回答了</span>{item.has}</p>
                <p><span className="lacks">没回答</span>{item.lacks}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="jobs">
          <span className="night-label">workshop-notes.md · 2026 年 9–10 月，{TOTAL_JOBS} 单刹车响</span>
          <div className={`job-columns${at(step, 1)}`}>
            {JOBS.map((job, i) => (
              <div key={job.cause} className={`job-col${i === 0 ? " lead" : ""}`} style={{ ["--h" as string]: `${Math.round((job.count / max) * 210)}px`, transitionDelay: `${i * 90}ms` }}>
                <span className="job-count">{job.count}</span>
                <span className="job-bar" />
                <span className="job-cause">{job.cause}</span>
              </div>
            ))}
          </div>
          <p className={`look-note ${show(step, 2)}`}>21 单油污里，17 单来自客人在家喷的链条油</p>
        </div>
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
          practiceId="check-source"
          question={inLang("哪一样能写进简报的“一手来源”？", "Which one can go under first-hand sources?")}
          options={[
            { label: inLang("另一家网站写的碟刹异响博客", "Another site's blog post on squeaky disc brakes"), outcome: "wrong:blog" },
            { label: inLang("AI 给的三个官方链接，还没打开过", "Three official links from the AI, not yet opened"), outcome: "wrong:unopened" },
            { label: inLang("阿森 9–10 月的 37 单工单记录", "Sen's 37 job records from Sep–Oct"), outcome: "correct" },
            { label: inLang("营销号的《碟刹异响十大原因》", "A content farm's “10 reasons disc brakes squeal”"), outcome: "wrong:repost" }
          ]}
          rightNote="自己的记录，就是最硬的一手来源"
          retryNote="谁亲手做过、亲眼看过这件事？"
        />
        <div className="stack">
          <span className="task-label">一手来源是什么</span>
          <div className="source-card">
            <p><b>算</b>自己的记录、测试、截图；厂商或官方发的文档，亲手打开过</p>
            <p><b>不算</b>别人转述的文章；没打开过的链接</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "词和读者", body: "数字照查询表抄，读者用客人原话开头", out: "1320 · 21.7 · 840" },
  { no: 2, head: "5 个问题", body: "先为什么，再自己能做什么，再什么时候找人", out: "就是 5 个 H2" },
  { no: 3, head: "真搜一次", body: "记下前 3 名、搜索日期和国家", out: "“多给什么”3–4 条" },
  { no: 4, head: "一手来源", body: "工单记录 + 2 份厂商说明，再写大纲和不写什么", out: "链接都亲手打开过" },
  { no: 5, head: "让 AI 挑毛病", body: "材料答不答得了，数字有没有出处", out: "一页存好的简报" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="五步写简报" tone="night">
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
      <div className={`q-order ${show(step, 1)}`}>
        {REFERENCE.questions.map((q, i) => (<span key={q} className="q-chip"><b>H2</b>{i + 1}. {q}</span>))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): materials on the left, the brief on the right ───────────── */

const CHECKS: { id: BriefCheck | "opened"; text: string }[] = [
  { id: "words", text: "词的数字和查询表一致" },
  { id: "reader", text: "读者那块有客人原话" },
  { id: "questions", text: "5 个问句，没有从头讲的科普" },
  { id: "extra", text: "多给什么 ≥ 3 条，每条有数字" },
  { id: "sources", text: "自己的记录 + 2 个官方链接" },
  { id: "opened", text: "真搜过前 3 名，2 个链接都打开核对过" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("content-brief");
  const [brief, setBrief] = useState<Brief>(emptyBrief);
  const [result, setResult] = useState<Inspection | null>(null);
  const [opened, setOpened] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const allPassed = result !== null && result.failed === null;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setBrief(REFERENCE);
    setResult(inspectBrief(REFERENCE));
  }, [revealed, outcome]);

  const set = (patch: Partial<Brief>) => setBrief((previous) => ({ ...previous, ...patch }));
  const setList = (key: "questions" | "extras", i: number, value: string) => setBrief((previous) => ({ ...previous, [key]: previous[key].map((item, j) => (j === i ? value : item)) }));
  const check = () => {
    const next = inspectBrief(brief);
    setResult(next);
    if (next.failed) submit(`wrong:${next.failed}`);
    else if (opened) submit("correct");
  };
  const confirm = (yes: boolean) => {
    if (done) return;
    setOpened(yes);
    if (!yes) submit("wrong:opened");
    else if (allPassed) submit("correct");
  };
  const stateOf = (id: BriefCheck | "opened") => {
    if (done) return "ticked";
    if (id === "opened") return opened === true ? "ticked" : opened === false ? "missed" : "";
    if (!result) return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };
  const flag = (id: BriefCheck) => (result && !done && result.failed === id ? " flag" : "");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "六条都过了：明天的初稿就照这一页写" };
  else if (revealed) note = { tone: "right", text: "右边是课程参考：SRAM 的碟刹磨合说明和 Liqui Moly 的链条油产品页，都点开核对一遍" };
  else if (result?.failed) note = { tone: "wrong", text: "标黄的那块按老师说的改，改好再点检查" };
  else if (opened === false) note = { tone: "wrong", text: "真搜一次、两个链接都打开核对后，再点“都做了”" };
  else if (allPassed && !opened) note = { tone: "right", text: "简报填对了。真搜过、链接都打开核对过，点“都做了”" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice16">
        <div className="materials">
          <div className="mat">
            <span className="mat-title mono" lang="en">queries.csv</span>
            <table className="mat-table">
              <thead><tr><th>查询</th><th>点击</th><th>曝光</th><th>点击率</th><th>排名</th></tr></thead>
              <tbody>{QUERY_ROWS.map(([q, c, im, ctr, pos]) => (<tr key={q}><td>{q}</td><td>{c}</td><td>{im}</td><td>{ctr}</td><td>{pos}</td></tr>))}</tbody>
            </table>
          </div>
          <div className="mat">
            <span className="mat-title mono" lang="en">business-brief.md</span>
            <ol className="mat-lines">{BRIEF_LINES.map((line) => (<li key={line}>{line}</li>))}</ol>
          </div>
          <div className="mat">
            <span className="mat-title mono" lang="en">workshop-notes.md</span>
            <ul className="mat-lines">
              {JOBS.map((job) => (<li key={job.cause}>{job.cause} {job.count} 单 · {job.time} · {job.price}</li>))}
              {JOB_NOTES.map((line) => (<li key={line}>{line}</li>))}
            </ul>
          </div>
        </div>
        <div className="brief-form">
          <div className="editor-head">
            <span className="task-label">内容简报</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
          <fieldset className={`fs${flag("words")}`} disabled={done}>
            <legend>词</legend>
            <div className="row3">
              <input value={brief.keyword} onChange={(e) => set({ keyword: e.target.value })} placeholder="主关键词" aria-label="主关键词" />
              <input value={brief.impressions} onChange={(e) => set({ impressions: e.target.value })} placeholder="曝光" inputMode="numeric" aria-label="主关键词曝光" />
              <input value={brief.position} onChange={(e) => set({ position: e.target.value })} placeholder="平均排名" inputMode="decimal" aria-label="主关键词平均排名" />
            </div>
            <div className="row2">
              <input value={brief.related} onChange={(e) => set({ related: e.target.value })} placeholder="相关词" aria-label="相关词" />
              <input value={brief.relatedImpressions} onChange={(e) => set({ relatedImpressions: e.target.value })} placeholder="曝光" inputMode="numeric" aria-label="相关词曝光" />
            </div>
          </fieldset>
          <fieldset className={`fs${flag("reader")}`} disabled={done}>
            <legend>读者 · 客人原话</legend>
            <input value={brief.quote} onChange={(e) => set({ quote: e.target.value })} placeholder="从 business-brief.md 原样贴一句" aria-label="客人原话" />
          </fieldset>
          <fieldset className={`fs${flag("questions")}`} disabled={done}>
            <legend>要回答的 5 个问题（就是 5 个 H2）</legend>
            <div className="list">
              {brief.questions.map((q, i) => (
                <input key={i} className={result?.badQuestions.includes(i) && !done ? "bad" : ""} value={q} onChange={(e) => setList("questions", i, e.target.value)} placeholder={`问题 ${i + 1}`} aria-label={`问题 ${i + 1}`} />
              ))}
            </div>
          </fieldset>
        </div>
        <div className="brief-side">
          <fieldset className={`fs${flag("extra")}`} disabled={done}>
            <legend>这篇多给什么（前 3 名没有的）</legend>
            <div className="list">
              {brief.extras.map((x, i) => (
                <input key={i} className={result?.weakExtras.includes(i) && !done ? "bad" : ""} value={x} onChange={(e) => setList("extras", i, e.target.value)} placeholder={`第 ${i + 1} 条，带数字或做法`} aria-label={`多给什么第 ${i + 1} 条`} />
              ))}
            </div>
          </fieldset>
          <fieldset className={`fs${flag("sources")}`} disabled={done}>
            <legend>一手来源</legend>
            <div className="list">
              <input value={brief.record} onChange={(e) => set({ record: e.target.value })} placeholder="自己的记录：文件名和日期范围" aria-label="自己的记录" />
              <input lang="en" value={brief.link1} onChange={(e) => set({ link1: e.target.value })} placeholder="https:// 官方文档链接 1" aria-label="官方文档链接 1" />
              <input lang="en" value={brief.link2} onChange={(e) => set({ link2: e.target.value })} placeholder="https:// 官方文档链接 2" aria-label="官方文档链接 2" />
            </div>
          </fieldset>
          <ul className="checklist compact" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  {item.id === "opened" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirm(true)}>都做了</button>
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
  { tone: "sunshine", big: "从头讲科普", body: "大纲是“什么是碟刹、碟刹的历史、碟刹的优点”", fix: "按读者的问题排：为什么响、能做什么、多少钱" },
  { tone: "sky", big: "二手来源", body: "“一手来源”写的是另一篇博客或营销号文章", fix: "自己的记录，或厂商、官方的文档" },
  { tone: "mint", big: "没打开的链接", body: "直接用了 AI 给的官方链接，一个都没打开过", fix: "自己打开，找到那句话再写进简报" }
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
