import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 6 (series seo-with-ai, day seo-customer-questions).
 * Source: jr-ai-learning seo-with-ai-days-2.ts Day 6 (zh): the finished 50-question list (8 groups,
 * 15 original customer questions, 35 added by AI), the 4 questions removed from AI's first draft and why,
 * and the step prompts. Course files: business-brief.md, practice-site-guide.md.
 * Visual: talk-deck-3d (dark cover, flip cards, lifted workflow nodes); practice flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The finished list's groups and counts, as in the lesson. */
const GROUPS = [
  { name: "保养和价格", n: 10, sample: "保养一次多少钱？要多久？", src: "原话 1" },
  { name: "刹车", n: 8, sample: "我的车刹车一直吱吱响，是不是要换刹车片？", src: "原话 2" },
  { name: "补胎和轮胎", n: 7, sample: "补个胎多少钱，要不要预约？", src: "原话 4" },
  { name: "链条和变速", n: 6, sample: "链条多久清洗一次？", src: "AI 补的" },
  { name: "电动自行车", n: 5, sample: "电动车你们修吗？电池能换吗？", src: "原话 6（电池不拆修）" },
  { name: "存放和天气", n: 4, sample: "冬天不骑了，车放阳台行不行？", src: "原话 9" },
  { name: "预约、营业时间和取车", n: 6, sample: "你们周一开门吗？", src: "原话 11" },
  { name: "其他", n: 4, sample: "你们卖二手车吗？", src: "原话 14（店里不做）" }
] as const;

/** The day's result: a few rows of the finished list. */
function QuestionCard() {
  const rows = [
    { no: 1, q: "保养一次多少钱？要多久？", src: "原话 1" },
    { no: 3, q: "自行车多久保养一次？", src: "AI 补的" },
    { no: 11, q: "我的车刹车一直吱吱响，是不是要换刹车片？", src: "原话 2" },
    { no: 48, q: "你们卖二手车吗？", src: "原话 14 · 店里不做" }
  ];
  return (
    <div className="record top-card qcard">
      <span className="record-title">客户问题清单</span>
      <span className="record-sub">2026-11-07 · 街角单车工坊 · 50 条 · 8 组</span>
      <ul className="q-rows">
        {rows.map((r) => (
          <li key={r.no}><span className="q-no">{r.no}</span><span>{r.q}</span><small className={r.src.startsWith("AI") ? "ai" : "said"}>{r.src}</small></li>
        ))}
      </ul>
      <span className="record-more">亲耳听过 15 条 · AI 补的 35 条</span>
    </div>
  );
}

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第二章" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">客人会问的</span><br />50 个真实问题</h1>
          <p className="lead cover-in">关键词从客人嘴里来。今天让 AI 按业务场景列满 50 条，写得像真人在问；明天再拿真实查询词去筛。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手筛 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>只用课程资料：business-brief.md 里有 15 条客人原话</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["保养", "刹车", "补胎", "变速", "预约"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <QuestionCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · why (shop door → search box flip) ───────────── */

function WhySlide() {
  const step = useStep("why");
  return (
    <Frame slideId="why" eyebrow="讲解" title="关键词，从客人嘴里来">
      <div className="vs-cards ask">
        <article className={`vs-card wash-sunshine flip3d${at(step, 0)}`}>
          <span className="vs-query">在店门口问</span>
          <span className="vs-say">“刹车一直吱吱响，要不要换刹车片？”</span>
        </article>
        <span className={`ask-arrow ${show(step, 1)}`} aria-hidden>→</span>
        <article className={`vs-card wash-sky flip3d${at(step, 1)}`}>
          <span className="vs-query">回家在 Google 上搜</span>
          <span className="vs-say search">碟刹异响</span>
        </article>
      </div>
      <div className={`brief-box ${show(step, 2)}`}>
        <span className="task-label">先写 3–5 句业务说明，再发给 AI</span>
        <div className="brief-cols">
          <p><b>客人是谁</b>一半通勤族，三成周末骑公路车，其余修孩子的车、送外卖的电动自行车</p>
          <p><b>做什么</b>常规保养、补胎换胎、刹车调整、变速调整、轮组调圈、电动自行车保养（只做机械部分）</p>
          <p><b>不做什么</b>电机和电池不拆修；不卖车</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · list (the finished list by group) ───────────── */

function ListSlide() {
  const step = useStep("list");
  return (
    <Frame slideId="list" eyebrow="讲解 · 做好的样子" title="50 条，8 组，每条标来源">
      <div className="table-split">
        <table className="data-table roomy groups">
          <thead><tr><th>组</th><th>条数</th><th>其中一条</th><th>来源</th></tr></thead>
          <tbody>
            {GROUPS.map((g) => (
              <tr key={g.name} className={step >= 2 && g.name === "其他" ? "focus" : ""}>
                <td>{g.name}</td><td>{g.n}</td><td className="wrap-cell">{g.sample}</td>
                <td className={step >= 1 ? (g.src.startsWith("AI") ? "src-ai" : "src-said") : ""}>{g.src}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="stack">
          <div className={`side-card ${show(step, 1)}`}>
            <span className="task-label">来源</span>
            <p className="big-split"><b className="said">15</b> 条亲耳听过<br /><b className="ai">35</b> 条 AI 补的</p>
          </div>
          <div className={`side-card ${show(step, 2)}`}>
            <span className="task-label">店里不做的，留着备注</span>
            <p>卖二手车（48）<br />换电动车电池（32 的后半句）</p>
          </div>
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
          practiceId="check-voice"
          question={inLang("哪一条最像客人在电话里会问的？", "Which one sounds most like a customer on the phone?")}
          options={[
            { label: inLang("自行车维护的重要性有哪些？", "Why is bike maintenance important?"), outcome: "wrong:importance" },
            { label: inLang("刹车异响原因", "Causes of squeaky brakes"), outcome: "wrong:keyword" },
            { label: inLang("我的车刹车一直吱吱响，是不是要换刹车片？", "My brakes keep squeaking, do I need new pads?"), outcome: "correct" },
            { label: inLang("自行车传动系统维护指南", "A guide to bike drivetrain maintenance"), outcome: "other" }
          ]}
          rightNote="一句完整的问话，有车、有毛病、有担心"
          retryNote="念出来听听，像不像打电话？"
        />
        <div className="stack">
          <span className="task-label">判断方法</span>
          <div className="report-line">
            <span>把它念出来</span>
            <span className="report-meta">像客人打电话问的，留下；像文章标题的，改成一句问话</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow + the step-2 prompt) ───────────── */

const STEPS = [
  { no: 1, head: "写说明", body: "客人是谁、做什么、不做什么", out: "3–5 句" },
  { no: 2, head: "让 AI 列", body: "按场景分 6–8 组，客人口吻", out: "50 条初稿" },
  { no: 3, head: "放原话", body: "逐条对，标原话 + 编号", out: "15 + 35" },
  { no: 4, head: "删和补", body: "删重复、标题腔、答不了的", out: "仍是 50 条" },
  { no: 5, head: "核对", body: "编号 1–50，页尾写统计", out: "存好清单" }
] as const;

const PROMPT = narration.sections.find((s) => s.id === "practice")!.practice!.spec!.prompt;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="列 50 条，一共五步" tone="night">
      <ol className="flow3d five short">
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
      <div className={`demo-prompt ${show(step, 1)}`}>
        <CopyBox label="第 2 步：发给 AI（先粘贴你的业务说明）" text={PROMPT} />
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (program-checked: keep or delete) ───────────── */

type Kind = "title" | "duplicate" | "cannot" | "distinct" | "original" | "not-offered" | "plain";
const CANDIDATES: { id: string; q: string; keep: boolean; kind: Kind }[] = [
  { id: "importance", q: "自行车保养的重要性有哪些？", keep: false, kind: "title" },
  { id: "again", q: "保养完多久要再来一次？", keep: false, kind: "duplicate" },
  { id: "chain-clean", q: "链条多久清洗一次？", keep: true, kind: "distinct" },
  { id: "best-shop", q: "最好的单车维修店是哪家？", keep: false, kind: "cannot" },
  { id: "tyre", q: "补个胎多少钱，要不要预约？", keep: true, kind: "original" },
  { id: "guide", q: "自行车传动系统维护指南", keep: false, kind: "title" },
  { id: "used", q: "你们卖二手车吗？", keep: true, kind: "not-offered" },
  { id: "balcony", q: "冬天不骑了，车放阳台行不行？", keep: true, kind: "plain" }
];
const IN_LIST = ["3 · 自行车多久保养一次？", "26 · 链条多久上一次油？"];
const ORIGINALS = ["原话 4 · 补个胎多少钱，要不要预约？", "原话 9 · 冬天不骑了，车放阳台行不行？", "原话 14 · 你们卖二手车吗？"];

type CheckId = "title" | "duplicate" | "cannot" | "keep";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "title", text: "标题腔和没人问的删掉了" },
  { id: "duplicate", text: "重复的留一条，不同的事都留" },
  { id: "cannot", text: "店里答不了的删掉了" },
  { id: "keep", text: "原话和店里不做的都留下" }
];
type Result = { passed: CheckId[]; outcome: string };

function judge(pick: Record<string, boolean | undefined>): Result | null {
  if (CANDIDATES.some((c) => pick[c.id] === undefined)) return null;
  const ok = (kinds: Kind[]) => CANDIDATES.filter((c) => kinds.includes(c.kind)).every((c) => pick[c.id] === c.keep);
  const passed: CheckId[] = [];
  if (ok(["title"])) passed.push("title");
  if (ok(["duplicate", "distinct"])) passed.push("duplicate");
  if (ok(["cannot"])) passed.push("cannot");
  if (ok(["original", "not-offered", "plain"])) passed.push("keep");
  const order: [Kind, string][] = [["title", "wrong:title"], ["duplicate", "wrong:duplicate"], ["distinct", "wrong:distinct"], ["cannot", "wrong:cannot-answer"], ["original", "wrong:original"], ["not-offered", "wrong:not-offered"], ["plain", "other"]];
  const first = order.find(([k]) => !ok([k]));
  return { passed, outcome: first ? first[1] : "correct" };
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("question-sort");
  const [pick, setPick] = useState<Record<string, boolean | undefined>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [empty, setEmpty] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setPick(Object.fromEntries(CANDIDATES.map((c) => [c.id, c.keep])));
    setResult({ passed: CHECKS.map((c) => c.id), outcome: "correct" });
  }, [revealed, outcome]);

  const choose = (id: string, keep: boolean) => { if (!done) setPick((p) => ({ ...p, [id]: keep })); };
  const check = () => {
    const next = judge(pick);
    setEmpty(!next);
    setResult(next);
    submit(next ? (next.outcome as Parameters<typeof submit>[0]) : "error");
  };
  const stateOf = (id: CheckId) => (done ? "ticked" : !result ? "" : result.passed.includes(id) ? "ticked" : "missed");
  const kept = CANDIDATES.filter((c) => pick[c.id] === true).length;

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：删 4 条，留 4 条" };
  else if (revealed) note = { tone: "right", text: "答案已标好：删 4 条，二手车那条备注店里不做" };
  else if (empty) note = { tone: "wrong", text: "8 条都选好留下或删掉，再点检查" };
  else if (result) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="AI 第一版的 8 条：留下，还是删掉？">
      <div className="practice-grid wide-left" data-outcome={outcome ?? ""}>
        <ul className="sort-list" aria-label="候选问题">
          {CANDIDATES.map((c) => (
            <li key={c.id} className={pick[c.id] === false ? "dropped" : ""}>
              <span className="sort-q">{c.q}</span>
              <span className="toggle" role="group" aria-label={`留下还是删掉：${c.q}`}>
                <button type="button" className={`keep${pick[c.id] === true ? " on" : ""}`} disabled={done} onClick={() => choose(c.id, true)}>留下</button>
                <button type="button" className={`act${pick[c.id] === false ? " on" : ""}`} disabled={done} onClick={() => choose(c.id, false)}>删掉</button>
              </span>
            </li>
          ))}
        </ul>
        <div className="stack">
          <div className="original compact">
            <b>清单里已经有</b>
            <ul>{IN_LIST.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="original compact">
            <b>小周记下的客人原话（节选）</b>
            <ul>{ORIGINALS.map((x) => <li key={x}>{x}</li>)}</ul>
            <span className="fine">店里不做：卖车；电机和电池不拆修</span>
          </div>
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  <span />
                </li>
              );
            })}
          </ul>
          <div className="check-row">
            {note ? <p className={`verdict ${note.tone}`}>{note.text}</p> : <span className="picked-count">已留下 {kept} 条</span>}
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

const PITS = [
  { tone: "sunshine", big: "全是标题腔", body: "“自行车维护的重要性”“如何选择维修服务”", fix: "念出来像客人打电话问的，才算数" },
  { tone: "sky", big: "抄了搜索量", body: "AI 给的“每月搜索量”进了清单", fix: "今天不写搜索量，明天看真实查询词" },
  { tone: "mint", big: "来源混在一起", body: "看不出哪些是真问过的", fix: "每条都有来源列：原话 + 编号，或 AI 补的" }
] as const;

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="三个坑，提前绕开" tone="night">
      <div className="pitfalls">
        {PITS.map((p, i) => (
          <article key={p.big} className={`pit tone-${p.tone}${shown(i) ? " on" : ""}${active === i ? " active" : ""}`}>
            <span className="pit-big">{p.big}</span>
            <p>{p.body}</p>
            <span className="pit-chip">{p.fix}</span>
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
          <div className="shot-wrap"><div className="shot"><QuestionCard /></div></div>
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
  <WhySlide key="why" />,
  <ListSlide key="list" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
