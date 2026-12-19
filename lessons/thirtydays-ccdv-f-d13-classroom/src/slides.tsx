import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverSlab, Range, Runner, Say, Sorter, Stage, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 13 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["每次不同", "越聊越长", "功夫配错", "effort"].map((text) => ({ text }))}><CoverSlab big={<>三条<br />抱怨</>} stamp="同一个毛病？" tone="bubblegum" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一周三条抱怨，<br />怪谁？</h1>
        <p className="lead cover-in">Claude 是怎么<br />写出答案的</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：<b>三条抱怨，各对一个机制</b></p>
      </div>
    </Frame>
  );
}

/* 接词：每一步几个候选，点一下挑一个；每一遍的路不一样 */
const TREE: { cand: [string, number][]; picks: number[] }[] = [
  { cand: [["退款", 52], ["这笔钱", 31], ["费用", 17]], picks: [0, 1, 0] },
  { cand: [["会在", 58], ["预计", 34], ["将", 8]], picks: [0, 1, 1] },
  { cand: [["三天内", 49], ["三个工作日", 41], ["本周", 10]], picks: [0, 1, 2] },
  { cand: [["到账", 63], ["退回", 30], ["返还", 7]], picks: [0, 0, 1] }
];
const NEXT_TAUGHT = [{ run: 0, at: 0 }, { run: 0, at: 0 }, { run: 0, at: 0 }, { run: 0, at: 2 }, { run: 1, at: 4 }];

function NextSlide() {
  const step = useStep("next");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ run: number; at: number } | null>(null);
  const { run, at } = own ?? (isClassroom && Number.isFinite(step) ? NEXT_TAUGHT[Math.min(step, 4)] : { run: 0, at: 0 });
  const words = (r: number, n: number) => TREE.slice(0, n).map((t) => t.cand[t.picks[r % 3]][0]).join("");
  const full = at === TREE.length;
  const past = Array.from({ length: Math.min(run, 2) }, (_, i) => words(run - Math.min(run, 2) + i, 4));
  return (
    <Frame slideId="next" eyebrow="你来替它接" title="下一块，选哪个？" tone="night" compact>
      <p className="typed">你好，{words(run, at)}{full ? "。" : <i className="caret" />}</p>
      <div className="cands">{full ? <div className="past">{[...past, words(run, 4)].map((w, i) => <p key={i}><span>第 {run - past.length + i + 1} 遍</span>你好，{w}。</p>)}</div> : TREE[at].cand.map(([w, n], i) => <div key={w}><b>{w}</b><i className={`g-${["coral", "sky", "mint"][i]}`} style={{ width: `${n}%` }} /><span>{n}%</span></div>)}</div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(full ? { run: run + 1, at: 0 } : { run, at: at + 1 })}>{full ? "再写一遍" : "接一块"}</button><Say>{full ? (run ? "同一个开头，又是另一句" : "再写一遍，看看还一样吗？") : "可能性大的，更常被挑中"}</Say></div>
    </Frame>
  );
}

/* 一个面板，左边点选，右边看结果；上课时跟着老师翻 */
type PanelItem = { label: string; tone: "good" | "bad" | "warn"; title: string; text: string };

function PanelSlide({ slideId, eyebrow, title, items, taught, night }: { slideId: string; eyebrow: string; title: string; items: PanelItem[]; taught: number[]; night?: boolean }) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : 0);
  return (
    <Frame slideId={slideId} eyebrow={eyebrow} title={title} tone={night ? "night" : "canvas"} compact>
      <div className="tryfix">
        <div className="tryfix-list">{items.map((h, i) => <button key={h.label} type="button" className={`patch ${now === i ? (h.tone === "good" ? "root" : "now") : ""}`} onClick={() => setOwn(i)}>{h.label}</button>)}</div>
        <Stage tone={items[now].tone} className="tryfix-stage"><div key={now} className="pop-in"><b>{items[now].title}</b><p>{items[now].text}</p></div></Stage>
      </div>
    </Frame>
  );
}

const FLAKY: PanelItem[] = [
  { label: "temperature 设成 0", tone: "bad", title: "回 400", text: "Claude 4.7 以后的模型不收这个参数。top_p、top_k 也一样。" },
  { label: "结构化输出", tone: "good", title: "把形状定死", text: "字段和类型都对得上。要等 stop_reason 是 end_turn 再解析。" },
  { label: "给一两个范例", tone: "good", title: "让它看到想要的样子", text: "格式、语气、抽法，范例比叮嘱管用。" },
  { label: "代码校验，再重试", tone: "good", title: "最后一道关由代码守", text: "格式不对、金额对不上，就重试一次。" },
  { label: "多跑几次看通过率", tone: "warn", title: "一次通过，说明不了什么", text: "十次里八次，才看得出稳不稳。" }
];

/* 十次：同一个用例，加约束前后 */
const FAILS = [[2, 6], [6], [4], []];

function DemoSlide() {
  const step = useStep("tenruns");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ shape: boolean; ex: boolean; n: number } | null>(null);
  const { shape, ex, n } = own ?? (isClassroom && Number.isFinite(step) ? { shape: step >= 3, ex: step >= 4, n: step === 0 ? 1 : 10 } : { shape: false, ex: false, n: 0 });
  const bad = FAILS[(shape ? 1 : 0) + (ex ? 2 : 0)].filter((i) => i < n);
  return (
    <Frame slideId="tenruns" eyebrow="从留言里抽订单号和金额" title="同一个用例，跑十次" tone="night" compact>
      <div className="ten">{Array.from({ length: 10 }, (_, i) => <div key={`${n}${shape}${ex}${i}`} className={i >= n ? "" : bad.includes(i) ? "bad" : "ok"}><b>{i >= n ? i + 1 : bad.includes(i) ? "✗" : "✓"}</b></div>)}</div>
      <div className="ten-ctl"><div className="row"><button type="button" className="big-btn" disabled={n >= 10} onClick={() => setOwn({ shape, ex, n: n + 1 })}>跑一次</button><button type="button" className="big-btn ghost" disabled={n >= 10} onClick={() => setOwn({ shape, ex, n: 10 })}>跑满十次</button></div><Switch on={shape} onChange={(v) => setOwn({ shape: v, ex, n: 0 })}>结构化输出</Switch><Switch on={ex} onChange={(v) => setOwn({ shape, ex: v, n: 0 })}>加一个范例</Switch></div>
      <Say>{n === 0 ? "先跑一次看看" : n < 10 ? (bad.length ? "翻车了：JSON 外面多了一句“以下是结果”" : `${n} 次都过了，你敢说它稳吗？`) : bad.length ? (shape ? "形状稳了，还有一次金额抽错" : `十次过了 ${10 - bad.length} 次`) : "十次全过"}</Say>
    </Frame>
  );
}

/* 窗口：一份请求里装了什么 */
const BOX = [
  { tag: "system", name: "你写的规则", w: 18, c: "sky", say: "system prompt，最先装进去" },
  { tag: "tools", name: "工具定义", w: 30, c: "bubblegum", say: "名字、说明、参数，每个工具都占位置" },
  { tag: "messages", name: "全部历史", w: 62, c: "coral", say: "每条消息、每次回答、每个 tool_result" },
  { tag: "图片 · 文档", name: "你发的文件", w: 40, c: "sunshine", say: "图片和 PDF 页，也会换算成 token" },
  { tag: "回答", name: "这次要写的", w: 44, c: "mint", say: "含 thinking 的推理，也在箱子里" }
];
const BOX_LIT = [0, 2, 4, 5, 5];
const BOX_SAY = ["先看一只空箱子", "规则和工具说明，先装进去", "历史、图片和文档，接着装", "最后是这次的回答，推理也在里面", "整份请求加整个回答，都算窗口"];

function WindowSlide() {
  const step = useStep("window");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const lit = isClassroom && Number.isFinite(step) ? BOX_LIT[Math.min(step, 4)] : 5;
  return (
    <Frame slideId="window" eyebrow="一次请求，一个箱子" title="窗口里，装了些什么？" compact>
      <div className="bx">{BOX.map((b, i) => (
        <button key={b.tag} type="button" className={`bx-row ${i < lit || own === i ? `on g-${b.c}` : ""}`} onClick={() => setOwn(i)}><i>{b.tag}</i><b>{b.name}</b><span><em style={{ width: `${b.w}%` }} /></span></button>
      ))}</div>
      <Say>{own !== null ? BOX[own].say : BOX_SAY[Math.min(Number.isFinite(step) ? step : 4, 4)]}</Say>
    </Frame>
  );
}

/* 越聊越长：历史每轮都重发，满了会怎样 */
const GROW_TAUGHT = [1, 2, 6, 10, 10, 10, 10];

function GrowSlide() {
  const step = useStep("grow");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const turns = own ?? (isClassroom && Number.isFinite(step) ? GROW_TAUGHT[Math.min(step, 6)] : 1);
  const hist = (turns - 1) * 8;
  const total = 6 + 10 + hist + 5 + 8;
  const scale = Math.max(100, total);
  const full = total > 100;
  const parts = [{ n: "规则", w: 6, c: "sky" }, { n: "工具", w: 10, c: "bubblegum" }, { n: turns > 1 ? `前 ${turns - 1} 轮` : "", w: hist, c: "coral" }, { n: "这句", w: 5, c: "sunshine" }, { n: "回答", w: 8, c: "mint" }];
  return (
    <Frame slideId="grow" eyebrow="客户一句一句地补充" title={`第 ${turns} 轮，请求里有多少？`} compact>
      <div className={`crate ${full ? "full" : ""}`} aria-label={`第 ${turns} 轮`}>{parts.map((x) => x.w > 0 && <i key={x.c} className={`g-${x.c}`} style={{ flexBasis: `${(x.w / scale) * 100}%` }}>{x.n}</i>)}{full && <b className="crate-flag">窗口满了</b>}</div>
      <div className="crate-ctl"><button type="button" className="big-btn run-btn" disabled={turns >= 11} onClick={() => setOwn(turns + 1)}>再聊一轮</button><Say>{full ? "输入太大直接 400；写到一半满了，回答被截断" : turns > 1 ? `第 ${turns} 轮：前面的话，全部重发一遍` : "第 1 轮，箱子还很空"}</Say></div>
      {turns === 1 && <p className="foot-line">接口默认不记事，每次都得带上完整历史</p>}
    </Frame>
  );
}

/* 工具定义：每次请求都带着 */
function ToolsSlide() {
  const step = useStep("tools");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const n = own ?? (isClassroom && Number.isFinite(step) ? [4, 40, 40, 40][Math.min(step, 3)] : 20);
  return (
    <Frame slideId="tools" eyebrow="一个都没用，也占位" title="工具说明，每一轮都带着" compact>
      <div className="tl">{[1, 2, 3].map((k) => (
        <div key={k}><span>第 {k} 轮</span><div className="tl-bar"><i className="g-sky" style={{ width: "6%" }} />{n > 0 && <i className="g-bubblegum" style={{ width: `${n * 0.7}%` }}>{n} 个工具</i>}<i className="g-sunshine" style={{ width: "4%" }} /></div></div>
      ))}</div>
      <Range label="工具个数" min={0} max={40} step={4} value={n} onChange={setOwn} />
      <Say>{n === 0 ? "没挂工具，箱子里只有规则和这一句" : `${n} 个工具：客户只说“你好”，也要带着它们`}</Say>
    </Frame>
  );
}

/* 两条线：max_tokens 和窗口 */
const maxVsWin = (
  <Frame key="maxvswin" slideId="maxvswin" eyebrow="回答被截断了，怪哪条线？" title="max_tokens，还是窗口" compact>
    <Runner slideId="maxvswin" nodes={["请求", "写回答", "到顶", "你拿到"]} follow={[[0, 0], [0, 2], [1, 2], [2, 1], [2, 1]]} tracks={[
      { name: "max_tokens 到顶", frames: [
        { on: 0, say: "你划了一条线：最多写 1024，输入只占窗口一小角", log: "max_tokens: 1024" },
        { on: 1, say: "它一边写，一边数着写了多少" },
        { on: 2, say: "写满 1024，窗口还空着一大片，也得停", log: "stop_reason: max_tokens", tone: "warn" },
        { on: 3, say: "客户看到半句话。先调高 max_tokens", tone: "bad" }
      ] },
      { name: "窗口先满了", frames: [
        { on: 0, say: "输入很长，max_tokens 又划得很大", log: "max_tokens: 64000" },
        { on: 1, say: "写着写着，整个箱子被填满了" },
        { on: 2, say: "停在窗口的边上", log: "stop_reason: model_context_window_exceeded", tone: "warn" },
        { on: 3, say: "同样被截断。要缩短输入", tone: "bad" }
      ] },
      { name: "输入就超了", frames: [
        { on: 0, say: "输入比窗口还大", log: "input > context window" },
        { on: 2, say: "还没开始写，就被拒绝了", log: "400 invalid_request_error", tone: "warn" },
        { on: 3, say: "没有回答，只有错误：prompt is too long", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

/* thinking：推理也占 max_tokens */
const TH = [{ name: "简单问题", think: 8, ans: 22 }, { name: "复杂的退款计算", think: 70, ans: 26 }];
const TH_TAUGHT: { job: number; tight: boolean }[] = [{ job: 0, tight: false }, { job: 0, tight: false }, { job: 1, tight: true }, { job: 1, tight: true }, { job: 1, tight: false }, { job: 0, tight: false }, { job: 0, tight: false }];

function ThinkingSlide() {
  const step = useStep("thinking");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ job: number; tight: boolean } | null>(null);
  const { job, tight } = own ?? (isClassroom && Number.isFinite(step) ? TH_TAUGHT[Math.min(step, 6)] : { job: 0, tight: false });
  const t = TH[job];
  const budget = tight ? 80 : 100;
  const thinkU = Math.min(t.think, budget);
  const ansU = Math.max(0, Math.min(t.ans, budget - thinkU));
  const cut = t.ans - ansU;
  return (
    <Frame slideId="thinking" eyebrow="回答之前，先推理" title="推理，也占 max_tokens" tone="night" compact>
      <Tabs names={TH.map((x) => x.name)} now={job} pick={(i) => setOwn({ job: i, tight })} />
      <div className="tbar"><i className="g-sunshine" style={{ width: `${thinkU}%` }}>推理</i><i className="g-mint" style={{ width: `${ansU}%` }}>{ansU >= 12 ? "答案" : ""}</i>{cut > 0 && <i className="tcut" style={{ width: `${Math.min(cut, 100 - thinkU - ansU)}%` }}>被截断</i>}<span className="tline" style={{ left: `${budget}%` }}><em>max_tokens</em></span></div>
      <div className="th-ctl"><Switch on={tight} onChange={(v) => setOwn({ job, tight: v })}>max_tokens 划得小一点</Switch></div>
      <Say>{job === 0 ? "简单问题：想一小下，直接就答" : tight ? "线划小了：答案写到一半，stop_reason 是 max_tokens" : "复杂问题：推理占大半，答案还写得下"}</Say>
    </Frame>
  );
}

/* 响应里的 usage：看不到，照样收费 */
const COST_LINES: CodeLine[] = [
  { t: "{\"content\": [" },
  { t: "  {\"type\": \"thinking\"," },
  { t: "   \"thinking\": \"\",", k: 0 },
  { t: "   \"signature\": \"Eo8B…\"}," , k: 4 },
  { t: "  {\"type\": \"text\"," },
  { t: "   \"text\": \"The order is eligible…\"}]," },
  { t: " \"usage\": {" },
  { t: "   \"output_tokens\": 1450,", k: 1 },
  { t: "   \"output_tokens_details\": {", k: 2 },
  { t: "     \"thinking_tokens\": 1100}}}", k: 2 }
];
const thinkCost = (
  <Frame key="thinkcost" slideId="thinkcost" eyebrow="推理看不见，账单看得见" title="一份响应，读这几行" tone="night" compact>
    <CodeLens slideId="thinkcost" file="response.json" lines={COST_LINES} notes={[
      { title: "thinking 字段是空的", text: "很多模型默认不返回推理的原文。" },
      { title: "看不到，照样计费", text: "display 怎么设，账都一样。" },
      { title: "想了多少，看这里", text: "thinking_tokens 是 output_tokens 的一部分。" },
      { title: "回答短，总数大", text: "多半是推理占了大头，先看它。" },
      { title: "signature 原样带回", text: "送回 tool_result 时，整个 thinking 块都别改。" },
      { title: "旧的推理块不用剪", text: "留不留由模型决定，API 会处理。" }
    ]} />
  </Frame>
);

/* effort：同一根滑杆，简单活和难活 */
const EFF = ["low", "medium", "high", "xhigh", "max"];
const KNOBS = [
  { name: "判断这单能不能退", time: [1, 2, 4, 7, 10], good: [1, 1, 1, 1, 1], say: ["秒回，判得也对", "也行，慢了一点", "慢了，答案还是那个", "更慢，没更准", "等半天，答案没变"] },
  { name: "三张订单、两种货币", time: [1, 3, 5, 8, 10], good: [0, 0, 1, 1, 1], say: ["秒回，漏了一项运费", "快，可有一处算错", "想清楚了，算对了", "更仔细，也更慢", "最仔细，最慢，最贵"] }
];
const KNOB_TAUGHT = [{ job: 0, e: 1 }, { job: 0, e: 4 }, { job: 1, e: 0 }, { job: 1, e: 2 }, { job: 1, e: 3 }, { job: 1, e: 2 }, { job: 1, e: 0 }];

function KnobSlide() {
  const step = useStep("knob");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ job: number; e: number } | null>(null);
  const { job, e } = own ?? (isClassroom && Number.isFinite(step) ? KNOB_TAUGHT[Math.min(step, 6)] : { job: 0, e: 0 });
  const k = KNOBS[job];
  return (
    <Frame slideId="knob" eyebrow="effort" title="该花多少功夫？" tone="night" compact>
      <Tabs names={KNOBS.map((x) => x.name)} now={job} pick={(i) => setOwn({ job: i, e })} />
      <div className="eff"><b>{EFF[e]}</b><Range label="effort" min={0} max={4} step={1} value={e} onChange={(v) => setOwn({ job, e: v })} /></div>
      <div className="gauges"><div><span>时间和费用</span><i className="g-coral" style={{ width: `${k.time[e] * 10}%` }} /></div><div><span>答得对吗</span><em className={k.good[e] ? "ok" : "bad"}>{k.good[e] ? "对" : "有漏"}</em></div></div>
      <Say>{k.say[e]}</Say>
    </Frame>
  );
}

const effortVs = (
  <Frame key="effortvs" slideId="effortvs" eyebrow="这件事，该拧哪个旋钮？" title="effort、上限、换模型" compact>
    <Sorter slideId="effortvs" at={5} bins={[{ id: "e", name: "effort" }, { id: "m", name: "max_tokens" }, { id: "x", name: "换模型" }, { id: "p", name: "改提示词" }]} items={[
      { text: "简单任务用最强的档位，又慢又贵", bin: "e", why: "功夫配得太高，先把 effort 降下来" },
      { text: "回答写到一半，stop_reason 是 max_tokens", bin: "m", why: "需要推理就放宽上限；想多了就降 effort" },
      { text: "effort 已经 high，难任务还是答得草率", bin: "x", why: "更高 effort 仍不够，再看更强的模型" },
      { text: "任务简单、量很大，要又快又便宜", bin: "x", why: "Haiku 5.5 这类模型，就是干这个的" },
      { text: "想让回答写得短一点", bin: "p", why: "effort 不保证回复变短，长短靠提示词" },
      { text: "刚从 Sonnet 5 换到 5.5，旧设置原样照搬", bin: "e", why: "档位校准不同，要重新跑评测，扫一遍 effort" }
    ]} done="先认症状，再选旋钮" />
  </Frame>
);

const match = (
  <Frame key="match" slideId="match" eyebrow="考题里的样子" title="这件怪事，怪谁？" compact>
    <Sorter slideId="match" at={2} bins={[{ id: "r", name: "每次写法不同" }, { id: "h", name: "每次都重发" }, { id: "e", name: "功夫没配对" }, { id: "l", name: "到顶被截断" }]} items={[
      { text: "同一个用例，时过时不过", bin: "r", why: "跑几次，看通过率" },
      { text: "聊到第二十轮，又慢又贵", bin: "h", why: "每一轮都把全部历史重发" },
      { text: "挂了四十个工具，一句“你好”也很贵", bin: "h", why: "工具定义，每次请求都带着" },
      { text: "只问能不能退，也要等好几秒", bin: "e", why: "effort 或者档位，配高了" },
      { text: "难的退款计算，三秒交卷，漏了一项", bin: "e", why: "这回是配低了" },
      { text: "回答停在半句话，stop_reason 是 max_tokens", bin: "l", why: "先看是上限太小，还是想多了" }
    ]} done="先认原因，再动手" />
  </Frame>
);

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="运营在等" compact>
      <ExamQuestion practiceId="slow-sorter"
        en="A refund assistant only decides whether an order is eligible. It uses the most capable model at high effort, and each check takes several seconds. What is the best first change?"
        zh="一个退款助手只负责判断订单能不能退。它用的是最强的模型，effort 也很高，每次判断要等好几秒。最好先改什么？"
        options={[
          { en: "Stream the response so that users see the first words sooner.", zh: "改成流式，让用户早点看到字。", outcome: "wrong:stream" },
          { en: "Lower the effort or use a faster model, then confirm accuracy on test cases.", zh: "调低 effort 或换更快的模型，再用用例确认准确率。", outcome: "correct" },
          { en: "Add ten more examples of eligible orders to the prompt.", zh: "在提示词里再加十个能退的订单范例。", outcome: "wrong:examples" },
          { en: "Raise max_tokens so that the model has more room to work.", zh: "调高 max_tokens，给它更多空间。", outcome: "wrong:limit" }
        ]} />
    </Frame>
  );
}

/* 考试材料：一份配置加一份 usage，先读成一个故事 */
const EX_LINES: { code: string; tag: string; at: number; group: number }[] = [
  { code: "model: claude-opus-5-5", tag: "", at: 0, group: 0 },
  { code: "max_tokens: 2000", tag: "你划的线", at: 2, group: 0 },
  { code: "output_config: {effort: \"high\"}", tag: "", at: 2, group: 0 },
  { code: "stop_reason: \"max_tokens\"", tag: "被上限拦住", at: 2, group: 1 },
  { code: "text: \"Based on the policy, the cust…\"", tag: "只有半句", at: 2, group: 1 },
  { code: "input_tokens: 3200", tag: "窗口远没满", at: 2, group: 1 },
  { code: "output_tokens: 2000", tag: "正好等于上限", at: 2, group: 1 },
  { code: "thinking_tokens: 1900", tag: "推理占了大头", at: 2, group: 1 }
];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [tagOwn, setTagOwn] = useState<boolean | null>(null);
  useEffect(() => setTagOwn(null), [step]);
  const tags = tagOwn ?? (taught && step >= 2);
  const hot = (group: number) => taught && step === group;
  return (
    <Frame slideId="exam" eyebrow="一份配置，一份 usage" title="先读成一个故事" compact>
      <div className="ex-trace">{EX_LINES.map((l) => <div key={l.code} className={hot(l.group) ? "hot" : ""}><code>{l.code}</code><span className={tags ? "on" : ""}>{tags ? l.tag : ""}</span></div>)}</div>
      <p className="ex-ask">What is the most likely explanation, and the best fix?</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setTagOwn(!tags)}>{tags ? "收起批注" : "读一读"}</button><Say>{tags ? "输入不多，输出被线拦住，推理占了大头" : "先读，再选"}</Say></div>
    </Frame>
  );
}

/* 同一份材料，四个英文选项，逐个点开看原因 */
const EX_OPTS = [
  { t: "The context window was full, so the input must be shortened.", ok: false, why: "输入才三千多，窗口有一百万。窗口满了的结束原因也不是 max_tokens。" },
  { t: "Thinking tokens are free, so a different limit must have been hit.", ok: false, why: "说反了。推理 token 按输出计费，也算进 max_tokens。" },
  { t: "Reasoning used most of max_tokens, so raise the limit or lower effort.", ok: true, why: "对。需要推理就放宽上限；想多了就降一档。" },
  { t: "The request was rate limited, so wait and try again.", ok: false, why: "限速会回 429 错误，不会给半句话加 max_tokens。" }
];
const EX_TAUGHT = [0, 0, 1, 2, 3, 2];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? EX_TAUGHT[Math.min(step, 5)] : -1);
  return (
    <Frame slideId="options" eyebrow="同一份材料，四个选项" title="一个个点开看" compact>
      <p className="ex-ask">What is the most likely explanation, and the best fix?</p>
      <div className="ex-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="ten-runs" title="你的十次记录" file="CCDV-F Day 13 · 一个用例跑十次"
    teacher={["从客户留言里抽订单号和退款金额，两项都对才算过", "十次，记通过几次", "结构化输出定形状、给一个范例、代码再校验", "工具说明、历史、规则和回答，全都算"]}
    foot="今晚跑两组，前后比一比"
    steps={[
      { kind: "write", label: "我的用例", ask: "你挑哪个用例？什么样算对？", like: "比如：从留言里抽订单号和金额，两项都对才算过", hint: "写清做什么、怎么算对", min: 8 },
      { kind: "pick", label: "跑几次", ask: "想知道它稳不稳，怎么跑？", outcome: "wrong:once", hint: "一次可能是碰巧", options: [{ text: "跑一次，过了就行", ok: false }, { text: "十次，记通过几次", ok: true }, { text: "跑到它过为止", ok: false }] },
      { kind: "multi", label: "靠什么稳", ask: "想让结果稳，靠哪些？", outcome: "wrong:fix", hint: "哪几样真的管用？", options: [{ text: "结构化输出定形状", ok: true }, { text: "叮嘱它别随机", ok: false }, { text: "给一个范例", ok: true }, { text: "代码再校验", ok: true }] },
      { kind: "pick", label: "箱子里有什么", ask: "哪样东西，不占上下文窗口？", outcome: "wrong:window", hint: "没装进请求的那一样", options: [{ text: "没被调用的工具说明", ok: false }, { text: "它自己写的回答", ok: false }, { text: "你电脑里没发过去的文件", ok: true }] }
    ]} />
);

/* 同事的三条建议：改成对的 */
const REVIEW = [
  { id: "temp", say: "把 temperature 设成 0，输出就稳了", fix: "新一代模型直接回 400。改用结构化输出、范例和代码校验，再多跑几次看通过率。" },
  { id: "max", say: "把 max_tokens 调到最大，窗口就变大了，能多装历史", fix: "窗口多大，模型说了算。max_tokens 只管这一次最多写多少，历史太长靠压缩。" },
  { id: "omit", say: "把推理设成 omitted，看不到就不用付钱", fix: "只是不显示，照样按输出计费。想查，就读 thinking_tokens。" }
];

function TrapsSlide() {
  const { isOpen, open } = useOpened("traps");
  return (
    <Frame slideId="traps" eyebrow="小周的三条建议" title="你来审，改成对的" compact>
      <div className="rv">{REVIEW.map((r, i) => {
        const opened = isOpen(r.id, i + 1);
        return (
          <div key={r.id} className={opened ? "done" : ""}><b>{r.say}</b>{opened ? <p className="pop-in">{r.fix}</p> : <button type="button" className="big-btn" onClick={() => open(r.id)}>改成对的</button>}</div>
        );
      })}</div>
    </Frame>
  );
}

/* 三条抱怨：先自己说，再对答案 */
const RECAP = [
  { id: "flaky", say: "时过时不过", cause: "每个 token 都是抽出来的，同一个输入两次可能不同", fix: "结构化输出、范例、代码校验；测试多跑几次看通过率" },
  { id: "slow", say: "越聊越慢，账单也涨", cause: "每一轮都重发全部历史和工具说明，输入越来越长", fix: "撤掉没用的工具，长对话做压缩" },
  { id: "eff", say: "简单题等好几秒", cause: "effort 配得太高，推理的 token 也要时间", fix: "调低 effort 或换更快的模型，再用用例确认准确率" }
];

function RecapSlide() {
  const { isOpen, open } = useOpened("recap");
  return (
    <Frame slideId="recap" eyebrow="先自己说，再对答案" title="三条抱怨，原因和修法" compact>
      <div className="rc">{RECAP.map((r, i) => {
        const opened = isOpen(r.id, i + 1);
        return (
          <div key={r.id} className={opened ? "done" : ""}><b>{r.say}</b>{opened ? <p className="pop-in"><i>原因</i>{r.cause}<br /><i>修法</i>{r.fix}</p> : <button type="button" className="big-btn" onClick={() => open(r.id)}>我说完了，对答案</button>}</div>
        );
      })}</div>
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["每次不同", "整份重发", "配得上"]} links={[
    { name: "Tokens: why some inputs cost more", from: "Claude Academy", note: "15 分钟", url: "https://academy.claude.com/tutorials/tokens-and-embeddings" },
    { name: "What happens when you talk to AI?", from: "Claude Academy", note: "5 分钟", url: "https://academy.claude.com/tutorials/what-happens-when-you-talk-to-ai" },
    { name: "Effort", from: "Claude 文档", note: "看 How effort works", url: "https://platform.claude.com/docs/en/build-with-claude/effort" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <NextSlide key="next" />,
  <PanelSlide key="flaky" slideId="flaky" eyebrow="同一个输入，两种写法" title="想稳，靠什么？" items={FLAKY} taught={[0, 0, 0, 0, 1, 4]} night />,
  <DemoSlide key="tenruns" />, <WindowSlide key="window" />, <GrowSlide key="grow" />, <ToolsSlide key="tools" />, maxVsWin,
  <ThinkingSlide key="thinking" />, thinkCost, <KnobSlide key="knob" />, effortVs, match, <CheckSlide key="check" />,
  <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, <TrapsSlide key="traps" />, <RecapSlide key="recap" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
