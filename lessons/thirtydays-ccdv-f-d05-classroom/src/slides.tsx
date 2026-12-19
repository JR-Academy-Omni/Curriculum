import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { prefersStill } from "./components/kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverRing, Runner, Say, Sorter, SpotLine, Stage, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 5 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={[{ text: "get_weather", code: true }, { text: "最大轮数" }, { text: "预算" }]}><CoverRing items={["提问", "它要工具", "你执行", "交结果"]}>循环</CoverRing></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">亲手写<br />一个循环</h1>
        <p className="lead cover-in">所谓 agent，<br />核心就是它</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一个<b>停得下来的循环</b></p>
      </div>
    </Frame>
  );
}

const NODES = ["你的代码", "Claude", "你的工具"];

/* 谁来跑：你、Anthropic，还是不用跑 */
const contract = (
  <Frame key="contract" slideId="contract" eyebrow="模型只写单子，谁来跑？" title="这件事归谁" compact>
    <Sorter slideId="contract" at={5} bins={[{ id: "you", name: "你的代码跑", note: "client tool" }, { id: "server", name: "Anthropic 的服务器跑", note: "server tool" }, { id: "none", name: "根本不用工具", note: "没有东西可跑" }]} items={[
      { text: "get_weather，你自己写的查天气函数", bin: "you", why: "你写 schema，也是你的代码在执行" },
      { text: "查你们自己数据库里的库存", bin: "you", why: "碰你自己的系统，只能你来跑" },
      { text: "bash 工具，写法是 Anthropic 定好的", bin: "you", why: "格式是 Anthropic 的，执行仍然是你的代码" },
      { text: "web_search", bin: "server", why: "Anthropic 的服务器跑，你不用交 tool_result" },
      { text: "code_execution", bin: "server", why: "同样由 Anthropic 运行，你只管启用" },
      { text: "把一段英文翻成中文", bin: "none", why: "凭模型自己就行，多一轮往返只会更慢" },
      { text: "把会议记录总结成五条", bin: "none", why: "没有要查的、要改的，不需要工具" }
    ]} done="模型只写单子，client tool 由你的代码来跑" />
  </Frame>
);

const trip = (
  <Frame key="trip" slideId="trip" eyebrow="一个来回" title="每一步，历史里多了什么" tone="night" compact>
    <Runner slideId="trip" nodes={NODES} follow={[[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7]]} tracks={[{ name: "一个来回", frames: [
      { on: 0, say: "把问题和工具清单一起发出去", log: "messages: [user]" },
      { on: 1, say: "Claude 看完，决定先查天气", log: "assistant: 我查一下 + tool_use" },
      { on: 1, say: "它只是开口要，不会自己跑你的代码", log: "stop_reason: tool_use", tone: "warn" },
      { on: 0, say: "你的代码从 tool_use 里取出三样东西", log: "toolu_01 · get_weather · Brisbane" },
      { on: 2, say: "你的工具去跑，拿到结果", log: "→ 晴，24 度" },
      { on: 0, say: "把 assistant 消息原样追加进历史", log: "messages: [user, assistant]" },
      { on: 0, say: "再追加一条 user 消息，装着 tool_result", log: "messages: [user, assistant, user]" },
      { on: 1, say: "第二次请求，有了天气，它答完了", log: "end_turn：明天晴，不用带伞", tone: "good" }
    ] }]} />
  </Frame>
);

const SHAPE_LINES: CodeLine[] = [
  { t: "// from Claude (assistant message)" },
  { t: "{\"type\": \"tool_use\"," },
  { t: " \"id\": \"toolu_01\",", k: 0 },
  { t: " \"name\": \"get_weather\",", k: 1 },
  { t: " \"input\": {\"city\": \"Brisbane\"}}", k: 2 },
  { t: "" },
  { t: "// from you (user message)" },
  { t: "{\"type\": \"tool_result\"," },
  { t: " \"tool_use_id\": \"toolu_01\",", k: 3 },
  { t: " \"content\": \"Sunny, 24C\",", k: 4 },
  { t: " \"is_error\": false}", k: 5 }
];
const shape = (
  <Frame key="shape" slideId="shape" eyebrow="块的样子" title="一问一答，两个块" tone="night" compact>
    <CodeLens slideId="shape" file="tool_use ↔ tool_result" lines={SHAPE_LINES} offset={1} notes={[
      { title: "id：这次调用的身份证", text: "每次都不一样，交结果时靠它认单子。" },
      { title: "name：它要哪个工具", text: "对应你在 tools 里写的名字。" },
      { title: "input：给工具的参数", text: "要符合你写的 input_schema。" },
      { title: "tool_use_id：照抄 id", text: "原样抄过来，自己编的、抄错一位的，都对不上。" },
      { title: "content：工具的输出", text: "可以是字符串，也可以是文字、图片这样的内容块。" },
      { title: "is_error：失败时设 true", text: "可选。下一页专门讲它。" }
    ]} />
  </Frame>
);

const CALLS = [{ id: "toolu_01", city: "布里斯班" }, { id: "toolu_02", city: "悉尼" }];
const RESULTS = [{ text: "悉尼：有雨，19 度", id: "toolu_02" }, { text: "布里斯班：晴，24 度", id: "toolu_01" }];
const CHOICES = ["不交", "toolu_01", "toolu_02"];
/* 老师讲到哪一段，页面就演到哪一种情况 */
const PAIR_PLAN: { ids: string[]; sent: boolean; text: boolean }[] = [
  { ids: ["不交", "不交"], sent: false, text: false }, { ids: ["不交", "不交"], sent: false, text: false }, { ids: ["不交", "不交"], sent: false, text: false },
  { ids: ["不交", "toolu_01"], sent: true, text: false }, { ids: ["toolu_01", "toolu_02"], sent: true, text: false }, { ids: ["toolu_01", "toolu_02"], sent: true, text: false },
  { ids: ["toolu_02", "toolu_01"], sent: true, text: false }, { ids: ["toolu_02", "toolu_01"], sent: true, text: true }
];

function PairsSlide() {
  const step = useStep("pairs");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ ids: string[]; sent: boolean } | null>(null);
  const [textOwn, setTextOwn] = useState<boolean | null>(null);
  useEffect(() => { setOwn(null); setTextOwn(null); }, [step]);
  const plan = isClassroom && Number.isFinite(step) ? PAIR_PLAN[Math.min(step, PAIR_PLAN.length - 1)] : PAIR_PLAN[0];
  const ids = own?.ids ?? plan.ids;
  const on = own?.sent ?? plan.sent;
  const textFirst = textOwn ?? plan.text;
  const missing = CALLS.some((c) => !ids.includes(c.id));
  const right = RESULTS.every((r, i) => ids[i] === r.id);
  const tone = textFirst ? "bad" : !on ? undefined : right ? "good" : missing ? "bad" : "warn";
  return (
    <Frame slideId="pairs" eyebrow="对号入座" title="哪个结果，对哪个调用？" compact>
      <div className="calls">{CALLS.map((c, i) => <div key={c.id} className={`call g-${i ? "bubblegum" : "sky"}`}><i>{c.id}</i><b>查{c.city}的天气</b></div>)}</div>
      <div className="split wide-l pair-body">
        <div className="col">
          {RESULTS.map((r, i) => (
            <div key={r.text} className="pair-row"><b>{r.text}</b><div>{CHOICES.map((c) => (
              <button key={c} type="button" className={ids[i] === c ? `on ${c}` : ""} aria-pressed={ids[i] === c} onClick={() => setOwn({ ids: ids.map((v, k) => (k === i ? c : v)), sent: false })}>{c}</button>))}</div></div>
          ))}
          <div className="row"><button type="button" className="big-btn send-btn" onClick={() => setOwn({ ids, sent: true })}>发送</button>
            <Switch on={textFirst} onChange={setTextOwn}>说明放在结果前面</Switch></div>
        </div>
        <Stage tone={tone}>
          <div className="col pop-in" key={`${on}${ids}${textFirst}`}>
            {textFirst ? <><b>400 报错</b><p>tool_result 必须排在最前面，文字只能放后面</p></>
              : !on ? <p>填好了点发送，<br />故意填错也行</p>
              : right ? <><b>对上了</b><p>布里斯班晴，悉尼有雨</p></>
              : missing ? <><b>400 报错</b><p>有一个调用没等到结果。这种错很响，好查</p></>
              : <><b>没报错，<br />可答错了</b><p>布里斯班莫名其妙下起了雨</p></>}
          </div>
        </Stage>
      </div>
    </Frame>
  );
}

const iserr = (
  <Frame key="iserr" slideId="iserr" eyebrow="工具出错了" title="城市名拼错了，怎么交？" tone="night" compact>
    <Runner slideId="iserr" nodes={NODES} follow={[[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [1, 4]]} tracks={[
      { name: "吞掉异常，交空串", frames: [
        { on: 1, say: "Claude 发来调用，城市写的是 Sidny", log: "tool_use get_weather(\"Sidny\")" },
        { on: 2, say: "工具查不到这座城市，抛了个异常", log: "KeyError: 'Sidny'", tone: "warn" },
        { on: 0, say: "你把异常吞了，交回一个空字符串", log: "tool_result  content: \"\"", tone: "warn" },
        { on: 1, say: "它手里什么线索都没有", log: "网断了？没这座城？传错了？", tone: "bad" }
      ] },
      { name: "is_error，写清原因", frames: [
        { on: 1, say: "Claude 发来调用，城市写的是 Sidny", log: "tool_use get_weather(\"Sidny\")" },
        { on: 2, say: "工具查不到这座城市，抛了个异常", log: "KeyError: 'Sidny'", tone: "warn" },
        { on: 0, say: "交回 is_error，并写清哪里错、怎么改", log: "is_error: true  No city named Sidny. Did you mean Sydney?", tone: "good" },
        { on: 1, say: "它读到原因，改成 Sydney 再请求", log: "tool_use get_weather(\"Sydney\")", tone: "good" },
        { on: 2, say: "这回查到了", log: "→ 有雨，19 度", tone: "good" }
      ] }
    ]} />
  </Frame>
);

const LOOP_LINES: CodeLine[] = [
  { t: "messages = [{\"role\": \"user\", \"content\": ask}]", k: 0 },
  { t: "for turn in range(MAX_TURNS):", k: 1 },
  { t: "    res = client.messages.create(", k: 2 },
  { t: "        model=MODEL, max_tokens=1024,", k: 2 },
  { t: "        tools=TOOLS, messages=messages)", k: 2 },
  { t: "    messages.append({\"role\": \"assistant\",", k: 3 },
  { t: "                     \"content\": res.content})", k: 3 },
  { t: "    if res.stop_reason != \"tool_use\":", k: 4 },
  { t: "        break", k: 4 },
  { t: "    calls = [b for b in res.content", k: 5 },
  { t: "             if b.type == \"tool_use\"]", k: 5 },
  { t: "    results = [run_tool(b) for b in calls]", k: 6 },
  { t: "    messages.append({\"role\": \"user\",", k: 7 },
  { t: "                     \"content\": results})", k: 7 },
  { t: "else:", k: 8 },
  { t: "    tell_user_not_finished()", k: 8 }
];
const loop = (
  <Frame key="loop" slideId="loop" eyebrow="十几行，一行一行讲" title="整个循环" tone="night" compact>
    <CodeLens slideId="loop" file="agent_loop.py" lines={LOOP_LINES} offset={1} notes={[
      { title: "先放进问题", text: "整场对话的历史，都装在 messages 里。" },
      { title: "for，不是 while True", text: "次数焊死在结构里，到点一定出来。" },
      { title: "发请求", text: "每轮带上全部历史。API 不记事。" },
      { title: "原样存下 assistant", text: "下一轮要用，不管它要工具还是答完了。" },
      { title: "看 stop_reason", text: "不是 tool_use 就 break。别看有没有文字。" },
      { title: "按 type 筛出调用", text: "文字块没有 name，直接拿会报错。" },
      { title: "每个调用一个结果", text: "run_tool 成功交结果，失败交 is_error。" },
      { title: "同一条 user 消息", text: "结果装进去，追加，回到开头。" },
      { title: "for 的 else：跑满了", text: "没被 break 打断才走到这儿。留日志，告诉用户。" }
    ]} />
  </Frame>
);

/* 三种响应：按有没有文字，和按 stop_reason，各会怎么判 */
const RESP = [
  { name: "只有答案", blocks: ["text  明天晴，24 度，不用带伞。"], stop: "end_turn", byText: { act: "停", ok: true, why: "停对了" }, byStop: { act: "停", ok: true, why: "end_turn，说完了" } },
  { name: "先说话，再调工具", blocks: ["text  我查一下", "tool_use  get_weather(Brisbane)"], stop: "tool_use", byText: { act: "停", ok: false, why: "用户只收到“我查一下”" }, byStop: { act: "继续", ok: true, why: "tool_use，该去跑工具" } },
  { name: "直接调工具", blocks: ["tool_use  get_weather(Brisbane)"], stop: "tool_use", byText: { act: "继续", ok: true, why: "碰巧对了，没写话而已" }, byStop: { act: "继续", ok: true, why: "tool_use，该去跑工具" } }
];
const WHEN_TAUGHT = [0, 0, 1, 1, 2, 1, 1];

function WhenSlide() {
  const step = useStep("when");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? WHEN_TAUGHT[Math.min(step, WHEN_TAUGHT.length - 1)] : 0);
  const r = RESP[now];
  return (
    <Frame slideId="when" eyebrow="什么时候停" title="看文字，还是看 stop_reason？" compact>
      <Tabs names={RESP.map((x) => x.name)} now={now} pick={setOwn} />
      <div className="split wh-body">
        <Stage><div key={now} className="pop-in col">{r.blocks.map((b) => <code key={b} className="wh-block">{b}</code>)}<p className="wh-stop">stop_reason：<b>{r.stop}</b></p></div></Stage>
        <div className="col" key={`v${now}`}>
          {[["按有没有文字", r.byText], ["按 stop_reason", r.byStop]].map(([label, v]) => {
            const x = v as typeof r.byText;
            return <div key={label as string} className={`wh-rule pop-in ${x.ok ? "yes" : "no"}`}><i>{label as string}</i><b>{x.act}</b><span>{x.why}</span></div>;
          })}
        </div>
      </div>
    </Frame>
  );
}

const broken = (
  <Frame key="broken" slideId="broken" eyebrow="开场的谜底" title="它到底查了没有？" tone="night" compact>
    <Runner slideId="broken" nodes={["你的循环", "Claude", "你的工具", "用户"]} follow={[[0, 0], [0, 1], [0, 2], [0, 4], [1, 2], [1, 5]]} tracks={[
      { name: "有文字就结束", frames: [
        { on: 0, say: "终止条件写成：响应里有文字就结束", log: "if has_text(res): break" },
        { on: 1, say: "回来一句话，后面跟着 tool_use", log: "text 我查一下 + tool_use", tone: "warn" },
        { on: 0, say: "循环看见文字，break 了", log: "has_text → True → break", tone: "warn" },
        { on: 3, say: "用户只收到这一句", log: "用户看到：我查一下", tone: "bad" },
        { on: 2, say: "工具从头到尾，一次都没被调用", log: "get_weather 被调用：0 次", tone: "bad" }
      ] },
      { name: "看 stop_reason", frames: [
        { on: 0, say: "换回：stop_reason 是 tool_use 才继续", log: "stop_reason != tool_use → break" },
        { on: 1, say: "同样的响应回来", log: "stop_reason: tool_use" },
        { on: 0, say: "是 tool_use，不 break，去跑工具", log: "继续", tone: "good" },
        { on: 2, say: "工具执行，结果交回去", log: "tool_result 晴，24 度", tone: "good" },
        { on: 1, say: "第二轮，它答完了", log: "stop_reason: end_turn", tone: "good" },
        { on: 3, say: "用户收到完整的答案", log: "用户看到：明天晴，不用带伞", tone: "good" }
      ] }
    ]} />
  </Frame>
);

/* 循环的三个出口 */
const LOOP_NODES = ["发请求", "存 assistant", "看 stop_reason", "跑工具，交结果"];
const DOORS = ["出口一：end_turn", "出口二：其它 stop_reason", "出口三：到顶"];
const DOOR_AT = [2, 2, 0];
const REASONS = [
  { name: "max_tokens", text: "话被截断：调高上限，或接着续写。截在 tool_use 中间要重新请求" },
  { name: "refusal", text: "它拒绝了：读 stop_details，必要时换个模型重试" },
  { name: "pause_turn", text: "server tool 的循环到了上限：把内容原样发回去，接着干" }
];
const EXIT_DOOR = [0, 0, 1, 1, 1, 1, 2];
const EXIT_REASON = [-1, -1, -1, 0, 1, 2, -1];

function ExitsSlide() {
  const step = useStep("otherexits");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = isClassroom && Number.isFinite(step);
  const door = own ?? (taught ? EXIT_DOOR[Math.min(step, EXIT_DOOR.length - 1)] : 0);
  const reason = own === null && taught ? EXIT_REASON[Math.min(step, EXIT_REASON.length - 1)] : -1;
  return (
    <Frame slideId="otherexits" eyebrow="跳出循环，不等于成功" title="三扇门，点开看" tone="night" compact>
      <div className="xt-loop">{LOOP_NODES.map((n, i) => <div key={n} className={`xt-node ${i === DOOR_AT[door] ? "on" : ""}`}><b>{n}</b></div>)}</div>
      <Tabs names={DOORS} now={door} pick={setOwn} />
      <Stage tone={door === 1 ? "warn" : door === 2 ? "bad" : "good"}>
        <div key={door} className="pop-in col">
          {door === 0 && <><b>Claude 说答完了</b><p>把最后一条消息里的文字交给用户</p></>}
          {door === 1 && REASONS.map((x, i) => <p key={x.name} className={`xt-reason ${reason === i ? "on" : ""}`}><code>{x.name}</code> {x.text}</p>)}
          {door === 2 && <><b>轮数跑满，或预算花光</b><p>走 for 的 else：留日志，老实告诉用户没处理完</p></>}
        </div>
      </Stage>
    </Frame>
  );
}

function RunawaySlide() {
  const step = useStep("runaway");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [limited, setLimited] = useState<boolean | null>(null);
  const on = limited ?? (taught && step >= 4);
  const [turn, setTurn] = useState(0);
  const [running, setRunning] = useState(false);
  const cap = on ? 5 : 40;
  useEffect(() => {
    if (!running) return;
    if (turn >= cap) { setRunning(false); return; }
    const id = window.setTimeout(() => setTurn((t) => (prefersStill() ? cap : t + 1)), on ? 240 : 70);
    return () => window.clearTimeout(id);
  }, [running, turn, cap, on]);
  useEffect(() => { if (isClassroom && (step === 0 || step === 4)) { setTurn(0); setRunning(true); } }, [isClassroom, step]);
  const start = () => { setTurn(0); setRunning(true); };
  const stopped = !running && turn > 0;
  return (
    <Frame slideId="runaway" eyebrow="什么时候停" title="工具一直失败，它会怎样？" tone="night" compact>
      <div className="split mid">
        <div className="col">
          <Switch on={on} onChange={(v) => { setLimited(v); setTurn(0); setRunning(false); }}>{on ? "最大轮数：5" : "没有最大轮数"}</Switch>
          <div className="row"><button type="button" className="big-btn run-btn" disabled={running} onClick={start}>{running ? "跑着呢" : "运行"}</button></div>
          <Say>{!stopped ? "工具一直报错，看它转到哪一轮" : on ? "到点就停，留日志，老实说没处理完" : "第 40 轮，还在查。你自己把它关掉吧"}</Say>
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

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="老师跑给你看" title="同一个问题，跑三遍" compact>
    <Runner slideId="demo" nodes={NODES} follow={[[0, 0], [0, 1], [0, 3], [1, 2], [2, 2]]} tracks={[
      { name: "好的", frames: [
        { on: 0, say: "“明天去布里斯班出差，要不要带伞？”", log: "第 1 轮" },
        { on: 1, say: "停止原因是 tool_use，继续", log: "tool_use get_weather(布里斯班)" },
        { on: 2, say: "假工具，直接返回晴，24 度", log: "tool_result 晴，24 度" },
        { on: 1, say: "停止原因是 end_turn，收工", log: "明天晴，不用带伞", tone: "good" }] },
      { name: "有文字就停", frames: [
        { on: 0, say: "终止条件改成：响应里有文字就结束", log: "if has_text(res): break" },
        { on: 1, say: "它先说了一句“我查一下”，后面跟着 tool_use", log: "text 我查一下  +  tool_use", tone: "warn" },
        { on: 0, say: "循环看见文字，收工了。工具从头到尾没跑", log: "用户看到：我查一下", tone: "bad" }] },
      { name: "id 写错一位", frames: [
        { on: 1, say: "它给的 id 是 toolu_01", log: "tool_use id: toolu_01" },
        { on: 0, say: "你交回去的写成了 toolu_10", log: "tool_result id: toolu_10", tone: "warn" },
        { on: 1, say: "API 直接报错，说有调用没等到结果", log: "400: tool_use ids were found without tool_result blocks…", tone: "bad" }] }
    ]} />
  </Frame>
);

const TAB_RUNNER = [
  { name: "SDK 替你写", title: "tool runner 替你写循环", text: "执行工具，整理 tool_result，接上历史，发下一轮，直到不再要工具。大多数应用优先用它。" },
  { name: "什么时候自己写", title: "要自己管这几样", text: "审批：发邮件前让人点头。日志：每一轮都留记录。终止：用你自己的停止条件。" },
  { name: "考试为什么还考", title: "考试给你的是 trace", text: "一页消息历史，要你判断哪一轮出了问题。你得知道框架底下在做什么。" }
];
const RUNNER_TAUGHT = [0, 0, 1, 2];

function RunnerSlide() {
  const step = useStep("runner");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? RUNNER_TAUGHT[Math.min(step, RUNNER_TAUGHT.length - 1)] : 0);
  return (
    <Frame slideId="runner" eyebrow="SDK 里有现成的" title="手写，还是用 tool runner" compact>
      <Tabs names={TAB_RUNNER.map((x) => x.name)} now={now} pick={setOwn} />
      <Stage tone="good"><div key={now} className="pop-in col"><b>{TAB_RUNNER[now].title}</b><p>{TAB_RUNNER[now].text}</p></div></Stage>
    </Frame>
  );
}

/* 考试材料：库存 agent 的 trace，找第几轮开始不对 */
const TRACE = [
  { n: 1, call: "lookup_stock(sku=\"B-200\")", out: "[]", note: "病根在这儿：空列表，没说“没有这条记录”" },
  { n: 2, call: "lookup_stock(sku=\"B-200\", warehouse=\"all\")", out: "[]", note: "合理，换个参数再查一次" },
  { n: 3, call: "lookup_stock(sku=\"B-200\", warehouse=\"all\")", out: "[]", note: "从这一轮开始不对：和第 2 轮一字不差" },
  { n: 4, call: "lookup_stock(sku=\"B-200\", warehouse=\"all\")", out: "[]", note: "又是同样的调用，同样的空结果" },
  { n: 12, call: "lookup_stock(sku=\"B-200\", warehouse=\"all\")", out: "[]", note: "第 12 轮了，还在原地打转" }
];
const TRACE_TAUGHT = [-1, 0, 1, 2, 0];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? TRACE_TAUGHT[Math.min(step, TRACE_TAUGHT.length - 1)] : -1);
  return (
    <Frame slideId="exam" eyebrow="一段 trace，找第几轮开始不对" title="库存 agent，转圈了" compact>
      <div className="tr-table" role="group" aria-label="trace">
        {TRACE.map((r, i) => (
          <div key={r.n} className="tr-wrap">
            {i === 4 && <p className="tr-dots" aria-hidden>⋮</p>}
            <button type="button" className={`tr-row ${sel === i ? (i === 2 ? "hot" : "on") : ""}`} aria-pressed={sel === i} onClick={() => setOwn(i)}><i>{r.n}</i><code>{r.call}</code><em>{r.out}</em></button>
          </div>
        ))}
      </div>
      <Say>{sel >= 0 ? TRACE[sel].note : "点一轮，看它在这一轮做了什么"}</Say>
    </Frame>
  );
}

const OPTS = [
  { t: "Add a limit of five turns to the loop.", ok: false, why: "只是让转圈早点结束。第 1 轮的空列表还在，这是止血。" },
  { t: "Tell the model in the system prompt not to repeat calls.", ok: false, why: "是拜托，不是控制。它重复，是因为不知道答案。" },
  { t: "Make the tool return an explicit \"no stock record for B-200\" result.", ok: true, why: "对。它读到这是答案，就能如实告诉用户没有。碰到了病根。" },
  { t: "Add a second inventory tool that reads the same data.", ok: false, why: "两个工具读同一份数据，一样返回空列表。" }
];
const OPT_TAUGHT = [-1, 0, 1, 3, 2, 2];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? OPT_TAUGHT[Math.min(step, OPT_TAUGHT.length - 1)] : -1);
  return (
    <Frame slideId="options" eyebrow="同一份材料，四个选项" title="一个个点开看" compact>
      <p className="ex-ask">Which change fixes the cause of the loop, rather than only stopping it?</p>
      <div className="op-grid">{OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}><b>{"ABCD"[i]}</b><span>{o.t}</span></button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="smallest-loop" title="你的循环骨架" file="CCDV-F Day 5 · 最小循环"
    teacher={["发请求 → 存下 assistant 消息 → 看 stop_reason → 执行工具 → 按 id 交结果", "stop_reason 是 tool_use", "assistant 消息原样、每个调用一个结果、它给的 id", "交回 tool_result，is_error 设成 true，写清哪里错、怎么改", "最多 5 轮", "这个问题我没能处理完，已经记下来了，请稍后联系人工"]}
    foot="写成代码，再故意弄坏两次"
    steps={[
      { kind: "order", label: "一轮的五步", ask: "循环里的五步，按顺序点", outcome: "wrong:order", hint: "先请求，再存消息，再看为什么停", mix: [3, 0, 4, 2, 1], options: ["发请求", "存下 assistant 消息", "看 stop_reason", "执行工具", "按 id 交结果"] },
      { kind: "pick", label: "继续的条件", ask: "什么时候再来一轮？", outcome: "wrong:cond", hint: "它是模型自己报的那个字段", options: [{ text: "响应里没有文字", ok: false }, { text: "stop_reason 是 tool_use", ok: true }, { text: "永远继续，用户会关", ok: false }] },
      { kind: "multi", label: "要带回去的", ask: "下一次请求，哪些必须带上？", outcome: "wrong:carry", hint: "原样、一个不少、id 用它给的", options: [{ text: "assistant 消息，原样", ok: true }, { text: "每个调用的结果", ok: true }, { text: "自己新编的 id", ok: false }, { text: "它给的 tool_use_id", ok: true }] },
      { kind: "pick", label: "工具出错时", ask: "工具抛了异常，交回什么？", outcome: "wrong:err", hint: "空着，它就只能猜", options: [{ text: "一个空字符串，让程序别崩", ok: false }, { text: "is_error 为 true，写清哪里错", ok: true }, { text: "什么都不交，等下一轮", ok: false }] },
      { kind: "pick", label: "最大轮数", ask: "你的循环最多跑几轮？", options: [{ text: "最多 5 轮", note: "小工具先这样" }, { text: "最多 10 轮", note: "步骤多一点" }, { text: "最多 20 轮", note: "记得配上预算" }] },
      { kind: "write", label: "到上限时说", ask: "到了上限还没答案，你怎么跟用户说？", outcome: "wrong:limit", like: "比如：这个问题我没能处理完，已经记下来了", hint: "写一句完整的老实话", min: 8 }
    ]} />
);

/* 一个循环骨架，四种现象各有一行写歪了 */
const SKELETON = [
  "for turn in range(MAX_TURNS):",
  "    res = ask(messages)",
  "    messages.append(assistant_msg(res))",
  "    if res.stop_reason != \"tool_use\":",
  "        break",
  "    calls = tool_blocks(res)",
  "    results = [run_tool(b) for b in calls]",
  "    messages.append(user_msg(results))"
];
const withLine = (at: number, ...lines: string[]) => [...SKELETON.slice(0, at), ...lines, ...SKELETON.slice(at + 1)];
const TRAPS: { name: string; symptom: string; lines: string[]; bad: number; hit: string; misses: Record<number, string> }[] = [
  { name: "只收到一句话", symptom: "用户只收到一句“我查一下”，没有下文", lines: withLine(3, "    if has_text(res):"), bad: 3, hit: "该看 stop_reason，不是有没有文字。工具还没跑，循环就走了", misses: { 4: "break 本身没错，要看是谁让它走到这儿" } },
  { name: "有调用没回执", symptom: "API 报错：有 tool_use 的 id，后面没找到 tool_result", lines: withLine(6, "    results = [run_tool(calls[0])]"), bad: 6, hit: "两个调用只回了第一个，另一个没有回执，请求被退回", misses: { 7: "追加没错，要看追加进去的结果齐不齐" } },
  { name: "账单一直涨", symptom: "半夜账单报警，同一个工具被调了几十次", lines: withLine(0, "while True:"), bad: 0, hit: "没有尽头：没有 MAX_TURNS，也没有预算", misses: { 3: "这行管的是正常出口，管不了一直想继续的情况" } },
  { name: "答案张冠李戴", symptom: "没有任何报错，悉尼的雨却安在了布里斯班头上", lines: withLine(6, "    outs = [run_tool(b) for b in calls]", "    results = pair(calls, outs[::-1])"), bad: 7, hit: "结果倒着配。两个 id 都存在，API 不报错，答案却错了", misses: { 6: "这行只是跑工具，错在后面怎么配" } }
];

function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? Math.min(3, Math.max(0, Math.floor((step - 1) / 2))) : 0);
  const c = TRAPS[now];
  return (
    <Frame slideId="traps" eyebrow="很多人卡在这里" title="这个现象，是哪一行？" tone="night" compact>
      <Tabs names={TRAPS.map((x) => x.name)} now={now} pick={setOwn} />
      <p className="sym">现象：{c.symptom}</p>
      <SpotLine key={now} slideId="traps" at={now * 2 + 2} lines={c.lines} bad={c.bad} hit={c.hit} misses={c.misses} />
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["对上号", "停得下", "看出口"]} links={[
    { name: "How tool use works", from: "Claude 官方文档", note: "先读那张循环图，10 分钟", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works" },
    { name: "Customer Service Agent", from: "官方 Notebook", note: "写循环卡住时看，20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/customer_service_agent.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, contract, trip, shape, <PairsSlide key="pairs" />, iserr, loop, <WhenSlide key="when" />, broken, <ExitsSlide key="otherexits" />,
  <RunawaySlide key="runaway" />, <CheckSlide key="check" />, demo, <RunnerSlide key="runner" />, <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, <TrapsSlide key="traps" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
