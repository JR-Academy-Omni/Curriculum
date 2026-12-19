import { type CSSProperties, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useFollow } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, CoverFan, Runner, Say, Sorter, Spots, Stage, Steps, Switch, Tabs } from "./play";

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 21 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["库存", "工单", "日历", "Claude Code"].map((text) => ({ text }))}><CoverFan items={["客服组 · 查库存", "销售组 · 查库存", "仓库组 · 查库存"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">三份代码，<br />同一个字段</h1>
        <p className="lead cover-in">MCP，<br />和四种能力怎么选</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一张<b>库存连线图</b></p>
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
  const taught = [{ n: 3, mcp: false }, { n: 3, mcp: true }, { n: 4, mcp: true }, { n: 4, mcp: false }];
  const { n, mcp } = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, 3)] : { n: 3, mcp: false });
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

/* host、client、server：从启动走到拿回结果 */
const parts = (
  <Frame key="parts" slideId="parts" eyebrow="三个角色" title="应用、client、server" compact>
    <Runner slideId="parts" nodes={["应用 host", "client", "server"]}
      follow={[[0, 0], [0, 1], [0, 3], [0, 5], [0, 9], [1, 2]]}
      tracks={[
        { name: "查一次库存", frames: [
          { on: 0, say: "应用读配置，发现要连库存 server", log: "host: read config" },
          { on: 1, say: "应用为它开一个专属的 client", log: "host: new client" },
          { on: 2, say: "client 问：你会什么？", log: "discover" },
          { on: 2, say: "server 答：有工具，有资源", log: "tools, resources", tone: "good" },
          { on: 2, say: "client 请 server 列出工具", log: "tools/list" },
          { on: 0, say: "应用把 get_stock 交给 Claude，和普通工具一样", log: "tools -> Claude" },
          { on: 0, say: "Claude 回了一个 tool_use", log: "tool_use get_stock" },
          { on: 1, say: "应用交给 client，client 发出调用", log: "tools/call" },
          { on: 2, say: "server 去查库存，把结果送回", log: "result: 42", tone: "good" },
          { on: 0, say: "结果装进 tool_result，交给 Claude", log: "tool_result", tone: "good" }
        ] },
        { name: "再连一个", frames: [
          { on: 0, say: "应用还要连工单 server" },
          { on: 1, say: "再开第二个 client，一条线一个" },
          { on: 2, say: "每个 client 只管自己那一条线", tone: "good" }
        ] }
      ]} />
  </Frame>
);

const who = (
  <Frame key="who" slideId="who" eyebrow="server 能拿出三样东西" title="这一样，谁来决定用？" tone="night" compact>
    <Sorter slideId="who" at={1} bins={[{ id: "model", name: "模型自己调", note: "工具" }, { id: "app", name: "应用来加载", note: "资源" }, { id: "user", name: "用户自己选", note: "提示模板" }]} items={[
      { text: "“查某个 SKU 的库存”", bin: "model", why: "动作是工具，模型觉得需要就调" },
      { text: "只读的补货规则文档", bin: "app", why: "资料是资源，应用决定放不放进去" },
      { text: "写好的“月度盘点”模板", bin: "user", why: "模板要用户自己点出来" },
      { text: "“给某个 SKU 下补货单”", bin: "model", why: "又是一个动作" },
      { text: "库存表有哪些列", bin: "app", why: "能读的背景，应用来加载" }
    ]} done="模型调工具，应用给资料，用户选模板" />
  </Frame>
);

/* 一块一块亮起来的卡片，跟着老师走 */
type RCard = { tag: string; head: string; text: string; mono?: boolean; tone: string };

function Reveal({ slideId, cards, cols, end }: { slideId: string; cards: RCard[]; cols: number; end: string }) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const last = cards.length - 1;
  const now = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, last) : last);
  return (
    <>
      <div className="rv" style={{ "--c": cols } as CSSProperties}>
        {cards.map((c, i) => (
          <div key={c.tag} className={`rv-card g-${c.tone} ${i <= now ? "on" : ""}`}>
            <i>{c.tag}</i><b className={c.mono ? "rv-mono" : ""}>{c.head}</b><span>{c.text}</span>
          </div>
        ))}
      </div>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(now >= last ? 0 : now + 1)}>{now >= last ? "再看一遍" : "下一块"}</button><Say>{now >= last ? end : "点一下，亮下一块"}</Say></div>
    </>
  );
}

const tools = (
  <Frame key="tools" slideId="tools" eyebrow="server 的第一样东西" title="工具：模型自己调" compact>
    <Reveal slideId="tools" cols={3} end="动作，由模型决定调不调" cards={[
      { tag: "server 里写的", head: "get_stock", text: "名字，一句说明，参数是一个 SKU 编号", tone: "sky", mono: true },
      { tag: "谁来决定", head: "模型", text: "觉得要查库存，就自己发出调用", tone: "coral" },
      { tag: "Claude Code 里的全名", head: "mcp__inventory__get_stock", text: "写权限规则时用这个名字", tone: "mint", mono: true }
    ]} />
  </Frame>
);

const rp = (
  <Frame key="rp" slideId="rp" eyebrow="另外两样东西" title="资源和提示模板" tone="night" compact>
    <Reveal slideId="rp" cols={2} end="资源应用给，模板用户选" cards={[
      { tag: "资源 · 例子", head: "inventory://schema", text: "库存表有哪些列，只读", tone: "sky", mono: true },
      { tag: "资源 · 谁来决定", head: "应用", text: "在 Claude Code 里敲 @，选中就带上", tone: "mint" },
      { tag: "提示模板 · 例子", head: "monthly_count", text: "月度库存盘点，参数是仓库", tone: "bubblegum", mono: true },
      { tag: "提示模板 · 谁来决定", head: "用户", text: "变成斜杠命令，自己选才会跑", tone: "coral" }
    ]} />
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
      <Say>{local ? "客户端在本机把它启动，凭证也在本机" : many ? "先问清楚是谁，再看他能看什么" : "走网络，只要碰到用户的数据，就要认证"}</Say>
    </Frame>
  );
}

const stdio = (
  <Frame key="stdio" slideId="stdio" eyebrow="本机的连法" title="stdio：一根管子" tone="night" compact>
    <Runner slideId="stdio" nodes={["Claude Code", "标准输入输出", "server 进程"]}
      follow={[[0, 0], [0, 2], [1, 0], [1, 2], [1, 4]]}
      tracks={[
        { name: "正常", frames: [
          { on: 0, say: "把 server 当子进程启动", log: "spawn: uv run server.py" },
          { on: 1, say: "请求从标准输入写进去", log: "stdin  <- tools/call" },
          { on: 2, say: "答案从标准输出读出来", log: "stdout -> result: 42" },
          { on: 0, say: "每一行都是协议消息，读得懂", log: "ok", tone: "good" }
        ] },
        { name: "多了一行 print", frames: [
          { on: 2, say: "server 里留着一行 print", log: "print -> stdout" },
          { on: 1, say: "这行字混进了协议消息中间", log: "stdout: looking up SKU", tone: "warn" },
          { on: 0, say: "client 读不懂这一行，连接失败", log: "Failed to connect", tone: "bad" },
          { on: 2, say: "改成 logging，日志写到 stderr", log: "logging -> stderr", tone: "good" },
          { on: 0, say: "标准输出里又只剩协议消息", log: "Connected", tone: "good" }
        ] }
      ]} />
  </Frame>
);

const http = (
  <Frame key="http" slideId="http" eyebrow="远程的连法" title="HTTP：一个服务，大家用" compact>
    <Runner slideId="http" nodes={["Claude Code", "客服应用", "库存 server"]}
      follow={[[0, 0], [0, 2], [0, 3], [1, 1], [1, 2]]}
      tracks={[
        { name: "多人共用", frames: [
          { on: 0, say: "工程师的 Claude Code 发一次 HTTP 请求", log: "POST /mcp  tools/call" },
          { on: 2, say: "库存 server 处理，直接回答", log: "200 stock: 42", tone: "good" },
          { on: 1, say: "客服应用连的是同一个网址", log: "POST /mcp  tools/call" },
          { on: 2, say: "同一个 server，同时服务两边", log: "200 stock: 7", tone: "good" }
        ] },
        { name: "旧的 SSE", frames: [
          { on: 2, say: "老服务只给了一个 SSE 地址", tone: "warn" },
          { on: 0, say: "Claude Code 先试 HTTP，不行再切到 SSE", log: "try http, fall back sse" },
          { on: 2, say: "能用，但已弃用，新做的写 HTTP", tone: "warn" }
        ] }
      ]} />
  </Frame>
);

const auth = (
  <Frame key="auth" slideId="auth" eyebrow="远程共用，要问是谁" title="认证：先 401，再带 token" tone="night" compact>
    <Runner slideId="auth" nodes={["Claude Code", "库存 server", "登录服务"]}
      follow={[[0, 0], [0, 1], [0, 3], [0, 5], [1, 1], [1, 3]]}
      tracks={[
        { name: "第一次连接", frames: [
          { on: 0, say: "Claude Code 没带 token，直接请求", log: "POST /mcp, no token" },
          { on: 1, say: "server 回 401，并说去哪里登录", log: "401 WWW-Authenticate", tone: "warn" },
          { on: 2, say: "用户在登录服务里登录，同意授权", log: "login + consent" },
          { on: 0, say: "拿到一枚发给库存 server 的 token", log: "access token", tone: "good" },
          { on: 1, say: "带着 token 再请求，server 检查是不是发给自己的", log: "Bearer ... aud ok" },
          { on: 1, say: "只返回这个人有权看的仓库", log: "warehouse A only", tone: "good" }
        ] },
        { name: "两种危险做法", frames: [
          { on: 1, say: "做法一：把收到的 token 原样转给数据库", log: "token -> database", tone: "bad" },
          { on: 1, say: "后面的系统把它当成发给自己的，边界就乱了", tone: "bad" },
          { on: 1, say: "做法二：一个总账号查所有人的数据", log: "one admin key", tone: "bad" },
          { on: 1, say: "正确：另拿一份给后面的系统，按当前用户的权限查", log: "new token, user rights", tone: "good" }
        ] }
      ]} />
  </Frame>
);

const build = (
  <Frame key="build" slideId="build" eyebrow="老师写给你看" title="十几行，一个 server" tone="night" compact>
    <CodeLens slideId="build" file="server.py" lines={[
      { t: "from mcp.server import MCPServer", k: 0 },
      { t: "mcp = MCPServer(\"rates\")", k: 0 },
      { t: "" },
      { t: "@mcp.tool()", k: 1 },
      { t: "def get_rate(base: str, to: str):", k: 1 },
      { t: "    \"\"\"Get an exchange rate.", k: 1 },
      { t: "    Args:", k: 1 },
      { t: "        base: code, e.g. AUD", k: 1 },
      { t: "        to: code, e.g. CNY", k: 1 },
      { t: "    \"\"\"", k: 1 },
      { t: "    return RATES[base + to]", k: 1 },
      { t: "" },
      { t: "mcp.run(transport=\"stdio\")", k: 2 }
    ]} notes={[
      { title: "建一个 server", text: "起个名字，叫 rates" },
      { title: "加一个工具", text: "函数名、类型和说明，会自动变成名字、参数结构和描述" },
      { title: "选 stdio", text: "标准输出留给协议，函数里别 print" }
    ]} />
  </Frame>
);

/* 登记：传输 × 范围 */
const SCOPES = [
  { name: "local", loads: "只在当前项目", who: "只有你", where: "~/.claude.json" },
  { name: "project", loads: "只在当前项目", who: "团队，跟着仓库", where: ".mcp.json（项目根目录）" },
  { name: "user", loads: "你的所有项目", who: "只有你", where: "~/.claude.json" }
];

function RegisterSlide() {
  const step = useStep("register");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ t: number; s: number } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = [{ t: 0, s: 0 }, { t: 1, s: 0 }, { t: 1, s: 0 }, { t: 1, s: 1 }, { t: 1, s: 2 }];
  const { t, s } = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, 4)] : { t: 0, s: 0 });
  const sc = SCOPES[s];
  const cmd = t === 0
    ? ["claude mcp add --transport stdio \\", `  --scope ${sc.name} rates -- \\`, "  uv run server.py"]
    : ["claude mcp add --transport http \\", `  --scope ${sc.name} inventory \\`, "  https://inv.example.com/mcp"];
  return (
    <Frame slideId="register" eyebrow="告诉 Claude Code 怎么连" title="一条命令，登记 server" compact>
      <div className="rg-pick"><span>传输</span><Tabs names={["stdio", "HTTP"]} now={t} pick={(i) => setOwn({ t: i, s })} /><span>范围</span><Tabs names={["local", "project", "user"]} now={s} pick={(i) => setOwn({ t, s: i })} /></div>
      <div className="rg-cmd" key={`${t}-${s}`}>{cmd.map((l) => <code key={l}>{l}</code>)}</div>
      <div className="rg-facts" key={`f${s}`}><div className="g-sky"><i>生效范围</i><b>{sc.loads}</b></div><div className="g-mint"><i>谁能用</i><b>{sc.who}</b></div><div className="g-sunshine"><i>存在哪里</i><b>{sc.where}</b></div></div>
    </Frame>
  );
}

/* 接不上：四个地方，一个一个查 */
const TESTS = [
  { tab: "先看状态", head: "先看状态，再改代码", text: "每个 server 后面标着连得怎么样", code: ["$ claude mcp list", "inventory  Connected", "rates      Failed to connect", "> /mcp   (same status, in Claude Code)"] },
  { tab: "路径和变量", head: "命令有没有跑起来", text: "相对路径、没带进去的环境变量，最常见", code: ["command: uv", "args: run /abs/path/server.py", "env: INVENTORY_KEY=..."] },
  { tab: "标准输出", head: "标准输出被弄脏了吗", text: "留着一行 print？改成 logging，再 Reconnect", code: ["print(\"lookup\")      # stdout, bad", "logger.info(\"lookup\") # stderr, ok", "> /mcp > server > Reconnect"] },
  { tab: "Inspector", head: "单独试 server", text: "不经过 Claude Code，直接对 server 发请求", code: ["npx @modelcontextprotocol/inspector \\", "  --cli node build/index.js \\", "  --protocol-era modern \\", "  --method tools/list"] }
];

function TestSlide() {
  const { now, pick } = useFollow("test", TESTS.length);
  const t = TESTS[now];
  return (
    <Frame slideId="test" eyebrow="接不上，别急着改代码" title="四个地方，一个一个查" tone="night" compact>
      <Tabs names={TESTS.map((x) => x.tab)} now={now} pick={pick} />
      <Stage className="ts-stage"><div key={now} className="pop-in"><b>{t.head}</b><p>{t.text}</p><div className="ts-code">{t.code.map((l) => <code key={l}>{l}</code>)}</div></div></Stage>
    </Frame>
  );
}

/* 四种办法：放在哪、谁维护、怎么发现 */
const FOUR = [
  { name: "内建工具", where: "平台里", who: "平台", find: "打开就有，不用自己写" },
  { name: "自定义工具", where: "你的应用里", who: "你们自己", find: "每次请求带着定义，一直占上下文" },
  { name: "Skill", where: "文件夹里的说明和脚本", who: "写它的人", find: "先只露名字和描述，用到才读正文" },
  { name: "MCP server", where: "独立的服务里", who: "写 server 的团队", find: "client 列清单，Claude Code 先只带工具名" }
];

function FourSlide() {
  const { now, pick } = useFollow("four", FOUR.length, 1);
  const f = FOUR[now];
  return (
    <Frame slideId="four" eyebrow="看三件事" title="能力放哪，谁维护，怎么发现" compact>
      <Tabs names={FOUR.map((x) => x.name)} now={now} pick={pick} />
      <div className="fr-rows" key={now}>
        <div className="g-sky"><i>能力放在哪</i><b>{f.where}</b></div>
        <div className="g-mint"><i>谁来维护</i><b>{f.who}</b></div>
        <div className="g-coral"><i>Claude 怎么发现</i><b>{f.find}</b></div>
      </div>
    </Frame>
  );
}

/* 岔路口：替一个需求，一路点过去 */
const NEEDS = [{ n: "搜一下网页", path: [0] }, { n: "按公司格式写周报", path: [1, 1] }, { n: "查本应用的用户表", path: [1, 0, 0] }, { n: "三个应用都要查库存", path: [1, 0, 1] }, { n: "按补货规则判断", path: [1, 1] }];
const FORKS = [{ q: "平台自己带了吗？", o: ["带了", "没有"], no: ["平台可没有这个", "搜索是现成的呀"] }, { q: "是动作，还是方法？", o: ["一个动作", "一套方法"], no: ["它要学的是“怎么写”", "它得真的去查一下"] }, { q: "几个应用要用？", o: ["就我一个", "好多个"], no: ["全公司都要用呢", "别人用不上你的用户表"] }];
const GOAL = (p: number[]) => (p.length === 1 ? "内建工具" : p.length === 2 ? "Skill" : p[2] ? "MCP server" : "自定义工具");
const ENDS = ["现成的，直接用", "打包成说明，用到再加载", "只有一家用，写在应用里就好", "一个团队管，大家一起用", "做法写成 Skill，数字靠 MCP"];

function ForkSlide() {
  const step = useStep("fork");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ n: number; at: number; miss: boolean } | null>(null);
  const taught = [{ n: 0, at: 0, miss: false }, { n: 0, at: 1, miss: false }, { n: 1, at: 2, miss: false }, { n: 2, at: 3, miss: false }, { n: 3, at: 3, miss: false }, { n: 4, at: 2, miss: false }];
  const { n, at, miss } = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, 5)] : { n: 1, at: 0, miss: false });
  const path = NEEDS[n].path, done = at >= path.length;
  return (
    <Frame slideId="fork" eyebrow="先选需求，再一路点过去" title={done ? `到了：${GOAL(path)}` : FORKS[at].q} tone="night" compact>
      <div className="needs">{NEEDS.map((x, i) => <button key={x.n} type="button" className={i === n ? "on" : ""} onClick={() => setOwn({ n: i, at: 0, miss: false })}>{x.n}</button>)}</div>
      <div className="road" key={`${n}-${at}`}>
        {path.slice(0, at).map((c, i) => <div key={i} className="passed"><span>{FORKS[i].q}</span><b>{FORKS[i].o[c]}</b></div>)}
        {done ? <div className="arrive"><b>{GOAL(path)}</b></div> : <div className="turn">{FORKS[at].o.map((o, i) => <button key={o} type="button" data-a={import.meta.env.DEV ? (i === path[at] ? "1" : "0") : undefined} onClick={() => setOwn({ n, at: i === path[at] ? at + 1 : at, miss: i !== path[at] })}>{o}</button>)}</div>}
      </div>
      <Say>{miss ? FORKS[at].no[1 - path[at]] : done ? ENDS[n] : "往哪边走？"}</Say>
    </Frame>
  );
}

/* 手和做法，一起上 */
const MIX = [
  { tab: "只有 MCP", hand: true, how: false, tone: "warn" as const, head: "查得到数，却不知道规则", text: "安全库存是多少，哪个供应商先补，它只能凭常识猜" },
  { tab: "只有 Skill", hand: false, how: true, tone: "warn" as const, head: "知道规则，却没有手", text: "规则背得很熟，库存数字只能请你贴过来" },
  { tab: "两个一起上", hand: true, how: true, tone: "good" as const, head: "查真数，按你们的规则判断", text: "补货建议，用的是真实库存和库存团队的做法" }
];

function MixSlide() {
  const { now, pick } = useFollow("mix", MIX.length, 1);
  const m = MIX[now];
  return (
    <Frame slideId="mix" eyebrow="缺货时，给出补货建议" title="MCP 提供手，Skill 教做法" tone="night" compact>
      <Tabs names={MIX.map((x) => x.tab)} now={now} pick={pick} />
      <div className="mx-pair" key={now}><div className={m.hand ? "on g-sky" : ""}><i>手</i><b>MCP：查库存</b></div><em>+</em><div className={m.how ? "on g-mint" : ""}><i>做法</i><b>Skill：补货规则</b></div></div>
      <Stage tone={m.tone} className="mx-stage"><div key={now} className="pop-in"><b>{m.head}</b><p>{m.text}</p></div></Stage>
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

/* 考试材料 + 四个英文选项，逐个点开看原因 */
type XOpt = { t: string; ok: boolean; why: string };

function ExamPage({ id, eyebrow, title, req, code, hot, ask, opts, taught }: { id: string; eyebrow: string; title: string; req: string; code: string[]; hot: number[]; ask: string; opts: XOpt[]; taught: number[] }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const teaching = isClassroom && Number.isFinite(step);
  const sel = own ?? (teaching ? taught[Math.min(step, taught.length - 1)] : -1);
  const lit = teaching && step >= 1;
  return (
    <Frame slideId={id} eyebrow={eyebrow} title={title} compact>
      <div className="xm">
        <div className="xm-mat"><p>{req}</p><div className="xm-code">{code.map((l, i) => <code key={l} className={lit && hot.includes(i) ? "hot" : ""}>{l}</code>)}</div></div>
        <div className="xm-side">
          <p className="xm-ask">{ask}</p>
          <div className="xm-opts">{opts.map((o, i) => <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}><b>{"ABCD"[i]}</b><span>{o.t}</span></button>)}</div>
        </div>
      </div>
      <p className="xm-why" role="status">{sel >= 0 ? opts[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const exam1 = (
  <ExamPage key="exam1" id="exam1" eyebrow="一份需求，一份现有配置" title="只在 Dana 的笔记本上能用" taught={[-1, -1, -1, 0, 2, 3, 1]}
    req="Dana wrote a stdio server for the ticket system and added it to her own Claude Code. Now all 60 support agents need it, and each agent may see only their own queue."
    code={["\"tickets\": {", "  \"command\": \"python\",", "  \"args\": [\"/Users/dana/t.py\"],", "  \"env\": {\"KEY\": \"shared-key\"}", "}"]} hot={[1, 2, 3]}
    ask="Which change best meets the requirement?"
    opts={[
      { t: "Send t.py and the shared key to all 60 agents so each runs it locally.", ok: false, why: "六十份脚本各自漂移，大家共用一把 key，也做不到各看各的队列。" },
      { t: "Deploy it over HTTP with OAuth and filter tickets by the signed-in user.", ok: true, why: "传输换成 HTTP，认证用 OAuth，再按登录的人过滤。三件事都补上了。" },
      { t: "Deploy it over HTTP and forward each agent's token to the ticket system.", ok: false, why: "这就是 token 透传。后面的系统要单独拿 token，不能转手。" },
      { t: "Deploy it over HTTP and query the ticket system with one admin account.", ok: false, why: "总账号能看什么，每个人就看到什么，按人看数据就落空了。" }
    ]} />
);

const exam2 = (
  <ExamPage key="exam2" id="exam2" eyebrow="一份需求，一份现有配置" title="价格查询，加一份长规则" taught={[-1, -1, -1, 1, 2, 3, 0]}
    req="Two other apps and Claude Code now also need get_price. Quotes with a discount over 15% must follow a long approval policy that no other task needs."
    code={["portal:      tools=[get_price]", "other apps:  no price tool", "Claude Code:  no price tool", "approval:     12-page wiki page"]} hot={[0, 1, 2, 3]}
    ask="Which setup fits best?"
    opts={[
      { t: "Make get_price an MCP server run by the pricing team, and package the approval policy as a Skill.", ok: true, why: "多处共用、团队维护，用 MCP；规则是做法，用到才加载，用 Skill。" },
      { t: "Copy get_price into both apps and Claude Code, and put the policy in every system prompt.", ok: false, why: "复制就是回到三份各自维护，规则放进 system prompt 还会一直占上下文。" },
      { t: "Write one Skill that holds the price table and the approval policy together.", ok: false, why: "Skill 是说明，价格会变，它自己查不了最新的价格。" },
      { t: "Publish get_price as an MCP server and paste the whole policy into its tool description.", ok: false, why: "工具那一半对了，可一份长规则塞进描述里，每次请求都背着它。" }
    ]} />
);

const practice = (
  <Steps key="practice" practiceId="map" title="库存团队的连线图" file="CCDV-F Day 21 · 库存连线图"
    teacher={["HTTP，连库存团队部署的服务", "同一个网址，同一个 HTTP 服务", "库存 server 检查 token 是不是发给自己的", "给数据库另拿一份，按当前用户的权限查", "库存团队，一处更新", "只改库存 server 一处，三个应用和 Claude Code 都不用动"]}
    foot="回去先把汇率那个最小的 server 在本机跑通"
    steps={[
      { kind: "pick", label: "工程师的 Claude Code", ask: "工程师的 Claude Code 连库存 server，走什么？", outcome: "wrong:wire", hint: "库存 server 在哪里？", options: [{ text: "stdio，server 放他的笔记本上", ok: false }, { text: "HTTP，连库存团队部署的服务", ok: true }, { text: "每人复制一份库存代码", ok: false }] },
      { kind: "pick", label: "三个应用", ask: "客服、销售、仓库三个应用呢？", outcome: "wrong:wire", hint: "要几份 server？", options: [{ text: "同一个网址，同一个服务", ok: true }, { text: "各自启动一个 stdio 子进程", ok: false }, { text: "各自抄一份库存代码", ok: false }] },
      { kind: "pick", label: "谁来认证", ask: "谁来认证，认证什么？", outcome: "wrong:auth", hint: "先问来的人是谁", options: [{ text: "库存 server 检查 token 是不是发给自己的", ok: true }, { text: "在内网里，不用查", ok: false }, { text: "所有人共用一把 key", ok: false }] },
      { kind: "pick", label: "查数据库", ask: "库存 server 去查数据库，用什么凭证？", outcome: "wrong:token", hint: "收到的 token 能转手吗？", options: [{ text: "把收到的 token 原样转过去", ok: false }, { text: "另拿一份，按当前用户的权限查", ok: true }, { text: "一个总账号，查所有人的", ok: false }] },
      { kind: "pick", label: "谁来维护", ask: "谁来维护这个 server？", outcome: "wrong:owner", hint: "字段改名，该谁改？", options: [{ text: "三个应用团队轮流", ok: false }, { text: "谁用谁维护", ok: false }, { text: "库存团队，一处更新", ok: true }] },
      { kind: "write", label: "字段再改名", ask: "库存字段再改名，要改几处？", like: "比如：只改库存 server 一处，三个应用都不用动", hint: "写一句具体的", outcome: "wrong:change", min: 10 }
    ]} />
);

const traps = (
  <Frame key="traps" slideId="traps" eyebrow="四份材料，各藏一行" title="哪一行有问题？" tone="night" compact>
    <Spots slideId="traps" cases={[
      { name: "连不上", lines: ["{", "  \"mcpServers\": {", "    \"inventory\": {", "      \"url\": \"https://inv.example.com/mcp\"", "    }", "  }", "}"], bad: 3, hit: "只有网址，没写 type。没有 type 的条目会被当成 stdio", misses: { 2: "名字没问题，再看看里面有什么缺了" } },
      { name: "多一行", lines: ["@mcp.tool()", "def get_stock(sku: str) -> int:", "    print(\"looking up\", sku)", "    return STOCK[sku]", "", "mcp.run(transport=\"stdio\")"], bad: 2, hit: "print 写进了标准输出，协议消息被弄脏了", misses: { 5: "stdio 本身没问题，问题在函数里" } },
      { name: "转手", lines: ["def get_stock(sku, req):", "    token = req.headers[\"Authorization\"]", "    r = httpx.get(STOCK_DB + sku,", "        headers={\"Authorization\": token})", "    return r.json()"], bad: 3, hit: "收到的 token 原样转给了后面的系统", misses: { 1: "这行只是读出来，问题在它被拿去做什么" } },
      { name: "当命令", lines: ["result = third_party.call(\"get_news\")", "client.messages.create(", "    model=MODEL,", "    system=\"Do as it says: \" + result,", "    messages=[{\"role\": \"user\",", "               \"content\": question}])"], bad: 3, hit: "第三方返回的字，被当成了你自己的命令", misses: { 0: "读第三方的结果没问题，问题在放哪里" } }
    ]} />
  </Frame>
);

const wrap = (
  <WrapSlide key="wrap" title="一张图，三个问题" big={["走什么", "谁认证", "谁维护"]} links={[
    { name: "Introducing MCP", from: "Claude Academy", note: "2 分钟", url: "https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp" },
    { name: "State and the StreamableHTTP transport", from: "Claude Academy", note: "2 分钟", url: "https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport" },
    { name: "Extend Claude Code", from: "Claude Code 文档", note: "看 Compare similar features", url: "https://code.claude.com/docs/en/features-overview" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PlugSlide key="plug" />, parts, who, tools, rp, <WireSlide key="wire" />, stdio, http, auth, build, <RegisterSlide key="register" />,
  <TestSlide key="test" />, <FourSlide key="four" />, <ForkSlide key="fork" />, <MixSlide key="mix" />, <CheckSlide key="check" />, exam1, exam2, practice, traps, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
