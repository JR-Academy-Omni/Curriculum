import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverStack, Sorter, Stage, Steps, Switch, Verdicts } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 3 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["text", "image", "document", "tool_use", "tool_result", "thinking"].map((text) => ({ text, code: true }))}><CoverStack items={["system", "tools", "messages", "max_tokens"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一次请求<br />拆开看看</h1>
        <p className="lead cover-in">后面很多诊断题，<br />都会绕回到这张图上</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一份<b>标注过的请求</b></p>
      </div>
    </Frame>
  );
}

function BonesSlide() {
  return (
    <Frame slideId="bones" eyebrow="先动手" title="这句话，放进哪一格？" compact>
      <Sorter slideId="bones" at={3}
        bins={[{ id: "system", name: "system", note: "你定的规矩" }, { id: "messages", name: "messages", note: "你来我往" }, { id: "tools", name: "tools", note: "能用的工具" }, { id: "max", name: "max_tokens", note: "最多写多长" }]}
        items={[
          { text: "你是订单客服，只回答和订单有关的问题", bin: "system", why: "整段对话都算数的规矩" },
          { text: "我订单号是 A1024", bin: "messages", why: "用户说的话，放对话里" },
          { text: "lookup_order：按订单号查订单状态", bin: "tools", why: "工具有名字、描述和输入 schema" },
          { text: "这次最多写 1024 个 token", bin: "max", why: "只管这一次输出的长度" },
          { text: "客户上传的合同，第 3 条写着……", bin: "messages", why: "外面来的文字是资料，别拼进 system" }
        ]} done="规矩放 system，资料放 messages" />
    </Frame>
  );
}

function BlocksSlide() {
  const step = useStep("blocks");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const all = mine ?? (isClassroom && step < 1);
  return (
    <Frame slideId="blocks" eyebrow="content" title="它一条消息里，说了两件事" tone="night" compact>
      <div className="split">
        <div className="col center">
          <div className="block-pair">
            <div className="block g-sky"><i>content[0] · text</i><b>我帮你查一下</b></div>
            <div className={`block g-sunshine ${all ? "" : "unread"}`}><i>content[1] · tool_use</i><b>lookup_order</b><span>order_id：A1024</span></div>
          </div>
          <Switch on={all} onChange={setMine}>{all ? "每一块都读" : "只读第一块"}</Switch>
        </div>
        <Stage tone={all ? "good" : "bad"}>
          <div className="col pop-in" key={String(all)}>
            <p>用户看到</p>
            <b>{all ? "已发货，预计周四送达" : "我帮你查一下"}</b>
            <p>{all ? "工具执行了，结果带回来了" : "然后就没有然后了，工具没人执行"}</p>
          </div>
        </Stage>
      </div>
    </Frame>
  );
}

const TALK = [{ who: "user", text: "我订单号是 A1024" }, { who: "assistant", text: "好的，记下了" }, { who: "user", text: "那它什么时候到？" }];

function HistorySlide() {
  const step = useStep("history");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (isClassroom && step >= 3 ? [true, true, true] : [false, false, true]);
  const flip = (i: number) => setOwn(on.map((v, k) => (k === i ? !v : v)));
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
        { t: "  user       \"我订单号是 A1024\"" },
        { t: "  assistant  text \"我帮你查一下\"", k: 3 }, { t: "             tool_use  id: toolu_01", k: 3 },
        { t: "  user       tool_result", k: 4 }, { t: "             tool_use_id: toolu_01", k: 4 }, { t: "             \"已发货，预计周四\"", k: 4 }
      ]} notes={[
        { title: "用哪个模型，写多长", text: "model 写具体的模型 ID。max_tokens 只管这一次输出。" },
        { title: "你定的规矩", text: "system 是你写的，每一轮都一样。" },
        { title: "它能用的工具", text: "名字、描述、输入 schema。order_id 必填。" },
        { title: "两块，都原样留着", text: "一句文字，一块 tool_use。tool_use 带着自己的 id。" },
        { title: "结果放在 user 里", text: "tool_use_id 对上刚才那个 id，它才知道这是谁的结果。" }
      ]} />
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

const wrap = (
  <WrapSlide key="wrap" big={["四样", "每一块", "带历史"]} links={[
    { name: "Using the Messages API", from: "Claude 官方文档", note: "看多轮对话那一节，10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/working-with-messages" },
    { name: "Your first API call", from: "Claude Academy", note: "5 分钟", url: "https://academy.claude.com/courses/claude-platform-101/your-first-api-call" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <BonesSlide key="bones" />, <BlocksSlide key="blocks" />, <HistorySlide key="history" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="同事常这么说" title="行，还是不行？" tone="night" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "服务端会记住会话", ok: false, why: "历史是你带的，每次都带全" },
      { say: "取 content 第一块就够了", ok: false, why: "工具调用常常跟在文字后面" },
      { say: "客户文档拼进 system，更听话", ok: false, why: "等于让写文档的人给它下命令" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
