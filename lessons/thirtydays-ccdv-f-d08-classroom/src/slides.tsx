import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverSlab, Runner, Say, Sorter, Spots, Stage, Steps, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 8 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["必须", "每次", "绝不", "没有例外"].map((text) => ({ text }))}><CoverSlab big={<>每一笔<br />都查了？</>} stamp="IMPORTANT!!!" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">审计问：<br />怎么保证</h1>
        <p className="lead cover-in">hook，<br />和看 trace</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一道<b>付款前的检查</b></p>
      </div>
    </Frame>
  );
}

/* 一百个格子：prompt 那边每次漏的位置不一样，hook 那边一个不漏 */
const LEAKS = [[], [37], [12, 78], [55], [4, 63, 91], [29, 86]];
const WHY_AT = [{ hook: false, runs: 0 }, { hook: false, runs: 1 }, { hook: false, runs: 2 }, { hook: false, runs: 2 }, { hook: true, runs: 1 }, { hook: true, runs: 1 }, { hook: true, runs: 1 }];

function WhySlide() {
  const step = useStep("why");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ hook: boolean; runs: number } | null>(null);
  const taught = isClassroom && Number.isFinite(step) ? WHY_AT[Math.min(step, WHY_AT.length - 1)] : { hook: false, runs: 0 };
  const { hook, runs } = own ?? taught;
  const leaks = hook || !runs ? [] : LEAKS[((runs - 1) % (LEAKS.length - 1)) + 1];
  return (
    <Frame slideId="why" eyebrow="规则：付款之前，必须先查名单" title="跑一百笔，会漏吗？" tone="night" compact>
      <div className="split wide-r">
        <div className="col center">
          <Tabs names={["写在 prompt 里", "放进 hook"]} now={hook ? 1 : 0} pick={(i) => setOwn({ hook: i === 1, runs: 0 })} />
          <div className="row"><button type="button" className="big-btn run-btn" onClick={() => setOwn({ hook, runs: runs + 1 })}>{runs ? "再跑一百笔" : "跑一百笔"}</button></div>
          <Say>{!runs ? "一个格子，就是一笔理赔" : hook ? "一笔都没漏" : `漏了 ${leaks.length} 笔，没查名单就付了`}</Say>
        </div>
        <div className={`dots ${runs ? "ran" : ""}`} key={`${hook}-${runs}`} aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={leaks.includes(i) ? "leak" : ""} style={{ animationDelay: `${(i % 10) * 28 + Math.floor(i / 10) * 28}ms` }} />)}</div>
      </div>
      <p className={`foot-line ${show(step, 5)}`}>“大多数时候”和<span className="marker dark">“每一次”</span>，中间差一个 hook</p>
    </Frame>
  );
}

const hookwhat = (
  <Frame key="hookwhat" slideId="hookwhat" eyebrow="程序自动叫起你的代码" title="一个 hook，五步" tone="night" compact>
    <Runner slideId="hookwhat" nodes={["事件", "登记表", "matcher", "你的函数", "决定"]} follow={[[0, 0], [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3]]} tracks={[
      { name: "付款工具", frames: [
        { on: 0, say: "模型要调付款工具，工具还没执行", log: "tool_use: pay_claim {amount: 180000}" },
        { on: 1, say: "程序翻登记表：这个事件有人登记了", log: "hooks[PreToolUse] → 1 个" },
        { on: 2, say: "matcher 拿工具名去对，对上了", log: "matcher: pay_claim ✓", tone: "good" },
        { on: 3, say: "你的函数被叫起来，查名单", log: "guard(inp) → 没有查过的记录", tone: "warn" },
        { on: 4, say: "返回 deny，付款没有执行", log: "permissionDecision: deny", tone: "good" }
      ] },
      { name: "查进度", frames: [
        { on: 0, say: "模型要调的是另一个工具", log: "tool_use: get_status {claim: C-2041}" },
        { on: 1, say: "事件照样发生，程序翻登记表", log: "hooks[PreToolUse] → 1 个" },
        { on: 2, say: "matcher 对不上，hook 跳过", log: "matcher: get_status ✗", tone: "warn" },
        { on: 4, say: "没有 hook 要跑，工具照常执行", log: "get_status → ok", tone: "good" }
      ] }
    ]} />
  </Frame>
);

/* 时间线：一次运行里，七个事件按先后触发 */
const EVENTS = [
  { name: "UserPromptSubmit", when: "用户提交问题之后，模型读到之前", use: "检查能不能问，悄悄补一段背景" },
  { name: "PreToolUse", when: "参数已经生成，工具还没跑", use: "拦下，或者改参数" },
  { name: "PostToolUse", when: "工具成功跑完，结果还没交给模型", use: "记日志，跑格式化，补一句提示" },
  { name: "PostToolUseFailure", when: "工具开始执行之后出了错", use: "记失败，报警，告诉模型怎么办" },
  { name: "SubagentStop", when: "子 agent 干完活", use: "记下它的运行记录" },
  { name: "PreCompact", when: "对话长到要压缩之前", use: "把完整记录存档" },
  { name: "Stop", when: "agent 答完，要停下来的时候", use: "存状态，或者拦住：测试没过，接着做" }
];
const EVENT_AT = [0, 0, 1, 2, 3, 4, 5, 6, 6];

function EventsSlide() {
  const step = useStep("events");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? EVENT_AT[Math.min(step, EVENT_AT.length - 1)] : 0);
  return (
    <Frame slideId="events" eyebrow="一次运行，按时间顺序" title="七个要认得的事件" compact>
      <div className="tryfix">
        <div className="tryfix-list">{EVENTS.map((e, i) => <button key={e.name} type="button" className={`patch ${now === i ? (i === 1 ? "root" : "now") : ""}`} aria-pressed={now === i} onClick={() => setOwn(i)}>{i + 1} · {e.name}</button>)}</div>
        <Stage tone={now === 1 ? "good" : "warn"} className="tryfix-stage"><div key={now} className="pop-in"><b>{EVENTS[now].when}</b><p>{EVENTS[now].use}</p></div></Stage>
      </div>
    </Frame>
  );
}

const GUARD_LINES: CodeLine[] = [
  { t: "async def guard(inp, tool_use_id, ctx):", k: 0 },
  { t: "    args = inp[\"tool_input\"]", k: 1 },
  { t: "    done = args[\"claim_id\"] in CHECKED", k: 2 },
  { t: "    if args[\"amount\"] <= LIMIT or done:", k: 3 },
  { t: "        return {}", k: 3 },
  { t: "    return {\"hookSpecificOutput\": {", k: 4 },
  { t: "        \"hookEventName\": \"PreToolUse\",", k: 4 },
  { t: "        \"permissionDecision\": \"deny\",", k: 4 },
  { t: "        \"permissionDecisionReason\":", k: 4 },
  { t: "            \"Run the fraud check first\"}}", k: 4 },
  { t: "" },
  { t: "options = ClaudeAgentOptions(hooks={", k: 5 },
  { t: "    \"PreToolUse\": [HookMatcher(", k: 5 },
  { t: "        matcher=\"pay_claim\",", k: 6 },
  { t: "        hooks=[guard])]})", k: 5 }
];
const code = (
  <Frame key="code" slideId="code" eyebrow="PreToolUse：付款之前" title="拦下付款的 hook" tone="night" compact>
    <CodeLens slideId="code" file="guard_payout.py" lines={GUARD_LINES} notes={[
      { title: "三个参数", text: "事件内容，调用编号，还有一个预留的 context。" },
      { title: "取出工具输入", text: "tool_input 里，有这次的金额和理赔号。" },
      { title: "对账", text: "CHECKED 是你自己记的账，查过名单就放进去。" },
      { title: "没意见，返回 {}", text: "小额，或者已经查过：不表态，权限照常走。" },
      { title: "没查过，就 deny", text: "事件名，决定，理由。理由是写给模型看的。" },
      { title: "登记 hook", text: "hooks 是字典：键是事件名，值是一组 HookMatcher。" },
      { title: "matcher 写工具名", text: "只有 pay_claim 会触发。MCP 工具带 mcp__ 前缀。" }
    ]} />
  </Frame>
);

/* 三个 hook 同时给意见：deny 压过 defer，defer 压过 ask，ask 压过 allow */
const VOTERS = ["欺诈名单检查", "金额上限检查", "审计日志"];
const CHOICES = ["放行 allow", "请人确认 ask", "先挂起 defer", "拦下 deny"];
const OUTCOME = ["付款照常执行", "先问一位审批人", "这次调用先挂起，以后再续", "付款不会执行"];
const TAB_AT = [0, 0, 0, 1, 1, 2, 2];
const VOTE_AT = [[0, 0, 0], [0, 0, 0], [3, 1, 0], [3, 1, 0], [3, 1, 0], [3, 1, 0], [3, 1, 0]];

function DecisionSlide() {
  const step = useStep("decision");
  const { isClassroom } = useLesson();
  const [ownTab, setOwnTab] = useState<number | null>(null);
  const [ownVotes, setOwnVotes] = useState<number[] | null>(null);
  useEffect(() => setOwnTab(null), [step]);
  const taught = isClassroom && Number.isFinite(step);
  const at = Math.min(Number.isFinite(step) ? step : 0, TAB_AT.length - 1);
  const tab = ownTab ?? (taught ? TAB_AT[at] : 0);
  const votes = ownVotes ?? (taught ? VOTE_AT[at] : [0, 0, 0]);
  const win = Math.max(...votes);
  return (
    <Frame slideId="decision" eyebrow="hook 返回什么，程序就怎么办" title="几种决定，谁说了算" compact>
      <Tabs names={["三个 hook 投票", "改参数", "调用之后"]} now={tab} pick={setOwnTab} />
      {tab === 0 && (
        <div className="vt">
          <div className="vt-rows">{VOTERS.map((name, i) => (
            <button key={name} type="button" className="vt-row" onClick={() => setOwnVotes(votes.map((v, j) => (j === i ? (v + 1) % 4 : v)))}><b>{name}</b><i className={`vt-chip c${votes[i]}`}>{CHOICES[votes[i]]}</i></button>
          ))}</div>
          <Stage tone={win === 3 ? "bad" : win === 0 ? "good" : "warn"} className="vt-out"><div key={win} className="pop-in"><b>{OUTCOME[win]}</b><p>{win === 0 ? "三个都放行，才放行" : "deny > defer > ask > allow，最严的那个说了算"}</p></div></Stage>
        </div>
      )}
      {tab === 1 && (
        <Stage tone="good" className="vt-wide"><div className="pop-in"><b>updatedInput：整个换掉</b>
          <code>模型给的：{"{"}"claim_id": "", "amount": 180000{"}"}</code>
          <code>你改成：{"{"}"claim_id": "C-2041", "amount": 180000{"}"}</code>
          <p>没改的字段也要原样带上</p></div></Stage>
      )}
      {tab === 2 && (
        <Stage tone="warn" className="vt-wide"><div className="pop-in"><b>PostToolUse：已经晚了</b>
          <p>钱已经付出去，它撤不回来</p>
          <p>能做的：记一笔账，在结果后面补一句提示</p>
          <p>必须在动作之前拦住，就要用 PreToolUse</p></div></Stage>
      )}
    </Frame>
  );
}

const holes = (
  <Frame key="holes" slideId="holes" eyebrow="守门的人，也有看不到的角落" title="hook 的三个洞" tone="night" compact>
    <Runner slideId="holes" nodes={["模型", "matcher", "hook", "工具"]} follow={[[0, 0], [0, 2], [1, 3], [2, 1], [2, 2], [3, 2], [3, 2]]} tracks={[
      { name: "付款有两个工具", frames: [
        { on: 0, say: "pay_claim 被拦以后，模型换了条路", log: "tool_use: wire_payout {amount: 180000}" },
        { on: 1, say: "matcher 只写了 pay_claim，对不上", log: "matcher: pay_claim ✗", tone: "warn" },
        { on: 3, say: "hook 没被叫起来，转账直接执行", log: "wire_payout → done", tone: "bad" },
        { on: 3, say: "修法：写成 pay_claim|wire_payout，或者不写 matcher", log: "matcher: pay_claim|wire_payout ✓", tone: "good" }
      ] },
      { name: "只盖了 Write", frames: [
        { on: 1, say: "想保护 .env，matcher 写成 Write|Edit", log: "matcher: Write|Edit" },
        { on: 0, say: "模型改用 Bash，写同一个文件", log: "Bash: echo KEY=1 > .env" },
        { on: 1, say: "matcher 只认工具名，Bash 对不上", log: "matcher: Bash ✗", tone: "warn" },
        { on: 3, say: "文件写成了，hook 一次都没跑", log: ".env written", tone: "bad" }
      ] },
      { name: "hook 自己出错", frames: [
        { on: 2, say: "查名单的接口超时，函数抛了异常", log: "TimeoutError in guard()", tone: "warn" },
        { on: 3, say: "默认：动作照常进行，只多一条警告", log: "hook_callback_failed → 工具照跑", tone: "bad" },
        { on: 2, say: "设 onFailure 为 block：这次动作被挡下", log: "failed; blocking because onFailure is \"block\"", tone: "good" }
      ] },
      { name: "异步 hook", frames: [
        { on: 2, say: "hook 返回 async 为 true：别等我", log: "{\"async\": True}", tone: "warn" },
        { on: 3, say: "程序不等了，工具直接执行", log: "pay_claim → done", tone: "bad" },
        { on: 3, say: "名单查完才发现不对，钱已经付了", log: "fraud list: hit", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

const where = (
  <Frame key="where" slideId="where" eyebrow="听题干里的词" title="这条要求，放哪儿？" compact>
    <Sorter slideId="where" at={5} bins={[{ id: "p", name: "Prompt", note: "偏好" }, { id: "pre", name: "调用前 hook", note: "先查再做" }, { id: "post", name: "调用后 hook", note: "做完就办" }, { id: "deny", name: "权限规则 + hook", note: "永远不许" }]} items={[
      { text: "回复客户，口气轻松一点", bin: "p", why: "口气是偏好，偶尔偏一点没关系" },
      { text: "付款之前，必须查过欺诈名单", bin: "pre", why: "“之前必须”，没查过就拦下" },
      { text: "每次付款之后，都写一条审计记录", bin: "post", why: "“每次之后”，做完马上接着办" },
      { text: "删库的命令，谁让跑都不行", bin: "deny", why: "没有商量，直接不许" },
      { text: "摘要尽量控制在三句以内", bin: "p", why: "“尽量”，就是偏好" },
      { text: "每次调用工具，都留一条日志", bin: "post", why: "做完都要记一笔" }
    ]} done="听到“必须、每次、绝不”，就放进代码" />
  </Frame>
);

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

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="自己写的循环，加一道检查" title="明天要不要带伞？" tone="night" compact>
    <Runner slideId="demo" nodes={["用户", "模型", "before_tool", "查天气"]} follow={[[0, 0], [0, 1], [0, 2], [0, 4], [1, 2], [0, 2], [0, 2]]} tracks={[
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

/* trace 门诊：每张图是一段 trace，宽度是占用，颜色是类型 */
type Bar = { t: string; w: number; c: string };
const TRACES: { name: string; rows: Bar[][]; miss: number; why: string; mix: string }[] = [
  { name: "停不下来", rows: [[{ t: "查天气", w: 22, c: "sky" }, { t: "查天气", w: 22, c: "sky" }, { t: "查天气", w: 22, c: "sky" }, { t: "查天气", w: 22, c: "sky" }], [{ t: "第 31 轮", w: 30, c: "coral" }, { t: "第 32 轮", w: 30, c: "coral" }, { t: "还在跑", w: 30, c: "coral" }]], miss: 0, why: "按 stop_reason 判断，再加最大轮数和花费上限", mix: "和“停得太早”相反：一个停不下来，一个不该停却停了" },
  { name: "走早了", rows: [[{ t: "文字：我帮你查一下", w: 48, c: "mint" }, { t: "工具调用：查订单", w: 44, c: "sunshine" }], [{ t: "循环结束，工具没跑", w: 94, c: "coral" }]], miss: 1, why: "别只看第一块，看 stop_reason 是不是 tool_use", mix: "和“停不下来”方向相反，别把两个刹车混了" },
  { name: "塞满了", rows: [[{ t: "要求", w: 9, c: "mint" }, { t: "报告原文", w: 84, c: "coral" }], [{ t: "报告原文", w: 60, c: "coral" }, { t: "又一份原文", w: 34, c: "coral" }]], miss: 2, why: "大段原文交给 subagent 去读，只带回摘要", mix: "和“聊长了忘”都变慢变糊，看塞进来的是工具原文，还是聊天" },
  { name: "隔天又问", rows: [[{ t: "周一：你在哪个时区？", w: 56, c: "sky" }, { t: "布里斯班", w: 36, c: "mint" }], [{ t: "周二：你在哪个时区？", w: 56, c: "coral" }]], miss: 3, why: "写到外面存好，下次开始时读回来", mix: "和“聊长了忘”都叫忘，看是隔了一天，还是同一次对话" },
  { name: "聊长了忘", rows: [[{ t: "第 1 轮：叫我陈老师", w: 50, c: "mint" }, { t: "…二十多轮…", w: 42, c: "sky" }], [{ t: "第 30 轮：“好的，小陈”", w: 60, c: "coral" }]], miss: 4, why: "压缩历史，清掉旧的工具结果，关键要求放稳", mix: "同一次对话里忘，用不着存到外面" }
];
const MISSING = ["终止控制", "终止判断", "subagent 隔离", "跨会话记忆", "上下文管理"];

function CaseSlide({ id, idx, from, eyebrow, title }: { id: string; idx: number; from: number; eyebrow: string; title: string }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [solved, setSolved] = useState(false);
  const [bad, setBad] = useState<number | null>(null);
  const t = TRACES[idx];
  const done = solved || (isClassroom && Number.isFinite(step) && step >= from);
  return (
    <Frame slideId={id} eyebrow={eyebrow} title={title} tone="night" compact>
      <div className="trace">{t.rows.map((row, r) => <div key={r}>{row.map((b, i) => <i key={i} className={`g-${b.c}`} style={{ width: `${b.w}%` }}>{b.t}</i>)}</div>)}</div>
      <div className="cures" data-practice={`case-${id}`}>{MISSING.map((m, i) => <button key={m} type="button" {...(import.meta.env.DEV ? { "data-a": i === t.miss ? "1" : "0" } : {})} disabled={done && i !== t.miss}
        className={done && i === t.miss ? "hit" : bad === i ? "missed" : ""} onClick={() => { if (i === t.miss) { setBad(null); setSolved(true); } else setBad(i); }}>{m}</button>)}</div>
      <Say>{done ? t.why : bad !== null ? "不是这个。看看问题出在什么时候、什么位置" : "它缺哪一样？"}</Say>
      {done && <p className="mixed">{t.mix}</p>}
    </Frame>
  );
}

const forget = (
  <Frame key="forget" slideId="forget" eyebrow="都叫忘，药不一样" title="话还在窗口里吗？" tone="night" compact>
    <Runner slideId="forget" nodes={["说过的话", "聊下去", "新会话", "开口"]} follow={[[0, 0], [0, 2], [1, 2], [1, 2], [1, 2]]} tracks={[
      { name: "同一次对话里忘", frames: [
        { on: 0, say: "第一轮：说好以后叫他陈老师", log: "user: 以后叫我陈老师" },
        { on: 1, say: "中间三十轮，窗口越塞越满", log: "…旧的工具结果，来回的客套话…", tone: "warn" },
        { on: 3, say: "话还在窗口里，只是被淹没了", log: "assistant: 好的，小陈", tone: "bad" }
      ] },
      { name: "隔天忘", frames: [
        { on: 0, say: "周一：客户说了在布里斯班", log: "user: 我在布里斯班" },
        { on: 2, say: "周二：新开一个会话，窗口是空的", log: "messages: []", tone: "warn" },
        { on: 3, say: "话根本不在窗口里，只好再问", log: "assistant: 你在哪个时区？", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

/* 考试材料：一段 trace，先找线索 */
const EX_LINES = [
  { sid: "s-17 · turn 2", code: "user: Please stop offering me discounts.", tag: "一句要求", at: 1 },
  { sid: "s-17 · turns 3–30", code: "get_invoice × 14 (long results)", tag: "塞满了", at: 3 },
  { sid: "s-17 · turn 31", code: "agent: \"Would 20% off help?\"", tag: "又提折扣", at: 1 }
];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [tagOwn, setTagOwn] = useState<boolean | null>(null);
  useEffect(() => setTagOwn(null), [step]);
  const taught = isClassroom && Number.isFinite(step);
  const tags = tagOwn ?? (taught && step >= 4);
  return (
    <Frame slideId="exam" eyebrow="退订客服的一段 trace" title="话是在哪里丢的？" compact>
      <div className="ex-trace">{EX_LINES.map((l) => {
        const hot = !taught || step >= l.at;
        return <div key={l.sid} className={hot ? "hot" : ""}><span className={`sid ${!taught || step >= 2 ? "on" : ""}`}>{l.sid}</span><code>{l.code}</code><span className="tg">{tags ? l.tag : ""}</span></div>;
      })}</div>
      <p className="ex-ask">Which change most effectively prevents this from happening again?</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setTagOwn(!tags)}>{tags ? "收起标注" : "标出三处"}</button><Say>{tags ? "同一次对话，话被淹没了" : "先找线索，再选"}</Say></div>
    </Frame>
  );
}

/* 同一份材料，四个英文选项，逐个点开看原因 */
const EX_OPTS = [
  { t: "Add a maximum number of turns to the loop", ok: false, why: "轮数管的是什么时候停，这个 agent 并没有停不下来。" },
  { t: "Save the preference and load it at the start of the next session", ok: false, why: "这是跨会话记忆的药，可忘事发生在同一次对话里。" },
  { t: "Keep the request in a stable place and clear old invoice results", ok: true, why: "对。管的是窗口里留什么：账单腾走，要求不再被埋。" },
  { t: "Check the stop reason instead of the first block", ok: false, why: "这是修终止判断的，这里 agent 一直在正常说话。" }
];
const EX_TAUGHT = [0, 1, 3, 2, 2];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? EX_TAUGHT[Math.min(step, EX_TAUGHT.length - 1)] : -1);
  return (
    <Frame slideId="options" eyebrow="同一份 trace，四个选项" title="一个个点开看" compact>
      <p className="ex-ask">Which change most effectively prevents this from happening again?</p>
      <div className="ex-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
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

const traps = (
  <Frame key="traps" slideId="traps" eyebrow="三段把关代码" title="哪一行是坏的？" compact>
    <Spots slideId="traps" cases={[
      { name: "SDK 的 hook", lines: ["async def guard(inp, tool_use_id, ctx):", "    args = inp[\"tool_input\"]", "    if args[\"claim_id\"] not in CHECKED:", "        raise PermissionError(\"not checked\")", "    return {}"], bad: 3, hit: "抛异常不等于拦下：回调出错默认放行，付款照样发生。要返回 deny", misses: { 0: "函数头没问题", 1: "只是取出输入，往下看", 2: "这里只是判断，问题在判断之后", 4: "走到这里，说明已经查过了" } },
      { name: "自己写的循环", lines: ["return {\"type\": \"tool_result\",", "        \"tool_use_id\": call.id,", "        \"content\": \"Fraud check missing\",", "        \"is_error\": False}"], bad: 3, hit: "没标成错误，模型会把这句话当成付款的正常结果", misses: { 1: "编号对得上，没问题", 2: "话写清楚了，没问题" } },
      { name: "缺参数时", lines: ["args = call.input", "if not args.get(\"claim_id\"):", "    args[\"claim_id\"] = last_claim_id", "result = pay_claim(args)"], bad: 2, hit: "偷偷用上一笔的号顶上，钱会付给另一个人。该拦就拦，别替它猜", misses: { 0: "只是取出来，没问题", 1: "判断没问题，看看缺了之后怎么处理", 3: "这行照着做而已，看看参数从哪来" } }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["管必须", "盖全它", "先认病"]} links={[
    { name: "hooks.py", from: "官方代码", note: "找出拦截的写法，10 分钟", url: "https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/hooks.py" },
    { name: "Observability with OpenTelemetry", from: "Claude Code 文档", note: "看 trace 长什么样", url: "https://code.claude.com/docs/en/agent-sdk/observability" },
    { name: "Hooks in Claude Code", from: "Anthropic YouTube", note: "选看，3 分钟", url: "https://www.youtube.com/watch?v=IkaPHiMDazM" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhySlide key="why" />, hookwhat, <EventsSlide key="events" />, code, <DecisionSlide key="decision" />, holes, where, <CheckSlide key="check" />, demo,
  <CaseSlide key="stop" id="stop" idx={0} from={2} eyebrow="第一张 trace" title="一轮接一轮，停不下来" />,
  <CaseSlide key="judge" id="judge" idx={1} from={2} eyebrow="第二张 trace" title="话没说完，循环就结束了" />,
  <CaseSlide key="isolate" id="isolate" idx={2} from={2} eyebrow="第三张 trace" title="要求被原文挤到一边" />,
  <CaseSlide key="memory" id="memory" idx={3} from={2} eyebrow="第四张 trace" title="周二，又问了一遍" />,
  <CaseSlide key="context" id="context" idx={4} from={2} eyebrow="第五张 trace" title="聊到第三十轮，称呼变了" />,
  forget, <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, traps, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
