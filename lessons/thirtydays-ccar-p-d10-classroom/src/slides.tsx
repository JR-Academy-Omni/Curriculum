import { type CSSProperties, useEffect, useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 10 · 长时间运行的 agent. One slide per narration section, same ids and order.

const SPOT = [[58, 60, -8], [70, 48, 6], [46, 70, 12], [80, 64, -14], [34, 54, 4], [62, 34, -5], [24, 66, 9], [50, 46, -11], [76, 78, 7], [14, 50, -6], [40, 30, 14], [22, 34, 2], [30, 78, -10], [66, 72, 3], [18, 22, -3], [10, 70, 8]];
/** The desk: the rule you gave at the start, test logs piling up, and what has been tidied. */
const Desk = ({ logs, rule = "desk", book = false, sum = false }: { logs: number; rule?: "desk" | "wall"; book?: boolean; sum?: boolean }) => (
  <div className="desk10">
    <span className={`sticky ${rule}`}>别动配置目录</span>
    {SPOT.slice(0, logs).map(([x, y, r], i) => <i key={i} className="log10" style={{ left: `${x}%`, top: `${y}%`, rotate: `${r}deg` } as CSSProperties}>测试日志</i>)}
    {sum && <span className="sum10 pop">摘要：已迁 41 个，正在做订单模块</span>}
    {book && <span className="book10 pop"><b>进度本</b>完成 41 个<br />下一步：订单</span>}
  </div>
);

const WelcomeSlide = () => (
  <Cover title={<>第三小时，<br />它忘了</>} lead="下课的时候，你能给一个要跑一下午的 agent，写出一页收拾桌子的办法。" chips={["收拾一张桌子", "跑一个下午"]}
    orbit={[{ text: "清" }, { text: "记" }, { text: "压" }, { text: "effort" }, { text: "黄条" }, { text: "进度本" }]}>
    <Desk logs={9} />
  </Cover>
);

/* ───────────── desk ───────────── */

function DeskSlide() {
  const step = useStep("desk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const h = mine ?? (isClassroom ? [0, 1, 3, 3][Math.min(step, 3)] : 0);
  return (
    <Frame slideId="desk" eyebrow="讲解 · 桌子满了" title="你交代的那张黄条呢？">
      <div className="two deskrow"><Desk logs={[0, 4, 10, 16][h]} /><div className="clock10"><p><b>{h}</b>小时</p><Slide label="让它一直干下去" min={0} max={3} value={h} onChange={setMine} ends={["开工", "3 小时"]} /><p className="clock-say" aria-live="polite">{["桌面很干净，规矩看得见", "日志开始往上放了", "黄条快看不见了", "规矩埋住了，它当没这回事"][h]}</p></div></div>
      <p className={`foot-line ${show(step, 3)}`}>换张大桌子，只是晚一点埋上</p>
    </Frame>
  );
}

/* ───────────── tidy ───────────── */

const MOVES = [
  { id: "clear", name: "清", en: "context editing", text: "旧的工具结果，用完收走" }, { id: "note", name: "记", en: "memory tool", text: "进度写进本子，明天还在" },
  { id: "sum", name: "压", en: "compaction", text: "前面的对话，换成一段摘要" }, { id: "wall", name: "贴", en: "system prompt", text: "规矩贴墙上，压缩碰不到" }
];
function TidySlide() {
  const step = useStep("tidy");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const on = mine ?? (isClassroom ? MOVES.slice(0, Math.min(step, 3) + 1).map((m) => m.id) : []);
  return (
    <Frame slideId="tidy" eyebrow="讲解 · 上下文生命周期" title="清、记、压，再把规矩贴墙上">
      <div className="two tidyrow"><Desk logs={on.includes("clear") ? 2 : on.includes("sum") ? 9 : 15} rule={on.includes("wall") ? "wall" : "desk"} book={on.includes("note")} sum={on.includes("sum")} />
        <div className="moves10">{MOVES.map((m) => <button key={m.id} type="button" aria-pressed={on.includes(m.id)} className={on.includes(m.id) ? "on" : ""} onClick={() => setMine(on.includes(m.id) ? on.filter((x) => x !== m.id) : [...on, m.id])}><b>{m.name}</b><span>{m.text}<small>{m.en}</small></span></button>)}</div></div>
    </Frame>
  );
}

/* ───────────── notes ───────────── */

const JOT = [{ t: "已完成：登录、支付、库存", keep: true }, { t: "第 37 次测试的完整输出", keep: false }, { t: "订单模块的测试要联网，先跳过", keep: true }, { t: "读过的 config.ts 全文", keep: false }, { t: "下一步：迁移订单模块", keep: true }, { t: "每一步是怎么想的", keep: false }];
function NotesSlide() {
  const step = useStep("notes");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const inBook = mine ?? (isClassroom ? (step === 0 ? [0, 1, 2, 3, 4, 5] : [0, 2, 4]) : [0, 1, 2, 3, 4, 5]);
  const fat = inBook.filter((i) => !JOT[i].keep).length;
  const lost = [0, 2, 4].some((i) => !inBook.includes(i));
  return (
    <Frame slideId="notes" eyebrow="讲解 · 进度本" title="记得越全，越安全？" tone="night">
      <div className="two notesrow"><div className="jot10">{JOT.map((j, i) => <button key={j.t} type="button" aria-pressed={inBook.includes(i)} className={inBook.includes(i) ? "in" : ""} onClick={() => setMine(inBook.includes(i) ? inBook.filter((x) => x !== i) : [...inBook, i])}><Icon name={inBook.includes(i) ? "check" : "cross"} />{j.t}</button>)}</div>
        <div className="thick10"><span style={{ "--t": inBook.length + fat * 4 } as CSSProperties}><b>进度本</b></span><p aria-live="polite">{fat ? "太厚了，明天光读它就累" : lost ? "薄是薄了，可要紧的没记上" : "三样，一条一句话，刚刚好"}</p></div></div>
    </Frame>
  );
}

/* ───────────── effort ───────────── */

const STEPS10 = [{ t: "拆迁移方案", hard: true }, { t: "改变量名", hard: false }, { t: "跑格式化", hard: false }, { t: "查测试为什么挂", hard: true }, { t: "改下一批文件", hard: false }, { t: "更新进度本", hard: false }];
function EffortSlide() {
  const step = useStep("effort");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean[] | null>(null);
  const high = mine ?? STEPS10.map((s) => (isClassroom && step >= 2 ? true : isClassroom && step === 0 ? false : s.hard));
  const cost = high.reduce((s, h) => s + (h ? 16 : 4), 0);
  const risky = STEPS10.some((s, i) => s.hard && !high[i]);
  const waste = STEPS10.some((s, i) => !s.hard && high[i]);
  return (
    <Frame slideId="effort" eyebrow="讲解 · effort" title="哪几步，值得多想想？">
      <div className="steps10">{STEPS10.map((s, i) => <button key={s.t} type="button" aria-pressed={high[i]} className={high[i] ? "high" : ""} onClick={() => setMine(high.map((h, k) => (k === i ? !h : h)))}><span aria-hidden><i /></span><b>{s.t}</b><small>{high[i] ? "多想想" : "轻一点"}</small></button>)}</div>
      <div className="bill10"><span>花掉的</span><i><em style={{ width: `${cost}%` }} /></i></div>
      <div className="bar"><p aria-live="polite">{risky ? "方案和找原因都没细想，容易白干" : waste ? "改个变量名也要沉思，太贵了" : "力气都花在刀刃上"}</p><button type="button" className="run-btn" onClick={() => setMine(STEPS10.map((s) => (waste ? s.hard : true)))}>{waste ? "只在难的地方多想" : "每一步都开到最高"}</button></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="前半段，直接砍掉" practiceId="cut-history"
    question={inLang("它把干完的活又干了一遍，为什么？", "It repeated finished work. Why?")}
    options={[
      { label: inLang("没留记录就砍了，它不知道干过什么", "History was cut with no record kept"), outcome: "correct" },
      { label: inLang("砍得太少，桌子还是太满", "Too little was cut"), outcome: "wrong:small" },
      { label: inLang("effort 太低，它没用心想", "The effort level was too low"), outcome: "wrong:effort" }
    ]}
    rightNote="对，先留下进度，再清旧的" retryNote="砍掉的那半段里，有什么？">
    <div className="cut10"><span className="gone">迁完了登录</span><span className="gone">迁完了支付</span><i aria-hidden /><span>正在迁库存……</span></div><p className="quote">“先把登录迁了吧！”</p>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const PAGE = [{ t: "规矩", text: "写进 system prompt", icon: "lock" }, { t: "进度", text: "每完成一个，本子记一行", icon: "doc" }, { t: "草稿", text: "测试输出，用完清掉", icon: "box" }, { t: "快满了", text: "压一次，写明下一步", icon: "clock" }, { t: "力气", text: "方案和诊断多想，修改轻一点", icon: "bolt" }];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [-1, 0, 2, 3, 4][Math.min(step, 4)] : 4);
  const has = (i: number) => i <= now;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一页纸，管三个小时" compact>
      <div className="demo10"><div className="page10">{PAGE.map((p, i) => <button key={p.t} type="button" aria-pressed={has(i)} className={has(i) ? "on" : ""} onClick={() => pick(i)}><Icon name={p.icon} /><b>{p.t}</b><span>{has(i) ? p.text : "……"}</span></button>)}</div>
        <div><Desk logs={has(2) ? 2 : 13} rule={has(0) ? "wall" : "desk"} book={has(1)} sum={has(3)} /><p className="demo10-say" aria-live="polite">{now < 0 ? "什么都没安排，三小时后就这样" : now < 2 ? "规矩看得见了，桌面还乱" : now < 4 ? "桌面清爽，随时知道做到哪儿" : "三小时，和第一分钟一样清醒"}</p></div></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const PLAN = [
  { id: "rule", ask: "写作要求放哪儿？", options: ["开场说一遍就行", "写进 system prompt", "等写的时候再说"], ok: 1, fail: ["写作要求被压没了", "", "它按自己的意思开写了"], when: 2 },
  { id: "clear", ask: "读过的报告原文？", options: ["摘完要点就清掉", "全留着，万一用得上", "换个大窗口"], ok: 0, fail: ["", "第 22 份，桌子满了", "第 40 份，还是满了"], when: 1 },
  { id: "note", ask: "每份的要点存哪儿？", options: ["留在对话里", "整份抄进记忆", "记进本子，一份几行"], ok: 2, fail: ["要写了，要点找不着", "本子比报告还厚", ""], when: 3 },
  { id: "effort", ask: "哪一步多想想？", options: ["每一步都多想", "最后综合的时候", "每一步都少想"], ok: 1, fail: ["账单翻了几倍，还没写完", "", "分析写得像目录"], when: 4 }
];
const HOURS = ["开工", "读到 22 份", "压缩一次", "读完 60 份", "写出分析"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("run-afternoon");
  const [pick, setPick] = useState<Record<string, number>>({});
  const [pos, setPos] = useState(-1);
  const [stop, setStop] = useState<(typeof PLAN)[number] | null>(null);
  const done = outcome === "correct" || revealed;
  const running = pos >= 0 && !stop && !done;
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      const hurt = PLAN.find((p) => p.when === pos && pick[p.id] !== p.ok);
      if (hurt) { setStop(hurt); submit(`wrong:${hurt.id}`); } else if (pos >= 4) submit("correct"); else setPos(pos + 1);
    }, 650);
    return () => clearTimeout(id);
  }, [running, pos, pick, submit]);
  const run = () => { if (PLAN.some((p) => pick[p.id] === undefined)) return submit("other"); setStop(null); setPos(0); };
  const here = done ? 4 : pos;
  return (
    <Frame slideId="practice" eyebrow="你来做" title="一个下午，读 60 份报告" compact>
      <div className="run10">
        <div className="plan10">{PLAN.map((p) => <div key={p.id} className={stop?.id === p.id ? "hurt" : ""}><p>{p.ask}</p><Pills label={p.ask} value={done ? p.ok : pick[p.id]} disabled={done || running} onPick={(v) => { setPick((x) => ({ ...x, [p.id]: v })); setStop(null); setPos(-1); }} options={p.options.map((o, i) => ({ id: i, text: o, state: done && i === p.ok ? "yes" : stop?.id === p.id && pick[p.id] === i ? "no" : "" }))} /></div>)}</div>
        <div className="trip10"><ol>{HOURS.map((h, i) => <li key={h} className={stop && i === here ? "crash" : i < here || done ? "past" : i === here ? "now" : ""}><i /><b>{h}</b></li>)}</ol>
          <p className={`trip-say ${stop ? "bad" : done ? "good" : ""}`} aria-live="polite">{done ? "分析写完了，60 份都用上了" : stop ? `翻车：${stop.fail[pick[stop.id]]}` : running ? "正在跑……" : "四个都定好，就让它跑"}</p>
          {!done && <button type="button" className="run-btn" disabled={running} onClick={run}>{stop ? "改好了，再跑一次" : "跑起来"}</button>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── stage ───────────── */

const HEAPS = [{ tone: "sky", name: "不会", fix: "回去看那一天" }, { tone: "sunshine", name: "读漏了", fix: "练圈条件" }, { tone: "coral", name: "被带跑了", fix: "练着说出它错在哪" }];
function StageSlide() {
  const step = useStep("stage");
  return (
    <Frame slideId="stage" eyebrow="讲解 · Domain 1–2 阶段测" title="给自己做次体检">
      <div className="two stage10"><div className="test10"><p><b>70</b> 题</p><p><b>120</b> 分钟</p><small>真考的节奏：一题不到 1 分 45 秒</small><ul><li>关掉资料</li><li>按这个速度计时</li><li>先写“我为什么选它”</li></ul></div>
        <div className={`heaps10 ${show(step, 2)}`}>{HEAPS.map((h) => <div key={h.name} className={`tone-${h.tone}`}><b>{h.name}</b><span className={show(step, 3)}>{h.fix}</span></div>)}</div></div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="桌子收拾好了" today="计时做一组前两个领域的题，错题分成三堆"
    cards={[{ tone: "sky", name: "清", text: "旧的工具结果，用完就收", icon: "box" }, { tone: "mint", name: "记", text: "进度和教训，写进本子", icon: "doc" }, { tone: "coral", name: "压", text: "会丢东西，规矩贴墙上", icon: "clock" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/automatic-context-compaction.ipynb", title: "Automatic Context Compaction", note: "官方笔记 · 看 “When NOT to Use Compaction”" }, { href: "https://www.youtube.com/watch?v=T7KqH7kYnE4", title: "The thinking lever", note: "视频 · 21 分钟，专讲 effort 怎么调" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <DeskSlide key="desk" />, <TidySlide key="tidy" />, <NotesSlide key="notes" />, <EffortSlide key="effort" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
