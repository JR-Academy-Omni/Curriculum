import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { type CodeLine, CodeLens, CoverSlab, Range, Runner, Say, Sorter, Stage, Steps, Switch, Tabs } from "./play";

const fmt = (n: number) => n.toLocaleString("en-US");

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 16 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["裁剪", "清理", "压缩", "放外面", "新会话"].map((text) => ({ text }))}><CoverSlab big={<>“推荐这台<br />二手的，800 块”</>} stamp="往上翻，明明写了不要二手" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">它推荐了<br />一台二手的</h1>
        <p className="lead cover-in">长会话，<br />先裁，再压</p>
        <p className={`cover-take ${lift(step, 4)}`}>今天带走：<b>一张处理顺序单</b></p>
      </div>
    </Frame>
  );
}

const SPREAD = [[-190, -70, -8], [120, -90, 6], [-60, 40, 4], [170, 60, -7], [-210, 80, 9], [20, -30, -3], [60, 90, 7], [-120, -10, -5]];
const DESK_TAUGHT = [{ slim: false, n: 1 }, { slim: false, n: 8 }, { slim: true, n: 8 }, { slim: false, n: 8 }, { slim: true, n: 8 }];

function DeskSlide() {
  const step = useStep("desk");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ slim: boolean; n: number } | null>(null);
  const { slim, n } = own ?? (isClassroom && Number.isFinite(step) ? DESK_TAUGHT[Math.min(step, 4)] : { slim: false, n: 0 });
  const lost = !slim && n >= 5;
  return (
    <Frame slideId="desk" eyebrow="盯着那张便签" title="它的桌子" compact>
      <div className="split mid wide-r">
        <div className="col"><Tabs names={["整页拿回来", "只带要点"]} now={slim ? 1 : 0} pick={(i) => setOwn({ slim: i === 1, n: 0 })} /><div className="row"><button type="button" className="big-btn run-btn" disabled={n >= 8} onClick={() => setOwn({ slim, n: n + 1 })}>再搜一次</button><b className="read-n">{n} 次</b></div><p className="bill">{n ? `桌上约 ${fmt(n * (slim ? 400 : 15000))} token，每一轮都重发` : "桌上还是空的"}</p><p className={`pitch ${lost ? "bad" : ""}`} key={String(lost)}>{lost ? "“推荐这台二手的，800 块！”" : n ? "“这台新的，480，没超预算。”" : "“我这就去找。”"}</p></div>
        <div className="desk"><div className="sticky">预算不超过 500<br />不要二手</div>{SPREAD.slice(0, n).map(([x, y, r], i) => slim ? <i key={i} className="chip" style={{ left: 30 + i * 84, transform: `rotate(${r}deg)` }} /> : <i key={i} className="page" style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${r}deg)` }}><u /><u /><u /><u /></i>)}</div>
      </div>
      <Say>{lost ? "便签压在底下，它看不见你的要求了" : n >= 8 ? "同样搜了八次，便签还在" : "每搜一次，桌上多一张纸"}</Say>
    </Frame>
  );
}

/* 每一轮请求里到底装着什么：按轮次堆起来 */
const WG_TAUGHT = [{ n: 3, slim: false }, { n: 1, slim: false }, { n: 20, slim: false }, { n: 20, slim: false }, { n: 20, slim: true }];
const pct = (p: number) => (p < 0.1 ? `${p.toFixed(2)}%` : `${p.toFixed(1)}%`);

function WhatGrowsSlide() {
  const step = useStep("whatgrows");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ n: number; slim: boolean } | null>(null);
  const { n, slim } = own ?? (isClassroom && Number.isFinite(step) ? WG_TAUGHT[Math.min(step, 4)] : { n: 8, slim: false });
  const parts = [
    { k: "sys", name: "system 提示", t: 2000 },
    { k: "req", name: "最初的要求", t: 40 },
    { k: "tool", name: "工具结果", t: n * (slim ? 400 : 15000) },
    { k: "talk", name: "对话", t: n * 300 }
  ];
  const total = parts.reduce((a, x) => a + x.t, 0);
  const thinking = isClassroom && Number.isFinite(step) && step === 3;
  return (
    <Frame slideId="whatgrows" eyebrow="每一轮，模型收到的是整张桌子" title="大头是谁？" compact>
      <div className="wg">
        <div className="wg-top"><b>{fmt(total)}</b><span>token，第 {n} 轮</span></div>
        <div className="wg-bar">{parts.map((x) => <i key={x.k} className={`wg-${x.k}`} style={{ flexGrow: x.t }} />)}<i className={`wg-think ${thinking ? "lit" : ""}`} /></div>
        <div className="wg-legend">
          {parts.map((x) => <div key={x.k}><em className={`wg-${x.k}`} /><span>{x.name}</span><b>{fmt(x.t)}</b><small>{pct((x.t / total) * 100)}</small></div>)}
          <div className={thinking ? "lit" : ""}><em className="wg-think" /><span>旧的思考块</span><b>较新的模型默认保留</b></div>
        </div>
        <div className="row"><Range label="第几轮" min={1} max={20} step={1} value={n} onChange={(v) => setOwn({ n: v, slim })} /><Switch on={slim} onChange={(v) => setOwn({ n, slim: v })}>工具只带要点</Switch></div>
      </div>
    </Frame>
  );
}

function WaysSlide() {
  return (
    <Frame slideId="ways" eyebrow="先裁，再压" title="这种情况，用哪一招？" compact>
      <Sorter slideId="ways" at={4} bins={[{ id: "cut", name: "裁剪", note: "少拿进来" }, { id: "sum", name: "压缩", note: "旧的变摘要" }, { id: "sub", name: "交给 subagent", note: "只要结论" }, { id: "new", name: "开新会话", note: "带着交接走" }]} items={[
        { text: "搜索工具每次返回整页，只用得上四行", bin: "cut", why: "让工具少返回，最治本" },
        { text: "客服聊了两小时，对方还在接着问", bin: "sum", why: "不能断，就把旧的变成摘要" },
        { text: "读完 40 份评测，只想知道哪台最安静", bin: "sub", why: "读很多，要很少" },
        { text: "比价做完了，现在开始写购买建议", bin: "new", why: "换阶段了，带着结论重新开始" },
        { text: "上一页的搜索结果，已经用过了", bin: "cut", why: "用过的旧结果，清掉" }
      ]} done="先问一句：这东西，该进来吗？" />
    </Frame>
  );
}

const PIECES = [{ n: "标题", t: 20, keep: true }, { n: "脚本", t: 5600 }, { n: "发布日期", t: 10, keep: true }, { n: "样式", t: 3800 }, { n: "导航菜单", t: 1500 }, { n: "网址", t: 30, keep: true }, { n: "广告", t: 2200 }, { n: "相关的几段", t: 340, keep: true }, { n: "用户评论", t: 1500 }];
const JUNK = PIECES.filter((p) => !p.keep).map((p) => p.n);
const SLIM_TAUGHT: string[][] = [[], ["脚本", "样式"], JUNK, JUNK, JUNK, JUNK, JUNK];

function SlimSlide() {
  const step = useStep("slim");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ off: string[]; quote: boolean } | null>(null);
  const taught = isClassroom && Number.isFinite(step);
  const { off, quote } = own ?? (taught ? { off: SLIM_TAUGHT[Math.min(step, 6)], quote: step >= 5 } : { off: [], quote: false });
  const total = PIECES.filter((p) => !off.includes(p.n)).reduce((a, p) => a + p.t, 0);
  const lostGood = PIECES.some((p) => p.keep && off.includes(p.n));
  const clean = JUNK.every((j) => off.includes(j));
  return (
    <Frame slideId="slim" eyebrow="fetch_page 返回的东西" title="朋友问：多少钱？什么时候出的？" tone="night" compact>
      <div className="split mid wide-l">
        <div className="pieces">{PIECES.map((p) => <button key={p.n} type="button" aria-pressed={!off.includes(p.n)} className={off.includes(p.n) ? "gone" : ""} onClick={() => setOwn({ off: off.includes(p.n) ? off.filter((x) => x !== p.n) : [...off, p.n], quote })}>{p.n}</button>)}</div>
        <div className="col center">
          <p className="big-num weight">{fmt(total)}<small>token</small></p>
          <p className="twenty">搜二十次：<b>{fmt(total * 20)}</b></p>
          {quote ? <div className="qcard"><code>{"{title, date, url, passages,"}</code><code>{" page_id: \"p_0412\"}"}</code><span>原文存在外面，要引用时按编号再取</span></div> : <div className="scale"><i className={clean ? "g-mint" : "g-coral"} style={{ width: `${Math.max(total / 152, 3)}%` }} /></div>}
          <Switch on={quote} onChange={(v) => setOwn({ off, quote: v })}>后面要逐字引用原文</Switch>
        </div>
      </div>
      <Say>{lostGood ? "这个要留着，不然答不上来" : quote ? "只返回要点，再附一个编号" : clean ? "剩下的，正好够回答" : off.length ? "接着点，还有用不上的" : "点掉用不上的"}</Say>
    </Frame>
  );
}

/* 清理旧的工具结果：左边是你的历史，右边是真正发出去的 */
const CL_TAUGHT = [3, 3, 7, 7, 10, 10];

function ClearSlide() {
  const step = useStep("clear");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const n = own ?? (isClassroom && Number.isFinite(step) ? CL_TAUGHT[Math.min(step, 5)] : 3);
  const total = n * 15000;
  const over = total > 100000;
  const cleared = over ? n - 3 : 0;
  const sent = over ? 45000 : total;
  return (
    <Frame slideId="clear" eyebrow="clear_tool_uses_20250919" title="清掉用过的旧结果" compact>
      <div className="cl-meter"><i className={over ? "g-coral" : "g-mint"} style={{ width: `${(total / 150000) * 100}%` }} /><u style={{ left: "66.7%" }} /><s style={{ left: "66.7%" }}>触发线 100,000</s></div>
      <div className="cl-grids">
        <section><h2>你手里的历史</h2><div className="cl-grid">{Array.from({ length: 10 }, (_, i) => <div key={i} className={`cl-cell ${i < n ? "" : "empty"}`}>{i < n ? i + 1 : ""}</div>)}</div><b>{fmt(total)} token</b></section>
        <section><h2>发给模型的</h2><div className="cl-grid">{Array.from({ length: 10 }, (_, i) => <div key={i} className={`cl-cell ${i >= n ? "empty" : i < cleared ? "gone" : ""}`}>{i >= n ? "" : i < cleared ? "已清除" : i + 1}</div>)}</div><b>{fmt(sent)} token</b></section>
      </div>
      <div className="row"><Range label="搜了几次" min={1} max={10} step={1} value={n} onChange={setOwn} /><b className="read-n">{n} 次</b></div>
      <Say>{over ? `超过十万，最旧的 ${cleared} 条换成占位，留最近 3 条` : "还没到触发线，一条都不动"}</Say>
    </Frame>
  );
}

const CFG_LINES: CodeLine[] = [
  { t: "context_management={\"edits\": [{", k: 0 },
  { t: "  \"type\": \"clear_tool_uses_20250919\",", k: 0 },
  { t: "  \"trigger\": {\"type\": \"input_tokens\",", k: 1 },
  { t: "              \"value\": 100000},", k: 1 },
  { t: "  \"keep\": {\"type\": \"tool_uses\",", k: 2 },
  { t: "           \"value\": 3},", k: 2 },
  { t: "  \"clear_at_least\": {\"type\": \"input_tokens\",", k: 3 },
  { t: "                     \"value\": 45000},", k: 3 },
  { t: "  \"exclude_tools\": [\"get_requirements\"],", k: 4 },
  { t: "  \"clear_tool_inputs\": False", k: 5 },
  { t: "}]}" }
];

const clearcfg = (
  <Frame key="clearcfg" slideId="clearcfg" eyebrow="四个参数，外加一个开关" title="清理，怎么配" tone="night" compact>
    <CodeLens slideId="clearcfg" file="request.py" lines={CFG_LINES} notes={[
      { title: "用哪一招", text: "clear_tool_uses，请求要带 beta 标记" },
      { title: "trigger", text: "输入超过多少 token 才动手，默认 10 万" },
      { title: "keep", text: "清完以后留最近几次，默认 3 次" },
      { title: "clear_at_least", text: "每次至少清这么多，清不够就不清" },
      { title: "exclude_tools", text: "名单里的工具，结果永远不清" },
      { title: "clear_tool_inputs", text: "默认关：只清结果，调用本身还留着" }
    ]} />
  </Frame>
);

/* 每轮都清，每轮都重写缓存；攒够再清，才清一次 */
const CC_TAUGHT = [0, 0, 0, 0, 1, 1, 1];

function CacheCostSlide() {
  const step = useStep("cachecost");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const mode = own ?? (isClassroom && Number.isFinite(step) ? CC_TAUGHT[Math.min(step, 6)] : 0);
  const writes = Array.from({ length: 9 }, (_, i) => (mode === 0 ? true : i % 3 === 2));
  const count = writes.filter(Boolean).length;
  return (
    <Frame slideId="cachecost" eyebrow="一格是一轮请求" title="清得太勤，反而更贵" compact>
      <Tabs names={["清一点就清", "攒够再清"]} now={mode} pick={setOwn} />
      <div className="cc-row">{writes.map((w, i) => <div key={i} className={`cc-cell ${w ? "w" : ""}`}><b>{i + 1}</b><span>{w ? "重写" : "读缓存"}</span></div>)}</div>
      <div className="cc-stats"><p><b>{count}</b> 次重写</p><p>每次清 <b>{mode === 0 ? "15,000" : "45,000"}</b> token</p></div>
      <Say>{mode === 0 ? "每一轮都清，每一轮都重写缓存" : "每次至少清 45,000，三轮才动一次手"}</Say>
    </Frame>
  );
}

const compact = (
  <Frame key="compact" slideId="compact" eyebrow="compaction：用摘要换掉旧历史" title="谁来决定，什么时候压" tone="night" compact>
    <Runner slideId="compact" nodes={["你的代码", "API", "历史"]} follow={[[0, 0], [0, 0], [0, 1], [0, 3], [1, 0], [1, 2], [2, 2], [0, 3]]} tracks={[
      { name: "按需（首选）", frames: [
        { on: 0, say: "每轮结束，算一算：输入加输出快到预算了", log: "total > COMPACT_AT_TOKENS" },
        { on: 0, say: "单独发一个压缩请求", log: "compaction={\"type\": \"summarize\"}" },
        { on: 1, say: "API 只回一个 compaction 块，没有回答", log: "stop_reason: \"compaction\"", tone: "good" },
        { on: 2, say: "历史换成这个块，旧消息拿掉，块原样传回", log: "messages = [block, new_turn]", tone: "good" }
      ] },
      { name: "到阈值自动", frames: [
        { on: 0, say: "照常发请求，多带一个压缩参数", log: "compact_20260112" },
        { on: 1, say: "输入 token 到了触发线，API 在这次请求里先压缩", log: "input_tokens >= trigger", tone: "warn" },
        { on: 2, say: "压完接着回答，时机是 API 定的", tone: "good" }
      ] },
      { name: "自己写", frames: [
        { on: 0, say: "自己调一次模型，要一段摘要" },
        { on: 1, say: "模型写好摘要，后面的事 API 不管", tone: "warn" },
        { on: 2, say: "你自己改写历史，把摘要当一条消息放进去", tone: "good" }
      ] }
    ]} />
  </Frame>
);

const TALK = ["硬性要求：预算 500 以内，不要二手", "排除了 B-220，因为是二手", "候选 C-310，官网价 459 元"];
const SQ_TAUGHT = [{ rule: false, done: false }, { rule: false, done: true }, { rule: true, done: true }, { rule: true, done: true }, { rule: true, done: true }, { rule: true, done: true }];

function SqueezeSlide() {
  const step = useStep("squeeze");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ rule: boolean; done: boolean } | null>(null);
  const { rule, done } = own ?? (isClassroom && Number.isFinite(step) ? SQ_TAUGHT[Math.min(step, 5)] : { rule: false, done: false });
  return (
    <Frame slideId="squeeze" eyebrow="前面聊了四十轮" title="压成一小段，丢了什么？" compact>
      <div className="split">
        <div className={`talk ${done ? "pressed" : ""}`}>{TALK.map((t) => <p key={t}>{t}</p>)}<p className="dots-line">……还有三十多句</p></div>
        <div className="col center"><Switch on={rule} onChange={(v) => setOwn({ rule: v, done: false })}>点名：预算、排除的机型、候选</Switch><div className="row"><button type="button" className="big-btn run-btn" onClick={() => setOwn({ rule, done: !done })}>{done ? "恢复原文" : "压缩"}</button></div>
          <div className={`digest ${done ? (rule ? "ok" : "bad") : ""}`} key={`${rule}${done}`}>{!done ? "摘要会出现在这儿" : rule ? <>预算 <b>500 以内</b>，不要二手。已排除 <b>B-220</b>。候选 <b>C-310，459 元</b>。</> : "朋友在挑家用咖啡机，已经看过好几款，价格从几百到上千都有。"}</div></div>
      </div>
      <Say>{!done ? "压一下，看看剩什么" : rule ? "预算、排除的机型、候选，都在" : "读着挺顺。预算呢？不要二手呢？"}</Say>
    </Frame>
  );
}

const outside = (
  <Frame key="outside" slideId="outside" eyebrow="压缩再小心，也是在赌" title="要紧的，放哪儿？" compact>
    <Sorter slideId="outside" at={6} bins={[{ id: "sys", name: "固定放 system", note: "每次请求都带着" }, { id: "out", name: "存到外面", note: "要用时再读" }, { id: "talk", name: "留在对话里", note: "该压就压" }]} items={[
      { text: "用户的硬性要求：预算 500，不要二手", bin: "sys", why: "压缩和清理，都动不到它" },
      { text: "排除了哪几款机型，为什么", bin: "out", why: "写进文件，要用的时候再读" },
      { text: "已经定下的：C-310 比 D-100 安静", bin: "out", why: "定了的事，别靠摘要去记" },
      { text: "“这台多少钱？”“459。”一问一答", bin: "talk", why: "用完就算，该压就压" }
    ]} done="要紧的，不放在会被动的地方" />
  </Frame>
);

const sub = (
  <Frame key="sub" slideId="sub" eyebrow="第 7 天讲过：交给 subagent" title="读十二份评测，只要一句话" compact>
    <Runner slideId="sub" nodes={["主会话", "subagent", "十二份评测"]} follow={[[0, 0], [0, 2], [1, 2], [1, 2], [2, 2], [2, 2]]} tracks={[
      { name: "自己读", frames: [
        { on: 0, say: "主会话要读十二份评测，每份约一万五", log: "12 × 15,000 = 180,000" },
        { on: 2, say: "十二份原文，一份一份搬上桌", log: "tool_result × 12", tone: "warn" },
        { on: 0, say: "桌上堆了十八万，要的只是一句话", log: "哪款最安静？", tone: "bad" }
      ] },
      { name: "交给 subagent", frames: [
        { on: 0, say: "主会话只交代任务：读完，只回最安静的一款", log: "task: read 12, answer in one line" },
        { on: 1, say: "subagent 在自己的上下文里读，十八万都在那边", log: "own context window", tone: "warn" },
        { on: 0, say: "回来的只有一句结论，主会话几乎没涨", log: "result: C-310 最安静", tone: "good" }
      ] },
      { name: "来回追问", frames: [
        { on: 0, say: "朋友问：为什么不选 D-100？", log: "follow-up" },
        { on: 1, say: "每问一次，都得把背景再交代一遍", tone: "warn" },
        { on: 0, say: "来回几趟，交接说明比读原文还长", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

const HANDOFF: CodeLine[] = [
  { t: "# Handoff" },
  { t: "Goal: pick one coffee machine", k: 0 },
  { t: "Must: budget under 500, no used", k: 1 },
  { t: "Done: checked 12 models,", k: 2 },
  { t: "      ruled out B-220 (used)", k: 2 },
  { t: "Next: choose between C-310", k: 3 },
  { t: "      and D-100", k: 3 },
  { t: "Files: notes/coffee.md,", k: 4 },
  { t: "       results/*.json", k: 4 }
];
const fresh = (
  <Frame key="fresh" slideId="fresh" eyebrow="换了阶段，或者跑偏了" title="交接单，写什么" tone="night" compact>
    <CodeLens slideId="fresh" offset={2} file="handoff.md" lines={HANDOFF} notes={[
      { title: "目标", text: "一句话：这次到底要什么" },
      { title: "硬性要求", text: "用户的原话照抄，不改写" },
      { title: "已完成", text: "排除了什么，为什么，免得重查" },
      { title: "下一步", text: "新会话从哪里接手，写具体" },
      { title: "文件在哪", text: "原始结果的路径，要原文就去读" }
    ]} />
  </Frame>
);

const order = (
  <Frame key="order" slideId="order" eyebrow="先做什么都不丢的" title="同一个助手，走一遍" compact>
    <Runner slideId="order" nodes={["先裁", "再清", "后压", "换会话"]} follow={[[0, 0], [0, 0], [0, 1], [0, 2], [0, 3], [1, 1]]} tracks={[
      { name: "一路顺利", frames: [
        { on: 0, say: "工具瘦身：二十次搜索，三十万变成八千", log: "300,000 → 8,000", tone: "good" },
        { on: 1, say: "还是涨到十万，清旧结果，留最近三次", log: "trigger 100,000 · keep 3" },
        { on: 2, say: "对话长了，点名压缩，要紧的放到外面", log: "instructions: keep budget, ..." },
        { on: 3, say: "比价做完，写购买建议：带交接开新会话", log: "handoff.md", tone: "good" }
      ] },
      { name: "已经跑偏", frames: [
        { on: 0, say: "工具已经瘦过身，可它还是推荐了二手机", tone: "warn" },
        { on: 3, say: "历史里留着被推翻的想法：直接带交接开新会话", log: "handoff.md", tone: "good" }
      ] }
    ]} />
  </Frame>
);

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="搜了二十次以后" compact>
      <ExamQuestion practiceId="shop-fix"
        en="A shopping agent's search tool returns whole web pages, about 15,000 tokens each. After twenty searches it recommends a used machine, although the user wrote “no used”. Which change addresses the cause?"
        zh="购物 agent 的搜索工具每次返回整页网页，约 15,000 token。搜了二十次以后，它推荐了二手机，可用户写的是“不要二手”。哪个改法治到根上？"
        options={[
          { en: "Repeat the user's limit at the end of every tool result.", zh: "每个工具结果末尾，重复一遍用户的限制。", outcome: "wrong:repeat" },
          { en: "Return only the relevant text, and clear old tool results.", zh: "只返回相关文字，并清掉旧的工具结果。", outcome: "correct" },
          { en: "Switch to a model that follows instructions better.", zh: "换一个更听指令的模型。", outcome: "wrong:model" },
          { en: "Increase max_tokens so that the agent has more room to reply.", zh: "调高 max_tokens，给它更多回答空间。", outcome: "wrong:limit" }
        ]} />
    </Frame>
  );
}

const DEMO_LINES: CodeLine[] = [
  { t: "def fetch_page(url, question):", k: 0 },
  { t: "    page = extract_text(get(url))", k: 0 },
  { t: "    return pick_four(page, question)", k: 0 },
  { t: "" },
  { t: "edit = {\"type\": \"clear_tool_uses_20250919\",", k: 1 },
  { t: "  \"trigger\": {\"type\": \"input_tokens\",", k: 1 },
  { t: "              \"value\": 100000},", k: 1 },
  { t: "  \"keep\": {\"type\": \"tool_uses\", \"value\": 3},", k: 1 },
  { t: "  \"clear_at_least\": {\"type\": \"input_tokens\",", k: 2 },
  { t: "                     \"value\": 45000}}", k: 2 },
  { t: "" },
  { t: "compaction={\"type\": \"summarize\",", k: 3 },
  { t: "  \"instructions\": KEEP_LIST}", k: 3 }
];
const demo = (
  <Frame key="demo" slideId="demo" eyebrow="老师写给你看" title="先裁，再清，最后压" tone="night" compact>
    <CodeLens slideId="demo" file="agent.py" lines={DEMO_LINES} notes={[
      { title: "工具里先抽好", text: "只返回标题、日期、网址、相关的几段" },
      { title: "旧结果换成占位", text: "超过十万 token，从最早的清起，留最近三次" },
      { title: "攒够一批再清", text: "每次至少清 45,000，缓存少断几次" },
      { title: "压缩要点名", text: "instructions 写明保留什么，不许调工具；另发一个请求" }
    ]} />
  </Frame>
);

/* 考试材料：按块列出上下文各占多少 */
const CX_ROWS = [
  { name: "system 提示", t: 3000 },
  { name: "审查规则（用户最初写的）", t: 600, flag: true },
  { name: "文件读取结果，60 个", t: 140000, big: true },
  { name: "对话（含两份被否掉的草稿）", t: 9000, flag: true }
];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const at = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, 3) : 0);
  const end = at === 3;
  return (
    <Frame slideId="exam" eyebrow="一个代码审查 agent，第 61 轮" title="上下文里，各占多少？" compact>
      <div className="cx-rows">{CX_ROWS.map((r) => <div key={r.name} className={`cx-row ${at >= 1 && r.big ? "hot" : ""} ${at >= 2 && r.flag ? "flag" : ""}`}><b>{r.name}</b><u style={{ width: `${Math.max((r.t / 140000) * 100, 1.5)}%` }} /><i>{fmt(r.t)}</i></div>)}</div>
      <p className="cx-ask">{at >= 2 ? "The file text is no longer needed. Next job: write the final review from the confirmed findings. " : ""}{at >= 3 ? "What is the best way to continue?" : ""}</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(end ? 0 : at + 1)}>{end ? "再看一遍" : "下一步"}</button><Say>{["先看材料，各占多少", "最大的一块，是文件原文", "原文用不着了，草稿还在", "下一步是另一件活"][at]}</Say></div>
    </Frame>
  );
}

const CX_OPTS = [
  { t: "Trim the file-reading tool so that it returns fewer lines", ok: false, why: "改的是以后，眼前已经堆了十四万。这一条帮不上忙。" },
  { t: "Compact with the default summary and keep going", ok: false, why: "默认摘要不一定照顾审查规则，被否掉的草稿也可能写进摘要。" },
  { t: "Keep only the last three file reads and carry on", ok: false, why: "上下文小了，可被否掉的草稿还在，下一步又是另一件活。" },
  { t: "Start a new session with a handoff note: rules, confirmed findings, file paths", ok: true, why: "对。换了阶段，原文用不上了，只带过去该带的。" }
];
const CX_TAUGHT = [0, 1, 2, 3, 3];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? CX_TAUGHT[Math.min(step, 4)] : -1);
  return (
    <Frame slideId="options" eyebrow="同一份材料，四个选项" title="一个个点开看" compact>
      <p className="cx-ask">What is the best way to continue?</p>
      <div className="cx-opts">{CX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}>{o.t}</button>)}</div>
      <p className="cx-why" role="status">{sel >= 0 ? CX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="plan" title="你的处理单" file="CCDV-F Day 16 · 长会话处理单"
    teacher={["购物助手，搜索工具每次返回整页网页", "让工具少返回 → 清旧结果 → 点名压缩 → 带交接开新会话", "预算上限、排除的机型、已定的候选", "放进 system，每次请求都带着"]}
    foot="改之前先记一个 input_tokens"
    steps={[
      { kind: "write", label: "我的 agent", ask: "给哪个 agent 排单子？最占地方的是什么？", like: "比如：购物助手，搜索返回整页网页", hint: "写两三个词", min: 8 },
      { kind: "order", label: "先后顺序", ask: "把这四个动作，按先后点一遍", outcome: "wrong:order", hint: "什么都不丢的，排最前面", options: ["让工具少返回", "清掉用过的旧结果", "点名保留，再压缩", "带交接单，开新会话"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "压缩时留下", ask: "压缩的时候，哪三样绝不能丢？", outcome: "wrong:keep", like: "比如：预算上限、排除的机型、已定的候选", hint: "写具体的，别写“重要信息”", min: 8, mustNot: ["重要信息", "所有重要信息"] },
      { kind: "pick", label: "硬性要求放哪", ask: "用户的硬性要求，放在哪里最稳？", outcome: "wrong:place", hint: "哪里是压缩和清理都碰不到的？", options: [{ text: "靠摘要带过去", ok: false }, { text: "每个工具结果后面重复一遍", ok: false }, { text: "放进 system，每次请求都带着", ok: true }] }
    ]} />
);

const TRAPS = [
  { name: "加个总结", tone: "warn" as const, title: "在满桌子上再放一张纸", text: "丢什么，没问过你。先问它该不该进来。" },
  { name: "让它挑重点", tone: "warn" as const, title: "它挑的，不一定是预算", text: "点名：预算、排除的机型、已定的候选。" },
  { name: "每次都提醒", tone: "bad" as const, title: "越提醒，桌子越挤", text: "旧结果一清，提醒也跟着没了。放进 system。" },
  { name: "先裁，再点名", tone: "good" as const, title: "桌上干净，便签自然露出来", text: "先裁，硬性要求放 system，压缩点名，换阶段换会话。" }
];

function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? Math.max(0, Math.min(step - 1, 3)) : 0);
  return (
    <Frame slideId="traps" eyebrow="下意识的反应" title="三个念头，试一试" compact>
      <div className="tryfix">
        <div className="tryfix-list">{TRAPS.map((t, i) => <button key={t.name} type="button" className={`patch ${now === i ? (t.tone === "good" ? "root" : "now") : ""}`} onClick={() => setOwn(i)}>{t.name}</button>)}</div>
        <Stage tone={TRAPS[now].tone} className="tryfix-stage"><div key={now} className="pop-in"><b>{TRAPS[now].title}</b><p>{TRAPS[now].text}</p></div></Stage>
      </div>
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["别塞满", "先裁后压", "点名留"]} links={[
    { name: "Automatic Context Compaction", from: "官方 Notebook", note: "看摘要怎么定制，20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/automatic-context-compaction.ipynb" },
    { name: "Context editing", from: "Claude 文档", note: "看 Tool result clearing", url: "https://platform.claude.com/docs/en/build-with-claude/context-editing" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <DeskSlide key="desk" />, <WhatGrowsSlide key="whatgrows" />, <WaysSlide key="ways" />, <SlimSlide key="slim" />, <ClearSlide key="clear" />, clearcfg,
  <CacheCostSlide key="cachecost" />, compact, <SqueezeSlide key="squeeze" />, outside, sub, fresh, order, <CheckSlide key="check" />, demo, <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, <TrapsSlide key="traps" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
