import { useState } from "react";

import { Cases, Check, CodeStage, Cover, Sheet, Sorter, Spotter, Track, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** What the page shows while the teacher talks, until the learner moves it. */
function useOwn<T>(step: number, demo: T): [T, (v: T) => void] {
  const { isClassroom } = useLesson();
  const at = isClassroom ? step : 0;
  const [own, setOwn] = useState<{ v: T; step: number } | null>(null);
  return [own && own.step === at ? own.v : demo, (v) => setOwn({ v, step: at })];
}
const walk = (step: number, plan: number[]) => plan[Math.max(0, Math.min(plan.length - 1, step))];
function Two({ label, names, at, pick }: { label: string; names: string[]; at: number; pick: (n: number) => void }) {
  return <div className="two-way" role="group" aria-label={label}>{names.map((n, i) => <button key={n} type="button" data-sweep className={at === i ? "on" : ""} aria-pressed={at === i} onClick={() => pick(i)}>{n}</button>)}</div>;
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["召回", "排序", "生成", "新鲜度", "权限", "引用"]} title={<>答错了，<br />先别骂模型</>} lead="考点 2.4 · Retrieval and Knowledge Grounding at Scale"
    pts={[["找得对", "切分、两路搜、重排"], ["信得过", "新不新、该不该看"], ["断案", "七个坏回答，你来判"]]}
    art={<Sheet tone="coral" head="客户投诉" tag="退款期限" rows={[["客户问", "企业版多少天能退？"], ["助手说", "14 天"], ["政策写着", "30 天"]]} stamp="谁的锅" />} />;
}

const SAID = [["企业版可以申请退款。", "《退款政策》第 2 节", "企业版客户，可以在期限内申请退款。"], ["审批一般三天就好。", "", "翻遍了资料，没有一句提到审批要几天。"]] as const;
function GroundSlide() {
  const step = useStep("ground");
  const [at, pick] = useOwn<number | null>(step, step === 1 ? 0 : step >= 2 ? 1 : null);
  return (
    <Frame slideId="ground" eyebrow="知识溯源 grounding" title="这句话，哪儿来的？">
      <div className="groundy">
        <div className="bubble"><small>助手回答</small>{SAID.map(([t], i) => <button key={t} type="button" data-sweep className={at === i ? (i ? "bad" : "good") : ""} aria-pressed={at === i} onClick={() => pick(i)}>{t}</button>)}</div>
        <div className={`origin ${at === null ? "" : at ? "bad" : "good"}`} key={at} role="status"><small>出处</small><strong>{at === null ? "点一句，问问它" : SAID[at][1] || "找不到"}</strong>{at !== null && <p>{SAID[at][2]}</p>}</div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>四处最容易出事：<span className="marker">找得准、够不够新、该不该看、没有就说没有</span></p>
    </Frame>
  );
}

function FiveSlide() {
  const step = useStep("five");
  const row = (hits: number[], cut: number, n = 8) => <div className="ranks" aria-hidden>{Array.from({ length: n }, (_, i) => <i key={i} className={`${hits.includes(i) ? "hit" : ""} ${i < cut ? "in" : ""}`} />)}</div>;
  return (
    <Frame slideId="five" eyebrow="一句回答，走过五段路" title="断在哪一段？">
      <Track step={step} items={[
        { short: "召回", big: "该找的，没找回来", text: "看检索结果的前十条，里面有没有它。", art: row([], 3) },
        { short: "排序", big: "找到了，排太靠后", text: "看它排第几，再看你取了前几条。", art: row([6], 3) },
        { short: "生成", big: "放进去了，却用错了", text: "看片段是不是互相打架，看提示词怎么写的。", art: row([0, 1], 3) },
        { short: "新鲜度", big: "念的是旧政策", text: "看这个片段，最后一次同步是哪天。", art: <div className="cal" aria-hidden><i>半年前</i><b>→</b><i className="now">上个月改了</i></div> },
        { short: "权限", big: "他不该看到", text: "看检索请求，有没有带上他的权限。", art: <div className="cal" aria-hidden><i className="lock">高管薪酬</i></div> }
      ]} />
    </Frame>
  );
}

const slab = (marks: number[][], lap = false) => <div className={`cutbars ${lap ? "lap" : ""}`} aria-hidden>{marks.map((g, i) => <div key={i}>{g.map((w, j) => <i key={j} style={{ width: `${w}%` }} />)}</div>)}</div>;
function CutSlide() {
  return (
    <Frame slideId="cut" eyebrow="文档进知识库之前，先切成块" title="《退款政策》有十二页，怎么切？">
      <Cases from={1} step={useStep("cut")} items={[
        { tab: "整份算一块", tag: "太大", big: "什么都沾一点，哪句都不突出", text: "搜得到它，可答案埋在十二页里，又占地方。", tone: "sunshine", art: slab([[90, 70, 84, 60, 78]]) },
        { tab: "一句话一块", tag: "太碎", big: "离开前后文，看不懂在说谁", text: "“该比例上调”，哪个比例？", tone: "coral", art: slab([[90], [70], [84]]) },
        { tab: "一小节一块", tag: "多数先这样", big: "一块讲清一件事", text: "几百个 token 左右，切在标题和段落的边上。", tone: "mint", art: slab([[90, 70], [84, 60], [78, 66]]) },
        { tab: "相邻两块，搭一点边", tag: "重叠 overlap", big: "半句话不会刚好被切断", text: "代价是多存一些重复的字。", tone: "sky", art: slab([[90, 70], [70, 84], [84, 60]], true) }
      ]} />
    </Frame>
  );
}

function ChunkSlide() {
  const step = useStep("chunk");
  const { isClassroom } = useLesson();
  const [on, setOn] = useOwn(step, isClassroom && step >= 1);
  const list = on ? ["这一块", "退款流程说明", "付款方式", "开票说明"] : ["退款流程说明", "付款方式", "开票说明", "会员等级"];
  return (
    <Frame slideId="chunk" eyebrow="搜一下：退款手续费多少？" title="这一块，孤零零的谁看得懂">
      <div className="chunky">
        <div className={`slip ${on ? "on" : ""}`}><p className="ctx">来自《退款政策》第 3 节，讲手续费比例。</p><p className="raw">该比例自 2025 年起上调。</p><button type="button" className="big-btn" data-sweep aria-pressed={on} onClick={() => setOn(!on)}>{on ? "把背景拿掉" : "补一句背景"}</button></div>
        <div className="found"><b>搜出来的前四条</b><ol>{list.map((t, i) => <li key={t} className={t === "这一块" ? "me" : ""}><i>{i + 1}</i>{t}</li>)}</ol></div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>几千块怎么补？<span className="marker">让模型一块块写</span>，建索引时做一次</p>
    </Frame>
  );
}

const HYB = [
  { q: "钱什么时候能退回来？", want: "退款到账时间说明", got: ["退款到账时间说明", "没有找到"], ok: [true, false], why: ["意思相近，找到了", "一个字都对不上"] },
  { q: "E-4012 怎么解决？", want: "错误码 E-4012 处理办法", got: ["常见报错汇总", "错误码 E-4012 处理办法"], ok: [false, true], why: ["都是报错，分不清哪个码", "编号一字不差"] }
];
function HybridSlide() {
  const step = useStep("hybrid");
  const [at, pick] = useOwn(step, walk(step, [0, 0, 1, 2, 2]));
  return (
    <Frame slideId="hybrid" eyebrow="混合检索 hybrid search" title={["按意思找，漏了编号", "按字面找，漏了说法", "两路一起，互相补"][at]} tone="night">
      <div className="two-way" role="group" aria-label="怎么搜">{["向量：按意思", "关键词：按字面", "两路一起"].map((n, i) => <button key={n} type="button" data-sweep className={at === i ? "on" : ""} aria-pressed={at === i} onClick={() => pick(i)}>{n}</button>)}</div>
      <div className="hyb" key={at}>{HYB.map((h) => { const ok = at === 2 || h.ok[at]; return <section key={h.q} className={ok ? "ok" : "miss"}><small>客户问</small><strong>{h.q}</strong><i aria-hidden>↓</i><b>{at === 2 ? h.want : h.got[at]}</b><em>{at === 2 ? "有一路找到就行" : h.why[at]}</em></section>; })}</div>
    </Frame>
  );
}

function RerankSlide() {
  const step = useStep("rerank");
  const [at, pick] = useOwn(step, walk(step, [0, 1, 2, 2]));
  const pos = at === 2 ? 1 : 13, keep = at === 1 ? 20 : 5;
  return (
    <Frame slideId="rerank" eyebrow="客户问保修，搜回来二十条" title={["保修文档排第 14，没进去", "全放进去，它也进去了", "重新排一遍，它到了第 2"][at]}>
      <div className="two-way" role="group" aria-label="怎么取">{["取前 5 条", "20 条全放", "重排，再取 5 条"].map((n, i) => <button key={n} type="button" data-sweep className={at === i ? "on" : ""} aria-pressed={at === i} onClick={() => pick(i)}>{n}</button>)}</div>
      <div className="slots" aria-hidden>{Array.from({ length: 20 }, (_, i) => <i key={i} className={`${i < keep ? "in" : ""} ${i === pos ? "me" : ""}`}>{i === pos ? "保修" : i + 1}</i>)}</div>
      <p className="slot-say" role="status">{["蓝色的才会给模型看，它差得远", "模型要多读四倍的字，还容易被无关的带偏", "多走一步，慢一点点；给模型的还是 5 条"][at]}</p>
    </Frame>
  );
}

const BEFORE = [1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1], AFTER = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1];
function ScoreSlide() {
  const step = useStep("score");
  const { isClassroom } = useLesson();
  const [at, pick] = useOwn(step, isClassroom && step >= 3 ? 1 : 0);
  const now = at ? AFTER : BEFORE;
  return (
    <Frame slideId="score" eyebrow="二十个真实问题，每题写好答案在哪份文档" title="前 5 条里，有没有那一份？" compact>
      <Two label="看哪次" names={["改之前", "补了背景以后"]} at={at} pick={pick} />
      <div className="scorer"><div className="qs" key={at} aria-hidden>{now.map((ok, i) => <i key={i} className={`${ok ? "ok" : ""} ${at && BEFORE[i] && !ok ? "lost" : ""}`}>{ok ? "✓" : "✕"}</i>)}</div>
        <div className="recall" role="status"><small>召回率 recall@5</small><b>{at ? "85%" : "70%"}</b><span>{at ? "20 题找到 17 题" : "20 题找到 14 题"}</span></div></div>
      <p className="slot-say">{at ? "多对了 4 题，可有 1 题以前对，现在错了" : "没打勾的 6 题，就是要修的地方"}</p>
    </Frame>
  );
}

function FreshSlide() {
  return (
    <Frame slideId="fresh" eyebrow="文档改了，索引知道吗？" title="更新管线，四件事都要做" tone="night">
      <Track from={1} step={useStep("fresh")} items={[
        { short: "记时间", big: "每份文档，记下上次同步是哪天", text: "没有这个日期，旧了你也看不出来。", art: <div className="cal" aria-hidden><i>政策 v2</i><b>·</b><i className="now">6 个月前</i></div> },
        { short: "会报警", big: "同步失败，要有人知道", text: "悄悄失败最麻烦：搜索照常，内容停在那天。", art: <div className="cal" aria-hidden><i className="lock2">同步失败</i></div> },
        { short: "清旧的", big: "原文删了，索引里也要删", text: "不清掉，作废的政策还会被搜出来。", art: <div className="cal" aria-hidden><i className="gone">2023 版政策</i></div> },
        { short: "带日期", big: "每一块，写上哪天起生效", text: "两份说法打架，模型才知道听哪份的。", art: <div className="cal" aria-hidden><i>14 天</i><b>→</b><i className="now">30 天</i></div> }
      ]} />
    </Frame>
  );
}

const DOCS = [["休假政策", true], ["请假流程", true], ["高管薪酬", false], ["裁员名单", false], ["公共假期", true]] as const;
function GateSlide() {
  const step = useStep("gate");
  const { isClassroom } = useLesson();
  const [q, setQ] = useOwn(step, isClassroom && step >= 2);
  return (
    <Frame slideId="gate" eyebrow="工程师问：我还有几天年假？" title="门，装在哪儿？" tone="night" compact>
      <div className="pills" role="group" aria-label="门装在哪儿"><button type="button" data-sweep className={q ? "" : "on"} aria-pressed={!q} onClick={() => setQ(false)}>装在提示词里</button><button type="button" data-sweep className={q ? "on" : ""} aria-pressed={q} onClick={() => setQ(true)}>装在查询里</button></div>
      <div className={`gatebox ${q ? "early" : ""}`}>
        <div className="shelf" aria-hidden><small>知识库</small>{DOCS.map(([t, ok]) => <i key={t} className={ok ? "" : "secret"}>{t}</i>)}</div>
        <div className="door"><b>{q ? "按他的权限放行" : "全放过去"}</b><p className={`leak-say ${q ? "" : "bad"}`} role="status">{q ? "没拿到，就不可能说漏" : "它都看见了，再嘱咐一句“别说”？"}</p></div>
        <div className="shelf hand" aria-hidden><small>模型手里</small>{DOCS.filter(([, ok]) => ok || !q).map(([t, ok]) => <i key={t} className={ok ? "" : "secret"}>{t}</i>)}</div>
      </div>
      <p className={`foot-line gate-foot ${show(step, 3)}`}>好几家客户共用？<span className="marker">索引也按租户隔开</span></p>
    </Frame>
  );
}

const SAY = [
  { t: "企业版支持随时退款，请放心！", mood: "太好了，我这就下单……等等，真的吗？", ok: false, tip: "资料里没有，它编了一句好听的。客户会当真。" },
  { t: "资料里没提到企业版的退款期限，我帮您转给同事确认", mood: "行，等你们消息。", ok: true, tip: "没有就说没有，再给一条路。客户反而更信你。" },
  { t: "无法回答。", mood: "那我找谁？", ok: false, tip: "诚实是诚实，可客户被晾在那儿了。" }
];
function HonestSlide() {
  const step = useStep("honest");
  const { isClassroom } = useLesson();
  const [at, setAt] = useOwn<number | null>(step, isClassroom && step >= 1 ? walk(step, [0, 0, 1]) : null);
  return (
    <Frame slideId="honest" eyebrow="知识库里，没有这一条" title="你是客户，想听哪句？">
      <div className="tell"><div className="tell-picks" role="group" aria-label="怎么回答">{SAY.map((s, i) => <button key={s.t} type="button" data-sweep className={at === i ? (s.ok ? "good" : "bad") : ""} aria-pressed={at === i} onClick={() => setAt(i)}>{s.t}</button>)}</div>
        <div className={`mood ${at === null ? "" : SAY[at].ok ? "good" : "bad"}`} role="status"><small>客户心里想</small><p>{at === null ? "……" : SAY[at].mood}</p></div></div>
      <p className="tell-tip">{at === null ? "点一句试试" : SAY[at].tip}</p>
    </Frame>
  );
}

function UnsureSlide() {
  return (
    <Frame slideId="unsure" eyebrow="有资料，可是把握不大" title="什么时候，该说“我不太确定”？">
      <Cases step={useStep("unsure")} items={[
        { tab: "只查到一半", tag: "先答有的", big: "“期限是 30 天，手续费资料里没写”", text: "哪半句有依据，哪半句没有，分开说。", tone: "sky" },
        { tab: "两份资料打架", tag: "两边都摆出来", big: "“一份写 14 天，一份写 30 天”", text: "有生效日期，就用新的那份；没有日期，转给人。", tone: "sunshine" },
        { tab: "搜回来的分数都很低", tag: "先别硬答", big: "追问一句，或者转给人", text: "多低算低？拿你自己的评估表定一条线。", tone: "mint" },
        { tab: "不管怎样，都说得很肯定", tag: "最危险", big: "客户分不出，哪句该去核对", text: "十句对九句，错的那句也是同一个口气。", tone: "coral" }
      ]} />
    </Frame>
  );
}

const CITE = `{
  "type": "text",
  "text": "Refund window: 30 days.",
  "citations": [{
    "type": "char_location",
    "cited_text": "Enterprise plans may
      be refunded within 30 days.",
    "document_title": "Refund policy v3",
    "start_char_index": 412,
    "end_char_index": 460
  }]
}`;
function CiteSlide() {
  return (
    <Frame slideId="cite" eyebrow="Claude 的引用功能 citations" title="每句话，都带着原文的位置">
      <CodeStage title="response · content" step={useStep("cite")} code={CITE} notes={[
        { lines: [3, 4], big: "它说的这句，后面挂着依据", text: "文档上打开 citations，就会这样回。" },
        { lines: [6, 7], big: "原文是接口抽出来的", text: "不是模型自己抄的，所以不会抄错，也不算输出 token。" },
        { lines: [8, 10], big: "哪份文档，第几个字到第几个字", text: "页面上点一下，就能跳到原文。" },
        { lines: [8, 8], big: "指得准，不等于资料新", text: "旧政策，一样能引得清清楚楚。" }
      ]} />
    </Frame>
  );
}

const WAYS = [
  { name: "搜一次就回答", chain: ["搜", "回答"], facts: [["快慢", "快，每次差不多"], ["花钱", "少，算得准"], ["怕什么", "第一次没搜到，就没有了"]] },
  { name: "边搜边想", chain: ["搜", "看一眼", "换个词再搜", "再看", "回答"], facts: [["快慢", "慢，说不准几轮"], ["花钱", "多，每一轮都要钱"], ["怕什么", "停不下来，要设上限"]] }
];
function WaysSlide() {
  const step = useStep("ways");
  const [at, pick] = useOwn(step, walk(step, [0, 0, 1, 1]));
  return (
    <Frame slideId="ways" eyebrow="两种找法" title={at ? "agent 式搜索：看完再决定搜什么" : "RAG：搜一次，塞进去，回答"}>
      <Two label="找法" names={WAYS.map((w) => w.name)} at={at} pick={pick} />
      <div className="chain" key={at}>{WAYS[at].chain.map((c, i) => <span key={i} className={i === WAYS[at].chain.length - 1 ? "end" : ""} style={{ animationDelay: `${i * 0.12}s` }}>{c}</span>)}</div>
      <ul className="wfacts">{WAYS[at].facts.map(([k, v]) => <li key={k}><small>{k}</small><b>{v}</b></li>)}</ul>
    </Frame>
  );
}

function PickSlide() {
  return (
    <Frame slideId="pick" eyebrow="搜一次就够，还是边搜边想？" title="这个问题，怎么找？" compact>
      <Sorter label="有人问" bins={[{ id: "once", name: "搜一次就回答", tone: "mint" }, { id: "loop", name: "边搜边想", tone: "coral" }]} items={[
        { text: "退款期限是多少天？", to: "once", chip: "退款期限", why: "问题清楚，答案就在一页纸上。", no: "就一页政策的事，不用让它满世界跑。" },
        { text: "这个客户为什么连着投诉三次？", to: "loop", chip: "连着投诉", why: "要翻工单、订单、聊天记录，还得换着词搜。", no: "一次搜不全的，线索散在好几个系统里。" },
        { text: "专业版一个月多少钱？", to: "once", chip: "问价格", why: "一条目录就能回答。", no: "价格表就在那儿，看一眼就行。" },
        { text: "昨晚那次报错，到底是哪儿先坏的？", to: "loop", chip: "查报错", why: "看到一条线索，才知道下一步搜什么。", no: "第一次搜的词，多半不对，它得边看边换。" },
        { text: "周末上班吗？", to: "once", chip: "上班时间", why: "固定答案，搜一次都嫌多。", no: "别折腾它了，就一句话的事。" }
      ]} end={<>多数客服问答，搜一次就够。<br />要边搜边想的，记得给它一个上限。</>} />
    </Frame>
  );
}

const LEAK = [["提示词写得更狠", "进了", "它手里还是有那份表", 1], ["答完写审计日志", "进了", "能查到漏过，漏了就是漏了", 1], ["少取几条", "看运气", "那份刚好排第一呢？", 1], ["查询时按权限过滤", "进不来", "他没权限，根本搜不到", 0]] as const;
function LeakSlide() {
  const step = useStep("leak");
  const [at, pick] = useOwn<number>(step, walk(step, [0, 1, 2, 3]));
  return (
    <Frame slideId="leak" eyebrow="刚才那道题，四个办法都问同一句" title="那份薪酬表，进没进模型手里？" compact>
      <div className="leaks">{LEAK.map(([n, r, w, bad], i) => <button key={n} type="button" data-sweep className={`${at === i ? "on" : ""} ${bad ? "bad" : "good"}`} aria-pressed={at === i} onClick={() => pick(i)}><span>{n}</span><b>{r}</b><i>{w}</i></button>)}</div>
    </Frame>
  );
}

const FIELDS = [
  { f: "搜的是什么词", use: "召回", gone: "不知道它搜了什么，没找到也说不清是词不对，还是库里没有。" },
  { f: "返回了哪些文档，几分", use: "召回 · 排序", gone: "分不清是没找到，还是找到了排在后面。前两段一起瞎了。" },
  { f: "放进上下文的是哪几条", use: "排序 · 生成", gone: "不知道模型看没看到，就没法说是它用错了。" },
  { f: "每一条，上次同步时间", use: "新鲜度", gone: "旧政策看着和新的一模一样，14 天那个案子就破不了。" },
  { f: "带了谁的权限", use: "权限", gone: "串了租户，也说不清是没过滤，还是过滤错了。" }
];
function TraceSlide() {
  const step = useStep("trace");
  const [off, setOff] = useOwn<number | null>(step, step === 1 ? 1 : step === 2 ? 3 : null);
  return (
    <Frame slideId="trace" eyebrow="检索这一步，trace 里要记五样" title={off === null ? "少记一样，就有一段查不了" : `没记它：${FIELDS[off].use}，查不了`} compact>
      <div className="fields">{FIELDS.map((x, i) => <button key={x.f} type="button" data-sweep className={off === i ? "off" : ""} aria-pressed={off === i} onClick={() => setOff(off === i ? null : i)}><b>{x.f}</b><span>{off === i ? "没记" : x.use}</span></button>)}</div>
      <p className="slot-say" role="status">{off === null ? "点一样，假装当初没记" : FIELDS[off].gone}</p>
    </Frame>
  );
}

function DetectiveSlide() {
  const step = useStep("detective");
  return (
    <Frame slideId="detective" eyebrow="老师演示 · 翻检索记录" title="14 天，是哪儿来的？" tone="night" compact>
      <Spotter mono={false} title="trace · 检索这一步" ask="一行一行看，哪一行不对劲？" done="破案：新鲜度。修更新管线，别动提示词。" lines={[
        { t: "搜的词：企业版 退款期限", miss: "搜的词没毛病。" },
        { t: "第 1 条  退款流程说明  0.84", miss: "相关，排第一也正常。" },
        { t: "第 2 条  退款政策 v2  0.81", miss: "该找的找到了，还排第二。召回和排序都没事。" },
        { t: "放进上下文：第 1、2、3 条", miss: "它进去了，模型也照着它答。生成没瞎编。" },
        { t: "退款政策 v2  上次同步：6 个月前", hit: "就是这儿。政策上个月才改成 30 天，索引还停在半年前。" },
        { t: "权限条件：租户 T-482", miss: "带了权限，也没看到不该看的。" }
      ]} />
      <p className={`foot-line ${show(step, 4)}`}>把这个问题<span className="marker">放进评估表</span>，以后每次改动都跑一遍</p>
    </Frame>
  );
}

function HabitSlide() {
  return (
    <Frame slideId="habit" eyebrow="同事提了五个修法" title="对症，还是白费劲？" tone="night" compact>
      <Sorter label="他说" bins={[{ id: "no", name: "白费劲", tone: "coral" }, { id: "yes", name: "对症", tone: "mint" }]} items={[
        { text: "保修文档压根没搜到，在提示词里加一句“请务必准确”", to: "no", chip: "务必准确", why: "材料没到它手里，它拿什么准确？去修召回。", no: "先想一想，那份文档在它手里吗？" },
        { text: "资料里没有的，允许它直接说没有，再转给人", to: "yes", chip: "没有就说没有", why: "给它一条退路，它才不用编。", no: "不许它说没有，它就只能编一个了。" },
        { text: "租户 A 看到了租户 B 的资料，叮嘱模型别再说出去", to: "no", chip: "叮嘱一句", why: "叮嘱不是锁。查询时就按租户过滤。", no: "叮嘱完，那份资料还在不在它手里？" },
        { text: "答案是去年的政策，换一个更大的模型", to: "no", chip: "换大模型", why: "再聪明的模型，读到的还是旧政策。去修同步。", no: "换了模型，索引里那份会变新吗？" },
        { text: "正确的文档老是排在十几名，加一步重排序", to: "yes", chip: "加重排序", why: "找到了却没进去，正好是它管的事。", no: "已经找到了，只是排得靠后，谁管排队？" }
      ]} end={<>先问断在哪一段，再挑修法。<br />提示词，只管得了生成那一段。</>} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来断案" title="七个坏回答，真凶是哪一段？" compact>
      <Sorter practiceId="triage" label="案卷" bins={[{ id: "recall", name: "召回", tone: "sky" }, { id: "rank", name: "排序", tone: "sunshine" }, { id: "gen", name: "生成", tone: "mint" }, { id: "fresh", name: "新鲜度", tone: "coral" }, { id: "perm", name: "权限", tone: "bubblegum" }]} items={[
        { text: "问保修，前 10 条里一份保修文档都没有", to: "recall", chip: "没有保修", why: "压根没找回来。去改切分，或者加上关键词检索。", no: "前 10 条里一份都没有，这是哪一段没干活？" },
        { text: "保修文档排第 14，只取了前 5 条", to: "rank", chip: "排第 14", why: "找到了，没挤进去。加重排序，或者多取几条。", no: "找到了，可是没放进去，中间卡在哪儿？" },
        { text: "两条说法打架，它引用了不适用的那条", to: "gen", chip: "挑错了", why: "材料都在，它用错了。给片段带上生效日期和适用范围。", no: "两条都放进去了，是它挑错了。" },
        { text: "答的是去年的保修期，今年已经改了", to: "fresh", chip: "去年的", why: "去查这个片段上次同步是哪天。", no: "内容是旧的，该查什么时间？" },
        { text: "新品手册昨天就进库了，搜“新品”却搜不到", to: "recall", chip: "搜不到新品", why: "进了库，却没搜出来，还是召回。多半是片段没带主题。", no: "昨天就进库了，不旧。可它没出现在结果里。" },
        { text: "资料写着 30 天，也放进去了，它写成了 3 天", to: "gen", chip: "30 写成 3", why: "材料是对的，写错的是它。看提示词，也让它带上引用。", no: "对的资料已经在它手里了，谁写错的？" },
        { text: "租户 A 的客服，看到了租户 B 的内部流程", to: "perm", chip: "串了租户", why: "答案没错，人不对。查检索请求带没带权限，索引有没有隔开。", no: "答案是对的，可这个人该看到吗？" }
      ]} end={<>七个案子全破了。<br />每一个，都是查记录查出来的。</>} />
    </Frame>
  );
}

const STEM = [
  { tab: "排名", en: ["The correct document ", "ranks 14th", ", and only the ", "top 5", " chunks are placed in the context."], seg: "排序，或者取的条数", tip: "找到了，没进去。别选召回。" },
  { tab: "旧内容", en: ["The document was retrieved, but the answer ", "quotes last year's policy", "."], seg: "新鲜度", tip: "查同步时间，修更新管线。别选改提示词。" },
  { tab: "看了不该看的", en: ["The answer reveals details that the user is ", "not allowed to see", "."], seg: "权限，查询时就过滤", tip: "“写得更强硬”“少取几条”，都是陷阱。" },
  { tab: "太自信", en: ["The sources ", "do not cover", " the question, yet the assistant answers ", "confidently", "."], seg: "允许说没有，再给出引用", tip: "多取几条，补不出不存在的内容。" },
  { tab: "搜的词不对", en: ["It must combine ", "several systems", ", and the ", "first search term may be wrong", "."], seg: "agent 式搜索，加上限", tip: "题干只问一页政策，就选搜一次。" }
];
function StemSlide() {
  const step = useStep("stem");
  const [at, pick] = useOwn(step, Math.max(0, Math.min(4, step)));
  const s = STEM[at];
  return (
    <Frame slideId="stem" eyebrow="英文题干，先圈这几个字" title="看到它，就知道是哪一段" compact>
      <div className="dims" role="group" aria-label="哪道题干">{STEM.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <p className="stem-en" key={at} lang="en">{s.en.map((t, i) => i % 2 ? <mark key={i}>{t}</mark> : <span key={i}>{t}</span>)}</p>
      <div className="stem-to" role="status"><strong>{s.seg}</strong><p>{s.tip}</p></div>
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="先找得对，再谈写得好" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <GroundSlide key="ground" />, <FiveSlide key="five" />, <CutSlide key="cut" />, <ChunkSlide key="chunk" />, <HybridSlide key="hybrid" />, <RerankSlide key="rerank" />, <ScoreSlide key="score" />, <FreshSlide key="fresh" />,
  <GateSlide key="gate" />, <Check key="check" title="问休假，怎么问出了薪酬？" />, <LeakSlide key="leak" />, <HonestSlide key="honest" />, <UnsureSlide key="unsure" />, <CiteSlide key="cite" />, <WaysSlide key="ways" />, <PickSlide key="pick" />,
  <TraceSlide key="trace" />, <DetectiveSlide key="detective" />, <HabitSlide key="habit" />, <PracticeSlide key="practice" />, <StemSlide key="stem" />, <WrapSlide key="wrap" />
];
