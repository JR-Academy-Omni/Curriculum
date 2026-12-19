import { useState } from "react";

// Day 23 · 突然变差了，一层一层查. One page per narration section, in the same order.

import { Ask, Cover, Series, Swaps } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const Cup = ({ bad, className = "" }: { bad: boolean; className?: string }) => (
  <svg className={`cup23 ${bad ? "bad" : "good"} ${className}`} viewBox="0 0 320 300" aria-hidden>
    <path className="steam" d="M112 74q-22-24 0-44M160 70q-24-28 0-56M208 74q-22-24 0-44" /><path className="handle" d="M246 130h22a38 38 0 0 1 0 76h-30" />
    <path className="mug" d="M50 104h204l-18 152a24 24 0 0 1-24 22H92a24 24 0 0 1-24-22z" /><ellipse className="brew" cx="152" cy="106" rx="100" ry="22" />
    <circle className="dot" cx="120" cy="182" r="9" /><circle className="dot" cx="184" cy="182" r="9" /><path className="mouth" d={bad ? "M122 232q30-28 60 0" : "M122 212q30 32 60 0"} />
  </svg>
);

const LAYERS = [{ k: "指令", s: "它该怎么说", tint: "coral" }, { k: "知识", s: "它能查什么", tint: "sky" }, { k: "Skill", s: "它照什么做", tint: "mint" }, { k: "记忆", s: "它记得什么", tint: "bubblegum" }] as const;

const CoverArt = () => <div className="cover23"><Cup bad /><div>{LAYERS.map((l) => <i key={l.k} className={`tint-${l.tint}`}>{l.k}</i>)}</div></div>;

/* ───────────── 2 · 三条线 ───────────── */

const LINES = [
  { k: "头一回就不好", d: "M40 250L300 244L560 252L820 246", at: [40, 250], big: "话没说清", fix: "改提问", tint: "sunshine" },
  { k: "聊着聊着歪了", d: "M40 70C240 74 420 110 560 170S760 250 820 262", at: [820, 262], big: "聊太长了", fix: "写交接单，重开一个", tint: "sky" },
  { k: "一直好，突然掉", d: "M40 70L300 66L540 74L584 248L820 254", at: [562, 160], big: "里头有东西变了", fix: "打开来，查四层", tint: "coral" }
] as const;

function Which() {
  const step = useStep("which");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.max(0, Math.min(step, 3) - 1) : 0);
  const L = LINES[at];
  return (
    <Frame slideId="which" eyebrow="先别动手" title="它是怎么变差的？" tone="night">
      <div className={`chart23 tint-${L.tint}`}>
        <svg viewBox="0 0 860 310" key={at} role="img" aria-label={L.k}><path className="base" d="M40 290H830" /><path className="line" pathLength={1} d={L.d} /><circle cx={L.at[0]} cy={L.at[1]} r="20" /></svg>
        <div role="status"><strong>{L.big}</strong><span>{L.fix}</span></div>
      </div>
      <div className="b-three kinds23" role="group" aria-label="三种变法">{LINES.map((x, i) => <button key={x.k} type="button" aria-pressed={i === at} className={i === at ? `on tint-${x.tint}` : ""} onClick={() => setMine(i)}>{x.k}</button>)}</div>
    </Frame>
  );
}

/* ───────────── 3 · 四层 ───────────── */

const CASES = [
  { say: "怎么突然这么啰嗦？", at: 0, found: "“尽量完整”撞上“不超过 150 字”" }, { say: "报的是去年的价呀！", at: 1, found: "新旧两张价目表，都在" },
  { say: "周报怎么变五块了？", at: 2, found: "上周有人改了一版" }, { say: "谁跟你说过六年级？", at: 3, found: "别的班的事，记到这儿了" }
];

function Layers() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ n: number; hit: boolean; miss: number | null } | null>(null);
  const auto = isClassroom ? { n: Math.max(0, Math.min(step, 4) - 1), hit: step >= 1, miss: null } : { n: 0, hit: false, miss: null };
  const { n, hit, miss } = mine ?? auto;
  const C = CASES[n];
  return (
    <Frame slideId="layers" eyebrow="是哪一层出的事？" title="打开盖子，从上往下">
      <div className="b-cols r open23">
        <div className="sick23"><p key={n}>“{C.say}”</p><span role="status">{hit ? "找到了！" : miss !== null ? `${LAYERS[miss].k}这层，管不着这个` : "点一层，打开看看"}</span>
          {hit && (n < 3 ? <button type="button" className="run-btn" onClick={() => setMine({ n: n + 1, hit: false, miss: null })}>下一杯</button> : <button type="button" className="run-btn" onClick={() => setMine({ n: 0, hit: false, miss: null })}>再来一遍</button>)}</div>
        <div className="stack23" role="group" aria-label="四层">{LAYERS.map((l, i) => <button key={l.k} type="button" data-noclip disabled={hit} className={`tint-${l.tint}${hit && i === C.at ? " out" : ""}${miss === i ? " no" : ""}`} onClick={() => setMine(i === C.at ? { n, hit: true, miss: null } : { n, hit: false, miss: i })}><strong>{l.k}</strong><span>{hit && i === C.at ? C.found : l.s}</span></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 白费劲 ───────────── */

const TRIES = [{ k: "换台更贵的机器", r: "豆子还是那包", m: "换更强的模型" }, { k: "贴张纸条“必须好喝”", r: "它很感动，还是难喝", m: "加一句严厉的叮嘱" }, { k: "问问咖啡，你怎么啦", r: "它编了个理由给你", m: "让 Claude 自己找原因" }, { k: "换掉旧豆子", r: "好了", m: "换掉过期的资料" }];

function Fake() {
  const step = useStep("fake");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(step, 3) : -1);
  const ok = at === 3;
  return (
    <Frame slideId="fake" eyebrow="豆子是旧的" title="怎么救这一杯？" tone="night">
      <div className="b-cols r save23">
        <div className="sip23"><Cup key={at} bad={!ok} /><p role="status">{at < 0 ? "难喝" : TRIES[at].r}</p></div>
        <div className="b-stack try23" role="group" aria-label="四种办法">{TRIES.map((t, i) => <button key={t.k} type="button" aria-pressed={i === at} className={i === at ? (ok ? "on ok" : "on") : ""} onClick={() => setMine(i)}><strong>{t.k}</strong><span>{t.m}</span></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="two-leads" title="两位组长，各加了一句"
    scene={<div className="b-quote tint-bubblegum leads23"><div><p>八十个词以内</p><p>把客户的投诉完整复述一遍</p></div><footer>回复断在半截，或者漏了复述</footer></div>}
    en="The files have not changed. What comes first?" zh="文件没动过。先做哪一步？"
    options={[
      { en: "Upload fresh copies of all the knowledge files.", zh: "把知识文件全部重新传一遍。", outcome: "wrong:files" },
      { en: "Clear the Project's memory and start over from there.", zh: "清空项目记忆，从头来过。", outcome: "wrong:memory" },
      { en: "Add a third rule: follow every other rule carefully.", zh: "再加第三句：请认真遵守每一条规则。", outcome: "wrong:third" },
      { en: "Read both rules together and settle which one wins.", zh: "两句放一起看，定下听哪一句。", outcome: "correct" }
    ]} />
);

/* ───────────── 6 · 补课 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  // 0 还没查 · 1 看过指令 · 2 打开知识 · 3 删掉旧的
  const at = Math.max(mine, isClassroom ? Math.min(step, 3) : 0);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="哪来的免费补课？" compact>
      <div className="b-cols look23">
        <div className="b-stack drawers23">
          <button type="button" disabled={at > 0} className={at > 0 ? "clean" : "now"} onClick={() => setMine(1)}><strong>第一层 · 指令</strong><span>{at > 0 ? "没提补课，也没打架" : "打开"}</span></button>
          <button type="button" disabled={at !== 1} className={at > 1 ? "tint-sky full" : at === 1 ? "now" : ""} onClick={() => setMine(2)}><strong>第二层 · 知识</strong><span>{at > 1 ? (at > 2 ? "只剩新的" : "两份？") : at === 1 ? "打开" : "等一下"}</span></button>
          {at > 1 && <div className="files23"><i>课程介绍</i><button type="button" disabled={at > 2} className={at > 2 ? "gone" : ""} onClick={() => setMine(3)}>课程介绍（旧）<b>{at > 2 ? "删了" : "删掉它"}</b></button></div>}
          {at > 2 && <p className="b-mid">别的都没碰</p>}
        </div>
        <div className="b-stack talk23"><p className="b-me">报名之后，可以补课吗？</p><p className={`b-ai old${at > 2 ? " struck" : ""}`}>可以，含一次免费补课。</p>{at > 2 && <><p className="b-me">报名之后，可以补课吗？</p><p className="b-ai new">现在的课程，不含免费补课。</p></>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 三个病人 ───────────── */

const SICK = ["出差餐补，答的比现行标准低", "例会纪要，三块变成了五块", "初一语文教案，冒出“高三冲刺”"];

const Practice = () => (
  <Series practiceId="three-patients" title="三个病人，你是大夫" count={3} unit="第 # 个" pickFirst
    fields={[{ id: "see", label: "看到什么，算找到了", hint: "两份餐补标准，一份是旧的" }, { id: "fix", label: "怎么修，只写一处", hint: "删掉旧的那份" }]}
    picks={[{ id: "at", ask: "先查哪层", options: LAYERS.map((l) => ({ name: l.k, tint: l.tint })) }]}
    check={(all) => all.some((e) => /更强|换.{0,3}模型|叮嘱|提醒它|自己检查|自查|务必/.test(e.text.fix)) ? "wrong:drug" : all[0].pick.at !== "知识" ? "wrong:price" : !["Skill", "指令"].includes(all[1].pick.at) ? "wrong:shape" : all[2].pick.at !== "记忆" ? "wrong:mix" : all.some((e) => e.text.see.trim().length < 5 || e.text.fix.trim().length < 3) ? "other" : "correct"}>
    <div className="b-three sickrow23">{SICK.map((s, i) => <p key={s}><b>{i + 1}</b>{s}</p>)}</div>
  </Series>
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="这几句，是你吗？" tone="night">
    <Swaps items={[
      { say: "出事了？重写指令！", title: "先排除，再动手", fix: "四层看一遍，花不了几分钟。错的常常不是指令。", tint: "coral" },
      { say: "反正就是答错了嘛", title: "旧的，还是串的？", fix: "自家的老黄历，换文件。别人家的事，清记忆、分开建。", tint: "sky" },
      { say: "改好了，收工", title: "同一句话，再问一遍", fix: "前后放一起比，才知道是真好了，还是碰巧。", tint: "mint" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="不慌，开盖子"
    keeps={[
      { big: "哪种差？", text: "头一回、聊久了，还是突然掉", tint: "sunshine" },
      { big: "四层", text: "指令、知识、Skill、记忆", tint: "sky" },
      { big: "动一处", text: "改完，同一句话再问一遍", tint: "mint" }
    ]}
    next="它做得了。可是，该给它做吗？"
    watch={{ title: "Troubleshooting skills", why: "Skill 叫不动、互相打架，怎么查。画面是写代码的工具，思路一样。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=YBa1cwaG7is", length: "3 分 37 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>昨天还<br />好好的呀</>} lead="别急着换，先打开看看" orbit={["换台新的？", "谁动过？", "再问一遍", "昨天没事"]} art={<CoverArt />} />,
  <Which />, <Layers />, <Fake />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
