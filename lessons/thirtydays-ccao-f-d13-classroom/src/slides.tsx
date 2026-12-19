import { useState } from "react";

// Day 13 · 长对话不跑偏. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sheet } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const LAYERS = ["标题换一个吧", "加一段案例", "语气再轻松点", "还是用第一版", "数字放前面", "等等，先写结尾"];
const Glass = ({ n }: { n: number }) => (
  <div className="glass13" data-noclip aria-hidden>
    {LAYERS.slice(0, n).reverse().map((t, i) => <span key={t} style={{ rotate: `${(i % 2 ? -1 : 1) * 2}deg` }}>{t}</span>)}
    <b style={{ opacity: Math.max(0.16, 1 - n * 0.17) }}>别用感叹号</b>
  </div>
);

/* ───────────── 2 · 沉底 ───────────── */

function Drift() {
  const step = useStep("drift");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [yell, setYell] = useState(0);
  const n = mine ?? (isClassroom ? [0, 4, 5, 6][Math.min(step, 3)] : 0);
  const say = n + yell < 2 ? "好的，活动周六开始。" : n + yell < 4 ? "好的，我们周六见哦！" : "太棒啦！！周六不见不散！！！";
  return (
    <Frame slideId="drift" eyebrow="为什么会跑偏" title="你说的话，沉下去了" tone="night">
      <div className="b-cols drift13">
        <div className="b-stack">
          <p className="b-ai big13" role="status" key={say}>{say}</p>
          <div className="b-row"><button type="button" className="run-btn" disabled={n >= 6} onClick={() => setMine(Math.min(6, n + 2))}>再聊十轮</button><button type="button" className="b-pill" disabled={yell > 2} onClick={() => { setMine(n); setYell(yell + 1); }}>再强调一遍</button></div>
          <p className="b-mid">{yell ? "又多了一层，它还是忘" : n ? `第 ${n * 5 + 1} 轮` : "第 1 轮，记得清清楚楚"}</p>
        </div>
        <div className="cup13"><Glass n={n} />{yell > 0 && <em key={yell}>说了别用感叹号！× {yell}</em>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 五条路 ───────────── */

const WAYS = [
  { on: "漏了一条要求", go: "补一句", how: "“控制在 200 字以内。”", tint: "mint" },
  { on: "换话题了", go: "开个新对话", how: "周报归周报，招聘归招聘", tint: "sky" },
  { on: "同一件事，越改越乱", go: "写张交接单，重开", how: "今天的重点", tint: "coral" },
  { on: "这背景每次都要讲", go: "放进 Project", how: "客户的术语、认可的说法", tint: "sunshine" },
  { on: "这是我的习惯", go: "交给记忆", how: "“我喜欢先看结论”", tint: "bubblegum" }
] as const;

function Four() {
  const step = useStep("four");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 2, 3][Math.min(step, 4)] : 2);
  return (
    <Frame slideId="four" eyebrow="先看是哪种情况" title="五种情况，五条路">
      <div className="b-cols r fill ways13">
        <div className="b-stack" role="group" aria-label="哪种情况">{WAYS.map((w, i) => <button key={w.on} type="button" aria-pressed={i === at} className={`tint-${w.tint}${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{w.on}</button>)}</div>
        <div key={at} className={`sign13 tint-${WAYS[at].tint}`} role="status"><strong>{WAYS[at].go}</strong><p>{WAYS[at].how}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 打包 ───────────── */

const SLOTS = ["目标", "已定", "否掉", "下一步"];
const STUFF = [
  { t: "写给管理层，两页以内", slot: 0 }, { t: "中午吃什么", slot: -1 }, { t: "延期有三个原因", slot: 1 }, { t: "第三版标题的讨论", slot: -1 },
  { t: "不要怪外包团队", slot: 2 }, { t: "补一页改进建议", slot: 3 }, { t: "那句“辛苦啦”", slot: -1 }
];

function Box() {
  const step = useStep("box");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const [junk, setJunk] = useState("");
  const packed = mine ?? (isClassroom ? (step >= 2 ? [0, 2, 5, 4] : step >= 1 ? [0, 2] : []) : []);
  const full = packed.length === 4;
  return (
    <Frame slideId="box" eyebrow="当成搬家打包" title="哪些带走？">
      <div className="b-cols fill pack13">
        <div className="stuff13" role="group" aria-label="桌上的东西">{STUFF.map((s, i) => <button key={s.t} type="button" aria-pressed={packed.includes(i)} className={packed.includes(i) ? "gone" : ""} disabled={packed.includes(i)} onClick={() => { if (s.slot < 0) { setJunk(s.t); setMine(packed); } else { setJunk(""); setMine([...packed, i]); } }}>{s.t}</button>)}</div>
        <div className={`crate13${full ? " shut" : ""}`}>{SLOTS.map((name, k) => { const i = packed.find((x) => STUFF[x].slot === k); return <div key={name} className={i === undefined ? "" : "in"}><b>{name}</b><p>{i === undefined ? "" : STUFF[i].t}</p></div>; })}</div>
      </div>
      <p className="b-moral" role="status">{junk ? `“${junk}”，新家用不上` : full ? <>四样齐了，<span className="marker">封箱，走</span></> : `还差 ${4 - packed.length} 格`}</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="short-fix" title="才聊了五轮"
    scene={<div className="b-quote tint-sunshine count13"><span>写得挺好</span><strong>260<small> / 200 字</small></strong><footer>才 5 轮<br />字数你说过</footer></div>}
    en="What is the best next step?" zh="下一步怎么做最好？"
    options={[
      { en: "Restate the 200-word limit in one short message.", zh: "发一句话，再说一遍 200 字的限制。", outcome: "correct" },
      { en: "Write a full handoff summary and start a new conversation.", zh: "写一份完整的交接总结，开新对话。", outcome: "wrong:restart" },
      { en: "Move to a more capable model and begin the notice again.", zh: "换更强的模型，通知从头写。", outcome: "wrong:model" },
      { en: "Save the word limit in a Project for all future work.", zh: "把字数限制存进 Project，以后都用。", outcome: "wrong:project" }
    ]} />
);

/* ───────────── 6 · 找错 ───────────── */

const TALK = [["重点招在职的人，晚上上课", "第 6 轮"], ["预算？大概三万，我再问问", "第 19 轮"], ["线下摆摊就算了，人手不够", "第 27 轮"], ["接下来先写朋友圈那一版", "第 41 轮"]];
const NOTE13 = [["目标", "招在职学员，主推晚班"], ["已定", "预算三万"], ["否掉", "线下摆摊"], ["下一步", "写朋友圈文案"]];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const found = tap === 1 || (isClassroom && step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="交接单里，藏了一个错" compact>
      <div className="b-cols fill spot13">
        <div className="b-stack">{TALK.map(([t, n], i) => <p key={t} className={`b-me${found && i === 1 ? " hot" : ""}`}>{t}<small>{n}</small></p>)}</div>
        <div className="note13" role="group" aria-label="交接单">{NOTE13.map(([k, v], i) => <button key={k} type="button" className={found && i === 1 ? "fixed" : tap === i ? "ok" : ""} onClick={() => setTap(i)}><b>{k}</b><span>{found && i === 1 ? <><s>{v}</s>预算待确认</> : v}</span></button>)}</div>
      </div>
      <p className="spot-end" role="status">{found ? <>“先用三句话，<span className="marker">说说你理解的目标和限制</span>。”</> : tap === null ? "对一对，点出写错的那条" : "这条对得上，再找找"}</p>
    </Frame>
  );
}

/* ───────────── 7 · 自己的交接单 ───────────── */

const Practice = () => (
  <Sheet practiceId="handover-note" title="你的交接单，四格"
    fields={[
      { id: "goal", label: "目标", hint: "给谁看，要什么样", tint: "sky" }, { id: "set", label: "已经定了", hint: "定了的，不是聊过的", tint: "mint" },
      { id: "no", label: "明确否掉", hint: "不要怪外包团队", tint: "coral" }, { id: "next", label: "下一步", hint: "先写第二页", tint: "sunshine" }
    ]}
    empty="四格写好，它就在这儿"
    compose={(v) => `【交接单】\n目标：${v.goal ?? ""}\n已经定了：${v.set ?? ""}\n明确否掉：${v.no ?? ""}\n下一步：${v.next ?? ""}\n\n请先用三句话，说说你理解的目标和限制，我确认后再继续。`}
    check={(v) => Object.values(v).join("").length > 400 ? "wrong:long" : /^(没有|无|暂无|没)/.test(v.no ?? "") || (v.no ?? "").length < 3 ? "wrong:reject" : ["goal", "set", "next"].some((k) => (v[k] ?? "").length < 4) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="行，还是不行？" tone="night">
    <Judge yes="行" no="不行" items={[
      { say: "聊了那么多，舍不得开新的", truth: false, why: "有用的几条，交接单里都带走了。剩下的，就是乱的来源。" },
      { say: "交接单它写的，直接贴", truth: false, why: "它会把“聊过”写成“定了”。自己过一遍再贴。" },
      { say: "要做三天，每天收工写一张", truth: true, why: "第二天贴进去就接上了，同事接手也看得懂。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="别喊了，搬家"
    keeps={[
      { big: "会沉底", text: "越聊越长，早先的规矩越淡", tint: "sky" },
      { big: "看情况", text: "小毛病补一句，跑偏了开新的", tint: "mint" },
      { big: "带四样", text: "目标、已定、否掉、下一步，核完再走", tint: "coral" }
    ]}
    next="它记着的那个你，可能还是三个月前的你。"
    read={{ title: "Working Memory（AI capabilities and limitations）", why: "为什么越聊越乱？时间紧就看要点那一段。不看也不影响今天的内容。", href: "https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory", length: "25 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>聊着聊着<br />它忘了？</>} lead="长对话，怎么拉回来" orbit={["太棒啦！", "第 30 轮", "说过不要了", "又来了"]} art={<Glass n={5} />} />,
  <Drift />, <Four />, <Box />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
