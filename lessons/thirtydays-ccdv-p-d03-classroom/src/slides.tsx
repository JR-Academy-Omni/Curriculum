import { useState } from "react";

import { CopyButton, TeacherReply, useSaved } from "./components/cert";
import { Cases, Check, CodeStage, Cover, Flow, Grid, Sheet, Sorter, Wrap, toneAt, useFollow } from "./components/scenes";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const DOMAINS = [
  { w: 17, name: "agent 架构与编排", days: "第 4–7 天" }, { w: 20, name: "集成、可靠性、检索", days: "第 8–12 天" },
  { w: 12, name: "观测与监控", days: "第 13–15 天" }, { w: 10, name: "排查与事故", days: "第 16–17 天" },
  { w: 12, name: "评估与质量", days: "第 18–20 天" }, { w: 8, name: "成本与延迟", days: "第 21–22 天" },
  { w: 11, name: "护栏与安全", days: "第 23–25 天" }, { w: 10, name: "编码 agent 集群", days: "第 26–27 天" }
];
const asks = (w: number) => Math.round(w * 0.6);

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["停止原因", "缓存前缀", "MCP", "批处理", "无状态", "Agent SDK"]}
    title={<>后面 27 天<br />时间往哪儿花</>} lead="先画一张八个域的地图，再给 F 的底子做一次体检"
    pts={[["地图", "哪个域值多少分"], ["体检", "九条前提，你说得出几条"], ["鼻子", "闻出四种错误选项"]]}
    art={<Sheet tone="sky" head="我的体检单" tag="9 条" rows={[["停止原因", "★ 第 8 天前补"], ["提示缓存", "★ 第 10 天前补"], ["无状态 API", "三句话，说得出"]]} stamp="再查一遍" />} />;
}

function MapSlide() {
  const step = useStep("map");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const lit = tap !== null ? [tap] : !isClassroom ? [1] : step === 0 ? [1] : step === 1 ? [0, 1] : step === 2 ? [2, 3, 4, 5, 6, 7] : step === 3 ? [5] : [0, 1, 2, 3, 4, 5, 6, 7];
  const sum = lit.reduce((n, i) => n + DOMAINS[i].w, 0);
  const one = lit.length === 1 ? DOMAINS[lit[0]] : null;
  return (
    <Frame slideId="map" eyebrow="八个域的地图" title="楼越宽，分越多">
      <div className="street" role="group" aria-label="八个域">
        {DOMAINS.map((d, i) => <button key={d.name} type="button" data-sweep className={`tower t-${toneAt(i)} ${lit.includes(i) ? "lit" : ""}`} style={{ flexGrow: d.w, height: `${90 + d.w * 11}px` }} aria-pressed={lit.includes(i)} onClick={() => setTap(tap === i ? null : i)}><b>{i + 1}</b><span>{d.w}%</span></button>)}
      </div>
      <div className="street-say" role="status"><strong>约 {lit.length === 8 ? 60 : one ? asks(one.w) : lit.reduce((n, i) => n + asks(DOMAINS[i].w), 0)} 题</strong>
        <p><b>{one ? `域 ${lit[0] + 1} · ${one.name}` : lit.length === 2 ? "域 1 加域 2" : lit.length === 8 ? "八个域加起来" : "其余六个域"}</b>{sum}%{one ? `，${one.days}学` : lit.length === 8 ? "，60 道计分题折算的估计" : lit.length === 2 ? "，将近四成" : "，别把它们放着"}</p></div>
    </Frame>
  );
}

function PlanSlide() {
  const step = useStep("plan");
  const { isClassroom } = useLesson();
  const [me, setMe] = useState<boolean | null>(null);
  const on = me ?? (isClassroom && step >= 2);
  const first = on ? 6 : 7;
  return (
    <Frame slideId="plan" eyebrow="只剩两天，先给谁" title="权重是起点，底子说了算" tone="night">
      <div className="duel">
        {[6, 7].map((d) => (
          <section key={d} className={`duel-side t-${d === 6 ? "sunshine" : "bubblegum"} ${first === d ? "win" : ""}`}>
            <span>域 {d} · {DOMAINS[d - 1].name}</span><strong>{DOMAINS[d - 1].w}%</strong>
            <p>{on ? (d === 6 ? "自评：没接触过" : "自评：线上天天做") : `约 ${asks(DOMAINS[d - 1].w)} 题`}</p>
            <em>{first === d ? "先给它" : "排后面"}</em>
          </section>
        ))}
      </div>
      <button type="button" data-sweep className={`self-switch ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setMe(!on)}><i /><span>{on ? "已经放上我的自评" : "把我的自评放上来"}</span></button>
    </Frame>
  );
}

const PREMISES = [
  { t: "无状态 API", big: "它不记得上一轮", say: ["每次请求都要带完整历史", "对话状态归你自己存", "我们的会话存在哪张表"], due: "第 5 天前" },
  { t: "工具循环", big: "tool_use 就去干活", say: ["停在 tool_use，就执行工具", "结果用 tool_result 送回去", "一直转到 end_turn 才算完"], due: "第 4 天前" },
  { t: "停止原因", big: "七种停法，各有下一步", say: ["模型告诉你，它为什么停在这儿", "七种停法，每种下一步都不同", "我的代码对每一种都有分支"], due: "第 8 天前" },
  { t: "结构化输出", big: "用 schema 管住格式", say: ["schema 约束输出长什么样", "管格式，不管内容对不对", "我哪一步在靠正则抠字段"], due: "第 4 天前" },
  { t: "提示缓存", big: "从队头对前缀", say: ["按开头对，对上的部分便宜很多", "前面变一点，后面全作废", "我的系统提示里有没有日期"], due: "第 10 天前" },
  { t: "批处理", big: "便宜一半，不保证顺序", say: ["异步跑，价格是一半", "靠 custom_id 对回请求", "夜里打标签最适合它"], due: "第 10 天前" },
  { t: "MCP", big: "把工具接进来的标准口", say: ["服务器给出工具、资源、提示词", "传输分本地和远程", "工具说明是写给模型看的"], due: "第 11 天前" },
  { t: "Claude Code", big: "规矩写在哪儿，谁来拦", say: ["CLAUDE.md 写项目规矩", "权限和 hooks 负责拦", "子 agent 有自己的上下文"], due: "第 26 天前" },
  { t: "三种搭法", big: "循环握在谁手里", say: ["Messages API、Agent SDK、Managed Agents", "看循环、工具、会话各归谁管", "我们的会话数据，许不许放平台"], due: "第 5 天前" }
];
const ROWS = ["API 基本功", "省钱和批量", "工具和搭法"];

function NineSlide() {
  const step = useStep("nine");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : !isClassroom || step < 2 ? 0 : 4;
  const now = PREMISES[at];
  const row = at < 4 ? 0 : at < 6 ? 1 : 2;
  return (
    <Frame slideId="nine" eyebrow="F 的范围，算你已经会" title="九条前提，题目踩着它出">
      <div className="nine">
        <div className="nine-wall">
          {[[0, 4], [4, 6], [6, 9]].map(([a, z], r) => <div key={r}><span>{ROWS[r]}</span><p>{PREMISES.slice(a, z).map((p, i) => <button key={p.t} type="button" data-sweep className={`t-${toneAt(r)} ${at === a + i ? "on" : ""}`} aria-pressed={at === a + i} onClick={() => setTap({ at: a + i, step })}>{p.t}</button>)}</p></div>)}
        </div>
        <section key={at} className={`nine-now t-${toneAt(row)}`} role="status"><em>{now.t}</em><strong>{now.big}</strong><ul>{now.say.map((s) => <li key={s}>{s}</li>)}</ul></section>
      </div>
    </Frame>
  );
}

function MemorySlide() {
  const step = useStep("memory");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const full = tap ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="memory" eyebrow="第 1 条 · 无状态" title="客户只回了一句：“那多久到账？”">
      <div className="wire">
        <div className="wire-box">
          <p className="wire-tag">这次请求里装了什么</p>
          <div className={`wire-old ${full ? "in" : ""}`}><p className="say me">这单能退吗？</p><p className="say ai">可以，200 元原路退回</p></div>
          <p className="say me now">那多久到账？</p>
        </div>
        <div className="wire-arrow"><i />发给 Claude</div>
        <div className={`wire-out ${full ? "good" : ""}`} role="status"><p>{full ? "退款一般按支付渠道的时间到账，我帮你查一下这笔 200 元的进度。" : "请问你说的“那”是指什么？"}</p><span>{full ? "它接住了" : "它只看见了这一句"}</span></div>
      </div>
      <div className="two-way" role="group" aria-label="这次请求带什么"><button type="button" data-sweep className={full ? "" : "on"} aria-pressed={!full} onClick={() => setTap(false)}>只发这一句</button><button type="button" data-sweep className={full ? "on" : ""} aria-pressed={full} onClick={() => setTap(true)}>把历史带上</button></div>
    </Frame>
  );
}

const QUEUE = [{ t: "工具定义", s: "20 个工具的说明" }, { t: "系统提示", s: "规矩和语气" }, { t: "历史消息", s: "前面聊过的" }, { t: "这一句", s: "客户刚发来的" }];
const COST = ["整条队重来，最贵", "工具还能用，后面重来", "工具和系统提示都还在", "前面全都还在，最便宜"];

function PrefixSlide() {
  const step = useStep("prefix");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const cut = tap ?? (isClassroom ? [-1, 3, 1, 0, -1][Math.min(step, 4)] : 1);
  return (
    <Frame slideId="prefix" eyebrow="第 5 条 · 提示缓存" title="假装这里改了一个字节，点一段试试" tone="night">
      <div className="queue" role="group" aria-label="请求里的四段">
        {QUEUE.map((q, i) => <button key={q.t} type="button" data-sweep className={`${cut >= 0 && i >= cut ? "out" : ""} ${i === cut ? "cut" : ""}`} aria-pressed={i === cut} onClick={() => setTap(i)}><b>{q.t}</b><span>{q.s}</span><em>{cut < 0 ? "在缓存里" : i < cut ? "还能用" : i === cut ? "改了" : "作废"}</em></button>)}
      </div>
      <p className="queue-say" role="status">{cut < 0 ? (step >= 4 ? "读得多才划算，只用一次就别存" : "从队头开始，一段一段对") : COST[cut]}</p>
      <p className={`foot-line ${show(step, 4)}`}>写进去要多付一点，<span className="marker">读出来便宜很多</span>，默认五分钟没人用就过期</p>
    </Frame>
  );
}

const LOOP_CODE = `messages = [客户："订单 9917 能退吗？"]

for turn in range(10):
    reply = claude(messages, tools)
    messages.append(reply)

    if reply.stop_reason != "tool_use":
        break

    results = []
    for call in reply.tool_calls:
        results.append(run(call))
    messages.append(user(results))`;
function LoopSlide() {
  return (
    <Frame slideId="loop" eyebrow="第 2 条 · 工具调用循环" title="它开口要，你的代码去拿" compact>
      <CodeStage step={useStep("loop")} title="查订单的循环，写成伪代码" code={LOOP_CODE} notes={[
        { lines: [1, 5], big: "带上历史和工具清单，发出去", text: "模型看到有一个查订单的工具可以用。" },
        { lines: [7, 7], big: "停在 tool_use，活儿还没干", text: "它只写了工具名和参数，等你去执行。" },
        { lines: [10, 12], big: "真正去查的，是你的代码", text: "失败了也要交回去，标上 is_error。" },
        { lines: [13, 13], big: "结果紧跟着送回去", text: "一轮要了几个工具，就一次交回几份 tool_result。" },
        { lines: [3, 8], big: "两个出口：停了，或者到上限", text: "没有上限，它可能一直试下去。" }
      ]} />
    </Frame>
  );
}

function StopsSlide() {
  return (
    <Frame slideId="stops" eyebrow="第 3 条 · 停止原因 stop_reason" title="它为什么停在这儿？" compact>
      <Cases step={useStep("stops")} items={[
        { tab: "end_turn", tag: "说完了", big: "可以把回答交给客户", text: "这一轮，模型觉得自己讲完了。", tone: "mint" },
        { tab: "tool_use", tag: "等你干活", big: "去执行工具，把结果送回去", text: "这时候收工，客户只拿到半截话。", tone: "sky" },
        { tab: "max_tokens", tag: "写到你设的上限", big: "半截的，别当成品用", text: "调大上限重发，或者让它接着写。", tone: "sunshine" },
        { tab: "stop_sequence", tag: "碰到你设的停止符", big: "按你的约定收尾", text: "看返回里的 stop_sequence，是哪一个。", tone: "mint" },
        { tab: "pause_turn", tag: "平台那边的工具跑到上限", big: "原样送回去，让它接着跑", text: "后面不要再加一条客户消息。", tone: "sky" },
        { tab: "refusal", tag: "它拒绝了，HTTP 还是 200", big: "看 stop_details，换条路", text: "原样重发没用，它不是网络错误。", tone: "coral" },
        { tab: "model_context_window_exceeded", tag: "窗口满了", big: "也是截断，要给历史瘦身", text: "调大 max_tokens 帮不上忙。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

const SHAPE_ROWS = [["order_id", "没写", "9917"], ["refundable", "“应该可以吧”", "true"], ["clause", "“退款那条”", "4.1"]];
function SchemaSlide() {
  const step = useStep("schema");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const on = tap ?? (isClassroom && step >= 1);
  const lie = on && (step >= 3 || tap !== null);
  return (
    <Frame slideId="schema" eyebrow="第 4 条 · 结构化输出" title={on ? "格式齐了，可内容对吗？" : "代码拿到这个，怎么往下走？"}>
      <div className="shaped">
        <dl className={`fields3 ${on ? "on" : ""}`}>{SHAPE_ROWS.map(([k, a, b]) => <div key={k} className={lie && k === "clause" ? "lie" : ""}><dt>{k}</dt><dd>{on ? b : a}</dd>{lie && k === "clause" && <em>该是 4.2</em>}</div>)}</dl>
        <ul className={`shape-two ${show(step, 2)}`}><li><b>output_config.format</b>管最后交出来的回答</li><li><b>strict: true</b>管它填给工具的参数</li><li className={show(step, 4)}><b>stop_reason</b>是 end_turn，才去解析</li></ul>
      </div>
      <div className="two-way" role="group" aria-label="要不要 schema"><button type="button" data-sweep className={on ? "" : "on"} aria-pressed={!on} onClick={() => setTap(false)}>随它写</button><button type="button" data-sweep className={on ? "on" : ""} aria-pressed={on} onClick={() => setTap(true)}>给它一份 schema</button></div>
    </Frame>
  );
}

const TICKETS = [{ id: "t-01", q: "钱什么时候退？", l: "退款" }, { id: "t-02", q: "密码登不上", l: "登录" }, { id: "t-03", q: "发票抬头错了", l: "发票" }, { id: "t-04", q: "快递丢了", l: "errored" }];
const CAME = [2, 0, 3, 1];
function BatchSlide() {
  const step = useStep("batch");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"pos" | "id" | null>(null);
  const mode = tap ?? (!isClassroom ? "pos" : step === 0 ? "wait" : step === 1 ? "pos" : "id");
  const label = (i: number) => (mode === "wait" ? "夜里慢慢跑" : mode === "pos" ? TICKETS[CAME[i]].l : TICKETS[i].l);
  const good = (i: number) => mode === "id" && TICKETS[i].l !== "errored";
  return (
    <Frame slideId="batch" eyebrow="第 6 条 · 批处理" title="几万张旧工单，夜里打标签" tone="night">
      <div className="tix">{TICKETS.map((t, i) => <p key={t.id}><code>{t.id}</code><span>{t.q}</span><b key={mode} className={mode === "wait" ? "wait" : good(i) ? "good" : "bad"}>{label(i)}</b></p>)}</div>
      <div className="tix-foot"><div className="two-way" role="group" aria-label="怎么对回去"><button type="button" data-sweep className={mode === "pos" ? "on" : ""} aria-pressed={mode === "pos"} onClick={() => setTap("pos")}>按先后顺序贴</button><button type="button" data-sweep className={mode === "id" ? "on" : ""} aria-pressed={mode === "id"} onClick={() => setTap("id")}>按 custom_id 贴</button></div>
        <p role="status">{mode === "wait" ? "便宜一半，不用守着" : mode === "pos" ? "问退款的，贴成了发票" : step >= 4 ? "客户在线等着的，别走这条路" : "都对上了，t-04 单独重跑"}</p></div>
    </Frame>
  );
}

const MCP_SAY = [
  { on: ["app", "srv"], run: "app>srv", big: "接一次，大家都能用", text: "订单系统包成一个 server，别的应用不用各写一遍。" },
  { on: ["app", "srv", "tool"], run: "srv>tool", big: "工具 tools：能动手的", text: "查订单、发起退款。模型自己决定什么时候调。" },
  { on: ["app", "srv", "res"], run: "srv>res", big: "资源 resources：拿来读的", text: "政策文档、数据表结构。由应用决定放不放进上下文。" },
  { on: ["app", "srv", "pro"], run: "srv>pro", big: "提示词 prompts：写好的模板", text: "比如“总结这张工单”。由用户点了才用。" },
  { on: ["app", "srv"], run: "app>srv", big: "同一台机器用 stdio，隔着网络用 HTTP", text: "隔着网络，就要想清楚谁能连、怎么认证。" },
  { on: ["tool"], run: "", big: "工具说明，是写给模型看的", text: "“查订单”太短。写清：给订单号，返回套餐和付款状态，不能改。" }
];
const MCP_PICK: Record<string, number> = { app: 0, srv: 4, tool: 1, res: 2, pro: 3 };
function McpSlide() {
  const [at, pick] = useFollow(useStep("mcp"), 5);
  const s = MCP_SAY[at];
  return (
    <Frame slideId="mcp" eyebrow="第 7 条 · MCP" title="工单助手，怎么接上订单系统？">
      <Flow h={330} on={s.on} run={s.run} onPick={(id) => pick(MCP_PICK[id])} nodes={[
        { id: "app", x: 170, y: 165, t: "工单助手", sub: "里面有 MCP 客户端", tone: "coral", w: 320 }, { id: "srv", x: 700, y: 165, t: "订单系统", sub: "MCP server", tone: "sunshine", w: 300 },
        { id: "tool", x: 1270, y: 54, t: "工具 tools", tone: "sky", w: 340 }, { id: "res", x: 1270, y: 165, t: "资源 resources", tone: "mint", w: 340 }, { id: "pro", x: 1270, y: 276, t: "提示词 prompts", tone: "bubblegum", w: 340 }
      ]} edges={[["app", "srv", "stdio 或 HTTP"], ["srv", "tool"], ["srv", "res"], ["srv", "pro"]]} />
      <div className="mcp-say" key={at} role="status"><strong>{s.big}</strong><p>{s.text}</p></div>
    </Frame>
  );
}

function CodeSlide() {
  const step = useStep("ccode");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const lit = tap && tap.step === step ? [tap.at] : !isClassroom ? [0] : step >= 5 ? [1, 2] : [step];
  return (
    <Frame slideId="ccode" eyebrow="第 8 条 · Claude Code" title="写下来的规矩，和真能拦住的" compact>
      <Grid className="ccode" lit={lit} onPick={(at) => setTap({ at, step })} head={["名字", "管什么", "靠得住吗"]} rows={[
        ["CLAUDE.md", "项目的规矩，开工时读进来", "它会参考，不保证每次照做"],
        ["权限 permissions", "哪些动作不许、要问、放行", "程序来管，先看不许的"],
        ["hooks", "固定时机跑你的脚本，比如改文件之前", "程序来管，每次都会跑"],
        ["子 agent", "在自己的上下文里干活，交回结论", "可以只给它几个工具"],
        ["claude -p", "没人守着也能跑，接进 CI", "没人点同意，权限先配好"]
      ]} />
    </Frame>
  );
}

const WAYS = [
  { t: "Messages API", tag: "你自己写循环", tone: "coral", rows: [["循环", "你写"], ["工具在哪跑", "你的服务"], ["会话状态", "你存"]] },
  { t: "Agent SDK", tag: "循环现成，跑在你家", tone: "sunshine", rows: [["循环", "SDK 带好"], ["工具在哪跑", "你的机器"], ["会话状态", "你负责留住"]] },
  { t: "Managed Agents", tag: "循环交给平台", tone: "sky", rows: [["循环", "平台跑"], ["工具在哪跑", "平台的沙箱"], ["会话状态", "平台存"]] }
];
function WaysSlide() {
  const step = useStep("ways");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : isClassroom && step >= 1 && step <= 3 ? step - 1 : -1;
  return (
    <Frame slideId="ways" eyebrow="第 9 条 · 三种搭法" title="出了事，哪一段归你修？" tone="night" compact>
      <div className="ways">{WAYS.map((w, i) => <button key={w.t} type="button" data-sweep className={`way t-${w.tone} ${at === i ? "on" : ""}`} aria-pressed={at === i} onClick={() => setTap({ at: i, step })}><strong>{w.t}</strong><em>{w.tag}</em>{w.rows.map(([k, v]) => <span key={k}><small>{k}</small><b>{v}</b></span>)}</button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>越往右越省心，<span className="marker">可数据也越往外放</span></p>
    </Frame>
  );
}

function TagsSlide() {
  return (
    <Frame slideId="tags" eyebrow="高峰期老报 429，怎么办" title="闻一闻，这是哪种味道？" compact>
      <Sorter label="有人提议" bins={[{ id: "force", name: "加大力度" }, { id: "move", name: "换地方出问题" }, { id: "after", name: "事后补救" }, { id: "off", name: "答非所问", tone: "bubblegum" }, { id: "root", name: "对准了根子", tone: "mint" }]}
        items={[
          { text: "把重试次数从 3 次加到 10 次", to: "force", chip: "重试 10 次", why: "本来就限流了，再多敲几次门，门只会关得更紧。", no: { root: "重试多了，请求更多，429 只会更多。", after: "它不是记账，是更使劲地敲门。" } },
          { text: "一见 429，就全部切到另一个平台", to: "move", chip: "全部切走", why: "那边也有限额，流量一股脑过去，换个地方继续堵。", no: { root: "那边的额度够不够？缓存还在不在？想想麻烦去了哪儿。" } },
          { text: "在日志里加一个 429 计数器", to: "after", chip: "计数器", why: "计数器有用，可它只会告诉你今天挨了几次。", no: { root: "数清楚了，429 会变少吗？" } },
          { text: "把回复的语气改得更客气一点", to: "off", chip: "更客气", why: "客气是好事，可题目问的是限流。", no: "语气和限流有关系吗？" },
          { text: "分清是哪种限额，按 retry-after 等，低优先级的先排队", to: "root", chip: "分流加等待", why: "它先看清是谁在堵，再让该等的等。这才是对着根子去的。", no: "再读一遍，它有没有弄清楚堵在哪儿？" }
        ]} end={<>五个都认出来了。<br />以后读选项，先闻一下，常常能划掉两个。</>} />
    </Frame>
  );
}

type Mark = "ok" | "half" | "no";
const MARKS: { id: Mark; t: string }[] = [{ id: "ok", t: "三句都有" }, { id: "half", t: "差一点" }, { id: "no", t: "说不出来" }];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("premise-check");
  const [marks, setMarks] = useSaved<Record<number, Mark>>("ccdv-p:premises", {});
  const [at, pick] = useFollow(0, 8);
  const [open, setOpen] = useState(false);
  const done = outcome === "correct" || revealed;
  const result: Record<number, Mark> = revealed && outcome !== "correct" ? { 0: "ok", 1: "ok", 2: "no", 3: "ok", 4: "half", 5: "ok", 6: "ok", 7: "half", 8: "ok" } : marks;
  const stars = PREMISES.map((p, i) => ({ ...p, i })).filter((p) => result[p.i] && result[p.i] !== "ok");
  const go = (i: number) => { pick(i); setOpen(false); };
  const mark = (m: Mark) => { const next = { ...marks, [at]: m }; setMarks(next); const free = PREMISES.findIndex((_, i) => !next[i]); if (free >= 0) go(free); else submit("correct"); };
  if (done) {
    const copy = ["F 的九条前提 · 我的体检单", ...PREMISES.map((p, i) => `${result[i] === "ok" ? "[x]" : "[★]"} ${p.t}${result[i] === "ok" ? "" : `（${p.due}补）`}`)].join("\n");
    return (
      <Frame slideId="practice" eyebrow="你来做" title={stars.length ? `${stars.length} 个星号，${stars.length} 笔账` : "九条全过，底子很硬"} compact>
        <div className="exam-done">
          <ol>{PREMISES.map((p, i) => <li key={p.t} className={result[i] === "ok" ? "" : "star"}><b>{result[i] === "ok" ? "✓" : "★"}</b><span>{p.t}</span>{result[i] !== "ok" && <em>{p.due}补</em>}</li>)}</ol>
          <div><TeacherReply practiceId="premise-check" outcome={outcome} /><p className="mk-next">再翻出第 1 天的自评表，看看最弱的两个域排在哪几天。</p><CopyButton text={copy} label="复制我的体检单" /></div>
        </div>
      </Frame>
    );
  }
  const now = PREMISES[at];
  return (
    <Frame slideId="practice" eyebrow="你来做" title="合上文档，用自己的话说三句" compact>
      <div className="exam-room">
        <div className="exam-list" role="group" aria-label="九条前提">{PREMISES.map((p, i) => <button key={p.t} type="button" className={`${i === at ? "on" : ""} ${marks[i] ? "had" : ""}`} aria-current={i === at ? "step" : undefined} onClick={() => go(i)}><b>{marks[i] === "ok" ? "✓" : marks[i] ? "★" : i + 1}</b>{p.t}</button>)}</div>
        <section className={`exam-card ${open ? "open" : ""}`} key={at}>
          <strong>{now.t}</strong>
          {!open ? <><p>它是什么？有什么规矩？<br />在你自己的系统里长什么样？</p><button type="button" className="big-btn flip-btn" onClick={() => setOpen(true)}>说完了，翻开对一对</button></> : <>
            <ul>{now.say.map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="marks" role="group" aria-label="你说得怎么样">{MARKS.map((m) => <button key={m.id} type="button" className={`mark-${m.id}`} onClick={() => mark(m.id)}>{m.t}</button>)}</div></>}
        </section>
        <div className="exam-foot"><TeacherReply practiceId="premise-check" outcome={outcome} /><button type="button" className="ghost-btn finish-btn" onClick={() => submit(PREMISES.every((_, i) => marks[i]) ? "correct" : "wrong:blank")}>交体检单</button></div>
      </div>
    </Frame>
  );
}

function OptsSlide() {
  return (
    <Frame slideId="opts" eyebrow="刚才那道题" title="三个错的，各有各的味道">
      <Cases step={useStep("opts")} items={[
        { tab: "换更大的模型", tag: "加大力度", big: "队头的时间，照样每次都变", text: "命中率不会回来，单价还更高。", tone: "coral" },
        { tab: "每小时记一次命中率", tag: "事后补救", big: "你会更清楚它有多低", text: "日志该有，可题目问的是怎么修。", tone: "sunshine" },
        { tab: "关掉提示缓存", tag: "换地方出问题", big: "指标没了，账单涨了", text: "从此每次都按全价付。", tone: "bubblegum" },
        { tab: "时间戳挪到前缀后面", tag: "对准了根子", big: "不变的在前，老变的在后", text: "助手照样知道今天几号，前缀也对得上。", tone: "mint" }
      ]} />
    </Frame>
  );
}

const ENDINGS = [
  { en: "Results are needed by the next morning, and cost matters most.", zh: "明早要结果，最看重成本", a: "批处理", why: "不着急，就拿时间换便宜", tone: "sky" },
  { en: "A customer is waiting for the reply in the chat.", zh: "客户正在聊天框里等", a: "实时请求，加提示缓存", why: "批处理可能要等很久，先划掉", tone: "coral" },
  { en: "Results come back in a different order.", zh: "结果回来，顺序是乱的", a: "靠 custom_id 对号", why: "时间和位置都靠不住", tone: "sunshine" },
  { en: "Each label must be one of five fixed values.", zh: "标签只能是固定的五个", a: "结构化输出，把五个值写进 schema", why: "在提示词里叮嘱，管不死", tone: "mint" }
];
function SameSlide() {
  const [at, pick] = useFollow(useStep("same"), 3, 1);
  const e = ENDINGS[at];
  return (
    <Frame slideId="same" eyebrow="考试会这样问" title="场景没变，最后一句变了" compact>
      <p className="same-stem">A ticket assistant labels support tickets. Every request starts with the same long system prompt.</p>
      <div className="same">
        <div className="same-ends" role="group" aria-label="最后一句">{ENDINGS.map((x, i) => <button key={x.en} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.en}</button>)}</div>
        <section key={at} className={`same-ans t-${e.tone}`} role="status"><small>{e.zh}</small><strong>{e.a}</strong><p>{e.why}</p></section>
      </div>
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <MapSlide key="map" />, <PlanSlide key="plan" />, <NineSlide key="nine" />, <MemorySlide key="memory" />, <LoopSlide key="loop" />, <StopsSlide key="stops" />, <SchemaSlide key="schema" />,
  <PrefixSlide key="prefix" />, <BatchSlide key="batch" />, <McpSlide key="mcp" />, <CodeSlide key="ccode" />, <WaysSlide key="ways" />,
  <TagsSlide key="tags" />, <Check key="check" title="命中率怎么掉下去的？" />, <OptsSlide key="opts" />, <SameSlide key="same" />, <PracticeSlide key="practice" />, <WrapSlide key="wrap" />
];
