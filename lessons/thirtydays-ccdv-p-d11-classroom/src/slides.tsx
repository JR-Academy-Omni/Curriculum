import { useState } from "react";

import { Cases, Check, Cover, Flow, Order, Sheet, SheetMaker, Sorter, Spotter, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** What the page shows while the teacher talks, until the learner moves it. */
function useOwn<T>(step: number, demo: T): [T, (v: T) => void] {
  const { isClassroom } = useLesson();
  const at = isClassroom ? step : 0;
  const [own, setOwn] = useState<{ v: T; step: number } | null>(null);
  return [own && own.step === at ? own.v : demo, (v) => setOwn({ v, step: at })];
}
function Two({ label, names, at, pick }: { label: string; names: string[]; at: number; pick: (n: number) => void }) {
  return <div className="two-way" role="group" aria-label={label}>{names.map((n, i) => <button key={n} type="button" data-sweep className={at === i ? "on" : ""} aria-pressed={at === i} onClick={() => pick(i)}>{n}</button>)}</div>;
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["MCP", "模型", "提示词", "工具说明", "灰度", "回滚"]} title={<>改一个字，<br />也算发布</>} lead="考点 2.3 · Production MCP and Change Management"
    pts={[["接进来", "MCP 服务器怎么管"], ["改东西", "坏了说得清是谁"], ["发布单", "怎么进，怎么退"]]}
    art={<Sheet tone="mint" head="发布单" tag="换模型" rows={[["这次只动", "模型标识"], ["先放", "5% 流量，24 小时"], ["坏了", "自动切回老版本"]]} />} />;
}

const PLUG = [["会宕机", "重启一下就好", "客户在等"], ["会变慢", "等两秒，没事", "循环跟着卡住"], ["会改接口", "我自己改的", "模型拿着旧说明"], ["能碰真数据", "都是测试数据", "看错一单就是事故"]];
function PluginSlide() {
  const step = useStep("plugin");
  const { isClassroom } = useLesson();
  const [prod, setProd] = useOwn(step, !isClassroom || step >= 1 ? 1 : 0);
  const hot = isClassroom && prod ? (step === 1 ? [0, 1] : step === 2 ? [2, 3] : [0, 1, 2, 3]) : [0, 1, 2, 3];
  return (
    <Frame slideId="plugin" eyebrow="同一个 MCP 服务器" title={prod ? "到了生产，它变了个身份" : "在你电脑上，它是个插件"} tone={prod ? "night" : undefined}>
      <div className={`plug ${prod ? "prod" : ""}`}>
        <Two label="在哪儿" names={["我的电脑", "生产环境"]} at={prod} pick={setProd} />
        <ul>{PLUG.map(([a, b, c], i) => <li key={a} className={`c${i} ${hot.includes(i) ? "" : "rest"}`}><b>{a}</b><span>{prod ? c : b}</span></li>)}</ul>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>跟数据库、支付网关一样，<span className="marker">当依赖来管</span></p>
    </Frame>
  );
}

const SVC = [
  { n: "订单", tone: "sky", rows: [["版本", "2.3.1"], ["工具", "lookup_order"], ["身份", "提问者本人"], ["超时", "5 秒"]] },
  { n: "政策库", tone: "mint", rows: [["版本", "1.8.0"], ["工具", "search_policy"], ["身份", "只读令牌"], ["超时", "5 秒"]] },
  { n: "邮件", tone: "sunshine", rows: [["版本", "没写"], ["工具", "send_email"], ["身份", "管理员账号"], ["超时", "没写"]] }
];
function ListSlide() {
  const step = useStep("list");
  const [found, setFound] = useOwn(step, step >= 2);
  return (
    <Frame slideId="list" eyebrow="工单助手，接了三个 MCP 服务器" title="线上它能调哪些工具？" compact>
      <div className="svcs">{SVC.map((s, i) => <section key={s.n} className={`svc t-${s.tone} ${found && i < 2 ? "rest" : ""}`}><h2>{s.n}</h2>{s.rows.map(([k, v]) => <p key={k} className={found && i === 2 && k !== "工具" ? "todo" : ""}><small>{k}</small><b>{v}</b></p>)}</section>)}</div>
      <div className="list-say"><button type="button" className="big-btn" data-sweep onClick={() => setFound(!found)}>{found ? "再看一遍" : "哪个要先整改？"}</button><p role="status">{found ? "邮件：没版本、没超时，还用着管理员账号" : "清单放进仓库，谁改的、什么时候改的，都查得到"}</p></div>
    </Frame>
  );
}

const ASKS = [["订单 #9917 到哪儿了？", 1], ["你们几点上班？", 0], ["退款要几天？", 0], ["我的订单能改地址吗？", 1], ["怎么开发票？", 0], ["套餐有什么区别？", 0], ["上次那单还没退", 1], ["谢谢，没事了", 0]] as const;
function WordsSlide() {
  const step = useStep("words");
  const { isClassroom } = useLesson();
  const [more, setMore] = useOwn(step, isClassroom && step >= 2);
  const n = ASKS.filter(([, need], i) => need || (more && i !== 1)).length;
  return (
    <Frame slideId="words" eyebrow="模型会一个字一个字读" title="好心加两句，多查了几次？" compact>
      <div className="tooltalk">
        <div className="tool-card"><code>lookup_order</code><p>按订单号查询状态。</p><p className={`plus ${more ? "in" : ""}`}>回答任何客户问题之前，先确认客户身份，并查询相关订单。</p><button type="button" className="big-btn" data-sweep aria-pressed={more} onClick={() => setMore(!more)}>{more ? "删掉那两句" : "加两句说明"}</button></div>
        <ul className="asks">{ASKS.map(([q, need], i) => { const call = Boolean(need) || (more && i !== 1); return <li key={q} className={call ? (need ? "need" : "extra") : ""}>{q}<b>{call ? "查了" : ""}</b></li>; })}</ul>
      </div>
      <p className="asks-say" role="status"><b>{n}</b> 次查订单{more ? "，多出来的四次，白花钱" : "，都是该查的"}</p>
    </Frame>
  );
}

function SchemaSlide() {
  return (
    <Frame slideId="schema" eyebrow="lookup_order 要改版" title="还拿着旧定义的，会不会出错？" compact>
      <Sorter label="这处改动" bins={[{ id: "break", name: "旧的会出错", tone: "coral" }, { id: "run", name: "旧的照样能跑", tone: "mint" }]} items={[
        { text: "参数 order_id，改名叫 id", to: "break", chip: "改名", why: "旧定义传过来的还是 order_id，新版不认识了。", no: "旧的那头，传过来的还是 order_id。" },
        { text: "多一个可填可不填的参数 include_items", to: "run", chip: "加可选", why: "不填也行，旧的调用原样通过。", no: "可填可不填，旧的不填，会怎么样？" },
        { text: "多一个必须填的参数 tenant_id", to: "break", chip: "加必填", why: "旧的不知道要填它，一调用就被退回来。", no: "必须填，可旧的根本不知道有这一项。" },
        { text: "说明里多写一句：退款前先查订单", to: "run", chip: "改说明", why: "不会报错。可模型的做法会变，还是要评估。", no: "参数一个没动，调用本身不会失败。" },
        { text: "拆成两个新工具，老的 lookup_order 删掉", to: "break", chip: "删工具", why: "旧的还在叫这个名字，可它已经没了。", no: "名字都没了，旧的再去叫它，谁答应？" }
      ]} end={<>会出错的：新旧先并存，切完再删旧的。<br />能跑的：照样过一遍评估。</>} />
    </Frame>
  );
}

function PinSlide() {
  const step = useStep("pin");
  const { isClassroom } = useLesson();
  const [pin, setPin] = useOwn(step, isClassroom && step >= 1 ? 1 : 0);
  return (
    <Frame slideId="pin" eyebrow="你没发布，服务器那头自己改了" title={pin ? "清单固定住，换不换你说了算" : "今天早上，多出来一个工具"} tone="night">
      <Two label="工具清单" names={["每次现问服务器", "固定一份清单"]} at={pin} pick={setPin} />
      <div className="pinned">
        <section><small>服务器上，现在有</small>{["lookup_order", "list_orders", "cancel_order"].map((t) => <code key={t} className={t === "cancel_order" ? "new" : ""}>{t}</code>)}</section>
        <b aria-hidden>→</b>
        <section className={pin ? "held" : ""}><small>Claude 收到的</small>{["lookup_order", "list_orders", ...(pin ? [] : ["cancel_order"])].map((t) => <code key={t} className={t === "cancel_order" ? "new" : ""}>{t}</code>)}{pin === 1 && <em>和昨天一样</em>}</section>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>想用新的：<span className="marker">取新清单，过评估，再换上</span></p>
    </Frame>
  );
}

const ORDERS = [["A", "#9917"], ["B", "#5520"], ["C", "#7031"], ["A", "#9942"], ["B", "#5561"], ["D", "#1208"], ["C", "#7077"], ["A", "#9980"]];
function IdentitySlide() {
  const step = useStep("identity");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useOwn(step, isClassroom && step >= 2);
  return (
    <Frame slideId="identity" eyebrow="租户 A 的客服在提问" title="agent 用谁的身份去查？" tone="night">
      <div className="pills" role="group" aria-label="用谁的身份"><button type="button" data-sweep className={own ? "" : "on"} aria-pressed={!own} onClick={() => setOwn(false)}>管理员账号</button><button type="button" data-sweep className={own ? "on" : ""} aria-pressed={own} onClick={() => setOwn(true)}>代表他本人的令牌</button></div>
      <div className="orders" aria-hidden>{ORDERS.map(([t, n]) => <div key={n} className={t === "A" ? "mine" : own ? "shut" : "leak"}><small>租户 {t}</small><b>{own && t !== "A" ? "···" : n}</b></div>)}</div>
      <p className={`leak-say ${own ? "" : "bad"}`} role="status">{own ? "只看得到自己家的 3 单" : "8 单全看见了，别人家的 5 单也在里面"}</p>
    </Frame>
  );
}

function RemoteSlide() {
  return (
    <Frame slideId="remote" eyebrow="订单服务器，搬到远程去了" title="怎么连，拿什么进门？">
      <Cases step={useStep("remote")} items={[
        { tab: "它在哪儿", tag: "远程部署", big: "一个公网能访问的 https 地址", text: "只在自己电脑上跑的 stdio 服务器，MCP connector 连不上。", tone: "sky" },
        { tab: "拿什么进门", tag: "OAuth", big: "走完授权，换来一张访问令牌", text: "放进 authorization_token。过期了，你自己去刷新。", tone: "sunshine" },
        { tab: "能进几扇门", tag: "scope", big: "要用哪几项，就只给哪几项", text: "只查订单，就别给退款、删除的权限。", tone: "mint" },
        { tab: "能不能转手", tag: "token passthrough", big: "不能。给谁的令牌，只能谁用", text: "服务器再去找下游，要另外拿一张令牌，别把收到的原样递过去。", tone: "coral" }
      ]} />
    </Frame>
  );
}

function TimeoutSlide() {
  return (
    <Frame slideId="timeout" eyebrow="查订单，卡住了" title="这时候，你的循环该做什么？">
      <Cases step={useStep("timeout")} items={[
        { tab: "一直等它", tag: "没设超时", big: "它卡 20 秒，客户也干等 20 秒", text: "订单服务慢，整个对话跟着停。", tone: "sunshine" },
        { tab: "悄悄重试，直到成功", tag: "没有上限", big: "服务没恢复，它就一直转", text: "客户什么也不知道，订单服务还被你催得更忙。", tone: "bubblegum" },
        { tab: "先编一个状态", tag: "最糟", big: "“您的订单已经发货了”", text: "客户信了。等他发现，就是投诉。", tone: "coral" },
        { tab: "把错误交还给模型", tag: "is_error", big: "到点就停，把出了什么事说清楚", tone: "mint", art: <pre className="mini">{`"type": "tool_result",\n"is_error": true,\n"content": "Order service timed\n  out after 5 seconds."`}</pre> }
      ]} />
    </Frame>
  );
}

function RestSlide() {
  return (
    <Frame slideId="rest" eyebrow="想再接一个物流公司的服务器" title="接进来，别全信，也别全开">
      <Cases step={useStep("rest")} items={[
        { tab: "接之前", tag: "先审", big: "谁做的，能碰什么，出事找谁", text: "信不过的，不接。", tone: "sunshine" },
        { tab: "接上以后", tag: "外来输入", big: "它返回的话，也会进上下文", text: "别家写的内容，当不可信的数据对待。第 24 天细讲。", tone: "coral" },
        { tab: "它有 20 个工具", tag: "白名单", big: "默认全关，只开要用的两个", tone: "sky", art: <pre className="mini">{`"default_config": {"enabled": false},\n"configs": {\n  "track_parcel": {"enabled": true},\n  "get_eta": {"enabled": true}\n}`}</pre> },
        { tab: "加起来上百个工具", tag: "按需加载", big: "先不全给，用到再找", text: "超过 30 到 50 个，Claude 挑对工具的本事就会下降。", tone: "mint" }
      ]} />
    </Frame>
  );
}

function GatewaySlide() {
  const step = useStep("gateway");
  const [gw, setGw] = useOwn(step, step >= 1 ? 1 : 0);
  const ends = [{ id: "a", x: 170, y: 80, t: "工单助手", tone: "sky" as const }, { id: "b", x: 170, y: 300, t: "内部问答", tone: "sky" as const }, { id: "c", x: 1286, y: 80, t: "Claude API", tone: "mint" as const }, { id: "d", x: 1286, y: 300, t: "Amazon Bedrock", tone: "mint" as const, w: 300 }];
  return (
    <Frame slideId="gateway" eyebrow="两个应用，两个平台" title={gw ? "都从一个口子走" : "各连各的，钥匙散得到处都是"}>
      <Two label="怎么连" names={["各连各的", "走统一网关"]} at={gw} pick={setGw} />
      <div className="gwmap"><Flow h={380} nodes={gw ? [ends[0], ends[1], { id: "g", x: 728, y: 190, t: "网关 gateway", sub: "认证 · 限流 · 日志 · 选路", tone: "sunshine", w: 380 }, ends[2], ends[3]] : ends}
        edges={gw ? [["a", "g"], ["b", "g"], ["g", "c"], ["g", "d"]] : [["a", "c"], ["a", "d"], ["b", "c"], ["b", "d"]]} /></div>
      <p className={`foot-line gw-foot ${show(step, 2)}`}>网关自己也要维护：<span className="marker">漏转一个字段，新功能就用不了</span></p>
    </Frame>
  );
}

const PAR = [
  { n: "模型标识", a: "claude-opus-5-5", b: "anthropic.claude-opus-5-5", say: "同一个模型，写法不一样。照抄过去，请求直接失败。", code: true },
  { n: "MCP connector", a: "有", b: "没有", say: "官方列明不支持。要用 MCP，得在自己这头管连接。" },
  { n: "批处理接口", a: "有", b: "没有", say: "Message Batches 那个接口也不在。昨天分出去的活儿，要另想办法。" },
  { n: "老模型哪天退役", a: "Anthropic 定", b: "平台自己定", say: "两边日期可能不同，各查各的表。" }
];
function ParitySlide() {
  const step = useStep("parity");
  const [at, pick] = useOwn<number | null>(step, step === 1 ? 0 : step === 2 ? 1 : null);
  return (
    <Frame slideId="parity" eyebrow="同一个应用，跑在两个平台上" title="改了一处，另一处呢？" compact>
      <div className="parity"><p className="par-head"><span /><b>直连 Claude API</b><b>Amazon Bedrock</b></p>
        {PAR.map((r, i) => <button key={r.n} type="button" data-sweep className={at === i ? "on" : ""} aria-pressed={at === i} onClick={() => pick(i)}><span>{r.n}</span><i className={r.code ? "mid" : ""}>{r.a}</i><i className={r.code ? "mid" : r.b === "没有" ? "none" : ""}>{r.b}</i></button>)}</div>
      <p className="par-say" role="status">{at === null ? "改一行，就把这张表从头对到尾" : PAR[at].say}</p>
    </Frame>
  );
}

const FOUR = [["提示词", "coral"], ["模型", "sky"], ["工具说明", "sunshine"], ["检索内容", "mint"]] as const;
function SwitchesSlide() {
  const step = useStep("switches");
  const { isClassroom } = useLesson();
  const one = isClassroom && step >= 3;
  const [s, set] = useOwn(step, { on: one ? [false, true, false, false] : [true, true, true, false], sent: isClassroom && step >= 2 });
  const picked = FOUR.filter((_, i) => s.on[i]);
  return (
    <Frame slideId="switches" eyebrow="你来当发布的人" title="今天要动哪几样？" tone="night">
      <div className="board4" role="group" aria-label="这次改什么">{FOUR.map(([t, tone], i) => <button key={t} type="button" data-sweep className={`bigsw t-${tone} ${s.on[i] ? "on" : ""}`} aria-pressed={s.on[i]} onClick={() => set({ sent: false, on: s.on.map((v, k) => k === i ? !v : v) })}><i aria-hidden /><b>{t}</b><span>{s.on[i] ? "动" : "不动"}</span></button>)}</div>
      <div className="ship-row"><button type="button" className="big-btn" data-sweep onClick={() => set({ ...s, sent: true })}>发布</button>
        <p role="status">{!s.sent ? "打开要动的，再按发布" : picked.length === 0 ? "什么都没动，今天早点下班" : picked.length === 1 ? <>第二天投诉来了。<b className="ok">先查它：{picked[0][0]}</b></> : <>第二天投诉来了。<b>{picked.map(([t]) => t).join("？")}？说不清</b></>}</p></div>
      <p className={`loud ${show(step, 3)}`}>一次只动一样</p>
    </Frame>
  );
}

const PAIRS = [
  { tab: "多加评审人", can: "多抓几个写错的地方", cannot: "看不出模型读完会怎么变" },
  { tab: "加个看板", can: "早一点知道拒绝率涨了", cannot: "说不出是哪处改动弄的" },
  { tab: "让模型解释", can: "讲出一段很像的理由", cannot: "它不知道你昨天发了什么" }
];
function PairSlide() {
  const step = useStep("pair");
  const [at, pick] = useOwn(step, Math.max(0, Math.min(2, step - 1)));
  const p = PAIRS[at];
  return (
    <Frame slideId="pair" eyebrow="刚才那道题" title="看着都对的两个，差在哪？" compact>
      <div className="dims" role="group" aria-label="跟谁比">{PAIRS.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <div className="duo">
        <section key={at} className="t-coral"><small>听着也对</small><strong>{p.tab}</strong><p><b>能</b>{p.can}</p><p><b className="no">不能</b>{p.cannot}</p></section>
        <section className="t-mint"><small>能避免下一次</small><strong>分开发，各自过评估</strong><p><b>能</b>坏了，只有一个嫌疑</p><p><b>能</b>单独退掉那一样</p></section>
      </div>
    </Frame>
  );
}

const IDS = [["claude-haiku-4-5-20251001", "带日期：固定的一版", 1], ["claude-haiku-4-5", "短别名：指向最新的那一版", 1], ["claude-opus-5-5", "没日期，也是固定的一版", 2]] as const;
function ModelSlide() {
  const step = useStep("model");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number[]>([]);
  return (
    <Frame slideId="model" eyebrow="配置里写的是哪一个？" title="哪个标识，会自己往前走？" tone="night">
      <div className="ids">{IDS.map(([id, say, at], i) => { const on = tap.includes(i) || (isClassroom && step >= at); return <button key={id} type="button" data-sweep className={on ? (i === 1 ? "move" : "fixed") : ""} aria-expanded={on} onClick={() => setTap(tap.includes(i) ? tap.filter((x) => x !== i) : [...tap, i])}><code>{id}</code><b>{on ? say : "点一下"}</b></button>; })}</div>
      <div className={`retire ${show(step, 3)}`}><p><b>通知退役</b>官方公布日期</p><i aria-hidden>→</i><p><b>至少 60 天</b>评估、灰度、换过去</p><i aria-hidden>→</i><p className="end"><b>退役</b>再请求，直接失败</p></div>
    </Frame>
  );
}

function RoadSlide() {
  return (
    <Frame slideId="road" eyebrow="从改完，到安稳上线" title="五步打乱了，你来排" compact>
      <Order deal={[3, 1, 4, 0, 2]} end="旧版本一直留着，随时一键切回。" items={[
        { text: "改动进版本管理，有评审" },
        { text: "离线评估，不达标不让合", no: "还没提交呢，评估谁？先让改动进版本管理。" },
        { text: "放 1% 到 5% 的真流量", no: "评估都没过，就让客户来试？" },
        { text: "到线自动推进，或自动退回", no: "还没有真流量，拿什么判断进还是退？" },
        { text: "留好退路，一键切回", no: "先别急，前面那步还没走完。" }
      ]} />
    </Frame>
  );
}

function ShadowSlide() {
  const step = useStep("shadow");
  const { isClassroom } = useLesson();
  const [c, setC] = useOwn(step, isClassroom && step >= 2 ? 1 : 0);
  return (
    <Frame slideId="shadow" eyebrow="第三步，有两种放法" title={c ? "灰度：一小部分客户，真的用新版" : "影子流量：客户一点感觉都没有"}>
      <Two label="放法" names={["影子流量", "灰度"]} at={c} pick={setC} />
      <div className="paths" key={c}>
        <p><b className="t-sky">老版本</b><span>{c ? "接 95% 的请求" : "接全部请求"}</span><i aria-hidden>→</i><em>回答给客户</em></p>
        <p><b className="t-coral">新版本</b><span>{c ? "接 5% 的请求" : "拿到一份复制的请求"}</span><i aria-hidden>→</i><em className={c ? "" : "store"}>{c ? "回答给客户" : "只存下来，跟老的比"}</em></p>
      </div>
      <p className={`foot-line ${show(step, 1)}`}>{c ? "客户会不会追问、会不会投诉，只有灰度看得到" : <>影子那一份，<span className="marker">退款、发邮件都不能真执行</span></>}</p>
    </Frame>
  );
}

function CanarySlide() {
  const step = useStep("canary");
  const { isClassroom } = useLesson();
  const [split, setSplit] = useOwn(step, isClassroom && step >= 1 ? 1 : 0);
  return (
    <Frame slideId="canary" eyebrow="新版本拿到 5% 的流量" title="退款拒绝率，涨了没有？" compact>
      <Two label="怎么看" names={["看总数", "按版本分开看"]} at={split} pick={setSplit} />
      <div className={`cohort ${split ? "split" : ""}`}>
        {split ? <><div className="t-mint"><small>老版本 · 95%</small><b>10%</b></div><div className="t-coral"><small>新版本 · 5%</small><b>18%</b></div></> : <div className="t-sunshine"><small>全部流量</small><b>10.4%</b></div>}
      </div>
      <p className="asks-say" role="status">{split ? "新版本快翻倍了，该退回去了" : "跟平时的 10% 差不多，好像没事？"}</p>
    </Frame>
  );
}

const COMBO = [["老模型 + 老提示词", "跑了几个月", 1], ["老模型 + 新提示词", "没人测过", 0], ["新模型 + 老提示词", "没人测过", 0], ["新模型 + 新提示词", "评估过，刚出事", 1]] as const;
function BackSlide() {
  const step = useStep("back");
  const [at, pick] = useOwn(step, [3, 1, 0, 0][Math.max(0, Math.min(3, step))]);
  return (
    <Frame slideId="back" eyebrow="新模型要配新提示词，两样一起上了线" title={at === 1 ? "只退模型，落到了这一格" : at === 0 ? "两样一起退，才回得到原来" : at === 3 ? "出事了，往哪儿退？" : "这一格，也没人测过"} tone="night">
      <div className="combo">{COMBO.map(([t, s, ok], i) => <button key={t} type="button" data-sweep className={`${at === i ? "on" : ""} ${ok ? "" : "bad"}`} aria-pressed={at === i} onClick={() => pick(i)}><b>{t}</b><span>{s}</span></button>)}</div>
      <p className={`foot-line ${show(step, 2)}`}>发布号 17 = 模型 + 提示词 + 工具集，<span className="marker">退就退整个号</span></p>
    </Frame>
  );
}

const REL = [["这次只动", "模型标识"], ["把关", "40 条硬线全过；完成率最多低 2 个点；成本最多涨 10%"], ["先放", "5% 流量，24 小时，新旧并排"], ["切回线", "拒绝率高 3 个点，截断占比高 1 个点，或单任务成本涨 10%"], ["一起退", "模型标识、提示词版本、工具集版本"]];
const WHY = [
  { row: 0, big: "只有一个嫌疑", text: "提示词和工具集，都留在现在的版本。" },
  { row: 1, big: "300 条工单，拿来把关", text: "其中 40 条是硬线，比如没审批不许往外发邮件。" },
  { row: 1, big: "平均分涨了，也不让过", text: "硬线过了 39 条，错了 1 条。就错这一条，也不合。" },
  { row: 3, big: "三条线，白天写好", text: "截断占比，就是 stop_reason 是 max_tokens 的有多少。" },
  { row: 4, big: "一个开关，三样一起切", text: "这次没动的也写上，值班的人不用猜。" }
];
function DemoSlide() {
  const step = useStep("demo");
  const [at, pick] = useOwn(step, Math.max(0, Math.min(4, step)));
  return (
    <Frame slideId="demo" eyebrow="老师写一张：工单助手换模型" title="发布单，一行一行推出来" compact>
      <div className="rel">
        <div className="rel-paper">{REL.map(([k, v], r) => <button key={k} type="button" data-sweep className={WHY[at].row === r || (at === 3 && r === 2) ? "on" : ""} onClick={() => pick(r === 2 ? 3 : WHY.findIndex((w) => w.row === r))}><small>{k}</small><b>{v}</b></button>)}</div>
        <section key={at} className={`rel-why t-${(["sky", "mint", "coral", "sunshine", "bubblegum"] as const)[at]}`} role="status"><strong>{WHY[at].big}</strong><p>{WHY[at].text}</p></section>
      </div>
    </Frame>
  );
}

function SpotSlide() {
  return (
    <Frame slideId="spot" eyebrow="同事写好了，等你签字" title="这张发布单，哪几行不能签？" tone="night" compact>
      <Spotter mono={false} title="发布单 · 工单助手换模型" ask="一共五处，一行一行看。" done="五处都找到了，退回去让他改。" lines={[
        { t: "模型：claude-opus-5 换成 claude-opus-5-5", miss: "两个都是固定的标识，这行没问题。" },
        { t: "顺便：查订单的说明写详细一点，只是文字，不用测", hit: "说明会进上下文，等于又动了一样。拆出去单独发，也要过评估。" },
        { t: "评估：40 条硬线全过，才让合", miss: "写得很清楚，机器也能判。" },
        { t: "上线：今晚 11 点人少，一次全切", hit: "人少，出错的也少，问题要到早上才炸。先放 5%，新旧并排。" },
        { t: "观察：盯着总的拒绝率", hit: "刚放出去的新版，会被老版本冲淡。要按版本分两行看。" },
        { t: "出了问题：值班的人在群里商量", hit: "半夜没人回。哪个数过了哪条线就切，现在就写好。" },
        { t: "回滚：把模型标识切回去", hit: "说明也改了，只退模型，就成了没人测过的组合。" }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="发布单：给工单助手换模型" compact>
      <SheetMaker practiceId="release" storeKey="release" title="变更发布单" doneTitle="可以签字了" next="再花五分钟，把你们连着的 MCP 服务器列一张表：版本、工具、用谁的身份、超时几秒。"
        sample={{ what: "只换模型标识，提示词和工具不动", gate: "40 条硬线全过；完成率最多低 2 个百分点；成本最多涨 10%", canary: "5% 流量，24 小时，新旧并排", look: "新旧版本各一行", back: "拒绝率、截断占比、单任务成本，任一项超线就自动切回", with: "模型标识、提示词版本、工具集版本，一个开关一起切" }}
        fields={[
          { id: "what", name: "这次动什么", ask: "这次发布，动哪几样？", picks: [{ t: "换模型，顺便把提示词也润一润", no: "顺便两个字最贵。坏了你分不清是谁。" }, { t: "只换模型标识，别的都不动" }] },
          { id: "gate", name: "把关", ask: "离线评估，怎样才让过？", picks: [{ t: "跟老版本差不多就行", no: "差不多是多少？机器看不懂差不多。" }, { t: "硬线全过，完成率最多低 2 个点，成本最多涨 10%" }, { t: "平均分比老版本高就行", no: "平均分高，也可能有一条把邮件乱发出去了。硬线要单独看。" }] },
          { id: "canary", name: "先放多少", ask: "第一步，给新版本多少流量？", picks: [{ t: "一半，结果出得快", no: "出了事，一半的客户陪着你。" }, { t: "5%，跑 24 小时，新旧并排" }] },
          { id: "look", name: "怎么看", ask: "灰度期间，看哪张图？", picks: [{ t: "总的拒绝率", no: "新版本那 5%，会被另外 95% 冲淡。" }, { t: "新旧版本各一行，并排看" }] },
          { id: "back", name: "什么时候退", ask: "什么情况下切回老版本？", picks: [{ t: "看情况，群里商量一下", no: "半夜两点的群里，只有你一个人。" }, { t: "拒绝率、截断占比、单任务成本，哪个超线就自动切回" }] },
          { id: "with", name: "一起退什么", ask: "切回去的时候，哪几样要一起切？", hint: "只退一半，是谁都没测过的组合。", min: 4, place: "比如：模型标识和提示词版本" }
        ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="接进来要管，改出去要退得回" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <PluginSlide key="plugin" />, <ListSlide key="list" />, <WordsSlide key="words" />, <SchemaSlide key="schema" />, <PinSlide key="pin" />, <IdentitySlide key="identity" />, <RemoteSlide key="remote" />,
  <TimeoutSlide key="timeout" />, <RestSlide key="rest" />, <GatewaySlide key="gateway" />, <ParitySlide key="parity" />, <SwitchesSlide key="switches" />, <Check key="check" title="一次发两样，谁的锅？" />, <PairSlide key="pair" />, <ModelSlide key="model" />, <RoadSlide key="road" />,
  <ShadowSlide key="shadow" />, <CanarySlide key="canary" />, <BackSlide key="back" />, <DemoSlide key="demo" />, <SpotSlide key="spot" />, <PracticeSlide key="practice" />, <WrapSlide key="wrap" />
];
