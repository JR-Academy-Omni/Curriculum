import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverFan, Range, Runner, Say, Sorter, Stage, Steps, Switch, Tabs } from "./play";

/** Follows the teacher, segment by segment, until the learner touches something. */
function useTaught<T>(slideId: string, list: T[], initial: T): [T, (v: T) => void, number] {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const value = own ?? (isClassroom && Number.isFinite(step) ? list[Math.min(step, list.length - 1)] : initial);
  return [value, setOwn, step];
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 10 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["改请求", "等一等", "先确认", "交批处理"].map((text) => ({ text }))}><CoverFan items={["400", "429", "529"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先别急着<br />再试一次</h1>
        <p className="lead cover-in">看清是哪种错，<br />再决定要不要重试</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：<b>一个会判断的重试方案</b></p>
      </div>
    </Frame>
  );
}

const LOOP_LINES: CodeLine[] = [
  { t: "def label_with_retry(ticket):" },
  { t: "    for _ in range(3):", k: 0 },
  { t: "        try:" },
  { t: "            return label(ticket)", k: 3 },
  { t: "        except Exception:", k: 1 },
  { t: "            time.sleep(1)", k: 2 }
];

const loop = (
  <Frame key="loop" slideId="loop" eyebrow="阿森的夜间任务" title="这几行，会害到谁？" tone="night" compact>
    <CodeLens slideId="loop" file="label_with_retry.py" lines={LOOP_LINES} offset={1} notes={[
      { title: "固定三次", text: "格式不对的工单，三次都被拒，白跑。" },
      { title: "什么错都接", text: "该改的、该等的，混成了同一回事。" },
      { title: "固定睡一秒", text: "大家一起睡，一起醒，一起再撞回去。" },
      { title: "万一已经做成了", text: "调用有副作用，超时再来，就做两遍。" }
    ]} />
  </Frame>
);

type ErrItem = { code: string; name: string; see: string; who: string; todo: string; tone: "good" | "bad" | "warn" };

const CLIENT_ERRS: ErrItem[] = [
  { code: "400", name: "invalid_request_error", see: "请求的格式或内容有问题，比如 tool_result 的 id 对不上", who: "你这边", todo: "读错误信息，改请求，别重发", tone: "bad" },
  { code: "401", name: "authentication_error", see: "key 写错、被撤销，或者过期了", who: "你这边", todo: "核对 key，换一个有效的", tone: "bad" },
  { code: "402", name: "billing_error", see: "账单或付款信息有问题", who: "账户，要人处理", todo: "去控制台查付款方式，报警给管账单的人", tone: "bad" },
  { code: "403", name: "permission_error", see: "key 是真的，但没有权限用这个资源", who: "权限设置", todo: "查组织和工作区的设置", tone: "bad" },
  { code: "404", name: "not_found_error", see: "路径或资源 id 找不到", who: "你这边", todo: "核对路径和 id，比如已删掉的文件", tone: "bad" },
  { code: "413", name: "request_too_large", see: "请求的字节数超过了上限", who: "你这边", todo: "缩小请求，或先传 Files，请求里只放 file_id", tone: "bad" }
];

const SERVER_ERRS: ErrItem[] = [
  { code: "429", name: "rate_limit_error", see: "你发得太快，响应头常带着 retry-after", who: "速度，时机", todo: "等够 retry-after，再试", tone: "warn" },
  { code: "500", name: "api_error", see: "Anthropic 那边出了意外", who: "对方", todo: "看 x-should-retry，退避重试，记下 request-id", tone: "warn" },
  { code: "504", name: "timeout_error", see: "请求在处理中超时，有时也配 500 出现", who: "对方，或请求太长", todo: "退避重试，长请求改流式或批处理", tone: "warn" },
  { code: "529", name: "overloaded_error", see: "整个服务过载，大家都在用", who: "对方", todo: "退避重试，不行就走备用方案", tone: "warn" },
  { code: "409", name: "conflict_error", see: "请求和资源现在的状态冲突", who: "资源状态", todo: "先解决冲突，再重试", tone: "good" }
];

function ErrBoard({ slideId, items, taught, night }: { slideId: string; items: ErrItem[]; taught: number[]; night?: boolean }) {
  const [at, setAt] = useTaught<number>(slideId, taught, 0);
  const r = items[at];
  return (
    <div className={`split wide-r ${night ? "" : "errs"}`}>
      <div className="ekeys">{items.map((x, i) => <button key={x.code} type="button" className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setAt(i)}>{x.code}</button>)}</div>
      <Stage tone={r.tone}>
        <div className="col pop-in" key={at}>
          <p className="code-big">{r.code}</p>
          <b className="err-name">{r.name}</b>
          <p className="er"><b>看到</b>{r.see}</p>
          <p className="er"><b>谁的事</b>{r.who}</p>
          <p className="er"><b>怎么办</b>{r.todo}</p>
        </div>
      </Stage>
    </div>
  );
}

const client = (
  <Frame key="client" slideId="client" eyebrow="分诊台" title="四百开头：先去改" tone="night" compact>
    <ErrBoard slideId="client" night items={CLIENT_ERRS} taught={[0, 0, 0, 1, 2, 3, 4, 5, 5]} />
  </Frame>
);

const server = (
  <Frame key="server" slideId="server" eyebrow="分诊台" title="服务一时忙：才轮到等" tone="night" compact>
    <ErrBoard slideId="server" night items={SERVER_ERRS} taught={[0, 0, 1, 2, 3, 4, 0]} />
  </Frame>
);

const SPEND = [
  { tab: "限流的 429", code: "429", name: "你发得太快", rows: [["retry-after", "有，写着几秒"], ["error code", "没有特别的"], ["怎么办", "等够，再试"]], tone: "good" as const },
  { tab: "花费上限的 429", code: "429", name: "组织的花费上限到了", rows: [["retry-after", "没有"], ["error code", "enforced_spend_limit_reached"], ["怎么办", "别重试，找人调额度"]], tone: "bad" as const },
  { tab: "自己设的上限", code: "400", name: "你在控制台设的线", rows: [["retry-after", "没有"], ["类型", "invalid_request_error"], ["怎么办", "调高或取消，信息里写着恢复时间"]], tone: "warn" as const }
];

function SpendSlide() {
  const [at, setAt] = useTaught<number>("spend", [0, 0, 1, 1, 2, 1], 0);
  const r = SPEND[at];
  return (
    <Frame slideId="spend" eyebrow="同一个 429，两张脸" title="看有没有 retry-after" compact>
      <Tabs names={SPEND.map((x) => x.tab)} now={at} pick={setAt} />
      <Stage tone={r.tone}>
        <div className="col pop-in" key={at}>
          <p className="code-big">{r.code}</p>
          <b className="err-name">{r.name}</b>
          {r.rows.map(([k, v]) => <p key={k} className="er"><b>{k}</b>{v}</p>)}
        </div>
      </Stage>
    </Frame>
  );
}

const triage = (
  <Frame key="triage" slideId="triage" eyebrow="分诊台" title="去改，等一等，还是找人？" compact>
    <Sorter slideId="triage" at={2} bins={[{ id: "fix", name: "去改请求", note: "同样的请求，再发也一样" }, { id: "wait", name: "等一等再试", note: "服务一时忙" }, { id: "person", name: "找人处理", note: "代码解决不了" }]} items={[
      { text: "400 · tool_result 的 id 对不上", bin: "fix", why: "编号错了，发一百遍还是错" },
      { text: "529 · 服务过载", bin: "wait", why: "它忙不过来，退一步，等等再来" },
      { text: "402 · 付款信息有问题", bin: "person", why: "要有人去控制台处理，重试没用" },
      { text: "429 · 带着 retry-after: 12", bin: "wait", why: "它说了等多久，照着等" },
      { text: "413 · 请求超过 128 MB", bin: "fix", why: "缩小它，或先传 Files 再引用" },
      { text: "429 · 没有 retry-after，code 是 enforced_spend_limit_reached", bin: "person", why: "花费上限，等是等不好的，要找人" },
      { text: "401 · key 被撤销了", bin: "fix", why: "换一个有效的 key" },
      { text: "500 · x-should-retry 是 false", bin: "person", why: "别再试了，记下 request-id 找支持" }
    ]} done="改的去改，忙的等等，卡住的找人" />
  </Frame>
);

/* SDK 默认重试 × 外面再包一层 */
function SdkRetrySlide() {
  const [[outer, sdk], setOwn] = useTaught<[boolean, number]>("sdkretry", [[false, 2], [false, 2], [true, 2], [false, 0], [false, 2]], [false, 2]);
  const total = (sdk + 1) * (outer ? 3 : 1);
  const names = ["max_retries = 0", "默认 2", "max_retries = 5"];
  const sdks = [0, 2, 5];
  return (
    <Frame slideId="sdkretry" eyebrow="一张工单，最坏发几次" title="层数是相乘的" tone="night" compact>
      <Tabs names={names} now={sdks.indexOf(sdk)} pick={(i) => setOwn([outer, sdks[i]])} />
      <div className="attempts" aria-label={`最坏发 ${total} 次`}>{Array.from({ length: total }, (_, i) => <i key={`${outer}${sdk}${i}`} style={{ animationDelay: `${i * 50}ms` }} />)}</div>
      <div className="row"><Switch on={outer} onChange={(v) => setOwn([v, sdk])}>外面再包三层重试</Switch><p className="mult">{total} 次<small>四万张最坏 {total * 4} 万次</small></p></div>
      <Say>{outer ? `三乘 ${sdk + 1}，一张工单最坏发 ${total} 次` : sdk === 0 ? "只有你写的这一层" : `SDK 默认：一次请求最多发 ${sdk + 1} 次`}</Say>
    </Frame>
  );
}

/* 时间线：服务第 8 秒缓过来；三个开关决定请求怎么发 */
const X = (t: number) => 40 + t * 78;

function BackoffSlide() {
  const [[listen, back, cap], setOwn] = useTaught<[boolean, boolean, boolean]>("backoff", [[false, false, false], [true, false, false], [false, true, false], [false, true, false], [false, true, false], [false, true, true]], [false, false, false]);
  const all = listen ? [0, 8.2] : back ? [0, 1.2, 3.4, 7.3, 15.4] : [0, 1, 2, 3, 4, 5, 6, 7, 8.2];
  const tries = cap ? all.slice(0, 4) : all;
  const ok = tries.at(-1)! >= 8;
  const refused = tries.filter((t) => t < 8).length;
  return (
    <Frame slideId="backoff" eyebrow="每个点，是一次请求" title="敲门，也有讲究" tone="night" compact>
      <svg className="knock" viewBox="0 0 1400 250" role="img" aria-label={`发了 ${tries.length} 次，被挡 ${refused} 次`}>
        <rect x={X(0) - 30} y={70} width={X(8) - X(0) + 30} height={110} rx={30} className="busy" /><rect x={X(8) + 8} y={70} width={1380 - X(8) - 8} height={110} rx={30} className="free" />
        <text x={X(0)} y={46}>服务正忙，响应头写着：等 8 秒</text><text x={X(8) + 30} y={46}>缓过来了</text>
        {tries.map((t, i) => <g key={`${listen}${back}${cap}${i}`} className={t < 8 ? "no" : "yes"} style={{ animationDelay: `${t * 90}ms` }}><circle cx={X(t)} cy={125} r={26} /><text x={X(t)} y={222} textAnchor="middle">{i + 1}</text></g>)}
      </svg>
      <div className="three-sw"><Switch on={listen} onChange={(v) => setOwn([v, back, cap])}>听 retry-after</Switch><Switch on={back} onChange={(v) => setOwn([listen, v, cap])}>退避 + 随机</Switch><Switch on={cap} onChange={(v) => setOwn([listen, back, v])}>最多四次</Switch></div>
      <Say>{listen ? "只白跑一次，等够了就进去了" : ok ? (back ? `被挡 ${refused} 次，越等越久，没有猛敲` : `被挡 ${refused} 次，还在一秒一次地猛敲`) : "四次都没成，停手：走备用方案，或者请用户晚点来"}</Say>
    </Frame>
  );
}

/* 三根量表：哪一根先满，哪一根就让你吃 429 */
const SCEN = [
  { name: "每张工单带一大段规则", v: [35, 100, 20] },
  { name: "写长文章", v: [20, 30, 100] },
  { name: "海量短问答", v: [100, 25, 20] }
];
const METERS = ["请求数 / 分钟", "输入 token / 分钟", "输出 token / 分钟"];

function LimitSlide() {
  const step = useStep("limit");
  const { isClassroom } = useLesson();
  const [scen, setScen] = useState(0);
  const [cacheOwn, setCacheOwn] = useState<boolean | null>(null);
  useEffect(() => setCacheOwn(null), [step]);
  const cache = cacheOwn ?? (isClassroom && Number.isFinite(step) && step >= 2);
  const widths = SCEN[scen].v.map((v, i) => (i === 1 && cache ? Math.round(v * 0.25) : v));
  const full = widths.findIndex((w) => w >= 100);
  return (
    <Frame slideId="limit" eyebrow="三个数，各管各的" title="哪一根先满？" compact>
      <Tabs names={SCEN.map((x) => x.name)} now={scen} pick={setScen} />
      <div className="meters">{METERS.map((m, i) => (
        <div key={m} className={`meter ${i === full ? "full" : ""}`}><span>{m}</span><div><i style={{ width: `${widths[i]}%` }} /></div><b>{i === full ? "先满" : ""}</b></div>
      ))}</div>
      <div className="row"><Switch on={cache} onChange={setCacheOwn}>规则命中缓存</Switch><Say>{full >= 0 ? `${METERS[full].split(" ")[0]}先满，429 就是它给的` : "三项都有余量，输入这一根缩短了"}</Say></div>
    </Frame>
  );
}

function TimeoutSlide() {
  return (
    <Frame slideId="timeout" eyebrow="客户要退 120 澳元" title="没回话，不等于没做" compact>
      <Runner slideId="timeout" nodes={["你的应用", "网络", "退款系统", "客户账户"]} follow={[[0, 0], [0, 2], [0, 4], [0, 4], [0, 4], [1, 0], [1, 4], [1, 4], [1, 4]]} tracks={[
        { name: "直接重试", frames: [
          { on: 0, say: "发出退款请求", log: "POST refund 120" },
          { on: 2, say: "对方收到了，也退了", log: "refund ok" },
          { on: 1, say: "回话丢在半路，你等到超时", log: "timeout", tone: "warn" },
          { on: 0, say: "“没成功吧？”再发一次", log: "POST refund 120" },
          { on: 3, say: "客户收到了两笔，240", log: "+120  +120", tone: "bad" }
        ] },
        { name: "带上编号", frames: [
          { on: 0, say: "发出请求，带上这笔退款的编号", log: "POST refund 120  id=R-77" },
          { on: 2, say: "对方退了，记下 R-77", log: "R-77 done" },
          { on: 1, say: "回话又丢了，超时", log: "timeout", tone: "warn" },
          { on: 2, say: "重试前先问：R-77 做过了吗？", log: "GET R-77 → done" },
          { on: 3, say: "做过了，不再退。只有一笔", log: "+120", tone: "good" }
        ] }
      ]} />
    </Frame>
  );
}

const mid = (
  <Frame key="mid" slideId="mid" eyebrow="流已经开始了" title="HTTP 200 之后出的错" tone="night" compact>
    <Runner slideId="mid" nodes={["你的代码", "SDK", "API", "用户屏幕"]} follow={[[0, 3], [0, 4], [0, 4]]} tracks={[
      { name: "流里的错", frames: [
        { on: 0, say: "发出流式请求", log: "POST /v1/messages  stream=true" },
        { on: 2, say: "接口先回 200，开始流出文字", log: "HTTP 200" },
        { on: 3, say: "文字一个个出现在屏幕上", log: "event: content_block_delta" },
        { on: 2, say: "走到一半，服务过载了", log: "event: error  overloaded_error", tone: "warn" },
        { on: 1, say: "SDK 不重试，把流结束，抛给你的代码", log: "APIStatusError raised", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

const batch = (
  <Frame key="batch" slideId="batch" eyebrow="四万张工单，交给批处理" title="打包，等，取回，对号" compact>
    <Runner slideId="batch" nodes={["你的程序", "批处理接口", "后台处理", "结果文件"]} follow={[[0, 0], [0, 0], [0, 4], [0, 5], [1, 0], [1, 4], [1, 4]]} tracks={[
      { name: "一步一步走", frames: [
        { on: 0, say: "每张工单一条请求：custom_id 加 params", log: "{\"custom_id\": \"t-00017\", \"params\": {…}}" },
        { on: 1, say: "创建批次，拿回批次 id", log: "processing_status: in_progress" },
        { on: 2, say: "后台各自处理，互不影响", log: "processing: 40000" },
        { on: 0, say: "隔一阵，问一次状态", log: "GET batch → in_progress" },
        { on: 1, say: "每一条都有了结果，状态变成 ended", log: "processing_status: ended", tone: "good" },
        { on: 3, say: "一行一条，用 custom_id 对回工单", log: "{\"custom_id\": \"t-00017\", \"result\": …}", tone: "good" }
      ] },
      { name: "结果有好有坏", frames: [
        { on: 3, say: "每一条，是四种结果之一", log: "succeeded · errored · canceled · expired" },
        { on: 3, say: "succeeded：存下来", log: "t-00017  succeeded", tone: "good" },
        { on: 3, say: "errored：看是请求有毛病，还是服务出错", log: "t-00230  errored", tone: "warn" },
        { on: 3, say: "canceled 和 expired：没做，不收费", log: "t-00981  expired", tone: "warn" },
        { on: 0, say: "只把没成功的重新打包，再交一次", log: "resubmit: 失败的那几条", tone: "good" }
      ] }
    ]} />
  </Frame>
);

const NOT_BATCH = [
  { tab: "有人在等", title: "客服正在通话", text: "要一条回复建议。批次最长 24 小时，没人愿意盯着空白等。" },
  { tab: "要流式", title: "写作助手，一个字一个字出", text: "批次的结果是一整份文件。参数里写 stream: true，会被拒绝。" },
  { tab: "一步等一步", title: "修 bug 的 agent", text: "读文件，再决定改哪里，再跑测试。后一步靠前一步，没法一次写完。" }
];

function NotBatchSlide() {
  const [at, setAt] = useTaught<number>("notbatch", [0, 0, 1, 2, 2], 0);
  const r = NOT_BATCH[at];
  return (
    <Frame slideId="notbatch" eyebrow="便宜也有边界" title="这三种，留在实时" tone="night" compact>
      <Tabs names={NOT_BATCH.map((x) => x.tab)} now={at} pick={setAt} />
      <Stage tone="bad"><div className="col pop-in" key={at}><b>{r.title}</b><p>{r.text}</p><p className="er"><b>办法</b>留在实时请求</p></div></Stage>
    </Frame>
  );
}

const MODELS = [{ name: "Haiku 5.5", pin: 0.1, pout: 0.5 }, { name: "Sonnet 5.5", pin: 2, pout: 10 }];
const money = (x: number) => `$${x >= 10 ? Math.round(x) : x.toFixed(2)}`;

function CostSlide() {
  const [m, setM] = useTaught<number>("cost", [0, 0, 1], 0);
  const [n, setN] = useState(40);
  const real = (n * 1000 * (500 * MODELS[m].pin + 50 * MODELS[m].pout)) / 1e6;
  return (
    <Frame slideId="cost" eyebrow="每张 500 个输入、50 个输出 token" title="拖一拖，算笔账" tone="night" compact>
      <Tabs names={MODELS.map((x) => x.name)} now={m} pick={setM} />
      <div className="split mid wide-r">
        <div className="col"><p className="big-num count">{n}<small>千张工单</small></p><Range label="工单数量" min={5} max={50} step={5} value={n} onChange={setN} /></div>
        <div className="costs"><div><span>实时调用　{money(real)}</span><i className="g-coral" style={{ width: `${n * 2}%` }} /></div><div><span>批处理　{money(real / 2)}</span><i className="g-mint" style={{ width: `${n}%` }} /></div><p>同样的活，费用是一半</p></div>
      </div>
    </Frame>
  );
}

const FILES = [{ name: "合同.pdf", box: 0 }, { name: "破损照片.jpg", box: 1 }, { name: "销售数据.csv", box: 2 }];
const BOXES = ["document", "image", "container_upload"];
const REPLY = [["能读，文字和页面都在", "放错了：PDF 不是图片", "能放，但只想读内容的话，绕远了"], ["放错了：照片不是文档，接口回 400", "看得见，破在左上角", "能放，但只想看一眼的话，绕远了"], ["只能当文字读一遍，算不了数", "放错了：表格不是图片", "代码来读，算完再画图"]];
const FILE_TAUGHT: [number, number | null][] = [[0, null], [0, 0], [1, 1], [2, 2], [2, 2], [2, 2]];

function FilesSlide() {
  const step = useStep("files");
  const { isClassroom } = useLesson();
  const [pick, setPick] = useState<[number, number | null] | null>(null);
  useEffect(() => setPick(null), [step]);
  const [f, b] = pick ?? (isClassroom && Number.isFinite(step) ? FILE_TAUGHT[Math.min(step, 5)] : [0, null]);
  const say = !pick && isClassroom && step === 4 ? "文件属于整个 workspace，file_id 别听用户的" : !pick && isClassroom && step === 5 ? "上传的文件不能再下载，可以设过期" : b === null ? "点一个盒子，放进去" : REPLY[f][b];
  return (
    <Frame slideId="files" eyebrow="先传一次，拿到编号" title="这个文件，放进哪个盒子？" compact>
      <Tabs names={FILES.map((x) => x.name)} now={f} pick={(i) => setPick([i, null])} />
      <div className="boxes">{BOXES.map((x, i) => <button key={x} type="button" className={`box b${i} ${b === i ? (FILES[f].box === i ? "hit" : "miss") : ""}`} onClick={() => setPick([f, i])}><span>{b === i ? FILES[f].name : "　"}</span><b>{x}</b></button>)}</div>
      <Say>{say}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="批次跑完了" compact>
      <ExamQuestion practiceId="results"
        en="A nightly batch of 40,000 ticket-labelling requests has ended. Its counts show 39,412 succeeded, 520 errored and 68 expired. What should the job do next?"
        zh="夜里一个 4 万条工单打标签的批次跑完了：39,412 条成功，520 条出错，68 条过期。接下来该怎么做？"
        options={[
          { en: "Resubmit all 40,000 requests in a new batch so every label comes from one run.", zh: "把 4 万条全部放进新批次重做，让所有标签出自同一次运行。", outcome: "wrong:all" },
          { en: "Match results to tickets by line number and rerun the lines that look empty.", zh: "按行号把结果对回工单，重跑看起来是空的那些行。", outcome: "wrong:position" },
          { en: "Keep the good labels, find the 588 failures by custom_id, fix invalid requests, and resubmit them as a new batch.", zh: "保留成功的标签，用 custom_id 找出 588 条失败的，修好无效请求，再作为新批次提交。", outcome: "correct" },
          { en: "Send the 588 failures to the real-time API at once so they finish before morning.", zh: "把 588 条失败的立刻送进实时接口，赶在早上之前做完。", outcome: "wrong:live" }
        ]} />
    </Frame>
  );
}

const DEMO_LINES: CodeLine[] = [
  { t: "import anthropic as A" },
  { t: "client = A.Anthropic(max_retries=0)", k: 0 },
  { t: "def call(ticket):" },
  { t: "  for n in range(4):" },
  { t: "    try:" },
  { t: "      return label(ticket)" },
  { t: "    except A.EnforcedSpendLimitReachedError:", k: 1 },
  { t: "      raise", k: 1 },
  { t: "    except A.RateLimitError as e:", k: 2 },
  { t: "      time.sleep(retry_after(e))", k: 2 },
  { t: "    except (A.OverloadedError,", k: 3 },
  { t: "            A.InternalServerError):", k: 3 },
  { t: "      time.sleep(2 ** n + random())", k: 3 },
  { t: "    except A.APIStatusError:", k: 4 },
  { t: "      raise", k: 4 },
  { t: "  raise GiveUp(ticket)", k: 5 }
];

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="老师的重试函数" title="一个会判断的循环" tone="night" compact>
    <CodeLens slideId="demo" lines={DEMO_LINES} offset={1} notes={[
      { title: "SDK 的重试先关掉", text: "max_retries=0，只剩这一层循环。" },
      { title: "花费上限，先接", text: "它是 RateLimitError 的子类，放前面，接到就抛出去。" },
      { title: "普通限流", text: "读 retry-after，等够了再试。" },
      { title: "529 和五百开头", text: "2 的 n 次方加随机，最多四次。" },
      { title: "其余带状态码的", text: "400、401、403、404、413，抛出去让人改。" },
      { title: "四次都没成", text: "抛 GiveUp，走备用方案，或请用户晚点来。" }
    ]} />
  </Frame>
);

/* 考试：一段日志，三行三种处理 */
const LOG = [
  { code: "10:02:11  429  retry-after: 12", tag: "等 12 秒" },
  { code: "10:02:23  400  tool_use_id mismatch", tag: "改请求" },
  { code: "10:02:25  529  overloaded_error", tag: "退避" }
];
const EX_OPTS = [
  { t: "Retry all three requests after one second, up to three times each.", ok: false, why: "400 重试三次也一样，429 又早于服务要你等的 12 秒。" },
  { t: "Wait 12 seconds and retry the 429, fix the request behind the 400, and back off before retrying the 529.", ok: true, why: "对。三种情况各有依据：听 retry-after，改请求，退避。" },
  { t: "Retry the 429 and 529 at once, and ignore the 400 as a client-side warning.", ok: false, why: "没听 retry-after；400 也不是警告，是请求被拒了。" },
  { t: "Pause all traffic for an hour, because a 429 means the account is blocked.", ok: false, why: "429 多半只是发得快了，带着 retry-after 的，等几秒就好。" }
];

function ExamSlide() {
  const [sel, setSel, step] = useTaught<number>("exam", [-1, -1, -1, 0, 1, 2, 3], -1);
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const lineOn = (i: number) => !taught || step >= i;
  return (
    <Frame slideId="exam" eyebrow="一段日志，三种处理" title="三行，三个办法" compact>
      <div className="ex-trace">{LOG.map((l, i) => <div key={l.code} className={taught && step === i ? "quote hot" : ""}><code>{l.code}</code><span className={lineOn(i) ? "on" : ""}>{lineOn(i) ? l.tag : ""}</span></div>)}</div>
      <p className="ex-ask">{!taught || step >= 2 ? "Which handling matches this log?" : "先读日志，再看选项"}</p>
      <div className="ex-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setSel(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="retry-plan" title="你的重试方案" file="CCDV-F Day 10 · 分流重试方案"
    teacher={["400 请求写错、401 key 不对、413 请求太大", "读 retry-after，等够了再试", "没有 retry-after，code 是 enforced_spend_limit_reached：停下，找人调额度", "先查上一次做了没有，再决定", "夜里四万张工单打标签，晚上一次交上去，早上九点前要结果"]}
    foot="拿一个写错的请求，先试一次"
    steps={[
      { kind: "multi", label: "绝不重试", ask: "哪几个，重试也没用？", outcome: "wrong:bad", hint: "哪个是服务忙？", options: [{ text: "400 请求写错", ok: true }, { text: "529 服务过载", ok: false }, { text: "401 key 不对", ok: true }, { text: "413 请求太大", ok: true }] },
      { kind: "pick", label: "遇到 429", ask: "429 来了，带着 retry-after: 20，怎么办？", outcome: "wrong:limit", hint: "它已经说了等几秒", options: [{ text: "换个线程马上再发", ok: false }, { text: "读 retry-after，等够了再试", ok: true }, { text: "改写提示词", ok: false }] },
      { kind: "pick", label: "花费上限", ask: "一直 429，没有 retry-after，code 是 enforced_spend_limit_reached。怎么办？", outcome: "wrong:cap", hint: "等，是等不好的", options: [{ text: "退避着一直试", ok: false }, { text: "停下来，找人调额度", ok: true }, { text: "把重试次数加到十次", ok: false }] },
      { kind: "pick", label: "退款超时", ask: "退款请求超时了，下一步？", outcome: "wrong:effect", hint: "上一次做了没有？", options: [{ text: "马上再退一次", ok: false }, { text: "当成失败，告诉客户没退", ok: false }, { text: "先查上一次做了没有，再决定", ok: true }] },
      { kind: "write", label: "交给批处理的活", ask: "你手上哪个活，没人在等、量又大？", outcome: "wrong:plan", like: "比如：夜里四万张工单打标签，早上九点前要结果", hint: "什么活，多大量，什么时候要", min: 10 }
    ]} />
);

const traps = (
  <Frame key="traps" slideId="traps" eyebrow="谁在等？做过没有？" title="实时，批处理，先查再试" compact>
    <Sorter slideId="traps" at={2} bins={[{ id: "live", name: "实时", note: "有人在等" }, { id: "batch", name: "批处理", note: "没人等，量又大" }, { id: "check", name: "先查再试", note: "重来会多出一件事" }]} items={[
      { text: "用户在聊天窗口里，等着看回答", bin: "live", why: "盯着屏幕的人，等不了一小时" },
      { text: "每晚给 8000 条评测打分，早上看", bin: "batch", why: "没人等，量又大，还省一半" },
      { text: "退款请求超时，没收到回话", bin: "check", why: "没回话不等于没退，先查" },
      { text: "客服通话中，要一条回复建议", bin: "live", why: "客户在线上等着" },
      { text: "给上个月的评价打标签，下周才要", bin: "batch", why: "不着急，交给批处理" },
      { text: "发邮件的调用超时了", bin: "check", why: "可能已经发出去了，先确认" }
    ]} done="谁在等，做过没有，两个问题分得开" />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" big={["先分诊", "先确认", "交批处理"]} links={[
    { name: "API errors", from: "Claude 文档", note: "看错误表，10 分钟", url: "https://platform.claude.com/docs/en/api/errors" },
    { name: "Rate limits", from: "Claude 文档", note: "看 429 和响应头", url: "https://platform.claude.com/docs/en/api/rate-limits" },
    { name: "Batch processing", from: "官方 Notebook", note: "15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/batch_processing.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, loop, client, server, <SpendSlide key="spend" />, triage, <SdkRetrySlide key="sdkretry" />, <BackoffSlide key="backoff" />, <LimitSlide key="limit" />,
  <TimeoutSlide key="timeout" />, mid, batch, <NotBatchSlide key="notbatch" />, <CostSlide key="cost" />, <FilesSlide key="files" />, <CheckSlide key="check" />, demo, <ExamSlide key="exam" />,
  practice, traps, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
