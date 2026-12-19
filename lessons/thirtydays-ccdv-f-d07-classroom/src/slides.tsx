import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverFan, Sorter, Stage, Steps, Switch, Tabs, Verdicts } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 7 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["目标", "标准", "已知信息", "输出格式"].map((text) => ({ text }))}><CoverFan items={["1–70 号", "71–140 号", "141–200 号"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">忙不过来，<br />怎么分活？</h1>
        <p className="lead cover-in">拆给 subagent，<br />再选谁来跑循环</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张<b>带交接说明的拆分图</b></p>
      </div>
    </Frame>
  );
}

/* 杯子：年报全文往里倒，标准被挤没；换成摘要就不会 */
function WhySlide() {
  const step = useStep("why");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step) ? { split: step >= 2, read: [1, 20, 50, 50][Math.min(step, 3)] } : { split: false, read: 0 };
  const [own, setOwn] = useState<{ split: boolean; read: number } | null>(null);
  const { split, read } = own ?? taught;
  const level = split ? 10 + read * 0.7 : Math.min(100, 8 + read * 4.4);
  const lost = !split && read >= 18;
  return (
    <Frame slideId="why" eyebrow="盯着那张标准" title="五十份年报，往杯子里倒" tone="night" compact>
      <div className="split mid why">
        <div className="col">
          <Tabs names={["自己全读", "交给 subagent"]} now={split ? 1 : 0} pick={(i) => setOwn({ split: i === 1, read: 0 })} />
          <div className="row"><button type="button" className="big-btn run-btn" disabled={read >= 50} onClick={() => setOwn({ split, read: Math.min(50, read + (read < 5 ? 1 : 9)) })}>{read < 5 ? "读一家" : "再读几家"}</button><b className="read-count">{read} / 50</b></div>
          <p className="say" role="status">{read === 0 ? "点一下，读第一家" : lost ? "杯子满了，标准快看不见了" : split ? "只带回一小条摘要" : "年报全文，都进了主上下文"}</p>
        </div>
        <div className={`jar ${split ? "thin" : ""}`}><div className={`jar-rule ${lost ? "lost" : ""}`}>评判标准</div><i style={{ height: `${level}%` }} /></div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>拆，只有两个理由：<span className="marker dark">隔离上下文</span>，和<span className="marker dark">并行</span></p>
    </Frame>
  );
}

function WhenSlide() {
  return (
    <Frame slideId="when" eyebrow="你来判断" title="这件事，拆不拆？" compact>
      <Sorter slideId="when" at={2} bins={[{ id: "yes", name: "拆", note: "各干各的" }, { id: "no", name: "别拆", note: "要来回商量" }]} items={[
        { text: "80 份简历，每份挑出三条工作经历", bin: "yes", why: "互不相干，可以同时做" },
        { text: "把一篇文章改三轮，每轮都接着上一轮改", bin: "no", why: "一步靠一步，拆开反而丢信息" },
        { text: "翻遍整个代码仓库，只要一句结论：哪里在发邮件", bin: "yes", why: "读很多，主线只要一句话" },
        { text: "前端和后端的字段名，要边写边对", bin: "no", why: "要一直对细节，别硬拆" }
      ]} done="互不相干、原文很长：拆。一步靠一步：别拆" />
    </Frame>
  );
}

const PARTS = ["目标：找出风险条款", "标准：三种情况算风险", "已知信息：我方是采购方", "输出格式：每份一行"];

function HandoffSlide() {
  const step = useStep("handoff");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (isClassroom && step >= 3 ? [true, true, true, true] : isClassroom && step === 2 ? [true, true, false, false] : [false, false, false, false]);
  const [goal, rule, known, format] = on;
  const all = on.every(Boolean);
  const out = !goal ? "“这些合同排版很整齐，条款也很完整。”" : !rule ? "“第 8 条的违约金好像有点高？”，可你没说过多少算高" : !known ? "找到了风险，可它站在了供应商那边" : !format ? "内容都对，写成了六页散文" : "C-208 · 第 8 条 · 无上限赔偿 · “乙方承担全部损失”";
  return (
    <Frame slideId="handoff" eyebrow="交接说明" title="一样一样加，看它交回什么" compact>
      <div className="split">
        <div className="col center">{PARTS.map((p, i) => <Switch key={p} on={on[i]} onChange={(v) => setOwn(on.map((x, k) => (k === i ? v : x)))}>{p}</Switch>)}</div>
        <Stage tone={all ? "good" : "warn"}><div className="col pop-in" key={out}><p>subagent 交回来</p><b className="out">{out}</b>{all && <p>模型没换，换的是交接</p>}</div></Stage>
      </div>
    </Frame>
  );
}

const RUN = [
  { name: "自己写循环", api: "Messages API", need: "审批很特别，每一步按公司规矩记", who: ["你", "你", "你"] },
  { name: "Agent SDK", api: "跑在你的环境里", need: "数据和工具不能离开自己的机器，又想要现成的循环", who: ["SDK", "你", "你"] },
  { name: "Managed Agents", api: "平台托管", need: "没人运维，任务一跑就是几小时", who: ["平台", "你", "平台"] }
];
const JOBS = ["跑循环", "写自己的工具", "管运行环境"];

function RuntimeSlide() {
  const { now, pick } = useFollow("runtime", 3, 1);
  return (
    <Frame slideId="runtime" eyebrow="看约束选" title="点一条约束，看它指向谁" tone="night" compact>
      <div className="split wide-r">
        <div className="col center">{RUN.map((r, i) => <button key={r.name} type="button" className={`need ${i === now ? "on" : ""}`} aria-pressed={i === now} onClick={() => pick(i)}>{r.need}</button>)}</div>
        <Stage><div className="col pop-in" key={now}><p>{RUN[now].api}</p><b className="run-name">{RUN[now].name}</b>
          <div className="jobs">{JOBS.map((j, i) => <p key={j} className={RUN[now].who[i] === "你" ? "" : "theirs"}><span>{j}</span><b>{RUN[now].who[i]}</b></p>)}</div></div></Stage>
      </div>
      {now === 2 && <p className="foot-line small">默认沙箱在平台，官方也支持放到你自己的机器上</p>}
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来修" compact>
      <ExamQuestion practiceId="suppliers"
        en="A research agent reads 50 full annual reports into its main context. After about 20 suppliers it stops following the scoring criteria. Which change addresses this most directly?"
        zh="研究 agent 把 50 份年报全文读进主上下文。读到第 20 家左右，就不按评分标准来了。哪个改法最直接？"
        options={[
          { en: "Repeat the scoring criteria after every single report it reads.", zh: "每读一份，就把评分标准重复一遍。", outcome: "wrong:repeat" },
          { en: "Switch to a model with a larger context window.", zh: "换一个上下文窗口更大的模型。", outcome: "wrong:window" },
          { en: "Give each report to a subagent that gets the criteria and returns a short summary.", zh: "每份交给一个 subagent，写明标准，只带回短摘要。", outcome: "correct" },
          { en: "Ask the user to split the request into several smaller questions before starting.", zh: "让用户先把问题拆成几个小问题。", outcome: "wrong:user" }
        ]} />
    </Frame>
  );
}

function DemoSlide() {
  const step = useStep("demo");
  const lines = [["目标", "找出这批合同里的风险条款", 2], ["标准", "无上限赔偿、单方解约、自动续约超过一年", 2], ["已知信息", "我方是采购方", 3], ["输出格式", "每份一行：编号、条款、类型、原文一句", 3]] as const;
  return (
    <Frame slideId="demo" eyebrow="老师画一张" title="200 份合同，找出风险条款" compact>
      <div className="split wide-r">
        <div className="tree">
          <div className={`tree-top g-coral ${lift(step, 1)}`}><b>主 agent</b><span>分合同，收结果，写总结</span></div>
          <svg viewBox="0 0 560 90" aria-hidden className={step >= 1 ? "" : "pending"}><path d="M280 0 V34 M90 90 V34 H470 V90 M280 34 V90" /></svg>
          <div className={`tree-kids ${lift(step, 1)}`}>{["1–70", "71–140", "141–200"].map((t) => <div key={t} className="g-sky"><b>{t}</b><span>只带摘要</span></div>)}</div>
        </div>
        <ol className="lines">{lines.map(([k, v, at]) => <li key={k} className={step >= at ? "rise" : "pending"}><span>{k}</span><b>{v}</b></li>)}</ol>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>它们之间要对细节吗？不用。<span className="marker">那就拆</span></p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="split-map" title="你的交接说明" file="CCDV-F Day 7 · 拆分图的交接说明"
    teacher={["原文太长，别挤进主线、互不相干，可以同时做", "找出这批合同里的风险条款", "无上限赔偿、单方解约、自动续约超过一年", "每份一行：编号、条款位置、风险类型、原文一句", "Agent SDK"]}
    foot="找个不了解背景的人读一遍"
    steps={[
      { kind: "multi", label: "为什么拆", ask: "哪些是拆给 subagent 的正当理由？", outcome: "wrong:why", hint: "只有两个算数", options: [{ text: "原文太长，别挤进主线", ok: true }, { text: "拆开看着更专业", ok: false }, { text: "互不相干，可以同时做", ok: true }, { text: "agent 越多越聪明", ok: false }] },
      { kind: "write", label: "目标", ask: "你要它做成什么事？", like: "比如：找出这批合同里的风险条款", hint: "写一句能判断做没做完的话" },
      { kind: "write", label: "标准", ask: "什么算，什么不算？", outcome: "wrong:criteria", like: "比如：无上限赔偿、单方解约、自动续约超过一年，算风险", hint: "写具体一点，带个例子", min: 10 },
      { kind: "write", label: "输出格式", ask: "交回来长什么样？", outcome: "wrong:format", like: "比如：每份一行，合同编号、条款位置、风险类型、原文一句", hint: "几行？每行哪几项？", min: 8 },
      { kind: "pick", label: "谁来跑循环", ask: "合同不能离开公司的机器，又想要现成的循环。选谁？", outcome: "wrong:run", hint: "两条约束都要满足", options: [{ text: "默认的 Managed Agents", ok: false }, { text: "Agent SDK", ok: true }, { text: "每人在浏览器里贴合同", ok: false }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["两个理由", "写全四样", "看约束"]} links={[
    { name: "Using subagents effectively", from: "Claude Academy", note: "10 分钟", url: "https://academy.claude.com/courses/introduction-to-subagents/using-subagents-effectively" },
    { name: "Agent SDK overview", from: "Claude Code 文档", note: "看那张对比表，10 分钟", url: "https://code.claude.com/docs/en/agent-sdk/overview" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhySlide key="why" />, <WhenSlide key="when" />, <HandoffSlide key="handoff" />, <RuntimeSlide key="runtime" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="同事常这么说" title="行，还是不行？" tone="night" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "它答非所问，换个更强的模型", ok: false, why: "先看交接写了几样。它只知道你写的那几行" },
      { say: "合同互不相干，分头读", ok: true, why: "能并行，主线也干净，两个理由都占了" },
      { say: "选运行方式，哪个新用哪个", ok: false, why: "看数据放哪、谁来运维、审批怎么做" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
