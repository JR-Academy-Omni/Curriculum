import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Runner, Say, Sorter, Steps } from "./play";

/** Follows the teacher in class (one value per spoken part); the learner's own click wins until the next part. */
function useTaught<T>(slideId: string, taught: T[], initial: T) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : initial);
  return [now, setOwn] as const;
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 24 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["会话", "权限模式", "headless", "上限"].map((text) => ({ text }))}><CoverSlab big={<>yes<br />yes<br />yes</>} stamp="还没改一行" tone="sunshine" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">它问你一句，<br />你回了一下午的 yes</h1>
        <p className="lead cover-in">管会话，选模式，<br />让它自己上岗</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一份 <b>headless 清单</b></p>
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
  const [{ solved, miss }, setOwn] = useTaught<Sess>("session", [0, 1, 2, 3, 4].map((n) => ({ solved: n, miss: -1 })), { solved: 0, miss: -1 });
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
      <Say>{solved >= 4 ? "长期的规矩，别靠聊天记着，写进 CLAUDE.md" : miss >= 0 ? `不是它。${cur.miss}` : solved === 0 ? "先看第一个处境，选一个按键" : "亮了。再看下一个处境"}</Say>
    </Frame>
  );
}

/* 权限旋钮：选一种模式，看四盏灯 */
type Lamp = "run" | "ask" | "deny" | "judge" | "plan" | "most";
const LAMP: Record<Lamp, { t: string; tone: string }> = { run: { t: "直接跑", tone: "mint" }, ask: { t: "问你", tone: "sunshine" }, deny: { t: "拒绝", tone: "coral" }, judge: { t: "分类器来判", tone: "sky" }, plan: { t: "先给方案", tone: "bubblegum" }, most: { t: "几乎都跑", tone: "mint" } };
const ACTIONS = ["读项目文件", "改一个文件", "跑测试命令", "删掉整个目录"];
const MODES: { n: string; line: string; lamps: Lamp[] }[] = [
  { n: "default", line: "界面上叫 Manual：读文件直接跑，别的大多先问你", lamps: ["run", "ask", "ask", "ask"] },
  { n: "acceptEdits", line: "常见的文件操作自动过，命令还是要问", lamps: ["run", "run", "ask", "ask"] },
  { n: "plan", line: "先研究，先给方案。批准之前，一般改不了文件", lamps: ["run", "plan", "ask", "ask"] },
  { n: "auto", line: "分类器审查每个操作。新版本一打开，默认就是它", lamps: ["run", "judge", "judge", "judge"] },
  { n: "dontAsk", line: "要问你的，一律拒绝。只有读，和清单里写了的能跑", lamps: ["run", "deny", "deny", "deny"] },
  { n: "bypassPermissions", line: "几乎什么都不问。只放在隔离的容器或虚拟机里", lamps: ["run", "run", "run", "most"] }
];

function ModesSlide() {
  const [now, setOwn] = useTaught<number>("modes", [0, 1, 2, 3, 4, 5], 0);
  const m = MODES[now];
  return (
    <Frame slideId="modes" eyebrow="会话里按 Shift+Tab 切换" title="选一种模式，看四盏灯" compact>
      <div className="md-modes">{MODES.map((x, i) => <button key={x.n} type="button" aria-pressed={i === now} className={`run-btn ${i === now ? "on" : ""}`} onClick={() => setOwn(i)}>{x.n}</button>)}</div>
      <div className="md-lamps" key={now}>{m.lamps.map((l, i) => <div key={ACTIONS[i]} className={`md-lamp g-${LAMP[l].tone}`}><span>{ACTIONS[i]}</span><b>{LAMP[l].t}</b></div>)}</div>
      <Say>{m.line}</Say>
    </Frame>
  );
}

function PickSlide() {
  return (
    <Frame slideId="pickmode" eyebrow="够用里，最小的那一个" title="四个场合，配哪种模式？" compact>
      <div className="pk"><Sorter slideId="pickmode" at={3} bins={[{ id: "plan", name: "plan", note: "先看方案" }, { id: "edit", name: "acceptEdits", note: "文件自动过" }, { id: "dont", name: "dontAsk", note: "没人就拒绝" }, { id: "by", name: "bypassPermissions", note: "只在隔离环境" }]} items={[
        { text: "第一次看陌生仓库，要大改", bin: "plan", why: "先读先想，给方案，批准了才动手" },
        { text: "你自己盯着，改一批文件", bin: "edit", why: "文件少点确认，命令还是问你" },
        { text: "CI 里没人值守，只让它审代码", bin: "dont", why: "要问的一律拒绝，没人也不会卡住" },
        { text: "一次性的容器，随便折腾", bin: "by", why: "坏了就丢，才轮得到它" }
      ]} done="够用里最小的，谁也不能代替谁" /></div>
    </Frame>
  );
}

/* 拼一条 CI 命令：每少一样，流水线就多一个毛病 */
const FLAGS = [
  { f: "--permission-mode dontAsk", off: "没写明模式：能做什么，说不准", on: "规矩定死了，要问的一律拒绝" },
  { f: "--allowedTools \"Read\"", off: "清单是空的，能做什么全靠默认，说不清", on: "要批准的事，清单里没有就拒绝" },
  { f: "--max-turns 10", off: "没上限：一直转，一直花钱", on: "最多十轮，到了就停" },
  { f: "--output-format json", off: "机器看不懂：输出是一大段给人看的字", on: "输出是 JSON，流水线能判断成败" }
];

function BuildSlide() {
  const [on, setOwn] = useTaught<boolean[]>("build", [[false, false, false, false], [true, false, false, false], [true, true, false, false], [true, true, true, false], [true, true, true, true]], [false, false, false, false]);
  const left = on.filter((x) => !x).length;
  const flip = (i: number) => setOwn(on.map((x, j) => (j === i ? !x : x)));
  return (
    <Frame slideId="build" eyebrow="claude -p，放进流水线之前" title="每少一样，多一个毛病" tone="night" compact>
      <div className="split wide-r bd-wrap">
        <div className="bd-cmd">
          <code className="bd-base">claude -p &quot;Review this diff&quot; \</code>
          {FLAGS.map((x, i) => <code key={x.f} className={`bd-flag ${on[i] ? "on" : ""}`}>{on[i] ? `  ${x.f}${i < 3 ? " \\" : ""}` : "　"}</code>)}
          <p className={left ? "bd-state" : "bd-state ok"}>{left === 4 ? "流水线：规矩没定死" : left ? `还差 ${left} 样` : "四样齐了，可以上岗"}</p>
        </div>
        <div className="bd-rows">{FLAGS.map((x, i) => (
          <button key={x.f} type="button" aria-pressed={on[i]} className={`run-btn ${on[i] ? "on" : ""}`} onClick={() => flip(i)}>
            <i aria-hidden>{on[i] ? "✓" : ""}</i><code>{x.f}</code><span>{on[i] ? x.on : x.off}</span>
          </button>))}</div>
      </div>
    </Frame>
  );
}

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

function DemoSlide() {
  return (
    <Frame slideId="demo" eyebrow="大改动之前，先 plan 一次" title="统一日期处理，先看方案" tone="night" compact>
      <Runner slideId="demo" nodes={["你下任务", "读文件", "给方案", "你批准", "动手改"]} follow={[[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]]} tracks={[{ name: "plan", frames: [
        { on: 0, say: "你说：把处理日期的地方，统一成一个函数", log: "> unify date handling" },
        { on: 1, say: "它在读文件，也跑几条只看不改的命令", log: "read src/utils/date.ts" },
        { on: 2, say: "方案出来了：改七个文件，有两处拿不准", log: "plan: 7 files, 2 questions", tone: "warn" },
        { on: 2, say: "工作区干干净净，一个文件都没动", log: "git status: clean", tone: "good" },
        { on: 3, say: "你回答那两处，批准方案", log: "approved, leaving plan mode", tone: "good" },
        { on: 4, say: "这时候它才开始改，七个文件，一个一个来", log: "editing 7 files…", tone: "good" }
      ] }]} />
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

const wrap = (
  <WrapSlide key="wrap" big={["管会话", "最小够用", "四样配齐"]} links={[
    { name: "Claude Code 权限模式", from: "Anthropic YouTube", note: "2:41", url: "https://www.youtube.com/watch?v=IS6larFJBK8" },
    { name: "Headless 和定时任务", from: "Anthropic YouTube", note: "3:08", url: "https://www.youtube.com/watch?v=7u366zBuUTM" },
    { name: "工作流文件 claude.yml", from: "官方仓库", note: "看权限和触发条件", url: "https://github.com/anthropics/claude-code-action/blob/1fc5034ff1e9c0c71974fbf7459e0f1b4e5f7ac2/examples/claude.yml" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <SessionSlide key="session" />, <ModesSlide key="modes" />, <PickSlide key="pickmode" />, <BuildSlide key="build" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="三张牌，翻过来" title="这三句，哪里不对？" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "bypass", front: "CI 用 bypass，图省事", back: "够用的权限", more: "dontAsk 加只读清单，不是全部放开" },
      { id: "week", front: "一个会话，从周一用到周五", back: "该清就清", more: "换了任务 /clear，想留重点 /compact" },
      { id: "memory", front: "它会记得我上次说过的规矩", back: "写进 CLAUDE.md", more: "会话一清，说过的话就没了" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
