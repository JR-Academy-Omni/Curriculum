import { useState } from "react";

import { Check, CodeStage, Cover, Sheet, SheetMaker, Sorter, Track, Traps, Wrap } from "./components/scenes";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["重启", "部署", "限流", "检查点", "幂等键", "审批"]} title={<>断了，<br />还接得上吗</>} lead="长任务一定会断，我们来准备好怎么接"
    pts={[["四个问题", "断了以后先答它们"], ["两层保险", "检查点，加幂等键"], ["恢复表", "钱退了信没发，怎么办"]]}
    art={<Sheet tone="coral" head="task-4471" tag="断在这儿" rows={[["第 3 步", "退款，成功了"], ["第 4 步", "回复客户，还没发"], ["进程", "没了"]]} />} />;
}

function FourSlide() {
  const step = useStep("four");
  return (
    <Frame slideId="four" eyebrow="断了以后" title="四个问题，提前答好">
      <Track step={step} items={[
        { short: "状态放哪", big: "放在进程外面", text: "数据库、对象存储都行。只放内存里，一重启就什么都没了。", art: <div className="mem"><i className="gone">内存</i><i>数据库</i></div> },
        { short: "从哪接", big: "从最后一个检查点", text: "做完一步有意义的，就记一笔。回来从那一笔往下接。", art: <div className="steps-line">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n < 4 ? "ok" : n === 4 ? "cut" : ""}>{n}</i>)}</div> },
        { short: "换了模型", big: "只记事实", text: "做完哪步、工具回了什么、订单现在怎样。谁来读都一样。", art: <div className="mem"><i className="gone">模型才懂的草稿</i><i>订单已付款</i></div> },
        { short: "重做一遍", big: "读没事，写要命", text: "查十次订单没关系，退两次款就是事故。", art: <div className="mem"><i>查订单 ×2</i><i className="gone">退款 ×2</i></div> }
      ]} />
    </Frame>
  );
}

const GRAINS = [{ t: "从不记", redo: 73, time: "约 29 分钟" }, { t: "每 25 步", redo: 23, time: "约 9 分钟" }, { t: "每 5 步", redo: 3, time: "约 72 秒" }, { t: "每一步", redo: 1, time: "最多 24 秒" }];
function GrainSlide() {
  const step = useStep("grain");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const at = tap ?? (isClassroom && step >= 2 ? 3 : 0);
  const every = [0, 25, 5, 1][at];
  const from = 73 - GRAINS[at].redo;
  return (
    <Frame slideId="grain" eyebrow="老师算一笔" title="第 73 步断了，要白干多久？" tone="night">
      <div className="hundred" aria-hidden>{Array.from({ length: 100 }, (_, i) => <i key={i} className={`${i < 73 ? (i >= from ? "redo" : "ok") : ""} ${every && (i + 1) % every === 0 && i < 73 ? "save" : ""} ${i === 72 ? "cut" : ""}`} />)}</div>
      <div className="grain-row">
        <div className="pills" role="group" aria-label="多久记一次">{GRAINS.map((g, i) => <button key={g.t} type="button" data-sweep className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setTap(i)}>{g.t}</button>)}</div>
        <p className="grain-say" role="status"><small>断了以后重做</small><b>{GRAINS[at].time}</b></p>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>一次工具调用加它的结果，<span className="marker">记一笔刚刚好</span></p>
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
    <Frame slideId="code" eyebrow="十行代码" title="先查，再做，再记下来">
      <CodeStage step={useStep("code")} title="run_step.py" code={CODE} notes={[
        { lines: [2, 2], big: "一个不会变的键", text: "task-4471:3。重试十次，还是它。" },
        { lines: [4, 6], big: "做过了就不做", text: "直接拿上次的结果。" },
        { lines: [8, 8], big: "把键一起递过去", text: "让下游也认得出是同一笔。" },
        { lines: [10, 11], big: "先记，再往下走", text: "记好了，这一步才算完。" }
      ]} />
    </Frame>
  );
}

const CUTS = ["退款之前", "退了，还没记", "记了，还没回复", "都做完了"];
function GapSlide() {
  const step = useStep("gap");
  const { isClassroom } = useLesson();
  const [cut, setCut] = useState<number | null>(null);
  const [key, setKey] = useState(true);
  const at = cut ?? (isClassroom && step >= 1 ? 1 : null);
  const refunds = at === 1 && !key ? 2 : 1;
  const tale = at === null ? "点一个时刻，把进程杀掉" : at === 0 ? "还没动钱，回来照做就行" : at === 1 ? (key ? "又调了一次退款，支付系统认得这个键，只还回原来的结果" : "又调了一次退款，支付系统当成新的一笔，真退了") : at === 2 ? "检查点说退过了，直接去发回复" : "没什么可重做的";
  return (
    <Frame slideId="gap" eyebrow="你来当一回坏人" title="在哪一刻，把进程杀掉？" tone="night">
      <div className="kill-line">
        {["退款", "记检查点", "回复客户"].map((name, i) => <div key={name} className="kill-part">
          <button type="button" data-sweep className={`bolt ${at === i ? "on" : ""}`} aria-pressed={at === i} onClick={() => setCut(i)}><b>⚡</b>{CUTS[i]}</button>
          <div className={`kstep ${at !== null && i < at ? "ok" : at !== null ? "wait" : ""}`}>{name}</div></div>)}
        <button type="button" data-sweep className={`bolt ${at === 3 ? "on" : ""}`} aria-pressed={at === 3} onClick={() => setCut(3)}><b>⚡</b>{CUTS[3]}</button>
      </div>
      <div className="kill-foot">
        <button type="button" className={`key-switch ${key ? "on" : ""}`} data-sweep aria-pressed={key} onClick={() => setKey(!key)}><i />幂等键{key ? "开着" : "关了"}</button>
        <p role="status">{tale}</p>
      </div>
      <div className={`kill-out ${at === null ? "idle" : ""}`}>
        <p className={refunds > 1 ? "bad" : ""}><b>{at === null ? "?" : refunds}</b>次退款</p><p><b>{at === null ? "?" : 1}</b>封回复</p>
      </div>
    </Frame>
  );
}

function HostSlide() {
  return (
    <Frame slideId="host" eyebrow="循环放哪儿跑" title="这条要求，指向哪一边？" compact>
      <Sorter label="题干里有这么一句" bins={[{ id: "self", name: "自己写循环", tone: "sunshine" }, { id: "managed", name: "Managed Agents", tone: "sky" }]} items={[
        { text: "会话状态必须存在我们自己的数据库里", to: "self", chip: "状态放自己家", why: "存放位置要自己说了算，循环就得自己托管。", no: "托管的会话，是存在平台上的。" },
        { text: "团队只有两个人，不想维护状态机和沙箱", to: "managed", chip: "人手少", why: "循环、会话、沙箱都有人管，两个人才忙得过来。", no: "自己写，恢复逻辑和沙箱全是这两个人的活。" },
        { text: "合同写明零数据保留", to: "self", chip: "零数据保留", why: "会话要在平台上留存，这条约束就过不去，自己托管更稳。", no: "Managed Agents 的会话会一直留到你删掉，先看合同。" },
        { text: "客户端断线了，要能重新接上事件流", to: "managed", chip: "断线重连", why: "会话在平台上一直在，事件流可以重新接。", no: "自己写也能做到，可这正是托管现成给你的。" },
        { text: "每一步之间，要插我们自己写的风控判断", to: "self", chip: "完全控制流程", why: "要一步一步都捏在手里，循环就放在自己代码里。", no: "循环在别人那儿跑，你能插手的地方就有限。" },
        { text: "想给 agent 配置留版本，会话固定在某一版", to: "managed", chip: "配置带版本", why: "平台上的 agent 配置本来就带版本号。", no: "自己写当然也行，但这一条是托管自带的。" }
      ]} end={<>没有谁更高级。<br />题干里的约束，替你选好了。</>} />
    </Frame>
  );
}

function ApproveSlide() {
  const step = useStep("approve");
  const [pick, setPick] = useState<"go" | "back" | null>(null);
  return (
    <Frame slideId="approve" eyebrow="超额退款，等主管点头" title="等两天，系统里只留一条记录">
      <div className="wait-row">
        <div className="wait-card"><em>等待中</em><strong>task-4471</strong><p><span>停在</span>第 3 步，退款</p><p><span>等谁</span>值班主管</p><p><span>批什么</span>退 200 元给客户 A</p></div>
        <div className={`wait-mid ${show(step, 1)}`}><b>2 天</b><span>进程：0 个</span></div>
        <div className={`wait-card now ${show(step, 2)}`}><em>批准来了</em><strong>退 300 元</strong><p><span>批的是</span>200 元</p><p><span>订单现在</span>300 元</p>
          <div className="wait-go"><button type="button" data-sweep className={pick === "go" ? "bad" : ""} onClick={() => setPick("go")}>放行</button><button type="button" data-sweep className={pick === "back" ? "good" : ""} onClick={() => setPick("back")}>重新送审</button></div></div>
      </div>
      <p className="wait-say" role="status">{pick === "go" ? "拿两天前的 200，去批今天的 300？主管可没点这个头。" : pick === "back" ? "对。内容变了，旧的批准就作废，重新问一次。" : "批准来了，先核对，再动钱。"}</p>
    </Frame>
  );
}

function PracticeSlide() {
  return (
    <Frame slideId="practice" eyebrow="你来做" title="填一张恢复表：退款流程" compact>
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
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="这几句话，先别急着说" tone="night">
      <Traps step={step} items={[
        { say: "写了检查点，稳了", fix: "中间还有一道缝", note: "动钱、发信的，键也得带上" },
        { say: "模型想的也原样存下来", fix: "换个版本就读不懂", note: "只存事实，谁读都一样" },
        { say: "这任务断过？没人说啊", fix: "每次恢复，记一行", note: "从哪接的、什么模型、哪版提示词" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <FourSlide key="four" />, <GrainSlide key="grain" />, <CodeSlide key="code" />, <GapSlide key="gap" />, <HostSlide key="host" />, <ApproveSlide key="approve" />,
  <Check key="check" title="等主管的这两天，怎么等？" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
