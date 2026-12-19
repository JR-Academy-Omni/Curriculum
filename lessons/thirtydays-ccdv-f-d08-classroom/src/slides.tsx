import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Runner, Say, Sorter, Spots, Steps, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 8 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["必须", "每次", "绝不", "没有例外"].map((text) => ({ text }))}><CoverSlab big={<>先过<br />这道门</>} stamp="hook" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">有些事，<br />别靠自觉</h1>
        <p className="lead cover-in">交给 hook，<br />再学会看 trace</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一道<b>工具调用前的检查</b></p>
      </div>
    </Frame>
  );
}

/* 一百个格子：prompt 那边每次漏的位置不一样，hook 那边一个不漏 */
const LEAKS = [[], [37], [12, 78], [55], [4, 63, 91], [29, 86]];

function WhySlide() {
  const step = useStep("why");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ hook: boolean; runs: number } | null>(null);
  const taught = isClassroom && Number.isFinite(step) ? { hook: step >= 2, runs: step >= 2 ? 1 : step } : { hook: false, runs: 0 };
  const { hook, runs } = own ?? taught;
  const leaks = hook || !runs ? [] : LEAKS[((runs - 1) % (LEAKS.length - 1)) + 1];
  return (
    <Frame slideId="why" eyebrow="规则：删文件之前，必须先问" title="跑一百次，会漏吗？" tone="night" compact>
      <div className="split wide-r">
        <div className="col center">
          <Tabs names={["写在 prompt 里", "放进 hook"]} now={hook ? 1 : 0} pick={(i) => setOwn({ hook: i === 1, runs: 0 })} />
          <div className="row"><button type="button" className="big-btn run-btn" onClick={() => setOwn({ hook, runs: runs + 1 })}>{runs ? "再跑一百次" : "跑一百次"}</button></div>
          <Say>{!runs ? "一个格子，就是删一次文件" : hook ? "一次都没漏" : `漏了 ${leaks.length} 次，没问就删了`}</Say>
        </div>
        <div className={`dots ${runs ? "ran" : ""}`} key={`${hook}-${runs}`} aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={leaks.includes(i) ? "leak" : ""} style={{ animationDelay: `${(i % 10) * 28 + Math.floor(i / 10) * 28}ms` }} />)}</div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>“大多数时候”和<span className="marker dark">“每一次”</span>，中间差一个 hook</p>
    </Frame>
  );
}

function WhereSlide() {
  return (
    <Frame slideId="where" eyebrow="听题干里的词" title="这条要求，放哪儿？" compact>
      <Sorter slideId="where" at={2} bins={[{ id: "p", name: "Prompt", note: "偏好" }, { id: "pre", name: "调用前 hook", note: "先查再做" }, { id: "post", name: "调用后 hook", note: "做完就办" }, { id: "deny", name: "权限规则 + hook", note: "永远不许" }]} items={[
        { text: "回复客户，口气轻松一点", bin: "p", why: "口气是偏好，偶尔偏一点没关系" },
        { text: "付款之前，必须查过欺诈名单", bin: "pre", why: "“之前必须”，没查过就拦下" },
        { text: "每次改完文件，都跑一遍格式化", bin: "post", why: "“每次改完”，做完马上接着办" },
        { text: "删库的命令，谁让跑都不行", bin: "deny", why: "没有商量，直接不许" },
        { text: "摘要尽量控制在三句以内", bin: "p", why: "“尽量”，就是偏好" },
        { text: "每次调用工具，都留一条日志", bin: "post", why: "做完都要记一笔" }
      ]} done="听到“必须、每次、绝不”，就放进代码" />
    </Frame>
  );
}

/* trace 门诊：每张图是一段 trace，宽度是占用，颜色是类型 */
type Bar = { t: string; w: number; c: string };
const TRACES: { name: string; rows: Bar[][]; miss: number; why: string }[] = [
  { name: "停不下来", rows: [[{ t: "查天气", w: 22, c: "sky" }, { t: "查天气", w: 22, c: "sky" }, { t: "查天气", w: 22, c: "sky" }, { t: "查天气", w: 22, c: "sky" }], [{ t: "第 31 轮", w: 30, c: "coral" }, { t: "第 32 轮", w: 30, c: "coral" }, { t: "还在跑", w: 30, c: "coral" }]], miss: 0, why: "按 stop_reason 判断，再加最大轮数和预算" },
  { name: "走早了", rows: [[{ t: "文字：我帮你查一下", w: 48, c: "mint" }, { t: "工具调用：查订单", w: 44, c: "sunshine" }], [{ t: "循环结束，工具没跑", w: 94, c: "coral" }]], miss: 1, why: "别只看第一块，看 stop_reason 是不是 tool_use" },
  { name: "塞满了", rows: [[{ t: "要求", w: 9, c: "mint" }, { t: "报告原文", w: 84, c: "coral" }], [{ t: "报告原文", w: 60, c: "coral" }, { t: "又一份原文", w: 34, c: "coral" }]], miss: 2, why: "大段原文交给 subagent 去读，只带回摘要" },
  { name: "隔天又问", rows: [[{ t: "周一：你在哪个时区？", w: 56, c: "sky" }, { t: "布里斯班", w: 36, c: "mint" }], [{ t: "周二：你在哪个时区？", w: 56, c: "coral" }]], miss: 3, why: "写到外面存好，下次开始时读回来" },
  { name: "聊长了忘", rows: [[{ t: "第 1 轮：叫我陈老师", w: 50, c: "mint" }, { t: "…二十多轮…", w: 42, c: "sky" }], [{ t: "第 30 轮：“好的，小陈”", w: 60, c: "coral" }]], miss: 4, why: "压缩历史，清掉旧的工具结果，关键要求放稳" }
];
const MISSING = ["终止控制", "终止判断", "subagent 隔离", "跨会话记忆", "上下文管理"];

function DoctorSlide() {
  const { now, pick, step } = useFollow("doctor", 5);
  const { isClassroom } = useLesson();
  const [solved, setSolved] = useState<number[]>([]);
  const [bad, setBad] = useState<number | null>(null);
  // Each spoken line covers two traces: the last one named on that line is on screen.
  const at = isClassroom && Number.isFinite(step) && solved.length === 0 ? Math.max(0, [0, 1, 3, 4][Math.min(step, 3)]) : now;
  const t = TRACES[at];
  const done = solved.includes(at) || (isClassroom && step >= 1 && solved.length === 0);
  return (
    <Frame slideId="doctor" eyebrow="看图，选它缺什么" title="trace 门诊" tone="night" compact>
      <Tabs names={TRACES.map((x, i) => `${i + 1} ${x.name}`)} now={at} pick={(i) => { pick(i); setBad(null); if (!solved.length) setSolved([-1]); }} />
      <div className="trace" key={at}>{t.rows.map((row, r) => <div key={r}>{row.map((b, i) => <i key={i} className={`g-${b.c}`} style={{ width: `${b.w}%` }}>{b.t}</i>)}</div>)}</div>
      <div className="cures" data-practice="doctor">{MISSING.map((m, i) => <button key={m} type="button" {...(import.meta.env.DEV ? { "data-a": i === t.miss ? "1" : "0" } : {})} disabled={done && i !== t.miss}
        className={done && i === t.miss ? "hit" : bad === i ? "missed" : ""} onClick={() => { if (i === t.miss) { setBad(null); setSolved((s) => [...s, at]); } else setBad(i); }}>{m}</button>)}</div>
      <Say>{done ? t.why : bad !== null ? "不是这个。看看问题出在哪个时候" : "它缺哪一样？"}</Say>
      {solved.includes(at) && at < 4 && <button type="button" className="big-btn go next-case" onClick={() => { pick(at + 1); setBad(null); }}>下一位</button>}
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="监管要求" compact>
      <ExamQuestion practiceId="fraud"
        en="Regulators require every claim above a threshold to be checked against a fraud list before the payout tool runs, with no exceptions. In testing, the agent sometimes skips the check. Which change meets the requirement?"
        zh="监管要求：超过一定金额的理赔，付款工具运行前必须查欺诈名单，没有例外。测试中 agent 有时会跳过。哪个改法满足要求？"
        options={[
          { en: "Move the rule to the top of the system prompt and mark it as critical for every claim.", zh: "把规则挪到 system prompt 最上面，标成关键。", outcome: "wrong:prompt" },
          { en: "Use a more capable model for claims above the threshold.", zh: "超过金额的理赔，换更强的模型。", outcome: "wrong:model" },
          { en: "Add several examples in which the agent checks the list before paying.", zh: "加几个先查名单再付款的范例。", outcome: "wrong:examples" },
          { en: "Block the payout tool in a pre-tool hook unless a fraud check is recorded.", zh: "付款工具前加 hook，没有查过的记录就拦下。", outcome: "correct" }
        ]} />
    </Frame>
  );
}

function DemoSlide() {
  return (
    <Frame slideId="demo" eyebrow="老师加一道检查" title="明天要不要带伞？" tone="night" compact>
      <Runner slideId="demo" nodes={["用户", "模型", "检查", "查天气"]} follow={[[0, 0], [0, 2], [0, 4], [1, 3]]} tracks={[
        { name: "拦下，交回错误", frames: [
          { on: 0, say: "“明天要不要带伞？”他没说城市", log: "user: 明天要不要带伞？" },
          { on: 1, say: "模型想查天气，城市填了个空", log: "tool_use: get_weather {\"city\": \"\"}" },
          { on: 2, say: "检查拦下，工具没有跑", log: "is_error: 城市不能为空，请给一个城市名，比如 Brisbane", tone: "warn" },
          { on: 1, say: "模型读到错误，知道少了什么", log: "stop_reason: tool_use → 再来一轮" },
          { on: 0, say: "“你在哪个城市？”它自己改过来了", log: "assistant: 你在哪个城市？", tone: "good" }
        ] },
        { name: "拦下，抛异常", frames: [
          { on: 0, say: "同一句话，还是没说城市", log: "user: 明天要不要带伞？" },
          { on: 1, say: "模型照样填了个空", log: "tool_use: get_weather {\"city\": \"\"}" },
          { on: 2, say: "检查也拦了，可它抛了异常", log: "ValueError: city is empty", tone: "bad" },
          { on: 0, say: "循环崩了，用户什么都没等到", log: "程序已退出", tone: "bad" }
        ] }
      ]} />
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="gate-and-trace" title="你的检查，和三张诊断" file="CCDV-F Day 8 · 工具调用前的检查"
    teacher={["必填的参数不能空", "城市不能为空，请给一个城市名，比如 Brisbane", "跨会话记忆", "上下文管理", "subagent 隔离"]}
    foot="今晚装上，故意触发一次"
    steps={[
      { kind: "pick", label: "我的检查", ask: "工具跑之前，你先查什么？", options: [{ text: "必填的参数不能空" }, { text: "只许查名单里的城市" }, { text: "金额超过上限就拦" }] },
      { kind: "write", label: "交回的错误", ask: "拦下以后，你交回哪句话？", outcome: "wrong:message", like: "比如：城市不能为空，请给一个城市名，比如 Brisbane", hint: "写清哪里不对，再给一个对的例子", min: 10 },
      { kind: "pick", label: "每天早上重新问时区", ask: "agent 每天早上都重新问一遍时区。缺什么？", outcome: "wrong:timezone", hint: "隔了一天才忘", options: [{ text: "上下文管理", ok: false }, { text: "跨会话记忆", ok: true }, { text: "终止控制", ok: false }] },
      { kind: "pick", label: "第三十轮叫错称呼", ask: "聊到第三十轮，开始叫错最初说好的称呼。缺什么？", outcome: "wrong:name", hint: "同一次聊天里忘的", options: [{ text: "上下文管理", ok: true }, { text: "跨会话记忆", ok: false }, { text: "终止判断", ok: false }] },
      { kind: "pick", label: "整个仓库读进主线", ask: "审代码的 agent 把整个仓库读进主线，越来越慢。缺什么？", outcome: "wrong:repo", hint: "原文非得放在主线吗", options: [{ text: "终止控制", ok: false }, { text: "终止判断", ok: false }, { text: "subagent 隔离", ok: true }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["管必须", "交回去", "先认病"]} links={[
    { name: "hooks.py", from: "官方代码", note: "找出拦截的写法，10 分钟", url: "https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/hooks.py" },
    { name: "Observability with OpenTelemetry", from: "Claude Code 文档", note: "看 trace 长什么样", url: "https://code.claude.com/docs/en/agent-sdk/observability" },
    { name: "Hooks in Claude Code", from: "Anthropic YouTube", note: "选看，3 分钟", url: "https://www.youtube.com/watch?v=IkaPHiMDazM" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhySlide key="why" />, <WhereSlide key="where" />, <DoctorSlide key="doctor" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来找" title="哪一行会坑你？" compact>
    <Spots slideId="pitfalls" cases={[
      { name: "第一段", lines: ["if not args.get(\"city\"):", "    raise ValueError(\"city is empty\")", "result = get_weather(args[\"city\"])"], bad: 1, hit: "一抛异常，整个循环就断了。把错误当工具结果交回去", misses: { 0: "这个判断没问题，往下看", 2: "走到这里，城市已经有了" } },
      { name: "第二段", lines: ["return {\"type\": \"tool_result\",", "        \"tool_use_id\": call.id,", "        \"content\": \"城市不能为空\",", "        \"is_error\": False}"], bad: 3, hit: "没标成错误，模型会以为这句话就是天气", misses: { 1: "编号对得上，没问题", 2: "话写清楚了，没问题" } },
      { name: "第三段", lines: ["city = args.get(\"city\")", "city = city or \"Brisbane\"", "result = get_weather(city)"], bad: 1, hit: "偷偷填了默认值，珀斯的用户拿到布里斯班的天气", misses: { 0: "只是取出来，没问题", 2: "这行照着做而已，看看城市从哪来" } }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
