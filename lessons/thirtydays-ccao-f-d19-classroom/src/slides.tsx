import { useState } from "react";

// Day 19 · 把重复任务做成能交接的工作流. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sheet } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* ───────────── 2 · 拆开 ───────────── */

const HOMES = [
  { name: "Project 指令", note: "每次一样的规则", tint: "sky" }, { name: "知识 / 连接器", note: "要查的资料", tint: "mint" }, { name: "Skill", note: "固定的步骤、格式", tint: "bubblegum" },
  { name: "代码执行", note: "要算准的数", tint: "sunshine" }, { name: "留在对话", note: "这一次的", tint: "coral" }
] as const;
const BITS = [{ t: "语气友好，别超两百字", to: 0 }, { t: "课表在共享盘里", to: 1 }, { t: "先核对，再写，最后列变更", to: 2 }, { t: "算一下报名人数", to: 3 }, { t: "这周放假一天", to: 4 }];

function Sort() {
  const step = useStep("sort");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const moved = (i: number) => mine.includes(i) || (isClassroom && step >= [1, 2, 3, 3, 4][i]);
  return (
    <Frame slideId="sort" eyebrow="拆箱" title="一句话里，塞了五样" tone="night">
      <div className="bits19" role="group" aria-label="你每周打的话">{BITS.map((b, i) => <button key={b.t} type="button" aria-pressed={moved(i)} disabled={moved(i)} className={moved(i) ? "gone" : ""} onClick={() => setMine([...mine, i])}>{b.t}</button>)}</div>
      <div className="homes19">{HOMES.map((h, i) => { const inside = BITS.findIndex((b, k) => b.to === i && moved(k)); return <div key={h.name} className={`tint-${h.tint}${inside >= 0 ? " on" : ""}`}><strong>{h.name}</strong><span>{h.note}</span>{inside >= 0 && <p>{BITS[inside].t}</p>}</div>; })}</div>
    </Frame>
  );
}

/* ───────────── 3 · 一页纸 ───────────── */

const ROWS19 = [
  { k: "从哪儿进", v: "“学员周通知”这个 Project", stuck: "“我该打开哪个？”" }, { k: "分几步", v: "核对课表 → 写 → 列变更", stuck: "“先写还是先对课表？”" },
  { k: "每次给它", v: "本周特殊安排", stuck: "“它怎么不知道周三放假？”" }, { k: "人要查", v: "讲师姓名，对最新名单", stuck: "“我看着都挺好，就发了。”" }, { k: "找谁", v: "运营组的小林", stuck: "“出错了，我问谁啊？”" }
];
const Sheet19 = ({ off = -1 }: { off?: number }) => <div className="page19" data-noclip><b className="h19">交接单</b>{ROWS19.map((r, i) => <p key={r.k} className={off === i ? "off" : ""}><b>{r.k}</b><span>{r.v}</span></p>)}</div>;

function Page() {
  const step = useStep("page");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const off = mine ?? (isClassroom ? (step >= 2 ? 3 : step < 1 ? 0 : -1) : -1);
  return (
    <Frame slideId="page" eyebrow="撕掉一行试试" title="同事会卡在哪儿？">
      <div className="b-cols page-row19">
        <div className="page19" role="group" aria-label="交接单的五行">{ROWS19.map((r, i) => <button key={r.k} type="button" aria-pressed={off === i} className={off === i ? "off" : ""} onClick={() => setMine(off === i ? -1 : i)}><b>{r.k}</b><span>{off === i ? "撕掉了" : r.v}</span></button>)}</div>
        <div className="call19" key={off} role="status"><svg viewBox="0 0 100 100" aria-hidden className={off >= 0 ? "ring" : ""}><path d="M28 12l14 22-9 10c5 11 12 18 23 23l10-9 22 14c1 12-9 20-20 19C38 88 12 62 9 32 8 21 16 11 28 12z" /></svg><p>{off < 0 ? "没人打电话，你在海边" : ROWS19[off].stuck}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 变旧 ───────────── */

const AGE = [{ m: "刚做好", n: "课表、口径，都对得上", ok: 4 }, { m: "一个月后", n: "课表换了版式", ok: 3 }, { m: "三个月后", n: "口径改了，没人告诉它", ok: 1 }];

function Update() {
  const step = useStep("update");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [care, setCare] = useState(false);
  const kept = care || (isClassroom && step >= 1 && mine === null);
  const at = mine ?? (isClassroom ? 2 : 0);
  return (
    <Frame slideId="update" eyebrow="能接手，还要能维护" title="放着不管，会怎样？">
      <div className="b-switch" role="group" aria-label="过了多久">{AGE.map((a, i) => <button key={a.m} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{a.m}</button>)}</div>
      <div className="b-cols fill plant19">
        <svg viewBox="0 0 400 330" className={kept ? "fresh" : `age${at}`} aria-hidden><path className="pot" d="M120 220h160l-22 100H142z" /><path className="stem" d="M200 222V90" />{[[200, 150, -50], [200, 150, 50], [200, 100, -30], [200, 100, 30]].map(([x, y, r], i) => <path key={i} className={kept || i < AGE[at].ok ? "leaf" : "leaf dry"} d={`M${x} ${y}q50-50 100 0q-50 50-100 0z`} transform={`rotate(${r < 0 ? 180 - r : r - 60} ${x} ${y})`} />)}</svg>
        <div className="b-stack"><p className="b-big" role="status">{kept ? "小林，每月 1 号看一遍" : AGE[at].n}</p><button type="button" className="run-btn" disabled={kept} onClick={() => { setMine(at); setCare(true); }}>{kept ? "有人浇水了" : "写上谁来管"}</button><p className={`b-mid ${show(step, 2)}`}>交出去之前，换三份材料，<span className="marker">跑三次</span></p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="weekly-structure" title="三段周报，每周重讲一遍"
    scene={<div className="b-quote tint-mint three19"><div aria-hidden><i>进展</i><i>风险</i><i>下周计划</i></div><footer>格式固定，步骤固定<br />每周重新交代</footer></div>}
    en="Where should the fixed steps and format live?" zh="固定的步骤和格式，该放哪儿？"
    options={[
      { en: "In a text file that she pastes into each new chat.", zh: "放在文本里，每次粘贴进新对话。", outcome: "wrong:paste" },
      { en: "In the knowledge files, next to last year's reports.", zh: "放进知识文件，和去年的报告一起。", outcome: "wrong:knowledge" },
      { en: "In a Skill that packages the steps and the format.", zh: "做成 Skill，把步骤和格式打包。", outcome: "correct" },
      { en: "In her own memory, so Claude recalls it by itself.", zh: "放进她的个人记忆，让 Claude 自己想起来。", outcome: "wrong:memory" }
    ]} />
);

/* ───────────── 6 · 装新人 ───────────── */

const HOLES = [{ q: "课表在哪个文件夹？", a: "共享盘 / 教务 / 本周课表" }, { q: "变更列到多细？", a: "时间、地点、老师，三样" }, { q: "写好了发给谁？", a: "学员群，抄送班主任" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  const n = HOLES.filter((_, i) => open(i)).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="请它装新人，挑三个坑" compact>
      <p className="b-me wide19">假设你是新来的同事，只拿到这一页。最可能卡在哪三步？</p>
      <div className="b-three holes19" role="group" aria-label="三个坑">{HOLES.map((h, i) => <button key={h.q} type="button" data-noclip aria-pressed={open(i)} className={open(i) ? "full" : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{h.q}</strong><span>{open(i) ? h.a : "补上"}</span></button>)}</div>
      <p className="end19" role="status">{n === 3 ? <>它是猜的。最后，<span className="marker">找真同事试一遍</span></> : `还有 ${3 - n} 个坑`}</p>
    </Frame>
  );
}

/* ───────────── 7 · 自己的一页 ───────────── */

const Practice = () => (
  <Sheet practiceId="handoff-page" title="你的一页交接单"
    fields={[
      { id: "in", label: "从哪儿进", hint: "“学员周通知”这个 Project", tint: "sky" }, { id: "steps", label: "分几步", hint: "核对课表，写，列变更", tint: "bubblegum" }, { id: "give", label: "每次给它什么", hint: "这周的特殊安排", tint: "coral" },
      { id: "look", label: "人要查哪儿", hint: "老师名字，对最新名单", tint: "mint" }, { id: "who", label: "出问题找谁", hint: "运营组的小林", tint: "sunshine" }
    ]}
    empty="五行写好，它就在这儿"
    check={(v) => /^(检查|看|核对|审核|过)(一下|一遍)?$|仔细|整体/.test(v.look ?? "") || (v.look ?? "").length < 5 ? "wrong:check" : /管理员|相关|负责人$|同事$/.test(v.who ?? "") || !v.who ? "wrong:who" : ["in", "steps", "give"].some((k) => (v[k] ?? "").length < 4) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="行，还是不行？" tone="night">
    <Judge yes="行" no="不行" items={[
      { say: "资料、格式、步骤，全贴进指令", truth: false, why: "混成一大篇，互相打架。四样东西，各放各的。" },
      { say: "Project 配好了，说明就不写了", truth: false, why: "从哪儿开始、查什么、找谁，配置里都看不出来。" },
      { say: "换三份材料，先试三遍", truth: true, why: "三次都顺，才算立住了。一次可能是运气。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="安心去海边"
    keeps={[
      { big: "拆箱", text: "一样的固定，不一样的留口", tint: "coral" },
      { big: "各归各位", text: "指令、知识、Skill、代码执行", tint: "sky" },
      { big: "一页纸", text: "从哪进、分几步、给什么、查哪儿、找谁", tint: "mint" }
    ]}
    next="老板问：这是你做的，还是 AI 做的？"
    watch={{ title: "What are skills?", why: "教一次，以后照做。三分钟看懂 Skill。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=bjdBVZa66oU", length: "2 分 54 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>你休假了<br />谁来接？</>} lead="一页纸，接得住" orbit={["在哪个聊天？", "改几个词", "你怎么写的？", "叮铃铃"]} art={<Sheet19 />} />,
  <Sort />, <Page />, <Update />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
