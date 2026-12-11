import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { FIXED_BODY, ORIGINAL_BODY, type Heading, type HeadingCheck, type Inspection, inspectBody, outlineOf, renderable } from "./guide1";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 12 (series seo-with-ai, day seo-heading-structure).
 * Source: jr-ai-learning seo-with-ai-days-3.ts Day 12 (why, five steps, mistakes, reference) and the
 * practice pack's guide-1.html. Visual: talk-deck-3d (dark cover, 3D outline cards, lifted step nodes);
 * the question and the practice stay flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

const BEFORE = outlineOf(ORIGINAL_BODY);
const AFTER = outlineOf(FIXED_BODY);
const LEAD = "每周骑 3 次以上通勤的，每 3 个月做一次常规保养；周末偶尔骑的，每 6 个月一次；另外每年做一次全面保养。";

/** A heading outline: one row per heading, indented by level, a skipped level marked. */
function Outline({ items, marks = [], compact = false }: { items: Heading[]; marks?: number[]; compact?: boolean }) {
  return (
    <ol className={`outline${compact ? " compact" : ""}`}>
      {items.map((item, i) => (
        <li key={`${item.level}-${item.text}-${i}`} className={`lv${Math.min(item.level, 3)}${item.skipped ? " skipped" : ""}${marks.includes(i) ? " marked" : ""}`}>
          <span className="tag">H{item.level}</span>
          <span className="text">{item.text}</span>
        </li>
      ))}
    </ol>
  );
}

/** The day's result: the new outline and the answer-first opening. */
function ResultCard() {
  return (
    <div className="record">
      <span className="record-title">guide-1 改后的大纲</span>
      <Outline items={AFTER} compact />
      <p className="lead-line"><b>首段</b>{LEAD}</p>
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
          <h1 className="hero-title cover-in"><span className="shine">重排标题层级</span><br />让答案放前面</h1>
          <p className="lead cover-in">今天只改 1 个页面：一个 H1 打头，H2 分节不跳级，首段第一句就给出答案。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手改 1 页</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>只用课程资料：改练习站里的 guide-1.html，整个练习包里它最乱</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["H1", "H2", "H3", "首段", "不跳级"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <ResultCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (flip cards) ───────────── */

const LEVELS = [
  { tone: "coral", tag: "H1", head: "整页的大标题", note: "一页只有 1 个，回答“这一页讲什么”" },
  { tone: "sky", tag: "H2", head: "大标题下面的分节", note: "每一节讲一件事，最好写成读者会问的话" },
  { tone: "mint", tag: "H3", head: "H2 下面更小的一级", note: "只能挂在 H2 下面，不能从 H1 直接跳过来" }
] as const;

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="标题分三级，一级一级往下走">
      <div className="levels">
        {LEVELS.map((item, i) => (
          <article key={item.tag} className={`level-card wash-${item.tone} flip3d${at(step, i === 0 ? 0 : 1)}`} style={{ marginLeft: `${i * 64}px` }}>
            <span className="level-tag mono" lang="en">&lt;{item.tag.toLowerCase()}&gt;</span>
            <strong>{item.head}</strong>
            <p>{item.note}</p>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 2)}`}>读者扫标题就知道这页讲什么，搜索引擎也靠标题分清每一段讲什么。</p>
    </Frame>
  );
}

/* ───────────── 3 · look (the real page and its outline) ───────────── */

function LookSlide() {
  const step = useStep("look");
  const marks = step >= 1 ? [0] : [];
  return (
    <Frame slideId="look" eyebrow="讲解 · 改前" title="guide-1 现在：H3 打头，H1 排第二" tone="night">
      <div className="look">
        <figure className="browser shot">
          <div className="browser-bar"><span className="dots" aria-hidden><i /><i /><i /></span><span className="mono" lang="en">guide-1.html</span></div>
          <iframe title="guide-1.html 在浏览器里的样子" srcDoc={renderable(ORIGINAL_BODY)} sandbox="" tabIndex={-1} />
        </figure>
        <div className="stack">
          <span className="night-label">源代码里的标题，从上到下</span>
          <div className={`outline-wrap${at(step, 0)}${step >= 2 ? " show-skip" : ""}`}><Outline items={BEFORE} marks={marks} /></div>
          <p className={`skip-key ${show(step, 2)}`}><i />黄框：跳级的标题，H1 下面直接到了 H3</p>
          <p className={`look-note ${show(step, 3)}`}>“前言”下面两段：没有一个数字、一个做法</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

const CHECK_OUTLINE: Heading[] = [
  { level: 1, text: "自行车多久保养一次？", skipped: false },
  { level: 3, text: "刹车片", skipped: true },
  { level: 3, text: "链条", skipped: false },
  { level: 3, text: "轮胎气压", skipped: false }
];

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-skip"
          question={inLang("H1 下面直接跟着三个 H3，这样写有什么问题？", "Three H3s sit straight under the H1. What is wrong?")}
          options={[
            { label: inLang("没问题，H3 字小一点更好看", "Nothing, smaller H3 text looks nicer"), outcome: "wrong:size" },
            { label: inLang("跳级了：H1 下面应该先是 H2", "It skips a level: an H2 should come first"), outcome: "correct" },
            { label: inLang("应该再加一个 H1", "It needs a second H1"), outcome: "wrong:two-h1" },
            { label: inLang("H3 太多了，删掉两个", "Too many H3s, delete two"), outcome: "other" }
          ]}
          rightNote="H1 → H2 → H3，一级一级往下走"
          retryNote="看右边：H1 和 H3 中间少了哪一级？"
        />
        <div className="stack">
          <span className="task-label">一个页面的标题，从上到下</span>
          <div className="outline-card"><Outline items={CHECK_OUTLINE.map((item) => ({ ...item, skipped: false }))} /></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "抄改前", body: "源代码里搜 <h1、<h2、<h3，按顺序抄下来", out: "H1 ×1 · H2 ×1 · H3 ×4" },
  { no: 2, head: "删空话", body: "逐段问：删掉它，读者损失什么", out: "前言和两段开场" },
  { no: 3, head: "画新大纲", body: "1 个 H1，H3 都升成 H2，写成问句", out: "H1 下面 4 个 H2" },
  { no: 4, head: "改首段", body: "第一句就给结论和数字，不加新数字", out: "3 个月 · 6 个月 · 一年" },
  { no: 5, head: "上线核对", body: "发布后再看源代码", out: "<h1 只有 1 处，<h3 搜不到" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="五步改好一页" tone="night">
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
      <div className={`before-after ${show(step, 4)}`}>
        <div className="ba-row"><b>改前</b>{BEFORE.map((h, i) => <span key={i} className={`chip lv${Math.min(h.level, 3)}`}>H{h.level}</span>)}</div>
        <div className="ba-row after"><b>改后</b>{AFTER.map((h, i) => <span key={i} className={`chip lv${Math.min(h.level, 3)}`}>H{h.level}</span>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): edit guide-1 here, the page checks it ───────────── */

const CHECKS: { id: HeadingCheck | "publish"; text: string }[] = [
  { id: "h1", text: "只有 1 个 H1，而且是第一个标题" },
  { id: "skip", text: "H1 下面是 H2，不跳级" },
  { id: "filler", text: "开场空话删掉了" },
  { id: "lead", text: "首段第一句有结论和数字" },
  { id: "img", text: "5 张图都还在" },
  { id: "publish", text: "改到你的网站或练习站上，发布了" }
];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("heading-outline");
  const [code, setCode] = useState(ORIGINAL_BODY);
  const [result, setResult] = useState<Inspection | null>(null);
  const [published, setPublished] = useState<boolean | null>(null);
  const done = outcome === "correct" || revealed;
  const allPassed = result?.kind === "html" && result.failed === null;
  const live = outlineOf(code);

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCode(FIXED_BODY);
    setResult(inspectBody(FIXED_BODY));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectBody(code);
    setResult(next);
    if (next.kind === "empty") submit("error");
    else if (next.failed) submit(`wrong:${next.failed}`);
    else if (published) submit("correct");
  };
  const confirm = (yes: boolean) => {
    if (done) return;
    setPublished(yes);
    if (!yes) submit("wrong:publish");
    else if (allPassed) submit("correct");
  };

  const stateOf = (id: HeadingCheck | "publish") => {
    if (done) return "ticked";
    if (id === "publish") return published === true ? "ticked" : published === false ? "missed" : "";
    if (result?.kind !== "html") return "";
    return result.passed.includes(id) ? "ticked" : "missed";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "六条都过了：答案就在 H1 下面第一句" };
  else if (revealed) note = { tone: "right", text: "左边换成了改好的代码，对照右边的大纲看" };
  else if (result?.kind === "empty") note = { tone: "wrong", text: "框里是空的，点“恢复原文”重新改" };
  else if (result?.kind === "html" && result.failed) note = { tone: "wrong", text: "标黄的那条按老师说的改，改好再点检查" };
  else if (published === false) note = { tone: "wrong", text: "发布以后，打开源代码搜一遍 <h1，再点“发布了”" };
  else if (allPassed && !published) note = { tone: "right", text: "代码都对了。改到你的网站上发布后，点“发布了”" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice-edit">
        <div className="editor-card">
          <div className="editor-head">
            <span className="task-label">guide-1.html 的正文：直接在框里改</span>
            <span className="editor-actions-row">
              <button type="button" className="ghost-btn" onClick={() => { setCode(ORIGINAL_BODY); setResult(null); }} disabled={done}>恢复原文</button>
              <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            </span>
          </div>
          <textarea className="code-input" value={code} onChange={(event) => setCode(event.target.value)} spellCheck={false} aria-label="guide-1.html 的正文代码" disabled={done} />
        </div>
        <div className="stack">
          <div className="outline-card live">
            <span className="task-label">你的大纲（边改边更新）</span>
            <Outline items={live} compact />
          </div>
          <ul className="checklist compact" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  {item.id === "publish" && !done && (
                    <span className="self-check">
                      <button type="button" className="tick-btn" onClick={() => confirm(true)}>发布了</button>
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
  { tone: "sunshine", big: "标签 ≠ 字号", body: "想大就套 H1、想小就套 H3，层级跳来跳去", fix: "标签管结构，大小用样式调" },
  { tone: "sky", big: "空话还在", body: "开场两段一个字没删，只在上面新加一个 H1", fix: "逐段问“删掉损失什么”，没有就删" },
  { tone: "mint", big: "2 个 H1", body: "一页两个 H1，或者首段还在铺垫，答案藏到第三段", fix: "只留 1 个 H1，第一句给数字" }
] as const;

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="三个坑，改之前先认一认" tone="night">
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
