import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Pits, Recall, Sorter, Spot, Steps, Switch, Tabs, Verdict, Wrap, range } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 5 facts: cca-f-cert-pack/thirty-days/day-05.md, Anthropic "Building effective agents",
// Claude docs "Handle approvals and user input" and "Hooks".

/* ───────────── 退款的路：路口有门 ───────────── */

const ROAD = [["查订单", "model"], ["验身份", "code"], ["对政策", "model"], ["看金额", "code"], ["人来批", "human"]] as const;
const WHO = { model: "模型", code: "程序", human: "人" };
const Road = () => <div className="road">{ROAD.map(([name, who]) => <p key={name} className={who}><b>{name}</b><span>{WHO[who]}</span></p>)}</div>;

/* ───────────── 漏过去的那几个 ───────────── */

const LEAKS = [17, 46];
function LeakSlide() {
  const step = useStep("leak");
  const [mode, setMode] = useState("prompt");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 3 ? "code" : "prompt"); }, [step]);
  const ok = mode === "code";
  return (
    <Frame slideId="leak" eyebrow="讲解" title="为什么 prompt 里写一句不够" tone="night">
      <div className="duo">
        <div className="dots" key={mode}>{range(60).map((i) => <i key={i} className={!ok && LEAKS.includes(i) ? "leak" : ""} />)}</div>
        <div className="side-col">
          <Switch value={mode} onChange={setMode} options={[{ id: "prompt", label: "prompt 里写一句", good: false }, { id: "code", label: "程序卡住", good: true }]} />
          <Verdict good={ok} big={ok ? "一个不漏" : "总有漏的"}>{ok ? "没验身份，退款根本跑不起来。" : "大多数都照做了。可退款这种事，漏一次就是钱。"}</Verdict>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 一道门，两把锁 ───────────── */

function GateSlide() {
  const step = useStep("gate");
  const [id, setId] = useState(false);
  const [small, setSmall] = useState(true);
  useEffect(() => { if (Number.isFinite(step)) { setId(step >= 3); setSmall(step !== 3); } }, [step]);
  const state = !id ? "deny" : !small ? "ask" : "allow";
  const says = { deny: ["deny", "退款不会跑。它会看到原因：先去验身份。"], ask: ["ask", "先停下，等人点头。"], allow: ["allow", "两把锁都开了，放行。"] } as const;
  return (
    <Frame slideId="gate" eyebrow="讲解" title="在退款前面，装一道门">
      <div className="duo even">
        <div className={`door s-${state}`} data-free aria-hidden><span className="gate-post" /><span className="leaf left" /><span className="leaf right" /><span className="gate-post" /><b>退款</b></div>
        <div className="side-col">
          <div className="locks">
            <button type="button" aria-pressed={id} className={id ? "on" : ""} onClick={() => setId((x) => !x)}><b>身份</b><span>{id ? "验过了" : "还没验"}</span></button>
            <button type="button" aria-pressed={small} className={small ? "on" : ""} onClick={() => setSmall((x) => !x)}><b>金额</b><span>{small ? "没超" : "超了"}</span></button>
          </div>
          <Verdict good={state === "allow"} big={says[state][0]}>{says[state][1]}</Verdict>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 两堆事 ───────────── */

function SidesSlide() {
  const step = useStep("sides");
  const [at, setAt] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) setAt(step >= 2 ? 1 : 0); }, [step]);
  const piles = [{ name: "上锁", sub: "错一次就出事", items: ["退款超了额度", "转账没过风控", "身份还没验证"] }, { name: "写进 prompt", sub: "偶尔跑偏，改回来就好", items: ["语气亲切一点", "中英文怎么排版", "先说结论"] }];
  return (
    <Frame slideId="sides" eyebrow="讲解" title="重要，不等于必须强制">
      <div className="sides">{piles.map((pile, i) => <button key={pile.name} type="button" aria-pressed={at === i} className={`side${i}${at === i ? " on" : ""}`} onClick={() => setAt(i)}><b>{pile.name}</b><em>{pile.sub}</em><span>{pile.items.map((one) => <i key={one}>{one}</i>)}</span></button>)}</div>
    </Frame>
  );
}

/* ───────────── 政策：写了不行，还是没写 ───────────── */

function BlankSlide() {
  const step = useStep("blank");
  const [mode, setMode] = useState("no");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "gap" : "no"); }, [step]);
  const gap = mode === "gap";
  return (
    <Frame slideId="blank" eyebrow="讲解" title="没写，和不行，是两回事">
      <div className="duo">
        <div className="policy" key={mode}><h2>退款政策</h2><p className={gap ? "" : "hit"}>购买后 30 天以内可以退款</p><p>开课前可以改期一次</p><p className={gap ? "empty" : "quiet"}>{gap ? "两个人合买的名额？" : "退款原路返回"}</p></div>
        <div className="side-col">
          <Switch value={mode} onChange={setMode} options={[{ id: "no", label: "买了 40 天", good: true }, { id: "gap", label: "合买的名额", good: true }]} />
          <Verdict good={!gap} big={gap ? "没写，转人工" : "写了，直接答"}>{gap ? "翻遍政策都没有这一条，agent 没有依据。" : "白纸黑字写着不行，照着回答就好。"}</Verdict>
        </div>
      </div>
    </Frame>
  );
}

const Trio = () => <div className="trio">{["王伟", "王伟", "王伟"].map((name, i) => <p key={i}><svg viewBox="0 0 60 60" aria-hidden><circle cx="30" cy="20" r="14" /><path d="M4 60 a26 24 0 0 1 52 0 Z" /></svg><b>{name}</b></p>)}</div>;

export const slides = [
  <Cover title={["错一次", "能接受吗？"]} lead="退款流程走一遍：哪里卡死，哪里放手，哪里叫人来。" chips={["2 次提问", "动手做 2 件", "判据卡第一页"]} orbit={["deny", "ask", "allow", "PreToolUse", "prompt"]} art={<Road />} />,
  <Frame slideId="question" eyebrow="讲解" title="错一次，能不能接受？" tone="night"><Tabs slideId="question" follow={[0, 0, 1, 2]} panels={[
    { tab: "能接受", big: "写进 prompt", text: "引导它就够了，偶尔跑偏也能改回来。", tone: "mint" }, { tab: "不能接受", big: "用程序卡住", text: "别指望它每次都记得。", tone: "coral" }, { tab: "不该它定", big: "交给人", text: "停下来，等人点头。", tone: "sky" }
  ]} /></Frame>,
  <Frame slideId="price" eyebrow="讲解" title="看后果，不看重不重要"><Steps slideId="price" look="rows" follow={[0, 0, 1, 2]} rows={[
    { k: "查开班时间", v: "错了，再查一次", tone: "mint", note: "自己来" }, { k: "办退款、改邮箱", v: "动的是钱和账户", tone: "coral", note: "先验身份" }, { k: "问签证合规", v: "答错了有法律风险", tone: "sky", note: "请找持牌顾问" }
  ]} says={["读一读数据，错得起。", "错一次，就是真金白银。", "超出范围，就老实说出来。"]} /></Frame>,
  <LeakSlide />, <GateSlide />, <SidesSlide />,
  <Frame slideId="hand" eyebrow="讲解" title="就三种情况，交给人" tone="night"><Tabs slideId="hand" follow={[0, 0, 1, 2]} panels={[
    { tab: "他开口了", big: "马上转", text: "“我要找真人。”别先说“让我帮你试试”。", tone: "coral" }, { tab: "政策没写", big: "没依据，转", text: "翻遍政策，也没有这一种情况。", tone: "sun" }, { tab: "推不动了", big: "试过了，转", text: "真的动手试过，不是一看麻烦就转。", tone: "sky" }
  ]} /></Frame>,
  <BlankSlide />,
  <Frame slideId="trap" eyebrow="讲解" title="这几种理由，别拿来转人工"><Steps slideId="trap" look="rows" rows={[
    { k: "他很生气", v: "先安抚，再解决", tone: "coral", note: "不转" }, { k: "模型信心低", v: "它给自己打的分，很不准", tone: "coral", note: "不转" }, { k: "搜出三个同名", v: "多问一句邮箱或订单号", tone: "sun", note: "先问" }
  ]} says={["生气的人，问的可能是个简单问题。", "看到“信心分”，先划掉。", "别挑一个看着最像的。"]} /></Frame>,
  <Check slideId="check" practiceId="angry-easy" question="An angry learner asks what time the class starts. What should the agent do first?" options={[
    ["Transfer the chat to a human.", "wrong:esc"], ["Score the learner's anger.", "wrong:score"], ["Treat it as a policy gap.", "wrong:policy"], ["Acknowledge it and answer.", "correct"]
  ]} art={<div className="shout"><p>我的课到底<br />几点开始！！</p></div>} />,
  <Check slideId="check2" practiceId="same-name" question="A learner named Wang Wei wants to change an email address. The search returns three people. What next?" options={[
    ["Pick the most recently active one.", "wrong:recent"], ["Ask for an order number or email.", "correct"], ["Hand the case to a human.", "wrong:human"], ["Update all three records.", "wrong:all"]
  ]} art={<Trio />} />,
  <Frame slideId="demo" eyebrow="老师演示" title="给每一步贴上标签" tone="night"><Steps slideId="demo" look="path" rows={[
    { k: "查订单", v: "只是读一读", tone: "mint", note: "模型" }, { k: "验身份", v: "没验过，不放行", tone: "coral", note: "程序" }, { k: "对政策", v: "prompt 写清去哪查", tone: "mint", note: "模型" }, { k: "看金额", v: "超了，就停下来", tone: "coral", note: "程序" }, { k: "人来批", v: "带上交接单", tone: "sky", note: "人" }
  ]} says={["错了就再查一次。", "这是第一道门。", "判断交给它，依据给清楚。", "这是第二道门。", "最后告诉学员，措辞交给 prompt。"]} /></Frame>,
  <Frame slideId="slip" eyebrow="老师演示" title="交接单上写什么"><Steps slideId="slip" look="rows" follow={[0, 1, 2, 4]} rows={[
    { k: "别只写这句", v: "“学员有问题，请处理”", tone: "coral", note: "从头问起" }, { k: "事实", v: "学员编号、课程、金额、付款日期", tone: "mint" }, { k: "答应过的", v: "说好三个工作日内回复", tone: "sun", note: "最容易忘" }, { k: "查过什么", v: "身份已验证，符合退款政策", tone: "mint" }, { k: "为什么停", v: "金额超过上限，等人批准", tone: "sky" }
  ]} says={["接手的人，只能再问一遍。", "这些别留在聊天记录里，单独拎出来。", "忘了这条，就要闹矛盾。", "查过的，不用他再查。", "读完，就能接着往下做。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="换课流程：每一步，谁来保证"><Sorter practiceId="who-guards" ask="谁来保证这一步？点下面的格子。" done="软的、硬的、有人的，都分清了" bins={[{ id: "prompt", label: "prompt", sub: "错得起", tone: "mint" }, { id: "code", label: "程序", sub: "错不起", tone: "coral" }, { id: "human", label: "人", sub: "没依据，或他要求", tone: "sky" }]} items={[
    { id: "find", text: "查一查有哪些班可以换", tag: "查班次", bin: "prompt", why: "对，错了再查一次。" }, { id: "verify", text: "没验身份，不许换课", tag: "验身份", bin: "code", why: "对，这是门槛。" }, { id: "blank", text: "政策里没写：能不能换给朋友", tag: "换给朋友", bin: "human", why: "对，没有依据，交给人。" }, { id: "tone", text: "回复时先说结论，语气亲切", tag: "语气", bin: "prompt", why: "对，偏一点也没事。" }, { id: "diff", text: "差价超过上限，不许自动处理", tag: "差价上限", bin: "code", why: "对，超一次就是钱。" }, { id: "ask", text: "学员说：“给我找个真人。”", tag: "找真人", bin: "human", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这张交接单，哪几句没用"><Spot practiceId="fix-the-slip" ask="点出三句，接手的人读了也没用的" lines={[
    { id: "id", text: "学员 S-2081，报的是数据分析课" }, { id: "vague", text: "他这边有点问题，麻烦处理一下", fault: "什么问题？" }, { id: "money", text: "申请退款，付款日期是 10 月 3 日" }, { id: "mood", text: "感觉他今天心情不太好", fault: "帮不上忙" }, { id: "promise", text: "已答应：周五之前给他答复" }, { id: "dump", text: "详情请看上面的聊天记录", fault: "让他自己翻" }, { id: "why", text: "身份已验证，金额超过上限，等你批准" }
  ]} /></Frame>,
  <Frame slideId="card" eyebrow="你来做" title="判据卡：第一页" tone="night"><Recall slideId="card" cards={[
    { q: "循环靠什么停？", a: "stop_reason", tone: "sun" }, { q: "什么时候上多 agent？", a: "切得干净，也值那份 token", tone: "coral" }, { q: "他们怎么说话？", a: "全走 coordinator", tone: "sky" }, { q: "便条里写什么？", a: "对象、已知、交回什么", tone: "mint" }, { q: "什么强制，什么交给人？", a: "错不起就强制，没依据就交给人", tone: "pink" }
  ]} /></Frame>,
  <Pits title="三个坑，你来判" play="judge" pits={[
    { short: "多强调几遍", wrong: "绝不能发生的事，prompt 里多强调几遍。", right: "用程序卡住", why: "看到“绝对不能”，答案就在 hook 这一类里。" },
    { short: "信心分", wrong: "模型信心低于 60 分，就转人工。", right: "只看三条规则", why: "他要求了，政策没写，真的推不动了。" },
    { short: "原样丢过去", wrong: "交接时，把整段聊天原样丢过去。", right: "整理好再交", why: "事实、做过什么、为什么停，一眼看完。" }
  ]} />,
  <Wrap lines={[["错得起吗", "错得起写 prompt，错不起用程序"], ["只看三件事", "他要求了，政策没写，真的推不动了"], ["带着事实走", "事实、做过什么、为什么停"]]} tomorrow="hook 能拦什么，拦不住什么？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Handle approvals and user input", why: "看 Handle tool approval requests，怎么停下来等人点头", time: "10 分钟", url: "https://code.claude.com/docs/en/agent-sdk/user-input" },
    { kind: "Notebook", title: "Gate: human-in-the-loop with custom tools", why: "官方拿报销审批做的，和今天的流程图很像", time: "15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_gate_human_in_the_loop.ipynb" }
  ]} />
];
