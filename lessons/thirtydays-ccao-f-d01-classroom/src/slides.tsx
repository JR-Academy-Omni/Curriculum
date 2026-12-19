import { type CSSProperties, type ReactNode, useState } from "react";

// Day 1 · 考试地图. One page per narration section, in the same order.

import { Ask, Judge } from "./blocks";
import { DOMAINS, TeacherReply, withQuiz, Wrap } from "./cert";
import CoverScene from "./components/CoverScene";
import { parallax } from "./components/kit";
import { CopyButton, Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* ───────────── 1 · 封面 ───────────── */

function ExamTicket() {
  return (
    <div className="ticket">
      <p className="ticket-code">CCAO-F</p>
      <div className="ticket-facts">
        <span><strong>70</strong>道题</span>
        <span><strong>120</strong>分钟</span>
        <span><strong>720</strong>分及格</span>
      </div>
      <p className="ticket-foot">不考写代码，考工作里的判断</p>
    </div>
  );
}

function Welcome() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="Day 1" tone="night" backdrop={
      <CoverScene orbit={DOMAINS.map((d) => ({ text: d.short }))}>
        <div className="cover-result"><ExamTicket /></div>
      </CoverScene>
    }>
      <div className="cover-copy" {...parallax}>
        <h1 className="hero-title cover-in">考试地图</h1>
        <p className="lead">先看清它考什么，<br />今天就把报名启动</p>
        <ul className={`haul ${show(step, 2)}`}>
          <li><b>1</b>六个域的自评表</li>
          <li><b>2</b>日历上的目标日期</li>
          <li><b>3</b>发给匠人的开通消息</li>
        </ul>
        <div className="cover-result-phone"><ExamTicket /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · 这张证考什么 ───────────── */

const NOT_TESTED = ["写代码", "调接口", "背价格", "背上下文窗口多大", "背速率限制"];
const ROLES = ["运营", "市场", "项目管理", "HR", "顾问"];

function What() {
  const step = useStep("what");
  const [pick, setPick] = useState<number | null>(null);
  return (
    <Frame slideId="what" eyebrow="认识 CCAO-F" title="考的是判断，不是写代码" compact>
      <div className="what01">
        <div className="who01 b-card tint-sky">
          <p className="full01">Claude Certified<br />Associate, Foundations</p>
          <p className="roles01">{ROLES.map((r) => <span key={r}>{r}</span>)}</p>
          <small>Anthropic 官方认证里，给业务岗位的一门</small>
        </div>
        <div className={`not01 ${show(step, 1)}`}>
          <h2>不考这些</h2>
          <p>{NOT_TESTED.map((t) => <span key={t}>{t}</span>)}</p>
        </div>
        <div className={`item01 ${show(step, 2)}`}>
          <h2>考的是：此刻先做哪一步</h2>
          <div className="lines01" aria-hidden><i /><i /><i /></div>
          <div className="ways01" role="group" aria-label="四个听着都有道理的做法">
            {["A", "B", "C", "D"].map((l, i) => <button key={l} type="button" aria-pressed={pick === i} className={pick === i ? "on" : ""} onClick={() => setPick(i)}><b>{l}</b><span>做法 {l}</span></button>)}
          </div>
          <p className="said01" role="status">{pick === null ? "一个工作场景，四个听着都有道理的做法。点一个。" : "听着有道理没用。题目问的是，此刻最该先做的那一个。"}</p>
        </div>
        <p className={`zhou01 ${show(step, 3)}`}><b>小周</b>“是不是考写提示词？”<em>只对了一小半</em></p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 六根柱子 ───────────── */

const PLAIN = [
  { what: "把需求说清楚：要什么、给谁看、有什么限制。", ask: "拿回来的全是套话，第一步该补什么？" },
  { what: "答案到手以后，判断它靠不靠谱，先查哪里。", ask: "读着很顺的一段话，你凭什么敢用？" },
  { what: "普通对话、Project、研究功能，挑对的那个来用。", ask: "这件事该开新对话，还是放进 Project？" },
  { what: "哪一步交给 Claude，哪一步必须留给人。", ask: "检查点该放在第几步？" },
  { what: "资料怎么放，说明怎么写，答歪了怎么查。", ask: "资料越堆越多，先清理什么？" },
  { what: "哪些数据能给它，哪些事不该让它做决定。", ask: "这份名单，能不能直接贴进去？" }
];

function Bars({ lit, onPick, extra }: { lit: (i: number) => boolean; onPick?: (i: number) => void; extra?: (i: number) => ReactNode }) {
  return (
    <div className="bars" data-noclip role="group" aria-label="六个域的权重">
      {DOMAINS.map((d, i) => (
        <button key={d.no} type="button" className={`bar tint-${d.tint}${lit(i) ? " lit" : ""}`} aria-pressed={lit(i)} disabled={!onPick}
          style={{ "--w": d.weight } as CSSProperties} onClick={() => onPick?.(i)}>
          <strong>{d.weight}<small>%</small></strong>
          <span className="column"><i /></span>
          <em>域 {d.no}<br />{d.short}</em>
          {extra?.(i)}
        </button>
      ))}
    </div>
  );
}

function DomainMap() {
  const step = useStep("map");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const taught = isClassroom && picked === null ? (step === 1 ? 0 : 1) : null;
  const selected = picked ?? taught ?? 1;
  const domain = DOMAINS[selected];
  return (
    <Frame slideId="map" eyebrow="六个域" title="柱子越高，占分越多" tone="night">
      <div className="map">
        <Bars lit={(i) => i === selected} onPick={setPicked} />
        <div className="map-side" aria-live="polite">
          <p className="map-big">{domain.weight}%</p>
          <h2>域 {domain.no} · {domain.full}</h2>
          <p>{PLAIN[selected].what}</p>
          <p className="map-ask">{PLAIN[selected].ask}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4、5 · 六个域，一个一个过 ───────────── */

const CARDS = [
  { en: "Task Definition and Prompting", scene: "请 Claude 写一则活动通知，拿回来，日期、读者、语气全是它猜的。", ask: "下一步怎么办？", picks: ["补背景", "拆成几步", "换个办法"], from: 2 },
  { en: "Output Evaluation and Quality Control", scene: "一段摘要读着很顺，你却发现它把两个产品的功能混在了一起。", ask: "这份东西怎么处理？", picks: ["直接用", "改了再用", "请懂行的人更正"], from: 6 },
  { en: "Capability, Model, and Context Selection", scene: "随口回一句群消息，和写一份给董事会的分析。", ask: "该用同一档模型吗？", picks: ["同一档", "分开选"], from: 11 },
  { en: "Workflow Design and Integration", scene: "每周一的客户周报：取数、写稿、发出去，一共五步。", ask: "哪一步不能全交给 Claude？", picks: ["取数", "写稿", "发出去"], from: 16 },
  { en: "Configuration and Knowledge Management", scene: "一条每次都要遵守的规矩，加上一堆参考文件。", ask: "各放在哪里？", picks: ["规矩写进说明", "文件放进资料"], from: 21 },
  { en: "Responsible Use, Data Protection, and Governance", scene: "经理想让 Claude 直接定下谁能进面试，再原样通知候选人。", ask: "这个用法……", picks: ["适合", "加了防护才适合", "根本不该这样"], from: 24 }
];

function DomainCard({ i, headAt, askAt, step }: { i: number; headAt: number; askAt: number; step: number }) {
  const d = DOMAINS[i];
  const c = CARDS[i];
  const [pick, setPick] = useState<string | null>(null);
  return (
    <div className="dcard01">
      <div className={`dhead01 b-card tint-${d.tint} ${show(step, headAt)}`}>
        <b>域 {d.no} · {d.weight}%</b>
        <strong>{d.full}</strong>
        <small>{c.en}</small>
      </div>
      <div className={`dq01 tint-${d.tint} ${show(step, askAt)}`}>
        <p className="scene01">{c.scene}</p>
        <p className="ask01">{c.ask}</p>
        <div className="picks01" role="group" aria-label={`域 ${d.no} 的选择`}>
          {c.picks.map((p) => <button key={p} type="button" aria-pressed={pick === p} className={pick === p ? "on" : ""} onClick={() => setPick(p)}>{p}</button>)}
        </div>
        <p className="said01" role="status">{pick ? `这一类题，第 ${c.from} 天起讲。现在只要认得它的样子。` : "点一个，看看你怎么想。"}</p>
      </div>
    </div>
  );
}

function DomainsA() {
  const step = useStep("domains-a");
  return (
    <Frame slideId="domains-a" eyebrow="一个域一个域过" title="域一到域三" compact>
      <div className="dcards01">{[0, 1, 2].map((i) => <DomainCard key={i} i={i} headAt={i * 2} askAt={i * 2 + 1} step={step} />)}</div>
      <p className={`project01 ${show(step, 5)}`}><b>Project</b>claude.ai 里自带聊天记录和资料库的独立工作间，能放固定的说明和文件</p>
    </Frame>
  );
}

function DomainsB() {
  const step = useStep("domains-b");
  return (
    <Frame slideId="domains-b" eyebrow="一个域一个域过" title="域四到域六" compact>
      <div className="dcards01">{[3, 4, 5].map((i, k) => <DomainCard key={i} i={i} headAt={k * 2} askAt={k * 2 + 1} step={step} />)}</div>
    </Frame>
  );
}

/* ───────────── 6 · 先看哪里 ───────────── */

const COUNTS = [9, 12, 9, 11, 9, 10];
const FOCUS_TABS = ["加起来", "折算", "先补哪里", "小周", "四个词"];
const FLUENCY = [
  { en: "Delegation", zh: "决定哪些活自己做，哪些交给 AI", tint: "coral" },
  { en: "Description", zh: "把事情跟 AI 说清楚", tint: "sky" },
  { en: "Discernment", zh: "带着判断看它的输出", tint: "mint" },
  { en: "Diligence", zh: "对用 AI 这件事负责到底", tint: "sunshine" }
];

function Focus() {
  const step = useStep("focus");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const [weak, setWeak] = useState<number[]>([]);
  const tab = picked ?? (isClassroom ? Math.min(step, 4) : 0);
  const lit = (i: number) => (tab === 0 ? i === 1 || i === 5 : tab === 2 ? weak.includes(i) : tab === 3 ? i === 0 : true);
  const first = [...weak].sort((a, b) => DOMAINS[b].weight - DOMAINS[a].weight);
  return (
    <Frame slideId="focus" eyebrow="先看哪里" title="时间有限，先照顾分量大的" tone="night">
      <div className="map focus01">
        <Bars lit={lit} onPick={tab === 2 ? (i) => setWeak(weak.includes(i) ? weak.filter((x) => x !== i) : [...weak, i]) : undefined}
          extra={tab === 1 ? (i) => <u className="cnt01">≈{COUNTS[i]} 题</u> : undefined} />
        <div className="map-side" aria-live="polite">
          <div className="tabs01" role="group" aria-label="看哪一块">
            {FOCUS_TABS.map((t, i) => <button key={t} type="button" aria-pressed={tab === i} className={`b-pill${tab === i ? " on" : ""}`} onClick={() => setPicked(i)}>{t}</button>)}
          </div>
          {tab === 0 && <><p className="map-big">37%</p><h2>域二 20% + 域六 17%</h2><p>写提示词的域一，只有 15%。</p></>}
          {tab === 1 && <><p className="map-big">60</p><h2>道计分题，按百分比折算</h2><p className="map-ask">官方指南只给百分比，这是大概数，不是保证。</p></>}
          {tab === 2 && <>
            <h2>点柱子，标出你觉得自己弱的</h2>
            <p className="map-ask" role="status">{first.length ? `先补：${first.map((i) => `域 ${DOMAINS[i].no} ${DOMAINS[i].short}`).join("、")}` : "分量大、又是你弱的，排在前面。"}</p>
            <p>过没过只看总分，弱的一块可以拿别的块补，但哪一块都别彻底空着。</p>
          </>}
          {tab === 3 && <><h2>小周只练了这一根</h2><p className="map-ask">不是最高的那根。评估和数据，要从今天起排进日程。</p></>}
          {tab === 4 && <>
            <h2>AI Fluency 的四个词</h2>
            <ul className="fluent01">{FLUENCY.map((f) => <li key={f.en} className={`tint-${f.tint} ${show(step, 5)}`}><b>{f.en}</b><span>{f.zh}</span></li>)}</ul>
          </>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 考场里的样子 ───────────── */

function Format() {
  const step = useStep("format");
  const [dot, setDot] = useState<number | null>(null);
  const [mins, setMins] = useState(40);
  const at = Math.min(70, Math.floor((mins * 70) / 120) + 1);
  return (
    <Frame slideId="format" eyebrow="考场里的样子" title="七十题，一百二十分钟" compact>
      <div className="fm01">
        <div className="fm-left01">
          <div className="dots01" role="group" aria-label="七十道题">
            {Array.from({ length: 70 }, (_, i) => <button key={i} type="button" aria-label={`第 ${i + 1} 题`} aria-pressed={dot === i} className={dot === i ? "on" : ""} onClick={() => setDot(i)} />)}
          </div>
          <p className="said01" role="status">{dot === null ? (step >= 1 ? "其中 10 题不计分。点一颗，猜猜是不是它。" : "每题写明要选几个。及格线 720，待会儿讲。") : "没有人告诉你。每一题都当成计分题来做。"}</p>
          <div className={`lang01 ${show(step, 2)}`}><span>English</span><span>日本語</span><span className="no">中文</span><em>不能开浏览器翻译</em></div>
        </div>
        <div className={`clock01 ${show(step, 3)}`}>
          <h2>时间怎么花</h2>
          <label>已经用了 <b>{mins}</b> 分钟
            <input type="range" min={0} max={120} step={5} value={mins} aria-label="已经用了几分钟" onChange={(e) => setMins(Number(e.target.value))} /></label>
          <p className="at01">平均速度，该做到第 <b>{at}</b> 题</p>
          <p>每题一分四十几秒；加上签到、说明和考后问卷，整场按约 135 分钟留。</p>
        </div>
        <div className={`stuck01 ${show(step, 4)}`}>
          <h2>读了两遍还拿不准</h2>
          <ol><li>选最可能的</li><li>有标记就标上</li><li>往下走</li></ol>
          <p>留空，等于放弃一次选对的机会</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · 一道题怎么读 ───────────── */

const READ_OPTS = [
  { en: "Paste a shorter version of the rules each time.", zh: "每次贴短一点的规矩。", why: "还是每次都在手贴", ok: false },
  { en: "Put the format and rules in a Project's instructions and start each summary there.", zh: "把格式和规矩写进 Project 的说明，每次从那里开始。", why: "前提放到别处，不用再贴", ok: true },
  { en: "Switch to the largest model for every summary.", zh: "每份摘要都换最大的模型。", why: "模型大小，跟重复交代无关", ok: false },
  { en: "Add \"follow the format carefully\" to each new message.", zh: "每条新消息加一句“认真按格式来”。", why: "她照样每次都要打一遍", ok: false }
];
const METHOD = ["末句问什么", "条件框在哪", "线索指向哪", "哪几个可以排掉"];

function Read() {
  const step = useStep("read");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const mark = (n: number) => (step >= n ? " on" : "");
  const shown = (i: number) => mine.includes(i) || (isClassroom && step >= (READ_OPTS[i].ok ? 4 : 3));
  return (
    <Frame slideId="read" eyebrow="一道英文题，慢慢读" title="先看末句，再找条件和线索" compact>
      <div className="read01">
        <div className="stem01">
          <p data-noclip>A recruiter turns interview notes into a one-page summary <span className={`c${mark(1)}`}>every week</span>. Each time, she opens <span className={`c${mark(1)}`}>a new chat</span> and pastes <span className={`c${mark(1)}`}>the same format and house rules</span>, which takes <span className={`k${mark(2)}`}>about ten minutes</span>. <span className={`l${mark(0)}`}>What should she change first?</span></p>
          <small>招聘专员每周把面试笔记整理成一页摘要。每次都新开对话，贴同样的格式和规矩，要花大约十分钟。她该先改哪一处？</small>
        </div>
        <div className="opts01" role="group" aria-label="四个选项">{READ_OPTS.map((o, i) => (
          <button key={o.en} type="button" aria-pressed={shown(i)} className={shown(i) ? (o.ok ? "ok" : "no") : ""} onClick={() => setMine([...new Set([...mine, i])])}>
            <b>{"ABCD"[i]}</b><span>{o.en}<small>{o.zh}</small></span>{shown(i) && <em>{o.why}</em>}
          </button>
        ))}</div>
        <ol className={`method01 ${show(step, 5)}`}>{METHOD.map((m) => <li key={m}>{m}</li>)}</ol>
      </div>
    </Frame>
  );
}

/* ───────────── 9 · 课堂提问 ───────────── */

const Check = () => (
  <Ask practiceId="scaled-score" title="小周想错在哪儿？"
    scene={<blockquote className="b-quote tint-coral"><span>“720 分嘛，我答对七成多就够了。”</span><small>你的同事 · 小周</small></blockquote>}
    en="What is wrong with his reasoning?" zh="他的想法，错在哪里？"
    options={[
      { en: "He reads a scaled score as a percentage of correct answers.", zh: "他把量表分，当成了答对的百分比。", outcome: "correct" },
      { en: "He forgets that every domain must reach 72%.", zh: "他忘了每个域都得到 72%。", outcome: "wrong:domain" },
      { en: "He ignores how well the other candidates do.", zh: "他没考虑别的考生考得怎么样。", outcome: "wrong:curve" },
      { en: "He forgets to add the unscored questions back.", zh: "他忘了把不计分的题加回来。", outcome: "wrong:unscored" }
    ]} />
);

/* ───────────── 10 · 720 ───────────── */

const REPORT_ROWS = DOMAINS.map((d) => d.short);

function Score() {
  const step = useStep("score");
  const [view, setView] = useState<"see" | "judge">("see");
  const { isClassroom } = useLesson();
  const now = isClassroom && step >= 4 ? "judge" : view;
  return (
    <Frame slideId="score" eyebrow="分数怎么看" title="720 是量表上的一个位置" compact>
      <div className="b-switch" role="group" aria-label="看哪一部分">
        <button type="button" aria-pressed={now === "see"} className={now === "see" ? "on" : ""} onClick={() => setView("see")}>看懂它</button>
        <button type="button" aria-pressed={now === "judge"} className={now === "judge" ? "on" : ""} onClick={() => setView("judge")}>判断几句</button>
      </div>
      {now === "see" ? (
        <div className="sc01">
          <div className={`b-wash tint-sunshine ${show(step, 0)}`}>
            <h2>一百到一千</h2>
            <div className="rail01" data-noclip><i /><span className="lo">100</span><span className="hi">1000</span><b>720</b></div>
            <p>及格线站在量表上的一个位置</p>
          </div>
          <div className={`b-wash tint-sky ${show(step, 1)}`}>
            <h2>不同场的卷子</h2>
            <div className="forms01"><span>卷 A</span><span>卷 B</span><i>→</i><strong>同一把尺子</strong></div>
            <p>难度略有差别，也放到一起量。没有答对率的换算表</p>
          </div>
          <div className={`b-wash tint-mint ${show(step, 2)}`}>
            <h2>固定的线</h2>
            <div className="line01" data-noclip><span>别人</span><span>别人</span><span>别人</span><b>720</b><i /></div>
            <p>不跟同场的人比，别人考得好，线不挪</p>
          </div>
          <div className={`b-wash tint-bubblegum ${show(step, 3)}`}>
            <h2>成绩单</h2>
            <div className="report01">{REPORT_ROWS.map((r) => <span key={r}>{r}<i /></span>)}</div>
            <p>各域百分比是诊断单，过没过只看总分</p>
          </div>
        </div>
      ) : (
        <Judge yes="官方的意思" no="听来的误会" items={[
          { say: "成绩单上域四的百分比比别的域低，这次就肯定没通过。", truth: false, why: "各域百分比只是诊断，过没过只看总分，没有哪个域要单独过线。" },
          { say: "拿到 720，在哪一场卷子上都是同一条及格线。", truth: true, why: "量表分的用意，就是让不同场次的卷子放在同一把尺子上。" },
          { say: "成绩单只给一个总分，不告诉你哪个域弱。", truth: false, why: "成绩单会给每个域答对的百分比，拿它决定补哪里。" }
        ]} />
      )}
    </Frame>
  );
}

/* ───────────── 11 · 报名这道门 ───────────── */

const MAILS = [
  { label: "Gmail", ok: false }, { label: "QQ 邮箱", ok: false }, { label: "163 邮箱", ok: false }, { label: "Outlook", ok: false },
  { label: "伙伴组织的公司域名邮箱", ok: true }
];
const ROUTE = [
  { who: "你 · 今天", what: "发消息给匠人", at: 3 },
  { who: "匠人", what: "准备公司域名邮箱和账号，需要时间", at: 3 },
  { who: "你本人", what: "登录 Partner Academy，点 Register，确认姓名", at: 4 },
  { who: "你本人", what: "Continue to Pearson，选线上监考或考场，自己结账", at: 5 }
];

function Register() {
  const step = useStep("register");
  const { isClassroom } = useLesson();
  const [mail, setMail] = useState<number | null>(null);
  const shown = mail ?? (isClassroom && step >= 3 ? 4 : isClassroom && step >= 1 ? 0 : null);
  const open = shown !== null && MAILS[shown].ok;
  return (
    <Frame slideId="register" eyebrow="报名" title="这道门，只认公司域名邮箱" tone="night">
      <div className="gate-row">
        <div className={`gate${open ? " open" : ""}${shown !== null && !open ? " shut" : ""}`}>
          <div className="gate-inside"><strong>Register</strong><span>可以报名了</span></div>
          <div className="gate-leaf left" /><div className="gate-leaf right" />
          <p className="gate-name">Partner Academy</p>
        </div>
        <div className="mails">
          <h2>拿哪个邮箱去敲门？</h2>
          <div className="mail-list" role="group" aria-label="邮箱类型">
            {MAILS.map((m, i) => <button key={m.label} type="button" aria-pressed={shown === i} className={shown === i ? (m.ok ? "ok" : "no") : ""} onClick={() => setMail(i)}>{m.label}</button>)}
          </div>
          <p className="mail-say" role="status">{shown === null ? "点一个试试。" : open ? "门开了。域名挂在 Claude Partner Network 的组织上，它就认你。" : "进不去。不是网不好，也不是你点错了，个人邮箱就是注册不了。"}</p>
        </div>
      </div>
      <ol className="stairs">
        {ROUTE.map((r) => <li key={r.what} className={`${r.who === "匠人" ? "by-jr" : "by-me"} ${show(step, r.at)}`}><b>{r.who}</b><span>{r.what}</span></li>)}
      </ol>
      <p className={`validity ${show(step, 5)}`}>线上监考 <b>OnVUE</b> 或考场；考试费不含在课程里，金额看结账页</p>
    </Frame>
  );
}

/* ───────────── 12 · 证书有多久 ───────────── */

function Renew() {
  const step = useStep("renew");
  const [month, setMonth] = useState(6);
  const lapsed = month > 12;
  return (
    <Frame slideId="renew" eyebrow="拿到证书以后" title="有效期十二个月" compact>
      <div className="rn01">
        <div className={`b-wash tint-mint ${show(step, 0)}`}>
          <h2>十二个月，属于你</h2>
          <div className="months01" aria-hidden>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</div>
          <p>证书属于你个人，换了公司也跟着你走</p>
        </div>
        <div className={`b-wash tint-sky ${show(step, 1)}`}>
          <h2>换了公司</h2>
          <div className="move01"><span>旧公司</span><i>→</i><span>新公司</span></div>
          <p>证书不用转。在 Credly 的个人资料里加个人邮箱，徽章一直看得到</p>
        </div>
        <div className={`b-wash tint-sunshine ${show(step, 2)}`}>
          <h2>拿证后第 {month} 个月</h2>
          <input type="range" min={1} max={14} value={month} aria-label="拿证后第几个月" onChange={(e) => setMonth(Number(e.target.value))} />
          <p className={`state01${lapsed ? " out" : ""}`} role="status">{lapsed ? "已过期：要按全价，把整场考试重考一遍" : "在有效期内：可以做免费、不监考的续证评估"}</p>
        </div>
        <div className={`b-wash tint-coral ${show(step, 3)}`}>
          <h2>日历上留个提醒</h2>
          <p className="memo01">续证的完整细则，官方说临近第一批证书到期时再公布</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 13 · 三十天怎么走 ───────────── */

const SEGMENTS = [
  { days: "1–5", name: "交代任务", domain: "域一", tint: "coral", extra: "" },
  { days: "6–10", name: "判断输出", domain: "域二", tint: "sky", extra: "" },
  { days: "11–15", name: "选对能力和模型", domain: "域三", tint: "mint", extra: "第 15 天：15 道题的阶段测，检验前三个域" },
  { days: "16–20", name: "放进工作流", domain: "域四", tint: "sunshine", extra: "" },
  { days: "21–25", name: "配置、知识、用例边界", domain: "域五，加域六的开头", tint: "bubblegum", extra: "" },
  { days: "26–30", name: "数据与合规", domain: "域六", tint: "sky2", extra: "第 28、29 天各一整套模考，120 分钟 70 题；第 30 天约考和考前 48 小时" }
];

function Plan() {
  const step = useStep("plan");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const seg = picked ?? (isClassroom ? (step === 0 ? 0 : step === 1 ? 3 : step === 2 ? 5 : null) : null);
  const s = seg === null ? null : SEGMENTS[seg];
  return (
    <Frame slideId="plan" eyebrow="三十天" title="六段，每段五天" compact>
      <div className="segs01" role="group" aria-label="六段">
        {SEGMENTS.map((x, i) => (
          <button key={x.days} type="button" aria-pressed={seg === i} className={`b-card tint-${x.tint}${seg === i ? " on" : ""} ${show(step, i < 3 ? 0 : 1)}`} onClick={() => setPicked(i)}>
            <b>第 {x.days} 天</b><strong>{x.name}</strong><small>{x.domain}</small>
          </button>
        ))}
      </div>
      <p className="seg-say01" role="status">{s ? (s.extra || `${s.domain}：${s.name}`) : "点一段，看看它讲什么"}</p>
      <div className={`marks01 ${show(step, 2)}`}><span><b>15</b>阶段测</span><span><b>28</b>整卷 A</span><span><b>29</b>整卷 B</span><span><b>30</b>约考</span></div>
      <div className={`rhythm01 ${show(step, 3)}`}><span>听课十几到二十分钟</span><span>一个小练习</span><span>五道小测</span><em>每天可以按半小时到一小时留时间</em></div>
      <div className={`date01 ${show(step, 4)}`}><span>第 30 天</span><i>→</i><span>几天缓冲</span><i>→</i><strong>目标日期</strong></div>
    </Frame>
  );
}

/* ───────────── 14 · 演示 ───────────── */

const DEMO_PROMPT = "我打算考 Claude 认证 Associate。我在运营岗，平时每天用 Claude 写活动文案，但很少核对数字，也没配过 Project。请帮我排一个备考的重点顺序。";
const REPLY = [
  { text: "先补“评估输出”。你很少核对数字，这是最大的风险。", domain: 1, ok: true, verdict: "站得住。域二占 20%，最高，又正好是他的弱项。" },
  { text: "再补 Project 的配置。你没有配过，需要动手练几次。", domain: 4, ok: true, verdict: "站得住。域五占 15%，没做过的，就得补。" },
  { text: "合规和数据保护放到最后，考前浏览一遍就可以。", domain: 5, ok: false, verdict: "这条要改。域六占 17%，比域五还高，往前挪。" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const line = picked ?? (isClassroom && step >= 5 ? 2 : null);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="它说得很顺，那我先核一遍" compact>
      <div className="demo1">
        <div className="talk">
          <p className="me">{DEMO_PROMPT}</p>
          <div className={`claude ${show(step, 1)}`}>
            <b>Claude</b>
            <p>按你的情况，我建议这样安排：</p>
            {REPLY.map((r, i) => (
              <button key={r.text} type="button" aria-pressed={line === i} className={line === i ? (r.ok ? "ok" : "fix") : ""} onClick={() => setPicked(i)}>
                <i>{i + 1}</i><span>{r.text}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={`ruler ${show(step, 2)}`}>
          <h2>拿权重表来对</h2>
          <p className={`versions01 ${show(step, 3)}`}><span>旧版：7 个域 · 60 题</span><i>→</i><b>现行：6 个域 · 70 题</b></p>
          {DOMAINS.map((d, i) => (
            <div key={d.no} className={`rule tint-${d.tint}${line !== null && REPLY[line].domain === i ? " hit" : ""}`} style={{ "--w": d.weight } as CSSProperties}>
              <span>{d.short}</span><i><u /></i><b>{d.weight}%</b>
            </div>
          ))}
          <p className={`ruling ${line === null ? "" : REPLY[line].ok ? "ok" : "fix"}`} role="status">{line === null ? "点左边 Claude 的每一句，看它站不站得住。" : REPLY[line].verdict}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 15 · 自评怎么打分 ───────────── */

const LEVELS = ["1 基本没碰过", "2", "3 用过，说不清为什么", "4", "5 天天用，能给同事讲"];
const ZHOU = [4, 2, 3, 2, 2, 3];

function Rate() {
  const step = useStep("rate");
  const [scores, setScores] = useState(ZHOU);
  const gaps = DOMAINS.map((d, i) => d.weight * (5 - scores[i]));
  const order = DOMAINS.map((_, i) => i).sort((a, b) => gaps[b] - gaps[a]);
  return (
    <Frame slideId="rate" eyebrow="自评" title="小周的六个分数，怎么排" compact>
      <ol className={`levels01 ${show(step, 0)}`}>{LEVELS.map((l) => <li key={l}>{l}</li>)}</ol>
      <p className={`ask-self01 ${show(step, 1)}`}>这件事出错了，我说得出先查哪里吗？说不出，就别给四分。</p>
      <div className={`sm01 ${show(step, 2)}`}>
        {DOMAINS.map((d, i) => (
          <div key={d.no} className={`sm-row01 tint-${d.tint}`}>
            <span><b>{d.short}</b>{d.weight}%</span>
            <div role="group" aria-label={`${d.full}，小周打几分`}>
              {[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-pressed={scores[i] === n} className={scores[i] >= n ? "on" : ""} onClick={() => setScores(scores.map((s, j) => (j === i ? n : s)))}>{n}</button>)}
            </div>
            <em className={show(step, 3)}>{d.weight} × {5 - scores[i]} = <b>{gaps[i]}</b></em>
            <u className={`rank01 ${show(step, 4)}`}>{order.indexOf(i) + 1}</u>
          </div>
        ))}
      </div>
      <p className={`sm-note01 ${show(step, 3)}`}>权重乘上离五分差几分，数大的先补。这是排顺序的土办法，不是官方算法。点分数改改看。</p>
    </Frame>
  );
}

/* ───────────── 16 · 你来做 ───────────── */

const MESSAGE = "你好，我在学 30 天突破 CCAO-F。请为我准备报名要用的公司域名邮箱和账号，需要我提供什么，告诉我就行。";
const DAY = 24 * 60 * 60 * 1000;
const daysUntil = (value: string) => Math.round((new Date(`${value}T00:00:00`).getTime() - new Date(new Date().toDateString()).getTime()) / DAY);

function Practice() {
  const { outcome, revealed, submit } = usePractice("start-plan");
  const [scores, setScores] = useState<(number | null)[]>(DOMAINS.map(() => null));
  const [date, setDate] = useState("");
  const [sent, setSent] = useState(false);
  const [changed, setChanged] = useState(false);
  const days = date ? daysUntil(date) : null;
  const rated = scores.every((s) => s !== null);
  const done = outcome === "correct" || revealed;
  const gaps = DOMAINS.map((d, i) => d.weight * (5 - (scores[i] ?? 5)));
  const top = rated ? Math.max(...gaps) : 0;
  const weakest = rated && top > 0 ? DOMAINS.filter((_, i) => gaps[i] === top) : [];
  const table = [`我的 CCAO-F 自评${date ? `（目标日期 ${date}）` : ""}`, ...DOMAINS.map((d, i) => `域 ${d.no} ${d.full} ${d.weight}%：${scores[i] ?? "-"} 分`)].join("\n");
  const finish = () => {
    setChanged(false);
    if (!rated || days === null || !sent) submit("other");
    else if (scores.every((s) => (s ?? 0) >= 4)) submit("wrong:high");
    else if (days <= 30) submit("wrong:date");
    else submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="打分、定日子、发消息" compact>
      <div className="do1">
        <div className="rate">
          {DOMAINS.map((d, i) => (
            <div key={d.no} className={`rate-row tint-${d.tint}`}>
              <span><b>{d.short}</b>{d.weight}%</span>
              <div role="group" aria-label={`${d.full}，打几分`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" className={(scores[i] ?? 0) >= n ? "on" : ""} aria-pressed={scores[i] === n} aria-label={`${n} 分`} disabled={done}
                    onClick={() => { setChanged(true); setScores(scores.map((s, j) => (j === i ? n : s))); }}>{n}</button>
                ))}
              </div>
            </div>
          ))}
          <p className="rate-key"><span>1 · 基本没碰过</span><span>5 · 能给同事讲</span></p>
        </div>
        <div className="plan">
          <label className="when"><b>目标日期</b>
            <input type="date" value={date} disabled={done} onChange={(e) => { setChanged(true); setDate(e.target.value); }} />
            <span>{days === null ? "排在第 30 天之后，再留几天缓冲" : days < 0 ? "这天已经过去了" : `还有 ${days} 天`}</span>
          </label>
          <div className="msg"><p>{MESSAGE}</p><CopyButton text={MESSAGE} label="复制消息" /></div>
          <button type="button" className={`sent${sent ? " on" : ""}`} aria-pressed={sent} disabled={done} onClick={() => { setChanged(true); setSent(!sent); }}><i>{sent ? "✓" : ""}</i>消息已经发给匠人</button>
          {done && weakest.length > 0 && <p className="weakest">先补：{weakest.map((d) => d.short).join("、")}</p>}
          <div className="do-actions">
            {!done && <button type="button" className="run-btn" onClick={finish}>做完了</button>}
            <CopyButton text={table} label="复制自评表" disabled={!rated} />
          </div>
          {outcome && !changed && <TeacherReply practiceId="start-plan" outcome={outcome} />}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 17 · 小结 ───────────── */

const Close = () => (
  <Wrap also={{ title: "认证常见问题（Anthropic Partner Academy）", href: "https://anthropic-partners.skilljar.com/page/faq-certifications", length: "10 分钟" }} title="今天带走三件事"
    keeps={[
      { big: "20%", text: "占分最高的是评估输出，不是写提示", tint: "sky" },
      { big: "720", text: "是量表分，不是答对 72%", tint: "sunshine" },
      { big: "今天", text: "就启动报名，认的是公司域名邮箱", tint: "coral" }
    ]}
    next="一个结构完整的 prompt 长什么样。先想好一句你这周真发过的话。"
    watch={{ title: "Lesson 2B: The 4D Framework", why: "前面那四个词，先混个脸熟。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=W4Ua6XFfX9w", length: "5 分 20 秒" }} />
);

export const slides = withQuiz([<Welcome />, <What />, <DomainMap />, <DomainsA />, <DomainsB />, <Focus />, <Format />, <Read />, <Check />, <Score />, <Register />, <Renew />, <Plan />, <Demo />, <Rate />, <Practice />, <Close />]);
