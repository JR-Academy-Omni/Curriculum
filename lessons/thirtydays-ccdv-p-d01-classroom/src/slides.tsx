import { useMemo, useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, FlipCard, TeacherReply, useSaved } from "./components/cert";
import { Cases, Check, Dial, Spotter, Wrap } from "./components/scenes";
import CoverScene from "./components/CoverScene";
import { DAY_LABEL, Frame, lift, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

type Mark = "lived" | "read" | "new";
const STATES: { id: Mark; label: string }[] = [
  { id: "lived", label: "线上做过" }, { id: "read", label: "读过没做过" }, { id: "new", label: "没接触过" }
];
const LIVED = "遇到 429 会按间隔重试，参数真调过两次，拿得出那份配置";
const READ = "提示注入读过文章，红队演练还没真做过";

type Topic = { id: string; en: string; zh: string };
type Domain = { zh: string; weight: number; topics: Topic[] };
const domain = (no: number, zh: string, weight: number, topics: [string, string][]): Domain => ({ zh, weight, topics: topics.map(([en, name], i) => ({ id: `${no}.${i + 1}`, en, zh: name })) });

const DOMAINS: Domain[] = [
  domain(1, "架构与编排", 17, [["Multi-Agent Orchestration", "多 agent 编排"], ["Durable Execution and State Management", "中断能续跑，状态管得住"], ["Architecture Selection at Scale", "规模大了，架构怎么选"], ["Context and Memory Architecture", "上下文和记忆怎么放"]]),
  domain(2, "集成与可靠性", 20, [["Reliability Engineering for Claude Services", "Claude 服务的可靠性工程"], ["Scale and Throughput Management", "扩容和吞吐管理"], ["Production MCP and Change Management", "生产环境的 MCP 和变更管理"], ["Retrieval and Knowledge Grounding at Scale", "大规模检索，回答有依据"]]),
  domain(3, "可观测与监控", 12, [["Telemetry and Instrumentation", "埋点和遥测"], ["Production Monitoring and Alerting", "线上监控和告警"], ["Trace Analysis at Scale", "大量 trace 怎么分析"]]),
  domain(4, "调试与事故响应", 10, [["Complex Failure Diagnosis", "复杂故障诊断"], ["Incident Response and Learning Loops", "事故响应和复盘改进"]]),
  domain(5, "评估与质量", 12, [["Evaluation System Design", "评估系统设计"], ["LLM-as-Judge Engineering", "让模型当评审"], ["Online Quality Measurement", "线上质量测量"]]),
  domain(6, "成本与延迟", 8, [["Cost Architecture at Scale", "规模化的成本架构"], ["Latency Engineering", "延迟优化"]]),
  domain(7, "护栏与安全", 11, [["Runtime Guardrail Systems", "运行时护栏"], ["Threat Defense and Adversarial Testing for Agentic Systems", "威胁防御和红队测试"], ["Identity, Secrets, and Audit at Scale", "身份、密钥和审计"]]),
  domain(8, "带一队编码 agent", 10, [["Parallel Agent Orchestration for Engineering Work", "多个 agent 并行干工程活"], ["Verification and AI Code Review Operations", "验证和 AI 代码评审"], ["Unattended and Event-Driven Agent Operations", "无人值守、事件触发的 agent"], ["Organization-Wide Coding Agent Configuration", "全组织的编码 agent 配置"]])
];
const TOPIC_COUNT = DOMAINS.reduce((sum, d) => sum + d.topics.length, 0);

/** The two weakest domains: most "没接触过" first, then most "读过没做过", then the heavier exam weight. */
function weakest(marks: Record<string, Mark>): Domain[] {
  const count = (d: Domain, mark: Mark) => d.topics.filter((t) => marks[t.id] === mark).length;
  return [...DOMAINS].sort((a, b) => count(b, "new") - count(a, "new") || count(b, "read") - count(a, "read") || b.weight - a.weight).slice(0, 2);
}

/** The part the teacher is on, or the one the learner tapped. Opened on its own, it starts at the first. */
function useFollow(step: number, last: number): [number, (n: number) => void] {
  const { isClassroom } = useLesson();
  const spoken = !isClassroom ? 0 : Math.max(0, Math.min(last, step));
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  return [tap && tap.step === step ? tap.at : spoken, (at) => setTap({ at, step })];
}

/* ───────────── welcome ───────────── */

const ORBIT = [{ text: "拆 agent" }, { text: "评估门禁" }, { text: "三条告警" }, { text: "事故复盘" }, { text: "红队演练" }, { text: "降级阶梯" }];
const PLAN = [
  { days: "1–3", text: "看清考试，办好报名" },
  { days: "4–27", text: "八个域，一个一个过" },
  { days: "28–30", text: "评审、模考、冲刺" }
];

function NightPhone() {
  return (
    <div className="lock" aria-label="凌晨两点的手机告警">
      <span className="lock-time">02:13</span>
      <div className="lock-card hot"><b>工单助手告警</b><span>429 错误 0.3% → 4%</span></div>
      <div className="lock-card"><b>本月账单</b><span>比上个月翻了一倍</span></div>
      <div className="lock-card"><b>质量抽检</b><span>回复悄悄变短了</span></div>
      <span className="lock-ask">谁来查？</span>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow={`${DAY_LABEL} · 约 ${narration.durationMin} 分钟`} tone="night"
      backdrop={<CoverScene orbit={ORBIT}><div className={`cover-phone float ${step >= 1 ? "lit" : ""}`}><NightPhone /></div></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">这张证考的<br />是上线以后</h1>
        <p className="lead cover-in">Claude Certified Developer – Professional</p>
        <ol className={`plan ${lift(step, 2)}`}>
          {PLAN.map((item, i) => <li key={item.days} className={`plan-${i}`}><b>{item.days}<small>天</small></b><span>{item.text}</span></li>)}
        </ol>
        <p className={`cover-line ${show(step, 3)}`}>三十天，攒出一本你自己的<strong>上线后运行手册</strong></p>
        <div className="cover-phone-flat"><NightPhone /></div>
      </div>
    </Frame>
  );
}

/* ───────────── night：四件半夜会找上门的事 ───────────── */

function NightSlide() {
  return (
    <Frame slideId="night" eyebrow="工单助手上线第二周" title="这四件事，你现在接得住几件？" tone="night">
      <Cases from={1} step={useStep("night")} ask="点一件，看它归考试里的哪一块" items={[
        { tab: "半夜告警响了，谁来查", tag: "监控 · 事故响应", big: "有人盯着，有人先止血", text: "告警该叫醒谁，第一步做什么，都要提前写好", tone: "coral" },
        { tab: "模型升级后，回复悄悄变差", tag: "评估 · 质量", big: "没报错，也得看得出来", text: "靠一套每次都跑的评估，别等客户来说", tone: "sunshine" },
        { tab: "这个月账单翻了一倍", tag: "成本", big: "先找出是哪条路由", text: "没有按路由、按租户记账，就只能猜", tone: "sky" },
        { tab: "工单里藏了一句指令", tag: "护栏 · 安全", big: "它想骗走别的租户的资料", text: "光靠提示词里写“别听它的”，拦不住", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

/* ───────────── idea：F 和 P ───────────── */

const VERSUS = [
  { tab: "主轴", f: "把应用做出来", fs: "Messages API、工具、提示词、Claude Code", p: "把应用运行好", ps: "可靠性、可观测性、评估门禁、成本、护栏" },
  { tab: "评估", f: "会设计一套评估", fs: "知道该测什么、怎么测", p: "评估拦得住坏发布", ps: "评审模型对着人工标注校准过" },
  { tab: "安全", f: "知道注入是什么", fs: "密钥别写死在代码里", p: "护栏一层一层搭", ps: "做红队演练，每个 agent 都有身份和审计" },
  { tab: "Claude Code", f: "会用、会配", fs: "自己一个人用得顺手", p: "带一队 agent", ps: "没人盯着也跑得稳，全组织统一配置" }
];

function IdeaSlide() {
  const step = useStep("idea");
  const [at, pick] = useFollow(step, VERSUS.length - 1);
  const row = VERSUS[at];
  return (
    <Frame slideId="idea" eyebrow="两级认证" title="F 问你会不会做，P 问你扛不扛得住">
      <div className="tabs" role="group" aria-label="对比哪一项">
        {VERSUS.map((item, i) => <button key={item.tab} type="button" className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{item.tab}</button>)}
      </div>
      <div className="versus">
        <section className="vs-f" key={`f${at}`}><span className="vs-tag">Foundations</span><strong>{row.f}</strong><p>{row.fs}</p></section>
        <section className="vs-p" key={`p${at}`}><span className="vs-tag">Professional</span><strong>{row.p}</strong><p>{row.ps}</p></section>
      </div>
    </Frame>
  );
}

/* ───────────── who ───────────── */

function WhoSlide() {
  const step = useStep("who");
  return (
    <Frame slideId="who" eyebrow="谁适合考" title="我够格考吗？翻开这三张">
      <div className="turns three">
        <FlipCard tone="mint" taught={step >= 1} front={<strong>考的是<br />哪些人？</strong>} back={<><strong>管线上的人</strong><span>资深工程师、平台和可靠性工程师、解决方案工程师，对可靠性、质量、成本和安全负责</span></>} />
        <FlipCard tone="sunshine" taught={step >= 2} front={<strong>什么经验<br />才算数？</strong>} back={<><strong>上过线的 agent</strong><span>至少一个，会用工具，跑在生产环境。聊天机器人和摘要器不算</span></>} />
        <FlipCard tone="sky" taught={step >= 4} front={<strong>要先考 <br />F 吗？</strong>} back={<><strong>不强制</strong><span>但 F 的范围是已知前提，题目会直接用。第 3 天带你补</span></>} />
      </div>
    </Frame>
  );
}

/* ───────────── valid：证书管 12 个月 ───────────── */

const MONTHS = [1, 11, 13, 13];
function ValidSlide() {
  const step = useStep("valid");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const month = tap ?? (isClassroom ? MONTHS[Math.min(step, 3)] : 1);
  const state = month > 12 ? "late" : month >= 9 ? "soon" : "ok";
  return (
    <Frame slideId="valid" eyebrow="证书管多久" title="12 个月，从授予那天算起">
      <div className={`valid v-${state}`}>
        <Dial label="拿到证书后，第" unit="个月" min={1} max={14} value={month} onChange={setTap} />
        <div className="year" aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} className={`${i < month ? "on" : ""} ${i >= 12 ? "out" : ""}`}><b>{i + 1}</b></i>)}</div>
        <p className="valid-say" role="status"><strong>{state === "late" ? "过期了，全价重考" : state === "soon" ? "该续证了：免费，不监考" : "有效，放心用"}</strong><span>{state === "late" ? "整门考试重新来一遍，考试费也重新付" : state === "soon" ? "看看这一年改了什么，在 Partner Academy 做一次评估" : "先把到期日写进日历，提前两个月提醒自己"}</span></p>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>考试费由你本人在 <span className="marker">Pearson 结账时</span>付，不在这 30 天课程里</p>
    </Frame>
  );
}

/* ───────────── steps：70 道题的墙 ───────────── */

const FACTS = [
  { big: "120", unit: "分钟", text: "答题时间。签到、说明和问卷另算，一共留 135 分钟" },
  { big: "60 + 10", unit: "", text: "60 道计分，10 道不计分" },
  { big: "不标明", unit: "", text: "屏幕上看不出哪道不计分" }
];

function StepsSlide() {
  const step = useStep("steps");
  const [opened, setOpened] = useState<number[]>([]);
  const last = opened[opened.length - 1];
  return (
    <Frame slideId="steps" eyebrow="考试长什么样" title="70 道题，有 10 道不计分，还不告诉你" tone="night">
      <div className="wall-page">
        <div>
          <div className="wall" role="group" aria-label="70 道题">
            {Array.from({ length: 70 }, (_, i) => (
              <button key={i} type="button" className={opened.includes(i) ? "open" : ""} aria-label={`第 ${i + 1} 题`} onClick={() => setOpened((list) => [...list.filter((n) => n !== i), i])}>{opened.includes(i) ? "?" : i + 1}</button>
            ))}
          </div>
          <p className="wall-say" role="status">{last === undefined ? "点几块试试：哪 10 道不计分？" : `第 ${last + 1} 题计分吗？没有标记，看不出来。所以每道都认真做`}</p>
        </div>
        <ul className="wall-facts">
          {FACTS.map((fact, i) => <li key={fact.big} className={show(step, [4, 0, 2][i])}><strong>{fact.big}{fact.unit && <small>{fact.unit}</small>}</strong><span>{fact.text}</span></li>)}
        </ul>
      </div>
    </Frame>
  );
}

/* ───────────── format ───────────── */

function FormatSlide() {
  return (
    <Frame slideId="format" eyebrow="坐下来之后" title="怎么答、在哪考、用什么语言">
      <Cases step={useStep("format")} items={[
        { tab: "单选和多选", tag: "Select TWO", big: "每道都写明要选几个", text: "先找这个数字，再看选项", tone: "sunshine" },
        { tab: "在哪儿考", tag: "OnVUE / test center", big: "在家线上监考，或去考场", text: "两种都有人全程看着，明天教你怎么选", tone: "sky" },
        { tab: "什么语言", tag: "English / 日本語", big: "没有中文版", text: "从今天起读英文题，中文放在按钮后面", tone: "coral" },
        { tab: "能不能查资料", tag: "closed book", big: "闭卷，翻译工具也不行", text: "笔记、文档、AI 助手，一样都不能开", tone: "mint" }
      ]} />
    </Frame>
  );
}

/* ───────────── score ───────────── */

function ScoreSlide() {
  const step = useStep("score");
  const { isClassroom } = useLesson();
  const [tap, setScore] = useState<number | null>(null);
  const score = tap ?? (isClassroom && step >= 2 ? 720 : 640);
  const pass = score >= 720;
  const at = (n: number) => `${((n - 100) / 900) * 100}%`;
  return (
    <Frame slideId="score" eyebrow="怎么算过" title="720 不是 72%">
      <div className={`meter ${pass ? "pass" : ""}`}>
        <p className="meter-now"><b>{score}</b><span>{pass ? "通过" : "还没过线"}</span></p>
        <div className="meter-track">
          <i className="meter-fill" style={{ width: at(score) }} />
          <i className="meter-line" style={{ left: at(720) }}><em>720</em></i>
          <input type="range" min={100} max={1000} step={5} value={score} aria-label="总量表分" onChange={(e) => setScore(Number(e.target.value))} />
        </div>
        <div className="meter-ends"><span>100</span><span>拖一拖：从 100 到 1000 的量表</span><span>1000</span></div>
      </div>
      <div className="score-notes">
        <p className={show(step, 1)}><strong>为什么不直接给百分比</strong>每份卷子难度会差一点，换成量表分，才好放在一起比</p>
        <p className={show(step, 2)}><strong>720 这条线，固定不动</strong>专家研究定出来的，不跟别人比，也没公布怎么换算成答对几题</p>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>成绩单上还有<span className="marker">各域百分比</span>：只告诉你哪儿弱，不决定过没过</p>
    </Frame>
  );
}

/* ───────────── check ───────────── */

function CheckSlide() {
  return <Check title="同事慌了，你怎么回他？" aside={<aside className="report" aria-label="同事的成绩单">
          <span>总量表分</span><strong>735</strong><em>PASS</em>
          <div><span>其中一个域</span><b>48%</b><i><u /></i></div>
        </aside>} />;
}

/* ───────────── pair：两个最像真的 ───────────── */

const HALVES = [
  { tone: "coral", en: "Every domain must reach 72%.", real: "及格线确实是 720", fake: "变成 72%，还要求每个域都过", at: 1 },
  { tone: "sky", en: "The unscored questions were all in that domain.", real: "确实有 10 道不计分，也不标明", fake: "考完会更正成绩", at: 2 }
];
function PairSlide() {
  const step = useStep("pair");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number[]>([]);
  return (
    <Frame slideId="pair" eyebrow="刚才那道题" title="最像真的这两个，各有一半是编的">
      <div className="halves">
        {HALVES.map((h, i) => { const on = tap.includes(i) || (isClassroom && step >= h.at); return (
          <button key={h.en} type="button" data-sweep className={`half t-${h.tone} ${on ? "open" : ""}`} aria-expanded={on} onClick={() => setTap(tap.includes(i) ? tap.filter((n) => n !== i) : [...tap, i])}>
            <strong lang="en">{h.en}</strong>
            <span><small>真的那半</small>{h.real}</span>
            <em><small>{on ? "编的那半" : "另一半"}</small>{on ? h.fake : "点一下，看哪儿是编的"}</em>
          </button>); })}
      </div>
      <p className={`foot-line ${show(step, 3)}`}>14 天是<span className="marker">整门重考</span>的等待期，没有只补一个域这回事</p>
    </Frame>
  );
}

/* ───────────── report：成绩单 ───────────── */

function ReportSlide() {
  return (
    <Frame slideId="report" eyebrow="考完那一刻" title="成绩单上的四样东西，各管各的">
      <Cases step={useStep("report")} items={[
        { tab: "总量表分", tag: "100–1000", big: "只有它决定过没过", text: "720 或以上就是通过，高出多少都一样", tone: "mint" },
        { tab: "每个域的百分比", tag: "percent correct by domain", big: "告诉你哪儿弱", text: "没过，就照它排复习顺序；过了，也知道该补哪儿", tone: "sunshine" },
        { tab: "屏幕上的“通过”", tag: "当场能看到", big: "还要等一轮安全审核", text: "例行检查，你不用做什么，等着就行", tone: "sky" },
        { tab: "电子徽章", tag: "Credly", big: "审核完，邮件会来找你", text: "顺手加一个个人邮箱，换了公司也还拿得到", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

/* ───────────── demo：时间 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const [minutes, setMinutes] = useState(5);
  const eaten = (minutes * 60) / (7200 / 70);
  return (
    <Frame slideId="demo" eyebrow="老师算笔账" title="一道题卡 5 分钟，赔进去三道">
      <div className="time-page">
        <div className="sums">
          <p><span>120 分钟 ÷ 70 题</span><strong>1 分 43 秒</strong><small>平均每题</small></p>
          <p className={show(step, 2)}><span>每题 90 秒 × 70 题</span><strong>105 分钟</strong><small>还剩 15 分钟回头看标记题</small></p>
        </div>
        <div className={`eat ${show(step, 1)}`}>
          <p className="eat-now">卡住 <b>{minutes}</b> 分钟</p>
          <input type="range" min={1} max={10} value={minutes} aria-label="卡在一道题上的分钟数" onChange={(e) => setMinutes(Number(e.target.value))} />
          <div className="eat-cards" aria-hidden>
            {Array.from({ length: 6 }, (_, i) => <i key={i}><u style={{ height: `${Math.max(0, Math.min(1, eaten - i)) * 100}%` }} /><em>Q</em></i>)}
          </div>
          <p className="eat-say">够平均做 <b>{eaten.toFixed(1)}</b> 道题</p>
        </div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>读两遍没头绪：<span className="marker">先选一个，做标记，往后走</span></p>
    </Frame>
  );
}

/* ───────────── read：第一眼 ───────────── */

const LOOKS = [
  { key: "ask", name: "它问什么", say: "问的是第一步做什么，不是怎么彻底修好" },
  { key: "pick", name: "选几个", say: "写得明明白白：选一个" },
  { key: "clue", name: "线索在哪", say: "最近的变更、指标、反馈，根因就藏在这几处" }
] as const;
const STEM: { text: string; key?: (typeof LOOKS)[number]["key"] }[] = [
  { text: "It is " }, { text: "day two of a canary release", key: "clue" }, { text: ". The ticket assistant's " }, { text: "429 error rate has risen from 0.3% to 4%", key: "clue" },
  { text: ", and reviewers report that its " }, { text: "replies are getting shorter", key: "clue" }, { text: ". What should the on-call engineer " }, { text: "do first", key: "ask" }, { text: "? " }, { text: "(Select one.)", key: "pick" }
];

function ReadSlide() {
  const step = useStep("read");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : isClassroom ? Math.min(step, 3) - 1 : -1;
  const look = LOOKS[at];
  return (
    <Frame slideId="read" eyebrow="读题第一眼" title="先别看选项，先找三样东西">
      <p className={`stem ${look ? `look-${look.key}` : ""}`} lang="en">{STEM.map((part) => <span key={part.text} className={part.key ? `k-${part.key}` : undefined}>{part.text}</span>)}</p>
      <div className="looks" role="group" aria-label="三样东西">
        {LOOKS.map((item, i) => <button key={item.key} type="button" className={`look-btn b-${item.key} ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => setTap({ at: i, step })}><b>{i + 1}</b>{item.name}</button>)}
      </div>
      <p className="look-say" role="status">{look ? look.say : "点上面三个按钮，看看它们藏在题干的哪里"}</p>
    </Frame>
  );
}

/* ───────────── first：四个都能做 ───────────── */

function FirstSlide() {
  return (
    <Frame slideId="first" eyebrow="还是刚才那道题：do first" title="四个都能做，哪个该排第一？" tone="night">
      <Cases from={1} step={useStep("first")} ask="先自己选一个，再往下听" items={[
        { tab: "把重试次数调大", tag: "加大力度", big: "已经在限流，还多敲几次门", text: "429 是请求太多，重试越多越堵", tone: "coral" },
        { tab: "换一个更大的模型", tag: "没查就换", big: "线索没有指向模型能力", text: "刚动过的是灰度，先看它改了什么", tone: "sunshine" },
        { tab: "给 429 多加一张图", tag: "事后记账", big: "有用，可它止不了血", text: "客户这会儿还在收短回复", tone: "sky" },
        { tab: "停住灰度，退回上一版", tag: "第一步", big: "先止血，再慢慢查", text: "最近的变更正好对得上，退回去最快也最稳", tone: "mint" }
      ]} />
    </Frame>
  );
}

/* ───────────── mark：三种状态 ───────────── */

function MarkSlide() {
  return (
    <Frame slideId="mark" eyebrow="填表之前" title="“做过”和“读过”，差在拿不拿得出东西">
      <Cases step={useStep("mark")} items={[
        { tab: "线上做过", tag: "Reliability Engineering", big: "拿得出配置、日志或告警规则", text: "429 的重试间隔真调过两次，改动记录还在", tone: "mint" },
        { tab: "读过没做过", tag: "Threat Defense", big: "讲得出道理，没亲手试过", text: "知道提示注入是什么，红队演练一次没做过", tone: "sunshine" },
        { tab: "没接触过", tag: "从零开始也行", big: "连它会从哪儿出事都没想过", text: "标出来不丢人，后面就往这儿多放时间", tone: "coral" }
      ]} />
    </Frame>
  );
}

/* ───────────── practice：25 个考点 ───────────── */

type Marks = Record<string, Mark>;
/** The two rows the teacher filled while explaining. */
const TEACHER: Marks = { "2.1": "lived", "7.2": "read" };

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("self-check");
  const { isClassroom } = useLesson();
  const [marks, setMarks] = useSaved<Marks>("ccdv-p:self-check", {});
  const [why, setWhy] = useSaved<string>("ccdv-p:self-check-why", "");
  const [open, setOpen] = useState(0);
  const [result, setResult] = useState(false);
  const [proved, setProved] = useState(false);
  const count = Object.keys(marks).length;
  const lived = Object.values(marks).filter((mark) => mark === "lived").length;
  const weak = useMemo(() => weakest(marks), [marks]);
  const filled = (d: (typeof DOMAINS)[number]) => d.topics.filter((topic) => marks[topic.id]).length;

  const set = (id: string, mark: Mark) => {
    const next = { ...marks, [id]: mark };
    setMarks(next);
    const domain = DOMAINS[open];
    if (!marks[id] && domain.topics.every((topic) => next[topic.id])) {
      const todo = DOMAINS.findIndex((d) => d.topics.some((topic) => !next[topic.id]));
      if (todo >= 0) window.setTimeout(() => setOpen(todo), 450);
    }
  };
  const finish = () => {
    if (count === TOPIC_COUNT) { setResult(true); return; }
    setOpen(DOMAINS.findIndex((d) => filled(d) < d.topics.length));
    submit("wrong:blank");
  };

  if (revealed && outcome !== "correct") {
    return (
      <Frame slideId="practice" eyebrow="你来做" title="老师填好的两行" compact>
        <div className="filled">
          {DOMAINS.flatMap((d) => d.topics).filter((topic) => TEACHER[topic.id]).map((topic) => (
            <article key={topic.id}><p><strong>{topic.zh}</strong><span lang="en">{topic.en}</span></p><b className={`mark-${TEACHER[topic.id]}`}>{STATES.find((s) => s.id === TEACHER[topic.id])!.label}</b>
              <em>{topic.id === "2.1" ? LIVED : READ}</em></article>
          ))}
        </div>
      </Frame>
    );
  }
  if (result) {
    const copy = [`CCDV-P 25 个考点自评`, ...DOMAINS.flatMap((d, i) => [`\n域 ${i + 1} ${d.zh}`, ...d.topics.map((t) => `- ${t.en}（${t.zh}）：${STATES.find((s) => s.id === marks[t.id])!.label}`)]), `\n最弱的两个域：${weak.map((d) => d.zh).join("、")}`, `为什么弱：${why}`].join("\n");
    const ready = (lived === 0 || proved) && why.trim().length > 0;
    return (
      <Frame slideId="practice" eyebrow="你来做" title="后面 29 天，先往这两个域使劲" compact>
        <div className="weak-page">
          <div className="weak">
            {weak.map((d) => <article key={d.zh}><small>域 {DOMAINS.indexOf(d) + 1} · 占 {d.weight}%</small><strong>{d.zh}</strong><span>没接触过 {d.topics.filter((t) => marks[t.id] === "new").length} 条，读过没做过 {d.topics.filter((t) => marks[t.id] === "read").length} 条</span></article>)}
          </div>
          <div className="weak-ask">
            {lived > 0 && (
              <div className="prove"><p>标了“线上做过”的 {lived} 条，说得出是哪个系统、哪一次吗？</p>
                <div><button type="button" className={`ghost-btn ${proved ? "on" : ""}`} aria-pressed={proved} onClick={() => setProved(true)}>都说得出</button>
                  <button type="button" className="ghost-btn" disabled={outcome === "correct"} onClick={() => { setProved(false); setResult(false); setOpen(DOMAINS.findIndex((d) => d.topics.some((t) => marks[t.id] === "lived"))); submit("wrong:proof"); }}>有说不出的，回去改</button></div></div>
            )}
            <label className="why"><span>写一句：为什么我觉得它弱？</span><input value={why} maxLength={80} placeholder="比如：告警都是别人配的，我没写过规则" onChange={(e) => setWhy(e.target.value)} /></label>
            {outcome === "correct"
              ? <div className="done-row"><CopyButton text={copy} label="复制我的自评表" /><button type="button" className="ghost-btn" onClick={() => setResult(false)}>回去看看表</button></div>
              : <div className="done-row"><button type="button" className="big-btn" disabled={!ready} onClick={() => submit("correct")}>就是这两个，存好</button><button type="button" className="ghost-btn" onClick={() => setResult(false)}>回去改表</button></div>}
            <TeacherReply practiceId="self-check" outcome={outcome === "correct" ? outcome : null} />
          </div>
        </div>
      </Frame>
    );
  }
  const domain = DOMAINS[open];
  return (
    <Frame slideId="practice" eyebrow="你来做" title="25 个考点，老老实实点一遍" compact>
      <div className="board">
        <nav className="board-nav" aria-label="八个域">
          {DOMAINS.map((d, i) => (
            <button key={d.zh} type="button" className={`${i === open ? "on" : ""} ${filled(d) === d.topics.length ? "full" : ""}`} aria-current={i === open ? "step" : undefined} onClick={() => setOpen(i)}>
              <b>{filled(d) === d.topics.length ? "✓" : i + 1}</b><span>{d.zh}</span><small>{filled(d)}/{d.topics.length}</small>
            </button>
          ))}
        </nav>
        <section className="board-main" key={open}>
          {domain.topics.map((topic) => (
            <article key={topic.id} className={marks[topic.id] ? `is-${marks[topic.id]}` : ""}>
              <p><strong>{topic.zh}</strong><span lang="en">{topic.en}</span></p>
              <div role="group" aria-label={topic.zh}>
                {STATES.map((state) => <button key={state.id} type="button" className={`m-${state.id} ${marks[topic.id] === state.id ? "on" : ""}`} aria-pressed={marks[topic.id] === state.id} onClick={() => set(topic.id, state.id)}>{state.label}</button>)}
              </div>
            </article>
          ))}
        </section>
      </div>
      <div className="board-foot">
        {!isClassroom && (outcome === "wrong:proof" || (outcome === "wrong:blank" && count < TOPIC_COUNT)) ? <TeacherReply practiceId="self-check" outcome={outcome} /> : <div className="board-bar"><i style={{ width: `${(count / TOPIC_COUNT) * 100}%` }} /></div>}<span>{count} / {TOPIC_COUNT}</span>
        <button type="button" className="big-btn" onClick={finish}>圈出我最弱的两个域</button>
      </div>
    </Frame>
  );
}

/* ───────────── verify ───────────── */

function PlanSlide() {
  return (
    <Frame slideId="plan" eyebrow="帮同事看一眼" title="这份备考计划，有四行要改" tone="night">
      <Spotter mono={false} title="小周的 CCDV-P 备考计划" ask="点你觉得不对的那几行" done="四行都找到了。也对照一下你自己的计划" lines={[
        { t: "1. 先考下 Foundations，才能报 Professional", hit: "官方没有这个要求。F 的内容要补，但不用停下来等那张证" },
        { t: "2. 60 道计分题，答对 43 道就稳了", hit: "43 是拿 72% 乘出来的。官方没公布换算，这条线是假的" },
        { t: "3. 平均每题 1 分 43 秒，每题争取 90 秒", miss: "这行没问题，能省出 15 分钟回头看" },
        { t: "4. 多选题先看清要选几个", miss: "这行没问题，题干里会写明" },
        { t: "5. 太难的直接空着，反正有 10 道不计分", hit: "你分不出是哪 10 道。先选一个，标记，有时间再回来" },
        { t: "6. MCP 文档读完了，自评标“线上做过”", hit: "读完文档是“读过没做过”。拿得出配置或日志，才算做过" },
        { t: "7. 考完看各域百分比，决定先补哪个域", miss: "这行没问题，它就是拿来诊断的" }
      ]} />
    </Frame>
  );
}

/* ───────────── wrap ───────────── */

function WrapSlide() {
  return <Wrap step={useStep("wrap")} title="表填完了，把这三条也放进去" />;
}

export const slides = [
  <WelcomeSlide key="welcome" />, <NightSlide key="night" />, <IdeaSlide key="idea" />, <WhoSlide key="who" />, <ValidSlide key="valid" />, <StepsSlide key="steps" />, <FormatSlide key="format" />, <ScoreSlide key="score" />, <CheckSlide key="check" />, <PairSlide key="pair" />, <ReportSlide key="report" />, <DemoSlide key="demo" />, <ReadSlide key="read" />, <FirstSlide key="first" />, <MarkSlide key="mark" />, <PracticeSlide key="practice" />, <PlanSlide key="plan" />, <WrapSlide key="wrap" />
];
