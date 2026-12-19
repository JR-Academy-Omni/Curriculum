import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 11 facts: cca-f-cert-pack/thirty-days/day-11.md, Claude Code docs "Connect Claude Code to tools via MCP".

/* ───────────── 一根线一个 client ───────────── */

const SERVERS = ["日历", "数据库", "工单"];
function Wires({ on, onPick }: { on: number[]; onPick?: (i: number) => void }) {
  return (
    <div className="wires" data-free>
      <div className="w-host"><b>host</b><span>Claude Code</span><i>{on.length} 个 client</i></div>
      <ul>{SERVERS.map((name, i) => { const live = on.includes(i); return (
        <li key={name} className={`s${i + 1}${live ? " live" : ""}`}><em>client</em><u aria-hidden />{onPick ? <button type="button" aria-pressed={live} onClick={() => onPick(i)}><b>{name}</b><span>{live ? "拔掉" : "接上"}</span></button> : <p><b>{name}</b><span>server</span></p>}</li>
      ); })}</ul>
    </div>
  );
}
function RolesSlide() {
  const step = useStep("roles");
  const [on, setOn] = useState([0]);
  useEffect(() => { if (Number.isFinite(step)) setOn(step <= 0 ? [] : step === 1 ? [0] : [0, 1, 2]); }, [step]);
  return <Frame slideId="roles" eyebrow="讲解" title="接几个，就有几根线" tone="night"><Wires on={on} onPick={(i) => setOn((all) => all.includes(i) ? all.filter((x) => x !== i) : [...all, i])} /></Frame>;
}

/* ───────────── 什么时候上 ───────────── */

function WhenSlide() {
  const step = useStep("when");
  const [mode, setMode] = useState("one");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 1 ? "many" : "one"); }, [step]);
  const many = mode === "many", apps = many ? ["Claude Code", "桌面版", "你的 app"] : ["你的 app"];
  return (
    <Frame slideId="when" eyebrow="讲解" title="有几个应用，要用它？">
      <div className="duo even">
        <div className={`reuse ${mode}`} key={mode}><div>{apps.map((a) => <b key={a}>{a}</b>)}</div><p>查库存<span>{many ? "MCP server" : "你写的工具"}</span></p></div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "one", label: "就一个", good: true }, { id: "many", label: "好几个", good: true }]} /><Verdict good big={many ? "上 MCP" : "直接写工具"}>{many ? "写一次，大家都来插。" : "最省事，不用多绕一层。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 找字，找名字 ───────────── */

const FILES = [["refund.ts", "export function refund(id)"], ["order.ts", "if (late) refund(order.id)"], ["order.test.ts", "expect(total).toBe(40)"], ["refund.test.ts", "refund(\"74620\")"], ["readme.md", "How to run this project"]];
function FindSlide() {
  const step = useStep("find");
  const [mode, setMode] = useState("grep");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "glob" : "grep"); }, [step]);
  const grep = mode === "grep";
  return (
    <Frame slideId="find" eyebrow="讲解" title="找字，还是找名字" tone="night">
      <div className="duo">
        <ul className="repo">{FILES.map(([name, line]) => <li key={name} className={grep ? (line.includes("refund") ? "by-line" : "") : name.includes(".test.") ? "by-name" : ""}><b>{name}</b><code>{line}</code></li>)}</ul>
        <div className="side-col repo-side"><Switch value={mode} onChange={setMode} options={[{ id: "grep", label: "Grep refund", good: true }, { id: "glob", label: "Glob *.test.ts", good: true }]} /><p key={mode}><b>{grep ? "翻里面的字" : "看文件名"}</b>{grep ? "写着 refund 的那几行，亮了。" : "里面写什么，它不管。"}</p></div>
      </div>
    </Frame>
  );
}

export const slides = [
  <Cover title={["写一次", "到处能插"]} lead="MCP 就是工具的插座标准。后半节，再来挑自带的工具。" chips={["2 次提问", "动手做 2 件"]} orbit={["host", "client", "server", ".mcp.json", "Grep"]} art={<Wires on={[0, 1, 2]} />} />,
  <WhenSlide />, <RolesSlide />,
  <Frame slideId="wire" eyebrow="讲解" title="在身边用线，在远处走网"><Tabs slideId="wire" panels={[
    { tab: "就在这台电脑上", big: "stdio", text: "两个程序直接对话，不走网络。", tone: "mint", art: <div className="near"><b>Claude Code</b><i /><b>server</b><span>同一台电脑</span></div> },
    { tab: "在远处", big: "Streamable HTTP", text: "要登录的，官方推荐 OAuth。", tone: "sky", art: <div className="near far"><b>Claude Code</b><i /><b>server</b><span>隔着网络</span></div> },
    { tab: "老的 SSE", big: "不推荐了", text: "能用 HTTP，就别再选它。", tone: "coral", art: <div className="near old"><b>SSE</b></div> }
  ]} /></Frame>,
  <Frame slideId="gives" eyebrow="讲解" title="能动手的，能看见的" tone="night"><Steps slideId="gives" look="path" rows={[
    { k: "tools", v: "让它能做事：查库、建工单", tone: "coral", note: "动手" }, { k: "resources", v: "让它能看见：有哪些表，提前摆出来", tone: "sky", note: "看见" }, { k: "prompts", v: "写好的模板，拿来就用", tone: "sun", note: "模板" }
  ]} says={["要它去做一件事。", "不用一张张去问了。", "考试最爱考前两样。"]} /></Frame>,
  <Frame slideId="scope" eyebrow="讲解" title="这份配置，谁拿得到"><Steps slideId="scope" follow={[0, 0, 1, 2]} rows={[
    { k: "local", v: "就你自己，就这个项目", tone: "sun", note: "默认" }, { k: "project", v: "全队都有，跟着仓库走", tone: "mint", note: ".mcp.json" }, { k: "user", v: "就你自己，所有项目都能用", tone: "sky", note: "~/.claude.json" }
  ]} says={["什么都不写，就是它。", "这一个，才会进仓库。", "你的个人工具，放这里。"]} /></Frame>,
  <Frame slideId="secret" eyebrow="讲解" title="配置进仓库，密钥不进" tone="night"><div className="vault">
    <div className="v-repo"><p>仓库里的 .mcp.json</p><code>{"${TICKET_TOKEN}"}</code><span>只有一个名字</span></div>
    <ul>{["你的电脑", "队友的电脑", "新同事的电脑"].map((who) => <li key={who}><b>{who}</b><span>TICKET_TOKEN = ●●●●</span></li>)}</ul>
  </div></Frame>,
  <FindSlide />,
  <Frame slideId="edit" eyebrow="讲解" title="改一句，还是写整份"><Tabs slideId="edit" follow={[0, 1, 2, 3]} panels={[
    { tab: "只有一处", big: "Edit", text: "靠这段文字认位置，直接改。", tone: "mint", art: <div className="sheet"><i /><b>port: 3000</b><i /><i /></div> },
    { tab: "有三处一样", big: "多带上下几行", text: "让它变成独一份，再 Edit。", tone: "sun", art: <div className="sheet"><b>port: 3000</b><i /><b>port: 3000</b><b>port: 3000</b></div> },
    { tab: "还是认不出", big: "Read，再 Write", text: "读出整份，改好，整份写回去。", tone: "sky", art: <div className="sheet all"><b>整份读出来</b><b>改好</b><b>整份写回去</b></div> },
    { tab: "跑命令", big: "Bash", text: "跑测试、跑脚本。前面几个能干的，别找它。", tone: "coral", art: <div className="sheet term"><b>$ npm test</b><i /><i /></div> }
  ]} /></Frame>,
  <Check slideId="check" practiceId="missing-server" question="You added an MCP server with no scope option. It works for you, but a teammate who pulled the code has nothing. Why?" options={[
    ["Their token is not set.", "wrong:env"], ["It was added in local scope.", "correct"], ["Remote servers cannot be shared.", "wrong:remote"], ["They must create a client first.", "wrong:client"]
  ]} art={<div className="pair"><p className="has"><b>你</b><span>接上了</span></p><p><b>队友</b><span>什么也没有</span></p></div>} />,
  <Check slideId="check2" practiceId="renamed" question="pay() is re-exported under the name charge. You Grep only for “pay”. What happens?" options={[
    ["Every use is found.", "wrong:all"], ["Grep reports an error.", "wrong:error"], ["Glob fills in the rest.", "wrong:glob"], ["Uses of charge are missed.", "correct"]
  ]} art={<div className="alias"><code>pay</code><i>换个名字导出</i><code>charge</code></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="给团队接一个知识库"><Steps slideId="demo" look="code" rows={[
    { k: "\"team-wiki\": {", v: "给它起个名字", tone: "sun" }, { k: "  \"type\": \"http\",", v: "它在远处", tone: "sky" }, { k: "  \"Authorization\": \"Bearer ${WIKI_TOKEN}\"", v: "只写名字，不写值", tone: "mint" }, { k: "git add .mcp.json", v: "放心提交", tone: "coral" }
  ]} says={["名字大家都认得就好。", "远处的，走 http。", "每人在自己电脑上设好它。", "队友第一次用，点个同意就行。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="补完这份配置" tone="night"><Builder practiceId="write-mcp" name="工单系统，全队要用" slots={[
    { id: "scope", label: "写在哪", ask: "全队都要拿得到，写在哪？", right: "项目根的 .mcp.json", wrong: ["你自己的 ~/.claude.json", "聊天群里发一份"] },
    { id: "type", label: "怎么连", ask: "它在公司的服务器上，怎么连？", right: "http", wrong: ["stdio", "sse"], seat: 2 },
    { id: "token", label: "token", ask: "token 这一行写什么？", right: "${TICKET_TOKEN}", wrong: ["直接写上真的 token", "留空，让大家自己改文件"], seat: 0 },
    { id: "mate", label: "队友要做", ask: "队友拉下来，还要做哪一步？", right: "设好自己的 TICKET_TOKEN", wrong: ["自己再写一份配置", "什么都不用做"], seat: 1 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="伸手拿哪个工具"><Sorter practiceId="pick-tool" ask="拿哪个？点下面的格子。" done="工具箱，你熟了" bins={[{ id: "grep", label: "Grep", sub: "翻里面的字", tone: "sun" }, { id: "glob", label: "Glob", sub: "看文件名", tone: "sky" }, { id: "edit", label: "Edit / Write", sub: "改一点，写整份", tone: "mint" }, { id: "bash", label: "Bash", sub: "跑命令", tone: "coral" }]} items={[
    { id: "spec", text: "找出所有以 .spec.ts 结尾的文件", tag: ".spec.ts", bin: "glob", why: "对，看的是名字。" }, { id: "call", text: "找出所有用到 sendInvoice 的地方", tag: "sendInvoice", bin: "grep", why: "对，翻的是里面的字。" }, { id: "port", text: "把端口从 3000 改成 3010", tag: "改端口", bin: "edit", why: "对，一小段，用 Edit。" }, { id: "test", text: "跑一遍单元测试", tag: "跑测试", bin: "bash", why: "对，要跑起来的，找 Bash。" }, { id: "readme", text: "新写一份完整的 README", tag: "README", bin: "edit", why: "对，整份新写，用 Write。" }, { id: "msg", text: "这句报错，是代码里哪儿写的？", tag: "报错原文", bin: "grep", why: "对，拿那句话去搜。" }, { id: "dup", text: "三处一模一样，只改其中一处", tag: "三处一样", bin: "edit", why: "" }
  ]} /></Frame>,
  <Pits title="三个坑，翻开看看" play="flip" pits={[
    { short: "连反了", wrong: "一个 client 连着好几个 server。", right: "一根线一个 client", why: "连接从 host 这边发起。" },
    { short: "忘写范围", wrong: "我这儿能用，队友应该也有了。", right: "要写 project", why: "什么都不写，默认只有你自己有。" },
    { short: "从头读", wrong: "先把整个项目读一遍再说。", right: "先搜入口，再往下读", why: "Grep 找到地方，再 Read，顺着 import 走。" }
  ]} />,
  <Wrap lines={[["一根线一个", "几个 server，就有几个 client"], ["配置进仓库", ".mcp.json 共享，密钥只写变量名"], ["字和名字", "Grep 找字，Glob 找名字"]]} tomorrow="一条规矩，到底写在哪儿才管用？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Connect Claude Code to tools via MCP", why: "看 MCP installation scopes，三个范围一张表", time: "10 分钟", url: "https://code.claude.com/docs/en/mcp" },
    { kind: "官方课程", title: "Defining resources", why: "看他们怎么做出一个 resource，不登录也能看", time: "8 分钟", url: "https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-resources" },
    { kind: "推荐观看", title: "MCP in Claude Code", why: "Anthropic 官方 YouTube，加 server、定范围，选看", time: "4 分钟", url: "https://www.youtube.com/watch?v=kkBFmwkDzdo", pick: true }
  ]} />
];
