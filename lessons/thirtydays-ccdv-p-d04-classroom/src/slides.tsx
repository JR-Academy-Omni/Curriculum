import { type ReactNode, useState } from "react";

import { Bars, Check, Cover, Dial, Flow, type FlowNode, Sheet, SheetMaker, Sorter, Traps, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["编排者", "工人", "交接", "上下文", "预算", "审查者"]} title={<>先别急着<br />多招 agent</>} lead="什么时候该拆，拆了怎么交代清楚"
    pts={[["算账", "每多一个，多付三样"], ["拆不拆", "三句自问就够"], ["派工单", "一页纸，写给查政策的它"]]}
    art={<Sheet tone="mint" head="派工单" tag="查政策" rows={[["目标", "订单 #9917 能不能退"], ["去哪里找", "三个政策库，只读"], ["做不了", "直接说，别猜"]]} />} />;
}

function CostSlide() {
  const step = useStep("cost");
  const [n, setN] = useState(4);
  return (
    <Frame slideId="cost" eyebrow="先算账" title="每多一个 agent，账单多三行" tone="night">
      <Dial label="现在有" unit="个 agent" min={1} max={8} value={n} onChange={setN} />
      <div className="crew" aria-hidden>{Array.from({ length: n }, (_, i) => <i key={i} className={i === 0 ? "lead-bot" : ""} />)}</div>
      <div className="bill">
        {[["份上下文", n, "各带各的 token"], ["次交接", (n - 1) * 2, "派出去一次，交回来一次"], ["条链路要追", n - 1, "半夜出事，挨个翻"]].map(([name, value, note], i) => <p key={name as string} className={show(step, 1)}><b className={`c${i}`}>{value}</b><span>{name}<small>{note}</small></span></p>)}
      </div>
    </Frame>
  );
}

function SplitSlide() {
  return (
    <Frame slideId="split" eyebrow="工单助手的六件活儿" title="这一件，拆出去还是留着？" compact>
      <Sorter label="这件活儿" bins={[{ id: "out", name: "拆出去", tone: "sky" }, { id: "in", name: "自己留着", tone: "sunshine" }]} items={[
        { text: "同时查退款政策、套餐条款、地区条款三个库", to: "out", chip: "查三个库", why: "三个库互不打扰，一起查最快，带回几句结论就行。", no: "它们谁也不等谁，正好可以一起跑。" },
        { text: "查到订单是什么套餐，再决定看哪条政策", to: "in", chip: "查完再判断", why: "后一步要看前一步的结果，拆开只会多一次交接。", no: "下一步要等它拐弯，换个人做，得把前因后果全讲一遍。" },
        { text: "翻几十个文件，找出一个函数在哪儿定义的", to: "out", chip: "翻几十个文件", why: "让它在自己的上下文里折腾，只把位置带回来。", no: "几十个文件都读进主上下文，后面还用得上吗？" },
        { text: "写一句三行的回复，信息都在眼前", to: "in", chip: "三行回复", why: "一个上下文就装得下，没必要再请一位。", no: "这么小的活儿，交接的时间都比干活长。" },
        { text: "回复写好了，要有人不受影响地挑毛病", to: "out", chip: "独立审查", why: "要独立的判断，就给它一份干净的上下文。", no: "自己写的自己审，看哪儿都顺眼。" },
        { text: "一个 agent 能读生产库，另一个能对外发邮件", to: "out", chip: "权限不同", why: "权限不一样就分开，读库的手，别同时握着发信的按钮。", no: "两种权限放在一起，出事的时候代价最大。" }
      ]} end={<>六件都分完了。<br />能并行、读得多、权限不同、要独立判断，这四种才值得拆。</>} />
    </Frame>
  );
}

type Shape = { name: string; nodes: FlowNode[]; edges: [string, string, string?][]; run: string; use: string; fear: string };
const SHAPES: Shape[] = [
  { name: "编排者加工人", run: "a>c", use: "拆法要到现场才知道", fear: "派工含糊，各干各的",
    nodes: [{ id: "a", x: 300, y: 150, t: "编排者", tone: "coral", w: 260 }, { id: "b", x: 800, y: 62, t: "查订单", tone: "sky" }, { id: "c", x: 800, y: 188, t: "查政策", tone: "sky" }, { id: "d", x: 800, y: 314, t: "查物流", tone: "sky" }], edges: [["a", "b"], ["a", "c"], ["a", "d"]] },
  { name: "流水线", run: "b>c", use: "步骤固定，能一步一步验", fear: "前面错，后面全错",
    nodes: [{ id: "a", x: 130, y: 180, t: "查订单", tone: "sky" }, { id: "b", x: 510, y: 180, t: "判政策", tone: "sky" }, { id: "c", x: 890, y: 180, t: "退款", tone: "coral" }, { id: "d", x: 1270, y: 180, t: "回复客户", tone: "sky" }], edges: [["a", "b", "检查"], ["b", "c", "检查"], ["c", "d", "检查"]] },
  { name: "分片再汇总", run: "c>e", use: "大批量，谁也不等谁", fear: "一片卡住，拖累全部",
    nodes: [{ id: "a", x: 180, y: 188, t: "几万张旧工单", tone: "sunshine", w: 280 }, { id: "b", x: 680, y: 62, t: "第 1 片", tone: "sky" }, { id: "c", x: 680, y: 188, t: "第 2 片", tone: "sky" }, { id: "d", x: 680, y: 314, t: "第 3 片", tone: "sky" }, { id: "e", x: 1190, y: 188, t: "合并标签", tone: "mint", w: 260 }], edges: [["a", "b"], ["a", "c"], ["a", "d"], ["b", "e"], ["c", "e"], ["d", "e"]] },
  { name: "一个写一个审", run: "a>b", use: "错不起，要独立的眼睛", fear: "看过作者思路，只会点头",
    nodes: [{ id: "a", x: 220, y: 110, t: "写回复", sub: "有完整的推理", tone: "sky", w: 300 }, { id: "b", x: 800, y: 110, t: "审查", sub: "只看成品和标准", tone: "coral", w: 300 }, { id: "c", x: 1290, y: 110, t: "发送", tone: "mint" }, { id: "x", x: 220, y: 300, t: "作者怎么想的", sub: "别给它看", tone: "plain", w: 300 }], edges: [["a", "b", "只交成品"], ["b", "c", "通过"]] }
];
function ShapesSlide() {
  const step = useStep("shapes");
  const [at, pick] = useFollow(step, 3);
  const s = SHAPES[at];
  return (
    <Frame slideId="shapes" eyebrow="真要拆，有四种搭法" title="每一种，都有它怕的事">
      <div className="pills" role="group" aria-label="四种搭法">{SHAPES.map((x, i) => <button key={x.name} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{x.name}</button>)}</div>
      <div key={at} className="shape-in"><Flow h={376} nodes={s.nodes} edges={s.edges} run={s.run} /></div>
      <div className="shape-say"><p><b>什么时候用</b>{s.use}</p><p className="fear"><b>怕什么</b>{s.fear}</p></div>
    </Frame>
  );
}

const PARTS = [
  { t: "目标", line: "判断租户 T-482、订单 #9917 的退款适用哪些条款", q: "哪个客户？哪个订单？" },
  { t: "已排除", line: "客户没提换货；订单已确认付款，不用再查", q: "要不要先查一遍订单？" },
  { t: "去哪里找", line: "退款政策库、套餐条款库、地区条款库，只读", q: "政策在哪儿？" },
  { t: "交回格式", line: "conclusion、evidence、not_found、confidence", q: "写成一段话行吗？" },
  { t: "做不了", line: "哪个库读不到，就写进 not_found，不要猜", q: "查不到我就编一个？" }
];
function BriefSlide() {
  const step = useStep("brief");
  const { isClassroom } = useLesson();
  const [on, setOn] = useState<number[]>([]);
  const all = isClassroom && step >= 3 && on.length === 0 ? [0, 1, 2, 3, 4] : on;
  const left = PARTS.filter((_, i) => !all.includes(i));
  return (
    <Frame slideId="brief" eyebrow="它只看得见这张纸条" title="帮它少猜一点">
      <div className="note-room">
        <div className="note" role="group" aria-label="纸条上写什么"><p>去查一下政策。</p>
          {PARTS.map((p, i) => <button key={p.t} type="button" data-sweep className={all.includes(i) ? "on" : ""} aria-pressed={all.includes(i)} onClick={() => setOn(all.includes(i) ? all.filter((n) => n !== i) : [...all, i])}><b>{all.includes(i) ? "✓" : "+"} {p.t}</b>{all.includes(i) && <span>{p.line}</span>}</button>)}
        </div>
        <div className={`bot ${left.length === 0 ? "clear" : ""}`} role="status">
          <div className="bot-face" aria-hidden><i /><i /></div>
          {left.length ? <ul>{left.map((p) => <li key={p.t}>{p.q}</li>)}</ul> : <p>明白了。<br />我一个人就能办。</p>}
        </div>
      </div>
    </Frame>
  );
}

function MathSlide() {
  const step = useStep("math");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const sent = tap ?? (!isClassroom || step >= 1);
  return (
    <Frame slideId="math" eyebrow="老师算一笔" title="三个来源，派谁去读？">
      <div className="two-way" role="group" aria-label="谁来查"><button type="button" data-sweep className={sent ? "" : "on"} aria-pressed={!sent} onClick={() => setTap(false)}>主 agent 自己查</button><button type="button" data-sweep className={sent ? "on" : ""} aria-pressed={sent} onClick={() => setTap(true)}>派三个子 agent</button></div>
      <Bars max={60} rows={[{ name: "主上下文多了", value: sent ? 1.5 : 60, text: sent ? "1,500" : "60,000", tone: sent ? "mint" : "coral" }, { name: "等多久", value: sent ? 20 : 60, text: sent ? "约 40 秒" : "120 秒", tone: sent ? "mint" : "coral" }, { name: "一共读了", value: 60, text: "60,000", tone: "sunshine" }]} />
      <p className={`foot-line ${show(step, 2)}`}>最下面那条没变短。拆，图的是<span className="marker">干净和并行</span>，不是省钱</p>
    </Frame>
  );
}

const FIX = [
  { t: "告诉客户没有附加条款", ok: false, say: "它说的是没读到，不是没有。这句话发出去，就是骗人了。" },
  { t: "只重试地区条款库", ok: true, say: "对，坏了哪一片，就重来哪一片。" },
  { t: "带着“地区条款未核实”往下走", ok: true, say: "也行。缺口写明白，后面的人知道要看一眼。" },
  { t: "三个库全部重跑", ok: false, say: "另外两个好好的，凭什么陪着重来？" }
];
function Json({ rows, bad }: { rows: [string, ReactNode][]; bad?: string }) {
  return <dl className="json">{rows.map(([k, v]) => <div key={k} className={k === bad ? "bad" : ""}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}
function BackSlide() {
  const step = useStep("back");
  const [pick, setPick] = useState<number | null>(null);
  return (
    <Frame slideId="back" eyebrow="老师演示" title="没查到，和没有，是两回事" tone="night">
      <div className="returns">
        <Json rows={[["conclusion", "30 天内可全额退"], ["evidence", "条款 4.2 原文"], ["not_found", "空"], ["confidence", "high"]]} />
        <div className={show(step, 1)}><Json bad="not_found" rows={[["conclusion", "30 天内可全额退"], ["evidence", "条款 4.2 原文"], ["not_found", "地区条款库读取失败"], ["confidence", "low"]]} /></div>
      </div>
      <div className={`fixes ${show(step, 2)}`} role="group" aria-label="右边这份怎么处理">{FIX.map((f, i) => <button key={f.t} type="button" data-sweep className={pick === i ? (f.ok ? "good" : "miss") : ""} aria-pressed={pick === i} onClick={() => setPick(i)}>{f.t}</button>)}</div>
      <p className="fix-say" role="status">{pick === null ? "右边这份，你怎么批？" : FIX[pick].say}</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="写一张派工单，给查政策的子 agent" compact>
      <SheetMaker practiceId="dispatch-note" storeKey="dispatch" title="派工单 · 查政策" doneTitle="可以发出去了" next="现在换成你们自己系统里的一个子任务，照这六行再写一张。"
        sample={{ goal: "判断租户 T-482（Pro）订单 #9917 的退款，适用哪些条款", out: "客户没提换货；订单已确认付款", where: "退款政策、套餐条款、地区条款三个库，只读", format: "结论、证据、没查到的部分、置信度四个固定字段", cannot: "读不到就写进 not_found，不猜", budget: "10 轮、40,000 token，超了就停下回报" }}
        fields={[
          { id: "goal", name: "目标", ask: "它要办成哪件事？", picks: [{ t: "帮客户看看退款的事", no: "哪个客户、哪个订单？它没法回头问你。" }, { t: "判断租户 T-482 的订单 #9917 退款适用哪些条款" }, { t: "尽量让客户满意", no: "这是愿望，不是任务。它不知道做到哪儿算完。" }] },
          { id: "out", name: "已排除", ask: "有什么不用它再查的？", hint: "写一两条你已经确认过的事，省得它白跑。", min: 5, place: "比如：订单已确认付款，不用再查" },
          { id: "where", name: "去哪里找", ask: "它该去哪儿找材料？", picks: [{ t: "退款政策、套餐条款、地区条款三个库，只读" }, { t: "能搜到的地方都搜一遍", no: "范围没边，它会翻到过期的、不相干的，还特别费 token。" }, { t: "三个库，能读也能改", no: "查政策用不着改。多给一个权限，就多一种出事的方式。" }] },
          { id: "format", name: "交回格式", ask: "交回来的东西长什么样？", picks: [{ t: "写一段通顺的总结", no: "代码没法验一段作文。" }, { t: "四个固定字段：结论、证据、没查到的、置信度" }, { t: "把读到的条款全文都带回来", no: "那主上下文又被塞满了，白拆一场。" }] },
          { id: "cannot", name: "做不了", ask: "有个库读不到，它该怎么办？", picks: [{ t: "按常见的政策推一个", no: "推出来的就是编的，你还看不出来。" }, { t: "什么都不说，交回空白", no: "你分不清它是没查，还是查过没有。" }, { t: "写进 not_found，直说没查到" }] },
          { id: "budget", name: "预算", ask: "最多让它跑多久？", picks: [{ t: "跑到查完为止", no: "遇到读不懂的来源，它能试一下午。" }, { t: "10 轮或 40,000 token，到了就停下回报" }, { t: "超了就让整个任务从头再来", no: "一个卡住，大家陪跑。到点停下、回报就好。" }] }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="这几句话，听着耳熟吗？" tone="night">
      <Traps step={step} items={[
        { say: "去查一下政策", fix: "查谁的？去哪儿查？", note: "发给刚来的同事，他办得了吗" },
        { say: "把作者的思路也给审查者", fix: "它看完就点头了", note: "只给成品，加上评判标准" },
        { say: "有一片失败，全部重跑", fix: "坏哪片，补哪片", note: "或者带着缺口走，把缺口写明白" },
        { say: "多拆几个角色才专业", fix: "每一刀都要有理由", note: "一个上下文装得下，就别折腾" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <CostSlide key="cost" />, <SplitSlide key="split" />, <ShapesSlide key="shapes" />, <BriefSlide key="brief" />, <Check key="check" title="哪一件，最该拆出去？" />,
  <MathSlide key="math" />, <BackSlide key="back" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
