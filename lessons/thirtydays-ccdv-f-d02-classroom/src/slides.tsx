import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, ExamQuestion, WrapSlide, teacherReply, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { DAY, EMAILS, MOCK_A, MOCK_B, STATIONS } from "./content";
import { Frame, lift, show, usePractice, useTypewriter } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { Sorter, Stage, Switch, Tabs } from "./play";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = ["公司域名邮箱", "Register", "Pearson", "姓名一致", "改期时限", "720"].map((text) => ({ text }));

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow="开场 · 第 2 天，共 30 天"
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className="cover-door float"><Door open /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">报名有道门<br />先把它推开</h1>
        <p className="lead cover-in">小林学到第三周，<br />才想起来要报名</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一页<b>报名清单</b></p>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · gate：拿邮箱敲门 ───────────── */

function Door({ open, knock = 0 }: { open: boolean; knock?: number }) {
  return (
    <div className={`door ${open ? "open" : ""}`}>
      <div className="door-room"><b>Partner<br />Academy</b></div>
      <div className={`door-leaf ${!open && knock ? "shake" : ""}`} key={open ? "open" : knock}><span className="door-panel" /><span className="door-panel" /><i /></div>
    </div>
  );
}

function GateSlide() {
  const step = useStep("gate");
  const { isClassroom } = useLesson();
  const [tried, setTried] = useState<string | null>(null);
  const [knock, setKnock] = useState(0);
  const said = isClassroom && tried === null ? (step >= 2 ? "company" : step >= 1 ? "outlook" : null) : tried;
  const email = EMAILS.find((e) => e.id === said);
  return (
    <Frame slideId="gate" eyebrow="报名第一关" title="拿邮箱敲敲门，看哪个能开" compact>
      <div className="gate">
        <div className="gate-keys">
          {EMAILS.map((e) => (
            <button key={e.id} type="button" className={`mail-key ${said === e.id ? (e.opens ? "yes" : "no") : ""}`} onClick={() => { setTried(e.id); setKnock((n) => n + 1); }}>{e.text}</button>
          ))}
          <p className="gate-say" role="status">
            {!email ? "点一个试试" : email.opens ? <>开了。<span className="marker">公司要在 Claude Partner Network 里</span></> : "不开。个人邮箱一律进不去"}
          </p>
        </div>
        <div className="gate-door"><Door open={Boolean(email?.opens)} knock={email ? knock + 1 : 0} /></div>
      </div>
      <div className={`gate-cases ${email?.opens || (isClassroom && step >= 3) ? "reveal on" : "reveal"}`}>
        <p><b>公司是成员</b><span>用公司邮箱注册</span></p>
        <p><b>公司不是成员</b><span>公司邮箱也注册不了</span></p>
        <p className="us"><b>走匠人开通</b><span>用开通的报名邮箱注册</span></p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · route：六站路 ───────────── */

/** Which station the teacher is talking about for each narration line. */
const SPOKEN = [0, 0, 1, 2, 3, 4, 5, 5];

function RouteSlide() {
  const step = useStep("route");
  const [picked, setPicked] = useState<number | null>(null);
  const now = picked ?? (Number.isFinite(step) ? SPOKEN[Math.min(step, SPOKEN.length - 1)] : 0);
  const station = STATIONS[now];
  return (
    <Frame slideId="route" eyebrow="报名怎么走" title="我们开门，后面五步你来走" tone="night" compact>
      <div className="route">
        <div className="route-line" aria-hidden><i style={{ width: `${(now / (STATIONS.length - 1)) * 100}%` }} /></div>
        {STATIONS.map((s, i) => (
          <button key={s.name} type="button" className={`stop ${i === now ? "on" : ""} ${i < now ? "past" : ""} ${i === 0 ? "us" : ""}`} aria-pressed={i === now} onClick={() => setPicked(i)}>
            <b>{i + 1}</b><span>{s.name}</span>
          </button>
        ))}
      </div>
      <div className="stop-detail" key={now}>
        <span className={`who ${now === 0 ? "us" : ""}`}>{now === 0 ? "匠人来做" : "你本人来做"}</span>
        <h2>{station.big}</h2>
        <p>{station.note}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · profile：姓名一对一对看 ───────────── */

const NAMES = [
  { id: "same", value: "LIN XIAO", ok: true, why: "和护照一个字母都不差" },
  { id: "english", value: "Tony Lin", ok: false, why: "英文名不在护照上，考试那天对不上" },
  { id: "swap", value: "XIAO LIN", ok: false, why: "字母都对，顺序反了也对不上" }
];

function ProfileSlide() {
  const { isOpen, open, step } = useOpened("profile");
  const [said, setSaid] = useState<Record<string, boolean>>({});
  return (
    <Frame slideId="profile" eyebrow="核对资料这一站" title="护照上是 LIN XIAO，哪份资料对得上" compact>
      <div className="nm">
        <div className="nm-top">
          <p className="nm-pass"><span>护照上</span><b>LIN XIAO</b></p>
          <p className={`nm-lock ${show(step, 1)}`}><b>exam profile</b><span>姓名自己只能改一次，确认后锁定</span></p>
        </div>
        <div className="nm-cards">
          {NAMES.map((n, i) => {
            const opened = isOpen(n.id, 4 + i);
            const mine = said[n.id];
            return (
              <div key={n.id} className={`nm-card ${opened ? (n.ok ? "yes" : "no") : ""}`}>
                <span>资料里填</span>
                <b>{n.value}</b>
                {opened
                  ? <p>{mine !== undefined && <i>{mine === n.ok ? "你说对了。" : "没想到吧？"}</i>}{n.ok ? "对得上。" : "对不上。"}{n.why}</p>
                  : <div className="row">{[true, false].map((v) => <button key={String(v)} type="button" data-a={import.meta.env.DEV ? (v === n.ok ? "1" : "0") : undefined} onClick={() => { setSaid((s) => ({ ...s, [n.id]: v })); open(n.id); }}>{v ? "对得上" : "对不上"}</button>)}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · score：拖一下，再把一个域调低 ───────────── */

function ScoreSlide() {
  const step = useStep("score");
  const [score, setScore] = useState(735);
  const [low, setLow] = useState(false);
  const pass = score >= 720;
  const at = (value: number) => `${((value - 100) / 900) * 100}%`;
  return (
    <Frame slideId="score" eyebrow="考场规矩" title="720 分，不是答对 72%" compact>
      <div className="score-top">
        <b className={`score-big ${pass ? "pass" : ""}`}>{score}</b>
        <div className={`stamp ${pass ? "pass" : ""}`} role="status">{pass ? "通过" : "没过"}</div>
      </div>
      <div className="gauge">
        <div className="gauge-bar"><i className="gauge-fail" style={{ width: at(720) }} /><i className="gauge-pass" /></div>
        <input type="range" min={100} max={1000} step={5} value={score} aria-label="量表分" onChange={(e) => setScore(Number(e.target.value))} />
        <span className="gauge-mark" style={{ left: at(720) }}>720</span>
        <span className="gauge-end l">100</span><span className="gauge-end r">1000</span>
      </div>
      <div className={`sk-ruler ${show(step, 2)}`}>
        <p><span>难一点的卷</span><i>→</i><b>720</b></p>
        <p><span>容易一点的卷</span><i>→</i><b>720</b></p>
        <em>换算到同一把尺子，再和固定标准比</em>
      </div>
      <div className={`domain-low ${show(step, 5)}`}>
        <button type="button" className="big-btn" aria-pressed={low} onClick={() => setLow((v) => !v)}>{low ? "调回去" : "调低一个域"}</button>
        <div className="domain-bar"><span>Claude Code</span><div><i style={{ width: low ? "45%" : "80%" }} /></div><b>{low ? "45%" : "80%"}</b></div>
        <p>{low ? "总分没动，结果也没变" : "只告诉你哪里弱"}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · paper：70 个点 ───────────── */

function PaperSlide() {
  const step = useStep("paper");
  const [marked, setMarked] = useState<number[]>([]);
  const guess = () => {
    const pool = Array.from({ length: 70 }, (_, i) => i);
    setMarked(Array.from({ length: 10 }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]));
  };
  return (
    <Frame slideId="paper" eyebrow="整张卷子" title="70 题，有 10 道不计分" compact>
      <div className="paper">
        <div className="dots" aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} className={marked.includes(i) ? "maybe" : ""}>{marked.includes(i) ? "?" : ""}</i>)}</div>
        <div className="paper-side">
          <button type="button" className="big-btn" onClick={guess}>{marked.length ? "再猜一次" : "猜猜是哪 10 道"}</button>
          <p className="paper-say" role="status">{marked.length ? <>也许是，也许不是。<br /><span className="marker">每道都当真</span></> : "60 道计分，10 道不计分"}</p>
          <div className={`pace ${show(step, 3)}`}><b>约 1.7 分钟</b><span>120 分钟 ÷ 70 题，平均每题</span></div>
          <ol className={`pw ${show(step, 4)}`}><li>会的马上选</li><li>拿不准的标记</li><li>留时间回头看</li></ol>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · move：周五晚上发烧 ───────────── */

const CHIPS = [{ t: "周四下午 2 点", h: 49 }, { t: "周五晚上 10 点", h: 17 }, { t: "周六下午 1 点半", h: 1.5 }, { t: "周六下午 2 点半", h: 0.5 }];
const WAYS = [{ name: "线上监考", limit: 1, last: "周六下午 2 点" }, { name: "去考场", limit: 48, last: "周四下午 3 点" }];
const MOVE_TAUGHT: [number, number][] = [[0, 1], [0, 1], [0, 1], [1, 1], [1, 1], [0, 1], [0, 3]];

function MoveSlide() {
  const step = useStep("move");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<[number, number] | null>(null);
  useEffect(() => setOwn(null), [step]);
  const [way, chip] = own ?? (isClassroom && Number.isFinite(step) ? MOVE_TAUGHT[Math.min(step, MOVE_TAUGHT.length - 1)] : [0, 1]);
  const w = WAYS[way];
  const c = CHIPS[chip];
  const ok = c.h >= w.limit;
  return (
    <Frame slideId="move" eyebrow="小林的考试：周六下午 3 点" title="现在改期，还来得及吗" compact>
      <div className="mv">
        <Tabs names={WAYS.map((x) => x.name)} now={way} pick={(i) => setOwn([i, chip])} />
        <div className="mv-chips">
          {CHIPS.map((x, i) => <button key={x.t} type="button" className={i === chip ? "on" : ""} aria-pressed={i === chip} data-a={import.meta.env.DEV ? (x.h >= w.limit ? "1" : "0") : undefined} onClick={() => setOwn([way, i])}>{x.t}</button>)}
        </div>
        <Stage tone={ok ? "good" : "bad"} className="mv-stage">
          <div key={`${way}-${chip}`} className="pop-in"><b>{ok ? "来得及" : "晚了，考试费作废"}</b><p>{w.name}最晚到{w.last}，现在是{c.t}</p></div>
        </Stage>
        <div className="mv-facts">
          <p className={show(step, 5)}><b>改期</b><span>保留原来的价格</span></p>
          <p className={show(step, 5)}><b>取消</b><span>款项 7 到 10 个工作日退回</span></p>
          <p className={`bad ${show(step, 6)}`}><b>缺考，或迟到超窗口</b><span>作废，重新报名</span></p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · retake：又没过 ───────────── */

const WAIT = ["14 天", "30 天", "90 天"];
const RETAKE_SAY = ["还没考，先考第 1 次", "第 1 次没过：等 14 天，再付一次考试费", "第 2 次没过：等 30 天，再付一次考试费", "第 3 次没过：等 90 天，再付一次考试费", "第 4 次也没过：12 个月里最多 4 次，用完了"];
const RETAKE_TAUGHT = [0, 1, 3, 4, 4];

function RetakeSlide() {
  const step = useStep("retake");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const n = own ?? (isClassroom && Number.isFinite(step) ? RETAKE_TAUGHT[Math.min(step, RETAKE_TAUGHT.length - 1)] : 0);
  return (
    <Frame slideId="retake" eyebrow="没过怎么办" title="每一次重考，都要等，也要付费" compact>
      <div className="rt">
        <div className="rt-line">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="rt-seg">
              <div className={`rt-try ${i <= n ? "failed" : i === n + 1 ? "next" : ""}`}>
                <span>第 {i} 次</span>
                <b>{i <= n ? "没过" : i === n + 1 ? "要考" : "…"}</b>
                <i>{i > 1 && i <= n + 1 ? "重新付费" : ""}</i>
              </div>
              {i < 4 && <div className={`rt-wait ${i <= n ? "on" : ""}`}><span>等</span><b>{WAIT[i - 1]}</b></div>}
            </div>
          ))}
        </div>
        <div className="row">
          <button type="button" className="big-btn step-btn" onClick={() => setOwn(n >= 4 ? 0 : n + 1)}>{n >= 4 ? "再看一遍" : "又没过"}</button>
          <p className="say rt-say" role="status" key={n}>{RETAKE_SAY[n]}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 9 · renew：到期前回去评估 ───────────── */

const RENEW_TAUGHT = [true, true, false, false];

function RenewSlide() {
  const step = useStep("renew");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean | null>(null);
  useEffect(() => setOwn(null), [step]);
  const on = own ?? (isClassroom && Number.isFinite(step) ? RENEW_TAUGHT[Math.min(step, RENEW_TAUGHT.length - 1)] : true);
  return (
    <Frame slideId="renew" eyebrow="拿到证书以后" title="12 个月到期，续还是重考" tone="night" compact>
      <div className="rn">
        <div className="rn-bar" aria-hidden>{Array.from({ length: 12 }, (_, i) => <i key={i} className={i === 11 ? (on ? "end ok" : "end gone") : ""}>{i + 1}</i>)}</div>
        <Switch on={on} onChange={setOwn}>到期之前，回 Partner Academy 做评估</Switch>
        <Stage tone={on ? "good" : "bad"} className="rn-stage">
          <div key={String(on)} className="pop-in">
            {on
              ? <><b>免费，不监考</b><p>复习变更点，做一次评估，证书就续上了</p></>
              : <><b>过期了，全价重考</b><p>没有捷径，考试费要重新付</p></>}
          </div>
        </Stage>
        <p className={`rn-note ${show(step, 3)}`}>考纲有重大变更时，Anthropic 可以要求重考，不走评估</p>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · conduct：四件事，行不行 ───────────── */

const CLAIMS = [
  { say: "先不点保密协议，直接开始答题", ok: false, why: "开考前必须接受。不接受，考试终止，不退费。" },
  { say: "考完把绕人的题截图发到学习群", ok: false, why: "考题是机密。泄题或作弊：成绩作废，证书吊销，禁考。" },
  { say: "网上买一份「真题」当模拟题刷", ok: false, why: "考题是机密，这类东西来路有问题，答案也没人核对。" },
  { say: "有特殊需要，先约考，到时再商量", ok: false, why: "特殊便利要先由 Pearson 批准，批准前别约考。" }
];

function ConductSlide() {
  const { isOpen, open } = useOpened("conduct");
  const [said, setSaid] = useState<Record<number, boolean>>({});
  return (
    <Frame slideId="conduct" eyebrow="考试当天" title="小林想做的四件事，行不行" tone="night" compact>
      <div className="verdicts cd">
        {CLAIMS.map((item, i) => {
          const opened = isOpen(String(i), i + 1);
          const mine = said[i];
          return (
            <div key={item.say} className={`verdict ${opened ? (item.ok ? "yes" : "no") : ""}`}>
              <b>{item.say}</b>
              {opened
                ? <p>{mine !== undefined && <i>{mine === item.ok ? "你说对了。" : "没想到吧？"}</i>}{item.why}</p>
                : <div className="row">{[true, false].map((v) => <button key={String(v)} type="button" data-a={import.meta.env.DEV ? (v === item.ok ? "1" : "0") : undefined} onClick={() => { setSaid((s) => ({ ...s, [i]: v })); open(String(i)); }}>{v ? "行" : "不行"}</button>)}</div>}
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

/* ───────────── 7 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来回同事" compact>
      <ExamQuestion
        practiceId="gmail-door"
        en="A colleague cannot register for Partner Academy with a personal Gmail address and thinks the site is broken. What should you tell them?"
        zh="同事用个人 Gmail 注册不了 Partner Academy，觉得是网站坏了。你怎么回？"
        options={[
          { en: "Try again in a different browser.", zh: "换个浏览器再试一次。", outcome: "wrong:browser" },
          { en: "Use a company-domain email from a partner organization, or get an account through a partner.", zh: "用成员公司的域名邮箱，或者通过一个 partner 开通账号。", outcome: "correct" },
          { en: "Wait; registration opens a week before the exam.", zh: "等等，考前一周才开放注册。", outcome: "wrong:wait" },
          { en: "Register with an Outlook address instead.", zh: "改用 Outlook 邮箱注册。", outcome: "wrong:outlook" }
        ]}
      />
    </Frame>
  );
}

/* ───────────── 8 · demo：清单 + 倒推的日历 ───────────── */

function DemoLine({ label, text, at, step }: { label: string; text: string; at: number; step: number }) {
  const typed = useTypewriter(text, step === at, step > at, 1);
  return <li className={step >= at ? "" : "pending"}><span>{label}</span><b>{typed}</b></li>;
}

function DemoSlide() {
  const step = useStep("demo");
  const marks: Record<number, [string, string]> = { 28: ["模考 A", "a"], 31: ["模考 B", "b"], 35: ["考试", "final"] };
  return (
    <Frame slideId="demo" eyebrow="替小林填" title="写五行，再从考试那天倒推" compact>
      <div className="plan">
        <ol className="lines">
          <DemoLine label="账号状态" text="已提交，等待中" at={0} step={step} />
          <DemoLine label="证件姓名" text="LIN XIAO" at={1} step={step} />
          <DemoLine label="考试方式" text="线上监考" at={2} step={step} />
          <DemoLine label="目标日期" text="第 35 天" at={3} step={step} />
          <DemoLine label="最晚改期" text="开考前 1 小时" at={5} step={step} />
        </ol>
        <div className="plan-cal rise">
          {Array.from({ length: 35 }, (_, i) => {
            const day = i + 1;
            const mark = marks[day];
            const on = mark && step >= (day === 35 ? 3 : 4);
            return <span key={day} className={on ? `mark ${mark[1]}` : day <= 30 ? "study" : ""}>{on ? <b>{mark[0]}</b> : null}<i>{day}</i></span>;
          })}
        </div>
      </div>
      <p className={`sheet-foot ${show(step, 6)}`}>其余的日子：听约 22 分钟，练 30 到 45 分钟</p>
    </Frame>
  );
}

/* ───────────── 9 · practice：四个问题，拼出一页清单 ───────────── */

const STATUS = ["已经开通", "提交了，在等", "还没提交"];
const MODES = [{ name: "线上监考", hours: 1, limit: "考前 1 小时" }, { name: "去考场", hours: 48, limit: "考前 48 小时" }];
const clean = (name: string) => name.trim().replace(/\s+/g, " ").toUpperCase();
const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const plus = (days: number) => new Date(new Date().setHours(0, 0, 0, 0) + days * DAY + 2 * 60 * 60 * 1000);
const said = (date: Date) => `${date.getMonth() + 1} 月 ${date.getDate()} 日`;

function PracticeSlide() {
  const { isClassroom } = useLesson();
  const { outcome, revealed, submit } = usePractice("registration-list");
  const [at, setAt] = useState(0);
  const [status, setStatus] = useState("");
  const [idName, setIdName] = useState("");
  const [formName, setFormName] = useState("");
  const [mode, setMode] = useState(-1);
  const [date, setDate] = useState("");
  const [problem, setProblem] = useState<"" | "wrong:name" | "wrong:soon">("");
  const teacher = revealed && outcome !== "correct";
  const fail = (what: "wrong:name" | "wrong:soon") => { setProblem(what); submit(what); };
  const next = () => { setProblem(""); setAt((n) => n + 1); };
  const hint = problem && <p className="fill-hint" role="status">{isClassroom ? (problem === "wrong:name" ? "两边对不上，照证件再核对" : "太早了，放到模考 B 之后") : teacherReply("registration-list", problem)}</p>;

  if (at === 4 || teacher) {
    const exam = teacher ? plus(33) : new Date(`${date}T02:00:00`);
    const way = teacher ? MODES[0] : MODES[mode];
    const rows = [
      ["账号状态", teacher ? STATUS[1] : status],
      ["证件姓名", teacher ? "照护照拼音，一字不差" : clean(idName)],
      ["考试方式", way.name],
      ["最晚改期", way.limit]
    ];
    const days = [["模考 A", plus(MOCK_A)], ["模考 B", plus(MOCK_B)], ["考试", exam]] as const;
    const text = ["CCDV-F 报名清单", ...rows.map(([k, v]) => `${k}：${v}`), ...days.map(([k, v]) => `${k}：${iso(v)}`), "两次模考各留两个半小时"].join("\n");
    return (
      <Frame slideId="practice" eyebrow="你来做" title="你的报名清单" compact>
        <div className="list-ticket rise">
          <ol className="lines">{rows.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ol>
          <div className="ticket-days">{days.map(([k, v], i) => <p key={k} className={`d${i}`}><span>{k}</span><b>{said(v)}</b></p>)}</div>
        </div>
        <div className="row sheet-actions">
          <CopyButton text={text} label="复制清单" />
          {!teacher && <button type="button" className="big-btn ghost" onClick={() => setAt(0)}>回去改</button>}
          <p className="reply right" role="status">{isClassroom ? "把两次模考放进你的日历" : teacherReply("registration-list", teacher ? "revealed" : "correct")}</p>
        </div>
      </Frame>
    );
  }

  return (
    <Frame slideId="practice" eyebrow="你来做" title={`第 ${at + 1} 步，共 4 步`} compact>
      <div className="fill-card" key={at}>
        {at === 0 && (
          <><h2>账号到哪一步了？</h2>
            <div className="picks">{STATUS.map((s) => <button key={s} type="button" className={status === s ? "on" : ""} aria-pressed={status === s} onClick={() => setStatus(s)}>{s}</button>)}</div>
            <div className="row"><button type="button" className="big-btn" disabled={!status} onClick={next}>下一步</button>
              {status === STATUS[2] && <p className="fill-hint hint-calm">处理要 7 到 10 天，今天就提交</p>}</div></>
        )}
        {at === 1 && (
          <><h2>姓名，一个字母一个字母填</h2>
            <div className="names">
              <label>证件上写的<input value={idName} autoComplete="off" spellCheck={false} placeholder="LIN XIAO" onChange={(e) => { setIdName(e.target.value); setProblem(""); }} /></label>
              <label>报名资料里写的<input value={formName} autoComplete="off" spellCheck={false} placeholder="照着资料再填一遍" onChange={(e) => { setFormName(e.target.value); setProblem(""); }} /></label>
            </div>
            <div className="row"><button type="button" className="big-btn" disabled={!idName.trim() || !formName.trim()} onClick={() => (clean(idName) === clean(formName) ? next() : fail("wrong:name"))}>对一对</button>
              {hint || <p className="fill-hint hint-calm">只在这一页比对，不会上传</p>}</div></>
        )}
        {at === 2 && (
          <><h2>在哪里考？</h2>
            <div className="picks two">{MODES.map((m, i) => <button key={m.name} type="button" className={mode === i ? "on" : ""} aria-pressed={mode === i} onClick={() => setMode(i)}>{m.name}<small>最晚{m.limit}改期</small></button>)}</div>
            <div className="row"><button type="button" className="big-btn" disabled={mode < 0} onClick={next}>下一步</button></div></>
        )}
        {at === 3 && (
          <><h2>打算哪天考？</h2>
            <div className="date-row">
              <input type="date" aria-label="目标日期" value={date} onChange={(e) => { setDate(e.target.value); setProblem(""); }} />
              <p>今天起算：模考 A 是 <b>{said(plus(MOCK_A))}</b>，模考 B 是 <b>{said(plus(MOCK_B))}</b></p>
            </div>
            <div className="row"><button type="button" className="big-btn" disabled={!date}
              onClick={() => { if (date <= iso(plus(MOCK_B))) { fail("wrong:soon"); return; } submit("correct"); next(); }}>生成清单</button>{hint}</div></>
        )}
      </div>
      {at > 0 && <button type="button" className="step-back" onClick={() => { setProblem(""); setAt(at - 1); }}>← 上一步</button>}
    </Frame>
  );
}

/* ───────────── 14 · exam：哪些错过了没法补 ───────────── */

function ExamSlide() {
  return (
    <Frame slideId="exam" eyebrow="分一分" title="错过了没法补，还是来得及" tone="night" compact>
      <Sorter slideId="exam" at={5}
        bins={[{ id: "late", name: "错过了没法补", note: "钱或机会没了" }, { id: "ok", name: "还来得及", note: "只是多花力气" }]}
        items={[
          { text: "课程包里没有考试费，到结账才发现", bin: "ok", why: "知道得早没有损失，到 Pearson 结账时付就行。" },
          { text: "考前 30 分钟才想起要改期，线上监考", bin: "late", why: "过了考前 1 小时的时限，考试费作废。" },
          { text: "约考前发现资料里的姓名拼错了", bin: "ok", why: "约考前你自己能改一次，改完确认就锁定。" },
          { text: "证书已经过期，才想起来要续证", bin: "late", why: "过期了没有捷径，只能全价重考。" },
          { text: "账号开通要等 7 到 10 天，今天才开始办", bin: "ok", why: "只要今天动手，学习不耽误，时间还来得及。" },
          { text: "考试当天，证件姓名和资料对不上", bin: "late", why: "当天没法改，有进不了场的风险。" },
          { text: "第一次没过，14 天后再考", bin: "ok", why: "能再考，只是要等，也要重新付费，不是免费保险。" },
          { text: "开考前不肯接受保密协议", bin: "late", why: "考试终止，而且不退费。" }
        ]} />
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["邮箱", "720", "时限"]} links={[
    { name: "认证常见问题", from: "Anthropic Partner Academy", note: "10 分钟", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" },
    { name: "Claude 认证考试页", from: "Pearson VUE", note: "5 分钟", url: "https://www.pearsonvue.com/us/en/anthropic.html" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <GateSlide key="gate" />, <RouteSlide key="route" />, <ProfileSlide key="profile" />, <ScoreSlide key="score" />,
  <PaperSlide key="paper" />, <MoveSlide key="move" />, <RetakeSlide key="retake" />, <RenewSlide key="renew" />, <ConductSlide key="conduct" />,
  <CheckSlide key="check" />, <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <ExamSlide key="exam" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
