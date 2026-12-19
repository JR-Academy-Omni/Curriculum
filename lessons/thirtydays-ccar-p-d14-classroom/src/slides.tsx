import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 14 · 连接方式. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];
const Plug = ({ kind }: { kind: 0 | 1 | 2 }) => (
  <svg className={`plug14 tone-${["sky", "sunshine", "bubblegum"][kind]}`} viewBox="0 0 200 110" aria-hidden>
    {kind === 0 && <><rect x="72" y="20" width="112" height="72" rx="22" className="body" /><circle cx="110" cy="56" r="8" className="hole" /><circle cx="146" cy="56" r="8" className="hole" /><path d="M8 26h40M8 56h40M8 86h40" /></>}
    {kind === 1 && <><path d="M6 56h60M134 56h60" /><rect x="64" y="34" width="72" height="44" rx="16" className="body" /></>}
    {kind === 2 && <><rect x="64" y="26" width="72" height="62" rx="12" className="body" /><path d="M100 26v62M64 50h72" className="tape" /><path d="M4 56h38M158 56h34M178 42l16 14-16 14" /></>}
  </svg>
);
const WAYS = [{ tone: "sky", name: "MCP", sub: "一个标准插座，谁都能插" }, { tone: "sunshine", name: "直接调 API / CLI", sub: "自己拉一根线，最短" }, { tone: "bubblegum", name: "交给另一个 agent", sub: "打好包，递过去" }] as const;

const WelcomeSlide = () => (
  <Cover title={<>三种插头，<br />别只会一种</>} lead="下课的时候，给你六个系统，你能说出每一个该怎么接。" chips={["三种接法", "接六条线"]}
    orbit={[{ text: "工单" }, { text: "git" }, { text: "财务审批" }, { text: "知识库" }, { text: "报表" }, { text: "日历" }]}>
    <div className="sockets14">{WAYS.map((w, i) => <div key={w.name} className={`tone-${w.tone}`}><Plug kind={i as 0 | 1 | 2} /><b>{w.name}</b></div>)}</div></Cover>
);

/* ───────────── three ───────────── */

const FIT = [["好几个 agent 都要用", "工单系统、知识库"], ["只有它用，或本来就有好命令行", "报表接口、git"], ["规则和权限，归另一个团队", "财务审批、定价"]];
function ThreeSlide() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= [0, 1, 3][i]);
  return (
    <Frame slideId="three" eyebrow="讲解 · 三种连接方式" title="谁在用，就用什么插头">
      <div className="three kinds14">{WAYS.map((w, i) => { const on = open(i); return <button key={w.name} type="button" aria-pressed={on} className={`tone-${w.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Plug kind={i as 0 | 1 | 2} /><b>{w.name}</b><small>{w.sub}</small>{on ? <p className="pop">{FIT[i][0]}<span>{FIT[i][1]}</span></p> : <p className="ask14">什么时候用？点开</p>}</button>; })}</div>
    </Frame>
  );
}

/* ───────────── four ───────────── */

const TEAMS = [["A 团队", "create_ticket"], ["B 团队", "new_issue"], ["C 团队", "add_case"], ["D 团队", "force_close"]];
function FourSlide() {
  const step = useStep("four");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [up, setUp] = useState<boolean | null>(null);
  const mcp = (mine ?? (isClassroom && step < 3 ? "each" : "mcp")) === "mcp";
  const upgraded = up ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="four" eyebrow="讲解 · 同一个工单系统" title="四个团队，接了四遍" tone="night">
      <Pills label="怎么接" value={mcp ? "mcp" : "each"} onPick={setMine} options={[{ id: "each", text: "各接各的" }, { id: "mcp", text: "收成一个 MCP server" }]} />
      <div className={`net14 ${mcp ? "one" : ""}`}><div className="teams14">{TEAMS.map(([t, tool], i) => { const broken = upgraded && !mcp; return <div key={t} className={broken ? (i === 2 ? "bad" : "fix") : ""}><b>{t}</b><code>{mcp ? "create_ticket" : tool}</code>{broken && <em className="pop">{i === 2 ? "忘了改，工单缺一块" : "要改"}</em>}</div>; })}</div>
        <div className="mid14">{mcp ? <div className="flip"><Plug kind={0} /><b>工单 MCP server</b>{upgraded && <em className="pop">只改这里</em>}</div> : <svg viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden><path d="M0 50C120 50 80 200 200 200M0 150C120 150 80 200 200 200M0 250C120 250 80 200 200 200M0 350C120 350 80 200 200 200" /></svg>}</div>
        <div className={`sys14 ${upgraded ? "up" : ""}`}><Icon name="flag" /><b>工单系统</b><small>{upgraded ? "接口升级了" : "老接口"}</small></div></div>
      <div className="bar"><p aria-live="polite">{!upgraded ? "现在都好好的" : mcp ? "改一处，四个团队都好了" : "改四处，还漏了一处"}</p><button type="button" className="run-btn" onClick={() => setUp(!upgraded)}>{upgraded ? "退回老接口" : "接口升级"}</button></div>
    </Frame>
  );
}

/* ───────────── handoff ───────────── */

const ITEMS = [{ k: "目标", t: "帮这位客户申请续约折扣" }, { k: "约束", t: "折扣不超过一成，周五前要" }, { k: "已知", t: "用了三年，上月投诉过一次" }, { k: "怎么回我", t: "通过或拒绝，附一句原因" }];
const STATES = ["收到", "进行中", "通过", "拒绝", "失败"];
function HandoffSlide() {
  const step = useStep("handoff");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [st, setSt] = useState<string | null>(null);
  const inBox = (i: number) => mine.includes(i) || (isClassroom && (step >= 1 || i !== 1));
  const n = ITEMS.filter((_, i) => inBox(i)).length;
  return (
    <Frame slideId="handoff" eyebrow="讲解 · agent 之间交接" title="包裹里带齐了吗？">
      <div className="two ship14"><div><p className="sub14">交出去：点一下，放进包裹</p><div className="items14">{ITEMS.map((x, i) => <button key={x.k} type="button" aria-pressed={inBox(i)} className={`${inBox(i) ? "in" : ""} ${i === 1 ? "key" : ""}`} onClick={() => setMine((m) => [...m, i])}><b>{x.k}</b><span>{inBox(i) ? x.t : "还没放进去"}</span></button>)}</div><p className="count14">{n === 4 ? "四样齐了，可以寄" : `还差 ${4 - n} 样`}</p></div>
        <div><p className="sub14">收回来：它怎么回，你就怎么说</p><div className="reply14"><p className={st ? "cut" : ""}>“已处理。”</p><small>{st ? "这个不算数，重新约定" : "收到了？批准了？谁知道呢"}</small></div><Pills label="约好的状态" value={st} onPick={setSt} options={STATES.map((s) => ({ id: s, text: s }))} /><p className="tell14" aria-live="polite">{st ? `告诉用户：${{ 收到: "申请送到了，还没开始审", 进行中: "正在审，有结果就告诉你", 通过: "申请通过了", 拒绝: "没有通过，原因是……", 失败: "没送成，我再试一次" }[st]}` : "点一个状态，看看该怎么跟用户说"}</p></div></div>
    </Frame>
  );
}

/* ───────────── load ───────────── */

function LoadSlide() {
  const step = useStep("load");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const lazy = (mine ?? (isClassroom && step < 1 ? "all" : "lazy")) === "lazy";
  return (
    <Frame slideId="load" eyebrow="讲解 · 一百多个工具" title="说明书，别一次全摆上桌" tone="night">
      <Pills label="怎么加载" value={lazy ? "lazy" : "all"} onPick={setMine} options={[{ id: "all", text: "一次全摆" }, { id: "lazy", text: "用到再拿" }]} />
      <div className={`table14 ${lazy ? "lazy" : ""}`}><div className="docs14" aria-hidden>{Array.from({ length: 120 }, (_, i) => <i key={i} className={i === 37 || i === 38 || i === 82 ? "use" : ""} />)}</div>{lazy && <div className="index14 pop"><Icon name="search" /><b>目录和搜索</b></div>}<div className="work14"><b>{lazy ? "干活的地方，宽敞" : "干活的地方，挤没了"}</b></div></div>
      <div className={`facts14 ${show(step, 2)}`}><p><b>5.5 万</b>五个常见 server 的说明，大约这么多 token</p><p><b>省 85% 以上</b>改成搜索，用到再加载</p></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="只想查个天气" practiceId="third-party"
    question={inLang("别家的 MCP server 带了 26 个工具，怎么办？", "A third-party MCP server brings 26 tools. What do you do?")}
    options={[
      { label: inLang("全开着，大家都这么装", "Leave them all on, as everyone does"), outcome: "wrong:all" },
      { label: inLang("只启用查天气的那一个", "Enable only the weather tool"), outcome: "correct" },
      { label: inLang("全开着，叮嘱它别乱用", "Leave them on, and tell the agent to be careful"), outcome: "wrong:prompt" }
    ]}
    rightNote="对，只开要用的那一个" retryNote="你真正要用的，是哪一个？">
    <div className="bag14"><b>天气大礼包</b><div>{["查天气", "读文件", "删文件", "发消息", "改日历", "跑脚本"].map((t) => <span key={t} className={t === "查天气" ? "good" : t === "删文件" ? "bad" : ""}>{t}</span>)}<span>还有 20 个</span></div></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const SIX: { name: string; icon: IconName; way: 0 | 1 | 2; why: string; at: number }[] = [
  { name: "公司知识库", icon: "doc", way: 0, why: "全公司在用，有现成的", at: 1 }, { name: "工单系统", icon: "flag", way: 0, why: "好几个团队共用", at: 1 }, { name: "人事系统", icon: "team", way: 0, why: "四十多个工具，用到再拿", at: 5 },
  { name: "报表接口", icon: "chart", way: 1, why: "只有它用，两个查询", at: 2 }, { name: "代码仓库", icon: "code", way: 1, why: "git 命令，只读，在沙箱里", at: 2 }, { name: "财务审批", icon: "money", way: 2, why: "规则归财务，交给他们的 agent", at: 4 }
];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const card = (i: number) => { const s = SIX[i]; const on = mine.includes(i) || (isClassroom && step >= s.at); return <button key={s.name} type="button" aria-pressed={on} className={on ? `on tone-${WAYS[s.way].tone}` : ""} onClick={() => setMine((m) => [...m, i])}><Icon name={s.icon} /><b>{s.name}</b>{on ? <><em className="pop">{["MCP", "直接调", "交接"][s.way]}</em><span>{s.why}</span></> : <span>点一下，接上</span>}</button>; };
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="运营助手，六个系统" compact>
      <div className="star14"><div>{[0, 1, 2].map(card)}</div><div className="core14"><Icon name="chat" /><b>运营助手</b><small>谁在用？<br />归谁管？<br />多少工具？</small></div><div>{[3, 4, 5].map(card)}</div></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const JOBS: { name: string; fact: string; way: 0 | 1 | 2; why: string }[] = [
  { name: "CRM", fact: "销售、客服、市场都在用", way: 0, why: "共用的，收到一处" }, { name: "会议日程", fact: "只有它用，就查一下空档", way: 1, why: "自己用，一个调用" }, { name: "续约定价", fact: "定价团队的 agent，规则常改", way: 2, why: "规矩在别人手里" },
  { name: "合同系统", fact: "法务也在用，四十个工具", way: 0, why: "共用，工具用到再拿" }, { name: "产品使用数据", fact: "只有它用，固定一张报表", way: 1, why: "自己用，别包了" }, { name: "邮件", fact: "五个 agent 都要发，统一审计", way: 0, why: "共用，还要一起查" }
];
const PACK = [{ t: "目标：报一个续约价", ok: true }, { t: "约束：折扣最多一成", ok: true }, { t: "我们的数据库密码", ok: false }, { t: "已知：用了三年，98 个账号", ok: true }, { t: "全部聊天记录", ok: false }, { t: "怎么回：价格、状态、原因", ok: true }];
const BAD = ["shared", "direct", "owner"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("wire-six");
  const [now, setNow] = useState(0);
  const [way, setWay] = useState<Record<number, number>>({});
  const [bad, setBad] = useState<number[]>([]);
  const [wired, setWired] = useState(false);
  const [box, setBox] = useState<number[]>([]);
  const [miss, setMiss] = useState(false);
  const done = outcome === "correct" || revealed;
  const plug = (w: number) => {
    const next = { ...way, [now]: w }; const left = bad.filter((x) => x !== now);
    setWay(next); setBad(left);
    const rest = JOBS.findIndex((_, i) => i !== now && (left.includes(i) || next[i] === undefined));
    if (rest >= 0) setNow(rest);
  };
  const check = () => {
    if (Object.keys(way).length < 6) return submit("other");
    const no = JOBS.map((j, i) => (way[i] === j.way ? -1 : i)).filter((i) => i >= 0);
    setBad(no);
    if (no.length) { setNow(no[0]); submit(`wrong:${BAD[JOBS[no[0]].way]}`); } else setWired(true);
  };
  const send = () => { const ok = PACK.every((p, i) => p.ok === box.includes(i)); setMiss(!ok); submit(ok ? "correct" : "wrong:pack"); };
  const pack = wired && !done;
  return (
    <Frame slideId="practice" eyebrow="你来做" title={pack ? "再把续约定价，打包交出去" : "客户成功团队，六条线"} compact>
      {pack ? <div className="pack14"><div className="pick14">{PACK.map((p, i) => <button key={p.t} type="button" aria-pressed={box.includes(i)} className={box.includes(i) ? "in" : ""} onClick={() => { setMiss(false); setBox((b) => (b.includes(i) ? b.filter((x) => x !== i) : [...b, i])); }}>{p.t}</button>)}</div>
        <div className="box14"><Plug kind={2} /><b>给定价团队的 agent</b><p>{box.length ? `放了 ${box.length} 样` : "挑四样放进来"}</p>{miss && <p className="retry-line">有一样不该放，或者少了一样</p>}<button type="button" className="run-btn" onClick={send}>寄出去</button></div></div>
        : <div className="wire14"><div className="jobs14">{JOBS.map((j, i) => { const w = done ? j.way : way[i]; return <button key={j.name} type="button" aria-pressed={now === i} className={`${w !== undefined ? `tone-${WAYS[w].tone} set` : ""} ${now === i && !done ? "now" : ""} ${bad.includes(i) ? "bad" : ""}`} onClick={() => setNow(i)}><span><b>{j.name}</b><small>{done ? j.why : j.fact}</small></span>{w !== undefined && <Plug kind={w as 0 | 1 | 2} />}</button>; })}</div>
          <div className="outs14">{done ? <><p className="done-line pop">六条线接好，包裹也寄出去了</p><div className="sent14"><Plug kind={2} /><b>目标、约束、已知、怎么回</b></div></> : <><p><b>{JOBS[now].name}</b>，用哪种插头？</p>{WAYS.map((w, i) => <button key={w.name} type="button" className={`tone-${w.tone} ${way[now] === i ? "on" : ""}`} onClick={() => plug(i)}><Plug kind={i as 0 | 1 | 2} /><b>{w.name}</b></button>)}{bad.length > 0 && <p className="retry-line">还有 {bad.length} 条标红，再想想</p>}<button type="button" className="run-btn" onClick={check}>接好了（{Object.keys(way).length}/6）</button></>}</div></div>}
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="三种插头，各有去处" today="画一画你项目里的线，有没有同一个系统被接了好几遍？"
    cards={[{ tone: "sky", name: "大家共用", text: "MCP，收到一处管", icon: "team" }, { tone: "sunshine", name: "只有自己用", text: "直接调，别多包一层", icon: "code" }, { tone: "bubblegum", name: "规矩归别人", text: "打包交过去，等明确的状态", icon: "box" }]}
    links={[{ href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool", title: "Tool search tool", note: "官方文档 · 看 “How tool search works”" }, { href: "https://www.youtube.com/watch?v=aZLr962R6Ag&t=860s", title: "Building with MCP and the Claude API", note: "官方视频 · 看 14:20 到 18:20" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ThreeSlide key="three" />, <FourSlide key="four" />, <HandoffSlide key="handoff" />, <LoadSlide key="load" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
