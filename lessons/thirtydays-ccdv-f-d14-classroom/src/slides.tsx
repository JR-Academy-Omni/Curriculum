import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverFan, Runner, Say, Stage, Steps, Switch, Verdicts } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 14 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["两秒内", "够准", "最便宜", "停用日期"].map((text) => ({ text }))}><CoverFan items={["最强", "均衡", "最快"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">“用最强的”，<br />零分</h1>
        <p className="lead cover-in">怎么选档位，<br />怎么安全升级</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一页<b>升级计划</b></p>
      </div>
    </Frame>
  );
}

const TIERS = [{ n: "最强档", t: 3.4, q: 97, cost: 3, c: "coral" }, { n: "均衡档", t: 1.6, q: 94, cost: 2, c: "sky" }, { n: "最快档", t: 0.7, q: 86, cost: 1, c: "mint" }];
const TierFacts = () => <div className="tiers small">{TIERS.map((t) => <div key={t.n} className={`g-${t.c}`}><b>{t.n}</b><p>{t.t} 秒</p><p>{t.q} 分</p><p>{"$".repeat(t.cost)}</p></div>)}</div>;

function GatesSlide() {
  const step = useStep("gates");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const g = own ?? (isClassroom && Number.isFinite(step) ? [step >= 1, step >= 2, step >= 3] : [false, false, false]);
  const left = TIERS.filter((t) => (!g[0] || t.t <= 2) && (!g[1] || t.q >= 90));
  const cheap = g[2] ? Math.min(...left.map((t) => t.cost)) : 0;
  const alive = (t: (typeof TIERS)[number]) => left.includes(t) && (!g[2] || t.cost === cheap);
  const n = TIERS.filter(alive).length;
  return (
    <Frame slideId="gates" eyebrow="一道一道打开" title="谁能走过三道门？" compact>
      <div className="gate-row"><Switch on={g[0]} onChange={(v) => setOwn([v, g[1], g[2]])}>两秒内回答</Switch><Switch on={g[1]} onChange={(v) => setOwn([g[0], v, g[2]])}>用例 90 分以上</Switch><Switch on={g[2]} onChange={(v) => setOwn([g[0], g[1], v])}>挑最便宜的</Switch></div>
      <div className="tiers">{TIERS.map((t) => <div key={t.n} className={`g-${t.c} ${alive(t) ? "" : "out"}`}><b>{t.n}</b><p><span className={g[0] && t.t > 2 ? "strike" : ""}>{t.t} 秒</span></p><p><span className={g[1] && t.q < 90 ? "strike" : ""}>{t.q} 分</span></p><p>{"$".repeat(t.cost)}</p></div>)}</div>
      <Say>{g[0] && g[1] && n === 1 ? "剩下它：够快，够准，也最省" : n === 3 ? "三档都还在。打开第一道门" : `还剩 ${n} 个`}</Say>
    </Frame>
  );
}

const STAGES = [{ n: "判断意图", need: 0 }, { n: "找相关资料", need: 1 }, { n: "写最后的回答", need: 2 }];
const SIZE = ["小", "中", "大"];

function RouteSlide() {
  const step = useStep("route");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[] | null>(null);
  const s = own ?? (isClassroom && Number.isFinite(step) ? (step >= 2 ? [0, 1, 2] : step === 1 ? [0, 2, 2] : [2, 2, 2]) : [2, 2, 2]);
  const cost = s.reduce((a, x) => a + [8, 18, 33.3][x], 0);
  const bad = s.map((x, i) => x < STAGES[i].need);
  return (
    <Frame slideId="route" eyebrow="点每一步，换大小" title="每一步，用多大的模型？" tone="night" compact>
      <div className="pipe">{STAGES.map((g, i) => <button key={g.n} type="button" className={`pstop s${s[i]} ${bad[i] ? "bad" : ""}`} onClick={() => setOwn(s.map((x, k) => (k === i ? (x + 2) % 3 : x)))}><i>{SIZE[s[i]]}</i><b>{g.n}</b></button>)}</div>
      <div className="cost-bar"><span>费用</span><div><i className="g-sunshine" style={{ width: `${cost}%` }} /></div></div>
      <Say>{bad[2] ? "回答变糊弄了，这一步别省" : bad[1] ? "资料找不全，后面也白搭" : s[0] === 0 && s[1] === 1 ? "省了一大截，回答没变差" : cost > 95 ? "每一步都用最大的，顶到头了" : "还能再省一点"}</Say>
    </Frame>
  );
}

function ReleaseSlide() {
  return (
    <Frame slideId="release" eyebrow="一个摘要服务" title="新版本来了，怎么走？" compact>
      <Runner slideId="release" nodes={["今天", "上线", "停用那天"]} follow={[[0, 0], [0, 2], [1, 2], [2, 4]]} tracks={[
        { name: "当天就换", frames: [
          { on: 0, say: "看到公告，直接改掉模型 ID" },
          { on: 1, say: "没测。摘要从三行变成七行", tone: "warn" },
          { on: 1, say: "面板被撑破，客户来投诉了", tone: "bad" }
        ] },
        { name: "永远不换", frames: [
          { on: 0, say: "“能用就别动”" },
          { on: 1, say: "一直很平静" },
          { on: 2, say: "旧版本停用，请求全部失败，连夜硬切", tone: "bad" }
        ] },
        { name: "当成发布", frames: [
          { on: 0, say: "同一批用例，新旧都跑一遍" },
          { on: 0, say: "发现摘要变长，先把 prompt 改好", tone: "warn" },
          { on: 1, say: "先放一小部分，看几天" },
          { on: 1, say: "没问题，再放全部。旧 ID 留着" },
          { on: 2, say: "停用那天，早就换完了", tone: "good" }
        ] }
      ]} />
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="两秒内，90 分以上" compact>
      <div className="check-tiers"><TierFacts />
        <ExamQuestion practiceId="pick-tier"
          en="An assistant must answer within two seconds and score at least 90 on the team's cases. Which tier should they choose?"
          zh="助手要在两秒内回答，团队用例至少 90 分。该选哪一档？"
          options={[
            { en: "The most capable tier, since it has the highest score.", zh: "最强档，它分数最高。", outcome: "wrong:strong" },
            { en: "The fastest tier, since it costs the least.", zh: "最快档，它最便宜。", outcome: "wrong:cheap" },
            { en: "The balanced tier.", zh: "均衡档。", outcome: "correct" },
            { en: "None of them until a newer model is released.", zh: "都不选，等新模型出来。", outcome: "wrong:skip" }
          ]} /></div>
    </Frame>
  );
}

const PLAN = [
  { k: "现状", t: "锁的是哪个 ID", d: "停用日期，去官网停用页面核对" },
  { k: "回归", t: "新旧各跑一遍", d: "比通过率、长度、时间、费用" },
  { k: "差异", t: "没过的，一条条看", d: "改 prompt，或者更新标准答案" },
  { k: "放量", t: "一小部分 → 一半 → 全部", d: "每一段都看几天线上数据" },
  { k: "退路", t: "旧 ID 留着", d: "一个开关，马上切回去" },
  { k: "时间", t: "停用前一个月做完", d: "给意外留出空当" }
];

function DemoSlide() {
  const { pick, step } = useFollow("demo", 6);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState(0);
  const at = isClassroom && Number.isFinite(step) && own === 0 ? [0, 1, 3, 5][Math.min(step, 3)] : own;
  return (
    <Frame slideId="demo" eyebrow="老师写一页" title="升级计划，六行" tone="night" compact>
      <div className="split wide-r">
        <div className="plan-keys">{PLAN.map((p, i) => <button key={p.k} type="button" aria-pressed={i === at} className={i === at ? "on" : i < at ? "past" : ""} onClick={() => { pick(i); setOwn(i); }}><i>{i + 1}</i>{p.k}</button>)}</div>
        <Stage><div className="col pop-in" key={at}><p>{PLAN[at].k}</p><b>{PLAN[at].t}</b><p>{PLAN[at].d}</p></div></Stage>
      </div>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="upgrade-plan" title="你的升级计划" file="CCDV-F Day 14 · 模型升级计划"
    teacher={["客服助手，根据手册回答问题", "锁住具体的模型 ID", "跑回归 → 看差异 → 放一小部分 → 放全部", "旧 ID 留在配置里，值班的人一个开关就能切回去", "停用日期前一个月，全部换完"]}
    foot="存进仓库，下次照着走"
    steps={[
      { kind: "write", label: "哪个服务", ask: "你要给哪个服务写计划？", like: "比如：客服助手，根据手册回答问题", hint: "写一个你在用模型的地方", min: 4 },
      { kind: "pick", label: "现状", ask: "生产配置里，模型名怎么写？", outcome: "wrong:id", hint: "哪种不会自己动？", options: [{ text: "写会自动更新的别名", ok: false }, { text: "写“最新版”", ok: false }, { text: "锁住具体的模型 ID", ok: true }] },
      { kind: "order", label: "步骤", ask: "按先后，排一排", outcome: "wrong:order", hint: "没测过，能先放量吗？", options: ["跑回归", "看差异", "放一小部分", "放全部"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "退路", ask: "出了事，怎么切回去？", outcome: "wrong:back", like: "比如：旧 ID 留在配置里，值班的人一个开关切回去", hint: "怎么切，谁来切？", min: 8 },
      { kind: "write", label: "时间", ask: "什么时候要全部换完？", outcome: "wrong:when", like: "比如：停用日期前一个月", hint: "写一个具体的时间", min: 4 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["三道门", "混着用", "当成发布"]} links={[
    { name: "Choosing the right model", from: "Claude 文档", note: "看升级那一节，10 分钟", url: "https://platform.claude.com/docs/en/about-claude/models/choosing-a-model" },
    { name: "When to use what model", from: "Anthropic YouTube", note: "选看，5 分钟", url: "https://www.youtube.com/watch?v=FWtxyIlkIGc" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <GatesSlide key="gates" />, <RouteSlide key="route" />, <ReleaseSlide key="release" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来判" title="行，还是不行？" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "停用还有一周，这周末换", ok: false, why: "来不及测，只能闭着眼睛切" },
      { say: "分类用小的，写回答用大的", ok: true, why: "按难度分，测过就放心用" },
      { say: "新版本更强，用例不用跑了", ok: false, why: "更强，不等于和原来一样" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
