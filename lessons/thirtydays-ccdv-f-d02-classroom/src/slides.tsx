import { useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, ExamQuestion, FlipCards, WrapSlide, teacherReply, useFollow, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { DAY, EMAILS, MOCK_A, MOCK_B, STATIONS } from "./content";
import { Frame, lift, show, usePractice, useTypewriter } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = ["公司域名邮箱", "Register", "Pearson", "证件姓名", "120 分钟", "720"].map((text) => ({ text }));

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
        <p className="lead cover-in">早办早安心，<br />别等到第三周才想起来</p>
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
            <button key={e.id} type="button" className={`key ${said === e.id ? (e.opens ? "yes" : "no") : ""}`} onClick={() => { setTried(e.id); setKnock((n) => n + 1); }}>{e.text}</button>
          ))}
          <p className="gate-say" role="status">
            {!email ? "点一个试试" : email.opens ? <>开了。<span className="marker">公司要在 Claude Partner Network 里</span></> : "不开。个人邮箱一律进不去"}
          </p>
        </div>
        <div className="gate-door"><Door open={Boolean(email?.opens)} knock={email ? knock + 1 : 0} /></div>
      </div>
      <p className={`gate-foot ${email?.opens || (isClassroom && step >= 3) ? "reveal on" : "reveal"}`}>公司不是成员？匠人学院为你开通，给你一个能用的报名邮箱</p>
    </Frame>
  );
}

/* ───────────── 3 · route：六站路 ───────────── */

/** Which station the teacher is talking about for each narration line. */
const SPOKEN = [0, 0, 1, 5, 5];

function RouteSlide() {
  const step = useStep("route");
  const [picked, setPicked] = useState<number | null>(null);
  const now = picked ?? (Number.isFinite(step) ? SPOKEN[Math.min(step, 4)] : 0);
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

/* ───────────── 4 · score：拖一下，再把一个域调低 ───────────── */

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
      <div className={`domain-low ${show(step, 2)}`}>
        <button type="button" className="big-btn" aria-pressed={low} onClick={() => setLow((v) => !v)}>{low ? "调回去" : "调低一个域"}</button>
        <div className="domain-bar"><span>Claude Code</span><div><i style={{ width: low ? "45%" : "80%" }} /></div><b>{low ? "45%" : "80%"}</b></div>
        <p>{low ? "总分没动，结果也没变" : "只告诉你哪里弱"}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · paper：70 个点 ───────────── */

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
          <div className={`pace ${show(step, 2)}`}><b>1 分 42 秒</b><span>120 分钟 ÷ 70 题，平均每题</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · rules：四条规矩 ───────────── */

const RULES = ["改期", "重考", "证件", "续证"];

function RulesSlide() {
  const { now, pick } = useFollow("rules", RULES.length);
  return (
    <Frame slideId="rules" eyebrow="考场规矩" title="四条规矩，用到时很要命" tone="night" compact>
      <div className="rules">
        <div className="rule-tabs" role="tablist">
          {RULES.map((name, i) => <button key={name} type="button" role="tab" aria-selected={i === now} className={i === now ? "on" : ""} onClick={() => pick(i)}>{name}</button>)}
        </div>
        <div className="rule-stage" key={now}>
          {now === 0 && <><div className="rule-pair"><p><span>线上监考，最晚考前</span><b>1 小时</b></p><p><span>去考场，最晚考前</span><b>48 小时</b></p></div><h2>晚了，考试费作废</h2></>}
          {now === 1 && <><div className="rule-steps"><p><span>第一次没过</span><b>14 天</b></p><p><span>第二次</span><b>30 天</b></p><p><span>第三次</span><b>90 天</b></p></div><h2>12 个月最多 4 次，每次重新付费</h2></>}
          {now === 2 && <><div className="rule-id"><p><span>证件</span><b>WANG XIAOLIN</b></p><i>=</i><p><span>报名资料</span><b>WANG XIAOLIN</b></p></div><h2>自己只能改一次，确认就锁了</h2></>}
          {now === 3 && <><div className="rule-pair"><p><span>到期前</span><b>免费续证</b></p><p><span>过期了</span><b>全价重考</b></p></div><h2>证书有效期 12 个月</h2></>}
        </div>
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
    <Frame slideId="demo" eyebrow="老师先填" title="写四行，再从考试那天倒推" compact>
      <div className="plan">
        <ol className="lines">
          <DemoLine label="账号状态" text="已提交，等待中" at={0} step={step} />
          <DemoLine label="证件姓名" text="照护照拼音" at={1} step={step} />
          <DemoLine label="考试方式" text="线上监考" at={1} step={step} />
          <DemoLine label="目标日期" text="第 35 天" at={2} step={step} />
        </ol>
        <div className="cal rise">
          {Array.from({ length: 35 }, (_, i) => {
            const day = i + 1;
            const mark = marks[day];
            const on = mark && step >= (day === 35 ? 2 : 3);
            return <span key={day} className={on ? `mark ${mark[1]}` : day <= 30 ? "study" : ""}>{on ? <b>{mark[0]}</b> : null}<i>{day}</i></span>;
          })}
        </div>
      </div>
      <p className={`sheet-foot ${show(step, 4)}`}>其余的日子：听 15 分钟，练 30 到 45 分钟</p>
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
        <div className="ticket rise">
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
              {status === STATUS[2] && <p className="fill-hint calm">处理要 7 到 10 天，今天就提交</p>}</div></>
        )}
        {at === 1 && (
          <><h2>姓名，一个字母一个字母填</h2>
            <div className="names">
              <label>证件上写的<input value={idName} autoComplete="off" spellCheck={false} placeholder="WANG XIAOLIN" onChange={(e) => { setIdName(e.target.value); setProblem(""); }} /></label>
              <label>报名资料里写的<input value={formName} autoComplete="off" spellCheck={false} placeholder="照着资料再填一遍" onChange={(e) => { setFormName(e.target.value); setProblem(""); }} /></label>
            </div>
            <div className="row"><button type="button" className="big-btn" disabled={!idName.trim() || !formName.trim()} onClick={() => (clean(idName) === clean(formName) ? next() : fail("wrong:name"))}>对一对</button>
              {hint || <p className="fill-hint calm">只在这一页比对，不会上传</p>}</div></>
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

/* ───────────── 10 · pitfalls ───────────── */

function PitfallsSlide() {
  return (
    <Frame slideId="pitfalls" eyebrow="很多人卡在这里" title="三个最贵的误会" tone="night" compact>
      <FlipCards slideId="pitfalls" cards={[
        { id: "fee", front: "课程包里含考试费", back: "另外付", more: "在 Pearson 结账时，你自己付" },
        { id: "name", front: "姓名差不多就行", back: "进不了场", more: "英文名、漏中间名，当天都可能对不上" },
        { id: "retake", front: "没过就再考一次呗", back: "等 14 天", more: "还要再交一次考试费" }
      ]} />
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["邮箱", "720", "姓名"]} links={[
    { name: "认证常见问题", from: "Anthropic Partner Academy", note: "10 分钟", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" },
    { name: "Claude 认证考试页", from: "Pearson VUE", note: "5 分钟", url: "https://www.pearsonvue.com/us/en/anthropic.html" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <GateSlide key="gate" />, <RouteSlide key="route" />, <ScoreSlide key="score" />, <PaperSlide key="paper" />,
  <RulesSlide key="rules" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <PitfallsSlide key="pitfalls" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
