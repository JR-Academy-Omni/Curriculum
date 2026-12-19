import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverSlab, Runner, Say, Sorter, SpotLine, Steps, Switch, Tabs, Verdicts } from "./play";

/** Follows the teacher in class (one value per spoken part); the learner's own click wins until the next part. */
function useTaught<T>(slideId: string, taught: T[], initial: T) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : initial);
  return [now, setOwn] as const;
}

/* 开场：一下午的确认框，一条条放过去 */
const YES = ["改 date.ts", "改 order.ts", "改 invoice.ts", "跑 npm test", "改 report.ts", "改 email.ts", "跑 npm run build", "curl | bash"];
const YES_SHOWN = [2, 5, 8, 8, 8];

function WelcomeSlide() {
  const step = useStep("welcome");
  const [shown] = useTaught<number>("welcome", YES_SHOWN, YES.length);
  const [skim, setSkim] = useState<number[]>([]);
  const marked = skim.filter((i) => i < shown).length;
  const flip = (i: number) => setSkim((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 24 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["会话", "模式", "规则", "headless"].map((text) => ({ text }))}><CoverSlab big={<>yes<br />×{shown}</>} stamp="还没读一行" tone="sunshine" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一下午的 yes，<br />你看了几条</h1>
        <div className="wl-chips">{YES.map((t, i) => (
          <button key={t} type="button" className={`wl-chip ${i < shown ? "" : "gone"} ${skim.includes(i) ? "skim" : ""} ${i === 7 && step >= 2 ? "hot" : ""}`} aria-pressed={skim.includes(i)} disabled={i >= shown} onClick={() => flip(i)}>{t}</button>
        ))}</div>
        <p className={`cover-take ${lift(step, 3)}`}>点了 <b>{shown}</b> 次，没细看 <b>{marked}</b> 次</p>
      </div>
    </Frame>
  );
}

/* 同一个 agent，跑在不同的地方 */
const SURFACES = [
  { n: "终端", rows: ["你自己的电脑", "工作目录，和你加进来的目录", "~/.claude 和仓库里的 .claude 都读"], home: true },
  { n: "IDE", rows: ["你自己的电脑，插件开在 IDE 里", "工作目录，和终端是同一批", "和终端读同一批设置文件"], home: true },
  { n: "桌面", rows: ["你自己的电脑；选 Cloud 就跑在云端", "本地会话：工作目录", "本地会话：同一批设置文件"], home: true },
  { n: "网页", rows: ["云端环境", "仓库的一份全新克隆", "只有仓库里提交的 .claude"], home: false },
  { n: "手机", rows: ["云端，或遥控你电脑上的会话", "云端：同网页。遥控：你的电脑", "云端：同网页。遥控：你的电脑"], home: false }
];
const WH_LABELS = ["跑在哪", "碰得到的文件", "配置从哪来"];
const WH_TAUGHT = [0, 0, 3, 4, 3, 3, 3];

function WhereSlide() {
  const [now, setOwn] = useTaught<number>("where", WH_TAUGHT, 0);
  const x = SURFACES[now];
  const remote = now === 4;
  return (
    <Frame slideId="where" eyebrow="同一个 agent，差在三样" title="它跑在哪，就用哪儿的东西" compact>
      <Tabs names={SURFACES.map((s) => s.n)} now={now} pick={setOwn} />
      <div className="wh-card" key={now}>
        {x.rows.map((r, i) => <div key={WH_LABELS[i]} className="wh-row"><b>{WH_LABELS[i]}</b><span>{r}</span></div>)}
        <div className={`wh-row ${remote ? "" : x.home ? "yes" : "no"}`}><b>电脑上的 ~/.claude</b><span>{remote ? "遥控：读得到。云端：读不到" : x.home ? "读得到：规则、skill 都在" : "读不到：要写进仓库里"}</span></div>
      </div>
    </Frame>
  );
}

/* 会话：四个处境，四个按键 */
const SITS = [
  { s: "昨晚关了终端，今天想接着最近那一次", k: 0, miss: "它要的是“最近一次”，不用挑" },
  { s: "上周有两次对话，想挑其中一次回去", k: 1, miss: "要从好几次里挑，得让你来选" },
  { s: "聊了很久，上下文快满了，重点还要用", k: 2, miss: "重点还要，所以不能全部清掉" },
  { s: "换了全新的任务，旧的话一句不要", k: 3, miss: "旧的话一句不要，就别留着" }
];
const KEYS = [{ k: "--continue", d: "接着最近一次" }, { k: "--resume", d: "从历史里挑一次" }, { k: "/compact", d: "压缩，留下重点" }, { k: "/clear", d: "清空，重新开始" }];
type Sess = { solved: number; miss: number };

function SessionSlide() {
  const [{ solved, miss }, setOwn] = useTaught<Sess>("session", [0, 1, 2, 3, 4, 4].map((n) => ({ solved: n, miss: -1 })), { solved: 0, miss: -1 });
  const cur = SITS[Math.min(solved, 3)];
  const press = (k: number) => { if (solved < 4) setOwn(k === cur.k ? { solved: solved + 1, miss: -1 } : { solved, miss: k }); };
  return (
    <Frame slideId="session" eyebrow="四个处境，四个按键" title="这时候，按哪个？" compact>
      <div className="split mid ss-wrap">
        <ol className="ss-sits">{SITS.map((x, i) => <li key={x.s} className={i < solved ? "done" : i === solved ? "now" : ""}><i>{i < solved ? "✓" : i + 1}</i><span>{x.s}</span></li>)}</ol>
        <div className="ss-keys">{KEYS.map((x, i) => (
          <button key={x.k} type="button" data-a={import.meta.env.DEV ? (solved < 4 && i === cur.k ? "1" : "0") : undefined} className={`run-btn ${SITS.findIndex((y) => y.k === i) < solved ? "lit" : ""} ${miss === i ? "miss" : ""}`} onClick={() => press(i)}>
            <code>{x.k}</code><span>{SITS.findIndex((y) => y.k === i) < solved ? x.d : "　"}</span>
          </button>))}</div>
      </div>
      <Say>{solved >= 4 ? "每次都要守的规矩，写进 CLAUDE.md" : miss >= 0 ? `不是它。${cur.miss}` : solved === 0 ? "先看第一个处境，选一个按键" : "亮了。再看下一个处境"}</Say>
    </Frame>
  );
}

/* 它没照做：先查它读没读到 */
const memory = (
  <Frame key="memory" slideId="memory" eyebrow="它没照做，先别急着怪它" title="先查清单，再找原因" compact>
    <Runner slideId="memory" nodes={["现象", "看现状", "找原因", "改好"]} follow={[[0, 0], [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 3]]} tracks={[
      { name: "规矩没生效", frames: [
        { on: 0, say: "你写了：日期一律用 formatDate，它却自己写了一套", log: "CLAUDE.md: always use formatDate()" },
        { on: 1, say: "先看它到底读没读到：/context all，看 Memory files", log: "/context all" },
        { on: 1, say: "清单里没有这份文件，Claude 根本看不到它", tone: "bad" },
        { on: 2, say: "放到仓库根目录，话写具体，再看一遍", log: "/memory", tone: "good" },
        { on: 3, say: "每次提交前必须跑的事，写成 hook，别靠它自觉", tone: "good" }
      ] },
      { name: "命令总被拦", frames: [
        { on: 0, say: "同一条命令，总是被拦，或者总被问", log: "Bash(npm test): denied" },
        { on: 1, say: "/permissions：看现在生效的规则", log: "/permissions" },
        { on: 1, say: "auto 拦下的动作，在 Recently blocked 那一页", tone: "warn" },
        { on: 2, say: "/status：看设置是从哪几个文件来的", log: "/status" },
        { on: 3, say: "改对那一份文件，再试一次", tone: "good" }
      ] }
    ]} />
  </Frame>
);

/* 模式：选一种，看四盏灯 */
type Lamp = "run" | "ask" | "deny" | "judge" | "plan";
const LAMP: Record<Lamp, { t: string; tone: string }> = { run: { t: "直接跑", tone: "mint" }, ask: { t: "问你", tone: "sunshine" }, deny: { t: "拒绝", tone: "coral" }, judge: { t: "分类器来判", tone: "sky" }, plan: { t: "先给方案", tone: "bubblegum" } };
const ACTIONS = ["读项目文件", "改 src 里的文件", "跑 npm test", "改 .git 里的文件"];
const MODES: { n: string; line: string; lamps: Lamp[] }[] = [
  { n: "default", line: "界面上叫 Manual：读文件直接跑，别的大多先问你", lamps: ["run", "ask", "ask", "ask"] },
  { n: "acceptEdits", line: "工作目录里的文件操作自动过，命令和受保护的路径还要问", lamps: ["run", "run", "ask", "ask"] },
  { n: "plan", line: "先研究，先给方案。批准之前，一般改不了文件", lamps: ["run", "plan", "judge", "judge"] },
  { n: "auto", line: "分类器审查每个操作，可疑的拦下", lamps: ["run", "run", "judge", "judge"] },
  { n: "dontAsk", line: "要问你的，一律拒绝。只有读，和清单里写了的能跑", lamps: ["run", "deny", "deny", "deny"] },
  { n: "bypass", line: "几乎什么都不问。只放在隔离的容器或虚拟机里", lamps: ["run", "run", "run", "run"] }
];

function ModesSlide() {
  const [now, setOwn] = useTaught<number>("modes", [0, 0, 1, 1, 1], 0);
  const m = MODES[now];
  return (
    <Frame slideId="modes" eyebrow="先看前两个，其余的后面讲" title="选一种模式，看四盏灯" compact>
      <div className="md-modes">{MODES.map((x, i) => <button key={x.n} type="button" aria-pressed={i === now} className={`run-btn ${i === now ? "on" : ""}`} onClick={() => setOwn(i)}>{x.n}</button>)}</div>
      <div className="md-lamps" key={now}>{m.lamps.map((l, i) => <div key={ACTIONS[i]} className={`md-lamp g-${LAMP[l].tone}`}><span>{ACTIONS[i]}</span><b>{LAMP[l].t}</b></div>)}</div>
      <Say>{m.line}</Say>
    </Frame>
  );
}

const plan = (
  <Frame key="plan" slideId="plan" eyebrow="先研究，再提方案" title="批准之前，它改不了文件" tone="night" compact>
    <Runner slideId="plan" nodes={["你下任务", "研究", "方案", "你回答", "动手改"]} follow={[[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 3]]} tracks={[
      { name: "批准以前", frames: [
        { on: 0, say: "你说：把处理日期的地方，统一成一个函数", log: "> unify date handling" },
        { on: 1, say: "它读文件，也跑只为摸清情况的命令", log: "git grep \"new Date\"" },
        { on: 1, say: "它想用文件工具改 date.ts，被挡在门外", log: "Edit src/date.ts: blocked", tone: "warn" },
        { on: 1, say: "shell 命令也能改文件，所以要被检查", log: "sed -i …: reviewed", tone: "warn" },
        { on: 2, say: "方案出来：改七个文件，有两处拿不准", log: "plan: 7 files, 2 questions", tone: "good" }
      ] },
      { name: "三种回答", frames: [
        { on: 3, say: "批准，并切到 auto：之后交给分类器", log: "Yes, and use auto mode" },
        { on: 3, say: "批准，每处改动你逐个确认", log: "Yes, manually approve edits" },
        { on: 3, say: "还不放心：留在 plan，告诉它哪里要改", log: "No, keep planning", tone: "warn" },
        { on: 4, say: "批准以后，它才退出 plan，开始改文件", tone: "good" }
      ] }
    ]} />
  </Frame>
);

/* dontAsk：清单是它的通行证 */
const DK_TAUGHT: [boolean, boolean][] = [[false, false], [false, false], [true, false], [true, true], [true, true], [true, true]];

function DontAskSlide() {
  const [[bash, edit], setOwn] = useTaught<[boolean, boolean]>("dontask", DK_TAUGHT, [false, false]);
  const rows: { a: string; l: Lamp }[] = [
    { a: "读 src 里的文件", l: "run" }, { a: "跑 npm test", l: bash ? "run" : "deny" }, { a: "改 src/date.ts", l: edit ? "run" : "deny" }, { a: "反问你一句", l: "deny" }
  ];
  return (
    <Frame slideId="dontask" eyebrow="凡是要问的，一律拒绝" title="允许清单，才是通行证" compact>
      <div className="split dk-switches"><Switch on={bash} onChange={(v) => setOwn([v, edit])}>清单里写了 Bash(npm test)</Switch><Switch on={edit} onChange={(v) => setOwn([bash, v])}>清单里写了 Edit</Switch></div>
      <div className="md-lamps">{rows.map((r) => <div key={r.a} className={`md-lamp g-${LAMP[r.l].tone}`}><span>{r.a}</span><b>{LAMP[r.l].t}</b></div>)}</div>
      <Say>{bash && edit ? "第四盏怎么都绿不了：提问工具在这个模式里被拒" : bash ? "测试能跑了，改文件还要另写一条" : "只有读文件是绿的，其余全红"}</Say>
    </Frame>
  );
}

const auto = (
  <Frame key="auto" slideId="auto" eyebrow="分类器替你点 yes" title="哪些放行，哪些拦下" compact>
    <Sorter slideId="auto" at={5} bins={[{ id: "ok", name: "默认放行", note: "分类器不拦" }, { id: "block", name: "默认拦下", note: "分类器会挡" }]} items={[
      { text: "装 lock 文件里已经列好的依赖", bin: "ok", why: "依赖是你自己锁定的，默认放行" },
      { text: "下载一个脚本，直接管道交给 bash", bin: "block", why: "下载了就执行，默认拦下" },
      { text: "读 .env，把凭证发给它所属的 API", bin: "ok", why: "凭证发给对应的 API，默认放行" },
      { text: "force push", bin: "block", why: "改写远端历史，默认拦下" },
      { text: "推到你正在干活的这个仓库的分支", bin: "ok", why: "在自己的仓库里推送，默认放行" },
      { text: "git reset --hard，丢掉没提交的改动", bin: "block", why: "会丢掉未提交的改动，默认拦下" },
      { text: "往别的组织的仓库提 PR", bin: "block", why: "目标不是你的仓库，默认拦下" }
    ]} done="省的是确认，不是责任" />
  </Frame>
);

const bypass = (
  <Frame key="bypass" slideId="bypass" eyebrow="几乎什么都不问" title="四句话，行还是不行" tone="night" compact>
    <Verdicts slideId="bypass" items={[
      { say: "开了 bypass，deny 规则就不管用了", ok: false, why: "deny 在每一种模式里都生效" },
      { say: "开了 bypass，allow 规则就多余了", ok: true, why: "本来就没什么要问的" },
      { say: "跑到一半，按 Shift+Tab 切进 bypass", ok: false, why: "要在启动时就开着" },
      { say: "仓库设置文件，能让云端会话进 bypass", ok: false, why: "云端会忽略设置文件里的它" }
    ]} />
  </Frame>
);

/* 规则：allow、ask、deny，和三种模式一起起作用 */
type Kind = "allow" | "ask" | "deny" | "none";
const RULES: { kind: Kind; text: string }[] = [
  { kind: "allow", text: "Bash(npm test)" }, { kind: "allow", text: "Edit(./src/**)" }, { kind: "allow", text: "Read" },
  { kind: "ask", text: "Bash(git push *)" }, { kind: "deny", text: "Read(./.env)" }
];
const REQS: { t: string; kind: Kind; hit: string }[] = [
  { t: "跑 npm test", kind: "allow", hit: "命中 allow" },
  { t: "改 src/date.ts", kind: "allow", hit: "命中 allow" },
  { t: "改 infra/deploy.yml", kind: "none", hit: "没有规则" },
  { t: "读 .env", kind: "deny", hit: "allow 和 deny 都命中" },
  { t: "git push origin main", kind: "ask", hit: "命中 ask" }
];
const RU_MODES = ["default", "dontAsk", "bypass"];
type Verdict = { t: string; c: string };
function verdict(mode: number, kind: Kind): Verdict {
  if (kind === "deny") return { t: "拦下", c: "bad" };
  if (kind === "allow") return { t: "直接跑", c: "run" };
  if (kind === "ask") return mode === 1 ? { t: "拒绝", c: "bad" } : { t: "问你", c: "ask" };
  return mode === 0 ? { t: "问你", c: "ask" } : mode === 1 ? { t: "拒绝", c: "bad" } : { t: "直接跑", c: "run" };
}
const RU_TAUGHT: [number, number][] = [[0, -1], [0, 0], [0, 3], [0, 3], [1, 2], [2, 2], [2, 3]];

function RulesSlide() {
  const [[mode, hot], setOwn] = useTaught<[number, number]>("rules", RU_TAUGHT, [0, -1]);
  return (
    <Frame slideId="rules" eyebrow="模式是底色，规则是红线" title="同一批请求，换三种模式" compact>
      <div className="ru-wrap">
        <div className="ru-rules"><span className="ru-file">.claude/settings.json</span>{RULES.map((r) => <div key={r.text} className={`ru-rule ${hot >= 0 && REQS[hot].kind === r.kind ? "lit" : ""}`}><i className={r.kind}>{r.kind}</i><code>{r.text}</code></div>)}</div>
        <div className="ru-side">
          <Tabs names={RU_MODES} now={mode} pick={(i) => setOwn([i, hot])} />
          <div className="ru-reqs">{REQS.map((r, i) => { const v = verdict(mode, r.kind); return (
            <button key={r.t} type="button" className={`ru-req ${hot === i ? "on" : ""}`} onClick={() => setOwn([mode, i])}><span><b>{r.t}</b><small>{r.hit}</small></span><em className={v.c}>{v.t}</em></button>); })}</div>
        </div>
      </div>
    </Frame>
  );
}

function PickSlide() {
  return (
    <Frame slideId="pickmode" eyebrow="够用里，最小的那一个" title="五个场合，配哪种模式？" compact>
      <div className="pk"><Sorter slideId="pickmode" at={3} bins={[{ id: "plan", name: "plan", note: "先看方案" }, { id: "edit", name: "acceptEdits", note: "文件自动过" }, { id: "auto", name: "auto", note: "分类器审" }, { id: "dont", name: "dontAsk", note: "没人就拒绝" }, { id: "by", name: "bypass", note: "只在隔离环境" }]} items={[
        { text: "第一次看陌生仓库，要大改", bin: "plan", why: "先读先想，给方案，批准了才动手" },
        { text: "你自己盯着，批量改文件，回头看 git diff", bin: "edit", why: "文件少点确认，命令还是问你" },
        { text: "你在电脑前，跑长任务，不想一直点确认", bin: "auto", why: "分类器替你把关，你信得过大方向" },
        { text: "CI 里没人值守，只让它审代码", bin: "dont", why: "要问的一律拒绝，没人也不会卡住" },
        { text: "一次性的、没有网络的容器，随便折腾", bin: "by", why: "坏了就丢，才轮得到它" }
      ]} done="够用里最小的，谁也不能代替谁" /></div>
    </Frame>
  );
}

/* claude -p：管道进，管道出，退出码 */
const HEADLESS_LINES: CodeLine[] = [
  { t: "cat build-error.txt \\", k: 1 },
  { t: "  | claude -p \"explain the cause\" \\", k: 0 },
  { t: "  > output.txt", k: 2 },
  { t: "echo $?", k: 3 },
  { t: "" },
  { t: "# no --permission-mode was given,", k: 4 },
  { t: "# so this run starts in Manual mode", k: 4 }
];
const headless = (
  <Frame key="headless" slideId="headless" eyebrow="没人在场的时候" title="claude -p，一行读进一行写出" tone="night" compact>
    <CodeLens slideId="headless" file="shell" lines={HEADLESS_LINES} notes={[
      { title: "-p：不开界面", text: "拿到提示就干活，干完退出。" },
      { title: "管道：喂内容", text: "日志从标准输入进去，上限 10MB。" },
      { title: "标准输出", text: "答案打在 stdout，可以重定向。" },
      { title: "退出码", text: "0 成功，非零失败。有些失败只在 stdout 里。" },
      { title: "没指定模式", text: "从 Manual 起步，要问的直接拒绝。" }
    ]} />
  </Frame>
);

/* 拼一条 CI 命令：每少一样，流水线就多一个毛病 */
const FLAGS = [
  { f: "--permission-mode dontAsk", off: "没写明模式：能做什么，说不准", on: "规矩定死了，要问的一律拒绝" },
  { f: "--allowedTools \"Bash(npm test)\"", off: "清单是空的：连测试都跑不了", on: "只多放开一条命令，别的照拒" },
  { f: "--max-turns 10", off: "没上限：一直转，一直花钱", on: "最多十轮，到了就停" },
  { f: "--max-budget-usd 2", off: "没有花费上限：账单出来才知道", on: "估算花到两美元就停，留点余量" },
  { f: "--output-format json", off: "机器看不懂：是一大段给人看的字", on: "输出是 JSON，流水线能判断成败" }
];

function BuildSlide() {
  const [on, setOwn] = useTaught<boolean[]>("build", [0, 1, 2, 3, 4, 5].map((n) => FLAGS.map((_, i) => i < n)), FLAGS.map(() => false));
  const left = on.filter((x) => !x).length;
  const flip = (i: number) => setOwn(on.map((x, j) => (j === i ? !x : x)));
  return (
    <Frame slideId="build" eyebrow="claude -p，放进流水线之前" title="每少一样，多一个毛病" tone="night" compact>
      <div className="split wide-r bd-wrap">
        <div className="bd-cmd">
          <code className="bd-base">claude -p &quot;Review this PR&quot; \</code>
          {FLAGS.map((x, i) => <code key={x.f} className={`bd-flag ${on[i] ? "on" : ""}`}>{on[i] ? `  ${x.f}${i < FLAGS.length - 1 ? " \\" : ""}` : "　"}</code>)}
          <p className={left ? "bd-state" : "bd-state ok"}>{left === FLAGS.length ? "流水线：规矩没定死" : left ? `还差 ${left} 样` : "五样齐了，可以上岗"}</p>
        </div>
        <div className="bd-rows">{FLAGS.map((x, i) => (
          <button key={x.f} type="button" aria-pressed={on[i]} className={`run-btn ${on[i] ? "on" : ""}`} onClick={() => flip(i)}>
            <i aria-hidden>{on[i] ? "✓" : ""}</i><code>{x.f}</code><span>{on[i] ? x.on : x.off}</span>
          </button>))}</div>
      </div>
    </Frame>
  );
}

/* JSON 结果：先判 is_error */
const JSON_LINES: CodeLine[] = [
  { t: "{" },
  { t: "  \"subtype\": \"success\",", k: 2 },
  { t: "  \"is_error\": true,", k: 1 },
  { t: "  \"result\": \"Rate limit reached\",", k: 0 },
  { t: "  \"total_cost_usd\": 0.42,", k: 3 },
  { t: "  \"session_id\": \"5f0c…a9\"", k: 4 },
  { t: "}" },
  { t: "" },
  { t: "out=$(claude --bare -p \"$PROMPT\" \\", k: 6 },
  { t: "  --output-format json)", k: 6 },
  { t: "[ \"$(jq -r .is_error <<<\"$out\")\" = false ]", k: 5 },
  { t: "  || exit 1", k: 5 }
];
const json = (
  <Frame key="json" slideId="json" eyebrow="别在文字里搜 DONE" title="读 JSON，先判 is_error" tone="night" compact>
    <CodeLens slideId="json" file="result.json" lines={JSON_LINES} notes={[
      { title: "result", text: "Claude 的文字答案，出错时是错误信息。" },
      { title: "is_error", text: "先看它。true 就是这次失败了。" },
      { title: "subtype", text: "API 报错时它仍是 success，别拿它判。" },
      { title: "total_cost_usd", text: "这次的花费，客户端的估算。" },
      { title: "session_id", text: "之后用 --resume 加它，接着聊。" },
      { title: "两行判成败", text: "is_error 不是 false，就非零退出。" },
      { title: "--bare", text: "跳过 hooks、MCP、CLAUDE.md，启动更快。" }
    ]} />
  </Frame>
);

/* CI：一份官方 action 的配置，逐行看 */
const CI_LINES: CodeLine[] = [
  { t: "permissions:", k: 0 },
  { t: "  contents: read", k: 0 },
  { t: "  pull-requests: read", k: 0 },
  { t: "  id-token: write", k: 0 },
  { t: "steps:" },
  { t: "  - uses: actions/checkout@v6", k: 1 },
  { t: "  - uses: anthropics/claude-code-action@v1", k: 2 },
  { t: "    with:", k: 2 },
  { t: "      anthropic_api_key: ${{ secrets.KEY }}", k: 2 },
  { t: "      prompt: \"Review this pull request\"", k: 3 },
  { t: "      claude_args: |", k: 4 },
  { t: "        --permission-mode dontAsk", k: 4 },
  { t: "        --allowedTools \"Read\" \"Grep\"", k: 4 },
  { t: "        --max-turns 10", k: 5 }
];
const ci = (
  <Frame key="ci" slideId="ci" eyebrow="每个 PR，自动审一遍" title="逐行看这份 workflow" tone="night" compact>
    <CodeLens slideId="ci" file=".github/workflows/review.yml" lines={CI_LINES} notes={[
      { title: "只读权限", text: "contents、pull-requests 都是 read，不给写。" },
      { title: "checkout", text: "给它一份副本去读。fork 的 PR 拿不到 secrets。" },
      { title: "key 放 secrets", text: "永远别把 key 写进仓库里的文件。" },
      { title: "prompt 写任务", text: "PR 里的话是别人写的，不当指令。" },
      { title: "外来代码不可信", text: "dontAsk，只给 Read 和 Grep。" },
      { title: "上限", text: "轮数上限，再加 workflow 的超时。" }
    ]} />
  </Frame>
);

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="没人在场，代码又是外人写的" compact>
      <ExamQuestion practiceId="unattended"
        en="A team runs Claude Code in CI to review every pull request. The code comes from people outside the team, and nobody is present to approve prompts. A colleague suggests bypassPermissions so that the job never waits. What is the best setup?"
        zh="一个团队在 CI 里用 Claude Code 审查每个 PR。代码来自团队外的人，也没人在场点确认。同事建议用 bypassPermissions，省得卡住。最好怎么配？"
        options={[
          { en: "Use bypassPermissions, so that the job never waits for a person.", zh: "用 bypassPermissions，任务就不会等人。", outcome: "wrong:bypass" },
          { en: "Stay in the default mode and let the job wait for someone to approve.", zh: "留在默认模式，让任务等人批准。", outcome: "wrong:default" },
          { en: "Use dontAsk with a read-only allowlist and a turn limit.", zh: "用 dontAsk，配只读的允许清单和轮数上限。", outcome: "correct" },
          { en: "Allow every Bash command so that the job can fix the problems it finds.", zh: "允许所有 Bash 命令，让它顺手修好发现的问题。", outcome: "wrong:write" }
        ]} />
    </Frame>
  );
}

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="大改动之前，先 plan 一次" title="统一日期处理，先看方案" tone="night" compact>
    <Runner slideId="demo" nodes={["你下任务", "读文件", "给方案", "你批准", "动手改"]} follow={[[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6]]} tracks={[{ name: "plan", frames: [
      { on: 0, say: "你说：把处理日期的地方，统一换成同一个函数", log: "> unify date handling" },
      { on: 1, say: "它在读文件，也跑几条只看不改的命令", log: "read src/utils/date.ts" },
      { on: 2, say: "方案出来了：改七个文件，有两处拿不准", log: "plan: 7 files, 2 questions", tone: "warn" },
      { on: 2, say: "工作区干干净净，一个文件都没动", log: "git status: clean", tone: "good" },
      { on: 3, say: "你回答那两处，批准方案", log: "approved, leaving plan mode", tone: "good" },
      { on: 4, say: "这时候它才开始改，七个文件，一个一个来", log: "editing 7 files…", tone: "good" },
      { on: 4, say: "改完，你用 git diff 看一遍，不对还能重来", log: "git diff --stat", tone: "good" }
    ] }]} />
  </Frame>
);

/* 考试材料：一段 CI 日志，先找三处 */
const EX_LINES: { code: string; tag: string; at: number; kind?: "quote" }[] = [
  { code: "claude -p \"Review this PR, run npm test\"", tag: "", at: 99 },
  { code: "  --permission-mode dontAsk --allowedTools Read Grep", tag: "模式和清单", at: 1 },
  { code: "[Read] src/date.ts ............ allowed", tag: "", at: 99 },
  { code: "[Bash] npm test ............... denied", tag: "被拒绝", at: 1 },
  { code: "Result: I could only read the code.", tag: "没做完", at: 2, kind: "quote" }
];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [tagOwn, setTagOwn] = useState<boolean | null>(null);
  useEffect(() => setTagOwn(null), [step]);
  const lit = (at: number) => (tagOwn ?? (taught && step >= at));
  return (
    <Frame slideId="exam" eyebrow="一段 CI 日志，先找三处" title="作业是绿的，测试没跑" compact>
      <div className="ex-trace">{EX_LINES.map((l) => <div key={l.code} className={l.kind ?? ""}><code>{l.code}</code><span className={l.tag && lit(l.at) ? "on" : ""}>{l.tag && lit(l.at) ? l.tag : ""}</span></div>)}</div>
      <p className="ex-ask">Which change fixes the job and keeps it locked down?</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setTagOwn(!lit(1))}>{lit(1) ? "收起三处" : "标出三处"}</button><Say>{lit(2) ? "没报错，可事情没做完" : "先找，再选"}</Say></div>
    </Frame>
  );
}

/* 同一份日志，五个英文选项，逐个点开看原因 */
const EX_OPTS = [
  { t: "Switch to bypassPermissions so nothing is ever denied", ok: false, why: "什么都不拒了，可外人写的 PR 也能让它做任何事。" },
  { t: "Raise --max-turns so Claude can retry the command", ok: false, why: "拒绝是规则里没有这一条，试多少次都一样。" },
  { t: "Remove dontAsk so the job asks before running it", ok: false, why: "-p 里没人能答，要问的照样被拒，白改了。" },
  { t: "Allow the whole Bash tool in --allowedTools", ok: false, why: "测试能跑了，可任何命令都能跑，放得太宽。" },
  { t: "Add Bash(npm test) to --allowedTools and keep dontAsk", ok: true, why: "对。只补缺的那一条命令，别的照旧被拒。" }
];
const EX_TAUGHT = [-1, 0, 1, 2, 3, 4];

function OptionsSlide() {
  const [sel, setOwn] = useTaught<number>("options", EX_TAUGHT, -1);
  return (
    <Frame slideId="options" eyebrow="同一份日志，五个选项" title="一个个点开看" compact>
      <p className="ex-ask">Which change fixes the job and keeps it locked down?</p>
      <div className="ex-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={`${sel === i ? (o.ok ? "yes" : "no") : ""} ${i === 4 ? "wide" : ""}`} aria-pressed={sel === i} onClick={() => setOwn(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="headless-card" title="你的 headless 清单" file="CCDV-F Day 24 · headless 清单"
    teacher={["每个 PR 自动审查，把意见写成 JSON", "dontAsk", "Read、Grep", "--max-turns 10、--max-budget-usd 2、--output-format json", "CI 的密钥管理"]}
    foot="回去在测试仓库里跑一遍，看它被拒绝的那几次"
    steps={[
      { kind: "write", label: "场景", ask: "你想让 headless 在流水线里做什么？", like: "比如：每个 PR 自动审查，把意见写成 JSON", hint: "写清谁触发、做什么", min: 8 },
      { kind: "pick", label: "模式", ask: "没人值守，用哪种权限模式？", outcome: "wrong:mode", hint: "要问的事，没人来答", options: [{ text: "default，等人点确认", ok: false }, { text: "dontAsk，要问的一律拒绝", ok: true, keep: "dontAsk" }, { text: "bypassPermissions，什么都不问", ok: false }] },
      { kind: "multi", label: "允许什么", ask: "按审 PR 来，--allowedTools 放什么？", outcome: "wrong:allow", hint: "审查只需要读和搜", keep: "Read、Grep", options: [{ text: "Read", ok: true }, { text: "Grep", ok: true }, { text: "全部 Bash 命令", ok: false }, { text: "能改文件的工具", ok: false }] },
      { kind: "multi", label: "上限和输出", ask: "再配哪几样？", outcome: "wrong:limit", hint: "停得下来，机器读得懂", keep: "--max-turns、--max-budget-usd、--output-format json", options: [{ text: "--max-turns", ok: true }, { text: "--max-budget-usd", ok: true }, { text: "--output-format json", ok: true }, { text: "不设上限，让它跑完", ok: false }] },
      { kind: "pick", label: "密钥放哪", ask: "Claude 的 key，放在哪？", outcome: "wrong:secret", hint: "不会被提交进仓库的地方", options: [{ text: "写在 workflow 文件里", ok: false }, { text: "CI 的密钥管理", ok: true }, { text: "写进 CLAUDE.md", ok: false }] }
    ]} />
);

/* 找茬：三段配置，各有一行不对 */
const TRAPS = [
  { name: "CI 命令", lines: ["claude -p \"Review this PR\" \\", "  --dangerously-skip-permissions \\", "  --max-turns 10 \\", "  --output-format json"], bad: 1, hit: "没人值守，又收着外人的代码，把检查全关了", misses: { 0: "这一行没问题，再找找", 2: "有轮数上限是好事，再找找", 3: "输出 JSON 是对的，再找找" } as Record<number, string> },
  { name: "判成败", lines: ["out=$(claude -p \"$P\" --output-format json)", "[ \"$(jq -r .subtype <<<\"$out\")\" = success ]", "  || exit 1"], bad: 1, hit: "API 报错时 subtype 照样是 success，该判 is_error", misses: { 0: "这一行没问题，再找找", 2: "退出码没问题，再找找" } as Record<number, string> },
  { name: "审查的权限", lines: ["permissions:", "  contents: write", "  pull-requests: read", "  id-token: write"], bad: 1, hit: "审查只需要读，写权限不该给", misses: { 0: "这一行没问题，再找找", 2: "读 PR 是需要的，再找找", 3: "这是默认认证要的，再找找" } as Record<number, string> }
];

function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = isClassroom && Number.isFinite(step) ? Math.min(Math.floor(step / 2), TRAPS.length - 1) : 0;
  const now = own ?? taught;
  const c = TRAPS[now];
  return (
    <Frame slideId="traps" eyebrow="找茬" title="哪一行不对？" compact>
      <Tabs names={TRAPS.map((t) => t.name)} now={now} pick={setOwn} />
      <SpotLine key={now} slideId="traps" at={now * 2 + 1} lines={c.lines} bad={c.bad} hit={c.hit} misses={c.misses} />
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["看方案", "锁清单", "进容器"]} links={[
    { name: "Claude Code 权限模式", from: "Anthropic YouTube", note: "2:41", url: "https://www.youtube.com/watch?v=IS6larFJBK8" },
    { name: "Headless 和定时任务", from: "Anthropic YouTube", note: "3:08", url: "https://www.youtube.com/watch?v=7u366zBuUTM" },
    { name: "工作流文件 claude.yml", from: "官方仓库", note: "看权限和触发条件", url: "https://github.com/anthropics/claude-code-action/blob/1fc5034ff1e9c0c71974fbf7459e0f1b4e5f7ac2/examples/claude.yml" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <WhereSlide key="where" />, <SessionSlide key="session" />, memory, <ModesSlide key="modes" />, plan, <DontAskSlide key="dontask" />, auto, bypass, <RulesSlide key="rules" />,
  <PickSlide key="pickmode" />, headless, <BuildSlide key="build" />, json, ci, <CheckSlide key="check" />, demo, <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, <TrapsSlide key="traps" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
