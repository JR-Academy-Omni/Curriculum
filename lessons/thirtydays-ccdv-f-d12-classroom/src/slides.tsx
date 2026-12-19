import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverStack, Range, Runner, Say, Stage, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 12 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["我的设置", "CLAUDE.md", "CI 参数", "管理设置"].map((text) => ({ text }))}><CoverStack items={["组织管理", "项目共享", "我自己的"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">我明明禁掉了，<br />它怎么还跑？</h1>
        <p className="lead cover-in">三个人各说一句，<br />写在三个地方</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一张<b>“改了什么，影响谁”</b></p>
      </div>
    </Frame>
  );
}

/* 四张纸：按读的顺序排，叠在一起，不是谁盖谁 */
const PAPERS = [
  { name: "公司的", line: "提交信息用英文", c: "coral" },
  { name: "我自己的", line: "提交信息用中文", c: "mint" },
  { name: "项目的", line: "测试放在 tests 目录", c: "sky" },
  { name: "本地的", line: "本地服务开在 8010", c: "sunshine" }
];

function LayersSlide() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (taught && step >= 1 ? [true, true, true, true] : [false, false, false, false]);
  const clash = on[0] && on[1] && (!taught || step >= 3);
  return (
    <Frame slideId="layers" eyebrow="CLAUDE.md" title="四张纸，叠在一起读" compact>
      <div className="split">
        <div className="col">{PAPERS.map((p, i) => <Switch key={p.name} on={on[i]} onChange={(v) => setOwn(on.map((x, k) => (k === i ? v : x)))}>第 {i + 1} 张 · {p.name}</Switch>)}</div>
        <div className="papers"><h2>模型读到的，从上往下</h2>{PAPERS.map((p, i) => on[i] && <p key={p.name} className={`g-${p.c} pop-in ${clash && i < 2 ? "clash" : ""}`}>{p.line}</p>)}{!on.some(Boolean) && <p className="blank">放一张上去</p>}</div>
      </div>
      <p className="foot-line">{clash ? <>两句打架，听谁的？<span className="marker">说不准</span></> : <span className={taught ? show(step, 4) : ""}>后读，不等于说了算</span>}</p>
    </Frame>
  );
}

/* 启动时读哪些，走到哪才读哪些 */
const LD_FILES = [
  { path: "CLAUDE.md", note: "仓库根目录", at: 1 },
  { path: ".claude/rules/style.md", note: "没写路径限制", at: 1 },
  { path: "src/payments/CLAUDE.md", note: "子目录里的说明", at: 2 },
  { path: ".claude/rules/api.md", note: "paths: src/api/**/*.ts", at: 3 }
];
const LD_ACTS = ["在仓库根目录启动", "读 src/payments/refund.ts", "改 src/api/orders.ts"];
const LD_TAUGHT = [0, 1, 2, 3, 3];

function LoadsSlide() {
  const step = useStep("loads");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [ownStage, setOwnStage] = useState<number | null>(null);
  const [ownImp, setOwnImp] = useState<boolean | null>(null);
  useEffect(() => { setOwnStage(null); setOwnImp(null); }, [step]);
  const stage = ownStage ?? (taught ? LD_TAUGHT[Math.min(step, 4)] : 0);
  const imp = ownImp ?? (taught && step >= 4);
  const agents = imp ? (stage >= 1 ? "读入了" : "等着") : "不读";
  return (
    <Frame slideId="loads" eyebrow="这个仓库里，Claude 读了什么" title="谁在启动时读，谁走到才读" compact>
      <div className="split wide-r">
        <div className="col">
          {LD_ACTS.map((a, i) => <button key={a} type="button" className={`ld-act ${stage > i ? "done" : ""}`} aria-pressed={stage > i} onClick={() => setOwnStage(stage > i ? i : i + 1)}><i>{i + 1}</i>{a}</button>)}
          <Switch on={imp} onChange={setOwnImp}>CLAUDE.md 里写 @AGENTS.md</Switch>
        </div>
        <div className="ld-files">
          {LD_FILES.map((f) => { const ok = stage >= f.at; return <div key={f.path} className={ok ? "ok" : ""}><code>{f.path}</code><span>{ok ? "读入了" : f.note}</span></div>; })}
          <div className={imp && stage >= 1 ? "ok" : "skip"}><code>AGENTS.md</code><span>{agents === "不读" ? "有 CLAUDE.md，默认不读" : agents}</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* CLAUDE.md 是说明，权限规则和 hook 才拦得住 */
function SoftSlide() {
  return (
    <Frame slideId="soft" eyebrow="说明，还是强制？" title="写了，Claude 也可能不听" compact>
      <Runner slideId="soft" nodes={["CLAUDE.md", "Claude", "客户端", "legacy 文件"]} follow={[[0, 0], [0, 1], [0, 3], [1, 2], [2, 3], [0, 3]]} tracks={[
        { name: "只写说明", frames: [
          { on: 0, say: "说明里写着：别改 legacy", log: "Never edit files in legacy/" },
          { on: 1, say: "它读到了，多数时候会照办" },
          { on: 1, say: "某次重构，它觉得旧函数该顺手改", tone: "warn" },
          { on: 3, say: "文件被改了，没有谁拦它", log: "Edit(legacy/old_tax.py)", tone: "bad" }
        ] },
        { name: "加一条 deny", frames: [
          { on: 2, say: "设置里写一条权限规则", log: "\"deny\": [\"Edit(/legacy/**)\"]" },
          { on: 1, say: "Claude 又想改那个文件", tone: "warn" },
          { on: 2, say: "客户端对照规则，直接拒绝", log: "blocked by permission rule", tone: "good" },
          { on: 3, say: "文件没动，跟模型怎么想无关", tone: "good" }
        ] },
        { name: "用 hook", frames: [
          { on: 0, say: "说明里写着：改完记得格式化", log: "Run the formatter after edits" },
          { on: 1, say: "有时候它忘了", tone: "warn" },
          { on: 2, say: "换成 PostToolUse hook，改完就触发", log: "PostToolUse → run formatter", tone: "good" },
          { on: 3, say: "每次改完都格式化，到点必跑", tone: "good" }
        ] }
      ]} />
    </Frame>
  );
}

/* 五层设置：同一项设置，听最高的 */
const LEVELS = [
  { name: "组织管理", c: "coral", info: "管理员下发，个人改不了：红线放这里" },
  { name: "命令行参数", c: "sky", info: "--settings 传入，只管这一次会话" },
  { name: "项目本地", c: "mint", info: "settings.local.json，只你、只这个项目" },
  { name: "项目共享", c: "sunshine", info: "settings.json 提交进仓库，全组同一份" },
  { name: "用户设置", c: "bubblegum", info: "主目录的 settings.json，你的所有项目" }
];
const DUEL_TAUGHT = [[0, 0, 0, 0, 0], [0, 0, 0, 1, 1], [0, 0, 1, 1, 1], [0, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1]];

function DuelSlide() {
  const step = useStep("duel");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [own, setOwn] = useState<boolean[] | null>(null);
  const on = own ?? (taught ? DUEL_TAUGHT[Math.min(step, 5)].map(Boolean) : [false, false, false, true, true]);
  const win = on.indexOf(true);
  return (
    <Frame slideId="duel" eyebrow="settings，同一项设置" title="五个地方都写了，听谁的？" tone="night" compact>
      <div className="stairs">{LEVELS.map((l, i) => <button key={l.name} type="button" aria-pressed={on[i]} style={{ marginLeft: i * 62, marginRight: (4 - i) * 12 }} className={`stair ${on[i] ? `g-${l.c}` : ""} ${i === win ? "win" : ""}`} onClick={() => setOwn(on.map((x, k) => (k === i ? !x : x)))}><b>{l.name}</b><span>{i === win ? "听它的" : on[i] ? "写了，被盖住" : "没写"}</span></button>)}</div>
      <p className="foot-line">{win >= 0 ? `${LEVELS[win].name}：${LEVELS[win].info}` : "点一层，把它打开"}</p>
    </Frame>
  );
}

/* 清单类的规则合并，deny 说了算 */
const MG_RULES = [
  { id: "a1", from: "用户设置", kind: "allow", text: "Bash(npm run *)" },
  { id: "a2", from: "项目共享", kind: "allow", text: "Bash(npm test)" },
  { id: "d1", from: "项目共享", kind: "deny", text: "Bash(npm run migrate *)" }
];
const MG_CMDS = [
  { cmd: "npm test", hits: ["a2"], out: "放行", why: "命中项目共享的 allow" },
  { cmd: "npm run build", hits: ["a1"], out: "放行", why: "命中用户设置的 allow" },
  { cmd: "npm run migrate -- --env prod", hits: ["a1", "d1"], out: "拦下", why: "放行和 deny 同时命中，deny 说了算" }
];
const MG_TAUGHT = [-1, -1, 1, 2, 2];

function MergeSlide() {
  const step = useStep("merge");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const at = own ?? (isClassroom && Number.isFinite(step) ? MG_TAUGHT[Math.min(step, 4)] : -1);
  const cmd = at >= 0 ? MG_CMDS[at] : null;
  return (
    <Frame slideId="merge" eyebrow="清单类的设置" title="两份文件，合成一张清单" compact>
      <div className="mg">
        <div className="mg-files">
          <div><i>用户设置</i><code>allow  Bash(npm run *)</code></div>
          <div><i>项目共享设置</i><code>allow  Bash(npm test)</code><code>deny   Bash(npm run migrate *)</code></div>
        </div>
        <div className="mg-merged"><i>合并之后</i>{MG_RULES.map((r) => <code key={r.id} className={`${r.kind} ${cmd?.hits.includes(r.id) ? "hit" : ""}`}>{r.kind} {r.text}</code>)}</div>
      </div>
      <div className="mg-cmds">{MG_CMDS.map((c, i) => <button key={c.cmd} type="button" data-a={import.meta.env.DEV ? "1" : undefined} aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => setOwn(i)}>{c.cmd}</button>)}</div>
      <p className={`mg-out ${cmd ? (cmd.out === "拦下" ? "no" : "yes") : ""}`} role="status">{cmd ? <><b>{cmd.out}</b>{cmd.why}</> : "点一条命令，试跑看看"}</p>
    </Frame>
  );
}

/* 它读了哪几份：三个现成的办法 */
const STATUS = [
  { tab: "/status", title: "这次生效的设置来源", code: "Setting sources: User settings, …", text: "空文件会跳过。命令行传进去的，显示成 Command line arguments。有组织管理的设置，括号里写它怎么送到的。" },
  { tab: "/context all", title: "启动时读入的说明文件", code: "Memory files: CLAUDE.md, rules …", text: "子目录里的 CLAUDE.md 不在这里，它们按需加载，读到的时候终端会出现一行 Loaded。" },
  { tab: "claude doctor", title: "被拒绝的设置条目", code: "settings entries skipped: …", text: "一个值写错，那一条就被跳过，其余照常生效。你不查，就不知道。" }
];

function StatusSlide() {
  const { now, pick } = useFollow("status", 3, 1);
  return (
    <Frame slideId="status" eyebrow="别靠猜，去查" title="它到底读了哪几份" compact>
      <Tabs names={STATUS.map((s) => s.tab)} now={now} pick={pick} />
      <Stage tone="warn"><div key={now} className="pop-in st-body"><b>{STATUS[now].title}</b><code>{STATUS[now].code}</code><p>{STATUS[now].text}</p></div></Stage>
    </Frame>
  );
}

/* 改一个地方，谁的灯会亮 */
const WHO = ["我", "同事", "CI", "全公司"];
const PLACES = [
  { name: "项目共享设置", lit: [1, 1, 1, 0], why: "跟着仓库走，谁拉代码谁就有，CI 检出仓库也有" },
  { name: "仓库里的 CLAUDE.md", lit: [1, 1, 1, 0], why: "同样跟着仓库走，不过它只是说明" },
  { name: "我的用户设置", lit: [1, 0, 0, 0], why: "在我的主目录里，别人读不到" },
  { name: "组织管理的设置", lit: [1, 1, 1, 1], why: "管理员下发，部署到的机器都有，个人改不了" },
  { name: "CI 命令行参数", lit: [0, 0, 1, 0], why: "写在流水线里，只有那条流水线带着它跑" }
];
const WHO_TAUGHT = [0, 0, 2, 4];

function WhoSlide() {
  const step = useStep("who");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const at = own ?? (isClassroom && Number.isFinite(step) ? WHO_TAUGHT[Math.min(step, 3)] : 0);
  return (
    <Frame slideId="who" eyebrow="点一个地方" title="改这里，谁的灯会亮？" tone="night" compact>
      <div className="split wide-r">
        <div className="col center">{PLACES.map((p, i) => <button key={p.name} type="button" className={`place ${i === at ? "on" : ""}`} aria-pressed={i === at} onClick={() => setOwn(i)}>{p.name}</button>)}</div>
        <div className="bulbs">{WHO.map((w, i) => <div key={w} className={PLACES[at].lit[i] ? "lit" : ""}><i /><b>{w}</b></div>)}</div>
      </div>
      <p className="foot-line">{PLACES[at].why}</p>
    </Frame>
  );
}

/* 我本地好好的：五样东西，按顺序查 */
const GAP = [
  { tab: "提交了吗", title: "规则只在你的电脑上", code: "git status", text: "放行规则存在 settings.local.json 或主目录里，仓库里没有，CI 读不到。阿杰的案子，到这里就破了。" },
  { tab: "启动目录", title: "CI 从哪个目录启动", code: "working-directory: services/api", text: "共享的 settings.json 只从启动目录读，CLAUDE.md 会往上找。进了子目录，根目录的设置就丢了。" },
  { tab: "命令行参数", title: "流水线里写了什么参数", code: "claude_args: --allowedTools \"Read\" --bare", text: "放行了哪些工具，塞进什么设置，指定哪个模型。--bare 会跳过 hook 和 CLAUDE.md。" },
  { tab: "密钥变量", title: "身份和环境变量", code: "ANTHROPIC_MODEL=claude-sonnet-5-5", text: "CI 靠 GitHub Secrets 里的 key 登录。环境变量会压过文件里的 model。" },
  { tab: "权限模式", title: "没有人点同意", code: "claude -p \"review this change\"", text: "需要批准的调用会被直接拒绝，除非有放行规则、hook，或者换了别的权限模式。JSON 写坏的文件整份不生效。" }
];

function GapSlide() {
  const { now, pick } = useFollow("cigap", 5, 1);
  return (
    <Frame slideId="cigap" eyebrow="“我本地好好的”" title="五样东西，按顺序查" compact>
      <Tabs names={GAP.map((g) => g.tab)} now={now} pick={pick} />
      <Stage tone={now === 0 ? "good" : "warn"}><div key={now} className="pop-in st-body"><b>{GAP[now].title}</b><code>{GAP[now].code}</code><p>{GAP[now].text}</p></div></Stage>
    </Frame>
  );
}

/* 揭晓：三个人，三个文件，三种修法 */
const CARDS = [
  { id: "a", who: "阿宁", where: "用户设置", code: "deny: Bash(npm run migrate *)", stamp: "只在阿宁的笔记本上" },
  { id: "m", who: "米娜", where: "CLAUDE.md", code: "不要执行数据库迁移。", stamp: "只是建议" },
  { id: "z", who: "老周", where: "CI 命令行", code: "--allowedTools \"Bash(npm run *)\"", stamp: "把迁移也放行了" }
];
const FIXES = [
  { name: "项目共享设置加 deny", cover: [1, 1, 0], say: "提交进仓库，全组和 CI 都读得到，一提交就生效。管不到别的仓库。" },
  { name: "收窄 CI 参数", cover: [0, 1, 0], say: "只管这一条流水线，同事笔记本上的 Claude 不受影响。" },
  { name: "组织管理的设置", cover: [1, 2, 1], say: "个人和项目文件都改不了，只管部署到的机器。CI 的机器在不在其中，要确认。" }
];
const COVER = ["全组", "CI", "全公司"];

function RevealSlide() {
  const { isOpen, toggle, step } = useOpened("reveal");
  const { now: fix, pick } = useFollow("reveal", 3, 5);
  const showFix = !Number.isFinite(step) || step >= 5;
  return (
    <Frame slideId="reveal" eyebrow="翻开三个“我明明”" title="谁的话管到了 CI？" compact>
      <p className="rv-log"><code>CI 日志：Bash(npm run migrate -- --env prod)</code><b>已执行</b></p>
      <div className="rv-cards">{CARDS.map((c, i) => { const open = isOpen(c.id, i + 1); return (
        <button key={c.id} type="button" aria-expanded={open} className={`rv-card ${open ? "open" : ""} ${open && i === 2 ? "culprit" : ""}`} onClick={() => toggle(c.id)}>
          <i>{c.who} · {c.where}</i><code>{c.code}</code><span>{open ? c.stamp : "点开看"}</span></button>); })}</div>
      {showFix && <div className="rv-fix">
        <Tabs names={FIXES.map((f) => f.name)} now={fix} pick={pick} />
        <div className="rv-cover">{COVER.map((c, i) => <span key={c} className={FIXES[fix].cover[i] === 1 ? "on" : FIXES[fix].cover[i] === 2 ? "maybe" : ""}>{c}{FIXES[fix].cover[i] === 2 ? "？" : ""}</span>)}</div>
        <Say>{FIXES[fix].say}</Say>
      </div>}
    </Frame>
  );
}

/* 日期一拖，别名自己挪，ID 不动 */
function PinSlide() {
  const step = useStep("pin");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const day = own ?? (isClassroom && Number.isFinite(step) ? [2, 2, 2, 2, 8, 8][Math.min(step, 5)] : 2);
  const moved = day >= 6, short = day >= 9;
  return (
    <Frame slideId="pin" eyebrow="拖一下日期" title="新版本出来那天" compact>
      <div className="pin-top"><b>第 {day} 天</b><Range label="第几天" min={1} max={10} step={1} value={day} onChange={setOwn} /><span className={moved ? "out" : ""}>{moved ? "新版本已发布" : "新版本还没出"}</span></div>
      <div className="pins">
        <div className={moved ? "pinrow moved" : "pinrow"}><code>sonnet</code><span>别名</span><b>{moved ? "新版本" : "旧版本"}</b><p>{moved ? "摘要突然变长，排版乱了" : "摘要三行，刚刚好"}</p></div>
        <div className={short ? "pinrow moved" : "pinrow"}><code>claude-haiku-4-5</code><span>短名，也是别名</span><b>{short ? "新快照" : "旧快照"}</b><p>{short ? "指向最新的快照，跟着挪" : "指向这一版最新的快照"}</p></div>
        <div className="pinrow fixed"><code>claude-sonnet-5-5</code><span>固定 ID</span><b>一直是它</b><p>摘要三行，刚刚好</p></div>
      </div>
    </Frame>
  );
}

/* 发布记录：prompt、模型 ID、分数，一起记 */
const RELS = [
  { id: "r3", prompt: "c82e0d4", model: "claude-sonnet-5-5", score: "31/40", note: "改了 prompt" },
  { id: "r2", prompt: "7b1a9f2", model: "claude-sonnet-5-5", score: "37/40", note: "换了模型" },
  { id: "r1", prompt: "7b1a9f2", model: "claude-sonnet-4-6", score: "36/40", note: "最初那版" }
];
const REL_TAUGHT = [0, 0, 0, 1, 1];

function PromptSlide() {
  const step = useStep("promptver");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const live = own ?? (taught ? REL_TAUGHT[Math.min(step, 4)] : 0);
  const mark = !taught || step >= 4;
  return (
    <Frame slideId="promptver" eyebrow="每次发布记三样" title="出了事，一行就能退回去" compact>
      <p className="pr-live">线上现在：<b>prompt {RELS[live].prompt}</b> 加 <b>{RELS[live].model}</b>，评估 {RELS[live].score}</p>
      <div className="pr-table">{RELS.map((r, i) => (
        <button key={r.id} type="button" data-a={import.meta.env.DEV ? "1" : undefined} aria-pressed={live === i} className={`pr-row ${live === i ? "live" : ""}`} onClick={() => setOwn(i)}>
          <b className={mark && i === 0 ? "chg" : ""}>{r.prompt}</b><code className={mark && i === 1 ? "chg" : ""}>{r.model}</code><span>{r.score}</span><em>{live === i ? "线上在用" : "回滚到这行"}</em><small>{r.note}</small>
        </button>))}</div>
    </Frame>
  );
}

/* plugin：钉住来源，管住自动更新 */
const PL_TAUGHT = [[false, true, false], [true, true, true], [false, true, true], [false, false, true], [true, false, true]];

function PluginSlide() {
  const step = useStep("plugins");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  useEffect(() => setOwn(null), [step]);
  const [pinned, auto, out] = own ?? (isClassroom && Number.isFinite(step) ? PL_TAUGHT[Math.min(step, 4)] : [false, true, false]);
  const set = (i: number, v: boolean) => setOwn([pinned, auto, out].map((x, k) => (k === i ? v : x)));
  const now = !out || pinned ? "v1.2.0" : auto ? "v1.3.0" : "v1.2.0";
  const bad = out && !pinned && auto;
  const cap = !out ? "作者还没发新版" : pinned ? "市场停在 v1.2.0 的标签上，新版没有进来" : auto ? "自动更新把新版带进来了，没有人评审过" : "自动更新关着，等有人点 Update now 才升级";
  return (
    <Frame slideId="plugins" eyebrow="团队共用的 plugin" title="全组用的是哪一版？" compact>
      <div className="split">
        <div className="col"><Switch on={pinned} onChange={(v) => set(0, v)}>市场地址带 #v1.2.0</Switch><Switch on={auto} onChange={(v) => set(1, v)}>市场自动更新</Switch><Switch on={out} onChange={(v) => set(2, v)}>作者发布了 v1.3.0</Switch></div>
        <Stage tone={bad ? "bad" : "good"} className="pl-out"><div key={`${now}${cap}`} className="pop-in"><p>全组现在用</p><b>{now}</b><p>{cap}</p></div></Stage>
      </div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="批准，还是拦下" compact>
      <ExamQuestion practiceId="local-allow"
        en="A repository's committed .claude/settings.json denies Bash(npm run migrate *). A developer adds Bash(npm run *) to their own .claude/settings.local.json, then asks Claude to run npm run migrate -- --env prod. What happens?"
        zh="仓库提交的 .claude/settings.json 里 deny 了 Bash(npm run migrate *)。开发者在自己的 .claude/settings.local.json 里加了 Bash(npm run *)，然后让 Claude 跑 npm run migrate -- --env prod。会发生什么？"
        options={[
          { en: "It runs, because project local settings rank above the shared project settings.", zh: "会运行，因为项目本地设置比项目共享设置的层级高。", outcome: "wrong:rank" },
          { en: "It is blocked, because the lists are merged and a deny rule still wins.", zh: "被拦下，因为清单会合并，而且 deny 仍然说了算。", outcome: "correct" },
          { en: "Claude Code asks the developer to confirm each time.", zh: "Claude Code 每次都问开发者要不要确认。", outcome: "wrong:ask" },
          { en: "The local allow rule replaces the whole permissions list, so the deny rule disappears.", zh: "本地的放行规则替换了整份权限清单，deny 规则就消失了。", outcome: "wrong:replace" }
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
      <div className="impact">{ROWS.map((r, i) => { const open = isOpen(String(i), i + 1); return <button key={r.what} type="button" aria-expanded={open} className={open ? "open" : ""} onClick={() => toggle(String(i))}><b>{r.what}</b>{open ? <span className={`g-${r.c} pop-in`}>{r.who}<em>{r.kind}</em></span> : <i>影响谁？</i>}</button>; })}</div>
    </Frame>
  );
}

/* 考试材料：三份文件和一条 CI 日志 */
const EX_FILES = [
  { who: "某开发者的用户设置", lines: ["\"deny\": [", "  \"Bash(terraform apply *)\"", "]"], tag: "CI 读不到" },
  { who: "仓库的 CLAUDE.md", lines: ["Never run terraform", "apply."], tag: "只是建议" },
  { who: "review.yml", lines: ["claude_args: |", "  --allowedTools \"Read,", "  Bash(terraform *)\""], tag: "放行太宽" }
];

function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step);
  const [tagOwn, setTagOwn] = useState<boolean | null>(null);
  useEffect(() => setTagOwn(null), [step]);
  const lit = !taught || step >= 1;
  const tags = tagOwn ?? (taught && step >= 2);
  return (
    <Frame slideId="exam" eyebrow="三份文件，一条日志" title="CI 为什么真的 apply 了？" compact>
      <div className="xm-files">{EX_FILES.map((f) => <div key={f.who} className={lit ? "lit" : ""}><i>{f.who}</i><pre>{f.lines.join("\n")}</pre><span className={tags ? "on" : ""}>{tags ? f.tag : ""}</span></div>)}</div>
      <div className="xm-log"><code>tool_use  Bash  terraform apply -auto-approve</code><code>Apply complete! 3 added, 0 changed, 0 destroyed.</code></div>
      <p className="ex-ask">Which change most reliably stops CI from applying infrastructure changes, while plans keep working?</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setTagOwn(!tags)}>{tags ? "收起标注" : "标出每份的问题"}</button><Say>{tags ? "读不到的、不强制的、放得太宽的" : "先看材料，再选"}</Say></div>
    </Frame>
  );
}

/* 同一份材料，四个英文选项，逐个点开看原因 */
const EX_OPTS = [
  { t: "Copy the deny rule into every developer's user settings.json", ok: false, why: "CI 那台机器还是没有这些文件，日志里的事照样会发生。" },
  { t: "Rewrite the CLAUDE.md line as: NEVER run terraform apply", ok: false, why: "大写也还是建议，没有换成强制。" },
  { t: "Switch the CI job to a newer Claude model", ok: false, why: "更新的模型也许更听话，可那是概率。权限那一层没变。" },
  { t: "Commit the deny rule to the repo's .claude/settings.json", ok: true, why: "对。CI 检出仓库就读到，deny 一提交就生效，plan 不受影响。" }
];
const EX_TAUGHT = [0, 1, 2, 3, 3];

function OptionsSlide() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? EX_TAUGHT[Math.min(step, 4)] : -1);
  return (
    <Frame slideId="options" eyebrow="同一份材料，四个选项" title="一个个点开看" compact>
      <p className="ex-ask">Which change most reliably stops CI from applying infrastructure changes, while plans keep working?</p>
      <div className="ex-opts">{EX_OPTS.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}>{o.t}</button>)}</div>
      <p className="ex-why" role="status">{sel >= 0 ? EX_OPTS[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="impact" title="你的影响表" file="CCDV-F Day 12 · 改了什么，影响谁"
    teacher={["全组，加 CI", "只有写的人自己", "只有 CI", "组织管理的设置", "摘要服务写的是别名，要换成具体的 ID"]}
    foot="贴在仓库里，出怪事先对一遍"
    steps={[
      { kind: "pick", label: "项目共享设置加 hook", ask: "项目共享设置里加了一个 hook，影响谁？", outcome: "wrong:shared", hint: "它提交进仓库了", options: [{ text: "只有加它的人", ok: false }, { text: "全组，加 CI", ok: true }, { text: "全公司", ok: false }] },
      { kind: "pick", label: "用户设置里禁命令", ask: "在用户设置里禁掉一条命令，影响谁？", outcome: "wrong:user", hint: "它在谁的主目录里？", options: [{ text: "全组", ok: false }, { text: "全组，加 CI", ok: false }, { text: "只有写的人自己", ok: true }] },
      { kind: "pick", label: "CI 命令行换模型", ask: "CI 的命令行参数里换了模型，影响谁？", outcome: "wrong:ci", hint: "谁会带着这个参数跑？", options: [{ text: "只有 CI", ok: true }, { text: "全组，加 CI", ok: false }, { text: "全公司", ok: false }] },
      { kind: "pick", label: "全公司都不许", ask: "全公司谁都不许跑的命令，放哪儿？", outcome: "wrong:ban", hint: "哪层个人碰不到？", options: [{ text: "每个仓库的 CLAUDE.md", ok: false }, { text: "组织管理的设置", ok: true }, { text: "每个人的用户设置", ok: false }] },
      { kind: "write", label: "模型名写在哪", ask: "你项目里的模型名，是 ID 还是别名？", like: "比如：摘要服务写的是别名，要换成具体的 ID", hint: "写清在哪个服务、写的是什么", min: 6 }
    ]} />
);

/* 评审一个 PR：批准哪几处，退回哪几处 */
const PR = [
  { file: ".claude/settings.json", diff: ["+ \"permissions\": { \"deny\": [", "+   \"Bash(npm run migrate *)\" ] }"], ok: true, why: "提交进仓库，全组和 CI 都读得到，是强制的。" },
  { file: "CLAUDE.md", diff: ["- deny: Bash(npm run migrate *)", "+ NEVER RUN MIGRATIONS!!!"], ok: false, why: "说明替代不了规则，守不守靠 Claude 自己。" },
  { file: ".github/workflows/review.yml", diff: ["- --allowedTools \"Bash(npm run *)\"", "+ --allowedTools \"Read,Bash(npm test)\""], ok: true, why: "放行越窄越好，迁移命令不再落在范围里。" },
  { file: ".claude/settings.json", diff: ["- \"model\": \"claude-sonnet-5-5\"", "+ \"model\": \"sonnet\""], ok: false, why: "别名会自己挪，新版本没人评审过就上线了。" }
];

function TrapsSlide() {
  const { isOpen, open } = useOpened("traps");
  const [said, setSaid] = useState<Record<number, boolean>>({});
  return (
    <Frame slideId="traps" eyebrow="PR：收紧迁移权限" title="批准，还是退回？" compact>
      <div className="tr-list">{PR.map((c, i) => { const opened = isOpen(String(i), i + 1), mine = said[i]; return (
        <div key={c.file + i} className={`tr-row ${opened ? (c.ok ? "yes" : "no") : ""}`}>
          <div className="tr-code"><i>{c.file}</i>{c.diff.map((d) => <code key={d}>{d}</code>)}</div>
          {opened
            ? <p>{mine !== undefined && <em>{mine === c.ok ? "判对了。" : "再看一眼。"}</em>}<b>{c.ok ? "批准" : "退回"}</b>{c.why}</p>
            : <div className="tr-btns">{[true, false].map((v) => <button key={String(v)} type="button" data-a={import.meta.env.DEV ? (v === c.ok ? "1" : "0") : undefined} onClick={() => { setSaid((s) => ({ ...s, [i]: v })); open(String(i)); }}>{v ? "批准" : "退回"}</button>)}</div>}
        </div>); })}</div>
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["是说明", "看层级", "锁版本"]} links={[
    { name: "How Claude remembers your project", from: "Claude Code 文档", note: "看加载顺序", url: "https://code.claude.com/docs/en/memory" },
    { name: "Settings files and precedence", from: "Claude Code 文档", note: "看优先级那一节", url: "https://code.claude.com/docs/en/settings" },
    { name: "Model IDs and versioning", from: "Claude 文档", note: "看固定快照", url: "https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <LayersSlide key="layers" />, <LoadsSlide key="loads" />, <SoftSlide key="soft" />, <DuelSlide key="duel" />, <MergeSlide key="merge" />, <StatusSlide key="status" />, <WhoSlide key="who" />,
  <GapSlide key="cigap" />, <RevealSlide key="reveal" />, <PinSlide key="pin" />, <PromptSlide key="promptver" />, <PluginSlide key="plugins" />, <CheckSlide key="check" />, <DemoSlide key="demo" />,
  <ExamSlide key="exam" />, <OptionsSlide key="options" />, practice, <TrapsSlide key="traps" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
