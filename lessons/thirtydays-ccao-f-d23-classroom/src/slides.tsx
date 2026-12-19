import { useState } from "react";

// Day 23 · 突然变差了，一层一层查. One page per narration section, in the same order.

import { Ask, At, Cover, Judge, Series, Sorter, Swaps, Switch, type Tint } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const LAYERS: { k: string; s: string; tint: Tint }[] = [
  { k: "指令", s: "它该怎么说", tint: "coral" }, { k: "知识", s: "它能查什么", tint: "sky" },
  { k: "Skill", s: "它照什么做", tint: "mint" }, { k: "记忆", s: "它记得什么", tint: "bubblegum" }
];

const CoverArt = () => (
  <div className="shot23" data-noclip>
    <i>课程咨询</i>
    <p className="q">报名以后能补课吗？</p>
    <p className="a">含一次免费补课。<u>上个月已取消</u></p>
  </div>
);

/** The same four-step ladder on every layer page: what has been looked at, where we are, what is left. */
const Ladder = ({ at }: { at: number }) => (
  <div className="ladder23" role="list" aria-label="四层">
    {LAYERS.map((l, i) => (
      <div key={l.k} role="listitem" className={`tint-${l.tint}${i < at ? " done" : i === at ? " now" : ""}`}>
        <strong>{l.k}</strong><span>{i < at ? "已看过" : i === at ? "这一层" : "还没到"}</span>
      </div>
    ))}
  </div>
);

/* ───────────── 2 · 先分是哪一种 ───────────── */

const LINES = [
  { k: "头一回就不好", d: "M40 250L300 244L560 252L820 246", at: [40, 250], big: "话没说清", fix: "改提问", tint: "sunshine" },
  { k: "聊着聊着歪了", d: "M40 70C240 74 420 110 560 170S760 250 820 262", at: [820, 262], big: "聊太长了", fix: "写交接单，开新对话", tint: "sky" },
  { k: "一直好，突然掉", d: "M40 70L300 66L540 74L584 248L820 254", at: [562, 160], big: "里头有东西变了", fix: "往里查四层", tint: "coral" }
] as const;

function Kinds() {
  const step = useStep("kinds");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [fresh, setFresh] = useState<"bad" | "good" | null>(null);
  const at = mine ?? (isClassroom ? (step <= 1 ? 0 : step === 2 ? 1 : 2) : 0);
  const probe = fresh ?? (isClassroom && step >= 4 ? "bad" : null);
  const L = LINES[at];
  return (
    <Frame slideId="kinds" eyebrow="先别动手" title="它是怎么变差的？" compact>
      <div className="b-cols l kinds-top23">
        <div className={`chart23 tint-${L.tint}`}>
          <svg viewBox="0 0 860 310" key={at} role="img" aria-label={L.k}><path className="base" d="M40 290H830" /><path className="line" pathLength={1} d={L.d} /><circle cx={L.at[0]} cy={L.at[1]} r="20" /></svg>
          <div role="status"><strong>{L.big}</strong><span>{L.fix}</span></div>
        </div>
        <div className="probe23">
          <b>同一个 Project，新开对话，原话再问</b>
          <Switch label="新对话的结果" value={probe ?? "none"} onChange={(v) => setFresh(v === "good" ? "good" : "bad")} options={[{ id: "bad", text: "新对话也差" }, { id: "good", text: "新对话好好的" }] as { id: "bad" | "good" | "none"; text: string }[]} />
          <p role="status">{probe === "bad" ? "上个月答得好的问题也差了：怀疑配置。" : probe === "good" ? "是原来那个对话太长，带着要点重开。" : "点一个结果，看它指向哪边"}</p>
        </div>
      </div>
      <div className="b-three kinds23" role="group" aria-label="三种变法">{LINES.map((x, i) => <button key={x.k} type="button" aria-pressed={i === at} className={i === at ? `on tint-${x.tint}` : ""} onClick={() => setMine(i)}>{x.k}</button>)}</div>
    </Frame>
  );
}

/* ───────────── 3 · 指令 ───────────── */

const RULES = ["用亲切的语气跟学员说话", "每次不超过 150 字", "不知道的事，就说不知道", "尽量完整", "结尾问学员还想了解什么"];

function Instr() {
  const step = useStep("instr");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const [merged, setMerged] = useState(false);
  const marks = mine ?? (isClassroom && step >= 3 ? [1, 3] : []);
  const found = marks.length === 2 && marks.includes(1) && marks.includes(3);
  const done = merged || (isClassroom && step >= 4);
  const tap = (i: number) => setMine(marks.includes(i) ? marks.filter((x) => x !== i) : [...marks, i].slice(-2));
  const say = done ? "合成一句，不再拉扯。先只改这一处。" : found ? "找到了：一句要短，一句要全。" : marks.length === 2 ? "这两句不拉扯，换一句试试。" : marks.length === 1 ? "再选一句，看它跟谁拉扯。" : "点你觉得在拉扯的两句";
  const rows = done ? RULES.map((r, i) => (i === 1 ? "一般 150 字，问到价格和流程时可到 300 字" : i === 3 ? "" : r)).filter(Boolean) : RULES;
  return (
    <Frame slideId="instr" eyebrow="第一层" title="指令：说话的味道变了" compact>
      <div className="b-cols r layer23">
        <div><Ladder at={0} /><div className={`pills23 ${show(step, 0)}`}><i>突然啰嗦</i><i>突然官腔</i><i>格式换了</i></div></div>
        <div className={`rules23 ${show(step, 1)}`}>
          <p className="b-small">咨询 Project 的指令</p>
          {rows.map((r) => {
            const i = RULES.indexOf(r);
            const on = i >= 0 && marks.includes(i);
            const pull = step >= 2 && !done && (i === 1 || i === 3);
            return <button key={r} type="button" disabled={done} aria-pressed={on} className={`${on ? "on" : ""}${pull ? ` pull pull${i}` : ""}${i < 0 ? " fresh" : ""}`} onClick={() => tap(i)}>{r}{pull && <em>{i === 1 ? "要短" : "要全"}</em>}</button>;
          })}
          <p className="say23" role="status">{say}</p>
          {found && !done && <button type="button" className="run-btn" onClick={() => setMerged(true)}>合成一句</button>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 知识 ───────────── */

const FILES = [
  { n: "课程介绍.pdf", line: "线上班每周三晚上课" }, { n: "课程价格表（去年）.xlsx", line: "标准班 4,800 元", old: true },
  { n: "课程价格表（今年）.xlsx", line: "标准班 5,200 元" }, { n: "开班日历.pdf", line: "下一期 3 月 3 日开课" }
];

function Know() {
  const step = useStep("know");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number | null>(null);
  const [gone, setGone] = useState<boolean | null>(null);
  const removed = gone ?? (isClassroom && step >= 3);
  const both = step >= 2 && !removed;
  return (
    <Frame slideId="know" eyebrow="第二层" title="知识：内容不对了" compact>
      <div className="b-cols r layer23">
        <div><Ladder at={1} /><p className={`chip23 ${show(step, 4)}`}>接的是网盘？源头那边也看一眼</p></div>
        <div className="knowbox23">
          <p className="b-me">标准班多少钱？</p>
          <p className={`b-ai ${removed ? "fresh" : "stale"}`}>{removed ? "标准班 5,200 元。" : "标准班 4,800 元。"}{!removed && <u>去年的价格</u>}</p>
          <div className={`files23k ${show(step, 1)}`} role="group" aria-label="知识列表">
            {FILES.map((f, i) => (f.old && removed ? null : <button key={f.n} type="button" aria-pressed={open === i} className={`${(open === i || (both && (i === 1 || i === 2))) ? "on" : ""}${both && f.old ? " suspect" : ""}`} onClick={() => setOpen(i)}><strong>{f.n}</strong><span>{open === i || (both && (i === 1 || i === 2)) ? f.line : "点开看看"}</span></button>))}
          </div>
          {!removed && step >= 2 && <button type="button" className="run-btn" onClick={() => setGone(true)}>拿掉旧的</button>}
          {removed && <p className="say23" role="status">旧的拿掉了，答案跟着变。</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · Skill ───────────── */

const VERS = { prev: ["总价", "明细", "备注"], now: ["明细", "总价", "备注"] };

function Skill() {
  const step = useStep("skill");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"prev" | "now" | "both" | null>(null);
  const [back, setBack] = useState<boolean | null>(null);
  const restored = back ?? (isClassroom && step >= 3);
  const view = restored ? "prev" : mine ?? (isClassroom ? (step >= 2 ? "both" : "now") : "both");
  const sheet = (v: "prev" | "now", title: string) => (
    <div className={`quote23 ${v}`}><b>{title}</b>{VERS[v].map((r, i) => <p key={r} className={view === "both" && VERS.prev[i] !== r ? "diff" : ""}>{r}</p>)}</div>
  );
  return (
    <Frame slideId="skill" eyebrow="第三层" title="Skill：样子变了" compact>
      <div className="b-cols r layer23">
        <div><Ladder at={2} /><p className={`chip23 ${show(step, 2)}`}>没装 Skill 的 Project，这层直接跳过</p></div>
        <div className="skillbox23">
          <Switch label="看哪一版" value={restored ? "prev" : view} onChange={(v) => setMine(v)} options={[{ id: "prev", text: "上一版" }, { id: "now", text: "现在这版" }, { id: "both", text: "并排比" }] as { id: "prev" | "now" | "both"; text: string }[]} />
          <div className={`sheets23 ${view === "both" ? "two" : ""}`}>
            {(view === "prev" || view === "both") && sheet("prev", "报价单 · 上一版")}
            {(view === "now" || view === "both") && sheet("now", "报价单 · 现在")}
          </div>
          <p className="say23" role="status">{restored ? "改回上一版了。改之前，先跟动过它的人说一声。" : view === "both" ? "总价和明细的顺序对调了：有人动过它。" : "内容没错，样子变了。"}</p>
          {!restored && <button type="button" className={`run-btn ${show(step, 3)}`} onClick={() => setBack(true)}>恢复到上一版</button>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 记忆 ───────────── */

const NOTES = ["咨询的多是上班族，晚上学习", "周末线下班用二楼教室，早上九点开始", "价格都写含税价"];

function Memory() {
  const step = useStep("mem");
  const { isClassroom } = useLesson();
  const [off, setOff] = useState<boolean | null>(null);
  const [del, setDel] = useState<boolean | null>(null);
  const [hint, setHint] = useState("");
  const deleted = del ?? (isClassroom && step >= 4);
  const memOff = off ?? (isClassroom && step === 3);
  const clean = deleted || memOff;
  return (
    <Frame slideId="mem" eyebrow="第四层" title="记忆：冒出没给过的背景" compact>
      <div className="b-cols r layer23">
        <div><Ladder at={3} /><p className={`chip23 ${show(step, 1)}`}>指令里没有，知识里也搜不到</p></div>
        <div className="membox23">
          <p className="b-me">周六的班在哪上？</p>
          <p className={`b-ai ${clean ? "fresh" : "stale"}`}>{clean ? "线上班在直播间上课，开课前发链接。" : "按周末线下班的教室安排，周六早上九点，二楼教室。"}</p>
          <div className={`notes23 ${show(step, 2)}`} role="group" aria-label="项目记忆">
            <b>这个 Project 的记忆</b>
            {NOTES.map((t, i) => (i === 1 && deleted ? null : <button key={t} type="button" className={i === 1 && !memOff ? "bad" : ""} onClick={() => (i === 1 ? setDel(true) : setHint("这条跟线下班无关，答案不会变。"))}>{t}{i === 1 && <em style={{ whiteSpace: "nowrap", flex: "none" }}>删掉</em>}</button>))}
          </div>
          <div className={`b-row ${show(step, 3)}`}><Switch label="对照" value={memOff ? "off" : "on"} onChange={(v) => setOff(v === "off")} options={[{ id: "on", text: "Memory 开" }, { id: "off", text: "Memory 关" }] as { id: "on" | "off"; text: string }[]} /></div>
          <p className="say23" role="status">{deleted ? "那一条删掉了，新对话里不再提线下班。" : memOff ? "线下班那句不见了：嫌疑在记忆上。" : hint || "点那条不属于这个 Project 的记忆"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 为什么从上往下 ───────────── */

const COST = [{ w: 28, t: "打开就能读" }, { w: 46, t: "打开就能读" }, { w: 72, t: "要对版本" }, { w: 100, t: "藏在设置里" }];
const SYMS = [{ say: "整体变啰嗦", at: 0 }, { say: "报了去年的价", at: 1 }, { say: "冒出“线下班”", at: 3 }];

function Order() {
  const step = useStep("order");
  const [jump, setJump] = useState<number | null>(null);
  const [marks, setMarks] = useState<number[]>([0, 0, 0, 0]);
  const cycle = (i: number) => setMarks(marks.map((m, k) => (k === i ? (m + 1) % 3 : m)));
  const dim = step === 1;
  return (
    <Frame slideId="order" eyebrow="先查花得最少的" title="为什么从上往下？" compact>
      <div className="b-cols r top order23">
        <div className="rungs23" role="group" aria-label="四层">
          {LAYERS.map((l, i) => (
            <button key={l.k} type="button" className={`tint-${l.tint}${jump === i ? " start" : ""}${dim && i >= 2 ? " rest" : ""}`} onClick={() => cycle(i)}>
              <strong>{l.k}</strong><i style={{ width: `${COST[i].w}%` }} /><span>{COST[i].t}</span>
              <em className={`m${marks[i]}`}>{["待查", "排除", "证实"][marks[i]]}</em>
            </button>
          ))}
        </div>
        <div className="side23">
          <p className={`chip23 ${show(step, 1)}`}>前两层要是找到了，后面的设置就不用翻了</p>
          <div className={`syms23 ${show(step, 2)}`} role="group" aria-label="现象"><b>现象特别明确？直接去那一层</b>{SYMS.map((s) => <button key={s.say} type="button" className={jump === s.at ? "on" : ""} onClick={() => setJump(s.at)}>{s.say}</button>)}</div>
          <p className={`say23 ${show(step, 3)}`} role="status">每查完一层，点它写下结论：排除，还是证实。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · 旧的还是别处来的 ───────────── */

const Which = () => (
  <Frame slideId="which" eyebrow="两种长得很像" title="旧的，还是别处来的？" compact>
    <Sorter className="which23" end="分好了：两种修法，互不通用。"
      items={[
        { text: "报了去年的课程价格", box: "own", why: "价格本来就是自家的，只是过期。换文件。", hint: "这个价格是谁家的？" },
        { text: "提到周末线下班的教室", box: "else", why: "这个 Project 没有线下班，是别处的事串进来。清记忆、拆 Project。", hint: "这个 Project 里本来有线下班吗？" },
        { text: "引用了已经停用的退款规定", box: "own", why: "规定是自家的，旧了。换文件。", hint: "这条规定本来是谁家的？" },
        { text: "讲到另一个校区的开课时间", box: "else", why: "不属于这个 Project，是别处来的。", hint: "这个 Project 管的是哪个校区？" }
      ]}
      boxes={[{ id: "own", name: "自家旧的", note: "换文件", tint: "sky" }, { id: "else", name: "别处来的", note: "清记忆，拆 Project", tint: "bubblegum" }]} />
  </Frame>
);

/* ───────────── 9 · 三个看着积极的动作 ───────────── */

const TRIES = [
  { k: "换更强的模型", r: "字看得更清楚了，价格还是 4,800", m: "资料没变" },
  { k: "加一句“务必使用最新数据”", r: "资料里没有新数据，这句没有东西可指", m: "叮嘱" },
  { k: "让 Claude 自己查原因", r: "它给了个听着合理的猜测，要你自己打开看", m: "自查" },
  { k: "四层都查过，任务本身更难", r: "这时才轮到：先调高 effort，不够再换档位", m: "最后一步" }
];

function Fake() {
  const step = useStep("fake");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [-1, 0, 3, 1, 2, 2][Math.min(step, 5)] : -1);
  const ok = at === 3;
  return (
    <Frame slideId="fake" eyebrow="看着很努力" title="这三个动作，对症吗？" compact>
      <div className="b-cols r fake23">
        <div className={`board23${ok ? " ok" : ""}`}>
          {ok ? <div className="ticks23">{LAYERS.map((l) => <span key={l.k} className={`tint-${l.tint}`}>{l.k} ✓</span>)}</div> : <div className="price23"><b>价目表（去年）</b><p>标准班 4,800 元</p></div>}
          <p role="status" key={at}>{at < 0 ? "配置变差了，先别急着做点什么" : TRIES[at].r}</p>
        </div>
        <div className="b-stack try23" role="group" aria-label="四种做法">{TRIES.map((t, i) => <button key={t.k} type="button" aria-pressed={i === at} className={i === at ? (i === 3 ? "on ok" : "on") : ""} onClick={() => setMine(i)}><strong>{t.k}</strong><span>{t.m}</span></button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · 提问 ───────────── */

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

/* ───────────── 11 · 错项 + 英文题 ───────────── */

const RECAP = [
  { k: "重新上传知识文件", why: "知识没动过，传多少遍都是老样子", at: 0 },
  { k: "清空项目记忆", why: "两句写在指令里，记忆里没有它们", at: 1 },
  { k: "再加第三句", why: "又多一个人吵架，哪句优先更说不清", at: 1 }
];

const PICKS = [
  { en: "Rewrite the instructions to say: \"Be more careful with every clause.\"", zh: "把指令改成“每条条款都要更仔细”。", ok: false, at: 4, why: "配置没变，叮嘱没有东西可指。" },
  { en: "Raise the effort setting, then compare the new answer with the old one on the same contract.", zh: "把 effort 调高，用同一份合同比新旧回答。", ok: true, at: 5, why: "配置排除了，先加功夫，再并排比。" },
  { en: "Clear the Project's memory and ask again.", zh: "清空项目记忆，再问一遍。", ok: false, at: 4, why: "四层都查过，记忆不是原因。" },
  { en: "Ask Claude which setting changed and do what it says.", zh: "问 Claude 哪项设置变了，照它说的做。", ok: false, at: 4, why: "它看不到配置历史，只能猜。" }
];

function Exam() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const clue = !isClassroom || step >= 3 ? "clue on" : "clue";
  if (isClassroom && step < 2) {
    return (
      <Frame slideId="exam" eyebrow="先回头看错项" title="它碰到原因了吗？" compact>
        <div className="b-three recap23">{RECAP.map((r) => <div key={r.k} className={show(step, r.at)}><s>{r.k}</s><p>{r.why}</p></div>)}</div>
      </Frame>
    );
  }
  return (
    <Frame slideId="exam" eyebrow="一道英文题，慢慢做" title="配置查完了，然后呢？" compact>
      <div className="exam23">
        <div className="stem23">
          <p>A Project reviews 40-page supplier contracts. Its answers are accurate and current, but lately they miss how clauses on <span className={clue}>different pages</span> affect each other. The instructions, knowledge, Skills and memory were all checked, and <span className={clue}>nothing has changed</span> in the setup. What is the best <span className={clue}>next step</span>?</p>
          <small>一个 Project 审四十页的供应商合同，答案准确也是最新的，最近却漏掉不同页条款之间的影响。指令、知识、Skill、记忆都查过，配置没有任何变动。最好的下一步是什么？</small>
        </div>
        <div className="picks23" role="group" aria-label="四个选项">{PICKS.map((o, i) => {
          const on = mine.includes(i) || (isClassroom && step >= o.at);
          return <button key={o.en} type="button" aria-pressed={on} className={on ? (o.ok ? "ok" : "no") : ""} onClick={() => setMine([...new Set([...mine, i])])}><b>{"ABCD"[i]}</b><span>{o.en}<small>{o.zh}</small></span>{on && <em>{o.why}</em>}</button>;
        })}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 12 · 一次只动一处 ───────────── */

const TICKS = [{ k: "改指令", r: "还是去年的价格", hit: false }, { k: "换文件", r: "好了，是它起的作用", hit: true }, { k: "删 Skill", r: "没有变化", hit: false }];

function One() {
  const step = useStep("one");
  const { isClassroom } = useLesson();
  const [mode, setMode] = useState<"all" | "one" | null>(null);
  const [last, setLast] = useState<number | null>(null);
  const m = mode ?? (isClassroom && step >= 1 ? "one" : "all");
  const say = m === "all" ? "三处一起改，答案好了。可是哪一处起了作用？说不清。" : last === null ? "一处一处点，每点一次就问一遍" : TICKS[last].r;
  return (
    <Frame slideId="one" eyebrow="找到嫌疑以后" title="手别太快" compact>
      <div className="b-cols r top one23">
        <div>
          <Switch label="改法" value={m} onChange={(v) => { setMode(v); setLast(null); }} options={[{ id: "all", text: "一起改" }, { id: "one", text: "一次一处" }] as { id: "all" | "one"; text: string }[]} />
          <div className="tickets23" role="group" aria-label="三处改动">{TICKS.map((t, i) => <button key={t.k} type="button" disabled={m === "all"} className={m === "all" ? "all" : last === i ? (t.hit ? "on hit" : "on") : ""} onClick={() => setLast(i)}>{t.k}</button>)}</div>
          <p className="say23" role="status">{say}</p>
        </div>
        <div className="after23">
          <div className={`pair23 ${show(step, 2)}`}><div><b>改之前</b><p>标准班 4,800 元</p></div><div><b>改之后</b><p>标准班 5,200 元</p></div><small>同一个问题，前后并排</small></div>
          <p className={`chip23 ${show(step, 3)}`}>验证开新对话，旧对话里看到的可能还是老样子</p>
          <div className={`log23 ${show(step, 4)}`}><b>Project 说明里留一笔</b><p>删除旧版课程介绍 · 原因：学员问到补课</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 13 · 预防 ───────────── */

const CARD = [{ k: "负责人", v: "写上一个名字" }, { k: "节奏", v: "每月按四层翻一遍" }, { k: "换文件", v: "新版放进去，旧版当场拿走" }, { k: "改指令", v: "旁边写日期和原因" }];

const Keep = () => {
  const step = useStep("keep");
  return (
    <Frame slideId="keep" eyebrow="别等变差才看" title="一张 Project 档案卡" compact>
      <div className="b-cols keep23">
        <div className="card23">{CARD.map((c, i) => <div key={c.k} className={show(step, i)}><b>{c.k}</b><span>{c.v}</span></div>)}</div>
        <At slide="keep" at={4}><p className="b-small">哪些该退役？</p>
          <Judge yes="该退役" no="留着" items={[
            { say: "课停开了，没人负责，也没人再问", truth: true, why: "没人用也没人管，旧答案只会误导人。归档或删掉。" },
            { say: "每周都有人问，指令半年没人看过", truth: false, why: "还在用，该做的是翻一遍，不用退役。" },
            { say: "政策刚改过，咨询每天还在用", truth: false, why: "还在用，把旧文件换掉就行。" }
          ]} /></At>
      </div>
    </Frame>
  );
};

/* ───────────── 14 · 补课那一句 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  // 0 看清问题 · 1 指令查过 · 2 知识打开 · 3 删掉旧的 · 4 复测 · 5 补一行
  const at = Math.max(mine, isClassroom ? Math.min(step, 5) : 0);
  const rows = [
    { k: "指令", t: "coral", s: at > 0 ? "没提补课，没打架" : "打开" }, { k: "知识", t: "sky", s: at > 2 ? "旧的拿掉了" : at > 1 ? "两份课程介绍" : at === 1 ? "打开" : "等一下" },
    { k: "Skill", t: "mint", s: at > 2 ? "不用查" : "还没到" }, { k: "记忆", t: "bubblegum", s: at > 2 ? "不用查" : "还没到" }
  ];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="哪来的免费补课？" compact>
      <div className="b-cols look23">
        <div className="b-stack drawers23">
          {rows.map((r, i) => (
            <button key={r.k} type="button" disabled={i > 1 || (i === 0 ? at > 0 : at !== 1)} className={`tint-${r.t}${i === 0 && at > 0 ? " clean" : ""}${i === 1 && at === 1 ? " now" : ""}${i === 1 && at > 1 ? " full" : ""}${i > 1 && at > 2 ? " skip" : ""}`} onClick={() => setMine(i === 0 ? 1 : 2)}><strong>{["第一层", "第二层", "第三层", "第四层"][i]} · {r.k}</strong><span>{r.s}</span></button>
          ))}
          {at > 1 && <div className="files23"><i>课程介绍</i><button type="button" disabled={at > 2} className={at > 2 ? "gone" : ""} onClick={() => setMine(3)}>课程介绍（旧）<b>{at > 2 ? "删了" : "删掉它"}</b></button></div>}
        </div>
        <div className="b-stack talk23">
          <p className="b-me">报名之后，可以补课吗？</p>
          <p className={`b-ai old${at > 3 ? " struck" : ""}`}>可以，含一次免费补课。</p>
          {at === 3 && <button type="button" className="run-btn retest23" onClick={() => setMine(4)}>新开对话，原话再问</button>}
          {at > 3 && <><p className="b-me">报名之后，可以补课吗？</p><p className="b-ai new">现在的课程，不含免费补课。</p></>}
          {at === 4 && <button type="button" className="run-btn note-btn23" onClick={() => setMine(5)}>在说明里补一行</button>}
          {at > 4 && <p className="note23">说明：换课程介绍时，旧版同时删。</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 15 · 三个病人 ───────────── */

const SICK = ["报销问答：出差餐补，答的比现行标准低", "例会纪要：三块变成了五块，没人说过要改", "初一语文教案：冒出“高三冲刺”"];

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
      { say: "出事了？重写指令！", title: "先排除，再动手", fix: "咨询那次，指令一个字没错，错的是旧文件。四层看一遍，花不了几分钟。", tint: "coral" },
      { say: "改好了，不用再问了", title: "同一个问题，再问一遍", fix: "前后并排放着看，才知道是真修好了，还是碰巧答对。", tint: "sky" },
      { say: "找到一个，就收工", title: "坏掉的几句，都问一遍", fix: "旧文件删了，价格对了，线下班那句可能还在记忆里。", tint: "mint" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "How can I create and manage projects?", href: "https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects", length: "10 分钟" }} title="先分类，再一层层看"
    keeps={[
      { big: "哪种差？", text: "头一回、聊久了，还是突然掉", tint: "sunshine" },
      { big: "四层", text: "指令、知识、Skill、记忆", tint: "sky" },
      { big: "动一处", text: "改完，同一句话再问一遍", tint: "mint" }
    ]}
    next="它做得了。可是，该给它做吗？"
    watch={{ title: "Troubleshooting skills", why: "Skill 叫不动、互相打架怎么查。画面是写代码的工具，思路一样。", href: "https://www.youtube.com/watch?v=YBa1cwaG7is", length: "3 分 37 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>一张<br />学员截图</>} lead="别急着改，先看是哪一层" orbit={["改指令？", "换模型？", "谁动过？", "先别动"]} art={<CoverArt />} />,
  <Kinds />, <Instr />, <Know />, <Skill />, <Memory />, <Order />, <Which />, <Fake />, <Check />, <Exam />, <One />, <Keep />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
