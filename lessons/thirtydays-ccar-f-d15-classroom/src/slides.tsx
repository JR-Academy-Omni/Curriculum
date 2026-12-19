import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Recall, Sorter, Steps, Switch, Tabs, Verdict, Wrap, range } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 15 facts: cca-f-cert-pack/thirty-days/day-15.md, Claude Code docs "CLI reference", "Run Claude Code programmatically", "Customize Code Review".

/* ───────────── 流水线 ───────────── */

const Belt = ({ run, small }: { run: boolean; small?: boolean }) => (
  <div className={`belt${run ? " run" : " stuck"}${small ? " small" : ""}`} data-free key={String(run)}>{["推代码", "Claude", "贴意见"].map((s, i) => <p key={s} className={run || i === 0 ? "ok" : i === 1 ? "wait" : ""}><b>{s}</b><span>{run || i === 0 ? "✓" : i === 1 ? "等你说话……" : " "}</span></p>)}</div>
);
function PrintSlide() {
  const step = useStep("print");
  const [mode, setMode] = useState("no");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "yes" : "no"); }, [step]);
  const ok = mode === "yes";
  return (
    <Frame slideId="print" eyebrow="讲解" title="少两个字符，它等一晚上" tone="night">
      <Belt run={ok} />
      <div className="duo even belt-foot"><Switch value={mode} onChange={setMode} options={[{ id: "no", label: "claude", good: false }, { id: "yes", label: "claude -p", good: true }]} /><Verdict good={ok} big={ok ? "干完就走" : "卡住了"}>{ok ? "不用聊，直接交结果。" : "流水线里，没有人回它的话。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 停不下来 ───────────── */

const WAYS = [
  { id: "time", name: "调短超时", loops: 9, good: false, big: "掐是掐了，钱也烧了", text: "从外面拔电源，拔之前它一直在转。" },
  { id: "say", name: "写一句“最多五次”", loops: 12, good: false, big: "没有人在数", text: "那是跟它商量，它可以不听。" },
  { id: "cap", name: "--max-turns 5", loops: 5, good: true, big: "第 5 圈，自己停", text: "再配 --max-budget-usd，连钱一起看着。" }
];
function RunawaySlide() {
  const step = useStep("runaway");
  const taught = Number.isFinite(step) ? Math.max(0, Math.min(step - 1, 2)) : 0;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  const now = WAYS[at];
  return (
    <Frame slideId="runaway" eyebrow="讲解" title="它停不下来，你怎么拦？">
      <div className="ways">{WAYS.map((w, i) => <button key={w.id} type="button" aria-pressed={i === at} className={i === at ? (w.good ? "on good" : "on") : ""} onClick={() => setAt(i)}>{w.name}</button>)}</div>
      <div className="laps" key={now.id}>{range(12).map((i) => <i key={i} style={{ animationDelay: `${i * 0.08}s` }} className={i < now.loops ? (now.good ? "ok" : i > 4 ? "hot" : "ok") : i === now.loops ? "stop" : ""}>{i < now.loops ? i + 1 : i === now.loops ? "停" : ""}</i>)}</div>
      <Verdict good={now.good} big={now.big}>{now.text}</Verdict>
    </Frame>
  );
}

/* ───────────── 说明书 ───────────── */

function PromptSlide() {
  const step = useStep("prompt");
  const [mode, setMode] = useState("add");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "swap" : "add"); }, [step]);
  const add = mode === "add";
  return (
    <Frame slideId="prompt" eyebrow="讲解" title="加一张纸，还是整本换掉" tone="night">
      <div className="duo even">
        <div className="manual" key={mode} data-free>{add && <div className="m-book"><p>自带的说明书</p>{["怎么读文件", "怎么改代码", "怎么用工具", "什么时候该停"].map((t) => <span key={t}>{t}</span>)}</div>}<div className="m-slip">重点看数据库迁移</div></div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "add", label: "append", good: true }, { id: "swap", label: "整个换掉", good: false }]} /><code className="flag">{add ? "--append-system-prompt" : "--system-prompt"}</code><Verdict good={add} big={add ? "多一张纸" : "只剩这一句"}>{add ? "原来会的，一样没少。" : "原来会的那些，全扔了。"}</Verdict></div>
      </div>
    </Frame>
  );
}

const Form = ({ big }: { big?: boolean }) => <div className={`form3${big ? " big" : ""}`}>{[["file", "cart.ts"], ["line", "42"], ["issue", "没检查空值"]].map(([k, v]) => <p key={k}><code>{k}</code><b>{v}</b></p>)}</div>;
const Blob = () => <div className="prose">{range(6).map((i) => <i key={i} />)}<b>第几行？</b></div>;

export const slides = [
  <Cover title={["夜里没人", "它自己跑"]} lead="放进流水线，没有人盯着。卡住、烧钱、说废话，一个个管好。" chips={["2 次提问", "动手做 2 件", "判据卡"]} orbit={["-p", "json", "--max-turns", "REVIEW.md"]} art={<Belt run small />} />,
  <PrintSlide />,
  <Frame slideId="json" eyebrow="讲解" title="下一步，是脚本在读"><Tabs slideId="json" follow={[0, 0, 1]} panels={[
    { tab: "一大段话", big: "脚本读不懂", text: "人看着很舒服，它不知道贴到第几行。", tone: "coral", art: <Blob /> }, { tab: "一格一格交", big: "直接贴上去", text: "每一格规定好，脚本照着读。", tone: "mint", code: "--output-format json --json-schema", art: <Form /> }
  ]} /></Frame>,
  <RunawaySlide />, <PromptSlide />,
  <Frame slideId="where" eyebrow="讲解" title="审代码的规矩，有自己的家"><Tabs slideId="where" panels={[
    { tab: "CLAUDE.md", big: "写和审，都要守", text: "怎么起名字，用什么技术。每次都读。", tone: "sun", art: <div className="twodoc"><b className="on">写代码</b><b className="on">审代码</b></div> }, { tab: "REVIEW.md", big: "只有审，才用", text: "什么算严重，跳过哪里，小毛病最多几条。", tone: "mint", art: <div className="twodoc"><b>写代码</b><b className="on">审代码</b></div> }, { tab: "自己搭流水线", big: "叫它先读一遍", text: "在 prompt 里写上：先读 REVIEW.md。", tone: "sky", code: "\"先读 REVIEW.md，再审这个 PR\"" }
  ]} /></Frame>,
  <Frame slideId="fresh" eyebrow="讲解" title="换一个人来审" tone="night"><Steps slideId="fresh" look="path" rows={[
    { k: "写的那个", v: "写完就走，别让它审自己", tone: "sun" }, { k: "新开一个", v: "没有刚才的想法，看得见错", tone: "mint", note: "干净的" }, { k: "又推了一次", v: "带上次的意见，只报新的和没修的", tone: "sky", note: "不重复" }
  ]} says={["它满脑子都是刚才的理由。", "第一次看，才看得仔细。", "评论区就不会刷屏。"]} /></Frame>,
  <Check slideId="check" practiceId="script-cannot-read" question="The review is good, but it is one long paragraph. A script must post each finding on the right line. What should change?" options={[
    ["Ask for a more polished text.", "wrong:polite"], ["Return JSON that follows a schema.", "correct"], ["Raise the turn limit.", "wrong:turns"], ["Have a person copy it each time.", "wrong:human"]
  ]} art={<Blob />} />,
  <Check slideId="check2" practiceId="self-review" question="One session wrote the code and then reviewed it: “Looks good.” A teammate later found a serious bug. What should change first?" options={[
    ["Tell it to be stricter.", "wrong:strict"], ["Give it more turns.", "wrong:longer"], ["Replace its system prompt.", "wrong:replace"], ["Review in a fresh instance.", "correct"]
  ]} art={<div className="mirror"><b>我写的</b><i /><b>我看着挺好</b></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="一条 PR 审查线"><Steps slideId="demo" look="code" rows={[
    { k: "claude -p \"审这个 PR\"", v: "新的，不等人", tone: "sun" }, { k: "--output-format json --json-schema …", v: "脚本读得懂", tone: "sky" }, { k: "--max-turns 20 --max-budget-usd 2", v: "护栏", tone: "coral" }, { k: "--append-system-prompt \"先读 REVIEW.md\"", v: "只加一张纸", tone: "mint" }
  ]} says={["有人推代码，就起一个新的。", "一条一条贴到 PR 上。", "数字按你的活来定，够用就好。", "没有一处，是靠拜托它。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="把命令拼出来" tone="night"><Builder practiceId="build-command" look="code" name="夜里的审查" slots={[
    { id: "run", label: "怎么跑", ask: "没人看着，怎么叫它？", right: "claude -p", wrong: ["claude", "claude --continue"], seat: 1 },
    { id: "out", label: "交什么", ask: "下一步是脚本，它交什么？", right: "JSON，加上 schema", wrong: ["一封写得很好的信", "一张截图"], seat: 0 },
    { id: "cap", label: "怎么停", ask: "怎么让它一定停得下来？", right: "--max-turns 和 --max-budget-usd", wrong: ["prompt 里写“别太久”", "只把任务超时调短"], seat: 2 },
    { id: "extra", label: "加要求", ask: "想多交代一句，用哪个？", right: "--append-system-prompt", wrong: ["--system-prompt", "写在代码注释里"], seat: 1 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这句话，写在哪"><Sorter practiceId="where-to-write" ask="写哪？点下面的格子。" done="各回各家" bins={[{ id: "md", label: "CLAUDE.md", sub: "写和审都要守", tone: "sun" }, { id: "rev", label: "REVIEW.md", sub: "只有审才用", tone: "mint" }, { id: "flag", label: "命令参数", sub: "要硬拦的", tone: "coral" }]} items={[
    { id: "camel", text: "函数名用驼峰", tag: "驼峰", bin: "md", why: "对，写的时候就得守。" }, { id: "skip", text: "自动生成的文件夹，不用审", tag: "跳过生成文件", bin: "rev", why: "对，只有审才用得上。" }, { id: "turns", text: "最多转 20 圈", tag: "20 圈", bin: "flag", why: "对，--max-turns。" }, { id: "nit", text: "小毛病，一次最多报 3 条", tag: "最多 3 条", bin: "rev", why: "对，这是管审查的。" }, { id: "stack", text: "项目用 TypeScript 和 pnpm", tag: "技术栈", bin: "md", why: "对，两边都用得上。" }, { id: "money", text: "一次最多花 2 美元", tag: "2 美元", bin: "flag", why: "" }
  ]} /></Frame>,
  <Frame slideId="card" eyebrow="你来做" title="判据卡：第三页" tone="night"><Recall slideId="card" cards={[
    { q: "全队共用一个 MCP server？", a: "项目根的 .mcp.json", tone: "coral" }, { q: "绝对不许做的事？", a: "权限规则的 deny", tone: "sky" }, { q: "只管一类文件的规矩？", a: ".claude/rules，加 paths", tone: "mint" }, { q: "四十多个文件要改？", a: "先计划，再动手", tone: "sun" }, { q: "怕它停不下来？", a: "--max-turns，--max-budget-usd", tone: "pink" }
  ]} /></Frame>,
  <Pits title="三个坑，翻开看看" play="flip" pits={[
    { short: "拦错地方", wrong: "prompt 里写一句，最多试五次。", right: "用参数封顶", why: "一句话没人数，超时又太晚。" },
    { short: "整本换掉", wrong: "加个要求，用 --system-prompt。", right: "用 append", why: "换掉的话，自带的说明书就没了。" },
    { short: "全塞一起", wrong: "审查的规矩，也写进 CLAUDE.md。", right: "放 REVIEW.md", why: "写代码的时候，不用背着它。" }
  ]} />,
  <Wrap lines={[["不等人", "-p 干完就走，JSON 给脚本读"], ["真的在拦", "圈数和钱，用参数封顶"], ["换个人审", "新开一个，带上次的意见"]]} tomorrow="写了“仔细一点”，它为什么一点也没仔细？" />,
  <ClosingSlide links={[
    { kind: "官方文件", title: "pr-review-comprehensive.yml", why: "现成的流水线，看触发、权限、参数写在哪", time: "10 分钟", url: "https://github.com/anthropics/claude-code-action/blob/1fc5034ff1e9c0c71974fbf7459e0f1b4e5f7ac2/examples/pr-review-comprehensive.yml" },
    { kind: "官方文档", title: "Run Claude Code programmatically", why: "看 Examples，-p 怎么用，例子很全", time: "10 分钟", url: "https://code.claude.com/docs/en/headless" },
    { kind: "推荐观看", title: "Claude Code on Every Pull Request", why: "Anthropic 官方 YouTube，审 PR 的两条路，选看", time: "3 分钟", url: "https://www.youtube.com/watch?v=nVGcWczH8fk", pick: true }
  ]} />
];
