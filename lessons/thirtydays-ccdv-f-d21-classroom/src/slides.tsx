import { useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, FlipCards, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverRing, Say, Sorter, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 21 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["库存", "工单", "日历", "Claude Code"].map((text) => ({ text }))}><CoverRing items={["客服", "销售", "工单", "库存", "日历", "报表"]}>MCP</CoverRing></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一个口，<br />大家都能插</h1>
        <p className="lead cover-in">MCP，<br />和四种能力怎么选</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张<b>岔路口地图</b></p>
      </div>
    </Frame>
  );
}

const APPS = ["客服应用", "销售应用", "仓库应用", "Claude Code"];
const SYS = ["库存", "工单", "日历"];

function PlugSlide() {
  const step = useStep("plug");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ n: number; mcp: boolean } | null>(null);
  const { n, mcp } = own ?? (isClassroom && Number.isFinite(step) ? [{ n: 3, mcp: false }, { n: 4, mcp: false }, { n: 4, mcp: true }][Math.min(step, 2)] : { n: 2, mcp: false });
  const ay = (i: number) => 500 * ((i + 0.5) / n), sy = (j: number) => 500 * ((j + 0.5) / 3);
  const lines = mcp ? n + 3 : n * 3;
  return (
    <Frame slideId="plug" eyebrow={mcp ? "每家一个插口" : "每家自己接"} title={`${n} 个应用，3 个系统，${lines} 根线`} compact>
      <div className="plug">
        <div className="plug-side">{APPS.slice(0, n).map((a) => <b key={a} className="g-sky">{a}</b>)}</div>
        <svg viewBox="0 0 600 500" preserveAspectRatio="none" aria-hidden>{mcp
          ? <>{Array.from({ length: n }, (_, i) => <path key={`a${i}`} className="tidy" d={`M0 ${ay(i)} C150 ${ay(i)} 150 250 300 250`} />)}{SYS.map((_, j) => <path key={`s${j}`} className="tidy" d={`M300 250 C450 250 450 ${sy(j)} 600 ${sy(j)}`} />)}</>
          : Array.from({ length: n * 3 }, (_, k) => <path key={k} className="messy" d={`M0 ${ay(Math.floor(k / 3))} L600 ${sy(k % 3)}`} />)}</svg>
        {mcp && <div className="hub">MCP</div>}
        <div className="plug-side">{SYS.map((a) => <b key={a} className="g-mint">{a}</b>)}</div>
      </div>
      <div className="plug-ctl"><button type="button" className="big-btn run-btn" disabled={n >= 4} onClick={() => setOwn({ n: n + 1, mcp })}>再加一个应用</button><Tabs names={["各接各的", "都用 MCP"]} now={mcp ? 1 : 0} pick={(i) => setOwn({ n, mcp: i === 1 })} /></div>
    </Frame>
  );
}

const who = (
  <Frame key="who" slideId="who" eyebrow="server 能拿出三样东西" title="这一样，谁来决定用？" tone="night" compact>
    <Sorter slideId="who" at={1} bins={[{ id: "model", name: "模型自己调", note: "工具" }, { id: "app", name: "应用来加载", note: "资源" }, { id: "user", name: "用户自己选", note: "提示模板" }]} items={[
      { text: "“查一下库存”这个动作", bin: "model", why: "动作是工具，模型觉得需要就调" },
      { text: "一份只读的产品手册", bin: "app", why: "资料是资源，应用决定放不放进去" },
      { text: "写好的“周报”模板", bin: "user", why: "模板要用户自己点出来" },
      { text: "“建一张工单”", bin: "model", why: "又是一个动作" },
      { text: "数据库有哪些表、哪些列", bin: "app", why: "能读的背景，应用来加载" }
    ]} done="模型调工具，应用给资料，用户选模板" />
  </Frame>
);

function WireSlide() {
  const step = useStep("wire");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean[] | null>(null);
  const [here, many] = own ?? (isClassroom && Number.isFinite(step) && step >= 2 ? [false, true] : [true, false]);
  const local = here && !many;
  return (
    <Frame slideId="wire" eyebrow="两个问题就够" title={local ? "走 stdio" : "走 HTTP，加认证"} compact>
      <div className="split mid">
        <div className="col"><Switch on={here} onChange={(v) => setOwn([v, many])}>跟我在同一台机器</Switch><Switch on={many} onChange={(v) => setOwn([here, v])}>好多人一起用</Switch></div>
        <div className={`wire ${local ? "local" : "remote"}`} key={String(local)}>
          <div className="laptop"><b>你的电脑</b><i>Claude Code</i>{local && <i className="srv">server</i>}</div>
          {!local && <><svg viewBox="0 0 60 70" aria-label="认证"><path d="M14 32V22a16 16 0 0 1 32 0v10" /><rect x="6" y="30" width="48" height="36" rx="10" /></svg><div className="cloud"><b>{here ? "共享的机器" : "远处的机器"}</b><i className="srv">server</i></div></>}
        </div>
      </div>
      <Say>{local ? "客户端在本机把它启动，凭证也在本机" : many ? "先问清楚是谁，再看他能看什么" : "就算只有你用，走网络也要认证"}</Say>
    </Frame>
  );
}

/* 岔路口：替一个需求，一路点过去 */
const NEEDS = [{ n: "搜一下网页", path: [0] }, { n: "按公司格式写周报", path: [1, 1] }, { n: "查我这个应用的用户表", path: [1, 0, 0] }, { n: "全公司都用的工单系统", path: [1, 0, 1] }];
const FORKS = [{ q: "平台自己带了吗？", o: ["带了", "没有"], no: ["平台可没有这个", "搜索是现成的呀"] }, { q: "是动作，还是方法？", o: ["一个动作", "一套方法"], no: ["它要学的是“怎么写”", "它得真的去查一下"] }, { q: "几个应用要用？", o: ["就我一个", "好多个"], no: ["全公司都要用呢", "别人用不上你的用户表"] }];
const GOAL = (p: number[]) => (p.length === 1 ? "内建工具" : p.length === 2 ? "Skill" : p[2] ? "MCP server" : "自定义工具");

function ForkSlide() {
  const step = useStep("fork");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ n: number; at: number; miss: boolean } | null>(null);
  const taught = [{ n: 0, at: 0, miss: false }, { n: 0, at: 1, miss: false }, { n: 1, at: 2, miss: false }, { n: 3, at: 3, miss: false }];
  const { n, at, miss } = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, 3)] : { n: 1, at: 0, miss: false });
  const path = NEEDS[n].path, done = at >= path.length;
  return (
    <Frame slideId="fork" eyebrow="先选需求，再一路点过去" title={done ? `到了：${GOAL(path)}` : FORKS[at].q} tone="night" compact>
      <div className="needs">{NEEDS.map((x, i) => <button key={x.n} type="button" className={i === n ? "on" : ""} onClick={() => setOwn({ n: i, at: 0, miss: false })}>{x.n}</button>)}</div>
      <div className="road" key={`${n}-${at}`}>
        {path.slice(0, at).map((c, i) => <div key={i} className="passed"><span>{FORKS[i].q}</span><b>{FORKS[i].o[c]}</b></div>)}
        {done ? <div className="arrive"><b>{GOAL(path)}</b></div> : <div className="turn">{FORKS[at].o.map((o, i) => <button key={o} type="button" data-a={import.meta.env.DEV ? (i === path[at] ? "1" : "0") : undefined} onClick={() => setOwn({ n, at: i === path[at] ? at + 1 : at, miss: i !== path[at] })}>{o}</button>)}</div>}
      </div>
      <Say>{miss ? FORKS[at].no[1 - path[at]] : done ? ["现成的，直接用", "打包成说明，用到再加载", "只有一家用，写在应用里就好", "一个团队管，大家一起用"][n] : "往哪边走？"}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="三份代码，查同一个库存" compact>
      <ExamQuestion practiceId="inventory"
        en="Three product teams each maintain their own inventory lookup code. The inventory team wants one integration for all three apps and for Claude Code, updated in one place. What fits best?"
        zh="三个产品团队各自维护一份查库存的代码。库存团队想只做一份集成，三个应用和 Claude Code 都能用，只在一处更新。什么最合适？"
        options={[
          { en: "A Skill that explains how inventory lookups work.", zh: "一个讲解怎么查库存的 Skill。", outcome: "wrong:skill" },
          { en: "One tool definition, copied into each of the three applications.", zh: "写一份工具定义，抄进三个应用。", outcome: "wrong:copy" },
          { en: "The inventory API docs in every system prompt.", zh: "把库存 API 文档放进每个 system prompt。", outcome: "wrong:docs" },
          { en: "An MCP server over HTTP, with authentication.", zh: "一个走 HTTP、带认证的 MCP server。", outcome: "correct" }
        ]} />
    </Frame>
  );
}

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="老师写给你看" title="十几行，一个 server" tone="night" compact>
    <CodeLens slideId="demo" file="server.py" lines={[
      { t: "from mcp.server import MCPServer", k: 0 },
      { t: "mcp = MCPServer(\"rates\")", k: 0 },
      { t: "" },
      { t: "@mcp.tool()", k: 1 },
      { t: "def get_rate(base: str, to: str):", k: 1 },
      { t: "    \"\"\"查汇率，币种用三个字母，如 AUD\"\"\"", k: 1 },
      { t: "    return RATES[base + to]", k: 1 },
      { t: "" },
      { t: "mcp.run(transport=\"stdio\")", k: 2 },
      { t: "" },
      { t: "$ claude mcp add rates -- \\", k: 3 },
      { t: "    uv run server.py", k: 3 }
    ]} notes={[
      { title: "建一个 server", text: "起个名字，叫 rates" },
      { title: "加一个工具", text: "这行说明就是描述，类型就是 schema" },
      { title: "走 stdio", text: "别用 print，它会把线路搞乱" },
      { title: "登记进来", text: "再用 claude mcp list 看它连上没有" }
    ]} />
  </Frame>
);

const practice = (
  <Steps key="practice" practiceId="pick-three" title="你的岔路口地图" file="CCDV-F Day 21 · 四种能力怎么选"
    teacher={["Skill", "MCP server", "自定义工具", "HTTP，加认证", "工单系统用 MCP，因为三个应用都要查，工单团队自己维护"]}
    foot="回去照官方文档，跑通一个最小的 server"
    steps={[
      { kind: "pick", label: "按公司格式写周报", ask: "按公司格式写周报，用哪个？", outcome: "wrong:method", hint: "动作，还是方法？", options: [{ text: "MCP server", ok: false }, { text: "Skill", ok: true }, { text: "自定义工具", ok: false }] },
      { kind: "pick", label: "全公司查工单", ask: "五个应用都要查工单，工单团队来管？", outcome: "wrong:shared", hint: "谁来维护？", options: [{ text: "五个应用各写一份", ok: false }, { text: "Skill", ok: false }, { text: "MCP server", ok: true }] },
      { kind: "pick", label: "查自家用户表", ask: "只有你的应用，查自己的用户表？", outcome: "wrong:single", hint: "别人用得上吗？", options: [{ text: "自定义工具", ok: true }, { text: "MCP server", ok: false }, { text: "网页搜索", ok: false }] },
      { kind: "pick", label: "怎么连", ask: "那个工单 server，怎么连？", outcome: "wrong:wire", hint: "很多人，不在一台机器", options: [{ text: "stdio，放我笔记本上", ok: false }, { text: "HTTP，加认证", ok: true }, { text: "HTTP，内网不用认证", ok: false }] },
      { kind: "write", label: "我的选择", ask: "挑一个你自己的需求，写上选什么、为什么", like: "比如：查库存用 MCP，因为三个应用都要用", hint: "选什么，再加一句“因为”", min: 12 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["谁来按", "在哪跑", "几家用"]} links={[
    { name: "Introducing MCP", from: "Claude Academy", note: "2 分钟", url: "https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp" },
    { name: "State and the StreamableHTTP transport", from: "Claude Academy", note: "2 分钟", url: "https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport" },
    { name: "Extend Claude Code", from: "Claude Code 文档", note: "看 Compare similar features", url: "https://code.claude.com/docs/en/features-overview" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PlugSlide key="plug" />, who, <WireSlide key="wire" />, <ForkSlide key="fork" />, <CheckSlide key="check" />, demo, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="三个坑" title="翻过来看" compact>
    <FlipCards slideId="pitfalls" cards={[
      { id: "skill", front: "写个 Skill，让它查库存", back: "Skill 是做法，不是手", more: "动手要靠工具" },
      { id: "auth", front: "内网的 server，不用认证吧", back: "谁都能连，谁都能看", more: "先认人，再给数据" },
      { id: "all", front: "什么都做成 MCP，显得专业", back: "多养一个服务", more: "一家用，写个工具就好" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
