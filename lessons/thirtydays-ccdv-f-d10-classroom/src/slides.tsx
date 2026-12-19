import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverFan, Range, Runner, Say, Sorter, Stage, Steps, Switch, Tabs, Verdicts } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 10 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["改请求", "等一等", "先确认", "交给批处理"].map((text) => ({ text }))}><CoverFan items={["400", "429", "529"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">先别急着<br />再试一次</h1>
        <p className="lead cover-in">看清是哪种错，<br />再决定要不要重试</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一个<b>会判断的重试方案</b></p>
      </div>
    </Frame>
  );
}

function TriageSlide() {
  return (
    <Frame slideId="triage" eyebrow="分诊台" title="改请求，还是等一等？" compact>
      <Sorter slideId="triage" at={2} bins={[{ id: "fix", name: "去改", note: "请求自己有毛病" }, { id: "wait", name: "等等再试", note: "服务一时忙" }]} items={[
        { text: "400 · 请求写错了，tool_result 的编号对不上", bin: "fix", why: "编号错了，发一百遍还是错" },
        { text: "529 · 服务过载", bin: "wait", why: "它忙不过来，退一步，等等再来" },
        { text: "401 · key 不对", bin: "fix", why: "换对的 key，重试没用" },
        { text: "429 · 你发得太快了", bin: "wait", why: "四百开头里的例外：等够了就能过" },
        { text: "413 · 请求太大了", bin: "fix", why: "缩小它，或者拆开发" },
        { text: "500 · 服务内部出错", bin: "wait", why: "退避着再试几次" }
      ]} done="你的错，去改。它一时忙，等等再试" />
    </Frame>
  );
}

/* 时间线：服务第 8 秒缓过来；三个开关决定请求怎么发 */
const X = (t: number) => 40 + t * 78;

function BackoffSlide() {
  const step = useStep("backoff");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<[boolean, boolean, boolean] | null>(null);
  const [listen, back, cap] = own ?? (isClassroom && Number.isFinite(step) ? ([[false, false, false], [true, false, false], [false, true, false], [false, true, true]] as [boolean, boolean, boolean][])[Math.min(step, 3)] : [false, false, false]);
  const all = listen ? [0, 8.2] : back ? [0, 1.2, 3.4, 7.3, 15.4] : [0, 1, 2, 3, 4, 5, 6, 7, 8.2];
  const tries = cap ? all.slice(0, 4) : all;
  const ok = tries.at(-1)! >= 8;
  const refused = tries.filter((t) => t < 8).length;
  return (
    <Frame slideId="backoff" eyebrow="每个点，是一次请求" title="敲门，也有讲究" tone="night" compact>
      <svg className="timeline" viewBox="0 0 1400 250" role="img" aria-label={`发了 ${tries.length} 次，被挡 ${refused} 次`}>
        <rect x={X(0) - 30} y={70} width={X(8) - X(0) + 30} height={110} rx={30} className="busy" /><rect x={X(8) + 8} y={70} width={1380 - X(8) - 8} height={110} rx={30} className="free" />
        <text x={X(0)} y={46}>服务正忙，响应头写着：等 8 秒</text><text x={X(8) + 30} y={46}>缓过来了</text>
        {tries.map((t, i) => <g key={`${listen}${back}${cap}${i}`} className={t < 8 ? "no" : "yes"} style={{ animationDelay: `${t * 90}ms` }}><circle cx={X(t)} cy={125} r={26} /><text x={X(t)} y={222} textAnchor="middle">{i + 1}</text></g>)}
      </svg>
      <div className="three-sw"><Switch on={listen} onChange={(v) => setOwn([v, back, cap])}>听 retry-after</Switch><Switch on={back} onChange={(v) => setOwn([listen, v, cap])}>退避 + 随机</Switch><Switch on={cap} onChange={(v) => setOwn([listen, back, v])}>最多四次</Switch></div>
      <Say>{listen ? "只白跑一次，等够了就进去了" : ok ? (back ? `被挡 ${refused} 次，越等越久，没有猛敲` : `被挡 ${refused} 次，还在一秒一次地猛敲`) : "四次都没成，停手：走备用方案，或者请用户晚点来"}</Say>
    </Frame>
  );
}

function TimeoutSlide() {
  return (
    <Frame slideId="timeout" eyebrow="客户要退 120 澳元" title="没回话，不等于没做" compact>
      <Runner slideId="timeout" nodes={["你的应用", "网络", "退款系统", "客户账户"]} follow={[[0, 0], [0, 4], [1, 4]]} tracks={[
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

function BatchSlide() {
  const step = useStep("batch");
  const [n, setN] = useState(40);
  return (
    <Frame slideId="batch" eyebrow="先问一句" title="有没有人在等？" tone="night" compact>
      <div className="split mid wide-r">
        <div className="col"><p className="big-num count">{n}<small>千张工单</small></p><Range label="工单数量" min={5} max={50} step={5} value={n} onChange={setN} /><p className="muted drag">拖一下，看费用</p></div>
        <div className="costs"><div><span>实时调用</span><i className="g-coral" style={{ width: `${n * 2}%` }} /></div><div><span>批处理</span><i className="g-mint" style={{ width: `${n}%` }} /></div><p>同样的活，费用是一半</p></div>
      </div>
      <div className={`waits ${show(step, 3)}`}><p className="g-coral"><b>有人在等</b>实时</p><p className="g-mint"><b>没人等，量又大</b>批处理，多数一小时内，最长 24 小时</p></div>
    </Frame>
  );
}

const FILES = [{ name: "合同.pdf", box: 0 }, { name: "破损照片.jpg", box: 1 }, { name: "销售数据.csv", box: 2 }];
const BOXES = ["document", "image", "代码执行的容器"];
const REPLY = [["能读，文字和页面都在", "放错了：PDF 不是图片", "能放，但只想读内容的话，绕远了"], ["放错了：照片不是文档", "看得见，破在左上角", "能放，但只想看一眼的话，绕远了"], ["放错了：要算数，不是要读一遍", "放错了：表格不是图片", "代码来读，算完再画图"]];

function FilesSlide() {
  const step = useStep("files");
  const { isClassroom } = useLesson();
  const [file, setFile] = useState<number | null>(null);
  const [box, setBox] = useState<number | null>(null);
  const taught = isClassroom && Number.isFinite(step) && file === null && box === null;
  const f = file ?? (taught && step === 2 ? 2 : 0), b = box ?? (taught ? [null, 0, 0][Math.min(step, 2)] : null);
  return (
    <Frame slideId="files" eyebrow="先传一次，拿到编号" title="这个文件，放进哪个盒子？" compact>
      <Tabs names={FILES.map((x) => x.name)} now={f} pick={(i) => { setFile(i); setBox(null); }} />
      <div className="boxes">{BOXES.map((x, i) => <button key={x} type="button" className={`box b${i} ${b === i ? (FILES[f].box === i ? "hit" : "miss") : ""}`} onClick={() => { setFile(f); setBox(i); }}><span>{b === i ? FILES[f].name : "　"}</span><b>{x}</b></button>)}</div>
      <Say>{b === null ? "点一个盒子，放进去" : REPLY[f][b]}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="夜里的四万张" compact>
      <ExamQuestion practiceId="tickets"
        en="A nightly job tags 40,000 support tickets, and analysts read the results the next morning. It uses 20 parallel real-time workers and keeps hitting 429 errors. What is the best change?"
        zh="夜间任务给 4 万张工单打标签，分析师第二天早上看结果。现在用 20 个并发实时调用，老是碰到 429。最好怎么改？"
        options={[
          { en: "Add more parallel workers so the queue is finished sooner each night.", zh: "增加并发，让队列早点跑完。", outcome: "wrong:workers" },
          { en: "Retry each 429 at once until every ticket has gone through.", zh: "429 就立刻重试，直到全部通过。", outcome: "wrong:retry" },
          { en: "Submit the tickets through the Message Batches API.", zh: "用 Message Batches API 一次提交。", outcome: "correct" },
          { en: "Switch the workers to streaming responses.", zh: "把这些调用改成流式。", outcome: "wrong:stream" }
        ]} />
    </Frame>
  );
}

const ROUTES: { code: string; name: string; do: string; tone: "good" | "bad" | "warn" }[] = [
  { code: "400", name: "别重试，改请求", do: "抛出去，日志记清楚，让人来改", tone: "bad" },
  { code: "401", name: "别重试，换 key", do: "抛出去，检查 key", tone: "bad" },
  { code: "403", name: "别重试，查权限", do: "这个 key 没有权限，找管理员", tone: "bad" },
  { code: "413", name: "别重试，缩小它", do: "拆开发，或者先传文件再引用", tone: "bad" },
  { code: "429", name: "等够了再试", do: "读 retry-after，它说几秒就几秒", tone: "warn" },
  { code: "500", name: "退避着再试", do: "1 秒、2 秒、4 秒，加点随机，最多 4 次", tone: "warn" },
  { code: "529", name: "退避，再不行走备用", do: "1 秒、2 秒、4 秒，最多 4 次，然后降级", tone: "warn" },
  { code: "超时", name: "先想：会不会做两遍？", do: "没有副作用，按 500 来。有，先去查做了没有", tone: "good" }
];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const at = own ?? (isClassroom && Number.isFinite(step) ? [0, 3, 4, 7][Math.min(step, 3)] : 0);
  const r = ROUTES[at];
  return (
    <Frame slideId="demo" eyebrow="老师的重试函数" title="来一个错误，走哪条路？" tone="night" compact>
      <div className="split wide-r">
        <div className="keys">{ROUTES.map((x, i) => <button key={x.code} type="button" className={i === at ? "on" : ""} aria-pressed={i === at} onClick={() => setOwn(i)}>{x.code}</button>)}</div>
        <Stage tone={r.tone}><div className="col pop-in" key={at}><p className="code-big">{r.code}</p><b>{r.name}</b><p>{r.do}</p></div></Stage>
      </div>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="retry-plan" title="你的重试方案" file="CCDV-F Day 10 · 分流重试方案"
    teacher={["400 请求写错、401 key 不对、403 没权限", "读 retry-after，等够了再试", "先查上一次做了没有，再决定", "夜里四万张工单打标签，晚上一次交上去，早上九点前要结果"]}
    foot="拿一个写错的请求，先试一次"
    steps={[
      { kind: "multi", label: "绝不重试", ask: "哪几个，重试也没用？", outcome: "wrong:bad", hint: "哪个是服务忙？", options: [{ text: "400 请求写错", ok: true }, { text: "529 服务过载", ok: false }, { text: "401 key 不对", ok: true }, { text: "403 没权限", ok: true }] },
      { kind: "pick", label: "遇到 429", ask: "429 来了，怎么办？", outcome: "wrong:limit", hint: "它已经说了等几秒", options: [{ text: "换个线程马上再发", ok: false }, { text: "读 retry-after，等够了再试", ok: true }, { text: "改写提示词", ok: false }] },
      { kind: "pick", label: "退款超时", ask: "退款请求超时了，下一步？", outcome: "wrong:effect", hint: "上一次做了没有？", options: [{ text: "马上再退一次", ok: false }, { text: "当成失败，告诉客户没退", ok: false }, { text: "先查上一次做了没有，再决定", ok: true }] },
      { kind: "write", label: "交给批处理的活", ask: "你手上哪个活，没人在等、量又大？", outcome: "wrong:plan", like: "比如：夜里四万张工单打标签，早上九点前要结果", hint: "什么活，多大量，什么时候要", min: 10 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["先分诊", "先确认", "交批处理"]} links={[
    { name: "API errors", from: "Claude 文档", note: "看错误表，10 分钟", url: "https://platform.claude.com/docs/en/api/errors" },
    { name: "Rate limits", from: "Claude 文档", note: "看 429 和响应头", url: "https://platform.claude.com/docs/en/api/rate-limits" },
    { name: "Batch processing", from: "官方 Notebook", note: "15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/batch_processing.ipynb" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <TriageSlide key="triage" />, <BackoffSlide key="backoff" />, <TimeoutSlide key="timeout" />, <BatchSlide key="batch" />, <FilesSlide key="files" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来判" title="行，还是不行？" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "反正重试三次，总没坏处", ok: false, why: "退款重试一次，就退了两遍" },
      { say: "评测集八千条，晚上用批处理跑", ok: true, why: "没人在等，费用还省一半" },
      { say: "聊天窗口也走批处理，便宜", ok: false, why: "用户盯着空白框，等不了一个小时" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
