import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverStack, Range, Say, Steps, Switch, toneOf } from "./play";

/** Lets the local click-through check find right and wrong answers; nothing is added to a build. */
const qa = (ok: boolean) => (import.meta.env.DEV ? { "data-a": ok ? "1" : "0" } : {});

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 30 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["30 天", "8 个域", "120 分钟", "70 题"].map((text) => ({ text }))}><CoverStack items={["工具循环", "流式事件", "缓存命中"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">你已经<br />准备好了</h1>
        <p className="lead cover-in">今天不学新东西，<br />只把桌子收拾干净</p>
        <p className={`cover-take ${lift(step, 4)}`}>今天带走：一份<b>打满勾的清单</b></p>
      </div>
    </Frame>
  );
}

/* 考试桌：不能留的点走，电脑和证件要留着 */
const art = (children: ReactNode) => <svg viewBox="0 0 160 120" aria-hidden>{children}</svg>;
const THINGS: { id: string; n: string; keep?: boolean; say: string; icon: ReactNode }[] = [
  { id: "screen", n: "第二块屏幕", say: "第二块屏幕请走，线也拔掉", icon: art(<><rect x="14" y="8" width="132" height="78" rx="9" style={{ fill: "var(--jc-ink)" }} /><rect x="22" y="16" width="116" height="62" rx="4" style={{ fill: "var(--jc-mint)" }} /><rect x="68" y="86" width="24" height="16" style={{ fill: "var(--jc-slate)" }} /><rect x="44" y="100" width="72" height="11" rx="5" style={{ fill: "var(--jc-slate)" }} /></>) },
  { id: "laptop", n: "笔记本电脑", keep: true, say: "这个要留着，考试就在它上面做", icon: art(<><rect x="24" y="10" width="112" height="72" rx="8" style={{ fill: "var(--jc-ink)" }} /><rect x="32" y="18" width="96" height="56" rx="3" style={{ fill: "var(--jc-sky)" }} /><rect x="6" y="84" width="148" height="16" rx="8" style={{ fill: "var(--jc-slate)" }} /></>) },
  { id: "phone", n: "手机", say: "手机放到别的房间", icon: art(<><rect x="50" y="4" width="60" height="112" rx="13" style={{ fill: "var(--jc-ink)" }} /><rect x="57" y="16" width="46" height="84" rx="5" style={{ fill: "var(--jc-sky)" }} /><circle cx="80" cy="108" r="4" style={{ fill: "var(--jc-steel)" }} /></>) },
  { id: "book", n: "书", say: "书也不能在房间里", icon: art(<><rect x="30" y="10" width="100" height="100" rx="9" style={{ fill: "var(--jc-coral)" }} /><rect x="30" y="10" width="18" height="100" rx="6" style={{ fill: "var(--jc-ink)" }} /><rect x="62" y="34" width="52" height="9" rx="4" style={{ fill: "var(--jc-canvas-pure)" }} /><rect x="62" y="54" width="40" height="9" rx="4" style={{ fill: "var(--jc-canvas-pure)" }} /></>) },
  { id: "id", n: "证件", keep: true, say: "这个要留着：政府签发、没过期、带照片", icon: art(<><rect x="16" y="20" width="128" height="82" rx="13" style={{ fill: "var(--jc-sunshine)" }} /><circle cx="52" cy="54" r="15" style={{ fill: "var(--jc-ink)" }} /><rect x="40" y="76" width="26" height="9" rx="4" style={{ fill: "var(--jc-ink)" }} /><rect x="80" y="42" width="48" height="9" rx="4" style={{ fill: "var(--jc-ink)" }} /><rect x="80" y="62" width="48" height="9" rx="4" style={{ fill: "var(--jc-ink)" }} /></>) },
  { id: "note", n: "便签", say: "纸条和笔记，都不能留在桌上", icon: art(<g style={{ transform: "rotate(-7deg)", transformOrigin: "80px 60px" }}><rect x="34" y="12" width="92" height="96" rx="7" style={{ fill: "var(--jc-bubblegum)" }} /><rect x="48" y="34" width="62" height="8" rx="4" style={{ fill: "var(--jc-ink)" }} /><rect x="48" y="54" width="50" height="8" rx="4" style={{ fill: "var(--jc-ink)" }} /><rect x="48" y="74" width="58" height="8" rx="4" style={{ fill: "var(--jc-ink)" }} /></g>) }
];
const GONE = ["phone", "note", "book", "screen"];

function DeskSlide() {
  const step = useStep("desk");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ gone: string[]; say: string } | null>(null);
  const [nudge, setNudge] = useState<{ id: string; n: number } | null>(null);
  const { gone, say } = own ?? { gone: isClassroom ? GONE.slice(0, [0, 1, 3, 4, 4][Math.min(step, 4)]) : [], say: "" };
  const clean = GONE.every((g) => gone.includes(g));
  const tap = (t: (typeof THINGS)[number]) => {
    if (gone.includes(t.id)) return;
    if (t.keep) { setNudge({ id: t.id, n: (nudge?.n ?? 0) + 1 }); setOwn({ gone, say: t.say }); } else setOwn({ gone: [...gone, t.id], say: t.say });
  };
  return (
    <Frame slideId="desk" eyebrow="考试那天，这张桌子" title="不能留的，点走它" compact>
      <div className={`desk ${clean ? "clean" : ""}`}>{THINGS.map((t) => (
        <button key={`${t.id}-${nudge?.id === t.id ? nudge.n : 0}`} type="button" {...qa(!t.keep)} disabled={gone.includes(t.id)} className={`thing ${gone.includes(t.id) ? "gone" : ""} ${nudge?.id === t.id ? "nudge" : ""}`} onClick={() => tap(t)}>
          {t.icon}<b>{t.n}</b>
        </button>
      ))}</div>
      <Say>{clean ? "桌面清空了，只剩电脑和证件，正好" : say || "不能留的，点一下，把它请走"}</Say>
    </Frame>
  );
}

/* 时区：预约写的是 Sydney，人在上海 */
const pad = (n: number) => String(n).padStart(2, "0");

function Face({ h, label, sub, tone }: { h: number; label: string; sub: string; tone: string }) {
  const hand = useRef((h % 12) * 30);
  const goal = (h % 12) * 30;
  hand.current += ((goal - hand.current) % 360 + 540) % 360 - 180;
  const turn = (deg: number): CSSProperties => ({ transform: `rotate(${deg}deg)`, transformOrigin: "120px 120px", transition: "transform .6s var(--jc-ease)" });
  return (
    <div className={`face ${tone}`}>
      <svg viewBox="0 0 240 240" aria-hidden>
        <circle cx="120" cy="120" r="112" className="dial" />
        {[0, 3, 6, 9].map((k) => <text key={k} x={120 + Math.sin((k / 12) * Math.PI * 2) * 86} y={130 - Math.cos((k / 12) * Math.PI * 2) * 86} textAnchor="middle" className="dial-n">{k === 0 ? 12 : k}</text>)}
        <g style={turn(hand.current)}><rect x="114" y="52" width="12" height="74" rx="6" className="hand-h" /></g>
        <g style={turn(0)}><rect x="117" y="28" width="6" height="98" rx="3" className="hand-m" /></g>
        <circle cx="120" cy="120" r="9" className="dial-dot" />
      </svg>
      <b>{pad(h)}:00</b>
      <span>{label}</span>
      <small>{sub}</small>
    </div>
  );
}

function ClockSlide() {
  const step = useStep("clock");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ h: number; late: boolean } | null>(null);
  const taught = [{ h: 10, late: false }, { h: 10, late: false }, { h: 2, late: false }, { h: 10, late: true }, { h: 10, late: true }][Math.min(step, 4)];
  const { h, late } = own ?? (isClassroom ? taught : { h: 10, late: false });
  const sh = (h + 21) % 24;
  return (
    <Frame slideId="clock" eyebrow="预约单上写的是 Sydney" title="你手机上，是几点？" tone="night" compact>
      <div className="clocks">
        <Face h={h} tone="syd" label="预约单：Sydney" sub="AEDT · UTC+11" />
        <div className="diff"><b>差 3 小时</b><span>{h < 3 ? "上海是前一天" : "同一天"}</span></div>
        <Face h={sh} tone={late ? "sh bad" : "sh"} label="你的手机：上海" sub="UTC+8" />
      </div>
      <div className="clock-ctl">
        <Range label="预约在 Sydney 几点" min={0} max={23} step={1} value={h} onChange={(v) => setOwn({ h: v, late })} />
        <Switch on={late} onChange={(v) => setOwn({ h, late: v })}>我看到 {pad(h)}:00，就按上海的 {pad(h)}:00 去登录</Switch>
      </div>
      <Say>{late ? `你在上海 ${pad(h)}:00 登录，那时 Sydney 已经 ${pad((h + 3) % 24)}:00，迟到了 3 小时` : "转一转，看看上海是几点"}</Say>
    </Frame>
  );
}

/* 八域速记：先自己说，再翻 */
const EIGHT = [
  { n: "域 1", name: "Agent 与工作流", line: "固定用 workflow，必做 hook" },
  { n: "域 2", name: "应用与集成", line: "看终止事件，看 stop_reason" },
  { n: "域 3", name: "Claude Code", line: "模式选够用里最小的" },
  { n: "域 4", name: "评估与调试", line: "评审先和人对齐" },
  { n: "域 5", name: "模型选型与优化", line: "会变的放后面，升级先跑回归" },
  { n: "域 6", name: "Prompt 与上下文", line: "先裁再压，没有就说没有" },
  { n: "域 7", name: "安全", line: "外来内容只是数据，key 放服务端" },
  { n: "域 8", name: "工具与 MCP", line: "选错工具先改描述" }
];

function EightSlide() {
  const { isOpen, toggle } = useOpened("eight");
  const lit = EIGHT.filter((_, i) => isOpen(String(i), Math.floor(i / 2) + 1)).length;
  return (
    <Frame slideId="eight" eyebrow="先自己说一句，再翻" title="八个域，一句话" compact>
      <div className="eights">{EIGHT.map((c, i) => {
        const open = isOpen(String(i), Math.floor(i / 2) + 1);
        return (
          <button key={c.n} type="button" className={`eight ${open ? "open" : ""}`} aria-pressed={open} onClick={() => toggle(String(i))}>
            <span className="eight-face eight-front"><b>{c.n}</b><span>{c.name}</span><i>先说，再翻</i></span>
            <span className={`eight-face eight-back g-${toneOf(i)}`}><small>{c.n}</small><b>{c.line}</b></span>
          </button>
        );
      })}</div>
      <Say>{lit === 8 ? "八张都亮了，读到不看屏幕也说得出来" : `亮了 ${lit} / 8`}</Say>
    </Frame>
  );
}

/* 进了考场：三步排除 */
const ROOM = [
  { id: "A", en: "Plan a quarterly program that retrains staff on the tone guidelines.", zh: "做一个季度计划，培训员工语气规范。" },
  { id: "B", en: "Send a sample of employee questions to a public prototype tool to compare tones.", zh: "把一批员工的问题发到公开的原型工具上比较语气。" },
  { id: "C", en: "Rewrite the system prompt with stricter adjectives about tone.", zh: "重写 system prompt，加更严格的语气形容词。" },
  { id: "D", en: "Check whether the model alias now points to a newer version, then pin the exact model ID.", zh: "查模型简称是否指向了新版本，然后锁定具体的模型 ID。" }
];
const TARGET = ["A", "B", "D"];
const MISS: Record<string, string> = {
  A: "A 是长期计划，题目问的是先做什么。",
  B: "B 违反了“不能离开公司云账号”。",
  C: "C 在修症状。没人改过 prompt，别从这里下手。",
  D: "D 没跑题，也没违反约束。第三步才轮到它。"
};
const STEPS3 = ["划掉没回答问题的", "划掉违反约束的", "剩下两个，选修根因的"];

function RoomSlide() {
  const step = useStep("room");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ struck: string[]; done: boolean; say: string } | null>(null);
  const taughtN = isClassroom ? Math.min(Math.max(step - 1, 0), 3) : 0;
  const { struck, done, say } = own ?? { struck: TARGET.slice(0, Math.min(taughtN, 2)), done: taughtN >= 3, say: "" };
  const stage = done ? 3 : struck.length;
  const tap = (id: string) => {
    if (done || struck.includes(id)) return;
    if (id !== TARGET[stage]) { setOwn({ struck, done, say: MISS[id] }); return; }
    if (stage === 2) setOwn({ struck, done: true, say: "" }); else setOwn({ struck: [...struck, id], done, say: "" });
  };
  return (
    <Frame slideId="room" eyebrow="三步排除，不靠运气" title="先读题干，再划选项" tone="night" compact>
      <p className="stem">An internal HR assistant started replying in a much more casual tone last week. Nobody edited its prompt, but the vendor released a new model version around the same time. Employee questions must stay inside the company's own cloud account. What should the team do first?</p>
      <div className="steps3">{STEPS3.map((t, i) => <span key={t} className={i === stage ? "now" : i < stage ? "past" : ""}><i>{i + 1}</i>{t}</span>)}</div>
      <div className="room-opts">{ROOM.map((o) => (
        <button key={o.id} type="button" {...qa(o.id === TARGET[stage])} disabled={struck.includes(o.id)} className={`ropt ${struck.includes(o.id) ? "struck" : ""} ${done && o.id === "D" ? "pick" : ""}`} onClick={() => tap(o.id)}>
          <b>{o.id}</b><span>{o.en}</span>
        </button>
      ))}</div>
      <Say>{done ? "选 D：它在查根因，没有一步靠运气" : say || STEPS3[stage]}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="第 40 题，四分钟" compact>
      <ExamQuestion practiceId="stuck"
        en="On question 40 you have already spent four minutes and are still choosing between two options. What is the best move?"
        zh="第 40 题，你已经花了四分钟，还在两个选项之间犹豫。最好怎么做？"
        options={[
          { en: "Keep working on it until you are sure, since every question is worth the same.", zh: "一直想到有把握为止，每道题分值一样。", outcome: "wrong:stay" },
          { en: "Pick the option that looks more like a fix for the root cause, flag it, and move on.", zh: "选更像修根因的那个，标记，往下走。", outcome: "correct" },
          { en: "Leave it blank for now and go back to it when the time is nearly up.", zh: "先空着不选，快没时间的时候再说。", outcome: "wrong:blank" },
          { en: "Go back and recheck your earlier answers first, then return to this one.", zh: "先回去检查前面的答案，再回来做这道。", outcome: "wrong:change" }
        ]} />
    </Frame>
  );
}

/* 考前两天的晚上，一项一项打勾 */
const TICKS = [
  { t: "预约：日期、时间、时区", s: "Go to my Pearson account 里看" },
  { t: "护照姓名，和考试资料一致", s: "一个字母一个字母地比" },
  { t: "电脑：考试那台，跑系统检测", s: "同一个网络" },
  { t: "房间：桌面清空", s: "手机放别的房间，第二块屏幕拔线" },
  { t: "复盘表：只看判断错的题", s: "不学新东西" },
  { t: "关电脑，睡觉", s: "今晚到这里就够了" }
];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const n = isClassroom ? [0, 1, 2, 3, 4, 6][Math.min(step, 5)] : 0;
  const ticks = own ?? TICKS.map((_, i) => i < n);
  const all = ticks.every(Boolean);
  return (
    <Frame slideId="demo" eyebrow="考前两天，晚上" title="跟我打一遍勾" tone="night" compact>
      <div className="tickrows">{TICKS.map((x, i) => (
        <button key={x.t} type="button" className={`tickrow ${ticks[i] ? "on" : ""}`} aria-pressed={ticks[i]} onClick={() => setOwn(ticks.map((v, j) => (j === i ? !v : v)))}>
          <i>{ticks[i] ? "✓" : ""}</i><b>{x.t}</b><span>{x.s}</span>
        </button>
      ))}</div>
      <Say>{all ? "六项都亮了，晚安" : `${ticks.filter(Boolean).length} / 6`}</Say>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="checklist" title="你的考前清单" file="CCDV-F Day 30 · 考前清单"
    teacher={["线上监考，或者去考场，按你预约的来", "预约的日期、时间和时区；证件姓名；线上的电脑和房间，或者考场的路线", "只看复盘表和速查，睡够", "不说题目，群里回忆也不行", "三十天都走完了，进去，稳稳地做"]}
    foot="考前两天晚上，拿出来打勾"
    steps={[
      { kind: "pick", label: "我的考试", ask: "你预约的是线上监考，还是去考场？", hint: "选你预约的那个", options: [{ text: "线上监考" }, { text: "去考场" }] },
      { kind: "multi", label: "要核对的", ask: "考前，要核对哪几样？", outcome: "wrong:check", hint: "哪些会让你进不了考场？", keep: "预约时区、证件姓名，线上的电脑和房间或考场路线", options: [{ text: "预约的日期、时间和时区", ok: true }, { text: "证件有效，姓名和报名一致", ok: true }, { text: "线上：电脑和房间；考场：路线", ok: true }, { text: "再学一个没学过的新主题", ok: false }, { text: "找人要几道题看看", ok: false }] },
      { kind: "pick", label: "最后两天", ask: "最后两天，做什么？", outcome: "wrong:last", hint: "想想复盘表和速查", options: [{ text: "连着做三套整卷", ok: false }, { text: "只看复盘表和速查，睡够", ok: true }, { text: "把没学过的主题赶一遍", ok: false }] },
      { kind: "pick", label: "考完以后", ask: "考完，同事问你题目是什么，怎么回？", outcome: "wrong:share", hint: "开考前，你接受了什么？", options: [{ text: "只私下说个大意", ok: false }, { text: "只说做错的那几道", ok: false }, { text: "不说题目，群里回忆也不行", ok: true }] },
      { kind: "write", label: "给自己一句话", ask: "给考试那天的自己，写一句话", like: "比如：三十天都走完了，进去，稳稳地做", hint: "写一句你想对自己说的", min: 6 }
    ]} />
);

/* 两条路：通过 / 没通过 */
function AfterSlide() {
  const step = useStep("after");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<"pass" | "fail" | null>(null);
  const [month, setMonth] = useState(10);
  useEffect(() => setOwn(null), [step]);
  const way = own ?? (isClassroom ? (step <= 0 ? null : step <= 2 ? "pass" : "fail") : null);
  return (
    <Frame slideId="after" eyebrow="考完那一刻" title="点一条路，看接下来" tone="night" compact>
      <div className="ways">
        <button type="button" className={`way g-mint ${way === "pass" ? "on" : ""}`} aria-pressed={way === "pass"} onClick={() => setOwn("pass")}>通过了</button>
        <button type="button" className={`way g-sunshine ${way === "fail" ? "on" : ""}`} aria-pressed={way === "fail"} onClick={() => setOwn("fail")}>没通过</button>
      </div>
      {way === null && <p className="way-wait">两条路，都有下一步</p>}
      {way === "pass" && (
        <div className="path rise" key="pass">
          <p className="path-head">证书 12 个月有效，点一个月，把提醒记在那里</p>
          <div className="months">{Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <button key={m} type="button" className={`mon ${m === month ? "mark" : ""} ${m === 12 ? "end" : ""}`} onClick={() => setMonth(m)}><b>{m}</b><small>{m === month ? "提醒" : m === 12 ? "到期" : ""}</small></button>
          ))}</div>
          <p className="path-line"><b>到期前</b>回 Partner Academy，做一次免费、不监考的评估，就能续</p>
          <p className="path-line warn"><b>过期了</b>要全价重考</p>
        </div>
      )}
      {way === "fail" && (
        <div className="path rise" key="fail">
          <p className="path-head">成绩单上有各个域的百分比，那就是补强清单</p>
          <div className="waits">
            <div><small>第一次没过</small><b>等 14 天</b><span>补最弱的两个域</span></div>
            <div><small>第二次没过</small><b>等 30 天</b></div>
            <div><small>第三次没过</small><b>等 90 天</b></div>
          </div>
          <p className="path-line warn"><b>12 个月内</b>最多考 4 次，每次重新付费</p>
        </div>
      )}
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["先核对", "三步排", "不外传"]} links={[
    { name: "Claude 认证考试页", from: "Pearson VUE", note: "5 分钟，看约考和改期", url: "https://www.pearsonvue.com/us/en/anthropic.html" },
    { name: "认证常见问题", from: "Anthropic Partner Academy", note: "10 分钟，看和今天有关的几条", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <DeskSlide key="desk" />, <ClockSlide key="clock" />, <EightSlide key="eight" />, <RoomSlide key="room" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice, <AfterSlide key="after" />,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
