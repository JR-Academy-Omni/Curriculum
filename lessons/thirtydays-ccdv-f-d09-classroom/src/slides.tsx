import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverSlab, Range, Say, Steps } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 9 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["message_start", "delta", "message_delta", "message_stop"].map((text) => ({ text, code: true }))}><CoverSlab big={<>你的退款会<br />在 3 个工…</>} stamp="已完成？" tone="sky" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">话没说完，<br />谁打的勾？</h1>
        <p className="lead cover-in">流式响应，<br />认准最后那个事件</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张<b>事件清单</b></p>
      </div>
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

/* 事件带：点一个，收一个，右边的屏幕跟着变 */
const EVENTS = [
  { e: "message_start", say: "一条消息开始了", k: "plain" },
  { e: "content_block_start", say: "第一块开始：文字", k: "sky" },
  { e: "content_block_delta", say: "送来几个字", k: "sky", text: "我帮你" },
  { e: "content_block_delta", say: "又几个字", k: "sky", text: "查一下" },
  { e: "content_block_stop", say: "文字这一块，结束", k: "sky" },
  { e: "content_block_start", say: "第二块开始：工具调用", k: "sunshine", tool: "get_weather" },
  { e: "content_block_delta", say: "工具的输入，也是一片片来", k: "sunshine" },
  { e: "content_block_stop", say: "工具这一块，结束", k: "sunshine", args: "Brisbane" },
  { e: "message_delta", say: "为什么停，写在这儿", k: "coral", stop: "tool_use" },
  { e: "message_stop", say: "这才叫说完了", k: "mint" }
];

function TapeSlide() {
  const step = useStep("tape");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const at = own ?? (isClassroom && Number.isFinite(step) ? [0, 4, 7, 9][Math.min(step, 3)] : 0);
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
          <div className="screen-body"><b>{got.map((x) => x.text ?? "").join("") || "　"}{at > 1 && at < 4 && <i className="caret" />}</b>{tool && <span className="pop-in">调用 {tool}{args && `：${args}`}</span>}</div>
          <div className="screen-foot"><span className={stop ? "on" : ""}>{stop ? <>停的原因：<b>{stop}</b></> : "停的原因：还不知道"}</span><span className={last ? "ok" : ""}>{last ? "说完了" : "还没说完"}</span></div>
        </div>
      </div>
      <div className="row tape-foot"><button type="button" className="big-btn step-btn" onClick={() => setOwn(last ? 0 : at + 1)}>{last ? "从头再来" : "下一个事件"}</button><span className="runner-count">{at + 1} / {EVENTS.length}</span></div>
    </Frame>
  );
}

const SHARDS = ["{\"ci", "ty\": \"Bri", "sbane\"}"];

function ShardsSlide() {
  const step = useStep("shards");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ n: number; tried: boolean } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = isClassroom && Number.isFinite(step) ? [{ n: 1, tried: false }, { n: 2, tried: true }, { n: 3, tried: true }][Math.min(step, 2)] : { n: 0, tried: false };
  const { n, tried } = own ?? taught;
  const full = n === 3;
  return (
    <Frame slideId="shards" eyebrow="工具的输入" title="半个花括号，谁也读不懂" tone="night" compact>
      <div className="shards">{SHARDS.map((x, i) => <code key={x} className={`${i < n ? "in" : ""} ${full && tried ? "joined" : ""} s${i}`}>{i < n ? x : "　"}</code>)}</div>
      <div className={`parse ${tried ? (full ? "ok" : "bad") : ""}`} key={`${n}-${tried}`} role="status">{!tried ? (n ? `手里有 ${n} 片${full ? "，这一块结束了" : ""}` : "还没收到") : full ? <>city = <b>Brisbane</b></> : "解析失败：这不是完整的 JSON"}</div>
      <div className="row"><button type="button" className="big-btn" disabled={full} onClick={() => setOwn({ n: n + 1, tried: false })}>收下一片</button><button type="button" className="big-btn ghost" disabled={!n || tried} onClick={() => setOwn({ n, tried: true })}>解析</button>{full && tried && <Say>等这一块结束，拼好，一次就过</Say>}</div>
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
  const isErr = err || (isClassroom && own === null && step === 3);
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
      <div className="row"><button type="button" className="big-btn ghost" disabled={whole} onClick={() => setErr(!isErr)}>{isErr ? "换成网络断开" : "换成 error 事件"}</button><Say>{whole ? "没剪：两边都对。往左拖拖看" : at === 6 ? "字都齐了，可还没收到 message_stop" : isErr ? "流中间来了错误，也是没说完" : "上面那个，说谎了"}</Say></div>
    </Frame>
  );
}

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

function DemoSlide() {
  return (
    <Frame slideId="demo" eyebrow="老师写一遍" title="把事件接住" tone="night" compact>
      <CodeLens slideId="demo" offset={0} lines={[
        { t: "done, reason = False, None", k: 0 },
        { t: "for event in stream:" },
        { t: "    if event.type == \"content_block_delta\":", k: 1 },
        { t: "        collect(event)", k: 1 },
        { t: "    elif event.type == \"message_delta\":", k: 2 },
        { t: "        reason = event.delta.stop_reason", k: 2 },
        { t: "    elif event.type == \"message_stop\":", k: 3 },
        { t: "        done = True", k: 3 },
        { t: "" },
        { t: "if not done:", k: 4 },
        { t: "    mark_interrupted()", k: 4 }
      ]} notes={[
        { title: "先当它没说完", text: "done 默认是假，停的原因先空着" },
        { title: "来一片，收一片", text: "文字接到屏幕上，工具输入先攒着，不解析" },
        { title: "记下原因", text: "停的原因在 message_delta 里" },
        { title: "只有它能打勾", text: "收到 message_stop，done 才变成真" },
        { title: "出来再看一眼", text: "没说完，走中断；说完了，再看原因" }
      ]} />
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="stream-log" title="你的事件清单" file="CCDV-F Day 9 · 流式事件清单"
    teacher={["message_start → content_block_start → content_block_delta → content_block_stop → message_delta → message_stop", "message_delta", "标成“中断”，留着半句，给重试", "刚才断开了，这段回答还没说完，点这里重试"]}
    foot="回去真的断一次流"
    steps={[
      { kind: "order", label: "事件顺序", ask: "一条只有文字的消息，事件怎么排？", outcome: "wrong:order", hint: "先开消息，再开内容块", options: ["message_start", "content_block_start", "content_block_delta", "content_block_stop", "message_delta", "message_stop"], mix: [3, 0, 5, 2, 4, 1] },
      { kind: "pick", label: "停的原因在哪", ask: "stop_reason 在哪个事件里？", outcome: "wrong:reason", hint: "在最后一个的前面", options: [{ text: "message_start", ok: false }, { text: "message_stop", ok: false }, { text: "message_delta", ok: true }] },
      { kind: "pick", label: "断流怎么标", ask: "收到三片就断了，这条回答怎么标？", outcome: "wrong:cut", hint: "没收到 message_stop，别打勾", options: [{ text: "标成“中断”，留着半句，给重试", ok: true }, { text: "标成“已完成”，反正有字了", ok: false }, { text: "什么都不说，等用户自己发现", ok: false }] },
      { kind: "write", label: "给用户看的话", ask: "断了的时候，你对用户说什么？", like: "比如：刚才断开了，这段回答还没说完，点这里重试", hint: "说清没说完，再告诉他能做什么", min: 8 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["有顺序", "认 stop", "先拼好"]} links={[
    { name: "Streaming messages", from: "Claude 文档", note: "看事件类型和错误事件", url: "https://platform.claude.com/docs/en/build-with-claude/streaming" },
    { name: "Building with the Claude API", from: "Anthropic YouTube", note: "选看，从 1:10 开始", url: "https://www.youtube.com/watch?v=S1LrVAQ96nU&t=70s" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <RaceSlide key="race" />, <TapeSlide key="tape" />, <ShardsSlide key="shards" />, <CutSlide key="cut" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="很顺手，也很坑" title="三个写法，翻过来看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "end", front: "流停了，就是说完了", back: "断网也会停", more: "只认 message_stop" },
      { id: "where", front: "最后一个事件里，找停的原因", back: "在它前一个", more: "message_delta 里有停止原因和用量" },
      { id: "parse", front: "收到一片，解析一片", back: "攒齐再解析", more: "等这一块的 content_block_stop" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
