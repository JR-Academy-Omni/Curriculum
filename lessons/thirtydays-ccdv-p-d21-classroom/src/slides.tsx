import { useState } from "react";

import { Bars, Cases, Check, Cover, Dial, Sheet, SheetMaker, Sorter, Spotter, Track, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** What the page shows at this point of the lesson, until the learner taps something else. */
function useOwn<T>(step: number, auto: T): [T, (v: T) => void] {
  const [own, setOwn] = useState<{ v: T; step: number } | null>(null);
  return [own && own.step === step ? own.v : auto, (v) => setOwn({ v, step })];
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["缓存读", "重试", "批处理", "输出", "路由", "预算"]} title={<>账单翻倍，<br />先找热水器</>} lead="考点 6.1 · Cost Architecture at Scale"
    pts={[["拆账", "哪条路由涨的"], ["算成品", "合格的才算数"], ["排先后", "先省不伤质量的"]]}
    art={<Sheet tone="sunshine" head="本月账单" tag="×2" rows={[["上个月", "100"], ["这个月", "200"], ["老板说", "？"]]} stamp="谁干的" />} />;
}

const ROUTES: [string, number, number, string][] = [["工单助手", 70, 170, "coral"], ["周报摘要", 15, 15, "sky"], ["自动分拣", 10, 9, "sunshine"], ["HR 助手", 5, 6, "mint"]];
function HeaterSlide() {
  const step = useStep("heater");
  const { isClassroom } = useLesson();
  const [off, setOff] = useState<number | null | undefined>(undefined);
  const now = off === undefined ? (isClassroom && step >= 1 ? 0 : null) : off;
  const bill = ROUTES.reduce((s, r, i) => s + (i === now ? 0 : r[2]), 0);
  return (
    <Frame slideId="heater" eyebrow="上个月一共 100，这个月 200" title="关一个，看账单掉多少" tone="night">
      <div className="house">
        <div className="switches">{ROUTES.map(([n, , v], i) => <button key={n} type="button" data-sweep aria-pressed={i === now} className={i === now ? "off" : ""} onClick={() => setOff(i === now ? null : i)}><b>{n}</b><i aria-hidden><u /></i><span>{i === now ? "关了" : v}</span></button>)}</div>
        <div className="tank"><div className="fill" aria-hidden>{ROUTES.map(([n, , v, t], i) => <u key={n} className={`t-${t}`} style={{ height: `${i === now ? 0 : v / 2}%` }} />)}</div><p role="status"><small>账单</small><b>{bill}</b>{now === 0 ? "就是它" : now === null ? "还是翻倍" : "没掉多少"}</p></div>
      </div>
      <p className={`meter ${show(step, 2)}`}>工单助手：上个月 70，这个月 <b>170</b>。别的几乎没动</p>
    </Frame>
  );
}

const FOUR: { n: string; en: string; was: string; now: string; say: string; tone: string }[] = [
  { n: "普通输入", en: "input_tokens", was: "2,000", now: "9,000", say: "没走缓存的那部分，按全价收", tone: "coral" },
  { n: "缓存写入", en: "cache_creation", was: "几乎 0", now: "0", say: "头一次存进去，比全价贵一点", tone: "sunshine" },
  { n: "缓存读取", en: "cache_read", was: "7,000", now: "0", say: "再次用到，最多一折，有的更低", tone: "mint" },
  { n: "输出", en: "output_tokens", was: "800", now: "800", say: "字数不多，可它的单价最高", tone: "sky" }
];
function FourSlide() {
  const step = useStep("four");
  const [at, pick] = useOwn(step, step >= 4 ? -1 : step);
  return (
    <Frame slideId="four" eyebrow="工单助手 · 平均一次请求" title="usage 里，有四个数" compact>
      <div className="four">{FOUR.map((x, i) => <button key={x.n} type="button" data-sweep aria-pressed={i === at} className={`t-${x.tone} ${i === at || at === -1 ? "on" : ""}`} onClick={() => pick(i)}><b>{x.n}</b><code>{x.en}</code><span><small>上个月</small>{x.was}</span><strong><small>这个月</small>{x.now}</strong></button>)}</div>
      <p className="say" role="status" key={at}>{at === -1 ? <>三种输入加起来都是 9,000，<span className="marker">便宜的那份没了</span></> : FOUR[at].say}</p>
    </Frame>
  );
}

function UnitSlide() {
  const step = useStep("unit");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const done = tap ?? (isClassroom && step >= 1);
  const a = done ? [["跑一遍", 100, "sky"], ["重做 40 次", 40, "sunshine"], ["请贵的收拾 30 次", 150, "coral"]] : [["跑一次", 1, "sky"]];
  const b = done ? [["跑一遍，再重做 5 次", 200, "sky"], ["", 10, "sunshine"]] : [["跑一次", 2, "sky"]];
  const bar = (name: string, parts: (string | number)[][], per: string, win: boolean) => <div className={`build ${win ? "win" : ""}`}><b>{name}</b><div>{parts.map(([t, n, c]) => <i key={t} className={`t-${c}`} style={{ flexGrow: Number(n) }}><span>{t}</span></i>)}<s style={{ flexGrow: (done ? 300 : 3) - parts.reduce((s, p) => s + Number(p[1]), 0) }} /></div><strong>{per}</strong></div>;
  return (
    <Frame slideId="unit" eyebrow="甲，还是乙？" title={done ? "算到交货，乙便宜" : "看单次，甲便宜"}>
      <div className="two-way" role="group" aria-label="怎么算"><button type="button" data-sweep className={done ? "" : "on"} aria-pressed={!done} onClick={() => setTap(false)}>跑一次多少</button><button type="button" data-sweep className={done ? "on" : ""} aria-pressed={done} onClick={() => setTap(true)}>交一个合格的多少</button></div>
      <div className="builds" key={String(done)}>{bar("甲", a, done ? "2.9" : "1", !done)}{bar("乙", b, done ? "2.1" : "2", done)}</div>
      <p className={`foot-line ${show(step, 2)}`}>总花费，除以<span className="marker">合格交货的任务数</span></p>
    </Frame>
  );
}

function SevenSlide() {
  return (
    <Frame slideId="seven" eyebrow="从上往下，一个一个来" title="七个省钱的办法，排好队" compact>
      <Cases from={1} step={useStep("seven")} items={[
        { tab: "1 提示缓存", tag: "内容没动", big: "重复的开头，按读取价算", text: "发出去的字一个没改，只是收费变了。", tone: "mint" },
        { tab: "2 精简输入", tag: "少带点东西", big: "用不上的，别每次都带", text: "多余的工具、过长的历史、超大的返回。", tone: "mint" },
        { tab: "3 写短输出", tag: "少写几个字", big: "别让它把问题复述一遍", text: "固定格式，只要结论和下一步。", tone: "mint" },
        { tab: "4 批处理", tag: "晚点交", big: "没人等的活，半价", text: "同样的模型，24 小时内交。", tone: "mint" },
        { tab: "5 少跑几轮", tag: "少来回", big: "少一轮，少付一遍历史", text: "工具一次返回够用的，能并行就并行。", tone: "mint" },
        { tab: "6 调低 effort", tag: "先过评估", big: "少想一会儿", text: "简单的活看不出差别，难的活可能露馅。", tone: "coral" },
        { tab: "7 换小模型", tag: "先过评估", big: "单价最低，也最容易变差", text: "分数没掉，才能上。", tone: "coral" }
      ]} />
    </Frame>
  );
}

function LeversSlide() {
  return (
    <Frame slideId="levers" eyebrow="你来分" title="客户的答案，会不会变？" compact>
      <Sorter label="办法" bins={[{ id: "safe", name: "答案不变，先做", tone: "mint" }, { id: "exam", name: "先过评估，再做", tone: "coral" }]} items={[
        { text: "固定的规则和工具，放进缓存", to: "safe", chip: "缓存", why: "发的内容一个字没改，先做它。", no: "内容没变，变的只是怎么收费。" },
        { text: "换成小一号的模型", to: "exam", chip: "小模型", why: "换了个人来干活，当然要考试。", no: "换了个人答题，你敢说答案一样？" },
        { text: "半夜的报表，改走批处理，半价", to: "safe", chip: "批处理", why: "同一个模型，同样的题，就是晚点交。", no: "只是晚点交，答案没变。" },
        { text: "把 effort 调低一档", to: "exam", chip: "effort", why: "想得少了，难题上可能露馅。", no: "它想得少了，难的题还答得对吗？" },
        { text: "修好格式错误，别老重试", to: "safe", chip: "少重试", why: "客户拿到的还是那份合格的，白跑的没了。", no: "少跑几趟冤枉路，答案怎么会变差？" }
      ]} end={<>答案不变的先做完，<br />再去动模型。</>} />
    </Frame>
  );
}

function TurnsSlide() {
  const step = useStep("turns");
  const { isClassroom } = useLesson();
  const [n, setN] = useOwn(step, !isClassroom ? 8 : step === 0 ? 1 : step < 2 ? 8 : 5);
  return (
    <Frame slideId="turns" eyebrow="开头 6,000 token，每一轮都重发" title={`跑 ${n} 轮，开头就付了 ${n} 遍`}>
      <Dial label="一张退款单，跑了" unit="轮" min={1} max={10} value={n} onChange={setN} />
      <div className="stack" aria-hidden>{Array.from({ length: 10 }, (_, i) => <i key={i} className={i < n ? "on" : ""}>{i < n ? "6,000" : ""}</i>)}</div>
      <p className="say" role="status">光这一段，就是 <span className="marker">{(n * 6000).toLocaleString("en-US")} token</span></p>
    </Frame>
  );
}

const ROADS: { tab: string; nodes: [string, string][]; big: string; text: string }[] = [
  { tab: "先分流", nodes: [["工单", "plain"], ["看难度", "sunshine"], ["简单的 → 小模型", "mint"], ["难的 → 大模型", "coral"]], big: "只付一次，怕分错", text: "动手之前就定好谁来做。" },
  { tab: "先小后大", nodes: [["工单", "plain"], ["小模型先做", "mint"], ["检查", "sunshine"], ["没过 → 大模型", "coral"]], big: "没过的，付两次", text: "做完才知道行不行。" },
  { tab: "先低后高", nodes: [["工单", "plain"], ["低 effort 先做", "mint"], ["检查", "sunshine"], ["没过 → 高 effort", "coral"]], big: "同一个模型，多想一遍", text: "不换人，只让它重想难的那几张。" }
];
function RouterSlide() {
  const [at, pick] = useFollow(useStep("router"), 2);
  const r = ROADS[at];
  return (
    <Frame slideId="router" eyebrow="小模型能干一部分，怎么安排？" title="三条路，差在什么时候决定" compact>
      <div className="chips" role="group" aria-label="怎么安排">{ROADS.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <div className="road" key={at}>{r.nodes.map(([n, c]) => <b key={n} className={`r-${c}`}>{n}</b>)}</div>
      <div className="road-say" role="status"><strong>{r.big}</strong><p>{r.text}</p></div>
    </Frame>
  );
}

function CascadeSlide() {
  const step = useStep("cascade");
  const { isClassroom } = useLesson();
  const [p, setOwn] = useOwn(step, !isClassroom || step === 0 || step >= 3 ? 80 : 20);
  const cost = 100 + (100 - p) * 5;
  return (
    <Frame slideId="cascade" eyebrow="小的 1 份钱，大的 5 份钱" title={cost > 500 ? "亏了，还不如直接用大的" : cost === 500 ? "白忙一场，一样贵" : "省了。前提是它真搞得定"} tone="night">
      <div className="relay">
        <div className="relay-dots" aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={i < p ? "ok" : "up"} />)}</div>
        <div><Dial label="小模型搞定" unit="%" min={0} max={100} stepBy={10} value={p} onChange={setOwn} />
          <div className="pay"><p className="t-sky"><small>全用大的</small><b>500</b></p><p className={cost >= 500 ? "t-coral" : "t-mint"}><small>先小后大</small><b>{cost}</b></p></div></div>
      </div>
      <p className={`meter ${show(step, 2)}`}>没搞定的 {100 - p} 个：付两次钱，等两次</p>
    </Frame>
  );
}

const GAPS = [1, 4, 10, 40, 90];
const yuan = (gap: number, life: number, write: number) => (gap < life ? write + 11 * 0.1 : 12 * write);
function TtlSlide() {
  const step = useStep("ttl");
  const { isClassroom } = useLesson();
  const [g, setG] = useOwn(step, !isClassroom || step === 0 ? 0 : step < 3 ? 2 : 4);
  const gap = GAPS[g], five = yuan(gap, 5, 1.25), hour = yuan(gap, 60, 2), best = Math.min(12, five, hour);
  const row = (name: string, v: number) => ({ name, value: v, text: `${Number(v.toFixed(2))} 份`, tone: v === best ? "mint" as const : v > 12 ? "coral" as const : "sky" as const });
  return (
    <Frame slideId="ttl" eyebrow="同一段开头，连着用 12 次" title={best === 12 ? "隔太久，干脆别存" : five > 12 ? "只存 5 分钟，比不存还贵" : "来得密，存一次就够"} compact>
      <Dial label="每隔" unit="分钟来一次" min={0} max={4} value={g} onChange={setG} show={String(gap)} />
      <Bars max={24} className="ttl-bars" rows={[row("不开缓存", 12), row("存 5 分钟", five), row("存 1 小时", hour)]} />
      <p className="say" role="status">一份，就是这段开头按全价发一次的钱</p>
    </Frame>
  );
}

const PARTS = ["模型", "工具清单", "系统提示", "对话"];
const WHYS: { at: number; code: string; big: string; text: string }[] = [
  { at: 1, code: "tools_changed", big: "工具清单的顺序，每次都不一样", text: "按名字排好序，再发出去。" },
  { at: 2, code: "system_changed", big: "系统提示里，混进了会变的字", text: "时间、请求编号，挪到客户消息里。" },
  { at: 3, code: "messages_changed", big: "前面的对话，被改过了", text: "历史只往后加，不回头改。" },
  { at: 0, code: "model_changed", big: "换了一个模型来接", text: "缓存跟着模型走，换了就得重存。" }
];
function DiagSlide() {
  const step = useStep("diag");
  const { isClassroom } = useLesson();
  const [at, pick] = useOwn<number | null>(step, !isClassroom || step === 0 ? null : Math.min(3, step - 1));
  const w = at === null ? null : WHYS[at];
  return (
    <Frame slideId="diag" eyebrow="缓存读取 = 0，是谁动的" title={w ? w.code : "拿两次请求，从头往后比"} tone="night" compact>
      <div className="parts">{PARTS.map((n, i) => <b key={n} className={!w ? "" : i < w.at ? "same" : i === w.at ? "cut" : "lost"}>{n}<small>{!w ? "？" : i < w.at ? "一样" : i === w.at ? "从这儿变了" : "跟着作废"}</small></b>)}</div>
      <div className="chips" role="group" aria-label="哪种原因">{WHYS.map((x, i) => <button key={x.code} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.code}</button>)}</div>
      <div className="road-say" role="status" key={at}><strong>{w ? w.big : "头一处不一样的地方，就是原因"}</strong><p>{w ? w.text : "后面再怎么一样，也读不到了。"}</p></div>
    </Frame>
  );
}

const RIVALS: { tab: string; row: [string, boolean][]; say: string }[] = [
  { tab: "换最小的模型", row: [["便宜了", true], ["可能变差", false], ["照常能用", true]], say: "便宜是真的，质量没保证" },
  { tab: "effort 调到最低", row: [["便宜了", true], ["难题可能变差", false], ["照常能用", true]], say: "想得少了，难题先出错" },
  { tab: "设每日上限", row: [["没变便宜", false], ["不变", true], ["到线就停", false]], say: "管住了总数，没省下单价" }
];
function PairSlide() {
  const [at, pick] = useFollow(useStep("pair"), 2);
  const r = RIVALS[at];
  const QS = ["每次请求的钱", "客户看到的答案", "客户还能用吗"];
  return (
    <Frame slideId="pair" eyebrow="刚才那道题，两两对着看" title="都像能省钱，差在哪一行？" compact>
      <div className="chips" role="group" aria-label="拿谁来比">{RIVALS.map((x, i) => <button key={x.tab} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.tab}</button>)}</div>
      <div className="vs" key={at}>
        <div className="vs-card good"><h3>固定政策，开缓存</h3>{["便宜了", "不变", "照常能用"].map((v, i) => <p key={i}><small>{QS[i]}</small><b className="yes">{v}</b></p>)}</div>
        <div className="vs-card"><h3>{r.tab}</h3>{r.row.map(([v, ok], i) => <p key={i}><small>{QS[i]}</small><b className={ok ? "yes" : "no"}>{v}</b></p>)}</div>
      </div>
      <p className="say" role="status" key={r.tab}>{r.say}</p>
    </Frame>
  );
}

function CalcSlide() {
  const step = useStep("calc");
  const { isClassroom } = useLesson();
  const [ownR, setR] = useState<number | null>(null);
  const [ownC, setC] = useState<boolean | null>(null);
  const r = ownR ?? (isClassroom && step >= 2 ? 3 : 15), cache = ownC ?? (isClassroom && step >= 1);
  const calls = 20000 * (100 + r) / 100, fixed = calls * 7000, vary = calls * 2000;
  const w = (n: number) => `${(n / 234e6) * 100}%`, yi = (n: number) => `${(n / 1e8).toFixed(2)} 亿`;
  return (
    <Frame slideId="calc" eyebrow="一天两万次 · 每次输入 9,000" title={`实际跑了 ${calls.toLocaleString("en-US")} 次`}>
      <div className="knob-row"><Dial label="重试" unit="%" min={0} max={30} value={r} onChange={setR} /><button type="button" data-sweep className={`toggle ${cache ? "on" : ""}`} aria-pressed={cache} onClick={() => setC(!cache)}><i aria-hidden><u /></i>{cache ? "缓存开着" : "缓存关着"}</button></div>
      <div className="pipe"><div className={cache ? "t-mint" : "t-coral"} style={{ width: w(fixed) }}><small>{cache ? "按缓存读收费，便宜" : "固定的规则，全价"}</small><b>{yi(fixed)}</b></div><div className="t-sunshine" style={{ width: w(vary) }}><small>每次都变的</small><b>{yi(vary)}</b></div></div>
      <p className="foot-line" role="status">{isClassroom && step >= 3 ? "缓存只管输入，少重试连输出也省" : r === 3 ? "一天少跑 2,400 次" : cache ? <>第一次写进缓存，<span className="marker">要多付一点</span></> : "输入 token，按一天算"}</p>
    </Frame>
  );
}

function ForecastSlide() {
  const step = useStep("forecast");
  const { isClassroom } = useLesson();
  const [v, setV] = useOwn(step, { up: !isClassroom || step === 0 ? 0 : 20, more: isClassroom && step >= 2 });
  const now = 20000 * 1.03 * 9000, next = now * (1 + v.up / 100) * (v.more ? 10500 / 9000 : 1), yi = (n: number) => `${(n / 1e8).toFixed(2)} 亿`;
  return (
    <Frame slideId="forecast" eyebrow="下个月，每天多少输入 token" title={v.more && v.up === 20 ? "业务涨两成，用量涨四成" : "花钱之前，先算一遍"} compact>
      <p className="formula"><b>请求数</b>×<b>每次的 token</b>×<b>重试</b>×<b>当天的单价</b></p>
      <div className="knob-row"><Dial label="请求多了" unit="%" min={0} max={50} stepBy={10} value={v.up} onChange={(up) => setV({ ...v, up })} /><button type="button" data-sweep className={`toggle ${v.more ? "on" : ""}`} aria-pressed={v.more} onClick={() => setV({ ...v, more: !v.more })}><i aria-hidden><u /></i>每次多带 1,500</button></div>
      <Bars max={3.4e8} className="ttl-bars" rows={[{ name: "现在", value: now, text: yi(now), tone: "sky" }, { name: "下个月", value: next, text: yi(next), tone: next > now * 1.3 ? "coral" : "sunshine" }]} />
    </Frame>
  );
}

function TenantSlide() {
  const art = (b: string, s: string) => <div className="cap"><b>{b}</b><span>{s}</span></div>;
  return (
    <Frame slideId="tenant" eyebrow="某家客户的 agent，循环了一整夜" title="四道线，少一道都不行" tone="night">
      <Track from={1} step={useStep("tenant")} items={[
        { short: "记到每一家", big: "先看得见是谁花的", text: "分工作区、分 key，或者每次请求打上客户标签。", art: art("谁花的？", "每家一本账") },
        { short: "单个任务", big: "循环跑到上限，就停", text: "轮数、token，都写在你的程序里。", art: art("20 轮", "一单最多") },
        { short: "每一家", big: "到线先降级，再停", text: "快到了先提醒。花超的是它，别人照常用。", art: art("80% / 100%", "提醒，然后限制") },
        { short: "缓存的边界", big: "公共的共用，私有的分开", text: "别家的合同，一个字都不能进共用的开头。", art: art("只放公共的", "共用的那段开头") }
      ]} />
    </Frame>
  );
}

function SpotSlide() {
  return (
    <Frame slideId="spot" eyebrow="同事写好了，请你先看一眼" title="这份降本方案，哪几条不能批？" compact>
      <Spotter title="工单助手平台 · 降本方案" mono={false} ask="把有问题的点出来，一共五条" done="剩下三条可以马上做：开缓存、批处理、少重试。" lines={[
        { t: "1. 四条路由一起压，每条砍两成", hit: "涨的只有工单助手。另外三条没涨，砍它们省不出多少，还伤质量。" },
        { t: "2. 固定的政策和工具放最前面，开缓存", miss: "这条没问题，内容没变，也不伤质量。" },
        { t: "3. 各家合同也放进共用开头，命中更高", hit: "别家的合同会带到每个客户的请求里。命中再高也不行。" },
        { t: "4. 夜里的报表改走批处理", miss: "没人等着看，半价，可以做。" },
        { t: "5. 全部换成小模型，这周就上", hit: "没说拿什么证明质量没掉。先跑评估，再谈换。" },
        { t: "6. 单次请求的成本降了，就算成功", hit: "重做三遍的也算在里面吗？要看每个合格任务多少钱。" },
        { t: "7. 修好输出格式，把重试降下来", miss: "少跑白跑的那几遍，客户看不出区别。" },
        { t: "8. 花超了的客户，月底一起看", hit: "跑飞的任务，一晚上就能花光。上限要提前设。" }
      ]} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="20,000 次 · 输入 9,000，其中 7,000 固定 · 重试 15%" title="开一张对账单" compact>
      <SheetMaker practiceId="bill" storeKey="bill" title="路由对账单" doneTitle="账对上了" next="价格那一列先空着，打开官方定价页，把今天的价抄进去，再算一遍。"
        sample={{ calls: "23,000 次，重试也算", split: "1.61 亿读缓存，0.46 亿普通输入，另加首次写入", cut: "少 2,400 次", unit: "总花费 ÷ 合格交货的任务数", first: "先开缓存，再修格式，把重试降下来", proof: "同一份评估集，改前改后各跑一遍，分数没掉才上" }}
        fields={[
          { id: "calls", name: "实际调用", ask: "一天实际跑了多少次？", picks: [{ t: "20,000 次", no: "重试的那些，不收钱吗？" }, { t: "23,000 次" }] },
          { id: "split", name: "开缓存后", ask: "输入那部分，怎么收费？", picks: [{ t: "全部按缓存读的价", no: "工单正文每条都不一样，怎么读缓存？" }, { t: "固定的读缓存，变的按普通价，首次要写入" }] },
          { id: "cut", name: "重试降到 3%", ask: "一天能少跑多少次？", picks: [{ t: "2,400 次" }, { t: "3,000 次", no: "还有 3% 在重试呢，没降到零。" }] },
          { id: "unit", name: "按什么算", ask: "比划不划算，看哪个数？", picks: [{ t: "每次请求多少钱", no: "重做三遍的便宜货，看着也很便宜。" }, { t: "每个合格任务多少钱" }] },
          { id: "first", name: "先做哪个", ask: "先做哪一件？", picks: [{ t: "先换小模型，见效快", no: "答案变差的速度，也很快。" }, { t: "先开缓存，再把重试降下来" }] },
          { id: "proof", name: "质量没变", ask: "你拿什么证明质量没掉？", hint: "写你会跑什么，跟什么比。", min: 6, place: "比如：同一份评估集，前后各跑一遍" }
        ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="先拆账，再动手" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <HeaterSlide key="heater" />, <FourSlide key="four" />, <UnitSlide key="unit" />, <SevenSlide key="seven" />, <LeversSlide key="levers" />, <TurnsSlide key="turns" />,
  <RouterSlide key="router" />, <CascadeSlide key="cascade" />, <TtlSlide key="ttl" />, <DiagSlide key="diag" />,
  <Check key="check" title="质量不许掉，先动哪里？" />, <PairSlide key="pair" />, <CalcSlide key="calc" />, <ForecastSlide key="forecast" />, <TenantSlide key="tenant" />,
  <SpotSlide key="spot" />, <PracticeSlide key="practice" />, <WrapSlide key="wrap" />
];
