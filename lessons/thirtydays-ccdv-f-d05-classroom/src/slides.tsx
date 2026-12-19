import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { prefersStill } from "./components/kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverRing, Runner, Say, Spots, Stage, Steps, Switch } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 5 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={[{ text: "get_weather", code: true }, { text: "最大轮数" }, { text: "预算" }]}><CoverRing items={["提问", "它要工具", "你执行", "交结果"]}>循环</CoverRing></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">亲手写<br />一个循环</h1>
        <p className="lead cover-in">所谓 agent，<br />核心就是它</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一个<b>停得下来的循环</b></p>
      </div>
    </Frame>
  );
}

const NODES = ["你的代码", "Claude", "你的工具"];

function TripSlide() {
  return (
    <Frame slideId="trip" eyebrow="一个来回" title="点下一步，看灯走到哪" tone="night" compact>
      <Runner slideId="trip" nodes={NODES} follow={[[0, 0], [0, 2], [0, 4], [0, 5]]} tracks={[{ name: "一个来回", frames: [
        { on: 0, say: "把问题和工具清单一起发出去", log: "user: 明天去布里斯班，要带伞吗？" },
        { on: 1, say: "Claude 看完，觉得要先查天气", log: "assistant: 我查一下" },
        { on: 1, say: "它只是开口要，不会自己跑你的代码", log: "tool_use get_weather  id: toolu_01", tone: "warn" },
        { on: 2, say: "你的代码去执行，拿到结果", log: "晴，24 度" },
        { on: 0, say: "原样留着它那条消息，再把结果交回去", log: "user: tool_result  id: toolu_01" },
        { on: 1, say: "有了天气，它好好回答了", log: "end_turn  明天晴，不用带伞", tone: "good" }
      ] }]} />
    </Frame>
  );
}

const CALLS = [{ id: "toolu_01", city: "布里斯班" }, { id: "toolu_02", city: "悉尼" }];
const RESULTS = [{ text: "悉尼：有雨，19 度", id: "toolu_02" }, { text: "布里斯班：晴，24 度", id: "toolu_01" }];
const CHOICES = ["不交", "toolu_01", "toolu_02"];

function PairsSlide() {
  const step = useStep("pairs");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<string[] | null>(null);
  const [sent, setSent] = useState(false);
  const taught = isClassroom && step >= 2;
  const ids = own ?? (taught ? RESULTS.map((r) => r.id) : ["不交", "不交"]);
  const on = sent || (taught && !own);
  const missing = CALLS.some((c) => !ids.includes(c.id));
  const right = RESULTS.every((r, i) => ids[i] === r.id);
  return (
    <Frame slideId="pairs" eyebrow="对号入座" title="哪个结果，对哪个调用？" compact>
      <div className="calls">{CALLS.map((c, i) => <div key={c.id} className={`call g-${i ? "bubblegum" : "sky"}`}><i>{c.id}</i><b>查{c.city}的天气</b></div>)}</div>
      <div className="split wide-l pair-body">
        <div className="col">
          {RESULTS.map((r, i) => (
            <div key={r.text} className="pair-row"><b>{r.text}</b><div>{CHOICES.map((c) => (
              <button key={c} type="button" className={ids[i] === c ? `on ${c}` : ""} aria-pressed={ids[i] === c} onClick={() => { setOwn(ids.map((v, k) => (k === i ? c : v))); setSent(false); }}>{c}</button>))}</div></div>
          ))}
          <button type="button" className="big-btn send-btn" onClick={() => { setOwn(ids); setSent(true); }}>发送</button>
        </div>
        <Stage tone={!on ? undefined : right ? "good" : missing ? "bad" : "warn"}>
          <div className="col pop-in" key={`${on}${ids}`}>
            {!on ? <p>填好了点发送，<br />故意填错也行</p> : right ? <><b>对上了</b><p>布里斯班晴，悉尼有雨</p></> : missing ? <><b>400 报错</b><p>有一个调用没等到结果。这种错很响，好查</p></> : <><b>没报错，<br />可答错了</b><p>布里斯班莫名其妙下起了雨</p></>}
          </div>
        </Stage>
      </div>
    </Frame>
  );
}

function RunawaySlide() {
  const step = useStep("runaway");
  const { isClassroom } = useLesson();
  const [limited, setLimited] = useState<boolean | null>(null);
  const on = limited ?? (isClassroom && step >= 3 && Number.isFinite(step));
  const [turn, setTurn] = useState(0);
  const [running, setRunning] = useState(false);
  const cap = on ? 5 : 40;
  useEffect(() => {
    if (!running) return;
    if (turn >= cap) { setRunning(false); return; }
    const id = window.setTimeout(() => setTurn((t) => (prefersStill() ? cap : t + 1)), on ? 240 : 70);
    return () => window.clearTimeout(id);
  }, [running, turn, cap, on]);
  useEffect(() => { if (isClassroom && (step === 1 || step === 3)) { setTurn(0); setRunning(true); } }, [isClassroom, step]);
  const start = () => { setTurn(0); setRunning(true); };
  const stopped = !running && turn > 0;
  return (
    <Frame slideId="runaway" eyebrow="什么时候停" title="工具一直失败，它会怎样？" tone="night" compact>
      <div className="split mid">
        <div className="col">
          <Switch on={on} onChange={(v) => { setLimited(v); setTurn(0); setRunning(false); }}>{on ? "最大轮数：5" : "没有最大轮数"}</Switch>
          <div className="row"><button type="button" className="big-btn run-btn" disabled={running} onClick={start}>{running ? "跑着呢" : "运行"}</button></div>
          <Say>{!stopped ? "条件只有一条：停止原因是 tool_use 就继续" : on ? "到点就停，老实说没处理完" : "第 40 轮，还在查。你自己把它关掉吧"}</Say>
        </div>
        <Stage tone={on ? (stopped ? "good" : undefined) : turn > 8 ? "bad" : undefined}>
          <p>已经调了工具</p>
          <p className="big-num turn-num">{turn}<small>次</small></p>
          <div className="turn-dots" aria-hidden>{Array.from({ length: 40 }, (_, i) => <i key={i} className={i < turn ? "on" : on && i >= 5 ? "off" : ""} />)}</div>
        </Stage>
      </div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来看 trace" compact>
      <ExamQuestion practiceId="fifteen-turns"
        en="A trace shows an agent calling the same search tool fifteen times with nearly identical arguments. Which change stops this most directly?"
        zh="trace 里，agent 用几乎一样的参数，把同一个查询工具调了十五次。哪个改动最直接地止住它？"
        options={[
          { en: "Move the agent to a larger and more capable model.", zh: "给 agent 换一个更大更强的模型。", outcome: "wrong:model" },
          { en: "Ask it in the system prompt to be efficient with tools.", zh: "在 system 里请它省着点用工具。", outcome: "wrong:ask" },
          { en: "Remove the search tool from the request entirely.", zh: "把查询工具整个删掉。", outcome: "wrong:remove" },
          { en: "Add a turn limit and a budget limit to the loop.", zh: "给循环加上最大轮数和预算上限。", outcome: "correct" }
        ]} />
    </Frame>
  );
}

function DemoSlide() {
  return (
    <Frame slideId="demo" eyebrow="老师跑给你看" title="同一个问题，跑三遍" compact>
      <Runner slideId="demo" nodes={NODES} follow={[[0, 3], [1, 0], [1, 1], [2, 2]]} tracks={[
        { name: "好的", frames: [
          { on: 0, say: "“明天去布里斯班出差，要不要带伞？”", log: "第 1 轮" },
          { on: 1, say: "停止原因是 tool_use，继续", log: "tool_use get_weather(布里斯班)" },
          { on: 2, say: "假工具，直接返回晴，24 度", log: "tool_result 晴，24 度" },
          { on: 1, say: "停止原因是 end_turn，收工", log: "明天晴，不用带伞", tone: "good" }] },
        { name: "有文字就停", frames: [
          { on: 0, say: "终止条件改成：响应里有文字就结束", log: "if has_text(res): break" },
          { on: 1, say: "它先说了一句“我查一下”，后面跟着 tool_use", log: "text 我查一下  +  tool_use" , tone: "warn" },
          { on: 0, say: "循环看见文字，收工了。工具从头到尾没跑", log: "用户看到：我查一下", tone: "bad" }] },
        { name: "id 写错一位", frames: [
          { on: 1, say: "它给的 id 是 toolu_01", log: "tool_use id: toolu_01" },
          { on: 0, say: "你交回去的写成了 toolu_10", log: "tool_result id: toolu_10", tone: "warn" },
          { on: 1, say: "API 直接报错，说找不到这次调用", log: "400 invalid_request_error", tone: "bad" }] }
      ]} />
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="smallest-loop" title="你的循环骨架" file="CCDV-F Day 5 · 最小循环"
    teacher={["发请求 → 存下 assistant 消息 → 看 stop_reason → 执行工具 → 按 id 交结果", "stop_reason 是 tool_use", "assistant 消息原样、每个调用一个结果、它给的 id", "最多 5 轮", "这个问题我没能处理完，已经记下来了，请稍后联系人工"]}
    foot="写成代码，再故意弄坏两次"
    steps={[
      { kind: "order", label: "一轮的五步", ask: "循环里的五步，按顺序点", outcome: "wrong:order", hint: "先请求，再存消息，再看为什么停", mix: [3, 0, 4, 2, 1], options: ["发请求", "存下 assistant 消息", "看 stop_reason", "执行工具", "按 id 交结果"] },
      { kind: "pick", label: "继续的条件", ask: "什么时候再来一轮？", outcome: "wrong:cond", hint: "昨天那个字段会告诉你", options: [{ text: "响应里没有文字", ok: false }, { text: "stop_reason 是 tool_use", ok: true }, { text: "永远继续，用户会关", ok: false }] },
      { kind: "multi", label: "要带回去的", ask: "下一次请求，哪些必须带上？", outcome: "wrong:carry", hint: "原样、一个不少、id 用它给的", options: [{ text: "assistant 消息，原样", ok: true }, { text: "每个调用的结果", ok: true }, { text: "自己新编的 id", ok: false }, { text: "它给的 tool_use_id", ok: true }] },
      { kind: "pick", label: "最大轮数", ask: "你的循环最多跑几轮？", options: [{ text: "最多 5 轮", note: "小工具先这样" }, { text: "最多 10 轮", note: "步骤多一点" }, { text: "最多 20 轮", note: "记得配上预算" }] },
      { kind: "write", label: "到上限时说", ask: "到了上限还没答案，你怎么跟用户说？", outcome: "wrong:limit", like: "比如：这个问题我没能处理完，已经记下来了", hint: "写一句完整的老实话", min: 8 }
    ]} />
);

const pitfalls = (
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="很多人卡在这里" title="点出坏掉的那一行" tone="night" compact>
    <Spots slideId="pitfalls" cases={[
      { name: "停早了", lines: ["res = ask(messages)", "messages.append(res.message)", "if has_text(res): break", "run_tools(res)"], bad: 2, hit: "它常常先说一句再调工具。要看 stop_reason", misses: { 0: "请求没问题，看它凭什么收工", 1: "存下 assistant 消息，是对的", 3: "这行没错，可惜轮不到它" } },
      { name: "停不了", lines: ["while True:", "    res = ask(messages)", "    if res.stop_reason != \"tool_use\": break", "    messages += run_tools(res)"], bad: 0, hit: "没有尽头。改成最多跑 N 轮，再加预算", misses: { 1: "这行没问题", 2: "判断是对的，可工具一直失败呢？", 3: "交结果没错，看看谁来喊停" } },
      { name: "对不上号", lines: ["res = ask(messages)", "messages.append(text_only(res))", "messages.append(tool_results)", "ask(messages)"], bad: 1, hit: "只留文字，把 tool_use 扔了。结果就没了主人", misses: { 0: "这行没问题", 2: "交结果没错，它要找的调用还在吗？", 3: "报错会出在这里，病根在前面" } }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["对上号", "停得下", "别看文字"]} links={[
    { name: "How tool use works", from: "Claude 官方文档", note: "先读那张循环图，10 分钟", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works" },
    { name: "Customer Service Agent", from: "官方 Notebook", note: "写循环卡住时看，20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/customer_service_agent.ipynb" }
  ]} />
);

export const slides = [<WelcomeSlide key="welcome" />, <TripSlide key="trip" />, <PairsSlide key="pairs" />, <RunawaySlide key="runaway" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice, pitfalls, wrap];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
