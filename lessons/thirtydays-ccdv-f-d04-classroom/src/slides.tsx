import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverSlab, Range, Sorter, Spots, Steps } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 4 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["end_turn", "tool_use", "max_tokens", "stop_sequence", "pause_turn", "refusal"].map((text) => ({ text, code: true }))}><CoverSlab tone="mint" big={<>HTTP<br />200</>} stamp="可它只说了一半" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">它为什么<br />停下来？</h1>
        <p className="lead cover-in">拿到响应，<br />先看这一个字段</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一段<b>按停法分流的方案</b></p>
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
  const { isOpen, toggle } = useOpened("envelopes");
  return (
    <Frame slideId="envelopes" eyebrow="拆开看看" title="三个信封，都盖着 200" tone="night" compact>
      <div className="envs">
        {ENVELOPES.map((e, i) => {
          const open = isOpen(e.id, i === 0 ? 1 : 1);
          return (
            <button key={e.id} type="button" className={`env ${open ? "open" : ""}`} aria-expanded={open} onClick={() => toggle(e.id)}>
              <span className="env-stamp">200</span>
              {open ? <span className={`env-letter g-${e.tone} pop-in`}><b>{e.word}</b><span>{e.say}</span><code>{e.reason}</code></span> : <i>点开</i>}
            </button>
          );
        })}
      </div>
      <p className="foot-line">状态码只说：<span className="marker dark">请求成功了</span></p>
    </Frame>
  );
}

const JSON_TEXT = "{\n  \"contract\": \"C-208\",\n  \"term\": \"12 个月\",\n  \"renewal\": \"到期前 30 天通知\",\n  \"risk\": [\"自动续约\"]\n}";
const FULL = 90;

function CutSlide() {
  const step = useStep("cut");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const limit = mine ?? (isClassroom ? (step >= 2 ? 120 : step >= 1 ? 40 : 120) : 60);
  const done = limit >= FULL;
  const text = done ? JSON_TEXT : JSON_TEXT.slice(0, Math.round((limit / FULL) * JSON_TEXT.length));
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
      <div className="cut-range"><b>max_tokens {limit}</b><Range label="max_tokens" min={10} max={150} step={5} value={limit} onChange={setMine} /></div>
    </Frame>
  );
}

function SixSlide() {
  return (
    <Frame slideId="six" eyebrow="分一分" title="停在这里，接下来怎么办？" compact>
      <Sorter slideId="six" at={4}
        bins={[{ id: "take", name: "收下", note: "交给用户" }, { id: "back", name: "带回去", note: "接着请求" }, { id: "cut", name: "没写完", note: "别当完整" }, { id: "no", name: "没答应", note: "别原样重发" }]}
        items={[
          { text: "end_turn：它自己说完了", bin: "take", why: "正常结束" },
          { text: "tool_use：它要调你的工具", bin: "back", why: "执行工具，结果带回去" },
          { text: "max_tokens：写到你设的上限", bin: "cut", why: "给够空间，或者让它写短点" },
          { text: "stop_sequence：碰到你设的停止词", bin: "take", why: "这是你设计好的，按用途处理" },
          { text: "pause_turn：服务端工具跑到了轮数上限", bin: "back", why: "原样带回去，它接着做" },
          { text: "model_context_window_exceeded：窗口写满了", bin: "cut", why: "官方说法：当作被截断" },
          { text: "refusal：它拒绝了这个请求", bin: "no", why: "说明、转人工，或换备用模型" }
        ]} done="七种停法，四条路" />
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="你来排查" compact>
      <ExamQuestion practiceId="json-end"
        en={"A contract-summary service asks for JSON. Each day a few dozen replies fail to parse with \"unexpected end of JSON input.\" Every status is 200. What do you check first?"}
        zh="合同摘要服务要求输出 JSON。每天有几十条解析失败，报错“JSON 意外结束”，状态码全是 200。你先查什么？"
        options={[
          { en: "Whether the JSON parser library is out of date.", zh: "JSON 解析库是不是太旧了。", outcome: "wrong:parser" },
          { en: "Whether an automatic retry makes the error go away.", zh: "自动重试能不能让报错消失。", outcome: "wrong:retry" },
          { en: "The stop_reason of the failed replies.", zh: "失败那几条的 stop_reason。", outcome: "correct" },
          { en: "Whether a different model writes better JSON.", zh: "换个模型，JSON 会不会写得更好。", outcome: "wrong:model" }
        ]} />
    </Frame>
  );
}

function DemoSlide() {
  return (
    <Frame slideId="demo" eyebrow="老师写一段" title="十几行，把路都铺好" tone="night" compact>
      <CodeLens slideId="demo" lines={[
        { t: "match response.stop_reason:", k: 0 },
        { t: "  case \"end_turn\" | \"stop_sequence\":", k: 1 }, { t: "    show(text)", k: 1 },
        { t: "  case \"tool_use\":", k: 2 }, { t: "    run_every_tool(); ask_again()", k: 2 },
        { t: "  case \"pause_turn\":", k: 3 }, { t: "    send_back_as_is()", k: 3 },
        { t: "  case \"max_tokens\":", k: 3 }, { t: "    log(); mark_incomplete()", k: 3 },
        { t: "  case \"refusal\":", k: 3 }, { t: "    explain_or_hand_over()", k: 3 },
        { t: "  case other:", k: 4 }, { t: "    log(other); alert()", k: 4 }
      ]} notes={[
        { title: "先问它为什么停", text: "状态码 200 之后，第一件事就是这一行。" },
        { title: "收下", text: "说完了，或者碰到你设的停止词。" },
        { title: "每一块都执行", text: "可能有好几块 tool_use。每块一个结果，id 对上。" },
        { title: "三种要小心的", text: "暂停：原样带回。没写完：标成不完整。没答应：说明或转人工。" },
        { title: "别省这一行", text: "没见过的值，记日志、报警，不要当成功。" }
      ]} />
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="truncate-once" title="你的停法处理方案" file="CCDV-F Day 4 · 停法处理方案"
    teacher={["200", "max_tokens", "记日志，标成不完整，再决定加长还是缩短", "两个都执行，交两个结果", "漏了 pause_turn 和 refusal，没有兜底"]}
    foot="把漏掉的几种补进代码"
    steps={[
      { kind: "pick", label: "状态码", ask: "max_tokens 设成 50，问一个长问题。状态码会是？", outcome: "wrong:status", hint: "请求本身成功了吗？", options: [{ text: "400", ok: false }, { text: "200", ok: true }, { text: "500", ok: false }] },
      { kind: "pick", label: "停止原因", ask: "那 stop_reason 呢？", outcome: "wrong:reason", hint: "50 个 token 不够它写完", options: [{ text: "end_turn", ok: false }, { text: "pause_turn", ok: false }, { text: "max_tokens", ok: true }] },
      { kind: "pick", label: "没写完怎么办", ask: "拿到这半截话，你的代码该做什么？", outcome: "wrong:cut", hint: "没写完，就要当没写完", options: [{ text: "直接显示给用户", ok: false }, { text: "原样再发一次", ok: false }, { text: "标成不完整，再决定加长还是缩短", ok: true }] },
      { kind: "pick", label: "两个工具", ask: "一次来了两块 tool_use，怎么处理？", outcome: "wrong:tools", hint: "每一块都要有结果", options: [{ text: "两个都执行，交两个结果", ok: true }, { text: "先跑第一个，另一个下次再说", ok: false }] },
      { kind: "write", label: "我漏掉的", ask: "翻翻你的代码，现在漏了哪几种？", like: "比如：漏了 pause_turn 和 refusal，没有兜底", hint: "写出具体的停法名字" }
    ]} />
);

const pitfalls = (
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="很多人卡在这里" title="点出坏掉的那一行" tone="night" compact>
    <Spots slideId="pitfalls" cases={[
      { name: "只看 200", lines: ["res = send(request)", "if res.status == 200:", "    show(res.text)", "    mark_done()"], bad: 1, hit: "没写完、没答应，也都是 200。要看 stop_reason", misses: { 0: "请求发得没问题，看它怎么判断结果", 2: "显示本身没错，错在凭什么显示", 3: "它只是跟着上面的判断走" } },
      { name: "什么都重试", lines: ["if reason == \"max_tokens\":", "    ask_for_shorter()", "if reason == \"refusal\":", "    retry(times=5)"], bad: 3, hit: "原样重试五次，是五次一样的拒绝", misses: { 0: "这个判断没错", 1: "让它写短一点，是对的", 2: "认出来了很好，问题在认出来之后" } },
      { name: "只跑一个", lines: ["calls = tool_use_blocks(res)", "result = run(calls[0])", "messages.append(result)", "send(messages)"], bad: 1, hit: "只跑了第一个。每一块 tool_use 都要有结果", misses: { 0: "找出所有调用，这步是对的", 2: "交结果没错，可是交少了", 3: "再请求一次也没错" } }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["200", "四条路", "先看它"]} links={[
    { name: "Stop reasons and fallback", from: "Claude 官方文档", note: "看每个值怎么处理，10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons" },
    { name: "Stop reasons versus errors", from: "同一页的另一节", note: "5 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons#stop-reasons-versus-errors" }
  ]} />
);

export const slides = [<WelcomeSlide key="welcome" />, <EnvelopesSlide key="envelopes" />, <CutSlide key="cut" />, <SixSlide key="six" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice, pitfalls, wrap];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
