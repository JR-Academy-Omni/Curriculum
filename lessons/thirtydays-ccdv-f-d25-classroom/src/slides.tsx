import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverStack, Say, Sorter, Steps, Tabs, Verdicts } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 25 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["规则文件", "slash command", "subagent", "MCP"].map((text) => ({ text }))}><CoverStack items={["CLAUDE.md", "Skill", "hook", "plugin"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">同一句话，<br />别说第三遍</h1>
        <p className="lead cover-in">八样扩展，<br />按用途来挑</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张<b>团队配置表</b></p>
      </div>
    </Frame>
  );
}

/* 书包：CLAUDE.md 越塞越鼓，要紧的那条越来越淡 */
const BAG = [
  { n: "代码风格", lines: 20, keep: true },
  { n: "目录约定", lines: 25, keep: true },
  { n: "发布说明全流程", lines: 60, keep: false },
  { n: "事故复盘模板", lines: 45, keep: false },
  { n: "两百个接口的文档", lines: 120, keep: false },
  { n: "季度报告步骤", lines: 50, keep: false }
];
const ALL = [0, 1, 2, 3, 4, 5];
const BAG_TAUGHT = [{ add: [] as number[], moved: false }, { add: [0, 1, 2], moved: false }, { add: ALL, moved: false }, { add: ALL, moved: true }, { add: ALL, moved: true }];

function AskSlide() {
  const step = useStep("ask");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ add: number[]; moved: boolean } | null>(null);
  const { add, moved } = own ?? (isClassroom && Number.isFinite(step) ? BAG_TAUGHT[Math.min(step, BAG_TAUGHT.length - 1)] : { add: [] as number[], moved: false });
  const inBag = add.filter((i) => BAG[i].keep || !moved);
  const total = 1 + inBag.reduce((n, i) => n + BAG[i].lines, 0);
  const fade = Math.max(0.16, 1 - (total - 1) / 260);
  const label = (i: number) => (!add.includes(i) ? `${BAG[i].lines} 行` : !BAG[i].keep && moved ? "搬去 Skill 了" : "在书包里");
  return (
    <Frame slideId="ask" eyebrow="一直要知道，还是偶尔才用？" title="书包越鼓，要紧的越淡" compact>
      <div className="bag-grid">
        <div className={`bag ${total > 200 ? "full" : ""}`} key={moved ? "m" : "n"}>
          <div className="bag-head"><b>CLAUDE.md</b><span>{total} / 200 行</span></div>
          <p className="bag-core" style={{ opacity: fade }}><i>最要紧</i>金额一律用整数分</p>
          {inBag.map((i) => <p key={i} className="bag-line"><span>{BAG[i].n}</span><em>{BAG[i].lines}</em></p>)}
          <div className="bag-meter"><i style={{ width: `${Math.min(100, (total / 360) * 100)}%` }} /><u /></div>
        </div>
        <div className="bag-pick">
          <div className="bag-chips">
            {BAG.map((b, i) => (
              <button key={b.n} type="button" className={`bag-chip ${add.includes(i) ? (!b.keep && moved ? "skill" : "in") : ""}`} onClick={() => !add.includes(i) && setOwn({ add: [...add, i], moved })}><b>{b.n}</b><small>{label(i)}</small></button>
            ))}
          </div>
          <div className="row">
            <button type="button" className="big-btn step-btn" disabled={moved || !add.some((i) => !BAG[i].keep)} onClick={() => setOwn({ add, moved: true })}>把偶尔用的搬去 Skill</button>
            <button type="button" className="big-btn ghost" onClick={() => setOwn({ add: [], moved: false })}>倒空</button>
          </div>
        </div>
      </div>
      {moved && step >= 4
        ? <div className="ask3"><span className="g-sky">一直要知道吗？</span><span className="g-sunshine">偶尔才要会做吗？</span><span className="g-coral">每次都必须发生吗？</span></div>
        : <Say>{add.length === 0 ? "点右边的，往书包里塞" : moved ? "书包瘪了，那条又亮了" : total > 200 ? `${total} 行，早过了两百，整数分快看不清了` : `${total} 行，还背得动`}</Say>}
    </Frame>
  );
}

/* 十次改文件：说明靠记性，hook 靠机制 */
const FMT_TAUGHT = [{ m: 0, n: 0 }, { m: 0, n: 10 }, { m: 1, n: 10 }, { m: 1, n: 10 }, { m: 1, n: 10 }];
const MISS = [3, 7];
const RULES = ["CLAUDE.md 里写着：改完文件，请跑一遍格式化", "hook：改文件这件事一发生，格式化就跑"];

function SureSlide() {
  const step = useStep("sure");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ m: number; n: number } | null>(null);
  const { m, n } = own ?? (isClassroom && Number.isFinite(step) ? FMT_TAUGHT[Math.min(step, FMT_TAUGHT.length - 1)] : { m: 0, n: 0 });
  const miss = (i: number) => m === 0 && MISS.includes(i);
  const lit = Array.from({ length: n }, (_, i) => i).filter((i) => !miss(i)).length;
  return (
    <Frame slideId="sure" eyebrow="十次改文件，格式化跑了几次？" title="靠记性，还是靠机制？" tone="night" compact>
      <Tabs names={["写在 CLAUDE.md", "挂成 hook"]} now={m} pick={(i) => setOwn({ m: i, n: 0 })} />
      <p className="fmt-rule" key={m}>{RULES[m]}</p>
      <div className="fmt-row">{Array.from({ length: 10 }, (_, i) => <div key={`${m}${n}${i}`} className={i >= n ? "" : miss(i) ? "miss" : "ok"}><b>{i >= n ? i + 1 : miss(i) ? "忘" : "✓"}</b></div>)}</div>
      <div className="row">
        <button type="button" className="big-btn run-btn" disabled={n >= 10} onClick={() => setOwn({ m, n: n + 1 })}>改一次文件</button>
        <button type="button" className="big-btn ghost" disabled={n >= 10} onClick={() => setOwn({ m, n: 10 })}>改满十次</button>
        <Say>{n === 0 ? "点一下，看格式化跑不跑" : n < 10 ? `改了 ${n} 次` : m === 0 ? `跑了 ${lit} 次，有 ${10 - lit} 格忘了` : "十次全跑了，没靠谁记着"}</Say>
      </div>
    </Frame>
  );
}

function SortSlide() {
  const step = useStep("sort");
  const { isClassroom } = useLesson();
  return (
    <Frame slideId="sort" eyebrow="每件事，该放哪儿？" title="一直要知道的，才住进书包" compact>
      <Sorter slideId="sort" at={3} bins={[{ id: "md", name: "CLAUDE.md", note: "或规则，一直要知道" }, { id: "skill", name: "Skill", note: "偶尔要会做" }, { id: "hook", name: "hook", note: "每次必须发生" }, { id: "sub", name: "subagent", note: "对话会被淹" }]} items={[
        { text: "提交信息统一用英文", bin: "md", why: "一直要知道的约定" },
        { text: "新人入职，按清单搭一遍环境，一季度才一回", bin: "skill", why: "偶尔才用，用到再加载" },
        { text: "每次保存前，扫一遍有没有密钥写进文件", bin: "hook", why: "必须每次，不能靠记性" },
        { text: "把三百个日志读完，只告诉我哪几个报错", bin: "sub", why: "读的过程留在它自己的上下文里" },
        { text: "只有改 tests 目录时才该守的写法", bin: "md", why: "写成规则文件，用 paths 限定" },
        { text: "任何 rm -rf 命令，一律拦下", bin: "hook", why: "要在动作发生之前拦住" }
      ]} done="一直要知道的在左边，别的各回各家" />
      <p className={`slash-note ${!isClassroom || step >= 2 ? "on" : ""}`}><b>slash command</b>手动敲 /名字 就触发的固定提示，现在并进了 Skill</p>
    </Frame>
  );
}

/* 箱子：四块打进 plugin，盖版本号，二十个同事一起亮 */
const PARTS = ["Skill", "hook", "MCP", "subagent"];
const COPY_TAGS = ["旧", "缺", "新", "改", "缺", "新", "旧", "改", "新", "缺", "旧", "新", "改", "旧", "缺", "新", "改", "缺", "旧", "新"];
const COPY_TONE = ["coral", "sky", "mint", "sunshine", "bubblegum"];
type Pack = { p: number[]; s: boolean; c: boolean; e: number };
const PACK0: Pack = { p: [], s: false, c: false, e: 0 };
const PACK_ALL = [0, 1, 2, 3];
const PACK_TAUGHT: Pack[] = [PACK0, { ...PACK0, p: PACK_ALL }, { p: PACK_ALL, s: true, c: false, e: 0 }, { p: PACK_ALL, s: true, c: true, e: 0 }, { p: PACK_ALL, s: true, c: false, e: 1 }, { p: PACK_ALL, s: true, c: false, e: 2 }];

function OutsideSlide() {
  const step = useStep("outside");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<Pack | null>(null);
  const cur = own ?? (isClassroom && Number.isFinite(step) ? PACK_TAUGHT[Math.min(step, PACK_TAUGHT.length - 1)] : PACK0);
  const { p, s, c, e } = cur;
  const ver = e === 2 ? "1.0.1" : "1.0.0";
  const cell = (i: number) => {
    if (c) return { cls: `g-${COPY_TONE[(i * 3) % 5]}`, t: COPY_TAGS[i] };
    if (!s) return { cls: "idle", t: "" };
    if (e === 1) return { cls: "stale", t: "旧" };
    return { cls: e === 2 ? "g-sky" : "g-mint", t: ver };
  };
  const say = c ? "二十个人，二十种样子" : !s ? (p.length === 4 ? "四块齐了，可以封箱" : "要看外面的系统，接 MCP；要发给全组，打成 plugin") : e === 0 ? "封好了，二十个人拿到的一模一样" : e === 1 ? "没加版本号，他们不知道有更新" : "版本号变了，二十个人一起换新";
  return (
    <Frame slideId="outside" eyebrow="剩下两件：接外面的，发给全组的" title="一个箱子，发给二十个人" compact>
      <Tabs names={["打成 plugin", "各自复制文件"]} now={c ? 1 : 0} pick={(i) => setOwn({ ...cur, c: i === 1 })} />
      <div className="pk-grid">
        <div className="pk-box">
          <div className="pk-head"><b>后端组工具箱</b>{s && <i key={ver}>v{ver}</i>}</div>
          <div className="pk-parts">{PARTS.map((n, i) => <button key={n} type="button" className={p.includes(i) ? "in" : ""} onClick={() => !s && setOwn({ ...cur, p: p.includes(i) ? p.filter((x) => x !== i) : [...p, i] })}>{n}</button>)}</div>
          {!s
            ? <button type="button" className="big-btn step-btn" disabled={p.length < 4} onClick={() => setOwn({ ...cur, s: true, c: false })}>封箱，盖上 v1.0.0</button>
            : e === 0
              ? <button type="button" className="big-btn step-btn" onClick={() => setOwn({ ...cur, e: 1, c: false })}>改了内容，直接发</button>
              : e === 1
                ? <button type="button" className="big-btn step-btn" onClick={() => setOwn({ ...cur, e: 2 })}>加上 v1.0.1 再发</button>
                : <button type="button" className="big-btn ghost" onClick={() => setOwn(PACK0)}>再来一遍</button>}
        </div>
        <div className="pk-team">{Array.from({ length: 20 }, (_, i) => { const x = cell(i); return <i key={`${c}${s}${e}${i}`} className={x.cls}>{x.t}</i>; })}</div>
      </div>
      <Say>{say}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="上个月，漏了两次" compact>
      <ExamQuestion practiceId="migrations"
        en="A team requires that a check script runs before any change to files in the migrations directory, with no exceptions. The rule sits in CLAUDE.md, and it was skipped twice last month. What is the best fix?"
        zh="一个团队要求，改动 migrations 目录里的文件之前必须先跑检查脚本，一次都不能漏。这条规则写在 CLAUDE.md 里，上个月漏了两次。最好的改法是？"
        options={[
          { en: "Rewrite the rule in capital letters and mark it as critical.", zh: "把规则用大写重写一遍，标成“关键”。", outcome: "wrong:louder" },
          { en: "Configure a PreToolUse hook that runs the check and blocks the edit when it fails.", zh: "配一个 PreToolUse hook，先跑检查，不通过就拦下这次修改。", outcome: "correct" },
          { en: "Turn the check into a Skill that Claude loads when it works on migrations.", zh: "把检查做成 Skill，Claude 处理 migrations 时加载。", outcome: "wrong:skill" },
          { en: "Start a subagent that watches over every change to migrations.", zh: "派一个 subagent，盯着对 migrations 的每次改动。", outcome: "wrong:agent" }
        ]} />
    </Frame>
  );
}

/* 配一套：六件活，一件一件落位，最后打成 plugin */
const DESK = [
  { job: "代码风格和目录约定", to: "CLAUDE.md", why: "一直要知道", tone: "sky" },
  { job: "只管 api/ 的接口命名", to: "规则 + paths", why: "只对 api/ 生效", tone: "mint" },
  { job: "按模板写事故复盘", to: "Skill", why: "偶尔才用", tone: "sunshine" },
  { job: "提交前必须跑 lint", to: "hook", why: "每次必须发生", tone: "coral" },
  { job: "读几十个文件的 PR review", to: "subagent", why: "不淹主对话", tone: "bubblegum" },
  { job: "查工单", to: "MCP", why: "接外部系统", tone: "sky" }
];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const n = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, 7) : 0);
  const packed = n >= 7;
  const last = Math.min(n, 6) - 1;
  return (
    <Frame slideId="demo" eyebrow="后端小组，六件重复的活" title="一件一件，放对地方" tone="night" compact>
      <div className={`desk ${packed ? "packed" : ""}`}>
        {packed && <b className="desk-tag">plugin · v1.0.0</b>}
        {DESK.map((d, i) => (
          <div key={d.job} className={`desk-row ${i < n ? "placed" : ""} ${i === last && !packed ? "now" : ""}`}>
            <span>{d.job}</span>
            {i < n ? <em className={`g-${d.tone}`}><b>{d.to}</b><small>{d.why}</small></em> : <em className="empty">？</em>}
          </div>
        ))}
      </div>
      <div className="row">
        <button type="button" className="big-btn step-btn" onClick={() => setOwn(n >= 7 ? 0 : n + 1)}>{n >= 7 ? "再放一遍" : n === 6 ? "打成 plugin" : "放下一件"}</button>
        <Say>{n === 0 ? "六件活，先都空着" : packed ? "框起来，盖上版本号，新同事装一次就齐了" : `第 ${n} 件：${DESK[n - 1].why}`}</Say>
      </div>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="team-kit" title="你们组的一套" file="CCDV-F Day 25 · 团队重复活的配置表"
    teacher={["拦危险命令，挂成 hook", "代码风格、构建命令", "读几十个文件的 review，派给 subagent", "每月发布说明，做成 Skill，一个月才用一次", "打成 plugin，设版本号，升级走评审"]}
    foot="贴进团队文档，明天接着用"
    steps={[
      { kind: "pick", label: "必须每次", ask: "有件事必须每次发生，不能漏。它该放哪？", outcome: "wrong:must", hint: "说明是尽量照做，事件触发才是每次", options: [{ text: "写进 CLAUDE.md，语气写狠一点", ok: false }, { text: "挂成 hook", ok: true }, { text: "做成 Skill，让 Claude 记得用", ok: false }] },
      { kind: "multi", label: "常驻的", ask: "哪些适合一直放在 CLAUDE.md 里？", outcome: "wrong:bag", hint: "想想那只越塞越鼓的书包", keep: "代码风格、构建命令", options: [{ text: "代码风格和目录约定", ok: true }, { text: "常用的构建命令", ok: true }, { text: "半年才用一次的迁移全流程", ok: false }, { text: "两百个接口的完整文档", ok: false }] },
      { kind: "pick", label: "淹没对话", ask: "一个 PR 要读几十个文件，主对话快被淹了。怎么办？", outcome: "wrong:flood", hint: "谁有自己的上下文？", options: [{ text: "派给 subagent，只带回结论", ok: true }, { text: "加一个 hook", ok: false }, { text: "全写进 CLAUDE.md", ok: false }] },
      { kind: "write", label: "我的一件活", ask: "写一件你们组重复做的活，用哪种方式，为什么", outcome: "wrong:reason", like: "比如：每月的发布说明，做成 Skill，一个月才用一次", hint: "写清哪件活、用哪种、为什么", min: 12 },
      { kind: "pick", label: "发给全组", ask: "这一整套，怎么给全组二十个人？", outcome: "wrong:share", hint: "想想那个盖了版本号的箱子", options: [{ text: "大家各自复制文件", ok: false }, { text: "打成 plugin，设版本号，升级走评审", ok: true }, { text: "发邮件，让大家照着配", ok: false }] }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["靠机制", "看频率", "打成包"]} links={[
    { name: "How skills compare to other Claude Code features", from: "Anthropic YouTube", note: "选看，3 分钟", url: "https://www.youtube.com/watch?v=IgNN4v0BJdU" },
    { name: "Claude Code Plugins", from: "Anthropic YouTube", note: "选看，3 分钟", url: "https://www.youtube.com/watch?v=DJNaTOFIQPs" },
    { name: "Extend Claude Code", from: "Claude Code 文档", note: "总览", url: "https://code.claude.com/docs/en/features-overview" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <AskSlide key="ask" />, <SureSlide key="sure" />, <SortSlide key="sort" />, <OutsideSlide key="outside" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来判" title="行，还是不行？" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "说明写得越狠，Claude 就越不会漏", ok: false, why: "说明只是尽量照做，必须的交给 hook" },
      { say: "工单系统连不上，写份更详细的 Skill 就行", ok: false, why: "Claude 还是看不见它，要接 MCP" },
      { say: "plugin 设了版本号，每次发布都要往上加", ok: true, why: "不加，别人手里永远是老的" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
