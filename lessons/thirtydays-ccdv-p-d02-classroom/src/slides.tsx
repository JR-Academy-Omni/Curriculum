import { useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, FlipCard, TeacherReply, useSaved } from "./components/cert";
import { Cases, Check, Sorter, Track, Wrap } from "./components/scenes";
import CoverScene from "./components/CoverScene";
import { DAY_LABEL, Frame, lift, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

type Mode = "online" | "centre";
/** Latest change before the exam, in hours. */
const LIMIT: Record<Mode, number> = { online: 1, centre: 48 };
/** Waiting days after the first, second and third failed attempt. */
const RETAKE = [14, 30, 90];

// Wall-clock arithmetic: the dates are the learner's local ones, so they are handled as UTC to keep them fixed.
const at = (date: string, time = "00:00") => new Date(`${date}T${time}:00Z`);
const split = (stamp: Date) => ({ date: stamp.toISOString().slice(0, 10), time: stamp.toISOString().slice(11, 16) });

const deadlineOf = (mode: Mode, date: string, time: string) => split(new Date(at(date, time).getTime() - LIMIT[mode] * 3600_000));
const addDays = (date: string, days: number) => split(new Date(at(date).getTime() + days * 86_400_000)).date;
const dayLabel = (date: string) => `${at(date).getUTCMonth() + 1} 月 ${at(date).getUTCDate()} 日`;
const stampLabel = (date: string, time: string) => `${dayLabel(date)} 周${"日一二三四五六"[at(date).getUTCDay()]} ${time}`;

/** The part the teacher is on, or the one the learner tapped. Opened on its own, it starts at the first. */
function useFollow(step: number, last: number): [number, (n: number) => void] {
  const { isClassroom } = useLesson();
  const spoken = !isClassroom ? 0 : Math.max(0, Math.min(last, step));
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  return [tap && tap.step === step ? tap.at : spoken, (at) => setTap({ at, step })];
}

/* ───────────── welcome ───────────── */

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

/* ───────────── door ───────────── */

const CASES = [
  { who: "公司已经是成员", mail: "name@company.com", ok: true, big: "直接用公司邮箱注册", text: "最省事，不用经过别人", wait: "今天就能办" },
  { who: "不是成员，或自由职业", mail: "name@gmail.com", ok: false, big: "匠人可以为你开通账号", text: "用开通的邮箱登录，接着自己报名", wait: "先找匠人开账号" },
  { who: "是成员，但域名没登记", mail: "name@new-domain.com", ok: false, big: "联系 partner support 登记", text: "最慢的一种，别拖到考前才发现", wait: "要等 7–10 天" }
];

function DoorSlide() {
  const step = useStep("door");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : isClassroom ? (step < 2 ? -1 : Math.min(step - 2, 2)) : -1;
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

/* ───────────── elig：付钱之前先看 ───────────── */

function EligSlide() {
  return (
    <Frame slideId="elig" eyebrow="填资料之前" title="这三样对不上，后面都白忙">
      <Cases step={useStep("elig")} items={[
        { tab: "年龄", tag: "18+", big: "考试那天要满 18 岁", text: "签到时，会照着证件核对", tone: "sunshine" },
        { tab: "你在哪个国家和地区", tag: "supported countries", big: "要在官方支持的名单里", text: "不在名单上，就没法报名、付款和考试", tone: "coral" },
        { tab: "证件", tag: "government-issued photo ID", big: "政府发的，带照片，没过期", text: "考试那天要用的就是它，现在先翻出来看有效期", tone: "mint" }
      ]} />
    </Frame>
  );
}

/* ───────────── path ───────────── */

const PATH = [
  { short: "登录", big: "用公司邮箱登录，打开 CCDV-P", text: "认证页上有考试指南、备考课和 Register 按钮" },
  { short: "读三份文件", big: "点 Register 之前，先读完", text: "考试指南、考试政策、条款。大约二十分钟，下一页告诉你各找什么" },
  { short: "核对姓名", big: "拿着证件，一个字母一个字母对", text: "点了 Register，会先让你确认姓名。确认就锁定，别手快" },
  { short: "去 Pearson", big: "看到“线上还是考场”，先停下", text: "报的要是 Claude Certified Developer – Professional。点 Continue to Pearson，不用另外注册 Pearson 账号" }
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
      </section>
      <div className={`who-does ${show(step, 4)}`}><p><b>匠人可以做</b>为你开通 Partner Academy 账号</p><p><b>你本人来</b>注册、选日期、付考试费</p></div>
    </Frame>
  );
}

/* ───────────── docs：三份文件各找什么 ───────────── */

function DocsSlide() {
  return (
    <Frame slideId="docs" eyebrow="第二步，放大看" title="三份文件，各带一个问题去找">
      <Cases step={useStep("docs")} items={[
        { tab: "Exam Guide", tag: "考试指南", big: "考什么，各占多少？", text: "找考试形式那张表，和八个域的权重", tone: "sky" },
        { tab: "Certification Exam Policy", tag: "考试政策", big: "哪些日子错过就麻烦？", text: "找改期、缺考、重考间隔、姓名规则", tone: "coral" },
        { tab: "Terms and Conditions", tag: "认证条款", big: "什么事绝对不能做？", text: "找保密协议，和违规的后果", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

/* ───────────── name：和证件对姓名 ───────────── */

const NAMES = [
  { first: "Ming", last: "Wang", ok: false, why: "少了 Xiao。平时怎么叫不算，要和证件一样" },
  { first: "Xiao Ming", last: "Wang", ok: false, why: "多了一个空格。证件上连着写，就连着填" },
  { first: "Xiaoming", last: "Wang", ok: true, why: "一个字母都不差，这才点确认" }
];
function NameSlide() {
  const step = useStep("name");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : isClassroom ? Math.min(step, 2) : 0;
  const now = NAMES[at];
  return (
    <Frame slideId="name" eyebrow="第三步，放大看" title="姓名差一点，考场就不让进">
      <div className="ids">
        <div className="idcard"><small>考试那天带的护照</small><p><span>Surname</span><b>WANG</b></p><p><span>Given names</span><b>XIAOMING</b></p></div>
        <div className={`profile ${now.ok ? "ok" : "bad"}`} role="status"><small>考试资料 exam profile</small><p><span>Last name</span><b>{now.last}</b></p><p><span>First name</span><b>{now.first}</b></p><em>{now.ok ? "对上了" : "对不上"}</em></div>
        <div className="name-picks" role="group" aria-label="三种填法">{NAMES.map((n, i) => <button key={n.first} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap({ at: i, step })}>{n.first} {n.last}</button>)}</div>
      </div>
      <p className="name-say" role="status">{now.why}</p>
      <ul className={`name-rules ${show(step, 3)}`}><li><b>一年 1 次</b>自己只能改这么多</li><li><b>24 小时</b>去考场的，至少提前这么久改好</li><li><b>写信改</b>锁定以后，找官方支持</li></ul>
    </Frame>
  );
}

/* ───────────── test：先检测，再付钱 ───────────── */

const TESTS = [
  { name: "那台电脑", text: "公司电脑常装着安全软件和 VPN，监考程序可能起不来" },
  { name: "那个网络", text: "能插网线就插。公司网络要请 IT 放行 Pearson 的网址" },
  { name: "那个房间", text: "在考试那天要坐的位置上测，信号和摄像头才作数" }
];
function TestSlide() {
  const step = useStep("test");
  return (
    <Frame slideId="test" eyebrow="到了 Pearson 门口" title="先做系统检测，再付钱">
      <div className="order"><b>系统检测</b><i /><b>选方式、选日期</b><i /><b>付钱</b></div>
      <div className="tests">{TESTS.map((x, i) => <section key={x.name} className={`tt-${i} ${show(step, i === 0 ? 1 : i + 1)}`}><strong>{x.name}</strong><p>{x.text}</p></section>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>测不过：<span className="marker">换一台电脑，或者改约考场</span>。这时候一分钱都还没花</p>
    </Frame>
  );
}

/* ───────────── book ───────────── */

const NEEDS = ["有一间关得上门、没人打扰的房间", "自己的电脑，系统检测通过了", "网络稳，最好能插网线"];

function BookSlide() {
  const step = useStep("book");
  const [answers, setAnswers] = useState<(boolean | null)[]>([null, null, null]);
  const no = answers.includes(false);
  const all = answers.every((a) => a === true);
  return (
    <Frame slideId="book" eyebrow="怎么考" title="在家考，还是去考场？">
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
      <p className={`foot-line ${show(step, 3)}`}>约好了想换方式：<span className="marker">不能直接改</span>，要先取消，再重新约</p>
    </Frame>
  );
}

/* ───────────── pay：日期、时区、结账、邮件 ───────────── */

function PaySlide() {
  return (
    <Frame slideId="pay" eyebrow="选日期到付款" title="付款前后，各看两眼">
      <Track step={useStep("pay")} items={[
        { short: "挑日子", big: "学完、模考完，再考", text: "避开出差、搬家、项目上线那一周，前后留一点改期的余地" },
        { short: "看时区", big: "这个 9:00，是哪儿的 9:00？", text: "你人在的地方，和账号登记的地区不一样时，会差出几个小时" },
        { short: "结账", big: "数字不对，先别付", text: "有合作伙伴折扣，会自动显示在结账页。价格以这一页为准" },
        { short: "收邮件", big: "确认邮件，一直留到考完", text: "再核对日期、时间、时区和入场要求。线上开考的链接，也在这封信里" }
      ]} />
    </Frame>
  );
}

/* ───────────── deadline ───────────── */

function DeadlineSlide() {
  const step = useStep("deadline");
  const { isClassroom } = useLesson();
  const [tap, setHours] = useState<number | null>(null);
  const hours = tap ?? (isClassroom && step >= 1 ? (step >= 2 ? 0 : 30) : 60);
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
      <p className={`foot-line ${show(step, 2)}`}>没去考，或者迟到太久：<span className="marker">一样作废</span>，想考得重新报名、重新付费</p>
    </Frame>
  );
}

/* ───────────── move：改期还是取消 ───────────── */

function MoveSlide() {
  const step = useStep("move");
  return (
    <Frame slideId="move" eyebrow="红线之前，两个按钮" title="还想考，就改期；不考了，才取消">
      <div className="moves">
        <section className="mv-a"><span>Reschedule</span><strong>改期</strong><p>原来的价格和折扣都保留</p><p>只换日期和时间</p></section>
        <section className={`mv-b ${show(step, 1)}`}><span>Cancel</span><strong>取消</strong><p>退款自动发起，7–10 个工作日</p><p>原来的价格也放掉了，再约按当时的价</p></section>
      </div>
      <ul className="mv-notes"><li className={show(step, 2)}><b>线上换考场，英文换日文</b>只能先取消，再从 Partner Academy 重新约</li><li className={show(step, 3)}><b>改完等一封新的确认邮件</b>没收到，就回账号里看新日期在不在</li></ul>
    </Frame>
  );
}

/* ───────────── rules ───────────── */

function RulesSlide() {
  const step = useStep("rules");
  return (
    <Frame slideId="rules" eyebrow="没得商量的四条" title="先猜一猜，再翻开">
      <div className="turns four">
        <FlipCard tone="sunshine" taught={step >= 0} front={<><strong>重考</strong><span>没过要等多久？</span></>} back={<><strong>14 / 30 / 90 天</strong><span>一次比一次久。12 个月里最多 4 次，每次重新付费</span></>} />
        <FlipCard tone="coral" taught={step >= 2} front={<><strong>保密协议</strong><span>不接受会怎样？</span></>} back={<><strong>直接结束</strong><span>而且不退费。题目、选项、场景，一个字都不能外传</span></>} />
        <FlipCard tone="sky" taught={step >= 4} front={<><strong>考试便利</strong><span>什么时候申请？</span></>} back={<><strong>约考之前</strong><span>先向 Pearson 申请，提前十天以上，批下来再约</span></>} />
        <FlipCard tone="mint" taught={step >= 5} front={<><strong>续证</strong><span>过期了会怎样？</span></>} back={<><strong>全价重考</strong><span>12 个月内做一次免费评估，就能续上</span></>} />
      </div>
    </Frame>
  );
}

/* ───────────── extra：英语不是母语，申请加时 ───────────── */

function ExtraSlide() {
  return (
    <Frame slideId="extra" eyebrow="英语不是母语的，看这里" title="可以申请延长考试时间">
      <Track step={useStep("extra")} items={[
        { short: "先别约考", big: "批下来之前，不要约时间", text: "已经约好的考试加不了时间，要先取消才行" },
        { short: "填表加信", big: "一张申请表，一封证明信", text: "信要打印在抬头纸上，写着你的名字和“英语是第二语言”，由你和家人以外的人签名" },
        { short: "发邮件", big: "PVESLRequest@pearson.com", text: "处理要 3 到 5 个工作日" },
        { short: "再去约", big: "批了，再回来选日期", text: "从 Partner Academy 进去约，折扣才会带上" }
      ]} />
    </Frame>
  );
}

/* ───────────── check ───────────── */

function CheckSlide() {
  return <Check title="现在改期，还来得及吗？" aside={<aside className="gap-line" aria-label="周四 11:00 到周六 10:00">
          <p><small>现在</small><strong>周四 11:00</strong></p><i><span>几个小时？</span></i><p><small>开考 · 考场</small><strong>周六 10:00</strong></p>
        </aside>} />;
}

/* ───────────── stem：圈出关键词 ───────────── */

const WORDS = [
  { key: "how", name: "怎么考", say: "test centre：考场，要看 48 小时那条" },
  { key: "start", name: "几点开考", say: "Saturday at 10:00：从这一刻往前推" },
  { key: "now", name: "现在几点", say: "Thursday at 11:00：到开考只剩 47 小时" }
] as const;
const STEM: { text: string; key?: (typeof WORDS)[number]["key"] }[] = [
  { text: "You booked a Pearson " }, { text: "test centre", key: "how" }, { text: " exam for " }, { text: "Saturday at 10:00", key: "start" }, { text: ". On " }, { text: "Thursday at 11:00", key: "now" }, { text: " you realise you cannot attend. What happens if you try to reschedule now?" }
];
function StemSlide() {
  const step = useStep("stem");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : isClassroom ? Math.min(step, 2) : -1;
  const word = WORDS[at];
  return (
    <Frame slideId="stem" eyebrow="回到那道英文题" title="圈出三个词，答案就出来了">
      <p className={`stem ${word ? `look-${word.key}` : ""}`} lang="en">{STEM.map((part) => <span key={part.text} className={part.key ? `k-${part.key}` : undefined}>{part.text}</span>)}</p>
      <div className="looks" role="group" aria-label="三个关键词">{WORDS.map((w, i) => <button key={w.key} type="button" data-sweep className={`look-btn b-${w.key} ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => setTap({ at: i, step })}><b>{i + 1}</b>{w.name}</button>)}</div>
      <p className="look-say" role="status">{word ? word.say : "点上面三个按钮，看它们藏在哪儿"}</p>
      <div className="not-these"><p className={show(step, 3)}><b>“还有 1 小时的时限”</b>那是线上监考的规则</p><p className={show(step, 4)}><b>“考后 14 天内写信”</b>14 天是重考的等待期</p></div>
    </Frame>
  );
}

/* ───────────── demo ───────────── */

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

/* ───────────── room ───────────── */

const THINGS = [
  { id: "screen", name: "第二块屏幕", keep: false }, { id: "laptop", name: "考试用的电脑", keep: true }, { id: "book", name: "书", keep: false },
  { id: "notes", name: "笔记", keep: false }, { id: "card", name: "带照片的证件", keep: true }, { id: "phone", name: "手机", keep: false }, { id: "sticky", name: "便利贴", keep: false },
  { id: "watch", name: "智能手表", keep: false }, { id: "phones", name: "耳机", keep: false }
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
      <ul className={`room-rules ${show(step, 1)}`}><li>门关好，没人进来</li><li>不跟任何人说话</li><li>全程待在摄像头里</li><li>留足 135 分钟，提前登录</li></ul>
    </Frame>
  );
}

/* ───────────── sort：钱和时间，哪个没了 ───────────── */

function SortSlide() {
  return (
    <Frame slideId="sort" eyebrow="七件真会发生的事" title="钱没了，要等，还是没事？" compact>
      <Sorter label="会怎样？" end={<p>钱没了的那三件，都能提前避开：看准时限，对准姓名，读过协议。</p>}
        bins={[{ id: "lost", name: "考试费没了", tone: "coral" }, { id: "wait", name: "得等上一阵", tone: "sunshine" }, { id: "fine", name: "没事", tone: "mint" }]}
        items={[
          { text: "用 gmail 试了三次，才去问公司域名登记没有", sub: "结果：还没登记", to: "wait", chip: "域名", why: "登记域名要 7 到 10 天。页面没坏，试多少次都一样。", no: "还没到付款那一步，钱在。可日子要往后推。" },
          { text: "公司电脑没跑过系统检测，换自己的电脑，过了", sub: "这时还没付款", to: "fine", chip: "检测", why: "付钱之前发现的，换一台就行。", no: "还没付款，也没约时间，什么都没耽误。" },
          { text: "名字手快填错，到了考场和证件对不上", to: "lost", chip: "姓名", why: "不让考，考试费作废，要重新报名。", no: "到了门口才发现，Pearson 不会让你进。这一场等于没了。" },
          { text: "在家考，开考前 40 分钟点了改期", to: "lost", chip: "线上", why: "线上最晚是开考前 1 小时，40 分钟已经过线。", no: "线上的时限是 1 小时。40 分钟，过了没有？" },
          { text: "去考场考，开考前 50 小时点了改期", to: "fine", chip: "考场", why: "考场的时限是 48 小时，还早两个小时。", no: "考场的时限是 48 小时。50 小时，还在线的这一边。" },
          { text: "第一次没过，第二天就想再约", to: "wait", chip: "重考", why: "第一次没过，要等 14 天。", no: "重考有等待期，第一次是 14 天，系统不让你选更早的日子。" },
          { text: "开考前那份保密协议，没点接受", to: "lost", chip: "协议", why: "考试直接结束，而且不退费。", no: "不接受，这场考试就当场结束了，钱也不退。" }
        ]} />
    </Frame>
  );
}

/* ───────────── practice ───────────── */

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


/* ───────────── wrap ───────────── */

function WrapSlide() {
  return <Wrap step={useStep("wrap")} title="日历之外，再记三件事" />;
}

export const slides = [
  <WelcomeSlide key="welcome" />, <DoorSlide key="door" />, <EligSlide key="elig" />, <PathSlide key="path" />, <DocsSlide key="docs" />, <NameSlide key="name" />, <TestSlide key="test" />, <BookSlide key="book" />, <PaySlide key="pay" />, <DeadlineSlide key="deadline" />, <MoveSlide key="move" />, <CheckSlide key="check" />, <StemSlide key="stem" />, <DemoSlide key="demo" />, <RulesSlide key="rules" />, <ExtraSlide key="extra" />, <RoomSlide key="room" />, <SortSlide key="sort" />, <PracticeSlide key="practice" />, <WrapSlide key="wrap" />
];
