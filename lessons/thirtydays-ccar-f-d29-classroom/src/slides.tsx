import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Dial, Order, Pits, Spot, Steps, Switch, Tabs, Verdict, Wrap, vars } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 29 facts: CLAUDE_CERT_FAMILY.md, SYLLABUS_OFFICIAL.md section 7, and the official pages linked on the last slide.

/* ───────────── 改期的界线 ───────────── */

function WindowSlide() {
  const step = useStep("window");
  const [where, setWhere] = useState("home");
  const [left, setLeft] = useState(30);
  useEffect(() => { if (Number.isFinite(step)) { setWhere(step === 0 ? "home" : "center"); setLeft(step === 0 ? 6 : step === 2 ? 60 : 30); } }, [step]);
  const line = where === "home" ? 1 : 48, ok = left >= line;
  return (
    <Frame slideId="window" eyebrow="讲解" title="最晚什么时候能改期">
      <div className="track29" style={vars({ "--line": `${(line / 72) * 100}%`, "--at": `${(left / 72) * 100}%` })}><span className="open29" data-free>改得动</span><i className="line29"><em data-free>{line} 小时</em></i><b className={ok ? "" : "late"} data-free>{left}</b><u data-free>开考</u></div>
      <div className="duo even film-foot"><div className="side-col"><Switch value={where} onChange={setWhere} options={[{ id: "home", label: "在家考", good: true }, { id: "center", label: "去考场", good: true }]} /><Dial label={`离开考还有 ${left} 小时`} min={0} max={72} value={left} onChange={setLeft} /></div><Verdict good={ok} big={ok ? "还能改，不加价" : "过线了"}>{ok ? "原来的价格，给你留着。" : "现在再改，考试费就没了。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 名字 ───────────── */

function NameSlide() {
  const step = useStep("name");
  const [fixed, setFixed] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setFixed(step >= 3); }, [step]);
  return (
    <Frame slideId="name" eyebrow="讲解" title="一个字母都别差" tone="night">
      <div className="ids"><div className="id29"><em>护照</em><b>LIN</b><b>YUE <mark>HAN</mark></b></div><span aria-hidden>{fixed ? "=" : "≠"}</span><div className={`id29 form29${fixed ? " ok29" : ""}`}><em>报名资料</em><b>LIN</b><b>YUE {fixed ? <mark>HAN</mark> : <s aria-hidden />}</b>{fixed && <i>已锁定</i>}</div></div>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setFixed(!fixed)}>{fixed ? "从头再看" : "改这一次"}</button><p className="say">{fixed ? "对上了，也锁上了。再想自己改，要等一年。" : "右边少了什么？"}</p></div>
    </Frame>
  );
}

/* ───────────── 保密协议 ───────────── */

function NdaSlide() {
  const step = useStep("nda");
  const [mode, setMode] = useState("yes");
  useEffect(() => { if (Number.isFinite(step)) setMode(step === 1 ? "no" : "yes"); }, [step]);
  const yes = mode === "yes";
  return (
    <Frame slideId="nda" eyebrow="讲解" title="开考前，还有一道门">
      <div className="duo">
        <div className={`gate29${yes ? " open" : ""}`}><div className="room29"><b>{yes ? "1 / 60" : ""}</b></div><div className="leaf29 l" data-free><span>NDA</span></div><div className="leaf29 r" data-free><span>保密</span></div></div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "yes", label: "接受", good: true }, { id: "no", label: "不接受", good: false }]} /><Verdict good={yes} big={yes ? "门开了，开考" : "结束，不退费"}>{yes ? "题目、选项、场景，都留在里面。" : "别到了这一步，才第一次见它。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 清桌子 ───────────── */

const THINGS = ["手机", "手表", "耳机", "纸和笔", "笔记", "第二块屏幕"];
function DeskSlide() {
  const step = useStep("desk");
  const [gone, setGone] = useState<string[]>([]);
  useEffect(() => { if (Number.isFinite(step)) setGone(step <= 0 ? [] : step === 1 ? THINGS.slice(0, 5) : THINGS); }, [step]);
  const left = THINGS.length - gone.length;
  return (
    <Frame slideId="desk" eyebrow="讲解" title="桌子上，什么都别留" tone="night">
      <div className="table29"><div className="laptop29"><i aria-hidden /><b>考试</b></div>{THINGS.map((t, i) => <button key={t} type="button" className={`thing t${i}${gone.includes(t) ? " gone" : ""}`} disabled={gone.includes(t)} onClick={() => setGone((all) => [...all, t])}>{t}</button>)}</div>
      <div className="ask-row"><p className="say">{left ? `还剩 ${left} 样，点一下拿走` : "干净了。门关上，就你一个人。"}</p>{!left && <button type="button" className="solid-btn" onClick={() => setGone([])}>再清一遍</button>}</div>
    </Frame>
  );
}

const Ticket = () => <div className="ticket29"><em>周六</em><b>09:30</b><p><span>证件</span><span>名字</span><span>电脑</span></p></div>;

export const slides = [
  <Cover title={["别倒在", "考场门外"]} lead="会做题，还得进得去。考前这几件事，一件一件排掉。" chips={["2 次提问", "动手做 2 件"]} orbit={["改期", "时区"]} art={<Ticket />} />,
  <WindowSlide />, <NameSlide />, <NdaSlide />, <DeskSlide />,
  <Frame slideId="env" eyebrow="讲解" title="考哪儿，就在哪儿测"><Tabs slideId="env" follow={[0, 1, 2, 3]} panels={[
    { tab: "电脑", big: "考哪台，测哪台", text: "借来的电脑测过了，不算数。", tone: "sky", art: <div className="pair29"><b>测</b><i>=</i><b>考</b></div> }, { tab: "网络", big: "同一个网络", text: "在公司测，回家考，等于没测。", tone: "mint", art: <div className="pair29 off"><b>公司</b><i>≠</i><b>家里</b></div> }, { tab: "VPN", big: "测之前，就关掉", text: "代理也一起关，最好用自己的电脑。", tone: "coral", art: <div className="knob29"><i /><b>VPN 已关</b></div> }, { tab: "拿不准", big: "去考场", text: "家里不安静，网不稳，就别赌。", tone: "sun", art: <div className="pair29"><b>去考场</b></div> }
  ]} /></Frame>,
  <Check slideId="check" practiceId="thirty-hours" question="Your test center exam starts in 30 hours, and a work release just landed on the same day. What is true?" options={[
    ["I can still move it for free.", "wrong:free"], ["I can switch to online instead.", "wrong:online"], ["It is too late to move it and keep the fee.", "correct"], ["Not showing up costs nothing.", "wrong:skip"]
  ]} art={<div className="left29"><em>离开考</em><b>30</b><span>小时</span></div>} />,
  <Check slideId="check2" practiceId="second-change" question="You changed your profile name last month. Your new passport is spelled differently. What do you do?" options={[
    ["Edit the profile again.", "wrong:again"], ["Email certification support early.", "correct"], ["Bring the expired passport.", "wrong:old"], ["Explain it at check-in.", "wrong:door"]
  ]} art={<div className="left29 lock29"><em>自己改名</em><b>1 / 1</b><span>这一年，用完了</span></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="从开考往回排" tone="night"><Steps slideId="demo" follow={[0, 1, 2, 3]} rows={[
    { k: "周六上午", v: "开考。先把它写下来", tone: "sun" }, { k: "周五上午", v: "看确认邮件，对证件", tone: "sky", note: "别漏了时区" }, { k: "周五下午", v: "跑系统检测", tone: "coral", note: "没过，还来得及换" }, { k: "周五晚上", v: "清桌子，睡觉", tone: "mint", note: "第二天早点登录" }
  ]} says={["倒着排，就不会漏。", "日期、时间、时区，三样都看。", "留出半天，专门给意外。", "迟到太久，就按没来算。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="排一排这 48 小时"><Order practiceId="plan-48h" ask="接下来，做什么？" done="抄进日历，照着走" pool={["clear", "fix", "mail", "login", "check"]} steps={[
    { id: "mail", text: "看确认邮件：日期、时间、时区", rank: 1 }, { id: "check", text: "关掉 VPN，跑系统检测", rank: 2 }, { id: "fix", text: "没过？换电脑，或者改期", rank: 3 }, { id: "clear", text: "前一晚，桌子清空", rank: 4 }, { id: "login", text: "当天，提前登录", rank: 5 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这张清单，哪里不对" tone="night"><Spot practiceId="fix-checklist" ask="点出会出事的三条。" lines={[
    { id: "mail", text: "确认邮件里的时区，看过了" }, { id: "net", text: "在公司测网络，回家里考", fault: "要同一个网络" }, { id: "id", text: "护照没过期，名字一个字母一个字母对过" }, { id: "screen", text: "第二块屏幕关掉，放在桌上就行", fault: "要搬走" }, { id: "remind", text: "最晚改期的时间，写进日历了" }, { id: "vpn", text: "VPN 先开着，考试的时候再关", fault: "测之前就关" }
  ]} /></Frame>,
  <Pits title="这三句话，划掉它" play="strike" pits={[
    { short: "先付钱", wrong: "先付了钱再说。", right: "先测，再付", why: "测不过，换电脑、换考场都还来得及。" },
    { short: "公司电脑", wrong: "用公司电脑，一样的。", right: "用自己的", why: "安全软件可能拦住监考程序。" },
    { short: "差不多", wrong: "名字差不多就行。", right: "一个字母都别差", why: "对不上，可能进不去。" }
  ]} />,
  <Wrap lines={[["1 小时，48 小时", "在家考，去考场，过线就没钱"], ["一个字母都别差", "自己改名，一年一次"], ["考哪台，测哪台", "桌子清空，早点登录"]]} tomorrow="最后一课。考场里的两个小时，怎么走。" />,
  <ClosingSlide links={[
    { kind: "官方页面", title: "Anthropic 考试页 · Pearson VUE", why: "约考、改期、监考要求，考前再核对一次", time: "5 分钟", url: "https://www.pearsonvue.com/us/en/anthropic.html" },
    { kind: "官方页面", title: "认证常见问题 · Partner Academy", why: "名字、证件、重考，先来这儿查", time: "10 分钟", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" }
  ]} />
];
