import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverSlab, Range, type RunTrack, Runner, Say, Sorter, Spots, Stage, Steps, Switch, Tabs } from "./play";

/** The step the teacher is on, or the learner's own pick until the teacher moves on. */
function useTaught<T>(slideId: string, taught: T[], initial: T): [T, (v: T) => void] {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : initial);
  return [now, setOwn];
}

/** Several things to try on the left, what happens on the right. */
type Try = { label: string; good?: boolean; title: string; text: string };
function TryTabs({ slideId, tries, taught }: { slideId: string; tries: Try[]; taught: number[] }) {
  const [now, pick] = useTaught(slideId, taught, 0);
  const t = tries[now];
  return (
    <div className="tryfix">
      <div className="tryfix-list">
        {tries.map((x, i) => <button key={x.label} type="button" className={`patch ${now === i ? (x.good ? "root" : "now") : ""}`} onClick={() => pick(i)}>{x.label}</button>)}
      </div>
      <Stage tone={t.good ? "good" : "bad"} className="tryfix-stage"><div key={now} className="pop-in"><b>{t.title}</b><p>{t.text}</p></div></Stage>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 4 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["end_turn", "tool_use", "max_tokens", "stop_sequence", "pause_turn", "refusal"].map((text) => ({ text, code: true }))}><CoverSlab tone="mint" big={<>HTTP<br />200</>} stamp="可它只写了一半" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">全是 200，<br />怎么断了？</h1>
        <p className="lead cover-in">拿到响应，<br />先看它为什么停</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一份<b>按停法分流的方案</b></p>
      </div>
    </Frame>
  );
}

const ENVELOPES = [
  { id: "full", reason: "end_turn", say: "合同 12 个月，到期前 30 天通知续约。", word: "写完了", tone: "mint" },
  { id: "cut", reason: "max_tokens", say: "合同 12 个月，到期前 30 天通", word: "断在半路", tone: "sunshine" },
  { id: "no", reason: "refusal", say: "这个请求我没法帮你处理。", word: "没答应", tone: "coral" }
];

function EnvelopesSlide() {
  const { isOpen, toggle, step } = useOpened("envelopes");
  const { isClassroom } = useLesson();
  const lanes = !isClassroom || step >= 4;
  return (
    <Frame slideId="envelopes" eyebrow="拆开看看" title="三个信封，都盖着 200" tone="night" compact>
      <div className="envs">
        {ENVELOPES.map((e, i) => {
          const open = isOpen(e.id, i + 1);
          return (
            <button key={e.id} type="button" className={`env ${open ? "open" : ""}`} aria-expanded={open} onClick={() => toggle(e.id)}>
              <span className="env-stamp">200</span>
              {open ? <span className={`env-letter g-${e.tone} pop-in`}><b>{e.word}</b><span>{e.say}</span><code>{e.reason}</code></span> : <i>点开</i>}
            </button>
          );
        })}
      </div>
      {lanes
        ? <div className="lanes pop-in"><p><b>4xx / 5xx</b>请求没处理成，走重试和报警</p><p><b>stop_reason</b>处理成了，说明为什么停，走分流</p></div>
        : <p className="foot-line">状态码只说：<span className="marker dark">请求成功了</span></p>}
    </Frame>
  );
}

const WHERE_LINES: CodeLine[] = [
  { t: "{" },
  { t: "  \"content\": [ ... ],", k: 0 },
  { t: "  \"stop_reason\": \"end_turn\",", k: 1 },
  { t: "  \"stop_sequence\": null,", k: 2 },
  { t: "  \"stop_details\": null,", k: 2 },
  { t: "  \"usage\": {", k: 3 },
  { t: "    \"input_tokens\": 100,", k: 3 },
  { t: "    \"output_tokens\": 50 }", k: 3 },
  { t: "}" },
  { t: "" },
  { t: "# stream: message_start -> null", k: 4 },
  { t: "#   message_delta -> the value", k: 4 }
];
const where = (
  <Frame key="where" slideId="where" eyebrow="先认地方" title="stop_reason 住在哪" tone="night" compact>
    <CodeLens slideId="where" file="一份响应" lines={WHERE_LINES} notes={[
      { title: "content：它写的东西", text: "你平时读的多半是它。" },
      { title: "stop_reason：为什么停", text: "和 content 并排，每份成功的响应都有。" },
      { title: "两个兄弟", text: "stop_sequence：哪个停止词触发。stop_details：拒绝落在哪一类。平时都是 null。" },
      { title: "usage：写了多少", text: "output_tokens 和你设的 max_tokens 对一对。" },
      { title: "流式：晚一步才有", text: "message_start 里是 null，message_delta 才出现。" }
    ]} />
  </Frame>
);

const JSON_TEXT = "{\n  \"contract\": \"C-208\",\n  \"term\": \"12 个月\",\n  \"renewal\": \"到期前 30 天通知\",\n  \"risk\": [\"自动续约\"]\n}";
const FULL = 90;
const THINK = 40;
const CUT_TAUGHT: [number, boolean][] = [[120, false], [40, false], [40, false], [120, true], [150, true]];

function CutSlide() {
  const [[limit, think], set] = useTaught<[number, boolean]>("cut", CUT_TAUGHT, [60, false]);
  const room = limit - (think ? THINK : 0);
  const done = room >= FULL;
  const text = done ? JSON_TEXT : JSON_TEXT.slice(0, Math.round((Math.max(room, 0) / FULL) * JSON_TEXT.length));
  return (
    <Frame slideId="cut" eyebrow="拖一拖" title="你来当 max_tokens" compact>
      <div className="split wide-l">
        <pre className={`cut-json ${done ? "" : "broken"}`}>{text}{!done && <i />}</pre>
        <div className="col center cut-side">
          <p><span>状态码</span><b>200</b></p>
          <p><span>stop_reason</span><b className={done ? "ok" : "no"}>{done ? "end_turn" : "max_tokens"}</b></p>
          <p><span>解析 JSON</span><b className={done ? "ok" : "no"}>{done ? "成功" : "意外结束"}</b></p>
        </div>
      </div>
      <div className="cut-range">
        <b>max_tokens {limit}</b>
        <Range label="max_tokens" min={10} max={150} step={5} value={limit} onChange={(v) => set([v, think])} />
      </div>
      <div className="row cut-think"><Switch on={think} onChange={(v) => set([limit, v])}>开着思考</Switch><Say>{think ? `思考占了 ${THINK}，留给摘要 ${Math.max(room, 0)}` : "没开思考，全部留给摘要"}</Say></div>
    </Frame>
  );
}

const fixcut = (
  <Frame key="fixcut" slideId="fixcut" eyebrow="断了，怎么修" title="四种做法，各管什么" compact>
    <TryTabs slideId="fixcut" taught={[0, 0, 1, 2, 3]} tries={[
      { label: "原样重试", title: "同样的输入，同样的上限", text: "多半停在差不多的地方。多一份断掉的摘要，多一笔钱。" },
      { label: "提高上限重发", good: true, title: "给它地方写完", text: "把 max_tokens 调高，同一个请求再发一次。" },
      { label: "让它接着写", title: "已写的当 assistant，再加一句 user", text: "请它从断开的地方继续，再拼起来。文章可以，JSON 拼起来很脆。" },
      { label: "限定长度和结构", good: true, title: "让它一次就写得完", text: "只写哪几个字段，每个字段限长。要 JSON，这条更稳。" }
    ]} />
  </Frame>
);

const HALF_TRACKS: RunTrack[] = [
  { name: "上限太小", frames: [
    { on: 0, say: "用户要退一笔订单，max_tokens 只给了 200", log: "max_tokens: 200" },
    { on: 1, say: "Claude 写工具参数，写到金额就被拦住了", log: "{\"order_id\": \"A-1042\", \"amount\": 25", tone: "warn" },
    { on: 1, say: "stop_reason 是 max_tokens，最后一块是 tool_use", log: "stop_reason: max_tokens", tone: "bad" },
    { on: 2, say: "参数不全，不能执行，退款系统不会被调用", log: "refund() not called", tone: "bad" }
  ] },
  { name: "提高上限重发", frames: [
    { on: 2, say: "代码发现：max_tokens，最后一块是没写完的 tool_use", log: "last block: partial tool_use", tone: "warn" },
    { on: 0, say: "不执行。提高 max_tokens，同一个请求重发", log: "max_tokens: 1024" },
    { on: 1, say: "这次参数写完整了", log: "{\"order_id\": \"A-1042\", \"amount\": 250}", tone: "good" },
    { on: 2, say: "stop_reason 变成 tool_use，参数齐全", log: "stop_reason: tool_use", tone: "good" },
    { on: 3, say: "现在才轮到退款系统", tone: "good" }
  ] }
];
const halfcall = (
  <Frame key="halfcall" slideId="halfcall" eyebrow="断在工具调用中间" title="参数只写了一半" tone="night" compact>
    <Runner slideId="halfcall" nodes={["请求", "Claude", "你的代码", "退款系统"]} follow={[[0, 0], [0, 2], [0, 3], [1, 2]]} tracks={HALF_TRACKS} />
  </Frame>
);

const END_TABS = ["end_turn", "stop_sequence", "空回复"];
function EndUseSlide() {
  const [tab, pick] = useTaught("enduse", [0, 1, 2, 2, 2], 0);
  const [added, setAdded] = useTaught("enduse", [false, false, true, true, false], false);
  return (
    <Frame slideId="enduse" eyebrow="两种正常收尾" title="end_turn，和它的怪样子" compact>
      <Tabs names={END_TABS} now={tab} pick={pick} />
      {tab === 0 && <Stage tone="good"><div className="pop-in"><b>end_turn</b><p>它觉得说完了，文字交给用户。</p></div></Stage>}
      {tab === 1 && <Stage tone="good"><div className="pop-in"><b>stop_sequence</b><p><code>stop_sequences: ["END"]</code></p><p>响应里：<code>stop_reason: "stop_sequence"</code>，<code>stop_sequence: "END"</code></p></div></Stage>}
      {tab === 2 && (
        <Stage tone={added ? "bad" : "good"}>
          <div className="pop-in">
            <Switch on={added} onChange={setAdded}>tool_result 后面加一句文字</Switch>
            <p className="end-msg"><code>user: [tool_result{added ? ", text: \"Here's the result\"" : ""}]</code></p>
            <p className="end-msg"><code>{added ? "end_turn · content: [] · 3 tokens" : "end_turn · content: 一段完整的回答"}</code></p>
          </div>
        </Stage>
      )}
    </Frame>
  );
}

const TOOL_TRACKS: RunTrack[] = [{ name: "一次两个工具", frames: [
  { on: 0, say: "Claude 想查两份合同的到期日，一次写出两块 tool_use", log: "tool_use toolu_1: get_contract(C-208)" },
  { on: 0, say: "stop_reason 是 tool_use：它在开口要东西", log: "tool_use toolu_2: get_contract(C-311)", tone: "warn" },
  { on: 1, say: "你的代码把两个工具都跑完", log: "run both tools" },
  { on: 1, say: "下一条 user 消息里，两个 tool_result，id 对上", log: "tool_result toolu_1, toolu_2", tone: "good" },
  { on: 2, say: "Claude 拿到两份结果，接着往下写", tone: "good" }
] }];
const tooluse = (
  <Frame key="tooluse" slideId="tooluse" eyebrow="点到为止，明天写循环" title="tool_use：一张等你回的便条" tone="night" compact>
    <Runner slideId="tooluse" nodes={["Claude", "你的代码", "继续写"]} follow={[[0, 1], [0, 3], [0, 4]]} tracks={TOOL_TRACKS} />
  </Frame>
);

const PAUSE_TRACKS: RunTrack[] = [
  { name: "服务端工具", frames: [
    { on: 0, say: "请求带着 web_search，让 Claude 去查", log: "tools: [web_search]" },
    { on: 1, say: "Claude 在服务端自己循环：搜、读、再搜", log: "search 1, 2, 3 ..." },
    { on: 1, say: "跑到了默认的 10 轮上限，活还没干完", log: "iteration limit: 10", tone: "warn" },
    { on: 0, say: "你收到 pause_turn，拿到的是半成品", log: "stop_reason: pause_turn", tone: "warn" },
    { on: 0, say: "把 content 原样当 assistant 消息，同样的 tools，不加 user", log: "messages += assistant(content)", tone: "good" },
    { on: 1, say: "再发一次，它接着刚才那一步往下做", tone: "good" },
    { on: 0, say: "这次 stop_reason 是 end_turn", log: "stop_reason: end_turn", tone: "good" }
  ] },
  { name: "你自己的工具", frames: [
    { on: 0, say: "请求带着你自己写的 get_contract", log: "tools: [get_contract]" },
    { on: 1, say: "Claude 要调用它，停下来等你", log: "tool_use: get_contract" },
    { on: 0, say: "stop_reason 是 tool_use，不是 pause_turn", log: "stop_reason: tool_use", tone: "good" },
    { on: 2, say: "你执行，交 tool_result，它才接着做", tone: "good" }
  ] }
];
const pause = (
  <Frame key="pause" slideId="pause" eyebrow="服务端工具" title="pause_turn：做到一半，歇一下" compact>
    <Runner slideId="pause" nodes={["你的代码", "Claude 服务端", "web_search"]} follow={[[0, 0], [0, 1], [0, 3], [0, 5], [1, 2], [1, 3]]} tracks={PAUSE_TRACKS} />
  </Frame>
);

const refusal = (
  <Frame key="refusal" slideId="refusal" eyebrow="它没有答应" title="refusal：怎么办" tone="night" compact>
    <TryTabs slideId="refusal" taught={[0, 0, 0, 1, 2, 3]} tries={[
      { label: "原样重发", title: "同一个请求，多半同一个结果", text: "多付一次钱，什么也没变。" },
      { label: "当网络抖动，退避", title: "路上没出问题", text: "模型收到了，只是决定不答应。退避没有用。" },
      { label: "换备用 Claude 模型", good: true, title: "同一个请求，换个模型重试", text: "文档说，通常能拿到回答。换哪个，按你的平台和业务定。" },
      { label: "说明，或转人工", good: true, title: "别让用户看着空白", text: "给一句说明，或者交给人处理。" }
    ]} />
  </Frame>
);

const WIN = 200, CAP = 70;
const WIN_TAUGHT = [60, 60, 160, 160, 160];
function WindowSlide() {
  const [input, setInput] = useTaught("window", WIN_TAUGHT, 60);
  const room = WIN - input;
  const byWindow = room < CAP;
  const wrote = Math.min(CAP, room);
  return (
    <Frame slideId="window" eyebrow="拖一拖输入" title="窗口先满，还是上限先到" tone="night" compact>
      <div className="win-bar" aria-hidden>
        <span className="win-in" style={{ width: `${(input / WIN) * 100}%` }}>输入</span>
        <span className="win-out" style={{ width: `${(wrote / WIN) * 100}%` }}>输出</span>
        <i className="win-cap" style={{ left: `${(Math.min(input + CAP, WIN) / WIN) * 100}%` }}>max_tokens</i>
      </div>
      <div className="split">
        <p className="win-say"><span>stop_reason</span><b className="no">{byWindow ? "model_context_window_exceeded" : "max_tokens"}</b></p>
        <p className="win-say"><span>该怎么办</span><b>{byWindow ? "减输入，加上限没用" : "提高上限就有用"}</b></p>
      </div>
      <div className="cut-range"><b>输入 {input}</b><Range label="输入长度" min={20} max={180} step={10} value={input} onChange={setInput} /></div>
      <Say>{byWindow ? "窗口先满了，max_tokens 那条线还没碰到" : "max_tokens 那条线先到，窗口里还有空"}</Say>
    </Frame>
  );
}

function SixSlide() {
  return (
    <Frame slideId="six" eyebrow="分一分" title="停在这里，接下来怎么办？" compact>
      <Sorter slideId="six" at={2}
        bins={[{ id: "take", name: "收下", note: "交给用户" }, { id: "back", name: "带回去", note: "接着请求" }, { id: "cut", name: "没写完", note: "别当完整" }, { id: "no", name: "没答应", note: "别原样重发" }]}
        items={[
          { text: "end_turn：它自己说完了", bin: "take", why: "正常结束" },
          { text: "tool_use：它要调你的工具", bin: "back", why: "执行工具，结果带回去" },
          { text: "max_tokens：写到你设的上限", bin: "cut", why: "给够空间，或者让它写短点" },
          { text: "stop_sequence：碰到你设的停止词", bin: "take", why: "这是你设计好的，按用途处理" },
          { text: "pause_turn：服务端工具跑到了轮数上限", bin: "back", why: "原样带回去，它接着做" },
          { text: "model_context_window_exceeded：窗口写满了", bin: "cut", why: "官方说法：当作被截断，要减输入" },
          { text: "refusal：它拒绝了这个请求", bin: "no", why: "说明、转人工，或换备用模型" }
        ]} done="七种停法，四条路" />
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来出方案" compact>
      <ExamQuestion practiceId="json-end"
        en={"The failed replies all show stop_reason max_tokens and output_tokens 1024, the limit the service sets. What is the best fix?"}
        zh="失败的几十条都是 stop_reason max_tokens，output_tokens 都是 1024，也就是服务设的上限。最好的修法是什么？"
        options={[
          { en: "Append the missing closing brackets before parsing.", zh: "解析之前，替它补上缺的右括号。", outcome: "wrong:patch" },
          { en: "Resend each failed request unchanged until it parses.", zh: "把失败的请求原样再发，直到能解析。", outcome: "wrong:retry" },
          { en: "Allow more output tokens, or ask for a shorter, fixed-shape summary.", zh: "给它更多输出空间，或者让摘要更短、结构固定。", outcome: "correct" },
          { en: "Switch to another model and hope it writes shorter JSON.", zh: "换个模型，指望它写得短一点。", outcome: "wrong:model" }
        ]} />
    </Frame>
  );
}

const DEMO_LINES: CodeLine[] = [
  { t: "resp = call_claude(messages)" },
  { t: "match resp.stop_reason:", k: 0 },
  { t: "  case \"end_turn\" | \"stop_sequence\":", k: 1 },
  { t: "    return text(resp)", k: 1 },
  { t: "  case \"tool_use\":", k: 2 },
  { t: "    run_every_tool(resp)", k: 2 },
  { t: "  case \"pause_turn\":", k: 3 },
  { t: "    resend_with_assistant(resp)", k: 3 },
  { t: "  case \"max_tokens\":", k: 4 },
  { t: "    mark_incomplete(resp)", k: 4 },
  { t: "  case \"model_context_window_exceeded\":", k: 4 },
  { t: "    mark_incomplete(resp)", k: 4 },
  { t: "  case \"refusal\":", k: 5 },
  { t: "    explain_or_fallback(resp)", k: 5 },
  { t: "  case other:", k: 6 },
  { t: "    log(other); alert()", k: 6 }
];
const demo = (
  <Frame key="demo" slideId="demo" eyebrow="老师写一段" title="十几行，把路都铺好" tone="night" compact>
    <CodeLens slideId="demo" file="route_by_stop_reason.py" lines={DEMO_LINES} notes={[
      { title: "先问它为什么停", text: "状态码 200 之后，第一件事就是这一行。" },
      { title: "收下", text: "说完了，或者碰到你设的停止词。" },
      { title: "每一块都执行", text: "可能有好几块 tool_use。每块一个结果，id 对上。" },
      { title: "原样带回去", text: "assistant 内容，同样的 tools，不加 user 消息。" },
      { title: "标成不完整", text: "max_tokens 可以加上限重发，窗口写满要减输入。" },
      { title: "没答应", text: "不原样重发。说明，备用模型，或者转人工。" },
      { title: "别省这一行", text: "没见过的值，记日志、报警，不要当成功。" }
    ]} />
  </Frame>
);

const LOGS = [
  ["r-501", "200", "pause_turn", "812", "server_tool_use"],
  ["r-502", "200", "max_tokens", "2048", "tool_use"],
  ["r-503", "200", "model_context_window_exceeded", "96", "text"]
];
function ExamSlide() {
  return (
    <Frame slideId="exam" eyebrow="三条日志，三个下一步" compact>
      <div className="logs" role="table" aria-label="three logs">
        <p className="logs-head"><span>id</span><span>status</span><span>stop_reason</span><span>output</span><span>last block</span></p>
        {LOGS.map((row) => <p key={row[0]}>{row.map((cell, i) => <span key={i}>{cell}</span>)}</p>)}
      </div>
      <ExamQuestion practiceId="three-logs"
        en="max_tokens was 2048. Which plan fits all three logs?"
        zh="请求的 max_tokens 是 2048。哪一组处理方式对得上三条日志？"
        options={[
          { en: "501: resend unchanged. 502: run the partial call. 503: raise max_tokens.", zh: "501 原样重发。502 执行残缺的调用。503 提高 max_tokens。", outcome: "wrong:resend" },
          { en: "501: send the content back. 502: raise max_tokens. 503: shrink the input.", zh: "501 把内容带回去。502 提高 max_tokens。503 减少输入。", outcome: "correct" },
          { en: "501: treat as final. 502: raise max_tokens. 503: raise max_tokens.", zh: "501 当最终答案。502 提高 max_tokens。503 提高 max_tokens。", outcome: "wrong:final" },
          { en: "501: add a user message. 502: send the partial call back. 503: shrink the input.", zh: "501 加一条 user 消息。502 把残缺的调用带回去。503 减少输入。", outcome: "wrong:user" }
        ]} />
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="truncate-once" title="你的停法清单" file="CCDV-F Day 4 · 停法清单"
    teacher={["200", "max_tokens", "标成不完整，再决定加长还是缩短", "原样加进 assistant，同样的 tools，不加 user", "记日志，发报警，不标成已完成"]}
    foot="手边有代码，就照着清单补一遍"
    steps={[
      { kind: "pick", label: "状态码", ask: "max_tokens 设成 50，问一个长问题。状态码会是？", outcome: "wrong:status", hint: "请求本身成功了吗？", options: [{ text: "400", ok: false }, { text: "200", ok: true }, { text: "500", ok: false }] },
      { kind: "pick", label: "停止原因", ask: "那 stop_reason 呢？", outcome: "wrong:reason", hint: "50 个 token 不够它写完", options: [{ text: "end_turn", ok: false }, { text: "pause_turn", ok: false }, { text: "max_tokens", ok: true }] },
      { kind: "pick", label: "没写完怎么办", ask: "拿到这半截话，你的代码该做什么？", outcome: "wrong:cut", hint: "没写完，就要当没写完", options: [{ text: "直接显示给用户", ok: false }, { text: "原样再发一次", ok: false }, { text: "标成不完整，再决定加长还是缩短", ok: true }] },
      { kind: "pick", label: "pause_turn", ask: "用了网页搜索，拿到 pause_turn，下一次请求怎么发？", outcome: "wrong:pause", hint: "后面不加 user 消息", options: [{ text: "原样加进 assistant，同样的 tools，不加 user", ok: true }, { text: "加一条 user：请继续", ok: false }, { text: "新开一段对话", ok: false }] },
      { kind: "write", label: "没见过的值", ask: "升级后冒出一个没见过的 stop_reason，默认分支怎么办？", like: "比如：记日志，发报警，不标成已完成", hint: "写出具体的动作", min: 4 }
    ]} />
);

const traps = (
  <Frame key="traps" slideId="traps" eyebrow="看着合理，其实是坑" title="点出多余的那一行" tone="night" compact>
    <Spots slideId="traps" cases={[
      { name: "补个括号", lines: ["text += res.content[0].text", "if res.stop_reason == \"max_tokens\":", "    text += \"}\"", "data = json.loads(text)"], bad: 2, hit: "括号补得上，丢掉的字段补不回来，摘要少一半还解析成功", misses: { 0: "取出文字没问题", 1: "认出 max_tokens，这一步是对的", 3: "解析本身没错，错在喂给它的东西" } },
      { name: "接着做", lines: ["if res.stop_reason == \"pause_turn\":", "    messages.append(assistant(res.content))", "    messages.append(user(\"continue\"))", "res = send(messages, tools=tools)"], bad: 2, hit: "后面不加 user 消息，让它自己接着做", misses: { 0: "认出 pause_turn，这一步是对的", 1: "原样带回去，没问题", 3: "同样的 tools 再发，也没问题" } },
      { name: "顺手说一句", lines: ["parts = [tool_result(c) for c in calls]", "parts.append(text(\"Here's the result\"))", "messages.append(user(parts))", "res = send(messages)"], bad: 1, hit: "tool_result 后面跟文字，是空回复的常见原因", misses: { 0: "每个调用一个结果，这一步没错", 2: "放进 user 消息，没错", 3: "再请求一次，也没错" } }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["查停因", "分路走", "兜底线"]} links={[
    { name: "Stop reasons and fallback", from: "Claude 官方文档", note: "看每个值怎么处理，10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    { name: "Stop reasons versus errors", from: "同一页的另一节", note: "5 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#stop-reasons-versus-errors" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <EnvelopesSlide key="envelopes" />, where, <CutSlide key="cut" />, fixcut, halfcall, <EndUseSlide key="enduse" />,
  tooluse, pause, refusal, <WindowSlide key="window" />, <SixSlide key="six" />, <CheckSlide key="check" />, demo, <ExamSlide key="exam" />, practice, traps, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
