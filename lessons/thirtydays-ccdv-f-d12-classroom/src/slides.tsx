import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide, useFollow, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverStack, Range, Say, Steps, Switch } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 12 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["只有我", "全组", "CI", "全公司"].map((text) => ({ text }))}><CoverStack items={["组织管理", "项目共享", "我自己的"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">我禁掉了，<br />它怎么还跑？</h1>
        <p className="lead cover-in">配置一层一层的，<br />写错层就白写</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张<b>“改了什么，影响谁”</b></p>
      </div>
    </Frame>
  );
}

const PAPERS = [
  { name: "公司", line: "提交信息用英文", c: "coral" },
  { name: "项目", line: "测试放在 tests 目录", c: "sky" },
  { name: "我自己", line: "提交信息用中文", c: "mint" },
  { name: "这台机器", line: "本地服务开在 8010", c: "sunshine" }
];

function LayersSlide() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (isClassroom && Number.isFinite(step) && step >= 1 ? [true, true, true, true] : [false, false, false, false]);
  const clash = on[0] && on[2];
  return (
    <Frame slideId="layers" eyebrow="CLAUDE.md" title="四张纸，叠在一起读" compact>
      <div className="split">
        <div className="col">{PAPERS.map((p, i) => <Switch key={p.name} on={on[i]} onChange={(v) => setOwn(on.map((x, k) => (k === i ? v : x)))}>{p.name}</Switch>)}</div>
        <div className="papers"><h2>模型读到的</h2>{PAPERS.map((p, i) => on[i] && <p key={p.name} className={`g-${p.c} pop-in ${clash && i % 2 === 0 ? "clash" : ""}`}>{p.line}</p>)}{!on.some(Boolean) && <p className="blank">放一张上去</p>}</div>
      </div>
      <p className="foot-line">{clash ? <>两句打架，听谁的？<span className="marker">说不准</span></> : <span className={show(step, 3)}>它是说明，不是保证</span>}</p>
    </Frame>
  );
}

const LEVELS = [{ name: "组织管理", c: "coral" }, { name: "命令行参数", c: "sky" }, { name: "项目本地", c: "mint" }, { name: "项目共享", c: "sunshine" }, { name: "用户设置", c: "bubblegum" }];

function DuelSlide() {
  const step = useStep("duel");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (isClassroom && Number.isFinite(step) && step >= 1 ? [step >= 3, true, true, true, true] : [false, false, false, true, true]);
  const win = on.indexOf(true);
  return (
    <Frame slideId="duel" eyebrow="settings，同一项设置" title="五个地方都写了，听谁的？" tone="night" compact>
      <div className="stairs">{LEVELS.map((l, i) => <button key={l.name} type="button" aria-pressed={on[i]} style={{ marginLeft: i * 62, marginRight: (4 - i) * 12 }} className={`stair ${on[i] ? `g-${l.c}` : ""} ${i === win ? "win" : ""}`} onClick={() => setOwn(on.map((x, k) => (k === i ? !x : x)))}><b>{l.name}</b><span>{i === win ? "听它的" : on[i] ? "写了，被盖住" : "没写"}</span></button>)}</div>
      <p className={`foot-line ${step >= 2 ? "" : "pending"}`}>例外：允许清单这类列表，会合在一起</p>
    </Frame>
  );
}

const WHO = ["我", "同事", "CI", "全公司"];
const PLACES = [
  { name: "项目共享设置", lit: [1, 1, 1, 0], why: "跟着仓库走，谁拉代码谁就有" },
  { name: "我的用户设置", lit: [1, 0, 0, 0], why: "在我的主目录里，别人读不到" },
  { name: "组织管理的设置", lit: [1, 1, 1, 1], why: "公司统一下发，个人改不了" },
  { name: "CI 命令行参数", lit: [0, 0, 1, 0], why: "写在流水线里，只有那台机器带着它跑" }
];

function WhoSlide() {
  const { now: at, pick } = useFollow("who", 4, 0);
  return (
    <Frame slideId="who" eyebrow="点一个地方" title="改这里，谁的灯会亮？" tone="night" compact>
      <div className="split wide-r">
        <div className="col center">{PLACES.map((p, i) => <button key={p.name} type="button" className={`place ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => pick(i)}>{p.name}</button>)}</div>
        <div className="bulbs">{WHO.map((w, i) => <div key={w} className={PLACES[at].lit[i] ? "lit" : ""}><i /><b>{w}</b></div>)}</div>
      </div>
      <p className="foot-line">{PLACES[at].why}</p>
    </Frame>
  );
}

/* 日期一拖，别名自己挪，ID 不动 */
function PinSlide() {
  const step = useStep("pin");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const day = own ?? (isClassroom && Number.isFinite(step) && step >= 1 ? 8 : 2);
  const moved = day >= 6;
  return (
    <Frame slideId="pin" eyebrow="拖一下日期" title="新版本出来那天" compact>
      <div className="pin-top"><b>第 {day} 天</b><Range label="第几天" min={1} max={10} step={1} value={day} onChange={setOwn} /><span className={moved ? "out" : ""}>{moved ? "新版本已发布" : "新版本还没出"}</span></div>
      <div className="pins">
        <div className={moved ? "pinrow moved" : "pinrow"}><code>sonnet</code><span>别名</span><b>{moved ? "新版本" : "旧版本"}</b><p>{moved ? "摘要突然变长，排版乱了" : "摘要三行，刚刚好"}</p></div>
        <div className="pinrow fixed"><code>claude-sonnet-5-5</code><span>具体 ID</span><b>一直是它</b><p>摘要三行，刚刚好</p></div>
      </div>
      <div className={`locks ${show(step, 3)}`}><p><b>prompt</b>进版本管理，对得上分数</p><p><b>plugin</b>指定版本，升级要评审</p></div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="早会上的怪事" compact>
      <ExamQuestion practiceId="migration"
        en="A developer blocks database migrations in their user-level Claude Code settings. A week later, Claude Code runs a migration in the team's CI pipeline. What is the most likely reason?"
        zh="开发者在自己的用户设置里禁止了数据库迁移。一周后，Claude Code 在团队的 CI 里跑了一次迁移。最可能的原因是？"
        options={[
          { en: "Permission rules are suggestions that the model can decide to ignore.", zh: "权限规则只是建议，模型可以不听。", outcome: "wrong:suggestion" },
          { en: "CI pipelines always bypass every permission rule by design.", zh: "CI 天生就会绕过所有权限规则。", outcome: "wrong:bypass" },
          { en: "User settings exist only on that machine, so CI never reads them.", zh: "用户设置只在他那台机器上，CI 读不到。", outcome: "correct" },
          { en: "The model version used in CI does not support permission rules.", zh: "CI 用的模型版本不支持权限规则。", outcome: "wrong:model" }
        ]} />
    </Frame>
  );
}

const ROWS = [
  { what: "仓库 CLAUDE.md：提交信息用英文", who: "全组 + CI", kind: "说明", c: "sky" },
  { what: "我的用户设置：允许跑测试不用问", who: "只有我", kind: "强制", c: "sunshine" },
  { what: "项目共享设置：改完文件就格式化", who: "全组 + CI", kind: "强制", c: "sky" },
  { what: "CI 命令行：指定能用的工具", who: "只有 CI", kind: "强制", c: "mint" }
];

function DemoSlide() {
  const { isOpen, toggle } = useOpened("demo");
  return (
    <Frame slideId="demo" eyebrow="先猜，再点开" title="老师的影响表" tone="night" compact>
      <div className="impact">{ROWS.map((r, i) => { const open = isOpen(String(i), i); return <button key={r.what} type="button" aria-expanded={open} className={open ? "open" : ""} onClick={() => toggle(String(i))}><b>{r.what}</b>{open ? <span className={`g-${r.c} pop-in`}>{r.who}<em>{r.kind}</em></span> : <i>影响谁？</i>}</button>; })}</div>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="impact" title="你的影响表" file="CCDV-F Day 12 · 改了什么，影响谁"
    teacher={["全组，加 CI", "只有他自己", "只有 CI", "组织管理的设置", "摘要服务写的是别名，要换成具体的 ID"]}
    foot="贴在仓库里，出怪事先对一遍"
    steps={[
      { kind: "pick", label: "项目共享设置加 hook", ask: "项目共享设置里加了一个 hook，影响谁？", outcome: "wrong:shared", hint: "它提交进仓库了", options: [{ text: "只有加它的人", ok: false }, { text: "全组，加 CI", ok: true }, { text: "全公司", ok: false }] },
      { kind: "pick", label: "用户设置里禁命令", ask: "在用户设置里禁掉一条命令，影响谁？", outcome: "wrong:user", hint: "它在谁的主目录里？", options: [{ text: "全组", ok: false }, { text: "全组，加 CI", ok: false }, { text: "只有他自己", ok: true }] },
      { kind: "pick", label: "CI 命令行换模型", ask: "CI 的命令行参数里换了模型，影响谁？", outcome: "wrong:ci", hint: "谁会带着这个参数跑？", options: [{ text: "只有 CI", ok: true }, { text: "全组，加 CI", ok: false }, { text: "全公司", ok: false }] },
      { kind: "pick", label: "全公司都不许", ask: "全公司谁都不许跑的命令，放哪儿？", outcome: "wrong:ban", hint: "哪层个人碰不到？", options: [{ text: "每个仓库的 CLAUDE.md", ok: false }, { text: "组织管理的设置", ok: true }, { text: "每个人的用户设置", ok: false }] },
      { kind: "write", label: "模型名写在哪", ask: "你项目里的模型名，是 ID 还是别名？", like: "比如：摘要服务写的是别名，要换成具体的 ID", hint: "写清在哪个服务、写的是什么", min: 6 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["是说明", "看层级", "锁版本"]} links={[
    { name: "Claude Code settings", from: "Claude Code 文档", note: "看优先级那一节", url: "https://code.claude.com/docs/en/settings" },
    { name: "Model deprecations", from: "Claude 文档", note: "看模型什么时候退役", url: "https://platform.claude.com/docs/en/about-claude/model-deprecations" },
    { name: "CLAUDE.md 怎么用", from: "Anthropic YouTube", note: "选看", url: "https://www.youtube.com/watch?v=O0FGCxkHM-U" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <LayersSlide key="layers" />, <DuelSlide key="duel" />, <WhoSlide key="who" />, <PinSlide key="pin" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="说得通，其实不对" title="三个念头，翻过来看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "mine", front: "团队的规矩，写在我的设置里", back: "只管住你", more: "要管全组，提交到项目共享设置" },
      { id: "md", front: "绝不许的事，写进 CLAUDE.md", back: "那是说明", more: "用权限规则，或者 hook" },
      { id: "latest", front: "生产用别名，自动最新", back: "先测再换", more: "新版本行为会变，换之前跑一遍测试" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
