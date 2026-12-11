import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, prefersStill, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 18 (series seo-with-ai, day seo-cut-filler).
 * Source: jr-ai-learning docs/30-days-series/plans/seo-with-ai.json day 18 and content/thirty-days/
 * seo-with-ai-days-4.ts: the 8-point checklist, the 6-row change log and the final text (finalZh).
 * The practice draft is that file's Day 17 draft (draftZh), sentence for sentence.
 * Visual: Day 1's talk-deck-3d look; the question and the practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The day's result: the change log. */
function LogCard() {
  return (
    <div className="doc-card">
      <span className="doc-file">删改记录 · squeaky-disc-brakes.html</span>
      <div className="log-row"><s>碟刹异响是很多骑友都会遇到的烦恼。</s><b>碟刹一刹就吱吱响，最常见的原因是碟片沾了油。</b></div>
      <div className="log-row"><s>希望这篇文章对你有所帮助！</s><b>还响的话，带车来店里，或者在网上预约。</b></div>
      <ul className="doc-meta"><li>至少 5 处</li><li>改前 / 改后</li><li>按清单第几条</li></ul>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">删掉套话</span><br />留下真东西</h1>
          <p className="lead cover-in">昨天的初稿事实已经对了。今天拿一份 8 条的去套话清单逐段过，删掉空话，每一处都记下改前和改后。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="cover-stage">
          <Orbit items={["首句入题", "删万能句", "去留测试", "写清边界", "核数字"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <LogCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · template (the slot words flip) ───────────── */

const SWAPS = [
  ["碟刹异响", "骑友"],
  ["补胎", "骑友"],
  ["变速跳档", "骑友"]
] as const;

function TemplateSlide() {
  const step = useStep("template");
  const review = !Number.isFinite(step);
  const [turn, setTurn] = useState(0);
  const cycling = (review || step >= 1) && !prefersStill();
  useEffect(() => {
    if (!cycling) { setTurn(0); return; }
    const id = window.setInterval(() => setTurn((n) => (n + 1) % SWAPS.length), 1800);
    return () => window.clearInterval(id);
  }, [cycling]);
  const [topic, who] = SWAPS[turn];
  return (
    <Frame slideId="template" eyebrow="讲解" title="套话：换个词就能套在任何文章上">
      <div className="template">
        <figure className="quote-card">
          <span className="task-label">初稿第一句</span>
          <p className="quote">
            <span key={topic} className="slot flipin">{topic}</span>是很多<span className="slot">{who}</span>都会遇到的烦恼。
          </p>
          <ul className={`slot-list ${show(step, 1)}`}>
            {SWAPS.map(([t]) => <li key={t} className={t === topic ? "now" : ""}>{t}</li>)}
          </ul>
        </figure>
        <div className={`lost-card ${show(step, 2)}`}>
          <span className="lost-q">读者读完得到了什么？</span>
          <strong>什么也没得到</strong>
          <p>扫一眼就走。今天要删的，就是这种句子。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · rules (8 cards, 4 lifted) ───────────── */

const RULES = [
  { no: 1, head: "首句入题", body: "第一句直接回答核心问题或给出结论", key: true },
  { no: 2, head: "删万能句", body: "换个行业词就能套用的句子，整句删", key: true },
  { no: 3, head: "无依据修饰词清零", body: "全面、专业、彻底、完美：没有数据支撑就删或换成具体做法", key: true },
  { no: 4, head: "至少 3 处一手证据", body: "自己的数字、照片、记录、做法的参数", key: false },
  { no: 5, head: "说清代价和边界", body: "写清什么情况下不管用，不写“完美解决”", key: false },
  { no: 6, head: "段落能单独读懂", body: "小标题下先给结论，不靠“如上所述”", key: false },
  { no: 7, head: "不要假互动", body: "删“准备好了吗”“一起出发吧”", key: true },
  { no: 8, head: "每段去留测试", body: "删掉这一段，读者会损失什么具体信息？", key: false }
] as const;

function RulesSlide() {
  const step = useStep("rules");
  return (
    <Frame slideId="rules" eyebrow="讲解 · 今天的工具" title="8 条去套话清单" tone="night">
      <div className="rule-wall">
        {RULES.map((r, i) => {
          const lit = (step >= 1 && step < 2 && r.key) || (step === 2 && r.no === 8) || (!Number.isFinite(step) && (r.key || r.no === 8));
          return (
            <article key={r.no} className={`rule flip3d on${lit ? " lit" : ""}`} style={{ transitionDelay: step === 0 ? `${i * 60}ms` : undefined }}>
              <span className="rule-no">{r.no}</span>
              <strong>{r.head}</strong>
              <p>{r.body}</p>
            </article>
          );
        })}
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
          practiceId="check-synonym"
          question={inLang("初稿第二句怎么改？", "How do you fix the draft's second sentence?")}
          options={[
            { label: inLang("把“非常关键”换成“十分重要”", "Swap \"essential\" for \"really important\""), outcome: "wrong:synonym" },
            { label: inLang("整句删，第一句直接说结论", "Delete it; open with the conclusion"), outcome: "correct" },
            { label: inLang("后面加一句“准备好了吗”", "Add \"Ready to get started?\""), outcome: "wrong:fake" },
            { label: inLang("留着，开头总要铺垫一下", "Keep it; an opening needs a lead-in"), outcome: "other" }
          ]}
          rightNote="第一句直接给结论"
          retryNote="问一句：删掉它，读者损失什么？"
        />
        <div className="doc-card flat">
          <span className="doc-file">第 17 天初稿 · 第一段</span>
          <p className="doc-line">碟刹异响是很多骑友都会遇到的烦恼。<mark>在骑行越来越流行的今天，了解刹车知识非常关键。</mark>无论你是新手还是老手，这篇文章都能帮到你。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow) ───────────── */

const STEPS = [
  { no: 1, head: "看首尾", body: "第一句回答标题？最后一句给下一步？", out: "开头和结尾两条" },
  { no: 2, head: "逐段过", body: "万能句、无依据修饰词、假互动；吱吱响、发黑是事实，留着", out: "删改表 ≥ 5 行" },
  { no: 3, head: "去留测试", body: "删掉这一段读者损失什么？说不出就删", out: "空段落删掉" },
  { no: 4, head: "写边界", body: "写清什么情况下不管用；去掉【我补的】标记", out: "至少一处限制" },
  { no: 5, head: "打勾核数字", body: "按 8 条打勾；回材料核，数字一个不少", out: "定稿 + 删改记录" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="删套话五步：先首尾，再逐段" tone="night">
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
      <p className={`night-note ${show(step, 3)}`}>边界写你确定的情况：被油浸透的刹车片擦了大多还会响，我们会直接建议换</p>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat, on the page: strike the filler) ───────────── */

type Kind = "opening" | "empty" | "claims" | "ending" | "fact";
type Sentence = { id: string; text: string; kind: Kind; after?: string };
type Block = { h2?: string; sentences: Sentence[]; table?: boolean };

/** The Day 17 draft (draftZh), with each sentence's role from the Day 18 change log. */
const DRAFT: Block[] = [
  { sentences: [
    { id: "s1", text: "碟刹异响是很多骑友都会遇到的烦恼。", kind: "opening", after: "碟刹一刹就吱吱响，最常见的原因是碟片沾了油。" },
    { id: "s2", text: "在骑行越来越流行的今天，了解刹车知识非常关键。", kind: "opening" },
    { id: "s3", text: "无论你是新手还是老手，这篇文章都能帮到你。", kind: "opening" }
  ] },
  { h2: "碟刹为什么会响？", sentences: [
    { id: "s4", text: "刹车异响可能由多种原因造成，需要具体情况具体分析。", kind: "empty" },
    { id: "s5", text: "2026 年 9–10 月，我们店因为“刹车响”接了 37 单：油污 21、刹车片磨薄 9、油浸透 4、卡钳没对正 3。", kind: "fact" }
  ] },
  { h2: "自己在家能先做什么？", sentences: [
    { id: "s6", text: "给链条上油时挡住碟片。21 单油污里，有 17 单是客人在家用喷雾式链条油。", kind: "fact" },
    { id: "s7", text: "看刹车片厚度：剩不到 1.5 毫米就要换。", kind: "fact" }
  ] },
  { h2: "什么时候要换刹车片？", sentences: [
    { id: "s8", text: "被油浸透的刹车片，擦和烤我们都试过，大多数还会响，直接换更省事。", kind: "fact" }
  ] },
  { h2: "到店处理要多少钱、多久？", sentences: [
    { id: "s9", text: "专业的师傅会用专业的工具为你彻底解决问题。", kind: "claims" },
    { id: "s10", text: "刹车调整每个 $25，看原因 10–25 分钟；刹车片另算 $35–$55，换之前先打电话告诉你价格。", kind: "fact" },
    { id: "s11", text: "只要按照以上方法，就能完美解决异响问题。", kind: "claims", after: "被油浸透的刹车片擦了大多还会响，我们会直接建议换。" }
  ] },
  { sentences: [
    { id: "s12", text: "希望这篇文章对你有所帮助！如果还有问题，欢迎随时联系我们。", kind: "ending", after: "还响的话，带车来店里，或者在网上预约（booking.html）。" }
  ] }
];

const ALL = DRAFT.flatMap((block) => block.sentences);
const FILLER = ALL.filter((s) => s.kind !== "fact");

/** First failing rule, in the order the teacher walks the article. */
function judge(cut: Set<string>): Kind | "none" | null {
  if (cut.size === 0) return "none";
  if (ALL.some((s) => s.kind === "fact" && cut.has(s.id))) return "fact";
  for (const kind of ["opening", "empty", "claims", "ending"] as const) {
    if (FILLER.some((s) => s.kind === kind && !cut.has(s.id))) return kind;
  }
  return null;
}

const CHECKS: { id: Kind; text: string }[] = [
  { id: "opening", text: "开头的套话删掉，第一句直接给结论" },
  { id: "empty", text: "删掉读者什么也没少的那句" },
  { id: "claims", text: "“专业……彻底”“完美解决”这类无依据说法删掉" },
  { id: "ending", text: "结尾不再是“希望对你有所帮助”" },
  { id: "fact", text: "带数字和做法的句子一句没删" }
];

const CHECKLIST_TEXT = RULES.map((r) => `${r.no}. ${r.head}：${r.body}`).join("\n");

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("cut-filler");
  const [cut, setCut] = useState<Set<string>>(new Set());
  const [verdict, setVerdict] = useState<Kind | "none" | null | undefined>(undefined);
  const passed = outcome === "correct";
  const done = passed || revealed;

  useEffect(() => {
    if (revealed && !passed) setCut(new Set(FILLER.map((s) => s.id)));
  }, [revealed, passed]);

  const toggle = (id: string) => {
    if (done) return;
    setCut((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
    setVerdict(undefined);
  };
  const check = () => {
    const result = judge(cut);
    setVerdict(result);
    if (result === "none") submit("error");
    else if (result) submit(`wrong:${result}`);
    else submit("correct");
  };

  const stateOf = (id: Kind) => {
    if (done) return "ticked";
    if (verdict === undefined || verdict === "none") return "";
    const fails = id === "fact" ? ALL.some((s) => s.kind === "fact" && cut.has(s.id)) : FILLER.some((s) => s.kind === id && !cut.has(s.id));
    return fails ? "missed" : "ticked";
  };

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (passed) note = { tone: "right", text: "删改记录 6 处（开头两句合成一处），数字一个没动" };
  else if (revealed) note = { tone: "right", text: "划掉的是套话，绿色是改后的句子" };
  else if (verdict === "none") note = { tone: "wrong", text: "先点掉你觉得是套话的句子" };
  else if (verdict) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="点掉套话，再点检查">
      <div className="practice cut">
        <div className="stack">
          <p className="cut-tip">点一下句子 = 删掉；再点一下 = 恢复</p>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                </li>
              );
            })}
          </ul>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          <CopyBox label="改你自己的初稿时：8 条清单" text={CHECKLIST_TEXT} lines />
        </div>
        <article className="draft-doc" aria-label="第 17 天初稿">
          <div className="draft-head">
            <span className="task-label">第 17 天初稿 · 碟刹异响怎么处理？</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
          <div className="draft-body">
            {DRAFT.map((block, b) => (
              <div key={b} className="draft-block">
                {block.h2 && <h3>{block.h2}</h3>}
                <p>
                  {block.sentences.map((s) => {
                    const isCut = cut.has(s.id);
                    return (
                      <span key={s.id}>
                        <button type="button" className={`sent${isCut ? " cut" : ""}`} onClick={() => toggle(s.id)} disabled={done} aria-pressed={isCut}>{s.text}</button>
                        {isCut && done && s.after && <b className="after">{s.after}</b>}
                      </span>
                    );
                  })}
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls ───────────── */

const cardOfStep = (step: number) => Math.min(step, 2);

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, cardOfStep);
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="删套话时，三个坑别踩" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">换同义词</span>
          <p>只把“非常关键”换成“十分重要”，整句空话还在</p>
          <span className="pit-chip">说不出读者损失什么，就整句删</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">连数字一起删</span>
          <p>删得太顺手，数字和做法也没了</p>
          <span className="pit-chip">回 workshop-notes.md 核：和第 17 天比，一个不少</span>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">结尾一句空话</span>
          <p>删成“以上就是全部内容”</p>
          <span className="pit-chip">结尾告诉读者下一步：什么情况去店里、怎么预约</span>
        </article>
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
          <div className="shot-wrap"><div className="shot"><LogCard /></div></div>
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
  <TemplateSlide key="template" />,
  <RulesSlide key="rules" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
