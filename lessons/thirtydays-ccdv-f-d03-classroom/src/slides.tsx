import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverSlab, Say, Sorter, Stage, Steps, Switch, Tabs, TryFix } from "./play";

/** The page follows the teacher until the learner touches something; a new line from the teacher hands it back. */
function useTaught<T>(slideId: string, taught: (step: number) => T, initial: T) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const base = isClassroom && Number.isFinite(step) ? taught(step) : initial;
  return [own ?? base, setOwn, step] as const;
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 3 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["system", "messages", "max_tokens", "content"].map((text) => ({ text, code: true }))}><CoverSlab big={<>它怎么不记得<br />我刚说的订单号？</>} stamp="一条投诉" tone="bubblegum" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一次请求<br />拆开看看</h1>
        <p className="lead cover-in">后面很多诊断题，<br />都会绕回到这张图上</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一份<b>标注过的请求</b></p>
      </div>
    </Frame>
  );
}

const ENVELOPE_LINES = [
  { t: "POST /v1/messages", k: 0 },
  { t: "{" },
  { t: "  \"model\": \"claude-sonnet-5-5\",", k: 1 },
  { t: "  \"max_tokens\": 1024,", k: 2 },
  { t: "  \"messages\": [ ... ],", k: 2 },
  { t: "  \"system\": \"你是订单客服……\",", k: 3 },
  { t: "  \"tools\": [ ... ]", k: 3 },
  { t: "}" },
  { t: "" },
  { t: "回来的 JSON", k: 4 },
  { t: "{ \"content\": [ ... ],", k: 4 },
  { t: "  \"stop_reason\": \"end_turn\",", k: 4 },
  { t: "  \"usage\": { \"input_tokens\": 30 } }", k: 4 }
];

function EnvelopeSlide() {
  return (
    <Frame slideId="envelope" eyebrow="先退到最远处" title="发过去一份 JSON，回来一份 JSON" tone="night" compact>
      <CodeLens slideId="envelope" lines={ENVELOPE_LINES} notes={[
        { title: "一份过去，一份回来", text: "POST 到 /v1/messages，请求体和响应体都是 JSON。" },
        { title: "model：具体的模型 ID", text: "必填。写具体的 ID，比如 claude-sonnet-5-5。" },
        { title: "max_tokens 和 messages", text: "也是必填。一个管这次最多写多长，一个装着对话。" },
        { title: "system、tools：可选", text: "没有规矩就不写 system，没有工具就不写 tools。" },
        { title: "回来的那份", text: "回答在 content 里，另有 stop_reason 和 usage。" }
      ]} />
    </Frame>
  );
}

function BonesSlide() {
  return (
    <Frame slideId="bones" eyebrow="先动手" title="这句话，放进哪一格？" compact>
      <Sorter slideId="bones" at={3}
        bins={[{ id: "system", name: "system", note: "你写的规矩" }, { id: "messages", name: "messages", note: "你来我往" }, { id: "tools", name: "tools", note: "能用的工具" }, { id: "max", name: "max_tokens", note: "最多写多长" }]}
        items={[
          { text: "你是订单客服，只回答和订单有关的问题", bin: "system", why: "你写的，管整段对话，每轮几乎不变" },
          { text: "我订单号是 A1024", bin: "messages", why: "用户说的话，每多聊一句就长一截" },
          { text: "lookup_order：按订单号查订单状态", bin: "tools", why: "你提前写好的，有名字、描述和输入 schema" },
          { text: "这次最多写 1024 个 token", bin: "max", why: "只管这一次输出的上限" },
          { text: "客户上传的合同，第 3 条写着……", bin: "messages", why: "别人写的资料，放 messages，别拼进 system" }
        ]} done="规矩放 system，资料放 messages" />
    </Frame>
  );
}

function SystemSlide() {
  return (
    <Frame slideId="system" eyebrow="规矩和资料" title="每一样，放在哪里？" compact>
      <Sorter slideId="system" at={4}
        bins={[{ id: "system", name: "system", note: "整段对话的规矩" }, { id: "mid", name: "中途的 system", note: "聊到一半才加" }, { id: "doc", name: "user 里的资料", note: "document 块" }, { id: "result", name: "tool_result", note: "工具读回来的" }]}
        items={[
          { text: "你是订单客服，只回答订单相关的问题", bin: "system", why: "整段对话都要守，放最上面" },
          { text: "聊到一半才要加的规矩：别再提促销", bin: "mid", why: "部分模型支持：在 user 轮后面插一条 role 是 system 的消息" },
          { text: "客户上传的合同，第 3 条写着……", bin: "doc", why: "别人给的资料，做成 document 块，放在 user 消息里" },
          { text: "查物流的工具读回来：已签收", bin: "result", why: "工具读回来的内容，放进 tool_result" },
          { text: "客户发来的报价单 PDF", bin: "doc", why: "也是外面来的资料，不拼进 system" }
        ]} done="你的规矩放 system，外面来的字放 user 或 tool_result" />
    </Frame>
  );
}

/* max_tokens：上限不是目标。上限、thinking 要用多少、正文要写多少，画成一根条 */
const TOKEN_CASES = [
  { name: "上限 1024", cap: 1024, think: 0, text: 400, stop: "end_turn", tone: "good" as const, title: "回答写完，自己停下", say: "只用了四百个，离上限还远" },
  { name: "上限 200", cap: 200, think: 0, text: 400, stop: "max_tokens", tone: "bad" as const, title: "写到一半，被截断", say: "用户只看到半句话，stop_reason 是 max_tokens" },
  { name: "开 thinking，上限 300", cap: 300, think: 350, text: 400, stop: "max_tokens", tone: "warn" as const, title: "想完就用光了", say: "content 里只有 thinking，一个字的正文都没有" }
];
const TOKEN_TAUGHT = [0, 0, 1, 2, 2, 2];

function MaxTokensSlide() {
  const [now, setNow] = useTaught("maxtokens", (step) => TOKEN_TAUGHT[Math.min(step, TOKEN_TAUGHT.length - 1)], 0);
  const c = TOKEN_CASES[now];
  const total = c.think + c.text, scale = Math.max(c.cap, total);
  const thinkDone = Math.min(c.think, c.cap), textDone = Math.max(0, Math.min(c.text, c.cap - c.think));
  const pct = (n: number) => `${(n / scale) * 100}%`;
  return (
    <Frame slideId="maxtokens" eyebrow="上限，不是目标" title="max_tokens 管多少？" compact>
      <Tabs names={TOKEN_CASES.map((x) => x.name)} now={now} pick={setNow} />
      <div className="mt-bar" key={now}>
        {thinkDone > 0 && <div className="mt-fill think" style={{ width: pct(thinkDone) }}><span>thinking</span></div>}
        {textDone > 0 && <div className="mt-fill text" style={{ width: pct(textDone) }}><span>正文</span></div>}
        <div className="mt-ghost" style={{ width: pct(total - thinkDone - textDone) }} />
        <div className="mt-cap" style={{ left: pct(c.cap) }}><i>上限 {c.cap}</i></div>
      </div>
      <Stage tone={c.tone} className="mt-stage"><div key={now} className="pop-in"><b>{c.title}</b><p>{c.say}</p><p>stop_reason：<code>{c.stop}</code></p></div></Stage>
    </Frame>
  );
}

const BLOCKS = [
  { name: "text", who: "user 或 assistant", code: "{ \"type\": \"text\", \"text\": \"我帮你查一下\" }", text: "一段文字。你的问题、Claude 的回答，大多是它。" },
  { name: "image", who: "放在 user 消息里", code: "{ \"type\": \"image\",\n  \"source\": { \"type\": \"url\", \"url\": \"https://…\" } }", text: "来源三种：base64、url、file。格式：jpeg、png、gif、webp。" },
  { name: "document", who: "放在 user 消息里", code: "{ \"type\": \"document\",\n  \"source\": { … 客户的合同 … } }", text: "别人给你的资料，不是你写的规矩。" },
  { name: "tool_use", who: "assistant 发出", code: "{ \"type\": \"tool_use\", \"id\": \"toolu_01\",\n  \"name\": \"lookup_order\",\n  \"input\": { \"order_id\": \"A1024\" } }", text: "Claude 想调一个工具。只是申请，它自己不会执行。" },
  { name: "tool_result", who: "放在 user 消息里", code: "{ \"type\": \"tool_result\",\n  \"tool_use_id\": \"toolu_01\",\n  \"content\": \"已发货，预计周四\" }", text: "你的代码跑完工具，交回去的结果。靠 tool_use_id 对上。" },
  { name: "thinking", who: "assistant 的回复里", code: "{ \"type\": \"thinking\",\n  \"thinking\": \"…\" }", text: "推理过程。常常排在最前面，第一块不一定是文字。" }
];
const BLOCK_TAUGHT = [0, 0, 1, 1, 2, 3, 4, 5];

function BlocksSlide() {
  const [now, setNow] = useTaught("blocks", (step) => BLOCK_TAUGHT[Math.min(step, BLOCK_TAUGHT.length - 1)], 0);
  const b = BLOCKS[now];
  return (
    <Frame slideId="blocks" eyebrow="content 是一串块" title="六种块，各管什么" tone="night" compact>
      <Tabs names={BLOCKS.map((x) => x.name)} now={now} pick={setNow} />
      <Stage tone={b.name === "thinking" ? "warn" : "good"} className="bk-stage">
        <div key={now} className="pop-in"><b>{b.who}</b><pre className="bk-code">{b.code}</pre><p>{b.text}</p></div>
      </Stage>
    </Frame>
  );
}

const GOOD_CODE = [
  "texts, calls = [], []",
  "for block in message.content:",
  "    if block.type == \"text\":",
  "        texts.append(block.text)",
  "    elif block.type == \"tool_use\":",
  "        calls.append(block)",
  "reply = \"\".join(texts)"
];

function ReadAllSlide() {
  const [good, setGood] = useTaught("readall", (step) => step >= 3, false);
  const cards = [{ t: "thinking", s: "用户问订单进度，先查一下……" }, { t: "text", s: "我帮你查一下" }, { t: "tool_use", s: "lookup_order(\"A1024\")" }];
  return (
    <Frame slideId="readall" eyebrow="读一份回复" title="按 type 找，别按位置取" compact>
      <div className="split wide-r">
        <div className="col center">
          <div className="rq-blocks">
            {cards.map((c, i) => (
              <div key={c.t} className={`rq-card ${good || i === 0 ? "read" : "unread"}`}><i>content[{i}] · {c.t}</i><b>{c.s}</b></div>
            ))}
          </div>
          <Switch on={good} onChange={setGood}>{good ? "按 type 逐块读" : "只读 content[0]"}</Switch>
        </div>
        <Stage tone={good ? "good" : "bad"}>
          <div key={String(good)} className="pop-in">
            {good ? <pre className="rq-code">{GOOD_CODE.join("\n")}</pre> : <pre className="rq-code">{"reply = message.content[0]"}</pre>}
            <p>{good ? "文字收齐了，tool_use 也交给了你的函数" : "拿到的是推理，工具调用被漏掉了"}</p>
          </div>
        </Stage>
      </div>
    </Frame>
  );
}

const TALK = [{ who: "user", text: "我订单号是 A1024" }, { who: "assistant", text: "好的，记下了" }, { who: "user", text: "那它什么时候到？" }];

function HistorySlide() {
  const [on, setOn] = useTaught<boolean[]>("history", (step) => (step >= 4 ? [true, true, true] : step >= 3 ? [true, false, true] : [false, false, true]), [false, false, true]);
  const flip = (i: number) => setOn(on.map((v, k) => (k === i ? !v : v)));
  const reply = !on[2] ? "嗯？您想问什么？" : on[0] ? "A1024 预计周四送达" : "请问您的订单号是多少？";
  const good = on.every(Boolean);
  return (
    <Frame slideId="history" eyebrow="你来当一次程序" title="这次请求，带哪几条？" compact>
      <div className="split wide-l">
        <div className="col center">
          {TALK.map((m, i) => (
            <button key={m.text} type="button" className={`send-line ${m.who} ${on[i] ? "in" : ""}`} aria-pressed={on[i]} onClick={() => flip(i)}>
              <i>{on[i] ? "✓" : ""}</i><span>{m.who}</span><b>{m.text}</b>
            </button>
          ))}
        </div>
        <Stage tone={good ? "good" : "bad"}>
          <div className="col pop-in" key={reply}><p>机器人回</p><b>{reply}</b><p>{good ? "历史带齐了" : on[0] && on[2] ? "这次能答，可少了一条它自己说过的话" : on[2] ? "它没忘，是压根没见过" : "连问题都没带"}</p></div>
        </Stage>
      </div>
      <p className="foot-line">历史是你带的，<span className="marker">每一次都要带</span></p>
    </Frame>
  );
}

const TURNS = [1, 2, 3, 4, 5, 6];
const TURN_TAUGHT = [1, 3, 6, 6, 6];

function GrowsSlide() {
  const [n, setN] = useTaught("grows", (step) => TURN_TAUGHT[Math.min(step, TURN_TAUGHT.length - 1)], 1);
  const unit = 32;
  return (
    <Frame slideId="grows" eyebrow="每一轮都重发" title="input_tokens 一路往上滚" tone="night" compact>
      <div className="gr-chart">
        {TURNS.map((t) => (
          <div key={t} className={`gr-col ${t <= n ? "on" : ""}`}>
            <div className="gr-stack">
              <div className="gr-new" style={{ height: unit }}><b>新</b></div>
              {t > 1 && <div className="gr-old" style={{ height: unit * 2 * (t - 1) }}><b>前 {t - 1} 轮</b></div>}
              <div className="gr-sys" style={{ height: unit }}><b>system</b></div>
            </div>
            <span>第 {t} 轮</span>
          </div>
        ))}
      </div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setN(n >= 6 ? 1 : n + 1)}>{n >= 6 ? "重来" : "再发一轮"}</button><Say>{n === 1 ? "第一轮：system 加一句话" : `第 ${n} 轮：前 ${n - 1} 轮的问和答，又发了一遍`}</Say></div>
    </Frame>
  );
}

/* 回复原样放回去：拿掉一块，看请求会怎样 */
const KEEP_PARTS = ["thinking", "text", "tool_use", "tool_result"];
const KEEP_NOTE = ["放回去", "放回去", "放回去", "交回去"];
const KEEP_OUT = {
  thinking: { tone: "bad" as const, title: "400：thinking 块不能被修改", text: "它必须和原来的回复一模一样，少一块也算改。" },
  tool_use: { tone: "bad" as const, title: "对不上号", text: "tool_result 里的 tool_use_id，指向的那次调用不见了。" },
  tool_result: { tone: "bad" as const, title: "400：调用后面没有结果", text: "tool_use 的 id 后面，要紧跟着对应的 tool_result。" },
  text: { tone: "warn" as const, title: "这一块也别挑", text: "文档要求整份 content 原样放回，不是只留想留的。" },
  none: { tone: "good" as const, title: "请求通过", text: "整份原样放回，再接上 tool_result，对话接着往下聊。" }
};
const KEEP_TAUGHT: boolean[][] = [[true, true, true, true], [true, true, true, true], [false, true, true, true], [true, true, false, true], [true, true, true, false], [true, true, true, true]];

function KeepSlide() {
  const [kept, setKept] = useTaught<boolean[]>("keep", (step) => KEEP_TAUGHT[Math.min(step, KEEP_TAUGHT.length - 1)], [true, true, true, true]);
  const toggle = (i: number) => setKept(kept.map((v, k) => (k === i ? !v : v)));
  const missing = KEEP_PARTS.filter((_, i) => !kept[i]);
  const out = KEEP_OUT[(["thinking", "tool_use", "tool_result", "text"] as const).find((k) => missing.includes(k)) ?? "none"];
  return (
    <Frame slideId="keep" eyebrow="Keep it unchanged" title="拿掉一块，会怎样？" compact>
      <div className="split wide-l">
        <div className="col center">
          {KEEP_PARTS.map((name, i) => (
            <Switch key={name} on={kept[i]} onChange={() => toggle(i)}>{kept[i] ? `${name}：${KEEP_NOTE[i]}` : `${name}：拿掉了`}</Switch>
          ))}
        </div>
        <Stage tone={out.tone}><div key={out.title} className="pop-in"><b>{out.title}</b><p>{out.text}</p></div></Stage>
      </div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来选" compact>
      <ExamQuestion practiceId="order-number"
        en={"Turn 1: \"My order number is A1024.\" Turn 2: \"When will it arrive?\" The bot replies, \"What is your order number?\" What should you fix first?"}
        zh="第一轮：“我订单号是 A1024。”第二轮：“那它什么时候到？”机器人回：“请问您的订单号是多少？”先改哪里？"
        options={[
          { en: "Switch to a more capable model with a longer context window.", zh: "换成更强、上下文更长的模型。", outcome: "wrong:model" },
          { en: "Send the earlier turns along with the new message.", zh: "把前面的对话和新消息一起发出去。", outcome: "correct" },
          { en: "Add \"remember what the user told you\" to the system prompt.", zh: "在 system 里加一句“记住用户说过的话”。", outcome: "wrong:remind" },
          { en: "Increase max_tokens so the reply has more room.", zh: "调高 max_tokens，让它多写一点。", outcome: "wrong:tokens" }
        ]} />
    </Frame>
  );
}

function DemoSlide() {
  return (
    <Frame slideId="demo" eyebrow="老师带你读" title="从上往下，一段一段看" tone="night" compact>
      <CodeLens slideId="demo" lines={[
        { t: "model: \"claude-sonnet-5-5\"", k: 0 }, { t: "max_tokens: 1024", k: 0 },
        { t: "system: \"你是订单客服……\"", k: 1 },
        { t: "tools: [ lookup_order(order_id) ]", k: 2 },
        { t: "messages:" },
        { t: "  user       \"我订单号是 A1024\"", k: 3 },
        { t: "  assistant  text \"我帮你查一下\"", k: 3 }, { t: "             tool_use  id: toolu_01", k: 3 },
        { t: "  user       tool_result", k: 4 }, { t: "             tool_use_id: toolu_01", k: 4 }, { t: "             \"已发货，预计周四\"", k: 4 },
        { t: "             text \"还有别的要查吗？\"", k: 5 }
      ]} notes={[
        { title: "用哪个模型，写多长", text: "model 写具体的模型 ID。max_tokens 只管这一次输出。" },
        { title: "你定的规矩", text: "system 是你写的，每一轮都一样。" },
        { title: "它能用的工具", text: "名字、描述、输入 schema。order_id 必填。" },
        { title: "两块，都原样留着", text: "一句文字，一块 tool_use。tool_use 带着自己的 id。" },
        { title: "结果放在 user 里", text: "tool_use_id 对上刚才那个 id，它才知道这是谁的结果。" },
        { title: "文字排在后面", text: "同一条 user 消息里，tool_result 在前，文字在后。" }
      ]} />
    </Frame>
  );
}

function GoneSlide() {
  return (
    <Frame slideId="gone" eyebrow="老教程里的旧东西" title="这两样，现在的模型不收了" compact>
      <TryFix slideId="gone" at={5}
        start={{ title: "旧代码，新模型", text: "temperature=0.2，最后一条是 assistant 的开头。请求一发，400。" }}
        fixes={[
          { label: "把 temperature 调小一点", title: "还是 400", text: "采样参数在现在的模型上不接受，调小也一样。" },
          { label: "最后一条继续用 assistant 起头", title: "还是 400", text: "新模型要求以 user 消息结尾，prefill 不收。" },
          { label: "只换成 top_p", title: "也是 400", text: "top_p、top_k 同样不收，换个名字没用。" },
          { label: "要求写进 prompt，JSON 用 structured outputs", good: true, title: "请求通过", text: "格式靠 prompt 说明或 structured outputs。第一个字不保证，代码里再检查。" }
        ]} />
    </Frame>
  );
}

/* 考试：两份请求并排找差别 */
type PaneRow = { c: string; tag?: string; mark?: number };
const PANE_BEFORE: PaneRow[] = [
  { c: "system: \"…Reply in Chinese.\"", tag: "故意改的", mark: 1 },
  { c: "messages:" },
  { c: "  user       \"约周四 10:30\"", tag: "右边没了", mark: 2 },
  { c: "  assistant  \"已为您预约\"", tag: "右边没了", mark: 2 },
  { c: "  user       \"我的预约是几点？\"" }
];
const PANE_AFTER: PaneRow[] = [
  { c: "system: \"…Reply in English.\"", tag: "故意改的", mark: 1 },
  { c: "messages:" },
  { c: "  user       \"What time is my booking?\"" }
];

function ExamSlide() {
  const [shown, setShown] = useTaught<number>("exam", (step) => (step >= 3 ? 2 : step >= 2 ? 1 : 0), 0);
  const pane = (rows: PaneRow[], name: string) => (
    <div className="rq-pane"><h2>{name}</h2>{rows.map((r) => <div key={r.c} className={`rq-line ${r.mark && shown >= r.mark ? `m${r.mark}` : ""}`}><code>{r.c}</code>{r.mark && shown >= r.mark && <i>{r.tag}</i>}</div>)}</div>
  );
  return (
    <Frame slideId="exam" eyebrow="两份请求，找差别" title="诊所客服，切到英文后丢了预约" tone="night" compact>
      <div className="rq-panes">{pane(PANE_BEFORE, "切换前")}{pane(PANE_AFTER, "切换后")}</div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setShown(shown >= 2 ? 0 : shown + 1)}>{shown >= 2 ? "收起" : "标出差别"}</button><Say>{shown === 0 ? "model 和 max_tokens 一样，要比的是 system 和 messages" : shown === 1 ? "system 换了语言，是应用故意改的" : "messages 只剩一条，前面的都没了"}</Say></div>
    </Frame>
  );
}

const EX_STEM = "A multilingual clinic bot loses the customer's booking time after the customer switches language. Logs show the app builds a new messages array on every switch. Which change fixes this?";
const EX_OPTS = [
  { t: "Raise max_tokens so the reply has more room", ok: false, why: "max_tokens 只管输出的上限，管不了模型看到了什么。" },
  { t: "Tell the new system prompt to remember the earlier booking", ok: false, why: "模型根本没见过那个预约，叮嘱一个没见过的东西，它没法记。" },
  { t: "Keep the earlier messages and change only the language line in system", ok: true, why: "对。语言归 system 管，历史归 messages 管，两件事分开改。" },
  { t: "Use a model with a larger context window", ok: false, why: "窗口再大，装的也是请求里的字。请求里没有，大窗口也是空的。" }
];
const EX_TAUGHT = [-1, 0, 1, 3, 2];

function OptionsSlide() {
  const [sel, setSel] = useTaught("options", (step) => EX_TAUGHT[Math.min(step, EX_TAUGHT.length - 1)], -1);
  return (
    <Frame slideId="options" eyebrow="同一份材料，四个选项" title="一个个点开看" compact>
      <p className="rq-ask">{EX_STEM}</p>
      <div className="rq-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setSel(i)}>{o.t}</button>)}</div>
      <p className="rq-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="annotate-request" title="你的请求标注" file="CCDV-F Day 3 · 请求标注"
    teacher={["text、tool_use、tool_result、image", "用户提问 → Claude 调工具 → 你交结果 → Claude 回答 → 用户追问", "messages = [最新一句]", "你是订单客服，只回答订单问题，查不到就说查不到"]}
    foot="课后试一次：只发最后一句"
    steps={[
      { kind: "multi", label: "内容块", ask: "哪些会出现在 content 里，当一块？", outcome: "wrong:blocks", hint: "有的是请求最外层的字段",
        options: [{ text: "text", ok: true }, { text: "max_tokens", ok: false }, { text: "tool_use", ok: true }, { text: "tool_result", ok: true }, { text: "system", ok: false }, { text: "image", ok: true }] },
      { kind: "order", label: "五条消息", ask: "这段对话，按发生的顺序点一遍", outcome: "wrong:order", hint: "用户先开口，再一来一回", mix: [2, 0, 4, 1, 3],
        options: ["用户提问", "Claude 调工具", "你交结果", "Claude 回答", "用户追问"] },
      { kind: "pick", label: "抓到的 bug", ask: "哪种写法，第二轮就会失忆？", outcome: "wrong:bug", hint: "看哪种写法丢了历史",
        options: [{ text: "每轮往 messages 里追加", ok: false }, { text: "messages = [最新一句]", ok: true }, { text: "把 assistant 回复也存起来", ok: false }] },
      { kind: "write", label: "我的 system", ask: "你的项目里，system 写了什么？", like: "比如：你是订单客服，只回答订单问题，查不到就说查不到", hint: "写一句完整的规矩" }
    ]} />
);

/* 三处毛病：点一行，讲现象 */
const TRAP_CODE = [
  "resp = client.messages.create(",
  "    model=\"claude-sonnet-5-5\",",
  "    max_tokens=1024,",
  "    temperature=0.2,",
  "    system=RULES,",
  "    messages=[{\"role\": \"user\", \"content\": q}],",
  ")",
  "print(resp.content[0].text)"
];
const TRAPS: Record<number, { title: string; text: string }> = {
  3: { title: "temperature=0.2", text: "现在的模型不收采样参数，设成非默认值就返回 400。请求一发就被拒，一个回答都拿不到。" },
  5: { title: "messages 里只有这一句", text: "历史没带。现象就是今天那条投诉：机器人又问订单号，像从没见过你。" },
  7: { title: "只取 content[0]", text: "一开 thinking，或者先说话再调工具，就读错了块。用户看到半句话，或者一片空白。" }
};
const TRAP_ORDER = [3, 5, 7];

function TrapsSlide() {
  const [own, setOwn, step] = useTaught<number | null>("traps", () => null, null);
  const [found, setFound] = useState<number[]>([]);
  const { isClassroom } = useLesson();
  const taughtCount = isClassroom && Number.isFinite(step) ? Math.max(0, Math.min(step - 1, 3)) : 0;
  const shown = new Set([...found, ...TRAP_ORDER.slice(0, taughtCount)]);
  const now = own ?? (taughtCount > 0 ? TRAP_ORDER[taughtCount - 1] : null);
  const click = (i: number) => { setOwn(i); if (TRAPS[i]) setFound((f) => (f.includes(i) ? f : [...f, i])); };
  return (
    <Frame slideId="traps" eyebrow="三处毛病，你来抓" title="点你怀疑的那一行" compact>
      <div className="rq-grid">
        <div className="rq-trap">
          {TRAP_CODE.map((line, i) => (
            <button key={i} type="button" data-a={import.meta.env.DEV ? (TRAPS[i] ? "1" : "0") : undefined} className={`${shown.has(i) ? "hit" : ""} ${now === i && !TRAPS[i] ? "miss" : ""}`} onClick={() => click(i)}><i>{i + 1}</i><code>{line}</code></button>
          ))}
        </div>
        <Stage tone={now !== null && TRAPS[now] ? "bad" : "warn"}>
          <div key={String(now)} className="pop-in">
            <b>{now !== null && TRAPS[now] ? TRAPS[now].title : `找到 ${shown.size} / 3`}</b>
            <p>{now === null ? "三处，都是今天讲过的" : TRAPS[now] ? TRAPS[now].text : "这一行没问题，再找找"}</p>
            {shown.size === 3 && <p>三处都找到了</p>}
          </div>
        </Stage>
      </div>
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["三必填", "按类型", "带历史"]} links={[
    { name: "Using the Messages API", from: "Claude 官方文档", note: "看多轮对话那一节，10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/working-with-messages" },
    { name: "Your first API call", from: "Claude Academy", note: "5 分钟", url: "https://academy.claude.com/courses/claude-platform-101/your-first-api-call" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <EnvelopeSlide key="envelope" />, <BonesSlide key="bones" />, <SystemSlide key="system" />, <MaxTokensSlide key="maxtokens" />,
  <BlocksSlide key="blocks" />, <ReadAllSlide key="readall" />, <HistorySlide key="history" />, <GrowsSlide key="grows" />, <KeepSlide key="keep" />,
  <CheckSlide key="check" />, <DemoSlide key="demo" />, <GoneSlide key="gone" />, <ExamSlide key="exam" />, <OptionsSlide key="options" />,
  practice, <TrapsSlide key="traps" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
