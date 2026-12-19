import { type CSSProperties, useState } from "react";

import { type Case, CaseBoard, CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 13 · 选检索架构. One slide per narration section, same ids and order.

const Book = () => <span className="book13" aria-hidden><i /><i /><i /></span>;
const Cards = () => <span className="cards13" aria-hidden>{[0, 1, 2, 3].map((i) => <i key={i} style={{ "--i": i } as CSSProperties} />)}</span>;
const Trail = () => <svg className="trail13" viewBox="0 0 200 130" aria-hidden><path d="M14 112C50 112 44 66 82 66S112 26 148 26" /><circle cx="14" cy="112" r="11" /><circle cx="82" cy="66" r="11" /><circle cx="162" cy="30" r="20" className="lens" /><path className="stick" d="M176 46l18 20" /></svg>;

const WelcomeSlide = () => (
  <Cover title={<>三张需求单，<br />都写着 RAG</>} lead="下课的时候，给你一套资料，你能选出最合适的检索架构，也说得出为什么。" chips={["三种找法", "追一个超时"]}
    orbit={[{ text: "切块" }, { text: "索引" }, { text: "全放进去" }, { text: "关键词" }, { text: "兜底" }, { text: "线索" }]}>
    <div className="hero13"><div className="tone-coral"><Book /><b>整本端上来</b></div><div className="tone-sky"><Cards /><b>翻索引卡</b></div><div className="tone-mint"><Trail /><b>追线索</b></div></div></Cover>
);

/* ───────────── three ───────────── */

const WAYS = [
  { tone: "coral", art: <Book />, name: "整本端上来", en: "全量放进上下文", good: "资料全部放进 prompt，让模型自己读", cost: "不切块，不建索引" },
  { tone: "sky", art: <Cards />, name: "翻索引卡", en: "预建 RAG", good: "事先切块、建索引，提问时只取最相关的几块", cost: "模型只看到取回来的那几块" },
  { tone: "mint", art: <Trail />, name: "追线索", en: "agentic search", good: "给 agent 搜索和读文件的工具，让它一步步找", cost: "每一步去哪儿，它自己决定" }
];
function ThreeSlide() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i);
  return (
    <Frame slideId="three" eyebrow="讲解 · 三种检索架构" title="同一句话，有三种找法">
      <div className="three ways13">{WAYS.map((w, i) => { const on = open(i); return <button key={w.name} type="button" aria-pressed={on} className={`tone-${w.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}>{w.art}<b>{w.name}</b><small>{w.en}</small>{on ? <><p className="pop">{w.good}</p><p className="cost">{w.cost}</p></> : <p className="cost">它是怎么做的？点开</p>}</button>; })}</div>
      <p className={`foot-line ${show(step, 3)}`}>没有哪一种永远对，要看资料和问题长什么样</p>
    </Frame>
  );
}

/* ───────────── full ───────────── */

/** About 500 pages is 200,000 tokens in the official guidance, so 400 tokens a page. */
const PAGE_TOKENS = 400;
function FullSlide() {
  const step = useStep("full");
  const [pages, setPages] = useState(100);
  const tokens = pages * PAGE_TOKENS, fits = tokens < 200000;
  const size = tokens >= 10000 ? `${+(tokens / 10000).toFixed(1)} 万` : String(tokens);
  return (
    <Frame slideId="full" eyebrow="讲解 · 全量放进上下文" title="放得下，就整本给它">
      <div className="two full13">
        <div className={`gauge13 ${fits ? "fits" : "over"}`}>
          <div className="gauge-top"><Book /><p><b>{pages}</b> 页<small>大约 {size} token</small></p></div>
          <Slide label="拖一拖，资料有多少页？" min={10} max={1000} step={10} value={pages} onChange={setPages} ends={["10 页", "1000 页"]} />
          <div className="gauge-line"><i style={{ width: `${pages / 10}%` }} /><span>约 500 页</span></div>
          <p className="gauge-say" aria-live="polite">{fits ? "在线以内，先试试整本放进去" : "过线了，该想想另外两种"}</p>
        </div>
        <div className="points13">
          <div className={`tone-coral ${show(step, 0)}`}><Icon name="eye" /><p><b>全貌都在眼前</b>前后对照的问题，它答得了</p></div>
          <div className={`tone-sunshine ${show(step, 2)}`}><Icon name="money" /><p><b>反复问同一份，配 prompt caching</b>重复的部分读缓存，便宜很多</p></div>
          <div className={`tone-sky ${show(step, 3)}`}><Icon name="cross" /><p><b>这些时候别用</b>放不下；每次带全量太贵；塞太满，开始漏看</p></div>
        </div>
      </div>
    </Frame>
  );
}

const ContractSlide = () => (
  <CheckPage slideId="contract" title="“第 12 条和附件三，有没有冲突？”" practiceId="contract-way"
    question={inLang("这份 80 页的供货合同模板，法务天天这样问。你选哪种？", "The legal team asks this about the same 80-page template every day. Which approach do you pick?")}
    options={[
      { label: inLang("切成小块，每次取最像的三块", "Split it and retrieve the three closest chunks"), outcome: "wrong:chunk" },
      { label: inLang("让 agent 上公网找类似的合同", "Have an agent search the web for similar contracts"), outcome: "wrong:agent" },
      { label: inLang("整份放进上下文，配上缓存", "Put the whole template in context and cache it"), outcome: "correct" }
    ]}
    rightNote="两处都在眼前，才比得出来" retryNote="要比较两处，模型得同时看到哪几处？">
    <div className="deal13" aria-hidden>{Array.from({ length: 14 }, (_, i) => <i key={i} className={i === 3 ? "a" : i === 11 ? "b" : ""}>{i === 3 ? "第 12 条" : i === 11 ? "附件三" : ""}</i>)}<span>中间隔着几十页</span></div>
  </CheckPage>
);

/* ───────────── rag ───────────── */

const LINE = [
  { tone: "sunshine", icon: "doc", name: "切块", when: "事先做", t: "几十万篇文章，切成一小块一小块" },
  { tone: "sky", icon: "db", name: "建索引", when: "事先做", t: "每块算一串代表意思的数字，存起来" },
  { tone: "mint", icon: "search", name: "检索", when: "提问时", t: "问题也变成数字，找意思最近的几块" },
  { tone: "coral", icon: "chat", name: "回答", when: "提问时", t: "模型只读这几块，然后回答" }
];
function RagSlide() {
  const step = useStep("rag");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const lit = Math.max(mine, isClassroom ? (step >= 2 ? 4 : step >= 1 ? 2 : 0) : 0);
  return (
    <Frame slideId="rag" eyebrow="讲解 · 预建 RAG" title="几十万篇，先做好索引再等人来问">
      <div className="ask13"><Icon name="user" /><span>“耳机左边没声音怎么办？”</span></div>
      <div className="four line13">{LINE.map((l, i) => <button key={l.name} type="button" aria-pressed={i < lit} className={`tone-${l.tone} ${i < lit ? "on" : ""}`} onClick={() => setMine(i + 1)}><small>{l.when}</small><Icon name={l.icon} /><b>{l.name}</b><p>{i < lit ? l.t : "点开看看"}</p></button>)}</div>
      <div className="two yn13"><div className={`tone-mint ${show(step, 3)}`}><b>适合</b><p>资料大、比较稳定，问题一步就能找到，还要秒回</p></div><div className={`tone-coral ${show(step, 4)}`}><b>代价</b><p>索引要跟着更新；切块会切断上下文；没检索到的，模型看不见</p></div></div>
    </Frame>
  );
}

/* ───────────── agent ───────────── */

const TOOLS = [{ icon: "search", t: "按关键词搜" }, { icon: "box", t: "看目录" }, { icon: "doc", t: "打开文件" }];
const LOOP = ["搜一下", "看结果", "决定下一步"];
function AgentSlide() {
  const step = useStep("agent");
  const [turn, setTurn] = useState(0);
  const now = turn % 3, calls = Math.floor(turn / 3) + 1;
  return (
    <Frame slideId="agent" eyebrow="讲解 · agentic search" title="什么都不提前建，让它自己去找">
      <div className="two agent13">
        <div className="kit13"><small>给它的工具</small>{TOOLS.map((t) => <p key={t.t}><Icon name={t.icon} />{t.t}</p>)}</div>
        <div className={`loop13 ${step >= 1 ? "go" : ""}`}><div>{LOOP.map((l, i) => <span key={l} className={i === now ? "now" : ""}>{l}</span>)}</div><p>第 <b>{calls}</b> 轮调用</p><button type="button" className="run-btn" onClick={() => setTurn((t) => t + 1)}>再走一步</button></div>
      </div>
      <div className="three yn13"><div className={`tone-mint ${show(step, 2)}`}><b>适合</b><p>问题要好几步，资料天天变，像代码库和日志</p></div><div className={`tone-coral ${show(step, 3)}`}><b>代价</b><p>慢，费 token，会走进死胡同，所以要设步数上限</p></div><div className={`tone-sky ${show(step, 4)}`}><b>也能混着用</b><p>Claude Code：CLAUDE.md 整份先放进去，其余文件现找</p></div></div>
    </Frame>
  );
}

/* ───────────── pick ───────────── */

function PickSlide() {
  const step = useStep("pick");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<string, string>>({});
  const set = (k: string) => (v: string) => setMine((m) => ({ ...m, [k]: v }));
  const taught: Record<string, string> = !isClassroom ? {} : step === 1 ? { hop: "many" } : step === 2 ? { change: "fast" } : step === 3 ? { speed: "now" } : step === 4 ? { hop: "many", speed: "now" } : {};
  const v = { size: "big", change: "slow", hop: "one", speed: "wait", ...taught, ...mine };
  const w = v.hop === "many" ? 2 : v.size === "small" ? 0 : v.change === "fast" ? 2 : 1;
  const torn = w === 2 && v.speed === "now";
  const why = torn ? "可两秒多半来不及。先答已有的，后台接着查，或者把时间谈宽" : v.hop === "many" ? "下一步看哪儿，要看上一步查到了什么" : v.size === "small" ? "放得下，就整本给它，再配上缓存" : v.change === "fast" ? "索引追不上，让它直接看当前这一版" : "资料大又稳定，一步就能找到";
  const KNOBS = [
    { k: "size", t: "资料多大？", o: [["small", "几十页"], ["big", "几十万篇"]] }, { k: "change", t: "多久变一次？", o: [["slow", "偶尔更新"], ["fast", "一天几十次"]] },
    { k: "hop", t: "问题要几步？", o: [["one", "找到那一处就行"], ["many", "要一步步追"]] }, { k: "speed", t: "多快要答？", o: [["wait", "可以等几分钟"], ["now", "两秒内"]] }
  ];
  return (
    <Frame slideId="pick" eyebrow="讲解 · 怎么选" title="拨一拨，答案就变了" tone="night">
      <div className="two pick13"><div className="knobs13">{KNOBS.map((n) => <div key={n.k}><b>{n.t}</b><Pills label={n.t} value={v[n.k as keyof typeof v]} onPick={set(n.k)} options={n.o.map(([id, text]) => ({ id, text }))} /></div>)}</div>
        <div className={`result13 tone-${WAYS[w].tone} flip ${torn ? "torn" : ""}`} key={w} aria-live="polite">{WAYS[w].art}<b>{WAYS[w].name}</b><small>{WAYS[w].en}</small><p>{why}</p></div></div>
    </Frame>
  );
}

/* ───────────── chase ───────────── */

const HOPS = [{ t: "接口入口", s: "它调用了库存服务", next: "去看库存服务" }, { t: "库存服务", s: "里面有一句查询", next: "这句什么时候写的？" }, { t: "提交记录", s: "三天前，去掉了一个缓存", next: "就是它" }];
function ChaseSlide() {
  const step = useStep("chase");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [rag, setRag] = useState<boolean | null>(null);
  const n = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  const r = rag ?? (isClassroom && step >= 4);
  return (
    <Frame slideId="chase" eyebrow="老师演示" title="“下单接口，为什么偶尔超时？”" tone="night" compact>
      <div className="hops13">{HOPS.map((h, i) => <div key={h.t} className={`${i < n ? "seen" : ""} ${i === 2 && n > 2 ? "found" : ""}`}><span>{i + 1}</span>{i < n ? <><b className="pop">{h.t}</b><p>{h.s}</p><em>{h.next}</em></> : <b>？</b>}</div>)}</div>
      <div className="bar"><p>{n === 0 ? "第一步，你会去哪儿看？" : n < 3 ? "下一步去哪儿，上一步告诉你了" : "三步，追到了"}</p><button type="button" className="run-btn" onClick={() => setMine(n >= 3 ? 0 : n + 1)}>{n >= 3 ? "重新追一遍" : "往下追一步"}</button></div>
      <div className="rag13"><button type="button" className="ghost-btn" onClick={() => setRag(!r)}>{r ? "收起来" : "要是用索引卡呢？"}</button>{r && <div className="pop"><span>接口入口</span><span>接口说明文档</span><span>另一个接口的入口</span><b>三天前那次改动，没在里面</b></div>}</div>
    </Frame>
  );
}

/* ───────────── chunk ───────────── */

function ChunkSlide() {
  const step = useStep("chunk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const tag = mine ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="chunk" eyebrow="讲解 · contextual retrieval" title="剪下来的纸片，丢了名字">
      <div className="search13"><Icon name="search" /><span>X2 耳机 续航</span></div>
      <div className={`chunks13 ${tag ? "tagged" : ""}`}>
        <div className="scrap"><small>纸片 A</small><p>充电盒的指示灯，红色表示没电。</p></div>
        <div className="scrap hit">{tag && <em className="pop">来自：X2 耳机说明书，续航部分</em>}<small>纸片 B</small><p>充满一次，能用 30 小时。</p><strong>{tag ? "找到了" : "没认出来"}</strong></div>
        <div className="scrap"><small>纸片 C</small><p>X2 耳机有黑、白两种颜色。</p></div>
      </div>
      <div className="bar"><p className={tag ? "" : "miss13"}>{tag ? "补一句来历，就认得出了" : "答案就在 B，可它没写是哪款耳机"}</p><button type="button" className="run-btn" onClick={() => setMine(!tag)}>{tag ? "把说明撕掉" : "给纸片补一句来历"}</button></div>
      <div className={`who13 ${show(step, 3)}`}><span>整份文档</span><i>+</i><span>这一块</span><i>→</i><b>Claude 写一小段说明</b><small>50 到 100 token，建索引时写一次</small></div>
      <div className={`stat13 ${show(step, 4)}`}><span>该找的没找到</span><i><em style={{ width: "100%" }}>原来 5.7%</em></i><i><em className="good" style={{ width: "65%" }}>加说明 3.7%</em></i></div>
    </Frame>
  );
}

/* ───────────── mix ───────────── */

const ASKS = [
  { id: "mean", q: "耳机没声音", sem: { ok: true, hits: ["无音频输出的排查步骤", "左右声道不平衡怎么办"], say: "字不一样，意思对上了" }, key: { ok: false, hits: ["耳机保修说明", "耳机颜色对照表"], say: "只对上了“耳机”两个字" } },
  { id: "code", q: "错误代码 TS-999", sem: { ok: false, hits: ["错误代码怎么看", "常见错误代码一览"], say: "都讲错误代码，就是没有这一个" }, key: { ok: true, hits: ["TS-999 的处理办法"], say: "一个字不差，直接命中" } }
];
const RATES = [["原来", "5.7%", 100], ["加上下文说明", "3.7%", 65], ["再加关键词检索", "2.9%", 51], ["再加 reranking", "1.9%", 33]] as const;
function MixSlide() {
  const step = useStep("mix");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const a = ASKS.find((x) => x.id === (mine ?? (isClassroom && step >= 1 ? "code" : "mean")))!;
  return (
    <Frame slideId="mix" eyebrow="讲解 · 混合检索" title="意思和字面，两种搜法一起用" compact>
      <Pills label="客户搜什么" value={a.id} onPick={setMine} options={ASKS.map((x) => ({ id: x.id, text: `客户搜：${x.q}` }))} />
      <div className="two mix13">{([["语义检索", "看意思", a.sem, "sky"], ["关键词检索", "看字面，常用 BM25 排序", a.key, "sunshine"]] as const).map(([n, how, r, tone]) => <div key={n + a.id} className={`tone-${tone} ${r.ok ? "ok" : "no"} pop`}><b>{n}<small>{how}</small></b>{r.hits.map((h) => <p key={h}>{h}</p>)}<em>{r.say}</em></div>)}</div>
      <div className={`rates13 ${show(step, 3)}`}><small>该找到却没进前 20 的比例，官方在自己的资料上测的</small>{RATES.map(([n, v, w], i) => <div key={n}><span>{n}</span><i><em className={i === 3 ? "best" : ""} style={{ width: `${w}%` }} /></i><b>{v}</b></div>)}</div>
    </Frame>
  );
}

const RefundSlide = () => (
  <CheckPage slideId="refund" title="问的是 Pro 版，回来的是标准版" practiceId="refund-fix"
    question={inLang("“Pro 版耳机怎么退？”老是拿回标准版的段落。先改哪里？", "Questions about Pro returns keep returning the Standard passage. What do you fix first?")}
    options={[
      { label: inLang("给每块补上它属于哪个版本，再加关键词检索", "Add which plan each chunk belongs to, plus keyword search"), outcome: "correct" },
      { label: inLang("多拿几块，从 5 块改成 50 块", "Return 50 chunks instead of 5"), outcome: "wrong:more" },
      { label: inLang("换一个更大的模型来回答", "Use a larger model to answer"), outcome: "wrong:model" }
    ]}
    rightNote="版本名补回来，两段就分得清了" retryNote="两段放在一起看，少了哪个词？">
    <div className="plans13">{["标准版", "Pro 版"].map((t) => <div key={t}><b>{t} · 退货</b><i aria-hidden>✂</i><p>收到后可以申请退货。请在订单页提交，审核后寄回。</p></div>)}</div>
  </CheckPage>
);

/* ───────────── fallback ───────────── */

const NETS = [
  { tone: "coral", icon: "gate", name: "低于线，不硬答", t: "直说没找到，或者请用户补充信息", at: 1 },
  { tone: "sunshine", icon: "search", name: "换一种搜法", t: "语义漏了的，让关键词补", at: 2 },
  { tone: "mint", icon: "tool", name: "让 agent 再查一次", t: "给它搜索工具，也给步数上限", at: 2 },
  { tone: "sky", icon: "team", name: "转给人", t: "连同已经查到的，一起交过去", at: 3 }
];
const LEVEL = { low: "线太低：不像的也拿来答，又开始硬答", ok: "用真实问题试出来的线：该答的答，该停的停", high: "线太高：明明有资料，也老说没找到" };
function FallbackSlide() {
  const step = useStep("fallback");
  const [level, setLevel] = useState<keyof typeof LEVEL>("ok");
  return (
    <Frame slideId="fallback" eyebrow="讲解 · 兜底" title="没找到的时候，下一步去哪儿？" tone="night">
      <div className="four nets13">{NETS.map((n, i) => <div key={n.name} className={`tone-${n.tone} ${step >= n.at ? "on" : ""}`}><span>{i + 1}</span><Icon name={n.icon} /><b>{n.name}</b><p>{n.t}</p></div>)}</div>
      <div className={`level13 ${show(step, 3)}`}><b>这条线放多高？</b><Pills label="相关度的线" value={level} onPick={setLevel} options={[{ id: "low", text: "低一点" }, { id: "ok", text: "实测定" }, { id: "high", text: "高一点" }]} /><p aria-live="polite">{LEVEL[level]}</p></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="没有一段像，怎么办？" practiceId="no-hit"
    question={inLang("检索相关度都很低，系统该怎么答？", "Every retrieved passage scores low. What should the system say?")}
    options={[
      { label: inLang("用最像的那一段来答", "Answer from the closest passage"), outcome: "wrong:best" },
      { label: inLang("直说没找到，请核对药名", "Say nothing was found and ask to check the name"), outcome: "correct" },
      { label: inLang("让模型凭常识说个剂量", "Let the model give a dose from memory"), outcome: "wrong:guess" }
    ]}
    rightNote="对，没找到就说没找到" retryNote="手里一份像样的资料都没有，能说剂量吗？">
    <div className="scores13"><small>查：某种药的成人剂量</small>{[["另一种药的说明", 22], ["药房营业时间", 14], ["用药登记表", 9]].map(([t, v]) => <div key={t}><b>{t}</b><i><em style={{ width: `${v}%` }} /></i></div>)}<p>及格线在这儿 <span aria-hidden>↑</span></p></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const SETS = [
  { tone: "sky", title: "客服知识库", facts: ["30 万篇，每周更新几百篇", "客户等着，两秒内要答"], pick: "预建 RAG", why: "大、比较稳定、一步就能找到。片段离开标题认不出产品，所以每块加说明", back: "混合检索；低于线就请用户补充，或转人工" },
  { tone: "mint", title: "公司代码库", facts: ["每天几十次提交", "“下单接口为什么偶尔超时？”"], pick: "agentic search", why: "变得快，问题还要顺着调用一步步追", back: "步数有上限；到了就交出已有线索" },
  { tone: "coral", title: "公司政策", facts: ["20 份，约 100 页，约 4 万 token", "员工的问题常要对照两三份"], pick: "全量放进上下文", why: "离 20 万 token 还远，放得下，再配上 prompt caching", back: "system prompt 写明：没写的不猜，请去问财务" }
];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="三张单子，都定下来" compact>
      <div className="three sets13">{SETS.map((s, i) => <button key={s.title} type="button" aria-pressed={on(i)} className={`tone-${s.tone} ${on(i) ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><b>{s.title}</b><ul>{s.facts.map((f) => <li key={f}>{f}</li>)}</ul>{on(i) ? <div className="pop"><strong>{s.pick}</strong><p><em>为什么</em>{s.why}</p><p><em>兜底</em>{s.back}</p></div> : <div className="guess">你会选哪种？<small>想好了再点开</small></div>}</button>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>会在哪儿出错，兜底就放在哪儿</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const WAY = ["整本端上来", "翻索引卡", "追线索"];
const CASES: Case[] = [
  { id: "drug", icon: "shield", tone: "coral", title: "医院十年的药品说明书", facts: ["几万份，很少更新", "医生要马上查到用法用量"], why: "又大又稳定，一步就能找到。每块都要写清是哪种药，免得张冠李戴。",
    asks: [{ id: "way", text: "怎么找？", options: WAY, answer: 1, wrong: "way" }, { id: "why", text: "建索引时，最该补什么？", options: ["每块写清是哪种药", "每块切得更碎"], answer: 0, wrong: "why" }, { id: "back", text: "没找到怎么办？", options: ["凭印象给个剂量", "说没找到，请核对药名"], answer: 1, wrong: "back" }] },
  { id: "post", icon: "flag", tone: "sunshine", title: "200 份事故复盘", facts: ["每份几页，隔几周多一份", "“以前有没有类似的，怎么解决的？”", "复盘里常链到当时的改动和日志"], why: "先找到像的，再顺着链接去看当时改了什么，一次检索走不到头。",
    asks: [{ id: "way", text: "怎么找？", options: WAY, answer: 2, wrong: "way" }, { id: "why", text: "为什么？", options: ["要比对，还要顺着往下看", "因为文件名比较长"], answer: 0, wrong: "why" }, { id: "back", text: "追不到头怎么办？", options: ["一直找，直到找到", "到步数上限，交出已有线索"], answer: 1, wrong: "back" }] },
  { id: "faq", icon: "chat", tone: "mint", title: "15 页的产品 FAQ", facts: ["一个月改一两次", "客户反复来问"], why: "十五页，整份放进去就好，反复问就配上缓存，不用建索引。",
    asks: [{ id: "way", text: "怎么找？", options: WAY, answer: 0, wrong: "way" }, { id: "why", text: "反复问，成本怎么办？", options: ["配上 prompt caching", "每次只给一半"], answer: 0, wrong: "why" }, { id: "back", text: "FAQ 里没写的呢？", options: ["说这里没写，转给人", "猜一个差不多的"], answer: 0, wrong: "back" }] }
];
const PracticeSlide = () => <Frame slideId="practice" eyebrow="你来做" title="三套资料，怎么找？" compact><CaseBoard practiceId="pick-search" cases={CASES} unit="套" doneText="三套都定好了" /></Frame>;

/* ───────────── story ───────────── */

const MARKS = [{ tone: "coral", k: "多大", t: "20 份政策，约 4 万 token" }, { tone: "sunshine", k: "多久变", t: "一年改一两次" }, { tone: "sky", k: "要几步", t: "一个问题，常要对照两三份" }];
function StorySlide() {
  const step = useStep("story");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 1);
  const all = [0, 1, 2].every((i) => mine.includes(i)) || (isClassroom && step >= 2);
  return (
    <Frame slideId="story" eyebrow="讲解 · 选错架构" title="调了两个月，还是答不全">
      <div className="stem13">{MARKS.map((m, i) => <button key={m.k} type="button" aria-pressed={on(i)} className={`tone-${m.tone} ${on(i) ? "on" : ""}`} onClick={() => setMine((x) => [...x, i])}><em>{on(i) ? m.k : "点它，圈出来"}</em>{m.t}</button>)}</div>
      <div className="two end13"><div className={all ? "cut" : ""}><Cards /><p>切块，建库，调参数<br /><b>每次只捞到一部分</b></p></div><div className={all ? "win" : "dim"}><Book /><p>{all ? <>全放进去，配上缓存<br /><b>几份一起看得到</b></> : "先圈上面三样，再看这边"}</p></div></div>
      <p className={`foot-line ${show(step, 3)}`}>几十万篇，还得靠 RAG。先看资料，再动手</p>
    </Frame>
  );
}

/* ───────────── both ───────────── */

const CELLS = [
  { id: "a", tone: "mint", name: "找对了，也答对了", fix: "这才算过关" },
  { id: "b", tone: "sunshine", name: "找对了，却答错", fix: "去改 prompt，看看材料是怎么给它的" },
  { id: "c", tone: "coral", name: "没找对，却答得很像样", fix: "最危险：它拿常识补的。查每句话有没有出处" },
  { id: "d", tone: "sky", name: "没找对，它说没找到", fix: "兜底起作用了，接着去修检索" }
];
function BothSlide() {
  const step = useStep("both");
  const [now, pick] = useFocus(step, [0, 1, 2, 0][Math.min(at(step, 0), 3)]);
  return (
    <Frame slideId="both" eyebrow="讲解 · 怎么评估" title="找到了什么，答了什么，分开看">
      <div className="two both13"><div className="grid13">{CELLS.map((c, i) => <button key={c.id} type="button" aria-pressed={i === now} className={`tone-${c.tone} ${i === now ? "on" : ""}`} onClick={() => pick(i)}>{c.name}</button>)}</div>
        <div className={`fix13 tone-${CELLS[now].tone} pop`} key={now} aria-live="polite"><small>{CELLS[now].name}</small><b>{CELLS[now].fix}</b></div></div>
      <div className={`two nums13 ${show(step, 3)}`}><p><b>检索这一段</b>该找的，找到了没有</p><p><b>回答这一段</b>答得对不对，有没有依据</p></div>
    </Frame>
  );
}

/* ───────────── exam ───────────── */

const STEM = [
  { t: "A parts catalogue holds " }, { t: "90,000 sheets", k: "多大", tone: "coral" }, { t: " and is " }, { t: "revised every quarter", k: "多久变", tone: "sunshine" },
  { t: ". Technicians need " }, { t: "one value at a time", k: "要几步", tone: "sky" }, { t: ", standing at the machine." }
];
const CUES = [
  { at: 1, q: "小而稳定，要前后对照", a: "全量放进上下文" }, { at: 1, q: "大而稳定，找一处，要快", a: "预建 RAG" }, { at: 1, q: "变得快，要一步步追", a: "agentic search" },
  { at: 2, q: "建好了 RAG，却老找不到", a: "contextual retrieval" }, { at: 3, q: "检索失败了怎么办", a: "兜底，不硬答" }
];
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[]>([]);
  const on = (k?: string) => !!k && (mine.includes(k) || (isClassroom && step >= 1));
  return (
    <Frame slideId="exam" eyebrow="讲解 · 考场上怎么读" title="先圈三样，再看选项" compact>
      <p className="read13" data-clip>{STEM.map((x) => x.k ? <button key={x.t} type="button" aria-pressed={on(x.k)} className={`tone-${x.tone} ${on(x.k) ? "on" : ""}`} onClick={() => setMine((m) => [...m, x.k!])}>{x.t}{on(x.k) && <em>{x.k}</em>}</button> : <span key={x.t}>{x.t}</span>)}</p>
      <div className="cues13">{CUES.map((c) => <div key={c.q} className={show(step, c.at)}><span>{c.q}</span><b>{c.a}</b></div>)}</div>
      <p className={`foot-line ${show(step, 4)}`}>题目没说需要的复杂，就别替它加</p>
    </Frame>
  );
}

/* ───────────── walk ───────────── */

const OPTS = [
  { k: "A", t: "Place the full catalogue in context and cache it", at: 1, no: "九万张放不下，缓存只省钱" },
  { k: "B", t: "Let an agent browse the catalogue until it finds the sheet", at: 2, no: "一步能找到，人还站着等" },
  { k: "C", t: "A prebuilt index with chunk context and hybrid search, and a clear “not found” reply", at: 4, no: "" },
  { k: "D", t: "A prebuilt index, and let the model fill in values it cannot find", at: 3, no: "数值不能让模型自己补" }
];
function WalkSlide() {
  const step = useStep("walk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[]>([]);
  const on = (o: (typeof OPTS)[number]) => mine.includes(o.k) || (isClassroom && step >= o.at);
  return (
    <Frame slideId="walk" eyebrow="讲解 · 英文题走一遍" title="四个选项，一个一个排" compact>
      <p className="stem-walk" data-clip>{STEM.map((x) => <span key={x.t} className={x.k ? `tone-${x.tone} key` : ""}>{x.t}</span>)} Which retrieval design fits best?</p>
      <div className="walk13">{OPTS.map((o) => { const open = on(o), ok = open && !o.no; return <button key={o.k} type="button" aria-pressed={open} className={open ? (ok ? "ok" : "out") : ""} onClick={() => setMine((m) => [...m, o.k])}><b>{o.k}</b><span>{o.t}</span><em>{open ? (ok ? "三处都对得上" : o.no) : "点开看为什么"}</em></button>; })}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="先看资料和问题，再选架构" today="挑一套手边的资料，写下多大、多久变、问题要几步，再选一种"
    cards={[{ tone: "coral", name: "小，要前后对照", text: "整份放进上下文，反复问就配缓存", icon: "doc" }, { tone: "sky", name: "大，稳定，要快", text: "预建 RAG，加说明，留兜底", icon: "search" }, { tone: "mint", name: "变得快，要一步步追", text: "agentic search，设步数上限", icon: "flag" }]}
    links={[{ href: "https://www.anthropic.com/engineering/contextual-retrieval", title: "Introducing Contextual Retrieval", note: "官方文章 · 看讲“直接用更长 prompt”的那一小节" }, { href: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents", title: "Effective context engineering for AI agents", note: "官方文章 · 看讲 agentic search 的那一节" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ThreeSlide key="three" />, <FullSlide key="full" />, <ContractSlide key="contract" />, <RagSlide key="rag" />, <AgentSlide key="agent" />, <ChaseSlide key="chase" />, <PickSlide key="pick" />,
  <ChunkSlide key="chunk" />, <MixSlide key="mix" />, <RefundSlide key="refund" />, <FallbackSlide key="fallback" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, <PracticeSlide key="practice" />,
  <StorySlide key="story" />, <BothSlide key="both" />, <ExamSlide key="exam" />, <WalkSlide key="walk" />, <QuizPage key="quiz" title="圈完三样，再选" />, <WrapSlide key="wrap" />
];
