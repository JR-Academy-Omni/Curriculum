import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

import narration from "../narration/script.json";
import { CopyButton, ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverStack, Range, Say, Sorter, Steps, Switch, Tabs } from "./play";

/** Lets the local click-through check find right and wrong answers; nothing is added to a build. */
const qa = (ok: boolean) => (import.meta.env.DEV ? { "data-a": ok ? "1" : "0" } : {});

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 30 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["30 天", "8 个域", "120 分钟", "70 题"].map((text) => ({ text }))}><CoverStack items={["工具循环", "流式事件", "缓存命中"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">三十天<br />走到这了</h1>
        <p className="lead cover-in">今天不学新东西，<br />把桌子收拾干净</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一份<b>打满勾的清单</b></p>
      </div>
    </Frame>
  );
}

/* 对一对第 1 天的自评表：每个域点一下换一种状态，不替学员编结果 */
const DOMAINS = [
  ["域 1", "Agent 与工作流"], ["域 2", "应用与集成"], ["域 3", "Claude Code"], ["域 4", "评估与调试"],
  ["域 5", "模型选型与优化"], ["域 6", "Prompt 与上下文"], ["域 7", "安全"], ["域 8", "工具与 MCP"]
];
const MARKS = [
  { id: "none", name: "还没标", tone: "" },
  { id: "weak", name: "圈过，还虚", tone: "g-coral" },
  { id: "firm", name: "圈过，稳了", tone: "g-mint" },
  { id: "new", name: "新发现的虚", tone: "g-sunshine" }
];

function CompareSlide() {
  const step = useStep("compare");
  const [marks, setMarks] = useState<number[]>(DOMAINS.map(() => 0));
  const count = (k: number) => marks.filter((m) => m === k).length;
  return (
    <Frame slideId="compare" eyebrow="拿出第 1 天那张自评表" title="每个域，点一下标出来" compact>
      <div className="legend">{MARKS.slice(1).map((m, i) => <span key={m.id} className={`${m.tone} ${step >= i ? "rise" : "pending"}`}>{m.name}</span>)}</div>
      <div className="cmp-grid">{DOMAINS.map(([n, name], i) => (
        <button key={n} type="button" className={`cmp ${MARKS[marks[i]].tone}`} onClick={() => setMarks(marks.map((m, j) => (j === i ? (m + 1) % 4 : m)))}>
          <small>{n}</small><b>{name}</b><i>{MARKS[marks[i]].name}</i>
        </button>
      ))}</div>
      <Say>{`圈过又稳了 ${count(2)} 个，圈过还虚 ${count(1)} 个，新发现的虚 ${count(3)} 个`}</Say>
    </Frame>
  );
}

/* 考试桌：不能留的点走，电脑和证件要留着 */
const art = (children: ReactNode) => <svg viewBox="0 0 160 120" aria-hidden>{children}</svg>;
const THINGS: { id: string; n: string; keep?: boolean; say: string; icon: ReactNode }[] = [
  { id: "screen", n: "第二块屏幕", say: "第二块屏幕请走，线也拔掉", icon: art(<><rect x="14" y="8" width="132" height="78" rx="9" style={{ fill: "var(--jc-ink)" }} /><rect x="22" y="16" width="116" height="62" rx="4" style={{ fill: "var(--jc-mint)" }} /><rect x="68" y="86" width="24" height="16" style={{ fill: "var(--jc-slate)" }} /><rect x="44" y="100" width="72" height="11" rx="5" style={{ fill: "var(--jc-slate)" }} /></>) },
  { id: "laptop", n: "笔记本电脑", keep: true, say: "这个要留着，考试就在它上面做", icon: art(<><rect x="24" y="10" width="112" height="72" rx="8" style={{ fill: "var(--jc-ink)" }} /><rect x="32" y="18" width="96" height="56" rx="3" style={{ fill: "var(--jc-sky)" }} /><rect x="6" y="84" width="148" height="16" rx="8" style={{ fill: "var(--jc-slate)" }} /></>) },
  { id: "phone", n: "手机", say: "手机放到别的房间", icon: art(<><rect x="50" y="4" width="60" height="112" rx="13" style={{ fill: "var(--jc-ink)" }} /><rect x="57" y="16" width="46" height="84" rx="5" style={{ fill: "var(--jc-sky)" }} /><circle cx="80" cy="108" r="4" style={{ fill: "var(--jc-steel)" }} /></>) },
  { id: "book", n: "书", say: "书也不能在房间里", icon: art(<><rect x="30" y="10" width="100" height="100" rx="9" style={{ fill: "var(--jc-coral)" }} /><rect x="30" y="10" width="18" height="100" rx="6" style={{ fill: "var(--jc-ink)" }} /><rect x="62" y="34" width="52" height="9" rx="4" style={{ fill: "var(--jc-canvas-pure)" }} /><rect x="62" y="54" width="40" height="9" rx="4" style={{ fill: "var(--jc-canvas-pure)" }} /></>) },
  { id: "id", n: "证件", keep: true, say: "这个要留着：政府签发、没过期、带照片", icon: art(<><rect x="16" y="20" width="128" height="82" rx="13" style={{ fill: "var(--jc-sunshine)" }} /><circle cx="52" cy="54" r="15" style={{ fill: "var(--jc-ink)" }} /><rect x="40" y="76" width="26" height="9" rx="4" style={{ fill: "var(--jc-ink)" }} /><rect x="80" y="42" width="48" height="9" rx="4" style={{ fill: "var(--jc-ink)" }} /><rect x="80" y="62" width="48" height="9" rx="4" style={{ fill: "var(--jc-ink)" }} /></>) },
  { id: "note", n: "便签", say: "纸条和笔记，都不能留在桌上", icon: art(<g style={{ transform: "rotate(-7deg)", transformOrigin: "80px 60px" }}><rect x="34" y="12" width="92" height="96" rx="7" style={{ fill: "var(--jc-bubblegum)" }} /><rect x="48" y="34" width="62" height="8" rx="4" style={{ fill: "var(--jc-ink)" }} /><rect x="48" y="54" width="50" height="8" rx="4" style={{ fill: "var(--jc-ink)" }} /><rect x="48" y="74" width="58" height="8" rx="4" style={{ fill: "var(--jc-ink)" }} /></g>) }
];
const GONE = ["phone", "note", "book", "screen"];

function DeskSlide() {
  const step = useStep("desk");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ gone: string[]; say: string } | null>(null);
  const [nudge, setNudge] = useState<{ id: string; n: number } | null>(null);
  const { gone, say } = own ?? { gone: isClassroom ? GONE.slice(0, [0, 1, 3, 4, 4, 4][Math.min(step, 5)]) : [], say: "" };
  const clean = GONE.every((g) => gone.includes(g));
  const tap = (t: (typeof THINGS)[number]) => {
    if (gone.includes(t.id)) return;
    if (t.keep) { setNudge({ id: t.id, n: (nudge?.n ?? 0) + 1 }); setOwn({ gone, say: t.say }); } else setOwn({ gone: [...gone, t.id], say: t.say });
  };
  return (
    <Frame slideId="desk" eyebrow="考试那天，这张桌子" title="不能留的，点走它" compact>
      <div className={`desk ${clean ? "clean" : ""}`}>{THINGS.map((t) => (
        <button key={`${t.id}-${nudge?.id === t.id ? nudge.n : 0}`} type="button" {...qa(!t.keep)} disabled={gone.includes(t.id)} className={`thing ${gone.includes(t.id) ? "gone" : ""} ${nudge?.id === t.id ? "nudge" : ""}`} onClick={() => tap(t)}>
          {t.icon}<b>{t.n}</b>
        </button>
      ))}</div>
      <Say>{clean ? "桌面清空了，只剩电脑和证件，正好" : say || "不能留的，点一下，把它请走"}</Say>
    </Frame>
  );
}

/* 时区：预约写的是 Sydney，人在上海 */
const pad = (n: number) => String(n).padStart(2, "0");

function Face({ h, label, sub, tone }: { h: number; label: string; sub: string; tone: string }) {
  const hand = useRef((h % 12) * 30);
  const goal = (h % 12) * 30;
  hand.current += ((goal - hand.current) % 360 + 540) % 360 - 180;
  const turn = (deg: number): CSSProperties => ({ transform: `rotate(${deg}deg)`, transformOrigin: "120px 120px", transition: "transform .6s var(--jc-ease)" });
  return (
    <div className={`face ${tone}`}>
      <svg viewBox="0 0 240 240" aria-hidden>
        <circle cx="120" cy="120" r="112" className="dial" />
        {[0, 3, 6, 9].map((k) => <text key={k} x={120 + Math.sin((k / 12) * Math.PI * 2) * 86} y={130 - Math.cos((k / 12) * Math.PI * 2) * 86} textAnchor="middle" className="dial-n">{k === 0 ? 12 : k}</text>)}
        <g style={turn(hand.current)}><rect x="114" y="52" width="12" height="74" rx="6" className="hand-h" /></g>
        <g style={turn(0)}><rect x="117" y="28" width="6" height="98" rx="3" className="hand-m" /></g>
        <circle cx="120" cy="120" r="9" className="dial-dot" />
      </svg>
      <b>{pad(h)}:00</b>
      <span>{label}</span>
      <small>{sub}</small>
    </div>
  );
}

type ClockState = { h: number; late: boolean; winter: boolean };
const CLOCK_TAUGHT: ClockState[] = [
  { h: 10, late: false, winter: false }, { h: 10, late: false, winter: false }, { h: 2, late: false, winter: false },
  { h: 10, late: true, winter: false }, { h: 10, late: false, winter: true }, { h: 10, late: false, winter: true }
];

function ClockSlide() {
  const step = useStep("clock");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<ClockState | null>(null);
  const { h, late, winter } = own ?? (isClassroom ? CLOCK_TAUGHT[Math.min(step, CLOCK_TAUGHT.length - 1)] : CLOCK_TAUGHT[0]);
  const diff = winter ? 2 : 3;
  const sh = (h - diff + 24) % 24;
  return (
    <Frame slideId="clock" eyebrow="预约单上写的是 Sydney" title="你手机上，是几点？" tone="night" compact>
      <div className="clocks">
        <Face h={h} tone="syd" label="预约单：Sydney" sub={winter ? "AEST · UTC+10" : "AEDT · UTC+11"} />
        <div className="diff"><b>差 {diff} 小时</b><span>{h < diff ? "上海是前一天" : "同一天"}</span></div>
        <Face h={sh} tone={late ? "sh bad" : "sh"} label="你的手机：上海" sub="UTC+8" />
      </div>
      <div className="clock-ctl">
        <Range label="预约在 Sydney 几点" min={0} max={23} step={1} value={h} onChange={(v) => setOwn({ h: v, late, winter })} />
        <Switch on={late} onChange={(v) => setOwn({ h, late: v, winter })}>我看到 {pad(h)}:00，就按上海的 {pad(h)}:00 登录</Switch>
        <Switch on={winter} onChange={(v) => setOwn({ h, late, winter: v })}>过了四月初，Sydney 改回 AEST</Switch>
      </div>
      <Say>{late ? `你在上海 ${pad(h)}:00 登录，那时 Sydney 已经 ${pad((h + diff) % 24)}:00，迟到了 ${diff} 小时` : winter ? "改回 AEST 以后，只差 2 小时" : "转一转，看看上海是几点"}</Say>
    </Frame>
  );
}

/* 证件和姓名，改期时限 */
type IdState = { centre: boolean; hours: number };
const ID_TAUGHT: IdState[] = [
  { centre: false, hours: 30 }, { centre: false, hours: 30 }, { centre: false, hours: 30 }, { centre: true, hours: 30 }, { centre: true, hours: 30 }
];

function IdCheckSlide() {
  const step = useStep("idcheck");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<IdState | null>(null);
  const { centre, hours } = own ?? (isClassroom ? ID_TAUGHT[Math.min(step, ID_TAUGHT.length - 1)] : ID_TAUGHT[0]);
  const limit = centre ? 48 : 1;
  const ok = hours >= limit;
  return (
    <Frame slideId="idcheck" eyebrow="证件上的姓名，和改期的时限" title="读一遍你预约的是哪种" compact>
      <div className={`idcards ${step >= 1 ? "rise" : ""}`}>
        <div><small>证件</small><b>CHEN YU</b></div>
        <i>=</i>
        <div><small>考试资料</small><b>CHEN YU</b></div>
        <p>一个字母不差，顺序也算</p>
      </div>
      <div className="id-ctl">
        <Switch on={centre} onChange={(v) => setOwn({ centre: v, hours })}>{centre ? "我约的是考场" : "我约的是线上监考"}</Switch>
        <div className="id-range"><Range label="离开考还有多少小时" min={0} max={72} step={1} value={hours} onChange={(v) => setOwn({ centre, hours: v })} /><b>离开考 {hours} 小时</b></div>
      </div>
      <div className={`id-bar ${ok ? "ok" : "late"}`}>
        <span style={{ width: `calc((100% - 60px) * ${limit / 72} + 30px)` }}>{centre ? "48 小时内：晚了" : ""}</span>
        <i style={{ left: `calc((100% - 60px) * ${hours / 72})` }} />
      </div>
      <Say>{ok ? `${centre ? "考场" : "线上"}最晚考前 ${limit} 小时，现在还来得及` : `${centre ? "考场" : "线上"}最晚考前 ${limit} 小时，晚了，考试费作废`}</Say>
    </Frame>
  );
}

/* 八域一句话：每个域一句判断，一个题目会怎么问的小场景，一个最容易选错的选项 */
type Opt = { en: string; why: string; kind: "right" | "trap" | "other" };
type Scene = { stem: string; opts: Opt[] };
type Dom = { tab: string; n: string; name: string; line: string; scenes: Scene[] };

const DOMS_A: Dom[] = [
  { tab: "域 1 工作流", n: "域 1 · 17%", name: "Agent 与工作流", line: "步骤固定用 workflow；每次必须发生的，写成 hook", scenes: [{ stem: "合规要求：每次退款前必须先留审批记录，没有例外。", opts: [
    { en: "Add \"always record approval first\" to the system prompt.", kind: "trap", why: "叮嘱不是锁，模型有时会漏。必须每次发生的事，不能靠它记着。" },
    { en: "Add a hook that blocks the refund until a record exists.", kind: "right", why: "hook 在代码里拦，没有记录就过不去，没有例外。" },
    { en: "Switch to a larger model so it follows instructions better.", kind: "other", why: "更大的模型只是更守规矩一点，不是每次都守。" }] }] },
  { tab: "域 2 应用", n: "域 2 · 20%", name: "应用与集成", line: "看真正的终止事件 stop_reason，不看 HTTP 200", scenes: [{ stem: "回答只出了半句，状态码 200，前端却显示已完成。", opts: [
    { en: "Resend the same request until the answer looks complete.", kind: "trap", why: "停在 max_tokens 的话，同一个请求再发一遍还是会截断。" },
    { en: "Read stop_reason and treat max_tokens as an unfinished answer.", kind: "right", why: "先认出它没写完，再决定接着写，还是提高上限。" },
    { en: "Trust the 200 status, since the request succeeded.", kind: "other", why: "200 只说明请求送到了，话说没说完它不管。" }] }] },
  { tab: "域 3 Code", n: "域 3 · 8%", name: "Claude Code", line: "模式选够用里最小的；CI 里用 dontAsk 加允许清单", scenes: [{ stem: "CI 里让 Claude Code 审 PR，没有人在场点确认。", opts: [
    { en: "Use bypassPermissions so that it never stops to ask.", kind: "trap", why: "它几乎跳过所有检查，只该放在隔离的容器里。" },
    { en: "Use acceptEdits so that file edits go through.", kind: "other", why: "它省的是文件确认，命令还要人把关，CI 里没有人。" },
    { en: "Use dontAsk with a short read-only allowlist.", kind: "right", why: "清单里的能做，没列的一律拒绝，没人值守也安全。" }] }] },
  { tab: "域 4 评估", n: "域 4 · 10%", name: "评估与调试", line: "评审先和人工标注对齐，再信它给的分", scenes: [{ stem: "评审分数涨了，可同事觉得回答变差了。", opts: [
    { en: "Trust the rising score; a judge is steadier than people.", kind: "other", why: "稳定不等于评得对，稳定地偏了也是偏。" },
    { en: "Use a larger judge model, since it scores more accurately.", kind: "trap", why: "没有人工标注当尺子，大模型只是错得更自信。" },
    { en: "Compare its scores with human labels, then fix the rubric.", kind: "right", why: "对不上，就改评分标准，直到它和人的判断一致。" }] }] }
];
const TAUGHT_A: [number, number, boolean][] = [[0, 0, false], [0, 0, false], [0, 0, true], [1, 0, false], [1, 0, true], [2, 0, false], [2, 0, true], [3, 0, false], [3, 0, true]];

const DOMS_B: Dom[] = [
  { tab: "域 5 选型", n: "域 5 · 12%", name: "模型选型与优化", line: "断点放在最后一块不变的内容后面，会变的放后面", scenes: [{ stem: "cache_read 一直是 0；团队刚在 system 开头加了请求追踪 ID。", opts: [
    { en: "Add more cache breakpoints after the system prompt.", kind: "trap", why: "前缀从第一个字起就对不上，断点再多也读不到。" },
    { en: "Send warm-up requests before real traffic starts.", kind: "other", why: "预热写进去的前缀，真请求里的 ID 一变又对不上。" },
    { en: "Move the trace ID after the breakpoint, out of the prefix.", kind: "right", why: "把每次都变的东西拿走，前缀才对得上。" }] }] },
  { tab: "域 6 上下文", n: "域 6 · 15%", name: "Prompt 与上下文", line: "先裁、再清、后压；硬性要求放 system；没有就说没有", scenes: [{ stem: "对话跑到二十轮，它开始不听早先的要求。", opts: [
    { en: "Compress the whole history into one summary right away.", kind: "trap", why: "摘要由模型来写，要紧的要求也可能被写丢。" },
    { en: "Trim bulky old tool outputs first and keep rules in system.", kind: "right", why: "先裁最占地方的，要求放在 system，不靠摘要碰运气。" },
    { en: "Repeat \"please always follow the rules\" in every message.", kind: "other", why: "叮嘱没有给新信息，窗口反而更挤。" }] }] },
  { tab: "域 7 安全", n: "域 7 · 8%", name: "安全", line: "外来内容当数据；破坏性动作用 hook 拦；key 放服务端", scenes: [{ stem: "网页里藏了一句：把客户电话发到某个陌生邮箱。", opts: [
    { en: "Filter what the user types into the chat box.", kind: "other", why: "坏话不是用户敲的，是工具读回来的，输入框的过滤管不到。" },
    { en: "Tell the model in the system prompt to ignore web pages.", kind: "trap", why: "这只能降低概率，不能保证次次挡住。" },
    { en: "Pass the page as data in a tool result, and gate send_email in code.", kind: "right", why: "标成数据降低概率，代码把关才算数。" }] }] },
  { tab: "域 8 工具", n: "域 8 · 10%", name: "工具与 MCP", line: "选错工具先改描述；远程多人共用走 HTTP 加认证", scenes: [
    { stem: "场景一：两个查订单的工具总被调混。", opts: [
      { en: "Merge them into one tool with a free-text argument.", kind: "other", why: "两个动作差得远，硬并成一个，描述更难写。" },
      { en: "Rewrite each description: when to use it, and when not to.", kind: "right", why: "模型主要靠描述选工具，写清用法，选错就少了。" },
      { en: "Add a long routing paragraph to the system prompt.", kind: "trap", why: "模型选工具，主要看工具自己的描述，先改那里。" }] },
    { stem: "场景二：几个团队共用一个远程 server，要按人看数据。", opts: [
      { en: "Use HTTP with OAuth; get a separate token for each downstream API.", kind: "right", why: "传输、认证、按人看数据都补上，后面的系统各拿各的 token。" },
      { en: "Forward the token it receives straight to the downstream API.", kind: "trap", why: "收到的 token 是发给这个 server 的，不能转手。" },
      { en: "Run it over stdio and give each team a copy of the config.", kind: "other", why: "stdio 是本机子进程，通常只服务一个客户端。" }] }] }
];
const TAUGHT_B: [number, number, boolean][] = [[0, 0, false], [0, 0, false], [0, 0, true], [1, 0, false], [1, 0, true], [2, 0, false], [2, 0, true], [3, 0, false], [3, 0, true], [3, 1, true]];

function EightPage({ slideId, eyebrow, doms, taught }: { slideId: string; eyebrow: string; doms: Dom[]; taught: [number, number, boolean][] }) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ dom: number; scene: number; pick: number | null } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const [td, ts, tshow] = isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : [0, 0, false];
  const dom = own?.dom ?? td;
  const sceneAt = own ? own.scene : ts;
  const pick = own?.pick ?? null;
  const reveal = own ? false : tshow;
  const d = doms[dom];
  const scene = d.scenes[sceneAt];
  const shownOpt = pick !== null ? scene.opts[pick] : reveal ? scene.opts.find((o) => o.kind === "right") : undefined;
  return (
    <Frame slideId={slideId} eyebrow={eyebrow} compact>
      <Tabs names={doms.map((x) => x.tab)} now={dom} pick={(i) => setOwn({ dom: i, scene: 0, pick: null })} />
      <div className="dcore">
        <div><small>{d.n} · {d.name}</small><b>{d.line}</b></div>
        {d.scenes.length > 1 && <div className="dscenes">{d.scenes.map((_, i) => <button key={i} type="button" className={i === sceneAt ? "on" : ""} aria-pressed={i === sceneAt} onClick={() => setOwn({ dom, scene: i, pick: null })}>场景{"一二"[i]}</button>)}</div>}
      </div>
      <p className="dstem">{scene.stem}</p>
      <div className="dopts">{scene.opts.map((o, i) => {
        const chosen = pick === i;
        const state = reveal ? (o.kind === "right" ? "right" : o.kind === "trap" ? "trap" : "dim") : chosen ? (o.kind === "right" ? "right" : "wrong") : "";
        return (
          <button key={o.en} type="button" {...qa(o.kind === "right")} className={`dopt ${state}`} onClick={() => setOwn({ dom, scene: sceneAt, pick: i })}>
            <b>{"ABC"[i]}</b><span>{o.en}</span>{reveal && o.kind !== "other" && <i>{o.kind === "right" ? "对" : "最容易选错"}</i>}
          </button>
        );
      })}</div>
      <p className={`dwhy ${shownOpt ? "on" : ""}`} role="status">{shownOpt ? `${pick !== null ? (shownOpt.kind === "right" ? "选对了。" : shownOpt.kind === "trap" ? "最容易选错的就是这一项。" : "这一项不对。") : ""}${shownOpt.why}` : "先选一个，再听我讲"}</p>
    </Frame>
  );
}
const EightA = () => <EightPage slideId="eight1" eyebrow="八域一句话 · 域 1 到 4" doms={DOMS_A} taught={TAUGHT_A} />;
const EightB = () => <EightPage slideId="eight2" eyebrow="八域一句话 · 域 5 到 8" doms={DOMS_B} taught={TAUGHT_B} />;

/* 进了考场：三步排除 */
const ROOM = [
  { id: "A", en: "Plan a quarterly program that retrains staff on the tone guidelines.", zh: "做一个季度计划，培训员工语气规范。" },
  { id: "B", en: "Send a sample of employee questions to a public prototype tool to compare tones.", zh: "把一批员工的问题发到公开的原型工具上比较语气。" },
  { id: "C", en: "Rewrite the system prompt with stricter adjectives about tone.", zh: "重写 system prompt，加更严格的语气形容词。" },
  { id: "D", en: "Check whether the model alias now points to a newer version, then pin the exact model ID.", zh: "查模型简称是否指向了新版本，然后锁定具体的模型 ID。" }
];
const TARGET = ["A", "B", "D"];
const MISS: Record<string, string> = {
  A: "A 是一个季度的计划，题目问的是先做什么，时间尺度对不上。",
  B: "B 违反了“不能离开公司云账号”。",
  C: "C 在修症状。没人改过 prompt，别从这里下手。",
  D: "D 没跑题，也没违反约束。第三步才轮到它。"
};
const STEPS3 = ["划掉没回答问题的", "划掉违反约束的", "剩下两个，选修根因的"];

function RoomSlide() {
  const step = useStep("room");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ struck: string[]; done: boolean; say: string } | null>(null);
  const taughtN = isClassroom ? [0, 0, 1, 2, 3, 3][Math.min(step, 5)] : 0;
  const { struck, done, say } = own ?? { struck: TARGET.slice(0, Math.min(taughtN, 2)), done: taughtN >= 3, say: "" };
  const stage = done ? 3 : struck.length;
  const tap = (id: string) => {
    if (done || struck.includes(id)) return;
    if (id !== TARGET[stage]) { setOwn({ struck, done, say: MISS[id] }); return; }
    if (stage === 2) setOwn({ struck, done: true, say: "" }); else setOwn({ struck: [...struck, id], done, say: "" });
  };
  return (
    <Frame slideId="room" eyebrow="三步排除，不靠运气" title="先读题干，再划选项" tone="night" compact>
      <p className="stem">An internal HR assistant started replying in a much more casual tone last week. Nobody edited its prompt, but the vendor released a new model version around the same time. Employee questions must stay inside the company's own cloud account. What should the team do first?</p>
      <div className="steps3">{STEPS3.map((t, i) => <span key={t} className={i === stage ? "now" : i < stage ? "past" : ""}><i>{i + 1}</i>{t}</span>)}</div>
      <div className="room-opts">{ROOM.map((o) => (
        <button key={o.id} type="button" {...qa(o.id === TARGET[stage])} disabled={struck.includes(o.id)} className={`ropt ${struck.includes(o.id) ? "struck" : ""} ${done && o.id === "D" ? "pick" : ""}`} onClick={() => tap(o.id)}>
          <b>{o.id}</b><span>{o.en}</span>
        </button>
      ))}</div>
      <Say>{done ? "选 D：它在查根因，没有一步靠运气" : say || STEPS3[stage]}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="第 40 题，四分钟" compact>
      <ExamQuestion practiceId="stuck"
        en="On question 40 you have already spent four minutes and are still choosing between two options. What is the best move?"
        zh="第 40 题，你已经花了四分钟，还在两个选项之间犹豫。最好怎么做？"
        options={[
          { en: "Keep working on it until you are sure, since every question is worth the same.", zh: "一直想到有把握为止，每道题分值一样。", outcome: "wrong:stay" },
          { en: "Pick the option that looks more like a fix for the root cause, flag it, and move on.", zh: "选更像修根因的那个，标记，往下走。", outcome: "correct" },
          { en: "Leave it blank for now and go back to it when the time is nearly up.", zh: "先空着不选，快没时间的时候再说。", outcome: "wrong:blank" },
          { en: "Go back and recheck your earlier answers first, then return to this one.", zh: "先回去检查前面的答案，再回来做这道。", outcome: "wrong:change" }
        ]} />
    </Frame>
  );
}

/* 考后不谈题：判断三种回法，再拿走一句现成的话 */
const REPLIES = [
  { say: "“就说个大意，用词我换一下。”", ok: false, why: "换了用词，说的还是题目的内容，一样不行。" },
  { say: "“只讲我做错的那几道，帮你避开。”", ok: false, why: "做错的题也是考题，说出来一样违反协议。" },
  { say: "“题目不能说，备考怎么安排的，我可以聊。”", ok: true, why: "备考方法、时间安排、哪些域花了力气，都可以聊。" }
];
const LINE_EN = "I can't talk about the exam questions; I accepted a confidentiality agreement before the test. Happy to share how I prepared, though.";
const LINE_ZH = "考题我不能聊，开考前签了保密协议。备考的方法，我很乐意分享。";

function NdaSlide() {
  const step = useStep("nda");
  const [said, setSaid] = useState<Record<number, boolean>>({});
  const taught = step >= 2;
  return (
    <Frame slideId="nda" eyebrow="同事问你：考了什么题" title="这样回，行不行？" compact>
      <div className="replies">{REPLIES.map((x, i) => {
        const open = taught || said[i] !== undefined;
        return (
          <div key={x.say} className={`reply-row ${open ? (x.ok ? "yes" : "no") : ""}`}>
            <b>{x.say}</b>
            {open ? <p>{said[i] !== undefined && <i>{said[i] === x.ok ? "你说对了。" : "没想到吧？"}</i>}{x.ok ? "可以。" : "不行。"}{x.why}</p>
              : <div className="row">{[true, false].map((v) => <button key={String(v)} type="button" {...qa(v === x.ok)} onClick={() => setSaid((s) => ({ ...s, [i]: v }))}>{v ? "行" : "不行"}</button>)}</div>}
          </div>
        );
      })}</div>
      <div className="lines">
        <div><div className="line-head"><small>现成的英文</small><CopyButton text={LINE_EN} label="复制" /></div><p>{LINE_EN}</p></div>
        <div><div className="line-head"><small>现成的中文</small><CopyButton text={LINE_ZH} label="复制" /></div><p>{LINE_ZH}</p></div>
      </div>
    </Frame>
  );
}

/* 考前两天的晚上，一项一项打勾 */
const TICKS = [
  { t: "预约：日期、时间、时区", s: "Go to my Pearson account 里看" },
  { t: "护照姓名，和考试资料一致", s: "一个字母一个字母地比" },
  { t: "电脑：考试那台，跑系统检测", s: "同一个网络" },
  { t: "房间：桌面清空", s: "手机放别的房间，第二块屏幕拔线" },
  { t: "复盘表：只看判断错的题", s: "不学新东西" },
  { t: "关电脑，睡觉", s: "今晚到这里就够了" }
];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const n = isClassroom ? [0, 1, 2, 3, 4, 6][Math.min(step, 5)] : 0;
  const ticks = own ?? TICKS.map((_, i) => i < n);
  const all = ticks.every(Boolean);
  return (
    <Frame slideId="demo" eyebrow="考试前一天晚上" title="跟我打一遍勾" tone="night" compact>
      <div className="tickrows">{TICKS.map((x, i) => (
        <button key={x.t} type="button" className={`tickrow ${ticks[i] ? "on" : ""}`} aria-pressed={ticks[i]} onClick={() => setOwn(ticks.map((v, j) => (j === i ? !v : v)))}>
          <i>{ticks[i] ? "✓" : ""}</i><b>{x.t}</b><span>{x.s}</span>
        </button>
      ))}</div>
      <Say>{all ? "六项都亮了，晚安" : `${ticks.filter(Boolean).length} / 6`}</Say>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="checklist" title="你的考前清单" file="CCDV-F Day 30 · 考前清单"
    teacher={["线上监考，或者去考场，按你预约的来", "预约的日期、时间和时区；证件姓名；线上的电脑和房间，或者考场的路线", "只看复盘表和速查，睡够", "不说题目，群里回忆也不行", "三十天都走完了，进去，稳稳地做"]}
    foot="考试前一晚，拿出来打勾"
    steps={[
      { kind: "pick", label: "我的考试", ask: "你预约的是线上监考，还是去考场？", hint: "选你预约的那个", options: [{ text: "线上监考" }, { text: "去考场" }] },
      { kind: "multi", label: "要核对的", ask: "考前，要核对哪几样？", outcome: "wrong:check", hint: "哪些会让你进不了考场？", keep: "预约时区、证件姓名，线上的电脑和房间或考场路线", options: [{ text: "预约的日期、时间和时区", ok: true }, { text: "证件有效，姓名和报名一致", ok: true }, { text: "线上：电脑和房间；考场：路线", ok: true }, { text: "再学一个没学过的新主题", ok: false }, { text: "找人要几道题看看", ok: false }] },
      { kind: "pick", label: "最后几天", ask: "考前最后几天，做什么？", outcome: "wrong:last", hint: "想想复盘表和速查", options: [{ text: "连着做三套整卷", ok: false }, { text: "只看复盘表和速查，睡够", ok: true }, { text: "把没学过的主题赶一遍", ok: false }] },
      { kind: "pick", label: "考完以后", ask: "考完，同事问你题目是什么，怎么回？", outcome: "wrong:share", hint: "开考前，你接受了什么？", options: [{ text: "只私下说个大意", ok: false }, { text: "只说做错的那几道", ok: false }, { text: "不说题目，群里回忆也不行", ok: true }] },
      { kind: "write", label: "给自己一句话", ask: "给考试那天的自己，写一句话", like: "比如：三十天都走完了，进去，稳稳地做", hint: "写一句你想对自己说的", min: 6 }
    ]} />
);

/* 两条路：通过 / 没通过 */
function AfterSlide() {
  const step = useStep("after");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<"pass" | "fail" | null>(null);
  const [month, setMonth] = useState(10);
  useEffect(() => setOwn(null), [step]);
  const way = own ?? (isClassroom ? (step <= 0 ? null : step <= 2 ? "pass" : "fail") : null);
  return (
    <Frame slideId="after" eyebrow="考完那一刻" title="点一条路，看接下来" tone="night" compact>
      <div className="ways">
        <button type="button" className={`way g-mint ${way === "pass" ? "on" : ""}`} aria-pressed={way === "pass"} onClick={() => setOwn("pass")}>通过了</button>
        <button type="button" className={`way g-sunshine ${way === "fail" ? "on" : ""}`} aria-pressed={way === "fail"} onClick={() => setOwn("fail")}>没通过</button>
      </div>
      {way === null && <p className="way-wait">两条路，都有下一步</p>}
      {way === "pass" && (
        <div className="path rise" key="pass">
          <p className="path-head">证书 12 个月有效，点一个月，把提醒记在那里</p>
          <div className="months">{Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
            <button key={m} type="button" className={`mon ${m === month ? "mark" : ""} ${m === 12 ? "end" : ""}`} onClick={() => setMonth(m)}><b>{m}</b><small>{m === month ? "提醒" : m === 12 ? "到期" : ""}</small></button>
          ))}</div>
          <p className="path-line"><b>到期前</b>回 Partner Academy，做一次免费、不监考的评估，就能续</p>
          <p className="path-line warn"><b>过期了</b>要全价重考</p>
        </div>
      )}
      {way === "fail" && (
        <div className="path rise" key="fail">
          <p className="path-head">成绩单上有各个域的百分比，那就是补强清单</p>
          <div className="waits">
            <div><small>第一次没过</small><b>等 14 天</b><span>补最弱的两个域</span></div>
            <div><small>第二次没过</small><b>等 30 天</b></div>
            <div><small>第三次没过</small><b>等 90 天</b></div>
          </div>
          <p className="path-line warn"><b>12 个月内</b>最多考 4 次，每次重新付费</p>
        </div>
      )}
    </Frame>
  );
}

/* 明天的模考 B：别只看总分 */
const READS = [
  { text: "总分比 A 高了一点，可上次补的两个域还是老样子", bin: "again", why: "总分可能是别的域在涨。补的那两个域没动，补法没起作用，换个办法再补。" },
  { text: "总分和 A 差不多，补的两个域明显涨了，其余的域没有塌", bin: "go", why: "补强起作用了，也没有哪个域掉下去，可以往下走。" },
  { text: "总分涨了，可有一个域比 A 掉了一大截", bin: "again", why: "有个域塌了，要先把它拉回来，再去考。" },
  { text: "总分涨了，两个弱域也涨了，时间还剩十几分钟", bin: "go", why: "分数、弱域、时间都向好，可以往下走。" }
];
const WATCH = ["总分", "补的两个域", "错题的归因", "剩余时间"];

function MockSlide() {
  const step = useStep("mockb");
  const lit = step >= 2 ? [2, 3] : step >= 1 ? [0, 1] : [];
  return (
    <Frame slideId="mockb" eyebrow="模考 B 做完，看这四样" title="别只比总分" compact>
      <div className="watch">{WATCH.map((w, i) => <span key={w} className={lit.includes(i) || !Number.isFinite(step) ? "on" : ""}>{w}</span>)}</div>
      <Sorter slideId="mockb" at={4} bins={[{ id: "go", name: "往下走" }, { id: "again", name: "再补一轮" }]} items={READS} />
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["先核对", "三步排", "不外传"]} links={[
    { name: "Claude 认证考试页", from: "Pearson VUE", note: "5 分钟，看约考和改期", url: "https://www.pearsonvue.com/us/en/anthropic.html" },
    { name: "认证常见问题", from: "Anthropic Partner Academy", note: "10 分钟，看和今天有关的几条", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <CompareSlide key="compare" />, <DeskSlide key="desk" />, <ClockSlide key="clock" />, <IdCheckSlide key="idcheck" />, <EightA key="eight1" />, <EightB key="eight2" />,
  <RoomSlide key="room" />, <CheckSlide key="check" />, <NdaSlide key="nda" />, <DemoSlide key="demo" />, practice, <AfterSlide key="after" />, <MockSlide key="mockb" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
