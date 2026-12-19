import { useState } from "react";

import { Cases, Check, CodeStage, Cover, Grid, Sheet, SheetMaker, Sorter, Traps, Wrap, useFollow } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["重启", "部署", "限流", "检查点", "幂等键", "审批"]} title={<>断了，<br />还接得上吗</>} lead="考点 1.2 · Durable Execution and State Management"
    pts={[["状态", "放在哪儿才丢不了"], ["两层保险", "检查点，加幂等键"], ["等人批准", "停两天，也接得上"]]}
    art={<Sheet tone="coral" head="task-4471" tag="断在这儿" rows={[["第 3 步", "退款 200 元，成功了"], ["第 4 步", "回复客户，还没发"], ["进程", "没了"]]} />} />;
}

function CutsSlide() {
  return (
    <Frame slideId="cuts" eyebrow="跑 40 分钟，调上百次工具" title="它会怎么断？四种断法">
      <Cases from={1} step={useStep("cuts")} items={[
        { tab: "发版、重启", tag: "进程没了", big: "内存里的东西，一起没了", text: "正在跑的任务，全都不知道自己做到哪儿。", tone: "coral" },
        { tab: "限流、网络抖动", tag: "进程还在", big: "等一等，再试一次", text: "难在你不知道：上一次到底成没成？", tone: "sky" },
        { tab: "话说到一半", tag: "stop_reason: max_tokens", big: "这一步，不算做完", text: "别拿半截结果往下走，也别给它记“完成”。", tone: "sunshine" },
        { tab: "换了一台机器", tag: "容器被回收", big: "连本机硬盘，也一起没了", text: "缩容、迁移、重建容器，都是这一种。", tone: "bubblegum" }
      ]} />
    </Frame>
  );
}

/* 三个放状态的地方，两种断法，看谁还在 */
const SHELF = [["内存里", "变量、对话列表"], ["本机硬盘", "容器里的文件"], ["进程外面", "数据库、对象存储"]];
const HIT = [{ t: "正常跑着", lost: 0 }, { t: "进程重启", lost: 1 }, { t: "换一台机器", lost: 2 }];
function StoreSlide() {
  const step = useStep("store");
  const [at, pick] = useFollow(step, 2);
  return (
    <Frame slideId="store" eyebrow="第一个问题：状态放哪儿" title="断一次，看看谁还在" tone="night">
      <div className="pills" role="group" aria-label="怎么断">{HIT.map((h, i) => <button key={h.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => pick(i)}>{h.t}</button>)}</div>
      <div className="shelf">{SHELF.map(([name, what], i) => { const gone = i < HIT[at].lost; return <div key={name} className={gone ? "gone" : ""}><small>{what}</small><strong>{name}</strong><b>{gone ? "没了" : "还在"}</b></div>; })}</div>
      <p className={`shelf-foot ${show(step, 3)}`}>Agent SDK 的对话记录，默认写在<span>本机硬盘</span>。要带走，就配一个 <span>SessionStore</span></p>
    </Frame>
  );
}

function LayersSlide() {
  return (
    <Frame slideId="layers" eyebrow="要存的，不是一样东西" title="四种状态，各放各的">
      <Cases step={useStep("layers")} items={[
        { tab: "会话记录", tag: "session", big: "聊过什么、调过什么工具", text: "接着聊要靠它。它只记对话，不管文件。", tone: "sky" },
        { tab: "任务进度", tag: "checkpoint", big: "做完哪步，下一步是什么", text: "接着干要靠它。开一个新会话，也读得懂。", tone: "mint" },
        { tab: "长期记忆", tag: "memory", big: "下次、下下次还用得上的", text: "比如这家客户只收邮件。和这一单做没做完无关。", tone: "sunshine" },
        { tab: "业务系统", tag: "订单库、支付系统", big: "钱到底退没退，问它", text: "前三样都是抄来的，这里才是原件。", tone: "coral" }
      ]} />
    </Frame>
  );
}

const GRAINS = [{ t: "从不记", redo: 73, time: "约 29 分钟" }, { t: "每 25 步", redo: 23, time: "约 9 分钟" }, { t: "每 5 步", redo: 3, time: "约 72 秒" }, { t: "每一步", redo: 1, time: "最多 24 秒" }];
function GrainSlide() {
  const step = useStep("grain");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ i: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.i : isClassroom ? [0, 0, 1, 3, 3][Math.min(step, 4)] : 0;
  const every = [0, 25, 5, 1][at];
  const from = 73 - GRAINS[at].redo;
  return (
    <Frame slideId="grain" eyebrow="100 步，每步 24 秒" title="第 73 步断了，要白干多久？" tone="night">
      <div className="hundred" aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={`${i < 73 ? (i >= from ? "redo" : "ok") : ""} ${every && (i + 1) % every === 0 && i < 72 ? "save" : ""} ${i === 72 ? "cut" : ""}`} />)}</div>
      <div className="grain-row">
        <div className="pills" role="group" aria-label="多久记一次">{GRAINS.map((g, i) => <button key={g.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap({ i, step })}>{g.t}</button>)}</div>
        <p className="grain-say" role="status"><small>断了以后重做</small><b>{GRAINS[at].time}</b></p>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>一次工具调用加它的结果，<span className="marker">记一笔刚刚好</span></p>
    </Frame>
  );
}

const RECORD = `{
  "task": "task-4471",
  "done": ["get_order", "check_policy"],
  "next": "refund",

  "results": {
    "order_id": 9917,
    "refundable": 200
  },

  "model": "claude-opus-5-5",
  "prompt": "refund-v12"
}`;
function FactsSlide() {
  return (
    <Frame slideId="facts" eyebrow="打开一个检查点" title="里面只有事实，没有想法">
      <CodeStage step={useStep("facts")} title="checkpoint.json" code={RECORD} notes={[
        { lines: [2, 4], big: "做到哪儿了", text: "做完两步，下一步是退款。" },
        { lines: [6, 9], big: "工具回了什么", text: "原样存，接手的人不用再猜。" },
        { lines: [11, 12], big: "当时用的哪一版", text: "模型、提示词，各记一个版本号。" },
        { lines: [1, 13], big: "没有模型的思考", text: "换了模型，它可能被直接丢掉，还不报错。" }
      ]} />
    </Frame>
  );
}

/* 升级之前，挑三个停在不同位置的任务试着接 */
const LINE4 = ["查订单", "判政策", "退款", "回复"];
const TRY = [
  { t: "停在第 2 步", done: 2, ask: "接得上吗？", fine: "从退款那一步往下走" },
  { t: "退了款，还没回复", done: 3, ask: "会不会再退一次？", fine: "跳过退款，直接去回复" },
  { t: "在等主管批", done: 2, hold: true, ask: "批准还对得上吗？", fine: "核对过，再去退款" }
];
function UpgradeSlide() {
  const step = useStep("upgrade");
  const [at, pick] = useFollow(step, 2, 1);
  const { isClassroom } = useLesson();
  return (
    <Frame slideId="upgrade" eyebrow="下个月要换模型" title="挑三个断在半路的，先接一遍">
      <div className="tries">{TRY.map((x, i) => (
        <button key={x.t} type="button" data-sweep className={`try ${i === at && (!isClassroom || step >= 1) ? "on" : ""}`} aria-pressed={i === at} onClick={() => pick(i)}>
          <strong>{x.t}</strong>
          <span className="try-line">{LINE4.map((n, j) => <i key={n} className={j < x.done ? "ok" : j === x.done ? (x.hold ? "hold" : "next") : ""}>{n}</i>)}</span>
          <b>{x.ask}</b><em>{x.fine}</em>
        </button>))}</div>
      <p className={`foot-line ${show(step, 4)}`}>接得上、没重做、记的是新版本号，<span className="marker">三样都对，才放量</span></p>
    </Frame>
  );
}

/* 同一步重试三次，键长什么样 */
const KEYS = [
  { name: "随机数", k: ["8f3a…", "c71d…", "02be…"], see: "三笔不同的退款", bad: true },
  { name: "当前时间", k: ["10:00:01", "10:00:09", "10:00:31"], see: "还是三笔", bad: true },
  { name: "任务号 + 步骤号", k: ["task-4471:3", "task-4471:3", "task-4471:3"], see: "同一笔，只退一次", bad: false }
];
function IdemSlide() {
  const step = useStep("idem");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number[]>([]);
  const open = (i: number) => tap.includes(i) || (isClassroom && step >= i + 2);
  return (
    <Frame slideId="idem" eyebrow="idempotency key，幂等键" title="重试三次，支付系统看到几笔？" tone="night">
      <p className="key-head"><span>键怎么拼</span><span>第 1 次</span><span>第 2 次</span><span>第 3 次</span></p>
      <div className="keys">{KEYS.map((x, i) => (
        <button key={x.name} type="button" data-sweep className={`keyrow ${open(i) ? (x.bad ? "bad" : "good") : ""}`} aria-expanded={open(i)} onClick={() => setTap(tap.includes(i) ? tap.filter((n) => n !== i) : [...tap, i])}>
          <strong>{x.name}</strong><span>{x.k.map((k, j) => <i key={j}>{k}</i>)}</span><b>{open(i) ? x.see : "点开看看"}</b>
        </button>))}</div>
    </Frame>
  );
}

const CODE = `def run_step(task_id, step_no, tool, args):
    key = f"{task_id}:{step_no}"

    done = checkpoints.get(key)
    if done:
        return done.result

    result = tools[tool](args, idempotency_key=key)

    checkpoints.put(key, result)
    return result`;
function CodeSlide() {
  return (
    <Frame slideId="code" eyebrow="把前面几条，写成十行" title="先查，再做，再记下来">
      <CodeStage step={useStep("code")} title="run_step.py" code={CODE} notes={[
        { lines: [2, 2], big: "一个不会变的键", text: "task-4471:3。重试十次，还是它。" },
        { lines: [4, 6], big: "做过了就不做", text: "直接拿上次的结果。" },
        { lines: [8, 8], big: "把键一起递过去", text: "让下游也认得出是同一笔。" },
        { lines: [8, 11], big: "先做，后记", text: "顺序反了，就会漏做。" }
      ]} />
    </Frame>
  );
}

const CUTS = ["退款之前", "退了，还没记", "记了，还没回复", "都做完了"];
/* 老师每讲一段，杀在哪一刻、键开没开 */
const PLAY: { cut: number | null; key: boolean }[] = [{ cut: null, key: true }, { cut: 0, key: true }, { cut: 2, key: true }, { cut: 1, key: true }, { cut: 1, key: false }, { cut: 1, key: false }];
function GapSlide() {
  const step = useStep("gap");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ cut: number | null; key: boolean; step: number } | null>(null);
  const base = isClassroom ? PLAY[Math.max(0, Math.min(step, 5))] : PLAY[0];
  const { cut: at, key } = own && own.step === step ? own : base;
  const refunds = at === 1 && !key ? 2 : 1;
  const tale = at === null ? "点一个时刻，把进程杀掉" : at === 0 ? "还没动钱，回来照做就行" : at === 1 ? (key ? "又调了一次退款，支付系统认得这个键，只还回原来的结果" : "又调了一次退款，支付系统当成新的一笔，真退了") : at === 2 ? "检查点说退过了，直接去发回复" : "没什么可重做的";
  return (
    <Frame slideId="gap" eyebrow="退款成功和记检查点之间，有道缝" title="在哪一刻，把进程杀掉？" tone="night">
      <div className="kill-line">
        {["退款", "记检查点", "回复客户"].map((name, i) => <div key={name} className="kill-part">
          <button type="button" data-sweep className={`bolt ${at === i ? "on" : ""}`} aria-pressed={at === i} onClick={() => setOwn({ cut: i, key, step })}><b>⚡</b>{CUTS[i]}</button>
          <div className={`kstep ${at !== null && i < at ? "ok" : at !== null ? "wait" : ""}`}>{name}</div></div>)}
        <button type="button" data-sweep className={`bolt ${at === 3 ? "on" : ""}`} aria-pressed={at === 3} onClick={() => setOwn({ cut: 3, key, step })}><b>⚡</b>{CUTS[3]}</button>
      </div>
      <div className="kill-foot">
        <button type="button" className={`key-switch ${key ? "on" : ""}`} data-sweep aria-pressed={key} onClick={() => setOwn({ cut: at, key: !key, step })}><i />幂等键{key ? "开着" : "关了"}</button>
        <p role="status">{tale}</p>
      </div>
      <div className={`kill-out ${at === null ? "idle" : ""}`}>
        <p className={refunds > 1 ? "bad" : ""}><b>{at === null ? "?" : refunds}</b>次退款</p><p><b>{at === null ? "?" : 1}</b>封回复</p>
        <p className={`kill-ask ${show(step, 5)}`}>下游不认键？<span>重试前，先查这笔退没退过</span></p>
      </div>
    </Frame>
  );
}

const DAYS = {
  sleep: { tab: "让进程睡着等", cells: [["周一", "提交申请", "进程占着，什么也不干"], ["周二", "组里发了一次版", "进程没了，状态也没了"], ["周三", "主管批准了", "没有人在等这个批准"]] },
  record: { tab: "存成一条记录", cells: [["周一", "提交申请", "状态存好，进程放走"], ["周二", "组里发了一次版", "记录还在，什么事没有"], ["周三", "主管批准了", "把任务叫起来，接着走"]] }
};
function WaitSlide() {
  const step = useStep("wait");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<"sleep" | "record" | null>(null);
  const k = tap ?? (isClassroom && step >= 2 ? "record" : "sleep");
  return (
    <Frame slideId="wait" eyebrow="超额退款，要等主管点头" title="这两天，任务待在哪儿？">
      <div className="two-way" role="group" aria-label="怎么等">{(["sleep", "record"] as const).map((x) => <button key={x} type="button" data-sweep className={k === x ? "on" : ""} aria-pressed={k === x} onClick={() => setTap(x)}>{DAYS[x].tab}</button>)}</div>
      <div className={`days3 ${k}`} key={k}>{DAYS[k].cells.map(([d, e, r], i) => <div key={d} className={i ? "after" : ""}><em>{d}</em><strong>{e}</strong><p>{r}</p></div>)}</div>
      <p className={`wait-api ${show(step, 4)}`}><span>Managed Agents 里的同一件事</span><b>requires_action</b><i>停下等人</i><b>user.tool_confirmation</b><i>批，或者不批</i></p>
    </Frame>
  );
}

function ApproveSlide() {
  const step = useStep("approve");
  const [pick, setPick] = useState<"go" | "back" | null>(null);
  return (
    <Frame slideId="approve" eyebrow="批准到了，任务醒过来" title="先别退，拿出来对一对">
      <div className="wait-row">
        <div className="wait-card"><em>周一送审的</em><strong>退 200 元</strong><p><span>哪一单</span>9917</p><p><span>退给谁</span>客户 A</p></div>
        <div className="wait-mid"><b>2 天</b><span>订单被改过</span></div>
        <div className="wait-card now"><em>现在这一单</em><strong>退 300 元</strong><p><span>哪一单</span>9917</p><p><span>退给谁</span>客户 A</p>
          <div className="wait-go"><button type="button" data-sweep className={pick === "go" ? "bad" : ""} onClick={() => setPick("go")}>放行</button><button type="button" data-sweep className={pick === "back" ? "good" : ""} onClick={() => setPick("back")}>重新送审</button></div></div>
      </div>
      <p className="wait-say" role="status">{pick === "go" ? "拿周一的 200，去批今天的 300？主管可没点这个头。" : pick === "back" || step >= 3 ? "内容变了，旧的批准就不算数，重新问一次。" : "哪一单、退给谁、退多少，三样都要对上。"}</p>
    </Frame>
  );
}

const HOST_ROWS = [["循环在哪儿跑", "你自己的服务里", "Anthropic 托管"], ["会话状态", "你存，你恢复", "平台上一直留着"], ["连接断了", "自己写怎么接", "重新连上，补拉历史事件"], ["agent 配置", "就是你的代码", "带版本号，会话能固定一版"], ["工具在哪儿跑", "你的环境", "托管沙箱，也能接你自己的"]];
function HostSlide() {
  const step = useStep("host");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const lit = tap !== null ? [tap] : !isClassroom ? [0] : [[0], [1, 2], [3], [4], [0, 1, 2, 3, 4]][Math.min(step, 4)];
  return (
    <Frame slideId="host" eyebrow="这一大套，谁来维护" title="自己写循环，还是交给平台？" compact>
      <Grid className="host-grid" head={["", "Messages API 自己写", "Managed Agents"]} rows={HOST_ROWS} lit={lit} onPick={(r) => setTap(r === tap ? null : r)} />
    </Frame>
  );
}

function PickSlide() {
  return (
    <Frame slideId="pick" eyebrow="六条要求，一条一条分" title="这条要求，指向哪一边？" compact>
      <Sorter label="题干里有这么一句" bins={[{ id: "self", name: "自己写循环", tone: "sunshine" }, { id: "managed", name: "Managed Agents", tone: "sky" }]} items={[
        { text: "会话状态必须存在我们自己的数据库里", to: "self", chip: "状态放自己家", why: "存放位置要自己说了算，循环就得自己托管。", no: "托管的会话，是存在平台上的。" },
        { text: "团队只有两个人，不想维护状态机和沙箱", to: "managed", chip: "人手少", why: "循环、会话、沙箱都有人管，两个人才忙得过来。", no: "自己写，恢复逻辑和沙箱全是这两个人的活。" },
        { text: "合同写明零数据保留", to: "self", chip: "零数据保留", why: "会话要在平台上留存，这条约束就过不去，自己托管更稳。", no: "平台上的会话，会一直留到你删掉，先看合同。" },
        { text: "客户端断线了，要能重新接上事件流", to: "managed", chip: "断线重连", why: "会话在平台上一直在，事件流可以重新接。", no: "自己写也能做到，可这正是托管现成给你的。" },
        { text: "每一步之间，要插我们自己写的风控判断", to: "self", chip: "完全控制流程", why: "要一步一步都捏在手里，循环就放在自己代码里。", no: "循环在别人那儿跑，你能插手的地方就有限。" },
        { text: "想给 agent 配置留版本，会话固定在某一版", to: "managed", chip: "配置带版本", why: "平台上的 agent 配置本来就带版本号。", no: "自己写当然也行，但这一条是托管自带的。" }
      ]} end={<>没有谁更高级。<br />题干里的约束，替你选好了。</>} />
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="给 task-4471 填一张恢复表" compact>
      <SheetMaker practiceId="recovery" storeKey="recovery" title="task-4471 · 恢复表" doneTitle="断在哪儿都接得上" next="再挑战一下：退款前面插一步“超额要主管批准”，恢复的时候，要核对哪几样？"
        sample={{ read: "直接重做，不用键", key: "task-4471:3，任务号加步骤号", when: "退款成功、拿到结果之后，马上记", store: "做完哪步、工具结果、订单状态，外加模型和提示词版本", wait: "存成一条等待记录，进程放走", gap: "都只退一次、回一封：记了就跳过，没记就带同一个键重试" }}
        fields={[
          { id: "read", name: "查订单", ask: "查订单查到一半断了，怎么办？", picks: [{ t: "直接重做，不用键" }, { t: "停下来，等人工确认", no: "它只是看一眼，不改任何东西，多看一次没关系。" }] },
          { id: "key", name: "退款的键", ask: "退款这一步，幂等键怎么拼？", picks: [{ t: "每次重试，新生成一个随机数", no: "每次都不一样，支付系统会当成好几笔。" }, { t: "任务号加步骤号：task-4471:3" }, { t: "用当前时间，精确到毫秒", no: "重试的时候时间早变了，又成了新的一笔。" }] },
          { id: "when", name: "什么时候记", ask: "退款的检查点，写在哪一刻？", picks: [{ t: "调用退款之前，先记成已完成", no: "一断，系统以为退过了，客户永远等不到钱。" }, { t: "等回复也发完了，一起记", no: "中间那段太长，断在里面就说不清做到哪儿了。" }, { t: "退款成功、拿到结果之后，马上记" }] },
          { id: "store", name: "记些什么", ask: "检查点里放什么？", picks: [{ t: "做完哪步、工具结果、订单状态、模型和提示词版本" }, { t: "模型中间想过的内容，原样存", no: "换个模型版本就读不懂了，甚至读成别的意思。" }] },
          { id: "wait", name: "等主管批", ask: "超额了要等主管，怎么等？", picks: [{ t: "进程 sleep，醒来看一眼", no: "发一次版，它就再也醒不来了。" }, { t: "存成一条等待记录，进程放走" }, { t: "等一小时没人理，就自动通过", no: "没人点头，钱就不该动。" }] },
          { id: "gap", name: "钱退了信没发", ask: "断在退款之后、回复之前，客户会怎样？", picks: [{ t: "会被退两次，只能人工追回来", no: "带着同一个键重试，支付系统只认一次。" }, { t: "退一次，但永远收不到回复", no: "恢复以后会接着走第 4 步，回复会补发。" }, { t: "退一次，收到一封回复" }] }
        ]} />
    </Frame>
  );
}

function VerifySlide() {
  return (
    <Frame slideId="verify" eyebrow="评审会上听到这几句" title="先别点头，问一句再说" tone="night">
      <Traps step={useStep("verify")} items={[
        { say: "写了检查点，稳了", fix: "中间还有一道缝", note: "动钱、发信的，键也得带上" },
        { say: "模型想的也原样存下来", fix: "换个版本，可能就用不上", note: "只存事实，谁读都一样" },
        { say: "主管很快就批，先 sleep 着", fix: "他快，架不住你们发版", note: "存成一条记录，批了再叫醒" },
        { say: "这任务断过？没人说啊", fix: "每次恢复，记一行", note: "从哪接的、什么模型、哪版提示词" }
      ]} />
    </Frame>
  );
}

/* 两道题干，圈出关键的词 */
const STEMS = [
  { lv: "直接问的", en: <>After every deployment, all running tasks <mark>start again from step one</mark>. What is missing?</>, ans: "进程外面的检查点", why: "从头来，说明进度只在内存里" },
  { lv: "拐了个弯的", en: <>The refund succeeded, but <mark>the checkpoint was never written</mark>, and the step <mark>runs again</mark>. What prevents a second refund?</>, ans: "固定的幂等键，下游去重", why: "多写检查点，补不上这道缝" }
];
function StemsSlide() {
  const step = useStep("stems");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number[]>([]);
  const open = (i: number) => tap.includes(i) || (isClassroom && step >= i * 2 + 1);
  return (
    <Frame slideId="stems" eyebrow="1.2 在卷子上的样子" title="都在说“断了”，答案差一层">
      <div className="stems">{STEMS.map((s, i) => (
        <button key={s.lv} type="button" data-sweep className={`stem ${open(i) ? "open" : ""}`} aria-expanded={open(i)} onClick={() => setTap(tap.includes(i) ? tap.filter((n) => n !== i) : [...tap, i])}>
          <small>{s.lv}</small><p>{s.en}</p><b>{open(i) ? <>{s.ans}<i>{s.why}</i></> : "先自己答，再点开"}</b>
        </button>))}</div>
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} title="断了不怕，怕的是接错" />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <CutsSlide key="cuts" />, <StoreSlide key="store" />, <LayersSlide key="layers" />, <GrainSlide key="grain" />, <FactsSlide key="facts" />, <UpgradeSlide key="upgrade" />,
  <IdemSlide key="idem" />, <CodeSlide key="code" />, <GapSlide key="gap" />, <WaitSlide key="wait" />, <Check key="check" title="等主管的这两天，怎么等？" />, <ApproveSlide key="approve" />,
  <HostSlide key="host" />, <PickSlide key="pick" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <StemsSlide key="stems" />, <WrapSlide key="wrap" />
];
