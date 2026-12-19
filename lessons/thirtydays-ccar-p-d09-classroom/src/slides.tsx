import { type CSSProperties, useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 9 · 上下文怎么排. One slide per narration section, same ids and order.
// One request all day long: 20 tools 6,000 · rules 2,700 · knowledge base 50,000 · promo 300 · member 200 · history 4,000 · question 100 = 63,300.

const N = (n: number) => n.toLocaleString("en-US");
const fmt = (v: number) => String(Math.round(v * 100) / 100);
const TOT = 63300;
const PRE = 58700;

type Blk = { id: string; name: string; k: number; w: number; h: number; stable: boolean; freq: string };
const B: Record<string, Blk> = {
  tools: { id: "tools", name: "20 个工具", k: 6000, w: 2, h: 3, stable: true, freq: "几周才改一次" },
  rules: { id: "rules", name: "system 规则", k: 2700, w: 2, h: 2, stable: true, freq: "偶尔改" },
  kb: { id: "kb", name: "商品知识库", k: 50000, w: 5, h: 7, stable: true, freq: "每周更新" },
  promo: { id: "promo", name: "今日促销", k: 300, w: 1, h: 1, stable: false, freq: "每天换" },
  member: { id: "member", name: "会员信息", k: 200, w: 1, h: 1, stable: false, freq: "每位客户不同" },
  hist: { id: "hist", name: "对话历史", k: 4000, w: 2, h: 3, stable: false, freq: "每一轮都变长" },
  q: { id: "q", name: "本轮问题", k: 100, w: 1, h: 1, stable: false, freq: "每次都不同" }
};
const ORDER = ["tools", "rules", "kb", "promo", "member", "hist", "q"];
const CUM = ORDER.map((_, i) => ORDER.slice(0, i + 1).reduce((s, id) => s + B[id].k, 0));
const SHORT: Record<string, string> = { tools: "工具", rules: "规则", kb: "知识库", promo: "促销", member: "会员", hist: "历史", q: "问题" };

type CarState = "hit" | "miss" | "new" | "tail";
type Car = { id: string; w: number; state: CarState; k?: number; bp?: boolean };
/** A request drawn as a train of cars; green ones are read from the cache. */
function Train({ cars }: { cars: Car[] }) {
  return (
    <div className="train9">
      {cars.map((c) => (
        <div key={c.id} className={`car9 ${c.state}`} style={{ "--w9": c.w } as CSSProperties}>
          <b>{SHORT[c.id]}</b>{c.k !== undefined && <small>{N(c.k)}</small>}{c.bp && <i className="bp9" data-clip>断点</i>}
        </div>
      ))}
    </div>
  );
}

const WelcomeSlide = () => (
  <Cover title={<>开了缓存，<br />账单没降</>} lead="下课的时候，你能把一份乱掉的请求重新排好，再算出到底省了多少。" chips={["拖着排顺序", "找会变的那一行"]}
    orbit={[{ text: "前缀" }, { text: "断点" }, { text: "写入" }, { text: "读取" }, { text: "命中率" }, { text: "Skill" }]}>
    <div className="cover-train"><div className="t0"><i /><i /><i /><i /></div><p>时间放车头</p><div className="t1"><i /><i /><i /><i /></div><p>时间挪到车尾</p></div>
  </Cover>
);

/* ───────────── blocks ───────────── */

function BlocksSlide() {
  const step = useStep("blocks");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[]>([]);
  const all = isClassroom && step >= 2;
  return (
    <Frame slideId="blocks" eyebrow="讲解 · 先拆开" title="多大？多久变一次？">
      <div className="blocks9">
        {ORDER.map((id) => {
          const b = B[id];
          const on = all || mine.includes(id);
          return (
            <button key={id} type="button" aria-pressed={on} className={on ? (b.stable ? "still" : "moves") : ""} onClick={() => setMine((m) => [...m, id])}>
              <span style={{ "--h9": b.h } as CSSProperties} aria-hidden /><b>{b.name}</b><em>{N(b.k)}</em><small>{on ? b.freq : "点一下"}</small>
            </button>
          );
        })}
      </div>
      <p className={`foot-line ${show(step, 3)}`}>绿色的又大又稳，一共 58,700，缓存就瞄准它们</p>
    </Frame>
  );
}

/* ───────────── prefix ───────────── */

const CHANGES = [{ id: 0, text: "都没变", first: -1 }, { id: 1, text: "工具改了个描述", first: 0 }, { id: 2, text: "system 第一行变了", first: 1 }, { id: 3, text: "知识库更新了", first: 2 }, { id: 4, text: "只有新问题", first: 6 }];
function PrefixSlide() {
  const step = useStep("prefix");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [0, 0, 2, 1][Math.min(step, 3)] : 0);
  const first = CHANGES[now].first;
  const cached = first >= 0 && first <= 2;
  const hit = cached ? CUM[first] - B[ORDER[first]].k : PRE;
  const cars: Car[] = ORDER.map((id, i) => {
    const state: CarState = i > 2 ? (i === first ? "new" : "tail") : !cached || i < first ? "hit" : i === first ? "new" : "miss";
    return { id, w: B[id].w, state, k: B[id].k, bp: i === 2 };
  });
  return (
    <Frame slideId="prefix" eyebrow="讲解 · 缓存怎么比" title="从第一个字开始，一节一节比">
      <p className="row9">这一次请求，和上一次相比，变了什么？</p>
      <Pills label="变了什么" value={now} onPick={pick} options={CHANGES} />
      <Train cars={cars} />
      <div className="bar"><p aria-live="polite">能从缓存读到 <strong>{N(hit)}</strong> / {N(TOT)} token，约 {Math.round((hit / TOT) * 100)}%</p></div>
      <p className="legend9"><i className="k hit" />读得到<i className="k miss" />被连累，要重新写<i className="k new" />变了的那块<i className="k tail" />断点之后，本来就不存</p>
    </Frame>
  );
}

/* ───────────── price ───────────── */

function PriceSlide() {
  const step = useStep("price");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? [1, 1, 1, 10, 6][Math.min(step, 4)] : 5);
  const rows = [{ name: "不缓存", v: n, cls: "" }, { name: "5 分钟版", v: 1.25 + 0.1 * (n - 1), cls: "" }, { name: "1 小时版", v: 2 + 0.1 * (n - 1), cls: "" }];
  const best = rows.reduce((a, r) => (r.v < a.v ? r : a));
  const scale = Math.max(n, 2);
  const say = n === 1 ? "只用 1 次：不缓存最省，写入费白付了" : n === 2 ? "用 2 次：5 分钟版开始省，1 小时版还没回本" : `用 ${n} 次：5 分钟版最省，1 小时版也已回本`;
  return (
    <Frame slideId="price" eyebrow="讲解 · 写入和读取" title="同一块内容，用几次才划算？">
      <div className="price-box9">
        <Slide label={`这块内容被用了 ${n} 次`} min={1} max={10} value={n} onChange={setMine} ends={["1 次", "10 次"]} />
        <div className="rows9">
          {rows.map((r) => (
            <div key={r.name} className={r === best ? "best" : ""}><span>{r.name}</span><i><em style={{ width: `${(r.v / scale) * 100}%` }} /></i><b>{fmt(r.v)}</b></div>
          ))}
        </div>
        <p className="foot-line" aria-live="polite">{say}</p>
        <p className="unit9">总价，用一次这块内容的普通价当 1</p>
      </div>
    </Frame>
  );
}

/* ───────────── hunt ───────────── */

const DUMP = [
  { t: "工具（共 20 个）：查订单、退款、查物流……", bad: "每次取出的顺序都不同", fix: "固定顺序，按名字排" },
  { t: "system：现在是 2026-03-04 14:03:27", bad: "时间精确到秒，每次都变", fix: "去掉，或挪到断点之后" },
  { t: "system：你是电商客服助手，先查订单再回答……" },
  { t: "知识库摘要（生成于 14:03:25）", bad: "内容没变，生成时间每次都变", fix: "摘要里不带时间" },
  { t: "退货：签收后 7 天内可以申请……" },
  { t: "本轮问题：这笔退款什么时候到？" }
];
function HuntSlide() {
  const step = useStep("hunt");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const told = isClassroom ? [1, 0, 3].slice(0, Math.max(0, Math.min(step, 3))) : [];
  const open = [...new Set([...mine, ...told])];
  const hit = !open.includes(0) ? 0 : !open.includes(1) ? 6000 : !open.includes(3) ? 8700 : PRE;
  const pct = Math.round((hit / TOT) * 100);
  const found = [0, 1, 3].filter((i) => open.includes(i)).length;
  return (
    <Frame slideId="hunt" eyebrow="讲解 · 查命中率" title="哪几行，每次都在变？" tone="night">
      <div className="two hunt9">
        <div className="dump9">
          {DUMP.map((d, i) => {
            const on = open.includes(i);
            return (
              <button key={d.t} type="button" aria-pressed={on} className={on ? (d.bad ? "bad" : "fine") : ""} onClick={() => setMine((m) => [...m, i])}>
                <code>{d.t}</code>{on && <small>{d.bad ? `${d.bad}。修法：${d.fix}` : "这行不用动"}</small>}
              </button>
            );
          })}
        </div>
        <div className="rate9">
          <svg viewBox="0 0 200 120" aria-hidden><path d="M20 105A80 80 0 0 1 180 105" className="arc0" /><path d="M20 105A80 80 0 0 1 180 105" className="arc1" pathLength="100" strokeDasharray={`${pct} 100`} /></svg>
          <b aria-live="polite">命中率 {pct}%</b>
          <p>读到 {N(hit)} / {N(TOT)}，修好 {found} / 3 处</p>
          <p className={`note9 ${show(step, 4)}`}>要从最前面修起，后面的才算数</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── usage ───────────── */

const USAGE = [
  { id: 0, text: "改好以后", write: 0, read: PRE, input: 4600, say: "前面全读到了，只有断点之后的按全价付" },
  { id: 1, text: "一直在重写", write: PRE, read: 0, input: 4600, say: "每次都在写、从不读：前缀在变，或断点放在会变的块上" },
  { id: 2, text: "读到一半停了", write: 50000, read: 8700, input: 4600, say: "只读到规则那层：变化出在知识库，比如摘要带着时间" },
  { id: 3, text: "两个都是零", write: 0, read: 0, input: 800, say: "根本没进缓存：内容太短，没到最低长度，也不报错" }
];
function UsageSlide() {
  const step = useStep("usage");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [0, 0, 1, 3][Math.min(step, 3)] : 0);
  const u = USAGE[now];
  const total = u.write + u.read + u.input;
  return (
    <Frame slideId="usage" eyebrow="讲解 · 看数字" title="响应里的三个数">
      <Pills label="四种情况" value={now} onPick={pick} options={USAGE} />
      <div className="nums9">
        <div className="w"><small>新写入缓存</small><code>cache_creation_input_tokens</code><b>{N(u.write)}</b></div>
        <div className="r"><small>从缓存读到</small><code>cache_read_input_tokens</code><b>{N(u.read)}</b></div>
        <div className="i"><small>没进缓存的输入</small><code>input_tokens</code><b>{N(u.input)}</b></div>
      </div>
      <div className="bar"><p aria-live="polite">{u.say}</p></div>
      <p className="unit9">三个数相加，才是这次请求的输入总量：{N(total)}。读到的占 {Math.round((u.read / total) * 100)}%</p>
    </Frame>
  );
}

/* ───────────── check · reading usage ───────────── */

const CheckSlide = () => (
  <CheckPage title="十次 usage，一模一样" practiceId="usage-read"
    question={inLang("十次请求的 usage 每次都一样，说明什么？", "Every one of ten requests shows the same usage. What does that tell you?")}
    options={[
      { label: inLang("内容太短，没有被缓存", "The content is too short to be cached"), outcome: "wrong:short" },
      { label: inLang("前缀每次都在变，每次只是写入", "The prefix changes every time, so each request only writes"), outcome: "correct" },
      { label: inLang("缓存已生效，只是还在预热", "Caching works, it is just warming up"), outcome: "wrong:fine" }
    ]}
    rightNote="对，读到是零，就是一次都没命中" retryNote="先看读到那一栏，它是零代表什么？">
    <div className="nums9 stack3"><div className="w"><small>写入</small><b>58,700</b></div><div className="r"><small>读到</small><b>0</b></div><div className="i"><small>没进缓存</small><b>4,600</b></div></div>
    <p className="quote">第 1 次到第 10 次，每次都是这三个数</p>
  </CheckPage>
);

/* ───────────── spot · where the breakpoint goes ───────────── */

const spotCost = (i: number) => (i <= 2 ? CUM[i] * 0.1 + (TOT - CUM[i]) : CUM[i] * 1.25 + (TOT - CUM[i]));
function SpotSlide() {
  const step = useStep("spot");
  const { isClassroom } = useLesson();
  const [at, pick] = useFocus(step, isClassroom ? [2, 6, 2, 2, 6][Math.min(step, 4)] : 2);
  const c = spotCost(at);
  const pct = Math.round(Math.abs(1 - c / TOT) * 100);
  const hits = at <= 2;
  return (
    <Frame slideId="spot" eyebrow="讲解 · 断点放哪" title="放在最后一块不变的内容上" compact>
      <div className="spot9">
        <ol className="rowsp9">
          {ORDER.map((id, i) => (
            <li key={id} className={i <= at ? (hits ? "hit" : "put") : ""}>
              <span className="block9">{B[id].name}<small>{N(B[id].k)}</small></span>
              <button type="button" className={`slit9 ${at === i ? "on" : ""}`} aria-label={`在“${B[id].name}”后面放断点`} onClick={() => pick(i)}>{at === i ? "断点" : "＋"}</button>
            </li>
          ))}
        </ol>
        <div className={`cost9 ${hits ? "ok" : "bad"}`} aria-live="polite">
          <small>明天，另一位客户来问，下一次请求要付</small>
          <b>{N(c)}</b>
          <p>{hits ? `前面 ${N(CUM[at])} 命中，按读取价付` : `前面 ${N(CUM[at])} 每次都对不上，按写入价付，一次都读不到`}</p>
          <p className="verdict9">{hits ? `比不缓存省 ${pct}%` : `比不缓存（63,300）还贵 ${pct}%`}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── layers ───────────── */

const EVENTS = [{ id: 0, text: "什么都没变" }, { id: 1, text: "知识库更新了" }, { id: 2, text: "工具改了" }, { id: 3, text: "同一位客户聊下一轮" }];
const LAYERS = [{ name: "工具 + 规则", k: 8700, own: "几个月不变" }, { name: "商品知识库", k: 50000, own: "每周更新" }, { name: "对话历史", k: 4000, own: "只往后长" }];
function LayersSlide() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [0, 1, 3, 3][Math.min(step, 3)] : 0);
  const hit = [[1, 1, 1], [1, 0, 0], [0, 0, 0], [1, 1, 1]][now];
  return (
    <Frame slideId="layers" eyebrow="讲解 · 分层放断点" title="三个断点，各管一层">
      <div className="books9">
        {LAYERS.map((l, i) => (
          <div key={l.name} className={`book9 ${hit[i] ? "hit" : "miss"}`}><i className="tag9" data-clip>断点</i><b>{l.name}</b><small>{N(l.k)} · {l.own}</small><em>{hit[i] ? "命中" : "重新写"}</em></div>
        ))}
        <div className="book9 tail"><b>促销、会员、问题</b><small>每次都不同</small><em>不存</em></div>
      </div>
      <Pills label="发生了什么" value={now} onPick={pick} options={EVENTS} />
      <p className="foot-line" aria-live="polite">{["三层都命中", "规则那层照样命中，知识库和历史重新写，比单层省下约一万", "工具一改，三层全部重新写", "三层都读得到，只有新的一问一答要写"][now]}</p>
    </Frame>
  );
}

/* ───────────── split · promo and member ───────────── */

function SplitSlide() {
  const step = useStep("split");
  const { isClassroom } = useLesson();
  const spoken = isClassroom ? [0, 0, 1, 1, 1][Math.min(step, 4)] : 0;
  const [promo, setPromo] = useFocus(step, spoken);
  const [member, setMember] = useFocus(step, spoken);
  return (
    <Frame slideId="split" eyebrow="讲解 · 拆出去" title="会变的，拆到断点后面">
      <div className="two split9">
        <div className={`tile ${promo ? "tone-mint" : "tone-coral"}`}>
          <b>今天的促销，放哪？</b>
          <Pills label="促销放哪" value={promo} onPick={setPromo} options={[{ id: 0, text: "写在 system 里" }, { id: 1, text: "拆到断点后面" }]} />
          <p className="res9" aria-live="polite">{promo ? "促销一换，只多读 300，知识库照样命中" : "促销一换，规则变了，50,000 的知识库跟着重写"}</p>
        </div>
        <div className={`tile ${member ? "tone-mint" : "tone-coral"}`}>
          <b>会员信息，放哪？</b>
          <Pills label="会员放哪" value={member} onPick={setMember} options={[{ id: 0, text: "放在知识库前面" }, { id: 1, text: "放在知识库后面" }]} />
          <div className="chips9" aria-hidden>{"ABCDEFGHIJ".split("").map((l) => <i key={l}>{member ? "共" : l}</i>)}</div>
          <p className="res9" aria-live="polite">{member ? "10 位客户，共用 1 份前缀" : "10 位客户，10 条不同的前缀"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── demo · drag the order ───────────── */

const START = ["member", "promo", "hist", "rules", "q", "kb"];
const GOOD = ["rules", "kb", "promo", "member", "hist", "q"];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[] | null>(null);
  const order = mine ?? (isClassroom && step >= 2 ? GOOD : START);
  const list = ["tools", ...order];
  const run = list.findIndex((id) => !B[id].stable);
  const stop = run < 0 ? list.length : run;
  const hit = list.slice(0, stop).reduce((s, id) => s + B[id].k, 0);
  const move = (i: number, d: number) => { const o = [...order]; [o[i], o[i + d]] = [o[i + d], o[i]]; setMine(o); };
  return (
    <Frame slideId="demo" eyebrow="老师演示 · 动手排" title="把会变的往后挪" compact>
      <div className="demo9">
        <ol className="rowsd9">
          <li className="hit lock"><Icon name="lock" /><span><b>{B.tools.name}</b><small>{N(B.tools.k)} · 接口固定排最前</small></span></li>
          {order.map((id, i) => {
            const idx = i + 1;
            return (
              <li key={id} className={idx < stop ? "hit" : idx === stop ? "new" : "miss"}>
                <span><b>{B[id].name}</b><small>{N(B[id].k)} · {B[id].freq}</small></span>
                {idx === stop - 1 && stop > 1 && <i className="bp9" data-clip>断点</i>}
                <span className="mv9"><button type="button" aria-label={`把“${B[id].name}”往前挪`} disabled={i === 0} onClick={() => move(i, -1)}>▲</button><button type="button" aria-label={`把“${B[id].name}”往后挪`} disabled={i === order.length - 1} onClick={() => move(i, 1)}>▼</button></span>
              </li>
            );
          })}
        </ol>
        <div className="meter-box9">
          <small>下一次请求，能命中</small>
          <b>{N(hit)}</b>
          <i><em style={{ width: `${(hit / TOT) * 100}%` }} /></i>
          <p aria-live="polite">{hit === PRE ? "排好了：前面的 58,700 全是稳的，后面按全价付" : `第一个会变的是“${B[list[stop]].name}”，它和它后面的都不算`}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── money ───────────── */

function MoneySlide() {
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? 10;
  const none = TOT * n, wrong = (PRE * 1.25 + 4600) * n, first = PRE * 1.25 + 4600, later = PRE * 0.1 + 4600;
  const right = first + (n - 1) * later;
  const scale = Math.max(none, wrong, right);
  const rows = [
    { name: "不缓存", v: none, sub: `每次 ${N(TOT)}` },
    { name: "排错：前缀每次都变", v: wrong, sub: `每次 ${N(first)}，全在写入` },
    { name: "排对", v: right, sub: `第 1 次 ${N(first)}，之后每次 ${N(later)}` }
  ];
  return (
    <Frame slideId="money" eyebrow="讲解 · 算账" title={`${n} 位客户，三种排法的总价`}>
      <div className="price-box9">
        <Slide label={`${n} 次请求`} min={1} max={12} value={n} onChange={setMine} ends={["1 次", "12 次"]} />
        <div className="rows9 money9">
          {rows.map((r, i) => (
            <div key={r.name} className={i === 2 ? "best" : ""}><span>{r.name}<small>{r.sub}</small></span><i><em style={{ width: `${(r.v / scale) * 100}%` }} /></i><b>{N(Math.round(r.v))}</b></div>
          ))}
        </div>
        <p className="foot-line" aria-live="polite">{right < none ? `排对省了 ${Math.round((1 - right / none) * 100)}%，只有排错的 ${Math.round((right / wrong) * 100)}%` : "只请求 1 次，排对反而更贵：写入要多收两成五"}</p>
        <p className="unit9">普通输入价当 1，每次请求 63,300 token，其中 58,700 在断点之前</p>
      </div>
    </Frame>
  );
}

/* ───────────── module · load on demand ───────────── */

function ModuleSlide() {
  const step = useStep("module");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const p = mine ?? (isClassroom ? [5, 10, 10, 10, 10, 10][Math.min(step, 5)] : 5);
  const carry = 2000, lazy = (p / 100) * 20000;
  const say = p < 10 ? "不到一成：按需加载更省" : p === 10 ? "刚好一成：两边打平" : "用得多了：常带更便宜";
  return (
    <Frame slideId="module" eyebrow="讲解 · 按需加载" title="用不到一成，就别每次都带">
      <div className="two module9">
        <div>
          <Slide label={`${p}% 的咨询会问到这份 2 万 token 的规则`} min={0} max={60} step={5} value={p} onChange={setMine} ends={["0%", "60%"]} />
          <div className="duo9">
            <div className={carry <= lazy ? "win" : ""}><small>每次都带，命中也付十分之一</small><b>{N(carry)}</b></div>
            <div className={lazy <= carry ? "win" : ""}><small>按需加载，平均每次</small><b>{N(lazy)}</b></div>
          </div>
          <p className="foot-line" aria-live="polite">{say}</p>
        </div>
        <ol className="where9">
          <li className="tone-mint"><b>前缀里</b><span>只留一行目录，写明什么时候去取</span></li>
          <li className="tone-sunshine"><b>用到时</b><span>把全文作为消息放到末尾，在断点之后</span></li>
          <li className="tone-coral"><b>别这样做</b><span>靠增删工具定义来加载，改工具整份缓存作废</span></li>
        </ol>
      </div>
    </Frame>
  );
}

/* ───────────── ttl ───────────── */

const GAPS = [{ id: 0, text: "每 2 分钟一位", gap: 2 }, { id: 1, text: "每 20 分钟一位", gap: 20 }, { id: 2, text: "每 90 分钟一位", gap: 90 }];
function TtlSlide() {
  const step = useStep("ttl");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [0, 1, 1, 2][Math.min(step, 3)] : 1);
  const g = GAPS[now].gap;
  const rows = [{ name: "不缓存", v: 6 }, { name: "5 分钟版", v: g <= 5 ? 1.25 + 0.5 : 6 * 1.25 }, { name: "1 小时版", v: g <= 60 ? 2 + 0.5 : 6 * 2 }];
  const best = rows.reduce((a, r) => (r.v < a.v ? r : a));
  const say = ["隔得近，5 分钟版一直被刷新，最省", "隔 20 分钟，5 分钟版每次都过期，比不缓存还贵；1 小时版最省", "隔得比 1 小时还长，两种都白写，不缓存最省"][now];
  return (
    <Frame slideId="ttl" eyebrow="讲解 · 有效期" title="5 分钟版，还是 1 小时版？">
      <Pills label="客户多久来一位" value={now} onPick={pick} options={GAPS} />
      <div className="rows9 ttl9">
        {rows.map((r) => <div key={r.name} className={r === best ? "best" : ""}><span>{r.name}</span><i><em style={{ width: `${(r.v / 12) * 100}%` }} /></i><b>{fmt(r.v)}</b></div>)}
      </div>
      <p className="foot-line" aria-live="polite">{say}</p>
      <p className="unit9">连着 6 次请求的总价，同一段前缀的普通价当 1</p>
    </Frame>
  );
}

/* ───────────── rules ───────────── */

const RULES = [
  { big: "512 到 4096", name: "太短不缓存", text: "最低长度按模型不同，单位是 token。太短不缓存，也不报错，写入和读到都是零", tone: "coral" },
  { big: "一个标记", name: "自动缓存", text: "在请求最外层加一个标记，断点自己落到最后一块，随对话往后挪，多轮对话最合适", tone: "sky" },
  { big: "自己放", name: "尾巴会变就别用自动", text: "最后一块每次都变，自动放的位置就错了。两种可以并用，自动那个占一个名额", tone: "mint" },
  { big: "保持一致", name: "别的设置也算前缀", text: "改工具选择、增减图片、改思考设置，都会让后面的缓存重来", tone: "sunshine" },
  { big: "输出照付", name: "回答不变", text: "开不开缓存，回答一样，省的只是输入。第一次响应开始后，缓存才可用", tone: "bubblegum" }
];
function RulesSlide() {
  const step = useStep("rules");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  return (
    <Frame slideId="rules" eyebrow="讲解 · 规矩" title="几条会考的规矩">
      <div className="rules9">
        {RULES.map((r, i) => {
          const on = mine.includes(i) || (isClassroom && step >= i);
          return (
            <button key={r.name} type="button" aria-pressed={on} className={`tone-${r.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]))}>
              <small>{r.name}</small><b>{r.big}</b><p>{on ? r.text : "点一下"}</p>
            </button>
          );
        })}
      </div>
    </Frame>
  );
}

/* ───────────── check · night ───────────── */

const TtlCheckSlide = () => (
  <CheckPage slideId="ttlcheck" title="半夜，每 20 分钟一位" practiceId="night-ttl"
    question={inLang("5 分钟版的账单反而涨了，怎么改？", "The 5-minute cache made the bill go up. What do you change?")}
    options={[
      { label: inLang("多放几个断点", "Add more breakpoints"), outcome: "wrong:more" },
      { label: inLang("关掉缓存，按普通价付", "Turn caching off and pay the normal price"), outcome: "wrong:off" },
      { label: inLang("换成 1 小时版", "Switch to the 1-hour cache"), outcome: "correct" },
      { label: inLang("继续用 5 分钟版，读到会自动刷新", "Keep the 5-minute cache, since a read refreshes it"), outcome: "wrong:refresh" }
    ]}
    rightNote="对，间隔比 5 分钟长、比 1 小时短" retryNote="想想 20 分钟的间隔，和 5 分钟的有效期，谁更长？">
    <div className="gaps9">{[0, 20, 40, 60, 80, 100].map((m) => <div key={m}><i>{m / 20 + 1}</i><small>{m} 分钟</small></div>)}</div>
    <p className="quote">每次来，上一次写的缓存都已过期</p>
  </CheckPage>
);

/* ───────────── practice ───────────── */

const PARTS = [
  { id: "date", name: "今天的日期和值班人员", k: 1, stable: false }, { id: "sys", name: "system prompt", k: 2, stable: true }, { id: "q", name: "这一轮的问题", k: 1, stable: false },
  { id: "doc", name: "IT 政策文档", k: 30, stable: true }, { id: "hist", name: "对话历史", k: 6, stable: false }
];
const TOOLS4 = { id: "tools", name: "工具定义", k: 4, stable: true };
const part = (id: string) => (id === "tools" ? TOOLS4 : PARTS.find((p) => p.id === id)!);
const BEST = ["sys", "doc", "hist", "date", "q"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("reorder-request");
  const [order, setOrder] = useState<string[]>([]);
  const [mark, setMark] = useState<number | null>(null);
  const [buy, setBuy] = useState<number | null>(null);
  const [miss, setMiss] = useState<string | null>(null);
  const done = outcome === "correct" || revealed;
  const shown = revealed && outcome !== "correct" ? BEST : order;
  const list = ["tools", ...shown];
  const at9 = revealed && outcome !== "correct" ? 2 : mark;
  const firstBad = list.findIndex((id) => !part(id).stable);
  const ok = at9 !== null && (firstBad < 0 || at9 < firstBad);
  const saved = ok ? list.slice(0, (at9 ?? 0) + 1).reduce((s, id) => s + part(id).k, 0) : 0;
  const change = () => setMiss(null);
  const check = () => {
    if (order.length < 5 || mark === null || buy === null) return submit("other");
    const sorted = order[0] === "sys" && order[1] === "doc" && order[4] === "q";
    const w = !sorted ? "order" : mark !== 2 ? "break" : buy !== 1 ? "skill" : null;
    setMiss(w); submit(w ? `wrong:${w}` : "correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="把这份请求重新排好" compact>
      <div className="re9">
        <div className="pile9"><p className="step9"><i>1</i>按从稳到变，一块一块点进去</p>
          <div>{PARTS.map((p) => <button key={p.id} type="button" disabled={shown.includes(p.id) || done} onClick={() => { change(); setOrder((o) => [...o, p.id]); }}>{p.name}<small>{p.k} 千 token</small></button>)}</div>
          <p className="step9"><i>3</i>采购规则，2 万 token，十次用不到一次</p>
          <Pills label="采购规则" value={done ? 1 : buy} disabled={done} onPick={(v) => { change(); setBuy(v); }} options={[{ id: 0, text: "每次都带上" }, { id: 1, text: "问到采购才加载" }, { id: 2, text: "删掉" }]} /></div>
        <div className="line9"><p className="step9"><i>2</i>点一条缝，放断点</p>
          <ol>{Array.from({ length: 6 }, (_, i) => { const id = list[i]; return <li key={i} className={id ? (ok && at9 !== null && i <= at9 ? "hit" : "put") : ""}>{id ? <><button type="button" className="block9" disabled={done || i === 0} title="拿出来" onClick={() => { change(); setMark(null); setOrder((o) => o.filter((x) => x !== id)); }}>{part(id).name}{i === 0 && "（固定在第一块）"}</button>{i < 5 && <button type="button" className={`slit9 ${at9 === i ? "on" : ""}`} disabled={done} aria-label={`在“${part(id).name}”后面放断点`} onClick={() => { change(); setMark(i); }}>{at9 === i ? "断点" : "＋"}</button>}</> : <span>第 {i + 1} 块</span>}</li>; })}</ol></div>
        <div className="foot9"><div className="meter9"><span>每次能命中</span><i><em style={{ width: `${(saved / 44) * 100}%` }} /></i><b>{saved} 千</b></div>
          {done ? <p className="done-line pop">三万六千 token，以后每次都便宜</p> : <>{miss && <p className="retry-line">{miss === "order" ? "会变的排得太靠前了" : miss === "break" ? "断点的位置再挪挪" : "采购规则再想想"}</p>}<button type="button" className="run-btn" onClick={check}>就这么发</button></>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── exam ───────────── */

const OPTS = [
  { name: "多加几个断点", en: "Add more breakpoints", why: "前缀本身在变，断点再多也对不上。放在会变的块上，还会每次都在写。" },
  { name: "换更大的上下文窗口", en: "Longer context window", why: "窗口大只是装得下更多，前缀对不对得上是另一回事。" },
  { name: "换更便宜的模型", en: "Cheaper model", why: "单价降了，输入还是全价付，命中率仍然是零。" },
  { name: "把时间挪到断点后面", en: "Move the time after the breakpoint", why: "前缀稳定了，三万 token 的手册才读得到。" }
];
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = [...new Set([...mine, ...(isClassroom && step >= 2 ? [0, 1, 2] : []), ...(isClassroom && step >= 3 ? [3] : [])])];
  return (
    <Frame slideId="exam" eyebrow="考场怎么读" title="三个错答，错在哪？" compact>
      <p className="quote exam9">A request begins with the current time to the second, followed by a 30,000-token manual with a cache breakpoint at its end. The hit rate is near zero. What is the most effective fix?</p>
      <div className="opts9">
        {OPTS.map((o, i) => (
          <button key={o.name} type="button" aria-pressed={open.includes(i)} className={open.includes(i) ? (i === 3 ? "yes" : "no") : ""} onClick={() => setMine((m) => [...m, i])}>
            <b>{o.name}</b><small>{o.en}</small><span>{open.includes(i) ? o.why : "点一下，看它为什么对或不对"}</span>
          </button>
        ))}
      </div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="稳的在前，变的在后" today="打印一次你们系统的完整请求，找找第一行有没有会变的东西"
    cards={[{ tone: "mint", name: "从头比", text: "前面一变，后面全不算", icon: "search" }, { tone: "sunshine", name: "断点放末尾", text: "放在最后一块不变的内容上", icon: "flag" }, { tone: "sky", name: "用到再拿", text: "用得少的大资料，按需加载", icon: "box" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/prompt_caching.ipynb", title: "Prompt caching with the Claude API", note: "官方笔记 · 看 “Example 3: Explicit cache breakpoints”" }, { href: "https://platform.claude.com/docs/en/build-with-claude/prompt-caching", title: "Prompt caching", note: "官方文档 · 看 “Structuring your prompt”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <BlocksSlide key="blocks" />, <PrefixSlide key="prefix" />, <PriceSlide key="price" />, <HuntSlide key="hunt" />, <UsageSlide key="usage" />, <CheckSlide key="check" />,
  <SpotSlide key="spot" />, <LayersSlide key="layers" />, <SplitSlide key="split" />, <DemoSlide key="demo" />, <MoneySlide key="money" />, <ModuleSlide key="module" />, <TtlSlide key="ttl" />, <RulesSlide key="rules" />,
  <TtlCheckSlide key="ttlcheck" />, <PracticeSlide key="practice" />, <ExamSlide key="exam" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
