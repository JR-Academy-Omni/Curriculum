import { useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, Slide, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 30 · 别在知识以外丢分. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WelcomeSlide = () => (
  <Cover title={<>谢谢你，<br />走到这里</>} lead="今天只做一件事，不因为知识以外的原因丢分。" chips={["考前清单", "再填一次七格"]}
    orbit={[{ text: "还能改期吗？" }, { text: "名字对得上？" }, { text: "设备测了没" }, { text: "早点睡" }, { text: "第几次？" }, { text: "加油" }]}>
    <div className="hero30"><strong>30<small>天</small></strong><p>每天 15 分钟，一天一天坐下来的</p><div aria-hidden>{Array.from({ length: 30 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 45}ms` }} className="pop"><Icon name="check" /></i>)}</div></div></Cover>
);

/* ───────────── booking ───────────── */

function BookingSlide() {
  const step = useStep("booking");
  const [site, setSite] = useState(0);
  const [h, setH] = useState(24);
  const ok = h >= (site ? 48 : 1);
  return (
    <Frame slideId="booking" eyebrow="讲解 · 约考和改期" title="现在，还来得及改吗？">
      <Pills label="在哪儿考" value={site} onPick={setSite} options={[{ id: 0, text: "线上监考" }, { id: 1, text: "考场" }]} />
      <div className={`gate30 ${ok ? "ok" : "bad"}`} aria-live="polite"><Icon name={ok ? "check" : "lock"} /><b key={String(ok)} className="pop">{ok ? "还能改期" : "来不及了，考试费作废"}</b><span>{site ? "考场，最晚考前 48 小时" : "线上，最晚考前 1 小时"}</span></div>
      <Slide label={h ? `离考试，还有 ${h} 小时` : "离考试，不到 1 小时"} min={0} max={72} value={h} onChange={setH} ends={["马上开考", "还有三天"]} />
      <p className={`foot-line ${show(step, 2)}`}>缺考，或者迟到太久，也一样作废</p>
    </Frame>
  );
}

/* ───────────── names ───────────── */

const NAME30: { a: string; b: string; say: string; ok?: boolean }[] = [{ a: "Wei Zhang", b: "Zhang Wei", say: "姓和名，顺序反了" }, { a: "David Chen", b: "Chen Dawei", say: "英文名，对不上拼音" }, { a: "Li Na", b: "Li Mei Na", say: "少写了中间名" }, { a: "Xiaoming Wang", b: "Xiaoming Wang", say: "一模一样，进得去", ok: true }];
function NamesSlide() {
  const step = useStep("names");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  const told = isClassroom && Number.isFinite(step) && step >= 1 ? 3 : 0;
  return (
    <Frame slideId="names" eyebrow="讲解 · 证件" title="名字，要一模一样">
      <div className="names30">{NAME30.map((n, i) => { const o = open.includes(i) || i < told; return <button key={n.a} type="button" aria-expanded={o} className={o ? (n.ok ? "ok" : "bad") : ""} onClick={() => setOpen(open.includes(i) ? open : [...open, i])}><p><small>报名写的</small><b>{n.a}</b></p><p><small>证件上的</small><b>{n.b}</b></p><span>{o ? <><Icon name={n.ok ? "check" : "cross"} />{n.say}</> : "进得去吗？"}</span></button>; })}</div>
      <div className={`three fix30 ${show(step, 2)}`}><p><b>约考之前</b>考试资料里，自己改一次</p><p><b>确认以后</b>锁定了，写信给认证支持</p><p><b>去考场考</b>至少提前 24 小时改好</p></div>
    </Frame>
  );
}

/* ───────────── room ───────────── */

const ROOM30: { icon: IconName; t: string; fix: string }[] = [{ icon: "server", t: "公司电脑", fix: "换个人电脑，安全软件会拦" }, { icon: "team", t: "家人会进来", fix: "提前说好，考试时别进" }, { icon: "clock", t: "系统更新", fix: "前一晚就装完" }, { icon: "doc", t: "桌上的笔记", fix: "收走，桌面清空" }, { icon: "chat", t: "开着的程序和消息", fix: "全部关掉" }, { icon: "eye", t: "摄像头、麦克风、网络", fix: "用同一台电脑，提前测" }];
function RoomSlide() {
  const step = useStep("room");
  const { isClassroom } = useLesson();
  const [done, setDone] = useState<number[]>([]);
  const told = isClassroom && Number.isFinite(step) ? (step >= 2 ? [0, 1, 3, 2, 4] : step >= 1 ? [0, 1, 3] : []) : [];
  const fixed = (i: number) => done.includes(i) || told.includes(i);
  const n = ROOM30.filter((_, i) => fixed(i)).length;
  return (
    <Frame slideId="room" eyebrow="讲解 · 线上监考" title="你的房间，过得了关吗？">
      <div className="room30">{ROOM30.map((r, i) => <button key={r.t} type="button" aria-pressed={fixed(i)} className={fixed(i) ? "ok" : ""} onClick={() => setDone(done.includes(i) ? done : [...done, i])}><Icon name={fixed(i) ? "check" : r.icon} /><b>{r.t}</b><span>{fixed(i) ? r.fix : "点一下，处理它"}</span></button>)}</div>
      <p className="foot-line" aria-live="polite">{n === 6 ? "都收拾好了，提前再做一次系统检测" : at(step, 2) >= 2 ? "开考前要先同意保密协议，不同意就终止，不退费" : `收拾好了 ${n} 样，还有 ${6 - n} 样`}</p>
    </Frame>
  );
}

/* ───────────── day ───────────── */

const TIME30: { t: string; icon: IconName; yes: string; no: string }[] = [{ t: "前一晚", icon: "clock", yes: "看一遍清单，早点睡", no: "熬夜刷题" }, { t: "当天早上", icon: "user", yes: "吃点东西，证件放手边", no: "空着肚子去考两小时" }, { t: "出门或登录", icon: "gate", yes: "提前一点，留出余地", no: "卡着点才出现" }, { t: "开考之前", icon: "key", yes: "默念那五句话", no: "记下考题，传出去" }];
function DaySlide() {
  const step = useStep("day");
  const [i, setI] = useFocus(step, [0, 0, 3][Math.min(at(step, 0), 2)]);
  const t = TIME30[i];
  return (
    <Frame slideId="day" eyebrow="讲解 · 时间线" title="从前一晚，到进考场">
      <div className="line30">{TIME30.map((x, k) => <button key={x.t} type="button" aria-pressed={k === i} className={k === i ? "on" : k < i ? "past" : ""} onClick={() => setI(k)}><Icon name={x.icon} /><b>{x.t}</b></button>)}</div>
      <div className="two yes30" key={i}><div className="ok rise"><small>做</small><b>{t.yes}</b></div><div className="bad rise"><small>别</small><b>{t.no}</b></div></div>
      <div className={`say30 ${i === 3 ? "" : "hid"}`}>{["先看问什么", "圈约束", "划掉干活的", "拿不准，标记", "第 35 题看表"].map((s) => <span key={s}>{s}</span>)}</div>
    </Frame>
  );
}

/* ───────────── after ───────────── */

function AfterSlide() {
  const step = useStep("after");
  const [i, setI] = useFocus(step, at(step, 1) >= 3 ? 1 : 0);
  const [n, setN] = useState(1);
  return (
    <Frame slideId="after" eyebrow="讲解 · 考完以后" title={i ? "没过，路还在" : "过了，记得续"}>
      <Pills label="结果" value={i} onPick={setI} options={[{ id: 0, text: "过了" }, { id: 1, text: "没过" }]} />
      {i ? <div className="fail30 rise"><div><small>第 {n} 次没过，要等</small><strong key={n} className="pop">{[14, 30, 90][n - 1]}<em>天</em></strong></div><ul><li><Icon name="chart" />每个 domain 的答对率，下次就照着补</li><li><Icon name="money" />12 个月里最多考 4 次，每次重新付费</li><li><Icon name="mail" />有异议，14 天内找 Pearson VUE</li></ul></div>
        : <div className="pass30 rise"><div><Icon name="check" /><b>拿到证书</b><span>有效 12 个月</span></div><i aria-hidden>→</i><div className="ok"><Icon name="doc" /><b>到期之前</b><span>复习变化，做免费评估</span></div><i aria-hidden>→</i><div><Icon name="flag" /><b>续上了</b><span>不收费，不监考</span></div></div>}
      {i ? <Slide label={`这是第 ${n} 次没过`} min={1} max={3} value={n} onChange={setN} ends={["第一次", "第三次"]} /> : <p className={`foot-line ${show(step, 2)}`}>走匠人通道的，jiangren.com.au 邮箱别扔，续证还要用</p>}
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="第 40 题，从没见过" practiceId="odd-question"
    question={inLang("你怎么办？", "What do you do?")}
    options={[
      { label: inLang("做能做的，标记，往下走", "Do what you can, mark it, move on"), outcome: "correct" },
      { label: inLang("盯着它，想通为止", "Stay until it makes sense"), outcome: "wrong:stuck" },
      { label: inLang("前面都白学了，赶紧做完", "Everything was wasted, so rush"), outcome: "wrong:panic" }
    ]}
    rightNote="对，它也许根本不计分" retryNote="一道怪题，值多少时间？">
    <div className="odd30"><div aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} className={i === 39 ? "q" : i < 39 ? "past" : ""}>{i === 39 ? "?" : ""}</i>)}</div><p>70 道里，有 <b>10 道</b>不计分，也不会告诉你是哪几道</p></div>
  </CheckPage>
);

/* ───────────── practice ───────────── */

const LIST30: { t: string; fix?: { opts: [string, string][]; right: number } }[] = [
  { t: "前一晚，装完系统更新" },
  { t: "报名写英文名，证件是拼音", fix: { right: 1, opts: [["当天再跟监考说", "对不上，进不了"], ["今天就写信，请求更改", "写给认证支持，越早越好"], ["带上两份证件", "姓名还是对不上"]] } },
  { t: "错题本和清单，整理好了" },
  { t: "考试用公司电脑", fix: { right: 2, opts: [["当天再看能不能跑", "软件被拦住了"], ["请同事帮忙关软件", "网络还是有限制"], ["换个人电脑，先检测", "检测过，心里更有底"]] } },
  { t: "他打算考前半小时才决定改不改", fix: { right: 0, opts: [["想改，现在就改", "来得及，考试费不作废"], ["开考前再说", "晚了，考试费作废"], ["不改，看当天状态", "状态不好，也得考"]] } },
  { t: "证件没过期，带照片" },
  { t: "前一晚，通宵刷五十题", fix: { right: 1, opts: [["再多刷五十题", "困得读不进题"], ["看看清单，早点睡", "第二天，脑子清楚"], ["凌晨起来再看", "觉也没睡好"]] } },
  { t: "考试费已经付好" }
];
const RISK30 = LIST30.flatMap((l, i) => (l.fix ? [i] : []));
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("last-check");
  const [pick, setPick] = useState<number[]>([]);
  const [found, setFound] = useState(false);
  const [fix, setFix] = useState<Record<number, number>>({});
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const two = found || done;
  const check = () => {
    if (!two) {
      if (!pick.length) { setNote("先点出会出事的"); return submit("other"); }
      const extra = pick.find((i) => !LIST30[i].fix);
      if (extra !== undefined) { setNote(`“${LIST30[extra].t}”，其实没问题`); return submit("wrong:extra"); }
      if (pick.length < 4) { setNote(`还差 ${4 - pick.length} 条`); return submit("wrong:miss"); }
      setNote(""); return setFound(true);
    }
    if (RISK30.some((i) => fix[i] === undefined)) { setNote("每一条，都选一个补救"); return submit("other"); }
    const bad = RISK30.filter((i) => fix[i] !== LIST30[i].fix!.right).length;
    if (bad) { setNote(`${bad} 条补救，还不够稳`); return submit("wrong:fix"); }
    submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做 · 小陈后天考，线上监考" title={two ? "四条隐患，怎么补救" : "哪四条，会出事？"} compact>
      {two ? <div className="fixes30 rise">{RISK30.map((i) => { const f = LIST30[i].fix!; const v = done ? f.right : fix[i]; return <div key={i}><b>{LIST30[i].t}</b><p>{f.opts.map(([o], k) => <button key={o} type="button" aria-pressed={v === k} disabled={done} className={v === k ? (done ? "ok" : "on") : ""} onClick={() => { setNote(""); setFix({ ...fix, [i]: k }); }}>{o}</button>)}</p><small key={String(v)} className={v === undefined ? "" : "pop"}>{v === undefined ? "选一个补救" : f.opts[v][1]}</small></div>; })}</div>
        : <div className="list30">{LIST30.map((l, i) => <button key={l.t} type="button" aria-pressed={pick.includes(i)} className={pick.includes(i) ? "on" : ""} onClick={() => { setNote(""); setPick(pick.includes(i) ? pick.filter((x) => x !== i) : [...pick, i]); }}><i aria-hidden>{pick.includes(i) ? "!" : ""}</i><b>{l.t}</b></button>)}</div>}
      <div className="bar">{done ? <p className="done-line pop">小陈可以安心进考场了</p> : note ? <p className="retry-line">{note}</p> : <p>{two ? "都找到了。再给每条选一个补救" : "他的准备单，你替他看一遍"}</p>}{!done && <button type="button" className="run-btn" onClick={check}>检查</button>}</div>
    </Frame>
  );
}

/* ───────────── selfmark ───────────── */

const SELF30 = ["Integration", "Solution Design", "Evaluation", "Governance", "Models & Context", "Dev Productivity", "Stakeholder"];
function SelfmarkSlide() {
  const [v, setV] = useState<(number | undefined)[][]>(SELF30.map(() => [undefined, undefined]));
  const full = v.every((r) => r.every((x) => x !== undefined));
  const sum = (c: number) => v.reduce((s, r) => s + (r[c] ?? 0), 0);
  const up = v.map((r) => (r[1] ?? 0) - (r[0] ?? 0));
  const most = Math.max(...up);
  const d = sum(1) - sum(0);
  return (
    <Frame slideId="selfmark" eyebrow="你来做 · 七格自评" title="和第一天比一比" compact>
      <div className="self30"><div className="head"><b /><small>第一天</small><small>现在</small></div>{SELF30.map((n, i) => <div key={n} className={full && most > 0 && up[i] === most ? "most" : ""}><b>{n}</b>{[0, 1].map((c) => <p key={c} role="group" aria-label={`${n} ${c ? "现在" : "第一天"}`} className={c ? "now" : ""}>{[1, 2, 3, 4, 5].map((k) => <button key={k} type="button" aria-pressed={v[i][c] === k} className={(v[i][c] ?? 0) >= k ? "on" : ""} onClick={() => setV(v.map((r, x) => (x === i ? r.map((y, z) => (z === c ? k : y)) : r)))}>{k}</button>)}</p>)}</div>)}</div>
      <p className="foot-line" aria-live="polite">{full ? `第一天 ${sum(0)} 分，现在 ${sum(1)} 分${d > 0 ? `，涨了 ${d} 分` : d < 0 ? "。更清楚自己哪里不会，也算进步" : "，心里有数就好"}` : "1 分，词都不太懂。3 分，讲着有点虚。5 分，能给同事讲"}</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="去考试吧，把力气留给题目" today="把账号、证件、设备，各核对一遍"
    cards={[{ tone: "sky", name: "进得去", text: "账号能登录，证件名字对得上", icon: "key" }, { tone: "sunshine", name: "坐得稳", text: "设备测过，前一晚睡好", icon: "clock" }, { tone: "mint", name: "考完后", text: "过了记得续，没过看地图", icon: "flag" }]}
    links={[{ href: "https://www.pearsonvue.com/us/en/anthropic.html", title: "Claude 认证考试页 · Pearson VUE", note: "官方页面 · 约 5 分钟，看约考和改期" }, { href: "https://anthropic-partners.skilljar.com/page/faq-certifications", title: "认证常见问题 · Partner Academy", note: "官方页面 · 约 10 分钟，看重考和续证" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <BookingSlide key="booking" />, <NamesSlide key="names" />, <RoomSlide key="room" />, <DaySlide key="day" />, <AfterSlide key="after" />, <CheckSlide key="check" />,
  <PracticeSlide key="practice" />, <SelfmarkSlide key="selfmark" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
