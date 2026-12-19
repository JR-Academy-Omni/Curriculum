import { useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, ExamQuestion, FlipCard, TeacherReply, WrapBody, useSaved } from "./components/cert";
import CoverScene from "./components/CoverScene";
import { LIMIT, RETAKE, type Mode, addDays, dayLabel, deadlineOf, stampLabel } from "./content";
import { DAY_LABEL, Frame, lift, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The part the teacher is on, or the one the learner tapped. Opened on its own, it starts at the first. */
function useFollow(step: number, last: number): [number, (n: number) => void] {
  const { isClassroom } = useLesson();
  const spoken = !isClassroom ? 0 : Math.max(0, Math.min(last, step));
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  return [tap && tap.step === step ? tap.at : spoken, (at) => setTap({ at, step })];
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [{ text: "Register" }, { text: "系统检测" }, { text: "改期" }, { text: "证件姓名" }, { text: "重考" }, { text: "续证" }];

function CalendarCard() {
  return (
    <div className="cal-card" aria-label="考试日历">
      <div className="cal-head"><span>我的考试日历</span><b>CCDV-P</b></div>
      <p className="cal-main"><small>开考</small><strong>周六 9:00</strong><em>线上监考</em></p>
      <p className="cal-line"><small>最晚改期</small><strong>周六 8:00</strong></p>
      <p className="cal-tick"><i>✓</i>三份文件读完</p>
      <p className="cal-tick"><i>✓</i>姓名对过证件</p>
      <p className="cal-tick"><i>✓</i>系统检测通过</p>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow={`${DAY_LABEL} · 约 ${narration.durationMin} 分钟`} tone="night"
      backdrop={<CoverScene orbit={ORBIT}><div className={`cover-cal float ${step >= 2 ? "lit" : ""}`}><CalendarCard /></div></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先把报名<br />这道门打通</h1>
        <p className="lead cover-in">今天不碰技术，办一件很多人拖到最后才发现卡住的事</p>
        <ul className={`cover-pts ${lift(step, 1)}`}>
          <li><b>怎么报</b>从一个邮箱开始</li><li><b>怎么约</b>先检测，再付钱</li><li><b>怎么改</b>过了红线就作废</li>
        </ul>
        <div className="cover-cal-flat"><CalendarCard /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · door ───────────── */

const CASES = [
  { who: "公司已经是成员", mail: "name@company.com", ok: true, big: "直接用公司邮箱注册", text: "最省事，不用经过别人", wait: "今天就能办" },
  { who: "不是成员，或自由职业", mail: "name@gmail.com", ok: false, big: "匠人可以为你开通账号", text: "用开通的邮箱登录，接着自己报名", wait: "先找匠人开账号" },
  { who: "是成员，但域名没登记", mail: "name@new-domain.com", ok: false, big: "联系 partner support 登记", text: "最慢的一种，别拖到考前才发现", wait: "要等 7–10 天" }
];

function DoorSlide() {
  const step = useStep("door");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : isClassroom ? (step < 2 ? -1 : step === 2 ? 0 : 2) : -1;
  const now = CASES[at];
  return (
    <Frame slideId="door" eyebrow="准入这道门" title="它认的是邮箱 @ 后面那一截">
      <div className="door-page">
        <div className={`door ${now?.ok ? "open" : ""}`}>
          <div className="door-leaf"><i /><span>Partner<br />Academy</span></div>
          <div className="door-in">进门，<br />去报名</div>
          <p className="door-mail"><span>{(now?.mail ?? "name@gmail.com").split("@")[0]}</span><b>@{(now?.mail ?? "name@gmail.com").split("@")[1]}</b></p>
          <p className={`door-lamp ${now?.ok ? "go" : ""}`}>{now?.ok ? "域名认识，请进" : "这个域名，不认识"}</p>
        </div>
        <div className="cases">
          <p className="cases-ask">你是哪一种？点一下</p>
          {CASES.map((item, i) => <button key={item.who} type="button" className={`case-btn ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => setTap({ at: i, step })}>{item.who}</button>)}
          <div className="case-out" role="status">{now ? <><strong>{now.big}</strong><span>{now.text}</span><em>{now.wait}</em></> : <><strong>个人邮箱，一律进不去</strong><span>gmail、qq、163 试多少次都一样，不是页面坏了</span></>}</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · path ───────────── */

const PATH = [
  { short: "登录", big: "登录 Partner Academy", text: "找到 CCDV-P 的认证页", items: [] },
  { short: "读三份文件", big: "带着问题读，别从头扫到尾", text: "", items: [["Exam Guide", "考试形式、八个域的权重"], ["Exam Policy", "改期、缺考、重考、姓名规则"], ["Terms", "保密协议，违规有什么后果"]] },
  { short: "核对姓名", big: "拿着证件，一个字母一个字母对", text: "拼写、顺序、有没有中间名。自己只能改一次，确认就锁定", items: [] },
  { short: "Register", big: "看清名字，再点 Register", text: "要写着 Claude Certified Developer – Professional。接着点 Continue to Pearson，看到“线上还是考场”就先停下", items: [] }
];

function PathSlide() {
  const step = useStep("path");
  const [at, pick] = useFollow(step, 3);
  const now = PATH[at];
  return (
    <Frame slideId="path" eyebrow="报名怎么走" title="账号有了，四步走到 Pearson 门口">
      <div className="track" role="group" aria-label="报名四步">
        {PATH.map((item, i) => <button key={item.short} type="button" className={`${i === at ? "on" : ""} ${i < at ? "past" : ""}`} aria-current={i === at ? "step" : undefined} onClick={() => pick(i)}><b>{i + 1}</b><span>{item.short}</span></button>)}
      </div>
      <section className="path-now" key={at}>
        <strong>{now.big}</strong>
        {now.text && <p>{now.text}</p>}
        {now.items.length > 0 && <ul>{now.items.map(([name, find]) => <li key={name}><b>{name}</b><span>{find}</span></li>)}</ul>}
      </section>
      <div className={`who-does ${show(step, 4)}`}><p><b>匠人可以做</b>为你开通 Partner Academy 账号</p><p><b>你本人来</b>注册、选日期、付考试费</p></div>
    </Frame>
  );
}

/* ───────────── 4 · book ───────────── */

const NEEDS = ["有一间关得上门、没人打扰的房间", "自己的电脑，系统检测通过了", "网络稳，最好能插网线"];

function BookSlide() {
  const step = useStep("book");
  const [answers, setAnswers] = useState<(boolean | null)[]>([null, null, null]);
  const no = answers.includes(false);
  const all = answers.every((a) => a === true);
  return (
    <Frame slideId="book" eyebrow="约考之前" title="先做系统检测，再付钱">
      <div className="order"><b>系统检测</b><i /><b>选方式、选日期</b><i /><b>付钱</b><span>考试当天用的那台电脑、那个网络、那个房间</span></div>
      <div className="choose">
        <div className={`needs ${show(step, 2)}`}>
          {NEEDS.map((need, i) => (
            <div key={need} className="need"><p>{need}</p>
              <div role="group" aria-label={need}>{[true, false].map((v) => <button key={String(v)} type="button" className={`${answers[i] === v ? "on" : ""} ${v ? "yes" : "no"}`} aria-pressed={answers[i] === v} onClick={() => setAnswers(answers.map((a, j) => (j === i ? v : a)))}>{v ? "有" : "没有"}</button>)}</div>
            </div>
          ))}
        </div>
        <div className={`verdict-box ${no ? "centre" : all ? "online" : ""} ${show(step, 2)}`} role="status">
          <span>你适合</span><strong>{no ? "去考场" : all ? "线上监考" : "？"}</strong>
          <p>{no ? "设备和网络都归考场管，你带对证件、按时到就行" : all ? "不用出门，可选的时间也多" : "三个都点完，就知道了"}</p>
        </div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>付款前看一眼<span className="marker">时区</span>；日期约在 30 天学完、模考做完以后</p>
    </Frame>
  );
}

/* ───────────── 5 · deadline ───────────── */

function DeadlineSlide() {
  const step = useStep("deadline");
  const [hours, setHours] = useState(60);
  const lanes: { mode: Mode; name: string }[] = [{ mode: "online", name: "线上监考" }, { mode: "centre", name: "考场" }];
  return (
    <Frame slideId="deadline" eyebrow="改期的两条红线" title="过了这条线，考试费就没了" tone="night">
      <div className="dl-top"><p>离开考还有 <b>{hours}</b> 小时</p>
        <input type="range" min={0} max={72} value={72 - hours} aria-label="离开考还有几小时" onChange={(e) => setHours(72 - Number(e.target.value))} />
        <div className="dl-ends"><span>72 小时前</span><span>开考</span></div>
      </div>
      <div className="lanes">
        {lanes.map(({ mode, name }) => {
          const ok = hours >= LIMIT[mode];
          return (
            <section key={mode} className={`lane ${ok ? "ok" : "gone"}`}>
              <div><span>{name}</span><strong>最晚考前 {LIMIT[mode]} 小时</strong></div>
              <em role="status">{ok ? "还能改" : "作废"}</em>
            </section>
          );
        })}
      </div>
      <p className={`foot-line ${show(step, 2)}`}>红线之前改期，<span className="marker">原价和折扣都保留</span>；取消的话，退款通常 7–10 个工作日到账</p>
    </Frame>
  );
}

/* ───────────── 6 · rules ───────────── */

function RulesSlide() {
  const step = useStep("rules");
  return (
    <Frame slideId="rules" eyebrow="四条硬规矩" title="这四条没得商量，翻开记住">
      <div className="turns four">
        <FlipCard tone="sky" taught={step >= 0} front={<><strong>姓名</strong><span>自己能改几次？</span></>} back={<><strong>1 次</strong><span>改完就锁定。去考场的，至少提前 24 小时改</span></>} />
        <FlipCard tone="sunshine" taught={step >= 1} front={<><strong>重考</strong><span>没过要等多久？</span></>} back={<><strong>14 / 30 / 90</strong><span>天，一次比一次久。12 个月最多 4 次，每次重新付费</span></>} />
        <FlipCard tone="coral" taught={step >= 2} front={<><strong>保密协议</strong><span>不接受会怎样？</span></>} back={<><strong>直接结束</strong><span>而且不退费。考完题目一个字都不能往外说</span></>} />
        <FlipCard tone="mint" taught={step >= 3} front={<><strong>续证</strong><span>证书管多久？</span></>} back={<><strong>12 个月</strong><span>到期前免费评估就能续，过期全价重考</span></>} />
      </div>
      <p className={`foot-line ${show(step, 4)}`}>需要考试便利安排的：<span className="marker">先向 Pearson 申请</span>，批下来再约时间</p>
    </Frame>
  );
}

/* ───────────── 7 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="考考你" title="现在改期，还来得及吗？" compact>
      <div className="check-page">
        <ExamQuestion practiceId="reschedule"
          en="You booked a Pearson test centre exam for Saturday at 10:00. On Thursday at 11:00 you realise you cannot attend. What happens if you try to reschedule now?"
          zh="你约了周六 10:00 的 Pearson 考场。周四 11:00 发现去不了。现在改期会怎样？"
          options={[
            { en: "You can reschedule freely at any time before the exam day.", zh: "考试当天之前随时都能改。", outcome: "wrong:any-time" },
            { en: "The 48-hour deadline has already passed, so the exam fee is forfeited.", zh: "48 小时的时限已经过了，考试费作废。", outcome: "correct" },
            { en: "You can fix it by writing to support within 14 days after the exam.", zh: "考后 14 天内写信给支持团队就能补救。", outcome: "wrong:after" },
            { en: "The 1-hour deadline applies, so you still have time.", zh: "适用 1 小时的时限，还来得及。", outcome: "wrong:online" }
          ]} />
        <aside className="gap-line" aria-label="周四 11:00 到周六 10:00">
          <p><small>现在</small><strong>周四 11:00</strong></p><i><span>几个小时？</span></i><p><small>开考 · 考场</small><strong>周六 10:00</strong></p>
        </aside>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const [mode, setMode] = useState<Mode | null>(null);
  const now: Mode = mode ?? (step === 0 ? "online" : "centre");
  return (
    <Frame slideId="demo" eyebrow="老师推一遍" title="从开考那一刻，往前推">
      <div className="back">
        <div className="back-tabs" role="group" aria-label="考试方式">
          <button type="button" className={now === "online" ? "on" : ""} aria-pressed={now === "online"} onClick={() => setMode("online")}>线上监考</button>
          <button type="button" className={now === "centre" ? "on" : ""} aria-pressed={now === "centre"} onClick={() => setMode("centre")}>考场</button>
        </div>
        <div className={`back-line m-${now}`}>
          <p className="back-a" key={now}><small>最晚改期</small><strong>{now === "online" ? "周六 8:00" : "周四 9:00"}</strong></p>
          <i><span>往前 {LIMIT[now]} 小时</span></i>
          <p className="back-b"><small>开考</small><strong>周六 9:00</strong></p>
        </div>
      </div>
      <div className={`chain ${show(step, 2)}`}>
        <p><small>第一次没过</small><strong>3 月 1 日</strong></p>
        {RETAKE.map((days, i) => <div key={days} className="chain-step"><i>等 {days} 天</i><p><small>{["第二次最早", "第三次最早", "第四次最早"][i]}</small><strong>{["3 月 15 日", "4 月 14 日", "7 月 13 日"][i]}</strong></p></div>)}
      </div>
    </Frame>
  );
}

/* ───────────── 9 · room ───────────── */

const THINGS = [
  { id: "screen", name: "第二块屏幕", keep: false }, { id: "laptop", name: "考试用的电脑", keep: true }, { id: "book", name: "书", keep: false },
  { id: "notes", name: "笔记", keep: false }, { id: "card", name: "带照片的证件", keep: true }, { id: "phone", name: "手机", keep: false }, { id: "sticky", name: "便利贴", keep: false }
];

function RoomSlide() {
  const step = useStep("room");
  const [gone, setGone] = useState<string[]>([]);
  const [say, setSay] = useState("哪些不能留在桌上？点掉它们");
  const left = THINGS.filter((t) => !t.keep && !gone.includes(t.id)).length;
  const tap = (thing: (typeof THINGS)[number]) => {
    if (thing.keep) { setSay(thing.id === "card" ? "证件要留着，入场要核验" : "电脑当然得留，不然拿什么考"); return; }
    setGone([...gone, thing.id]);
    setSay(left === 1 ? "桌面干净了，这样就能考" : `${thing.name}拿走。还有 ${left - 1} 样`);
  };
  return (
    <Frame slideId="room" eyebrow="在家考的人看这里" title="考前先清一次桌面">
      <div className={`desk ${left === 0 ? "clean" : ""}`}>
        {THINGS.map((thing) => <button key={thing.id} type="button" className={`thing th-${thing.id} ${gone.includes(thing.id) ? "gone" : ""}`} disabled={gone.includes(thing.id)} onClick={() => tap(thing)}><span>{thing.name}</span></button>)}
      </div>
      <p className="desk-say" role="status">{say}</p>
      <ul className={`room-rules ${show(step, 1)}`}><li>门关好，没人进来</li><li>不跟任何人说话</li><li>全程待在摄像头里</li><li>提前登录，别迟到</li></ul>
    </Frame>
  );
}

/* ───────────── 10 · practice ───────────── */

type Plan = { mode: Mode | null; date: string; time: string; dueDate: string; dueTime: string; steps: boolean[] };
const EMPTY: Plan = { mode: null, date: "", time: "", dueDate: "", dueTime: "", steps: [false, false, false, false] };
const STEPS = ["登录 Partner Academy", "读完三份文件", "姓名对过证件", "Register，到 Pearson"];
const MODE_NAME: Record<Mode, string> = { online: "线上监考", centre: "考场" };

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("exam-calendar");
  const [plan, setPlan] = useSaved<Plan>("ccdv-p:exam-calendar", EMPTY);
  const done = outcome === "correct";
  const [checked, setChecked] = useState("");
  const ready = plan.mode && plan.date && plan.time;
  const due = ready ? deadlineOf(plan.mode!, plan.date, plan.time) : null;
  const check = () => { setChecked(JSON.stringify(plan)); submit(!ready || !plan.dueDate || !plan.dueTime ? "wrong:blank" : due!.date === plan.dueDate && due!.time === plan.dueTime ? "correct" : "wrong:deadline"); };

  if (revealed && !done) {
    return <Frame slideId="practice" eyebrow="你来做" title="老师推好的一张" compact><div className="ready-cal"><CalendarCard /><p>周六 9:00 开考，线上往前 1 小时<br />最晚周六 8:00 改期</p></div></Frame>;
  }
  if (done && due) {
    const retakes = RETAKE.reduce<string[]>((list, days) => [...list, addDays(list[list.length - 1] ?? plan.date, days)], []);
    const copy = ["我的 CCDV-P 考试日历", `考试：${stampLabel(plan.date, plan.time)}（${MODE_NAME[plan.mode!]}）`, `最晚改期：${stampLabel(due.date, due.time)}`, ...STEPS.map((name, i) => `${plan.steps[i] ? "[x]" : "[ ]"} ${name}`), `没过的话，重考最早：${retakes.map(dayLabel).join(" → ")}`, "考试费由我本人在 Pearson 结账时支付"].join("\n");
    return (
      <Frame slideId="practice" eyebrow="你来做" title="这张日历是你的了" compact>
        <div className="mine">
          <div className="mine-dates">
            <p className="mine-exam"><small>开考 · {MODE_NAME[plan.mode!]}</small><strong>{stampLabel(plan.date, plan.time)}</strong></p>
            <p className="mine-due"><small>最晚改期</small><strong>{stampLabel(due.date, due.time)}</strong></p>
          </div>
          <div className="mine-side">
            <p className="mine-label">万一没过，最早能重考</p>
            <ol>{retakes.map((date, i) => <li key={date}><b>{RETAKE[i]} 天</b>{dayLabel(date)}</li>)}</ol>
            <p className="mine-pay">考试费由我本人在 Pearson 结账时支付</p>
            <CopyButton text={copy} label="复制我的考试日历" />
            <p className="mine-remind">现在去手机日历设两个提醒：开考，和最晚改期</p>
          </div>
        </div>
        <TeacherReply practiceId="exam-calendar" outcome={outcome} />
      </Frame>
    );
  }
  return (
    <Frame slideId="practice" eyebrow="你来做" title="做一张你自己的考试日历" compact>
      <div className="maker">
        <section className="mk">
          <h2><b>1</b>怎么考，哪天考</h2>
          <div className="mk-modes" role="group" aria-label="考试方式">{(["online", "centre"] as const).map((mode) => <button key={mode} type="button" className={plan.mode === mode ? "on" : ""} aria-pressed={plan.mode === mode} onClick={() => setPlan({ ...plan, mode })}>{MODE_NAME[mode]}</button>)}</div>
          <div className="mk-when"><label><span>考试日期</span><input type="date" value={plan.date} onChange={(e) => setPlan({ ...plan, date: e.target.value })} /></label><label><span>开考时间</span><input type="time" value={plan.time} onChange={(e) => setPlan({ ...plan, time: e.target.value })} /></label></div>
        </section>
        <section className="mk mk-due">
          <h2><b>2</b>最晚什么时候能改？自己推</h2>
          <p>{plan.mode ? `${MODE_NAME[plan.mode]}，从开考往前退几个小时？` : "先选好考试方式"}</p>
          <div className="mk-when"><label><span>最晚改期日期</span><input type="date" value={plan.dueDate} onChange={(e) => setPlan({ ...plan, dueDate: e.target.value })} /></label><label><span>最晚改期时间</span><input type="time" value={plan.dueTime} onChange={(e) => setPlan({ ...plan, dueTime: e.target.value })} /></label></div>
        </section>
        <section className="mk mk-steps">
          <h2><b>3</b>报名走到哪儿了？没到的先空着</h2>
          <div>{STEPS.map((name, i) => <button key={name} type="button" className={plan.steps[i] ? "on" : ""} aria-pressed={plan.steps[i]} onClick={() => setPlan({ ...plan, steps: plan.steps.map((v, j) => (j === i ? !v : v)) })}><b>{plan.steps[i] ? "✓" : i + 1}</b>{name}</button>)}</div>
        </section>
      </div>
      <div className="mk-foot"><TeacherReply practiceId="exam-calendar" outcome={checked === JSON.stringify(plan) ? outcome : null} /><button type="button" className="big-btn" onClick={check}>老师，帮我核对</button></div>
    </Frame>
  );
}

/* ───────────── 11 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="这四句话一冒出来，先停一下" tone="night">
      <div className="turns four">
        <FlipCard tone="coral" taught={step >= 0} front={<strong>“再用 gmail 试一次”</strong>} back={<><strong>别耗着</strong><span>对照三种情况，今天就去问清楚</span></>} />
        <FlipCard tone="sky" taught={step >= 1} front={<strong>“名字先填上，回头再改”</strong>} back={<><strong>只有一次</strong><span>先把证件拿在手里，再动键盘</span></>} />
        <FlipCard tone="sunshine" taught={step >= 2} front={<strong>“记得提前改期就行”</strong>} back={<><strong>写到几点</strong><span>线上 1 小时，考场 48 小时，差着快两天</span></>} />
        <FlipCard tone="mint" taught={step >= 3} front={<strong>“公司电脑应该没问题”</strong>} back={<><strong>付钱前先测</strong><span>测不过就换电脑，或者约考场</span></>} />
      </div>
    </Frame>
  );
}

/* ───────────── 12 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  return (
    <Frame slideId="wrap" eyebrow="小结" title="今天就带走这三句">
      <WrapBody taught={step >= 1} links={[
        { kind: "官方页面", title: "认证常见问题", note: "报名资格、重考、续证，对一遍官方说法", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" },
        { kind: "官方页面", title: "Pearson VUE 的 Claude 考试页", note: "顺手看看线上监考的要求", url: "https://www.pearsonvue.com/us/en/anthropic.html" }
      ]} />
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />, <DoorSlide key="door" />, <PathSlide key="path" />, <BookSlide key="book" />, <DeadlineSlide key="deadline" />, <RulesSlide key="rules" />,
  <CheckSlide key="check" />, <DemoSlide key="demo" />, <RoomSlide key="room" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
