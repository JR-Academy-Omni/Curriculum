import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Sorter, Steps, Switch, Tabs, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 13 facts: cca-f-cert-pack/thirty-days/day-13.md, Claude Code docs "Extend Claude with skills" and "Organize rules with .claude/rules/".

const Slash = ({ text }: { text: string }) => <div className="slashkey" data-free><i>/</i><b>{text}</b></div>;

/* ───────────── 平时合着，叫了才展开 ───────────── */

function SkillSlide() {
  const step = useStep("skill");
  const [open, setOpen] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setOpen(step === 1 || step >= 3); }, [step]);
  return (
    <Frame slideId="skill" eyebrow="讲解" title="把一套做法，存成一个名字">
      <button type="button" className={`folio${open ? " open" : ""}`} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="folio-card"><em>weekly-report</em><b>整理本周工单，生成周报</b><i>{open ? "合上" : "叫它一声"}</i></span>
        <span className="folio-body">{["读完本周所有工单", "按类别分好", "挑出三件最急的", "写成一页周报"].map((t, i) => <u key={t}><i>{i + 1}</i>{t}</u>)}</span>
      </button>
      <p className="big-say" key={String(open)}>{open ? "叫它了，正文才展开。" : "平时只有这一句在场，几乎不占地方。"}</p>
    </Frame>
  );
}

/* ───────────── 队友有没有 ───────────── */

function CloneSlide() {
  const step = useStep("clone");
  const [mode, setMode] = useState("project");
  useEffect(() => { if (Number.isFinite(step)) setMode(step === 2 ? "user" : "project"); }, [step]);
  const all = mode === "project";
  return (
    <Frame slideId="clone" eyebrow="讲解" title="队友拉下来，有没有" tone="night">
      <div className="desks" key={mode}>{["你", "队友", "新同事"].map((who, i) => <div key={who} className={all || i === 0 ? "good" : ""}><b>{who}</b><code>{all || i === 0 ? "/weekly-report" : "没有这个命令"}</code></div>)}</div>
      <div className="clone-foot"><Switch value={mode} onChange={setMode} options={[{ id: "project", label: "项目的 .claude/skills", good: true }, { id: "user", label: "你的 ~/.claude/skills", good: false }]} /></div>
    </Frame>
  );
}

/* ───────────── 碰到才亮 ───────────── */

const READS = [{ name: "Button.tsx", hit: false }, { name: "cart/cart.test.ts", hit: true }, { name: "styles.css", hit: false }, { name: "login/login.test.ts", hit: true }];
function LampSlide() {
  const step = useStep("lamp");
  const [at, setAt] = useState(1);
  const [paths, setPaths] = useState(true);
  useEffect(() => { if (Number.isFinite(step)) { setAt(step === 2 ? 1 : 0); setPaths(step < 3); } }, [step]);
  const lit = !paths || READS[at].hit;
  return (
    <Frame slideId="lamp" eyebrow="讲解" title="碰到才亮的规矩" tone="night">
      <div className="duo even">
        <div className="side-col"><p className="lamp-tip">它现在去读哪个文件？</p><div className="reads">{READS.map((one, i) => <button key={one.name} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setAt(i)}>{one.name}</button>)}</div></div>
        <div className={`bulb${lit ? " lit" : ""}`}><p>.claude/rules/testing.md</p><button type="button" onClick={() => setPaths(!paths)}><code>{paths ? "paths: \"**/*.test.ts\"" : "没写 paths"}</code><span>{paths ? "拿掉这一行" : "加回来"}</span></button><b>{lit ? "每个测试，都要测到出错的情况" : "没亮，一个字都不占"}</b></div>
      </div>
    </Frame>
  );
}

const Copies = ({ n, hot }: { n: number; hot?: boolean }) => <div className={`copies${hot ? " hot" : ""}`}>{Array.from({ length: n }, (_, i) => <i key={i} />)}</div>;

export const slides = [
  <Cover title={["存一次", "叫名字就来"]} lead="每周都要说一遍的话，存成 skill。只管一类文件的规矩，写成规则。" chips={["2 次提问", "动手做 2 件"]} orbit={["SKILL.md", "paths", "fork", "rules"]} art={<Slash text="weekly-report" />} />,
  <SkillSlide />, <CloneSlide />,
  <Frame slideId="switches" eyebrow="讲解" title="顶上那几行，是开关"><Steps slideId="switches" look="code" rows={[
    { k: "description: 生成每周周报", v: "Claude 靠它决定用不用", tone: "sun" }, { k: "disable-model-invocation: true", v: "只有你能叫它", tone: "coral" }, { k: "context: fork", v: "去别的房间干，只带回结果", tone: "sky" }, { k: "argument-hint: [第几周]", v: "提示你后面跟什么", tone: "mint" }
  ]} says={["写得越清楚，它越会挑时候。", "上线这种事，别让它自作主张。", "明细再多，也不堆在你面前。", "正文里用 $ARGUMENTS 接住。"]} /></Frame>,
  <Frame slideId="allowed" eyebrow="讲解" title="allowed-tools，不是白名单" tone="night"><Tabs slideId="allowed" follow={[0, 1, 2]} panels={[
    { tab: "听起来像", big: "只许用这几样", text: "名字很会骗人。不是这个意思。", tone: "coral", code: "allowed-tools: Read, Grep", art: <div className="gatepass no"><b>Read</b><b>Grep</b><i>别的都不行？</i></div> },
    { tab: "其实是", big: "这几样，不用再问", text: "别的照样能用，只是会先问你一声。", tone: "mint", code: "allowed-tools: Read, Grep", art: <div className="gatepass"><b>Read</b><b>Grep</b><i>直接过</i><u>别的：先问一声</u></div> },
    { tab: "真想拿走", big: "用另一个", text: "写在这里的，skill 运行时用不了。", tone: "sky", code: "disallowed-tools: Bash", art: <div className="gatepass no"><b>Bash</b><i>不许用</i></div> }
  ]} /></Frame>,
  <Frame slideId="scatter" eyebrow="讲解" title="四十个文件夹，一条规矩"><Tabs slideId="scatter" side follow={[0, 0, 1, 2]} panels={[
    { tab: "写在根目录", big: "写按钮也带着它", text: "天天读进来，大多数时候用不上。", tone: "sun", art: <Copies n={1} /> }, { tab: "每个文件夹一份", big: "四十多个版本", text: "改一次要改四十多处，总有忘的。", tone: "coral", art: <Copies n={42} hot /> }, { tab: "做成 skill", big: "它不一定想起来", text: "要有人叫，或者它觉得相关，才会用。", tone: "sky", art: <div className="maybe">？</div> }
  ]} /></Frame>,
  <LampSlide />,
  <Check slideId="check" practiceId="monthly" question="A 200-line release procedure sits in the project CLAUDE.md, but the team uses it once a month. What is a better home?" options={[
    ["Leave it where it is.", "wrong:keep"], ["A project skill.", "correct"], ["CLAUDE.local.md", "wrong:local"], ["A PostToolUse hook", "wrong:hook"]
  ]} art={<div className="month">{Array.from({ length: 30 }, (_, i) => <i key={i} className={i === 11 ? "on" : ""} />)}</div>} />,
  <Check slideId="check2" practiceId="is-it-loaded" question={"A rule has paths: \"**/*.test.ts\". In this session Claude only touches Button.tsx. Is the rule in context?"} options={[
    ["Yes, rules always load at startup.", "wrong:start"], ["Only its first lines are.", "wrong:half"], ["No, no matching file was read.", "correct"], ["Yes, once you type its name.", "wrong:ask"]
  ]} art={<div className="bulb small"><p>testing.md</p><b>？</b><span>Button.tsx</span></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="把周报做成 skill"><Steps slideId="demo" look="code" rows={[
    { k: ".claude/skills/weekly-report/", v: "全队要用，放项目里", tone: "sun" }, { k: "description: 整理工单，写周报", v: "说清什么时候用", tone: "mint" }, { k: "context: fork", v: "明细留在别的房间", tone: "sky" }, { k: "整理第 $ARGUMENTS 周的工单", v: "接住你给的数字", tone: "coral" }
  ]} says={["名字，就是以后打的命令。", "有人提到周报，它就知道。", "回来只交一份周报。", "你打 /weekly-report 12，它就整理第 12 周。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="写一条碰到才亮的规矩" tone="night"><Builder practiceId="write-rule" look="code" name="测试约定" slots={[
    { id: "where", label: "放在哪", ask: "这个文件，放在哪？", right: ".claude/rules/testing.md", wrong: ["~/.claude/testing.md", "每个文件夹各放一份"], seat: 1 },
    { id: "paths", label: "paths", ask: "管哪些文件？", right: "\"**/*.test.ts\"", wrong: ["\"*.test.ts\"", "\"src/cart/\""], seat: 2 },
    { id: "body", label: "正文", ask: "写哪一句？", right: "每个测试都要有一个出错的情况", wrong: ["测试要写得高质量", "请认真对待测试"], seat: 0 },
    { id: "why", label: "改按钮时", ask: "你去改一个按钮，它会怎样？", right: "不读进来", wrong: ["照样读进来", "只读一半"], seat: 1 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="四个家，七位住户"><Sorter practiceId="four-homes" ask="住哪？点下面的格子。" done="都住对了" bins={[{ id: "md", label: "CLAUDE.md", sub: "天天要用", tone: "sun" }, { id: "rule", label: "rules 加 paths", sub: "只管一类文件", tone: "mint" }, { id: "skill", label: "skill", sub: "要用了才叫", tone: "sky" }, { id: "hard", label: "hook / deny", sub: "必须跑，必须拦", tone: "coral" }]} items={[
    { id: "stack", text: "这个项目用 TypeScript 和 pnpm", tag: "技术栈", bin: "md", why: "对，天天用得上。" }, { id: "sql", text: "数据库迁移文件，都要写怎么退回去", tag: "迁移文件", bin: "rule", why: "对，碰到那类文件才亮。" }, { id: "weekly", text: "每周整理工单，写周报", tag: "周报", bin: "skill", why: "对，要的时候叫一声。" }, { id: "env", text: "不许读 .env", tag: ".env", bin: "hard", why: "对，写进 deny。" }, { id: "css", text: "散在各处的样式文件，颜色只用变量", tag: "样式文件", bin: "rule", why: "对，一份管全部。" }, { id: "release", text: "发版时，照着模板写版本说明", tag: "版本说明", bin: "skill", why: "对，又是一套要时才用的活。" }, { id: "lint", text: "每次改完文件，必须跑 lint", tag: "跑 lint", bin: "hard", why: "" }
  ]} /></Frame>,
  <Pits title="三个坑，翻开看看" play="flip" pits={[
    { short: "放错家", wrong: "全队的命令，放在我的用户目录。", right: "放项目里，提交", why: "不然别人拉下来，打了没反应。" },
    { short: "当成白名单", wrong: "写了 allowed-tools，别的就用不了。", right: "只是不用再问", why: "要拿走工具，用 disallowed-tools。" },
    { short: "到处复制", wrong: "每个文件夹都抄一份，最保险。", right: "一份规则，加 paths", why: "抄得越多，版本越乱。" }
  ]} />,
  <Wrap lines={[["全队要用", "放项目里，提交进 git"], ["叫了才来", "skill 平时只留一句介绍"], ["碰到才亮", ".claude/rules 里写上 paths"]]} tomorrow="四十多个文件要改，先动手，还是先想清楚？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "How Claude remembers your project", why: "看 Organize rules with .claude/rules/，照着格式写", time: "10 分钟", url: "https://code.claude.com/docs/en/memory" },
    { kind: "官方 Skill", title: "skill-creator", why: "官方用来写 skill 的 skill，看它顶上那几行", time: "10 分钟", url: "https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/SKILL.md" },
    { kind: "推荐观看", title: "How skills compare to other Claude Code features", why: "Anthropic 官方 YouTube，几样东西各管什么，选看", time: "3 分钟", url: "https://www.youtube.com/watch?v=IgNN4v0BJdU", pick: true }
  ]} />
];
