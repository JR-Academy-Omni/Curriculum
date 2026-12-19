import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverSlab, Range, Runner, Say, Sorter, Steps, Verdicts } from "./play";

/* 老师讲到哪一步，页面跟到哪一步；学员点了就以学员为准 */
function useTaught<T>(slideId: string, taught: T[], initial: T): [T, (v: T) => void, number] {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : initial);
  return [now, setOwn, step];
}

const qa = (ok: boolean) => (import.meta.env.DEV ? { "data-a": ok ? "1" : "0" } : {});

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 9 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["message_start", "delta", "message_delta", "message_stop"].map((text) => ({ text, code: true }))}><CoverSlab big={<>您的退款<br />预计会在…</>} stamp="✓ 已完成" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">话没说完，<br />谁打的勾？</h1>
        <p className="lead cover-in">流式响应，<br />认准最后那个事件</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张<b>事件清单</b></p>
      </div>
    </Frame>
  );
}

/* 那一分钟的记录：收到三个，缺三个 */
const LOG = [
  { e: "message_start", got: true },
  { e: "content_block_start", got: true },
  { e: "content_block_delta", got: true, text: "预计会在" },
  { e: "content_block_stop", got: false, miss: "这一块没写完" },
  { e: "message_delta", got: false, miss: "没人说它为什么停" },
  { e: "message_stop", got: false, miss: "整条消息没有收尾" }
];

function LogSlide() {
  const step = useStep("log");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number[]>([]);
  const all = isClassroom && Number.isFinite(step) && step >= 2;
  return (
    <Frame slideId="log" eyebrow="同一条投诉，原始记录" title="那一分钟，少了什么" compact>
      <div className="split log-split">
        <ol className="log-rows">
          {LOG.map((x, i) => {
            const open = !x.got && (all || picked.includes(i));
            return (
              <li key={x.e} className={x.got ? "got" : "gone"}>
                {x.got
                  ? <><code>{x.e}</code>{x.text && <b>“{x.text}”</b>}</>
                  : <button type="button" onClick={() => setPicked((p) => (p.includes(i) ? p : [...p, i]))}><code>{x.e}</code><b>{open ? x.miss : "没收到，点开看"}</b></button>}
              </li>
            );
          })}
        </ol>
        <div className="log-phone">
          <h2>前端同事看到的</h2>
          <p>您的退款预计会在<i className="caret" /></p>
          <b>✓ 已完成</b>
        </div>
      </div>
      <Say>{!isClassroom || step < 3 ? "亮着的是收到的，灰的一个都没来" : "流停了，只说明连接没了，说不出说没说完"}</Say>
    </Frame>
  );
}

const ANSWER = "退款会在三个工作日内退回原来的付款方式。节假日顺延。到账以后，你会收到一封邮件。";

function RaceSlide() {
  const step = useStep("race");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState(0);
  const run = own + (isClassroom && Number.isFinite(step) && step >= 1 ? 1 : 0);
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    if (!run) return;
    const t = window.setInterval(() => setN((x) => { if (x >= ANSWER.length) { window.clearInterval(t); return x; } return x + 1; }), 85);
    return () => window.clearInterval(t);
  }, [run]);
  const full = n >= ANSWER.length;
  return (
    <Frame slideId="race" eyebrow="谁先读到？" title="同一段话，两种等法" tone="night" compact>
      <div className="split phones">
        <div className="phone-card"><h2>等全部写完</h2>{full ? <p className="pop-in">{ANSWER}</p> : <p className="waiting">{run ? "还在等…" : "　"}</p>}</div>
        <div className="phone-card live"><h2>写一点，送一点</h2><p>{ANSWER.slice(0, n) || "　"}{run > 0 && !full && <i className="caret" />}</p></div>
      </div>
      <div className="row race-foot"><button type="button" className="big-btn run-btn" onClick={() => setOwn(own + 1)}>{run ? "再来一次" : "开始"}</button><Say>{!run ? "点开始，盯着两边" : full ? "一起写完的，可右边早就读上了" : "右边的人，已经在读了"}</Say></div>
    </Frame>
  );
}

const finalSlide = (
  <Frame key="final" slideId="final" eyebrow="要不要流式" title="看有没有人盯着屏幕" compact>
    <Sorter slideId="final" bins={[{ id: "live", name: "边收边显示", note: "读事件" }, { id: "whole", name: "只要最后整条", note: "get_final_message" }]} items={[
      { text: "聊天窗口里，用户盯着屏幕等答案", bin: "live", why: "有人在等，先读到就是赢" },
      { text: "夜里批量总结一千份工单，写进文件", bin: "whole", why: "没人看，逐个事件处理只是白写代码" },
      { text: "语音助手，收到几个字就开始念", bin: "live", why: "要一边收一边用" },
      { text: "max_tokens 设得特别大，结果存进数据库", bin: "whole", why: "SDK 要求走流式，可以让它在里面流，外面拿整条" },
      { text: "编辑器里，补全建议一个字一个字出现", bin: "live", why: "界面就是要逐字出现" }
    ]} done="流式是连接方式，显不显示是另一回事" />
  </Frame>
);

/* 原始 SSE：逐行指着读 */
const sse = (
  <Frame key="sse" slideId="sse" eyebrow="SSE 原文，折成几行" title="一行 event，一行 data" tone="night" compact>
    <CodeLens slideId="sse" file="server-sent events" lines={[
      { t: "event: content_block_delta", k: 1 },
      { t: "data: {\"type\": \"content_block_delta\",", k: 2 },
      { t: "  \"index\": 0,", k: 3 },
      { t: "  \"delta\": {\"type\": \"text_delta\",", k: 3 },
      { t: "            \"text\": \"within 3\"}}", k: 3 },
      { t: "" },
      { t: "event: ping", k: 4 },
      { t: "data: {\"type\": \"ping\"}", k: 4 }
    ]} notes={[
      { title: "一段一段的文本", text: "服务器发来的是文本，不是一个大 JSON" },
      { title: "两行一个事件", text: "event 写名字，data 写 JSON，事件之间空一行" },
      { title: "data 里也有 type", text: "值和 event 的名字一样，读它就够了" },
      { title: "delta 和 index", text: "text_delta 送几个字，index 说它属于第几块" },
      { title: "ping 随时会夹进来", text: "没有内容，认得它，然后放过去" }
    ]} />
  </Frame>
);

/* 事件带：点一个，收一个，右边的屏幕跟着变 */
const EVENTS = [
  { e: "message_start", say: "一条消息开始了，content 还是空的", k: "plain" },
  { e: "content_block_start", say: "第 0 块开始：文字", k: "sky" },
  { e: "ping", say: "里头没有内容，放过去", k: "plain" },
  { e: "content_block_delta", say: "送来几个字", k: "sky", text: "我帮你" },
  { e: "content_block_delta", say: "又几个字", k: "sky", text: "查一下" },
  { e: "content_block_stop", say: "第 0 块，结束", k: "sky" },
  { e: "content_block_start", say: "第 1 块开始：工具调用", k: "sunshine", tool: "get_weather" },
  { e: "content_block_delta", say: "工具的输入，一片一片来", k: "sunshine" },
  { e: "content_block_stop", say: "第 1 块，结束", k: "sunshine", args: "Brisbane" },
  { e: "message_delta", say: "停的原因和用量，都在这里", k: "coral", stop: "tool_use" },
  { e: "message_stop", say: "这才叫说完了", k: "mint" }
];

function TapeSlide() {
  const [at0, setOwn] = useTaught<number | null>("tape", [0, 5, 6, 9, 10], 0);
  const at = at0 ?? 0;
  const got = EVENTS.slice(0, at + 1);
  const now = EVENTS[at];
  const last = at === EVENTS.length - 1;
  const stop = got.find((x) => x.stop)?.stop, tool = got.find((x) => x.tool)?.tool, args = got.find((x) => x.args)?.args;
  return (
    <Frame slideId="tape" eyebrow="点一下，收一个" title="事件，一个一个来" compact>
      <div className="split wide-r">
        <ol className="tape">{EVENTS.map((x, i) => i >= at - 4 && i <= at && <li key={i} className={`g-${x.k} ${i === at ? "now" : ""}`}><code>{x.e}</code></li>)}</ol>
        <div className="screen">
          <p className="screen-say" key={at}>{now.say}</p>
          <div className="screen-body"><b>{got.map((x) => x.text ?? "").join("") || "　"}{at > 2 && at < 6 && <i className="caret" />}</b>{tool && <span className="pop-in">调用 {tool}{args && `：${args}`}</span>}</div>
          <div className="screen-foot"><span className={stop ? "on" : ""}>{stop ? <>停的原因：<b>{stop}</b></> : "停的原因：还不知道"}</span><span className={last ? "ok" : ""}>{last ? "说完了" : "还没说完"}</span></div>
        </div>
      </div>
      <div className="row tape-foot"><button type="button" className="big-btn step-btn" onClick={() => setOwn(last ? 0 : at + 1)}>{last ? "从头再来" : "下一个事件"}</button><span className="runner-count">{at + 1} / {EVENTS.length}</span></div>
    </Frame>
  );
}

/* 用量：累计，取最新 */
function UsageSlide() {
  const [mode, setMode] = useTaught<"none" | "sum" | "latest">("usage", ["none", "sum", "latest", "latest"], "none");
  return (
    <Frame slideId="usage" eyebrow="message_delta 里的 usage" title="两个事件，几个 token" tone="night" compact>
      <div className="deltas">
        {[15, 40].map((n, i) => <div key={n} className={`delta-card ${mode === "latest" && i === 1 ? "pick" : ""} ${mode === "sum" ? "both" : ""}`}><i>message_delta · 第 {i + 1} 个</i><code>"output_tokens": {n}</code></div>)}
      </div>
      <div className={`sum-out ${mode}`} role="status" key={mode}>{mode === "none" ? "这条回答，一共输出了多少？" : mode === "sum" ? <>15 + 40 = <b>55</b>　多算了</> : <>取最后一个：<b>40</b>　累计的</>}</div>
      <div className="row"><button type="button" className="big-btn ghost" {...qa(false)} aria-pressed={mode === "sum"} onClick={() => setMode("sum")}>把它们加起来</button><button type="button" className="big-btn" {...qa(true)} aria-pressed={mode === "latest"} onClick={() => setMode("latest")}>取最新的</button></div>
    </Frame>
  );
}

/* stop_reason：三个事件里，各是什么 */
const STOPS = [
  { name: "message_start", field: "\"stop_reason\": null", verdict: "有这个字段，值是 null", tone: "warn", more: "消息才开头，谁也不知道它怎么结束" },
  { name: "message_delta", field: "\"stop_reason\": \"end_turn\"", verdict: "真正的值在这里", tone: "good", more: "同一个事件里，还带着 usage" },
  { name: "message_stop", field: "{\"type\": \"message_stop\"}", verdict: "没有 stop_reason", tone: "bad", more: "只有一个 type，别在这里找" }
];

function WhereStopSlide() {
  const [sel0, setSel] = useTaught<number>("wherestop", [-1, 0, 1, 2, 2, 2], -1);
  const sel = sel0;
  return (
    <Frame slideId="wherestop" eyebrow="点开三张卡片" title="stop_reason，在哪一个里" compact>
      <div className="stops">{STOPS.map((x, i) => (
        <button key={x.name} type="button" {...qa(i === 1)} className={`stop-card ${sel === i ? `on ${x.tone}` : ""}`} aria-pressed={sel === i} onClick={() => setSel(i)}>
          <b>{x.name}</b><code>{x.field}</code>
        </button>
      ))}</div>
      <div className={`stop-why ${sel >= 0 ? STOPS[sel].tone : ""}`} key={sel} role="status">
        {sel < 0 ? <p>点一张卡片，看这个字段是什么</p> : <><b>{STOPS[sel].verdict}</b><p>{STOPS[sel].more}</p></>}
      </div>
    </Frame>
  );
}

/* 两块内容按 index 分开攒；ping 和陌生事件放过去 */
const BEV: { e: string; idx?: number; kind: "start" | "text" | "json" | "stop" | "skip"; type?: string; text?: string }[] = [
  { e: "content_block_start", idx: 0, kind: "start", type: "text" },
  { e: "ping", kind: "skip" },
  { e: "content_block_delta", idx: 0, kind: "text", text: "我帮你" },
  { e: "content_block_delta", idx: 0, kind: "text", text: "查一下" },
  { e: "content_block_stop", idx: 0, kind: "stop" },
  { e: "content_block_start", idx: 1, kind: "start", type: "tool_use" },
  { e: "content_block_delta", idx: 1, kind: "json", text: "{\"city\":" },
  { e: "some_new_event", kind: "skip" },
  { e: "content_block_delta", idx: 1, kind: "json", text: " \"Brisbane\"}" },
  { e: "content_block_stop", idx: 1, kind: "stop" }
];

function Blocks2Slide() {
  const [at0, setOwn] = useTaught<number>("blocks2", [0, 6, 6, 7, 9], 0);
  const at = at0;
  const got = BEV.slice(0, at + 1);
  const bucket = (i: number) => ({ type: got.find((x) => x.idx === i && x.kind === "start")?.type, text: got.filter((x) => x.idx === i && (x.kind === "text" || x.kind === "json")).map((x) => x.text).join(""), closed: got.some((x) => x.idx === i && x.kind === "stop") });
  const b0 = bucket(0), b1 = bucket(1);
  const skipped = got.filter((x) => x.kind === "skip");
  const last = at === BEV.length - 1;
  return (
    <Frame slideId="blocks2" eyebrow="按 index 分开攒" title="两块内容，各装各的" tone="night" compact>
      <div className="bk-now"><i>刚收到</i><code>{BEV[at].e}{BEV[at].idx !== undefined ? `　index ${BEV[at].idx}` : ""}</code></div>
      <div className="buckets">
        <div className={`bucket ${b0.type ? "has" : ""} ${b0.closed ? "closed" : ""}`}><h2>index 0{b0.type && <i>{b0.type}</i>}</h2><p>{b0.text || "　"}</p></div>
        <div className={`bucket ${b1.type ? "has" : ""} ${b1.closed ? "closed" : ""}`}><h2>index 1{b1.type && <i>{b1.type}</i>}</h2><p className="mono">{b1.text || "　"}</p></div>
        <div className={`bucket pass ${skipped.length ? "has" : ""}`}><h2>放过去</h2>{skipped.map((x) => <code key={x.e} className="pop-in">{x.e}</code>)}{!skipped.length && <p>　</p>}</div>
      </div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(last ? 0 : at + 1)}>{last ? "从头再来" : "下一个事件"}</button><span className="runner-count">{at + 1} / {BEV.length}</span></div>
    </Frame>
  );
}

/* 碎片：先攒，再拼；还有没有参数的工具 */
const SHARDS = ["{\"ci", "ty\": \"Bri", "sbane\"}"];
type ShardState = { n: number; tried: boolean; empty: boolean };

function ShardsSlide() {
  const [st, setOwn] = useTaught<ShardState>("shards", [
    { n: 1, tried: false, empty: false }, { n: 2, tried: true, empty: false }, { n: 2, tried: true, empty: false }, { n: 3, tried: true, empty: false },
    { n: 1, tried: true, empty: true }, { n: 3, tried: true, empty: false }, { n: 3, tried: true, empty: false }
  ], { n: 0, tried: false, empty: false });
  const { n, tried, empty } = st;
  const full = n === 3;
  return (
    <Frame slideId="shards" eyebrow="工具的输入" title={empty ? "没有参数，也可能是空的" : "半个花括号，谁也读不懂"} tone="night" compact>
      {empty
        ? <div className="shards"><code className="in s1">（一片，空的）</code></div>
        : <div className="shards">{SHARDS.map((x, i) => <code key={x} className={`${i < n ? "in" : ""} ${full && tried ? "joined" : ""} s${i}`}>{i < n ? x : "　"}</code>)}</div>}
      <div className={`parse ${tried ? (empty || full ? "ok" : "bad") : ""}`} key={`${n}-${tried}-${empty}`} role="status">
        {!tried ? (n ? `手里有 ${n} 片${full ? "，这一块结束了" : ""}` : "还没收到") : empty ? <>空字符串，解析会报错：<b>当成 {"{}"}</b></> : full ? <>city = <b>Brisbane</b></> : "解析失败：这不是完整的 JSON"}
      </div>
      <div className="row">
        {!empty && <><button type="button" className="big-btn" disabled={full} onClick={() => setOwn({ n: n + 1, tried: false, empty })}>收下一片</button><button type="button" className="big-btn ghost" disabled={!n || tried} onClick={() => setOwn({ n, tried: true, empty })}>解析</button></>}
        <button type="button" className="big-btn ghost" onClick={() => setOwn(empty ? { n: 0, tried: false, empty: false } : { n: 1, tried: false, empty: true })}>{empty ? "换回有参数的" : "换成没有参数的工具"}</button>
        {empty && !tried && <button type="button" className="big-btn" onClick={() => setOwn({ n: 1, tried: true, empty })}>解析</button>}
      </div>
    </Frame>
  );
}

/* 剪刀：断在哪里，两个界面各说什么 */
const CUTS = ["文", "文", "文", "文", "文", "Δ", "止"];

function CutSlide() {
  const step = useStep("cut");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [err, setErr] = useState(false);
  const at = own ?? (isClassroom && Number.isFinite(step) && step >= 1 ? 3 : 7);
  const isErr = err || (isClassroom && own === null && Number.isFinite(step) && step >= 4);
  const whole = at === 7;
  const words = ["退款会在", "三个工作日内", "退回", "原来的", "付款方式。"].slice(0, Math.min(at, 5)).join("");
  return (
    <Frame slideId="cut" eyebrow="拖动剪刀" title="断在哪儿，都一样是断" compact>
      <div className="wire">{CUTS.map((c, i) => <i key={i} className={`${i < at ? "in" : ""} ${c === "Δ" ? "md" : c === "止" ? "ms" : ""}`}>{c === "Δ" ? "message_delta" : c === "止" ? "message_stop" : ""}</i>)}</div>
      <Range label="断在第几个事件之后" min={1} max={7} step={1} value={at} onChange={setOwn} />
      <div className="uis">
        <div className={whole ? "ui" : "ui wrong"}><h2>流一停，就打勾</h2><p>{words}</p><b>✓ 已完成</b></div>
        <div className={whole ? "ui" : "ui right"}><h2>认 message_stop</h2><p>{words}</p><b>{whole ? "✓ 已完成" : isErr ? "服务忙，点这里重试" : "断了，点这里重试"}</b></div>
      </div>
      <div className="row"><button type="button" className="big-btn ghost" disabled={whole} onClick={() => setErr(!isErr)}>{isErr ? "换成网络断开" : "换成 error 事件"}</button><Say>{whole ? "没剪：两边都对。往左拖拖看" : isErr ? "HTTP 已是 200，中间还是来了错误；用 SDK，读流的代码得到异常" : at === 6 ? "字都齐了，可还没收到 message_stop" : "上面那个，说谎了"}</Say></div>
    </Frame>
  );
}

/* 二乘二：message_stop 到没到 × 原因是不是 max_tokens */
const ENDS = [
  { title: "收到，原因 max_tokens", act: "截断：改上限、让它接着写、拆任务", note: "流是完整的。原样重发，还会停在差不多的地方", tone: "sunshine" },
  { title: "收到，别的原因", act: "完成：可以打勾", note: "end_turn 就用，tool_use 就去跑工具", tone: "mint" },
  { title: "没收到，原因 max_tokens", act: "少见：先按没说完处理", note: "message_delta 到了，message_stop 没到", tone: "bubblegum" },
  { title: "没收到，别的或没读到", act: "中断：标未完成，给重试", note: "缺了多少不知道，不能当结果用", tone: "coral" }
];

function TwoEndsSlide() {
  const [sel, setSel] = useTaught<number>("twoends", [-1, 0, 0, 3, 3, 2, -1], -1);
  const order = [0, 2, 1, 3];
  return (
    <Frame slideId="twoends" eyebrow="两种半句话" title="撞上限，和被中断" compact>
      <div className="ends-head"><span /><b>message_stop 到了</b><b>message_stop 没到</b></div>
      <div className="ends">
        {[0, 1].map((row) => (
          <div key={row} className="ends-row"><b>{row === 0 ? "原因是 max_tokens" : "别的原因，或没读到"}</b>
            {[0, 1].map((col) => { const i = order[row * 2 + col]; const c = ENDS[i]; return (
              <button key={i} type="button" {...qa(true)} className={`end-cell g-${c.tone} ${sel === i ? "on" : ""}`} aria-pressed={sel === i} onClick={() => setSel(i)}><b>{c.act}</b></button>
            ); })}
          </div>
        ))}
      </div>
      <Say>{sel >= 0 ? ENDS[sel].note : "点一格，看它该怎么办"}</Say>
    </Frame>
  );
}

const retry = (
  <Frame key="retry" slideId="retry" eyebrow="断了以后" title="半句话留着，然后呢" tone="night" compact>
    <Runner slideId="retry" nodes={["已显示的半句", "你的代码", "新请求", "新回答"]} follow={[[0, 0], [0, 1], [1, 0], [1, 1], [2, 1], [2, 2]]} tracks={[
      { name: "整条重发", frames: [
        { on: 0, say: "用户已读到半句：留着，标“未完成”", log: "status = interrupted" },
        { on: 1, say: "代码决定重来：同样的请求，再发一遍", log: "messages.create(same request)" },
        { on: 3, say: "新回答整条替换那半句", tone: "good" }
      ] },
      { name: "接着写", frames: [
        { on: 0, say: "先把断之前收到的内容存下来", log: "saved = \"…预计会在\"" },
        { on: 2, say: "4.6 及以后：user 消息带着半截，加一句请继续", log: "role: user, 'ended with … continue'", tone: "warn" },
        { on: 3, say: "模型从断开的地方接着写", tone: "good" }
      ] },
      { name: "断在工具里", frames: [
        { on: 0, say: "断在 tool_use 的输入中间", log: "partial_json: \"{\\\"ci\"" },
        { on: 1, say: "tool_use 和 thinking 块，没法恢复一半", tone: "warn" },
        { on: 2, say: "整条重发。先想想：有没有工具已经跑过", log: "第 10 天：重试前先查副作用", tone: "good" }
      ] }
    ]} />
  </Frame>
);

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="第 1 天的老朋友" compact>
      <ExamQuestion practiceId="done-mark"
        en="A streaming chat UI sometimes shows half a sentence marked as done. For those replies, the logs contain no message_stop event. Which fix addresses the cause?"
        zh="流式聊天界面，有时话停在半句却显示“已完成”。日志里，这些回答都没有 message_stop 事件。哪个修法治到根上？"
        options={[
          { en: "Raise the HTTP client timeout so the connection has more time to finish.", zh: "把 HTTP 客户端的超时调长。", outcome: "wrong:timeout" },
          { en: "Mark it done only after message_stop; otherwise treat it as interrupted.", zh: "收到 message_stop 才标完成，没收到按中断处理。", outcome: "correct" },
          { en: "Show the done mark only when the last character received is a full stop.", zh: "最后一个字是句号，才显示完成。", outcome: "wrong:period" },
          { en: "Tell the model in the prompt to always finish its sentences.", zh: "在 prompt 里要求模型把话说完。", outcome: "wrong:prompt" }
        ]} />
    </Frame>
  );
}

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="老师写一遍" title="把事件接住" tone="night" compact>
    <CodeLens slideId="demo" file="read_stream.py" lines={[
      { t: "done, reason, text = False, None, \"\"", k: 0 },
      { t: "try:", k: 1 },
      { t: "    for ev in stream:", k: 1 },
      { t: "        if ev.type == \"content_block_delta\":", k: 2 },
      { t: "            text += get_text(ev)", k: 2 },
      { t: "        elif ev.type == \"message_delta\":", k: 3 },
      { t: "            reason = ev.delta.stop_reason", k: 3 },
      { t: "        elif ev.type == \"message_stop\":", k: 4 },
      { t: "            done = True", k: 4 },
      { t: "except Exception:", k: 5 },
      { t: "    done = False", k: 5 },
      { t: "if not done:", k: 6 },
      { t: "    mark_interrupted(text)", k: 6 },
      { t: "elif reason == \"max_tokens\":", k: 7 },
      { t: "    mark_truncated(text)", k: 7 }
    ]} notes={[
      { title: "先当它没说完", text: "done 默认是假，原因先空着，text 攒字" },
      { title: "整个循环包在 try 里", text: "读到一半随时可能抛异常，要有地方接" },
      { title: "来一片，收一片", text: "文字进 text，工具输入先攒着，不解析" },
      { title: "记下原因，不下结论", text: "message_delta 里只记 stop_reason" },
      { title: "只有它能打勾", text: "收到 message_stop，done 才变成真" },
      { title: "异常，当作中断", text: "error 事件会变成异常；断线是 HTTP 库的错" },
      { title: "没说完，走中断", text: "半句留着，标未完成，给重试" },
      { title: "说完了，再看原因", text: "max_tokens 是截断，别当网络问题重发" }
    ]} />
  </Frame>
);

/* 考试：一段 SSE 原文，四个英文选项逐个点开 */
const EX_LINES: { code: string; tag: string }[] = [
  { code: "event: message_start", tag: "stop_reason: null" },
  { code: "event: content_block_start", tag: "index 0, text" },
  { code: "event: ping", tag: "" },
  { code: "event: content_block_delta", tag: "\"Order 4417 has\"" },
  { code: "event: content_block_delta", tag: "\" shipped and\"" },
  { code: "event: error", tag: "overloaded_error" }
];
const EX_OPTS = [
  { t: "Show the text with a done mark, because the HTTP status was 200.", ok: false, why: "200 只说明流开了头。后面来了 error 事件，这条回答没说完。" },
  { t: "Read stop_reason from message_start to see why the reply ended.", ok: false, why: "那里是 null，真正的值在 message_delta 里，而它根本没到。" },
  { t: "Keep the text, mark the reply incomplete, and offer a retry.", ok: true, why: "对。error 事件加上缺少的 message_stop，都说明中断了。" },
  { t: "Ignore the error event, since overloaded_error only applies to non-streaming requests.", ok: false, why: "流里也会收到这个错误，而且这时 HTTP 状态还是 200。" }
];

function ExamSlide() {
  const [sel, setSel, step] = useTaught<number>("exam", [-1, -1, -1, -1, 0, 1, 2, 3], -1);
  const read = sel >= 0 || step >= 1 ? 1 : 0;
  return (
    <Frame slideId="exam" eyebrow="一段 SSE 原文，然后连接关了" title="应用该怎么办？" compact>
      <div className="sse-tr">{EX_LINES.map((l, i) => <div key={i} className={read && i === 5 ? "hot" : ""}><code>{l.code}</code><span>{l.tag}</span></div>)}</div>
      <p className="sse-ask">The app received exactly these events, then the connection closed. The HTTP status was 200. What should the app do?</p>
      <div className="sse-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setSel(i)}><b>{"ABCD"[i]}</b>{o.t}</button>)}</div>
      <p className="sse-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="stream-log" title="你的事件清单" file="CCDV-F Day 9 · 流式事件清单"
    teacher={["message_start → content_block_start → content_block_delta → content_block_stop → message_delta → message_stop", "message_delta", "撞上限：改上限或拆任务；没收到 message_stop：标中断，重试", "标成“中断”，留着半句，给重试", "刚才断开了，这段回答还没说完，点这里重试"]}
    foot="回去真的断一次流"
    steps={[
      { kind: "order", label: "事件顺序", ask: "一条只有文字的消息，事件怎么排？", outcome: "wrong:order", hint: "先开消息，再开内容块", options: ["message_start", "content_block_start", "content_block_delta", "content_block_stop", "message_delta", "message_stop"], mix: [3, 0, 5, 2, 4, 1] },
      { kind: "pick", label: "停的原因在哪", ask: "stop_reason 的值，在哪个事件里？", outcome: "wrong:reason", hint: "在最后一个的前面", options: [{ text: "message_start", ok: false }, { text: "message_stop", ok: false }, { text: "message_delta", ok: true }] },
      { kind: "pick", label: "两种半句话", ask: "撞上 max_tokens，和没收到 message_stop，分别怎么办？", outcome: "wrong:ends", hint: "一个是上限，一个是中断", options: [{ text: "撞上限：改上限或拆任务；没收到：标中断，重试", ok: true }, { text: "两种都原样重发", ok: false }, { text: "两种都留着半句，打勾", ok: false }] },
      { kind: "pick", label: "断流怎么标", ask: "收到三片就断了，这条回答怎么标？", outcome: "wrong:cut", hint: "没收到 message_stop，别打勾", options: [{ text: "标成“中断”，留着半句，给重试", ok: true }, { text: "标成“已完成”，反正有字了", ok: false }, { text: "什么都不说，等用户自己发现", ok: false }] },
      { kind: "write", label: "给用户看的话", ask: "断了的时候，你对用户说什么？", like: "比如：刚才断开了，这段回答还没说完，点这里重试", hint: "说清没说完，再告诉他能做什么", min: 8 }
    ]} />
);

const traps = (
  <Frame key="traps" slideId="traps" eyebrow="代码评审" title="同事提的三条改动" tone="night" compact>
    <Verdicts slideId="traps" items={[
      { say: "流读完了，就把状态改成完成", ok: false, why: "读完只说明连接关了，要查 message_stop 到没到" },
      { say: "不认识的事件，放过去，记一行日志", ok: true, why: "官方说以后会新增事件类型，放过去才平稳" },
      { say: "每个 message_delta 的 output_tokens 都累加", ok: false, why: "用量是累计的，只取最后一个" }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" title="对前端同事说" big={["到了才勾", "看原因", "按块攒"]} links={[
    { name: "Streaming messages", from: "Claude 文档", note: "看事件类型和错误事件", url: "https://platform.claude.com/docs/en/build-with-claude/streaming" },
    { name: "Building with the Claude API", from: "Anthropic YouTube", note: "选看，从 1:10 开始", url: "https://www.youtube.com/watch?v=S1LrVAQ96nU&t=70s" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <LogSlide key="log" />, <RaceSlide key="race" />, finalSlide, sse, <TapeSlide key="tape" />, <UsageSlide key="usage" />, <WhereStopSlide key="wherestop" />, <Blocks2Slide key="blocks2" />,
  <ShardsSlide key="shards" />, <CutSlide key="cut" />, <TwoEndsSlide key="twoends" />, retry, <CheckSlide key="check" />, demo, <ExamSlide key="exam" />, practice, traps, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
