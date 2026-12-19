import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Pits, Sorter, Spot, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 17 facts: cca-f-cert-pack/thirty-days/day-17.md, Claude docs "Prompting best practices" (Use examples effectively).

const Doc = ({ kind }: { kind: "list" | "para" | "cols" }) => <span className={`doc d-${kind}`} aria-hidden><i /><i /><i /><i /></span>;

/* ───────────── 例子机器 ───────────── */

function Machine({ shown }: { shown: boolean }) {
  return (
    <div className={`mill${shown ? " shown" : ""}`} data-free key={String(shown)}>
      <div><Doc kind="list" /><Doc kind="para" /><Doc kind="cols" /></div>
      <b>{shown ? "三个例子" : "三段说明"}</b>
      <div>{shown ? <><Doc kind="list" /><Doc kind="list" /><Doc kind="list" /></> : <><Doc kind="list" /><Doc kind="para" /><span className="doc gone">漏了</span></>}</div>
    </div>
  );
}
function MachineSlide() {
  const step = useStep("machine");
  const [mode, setMode] = useState("words");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "shown" : "words"); }, [step]);
  const ok = mode === "shown";
  return (
    <Frame slideId="machine" eyebrow="讲解" title="说明越写越长，它越来越乱" tone="night">
      <Machine shown={ok} />
      <div className="duo even mill-foot"><Switch value={mode} onChange={setMode} options={[{ id: "words", label: "写三段说明", good: false }, { id: "shown", label: "给三个例子", good: true }]} /><Verdict good={ok} big={ok ? "一个模样" : "三个样子"}>{ok ? "这样的进来，那样的出去。" : "列表，一大段，还有一个漏了。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 包起来 ───────────── */

const PARTS: [string, string, string][] = [["instructions", "把工单分成四类", "t-sun"], ["example", "“把钱退我” → 退款", "t-mint"], ["input", "“我的货在哪？”", "t-sky"]];
function WrapSlide() {
  const step = useStep("wrapit");
  const [mode, setMode] = useState("mix");
  useEffect(() => { if (Number.isFinite(step)) setMode(step === 2 ? "mix" : "tag"); }, [step]);
  const tag = mode === "tag";
  return (
    <Frame slideId="wrapit" eyebrow="讲解" title="三到五个，包起来给它">
      <div className="duo even">
        <div className={`wrapbox ${mode}`} key={mode}>{PARTS.map(([name, text, tone]) => <p key={name} className={tag ? tone : ""}>{tag && <code>{`<${name}>`}</code>}<b>{text}</b></p>)}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "mix", label: "混在一起", good: false }, { id: "tag", label: "包起来", good: true }]} /><Verdict good={tag} big={tag ? "分得清" : "哪句是活？"}>{tag ? "几个例子，外面再套一层 examples。" : "它会把例子，也当成要处理的单子。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 偏食 ───────────── */

const FEED = { same: ["退款", "退款", "退款", "退款"], mix: ["退款", "投诉", "咨询", "物流"] };
const TICKETS: [string, string][] = [["“你们态度太差了”", "投诉"], ["“有大一号的吗？”", "咨询"], ["“货到哪了？”", "物流"]];
function PickySlide() {
  const step = useStep("picky");
  const [mode, setMode] = useState<"same" | "mix">("same");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 3 ? "mix" : "same"); }, [step]);
  const mix = mode === "mix";
  return (
    <Frame slideId="picky" eyebrow="讲解" title="只喂一种，它就偏食" tone="night">
      <div className="feed" key={mode}><div className="plate"><p>喂进去的例子</p>{FEED[mode].map((f, i) => <b key={i} className={`f-${f}`}>{f}</b>)}</div>
        <ul>{TICKETS.map(([t, right]) => <li key={t}><span>{t}</span><b className={mix ? `f-${right}` : "f-退款"}>{mix ? right : "退款"}</b><em>{mix ? "✓" : "✕"}</em></li>)}</ul></div>
      <div className="feed-foot"><Switch value={mode} onChange={(id) => setMode(id as "same" | "mix")} options={[{ id: "same", label: "四个都是退款", good: false }, { id: "mix", label: "四种各一个", good: true }]} /></div>
    </Frame>
  );
}

const Ticket = ({ text, marks, to }: { text: string; marks: string[]; to: string }) => <div className="ticket"><p>{text}</p><div>{marks.map((m) => <i key={m} className={m === to ? "yes" : ""}>{m}</i>)}</div></div>;

export const slides = [
  <Cover title={["说十句", "不如看一个"]} lead="样子老是不统一，给它看例子。可有些毛病，给例子也没用。" chips={["2 次提问", "动手做 2 件"]} orbit={["<example>", "3–5 个", "边界"]} art={<Machine shown />} />,
  <MachineSlide />, <WrapSlide />, <PickySlide />,
  <Frame slideId="edge" eyebrow="讲解" title="挑那些容易搞混的"><Tabs slideId="edge" follow={[0, 0, 1, 2]} panels={[
    { tab: "什么都有一点", big: "归退款", text: "他明说了要退钱，就按这个算。", tone: "coral", art: <Ticket text="“等了两周没到，把钱退我，太不负责了！”" marks={["物流", "退款", "投诉"]} to="退款" /> }, { tab: "只是生气", big: "归投诉", text: "骂了一通，什么也没要。", tone: "sun", art: <Ticket text="“你们客服态度也太差了。”" marks={["投诉"]} to="投诉" /> }, { tab: "像抱怨，其实在问", big: "归咨询", text: "他只想知道，有没有大一号。", tone: "sky", art: <Ticket text="“怎么又没有大一号的？”" marks={["投诉", "咨询"]} to="咨询" /> }
  ]} /></Frame>,
  <Frame slideId="cure" eyebrow="讲解" title="它不是什么病都能治" tone="night"><Steps slideId="cure" follow={[0, 1, 2, 3]} rows={[
    { k: "样子乱", v: "给三到五个例子", tone: "mint", note: "对症" }, { k: "拿错工具", v: "把描述写清楚", tone: "sun", note: "描述" }, { k: "编出一个值", v: "别逼它填，允许空着", tone: "coral", note: "字段" }, { k: "账对不上", v: "加一步核对", tone: "sky", note: "核对" }
  ]} says={["只有这一种，归例子管。", "它靠描述挑工具。", "必填，就是在逼它编。", "给再多例子，它也不会多算一遍。"]} /></Frame>,
  <Check slideId="check" practiceId="off-topic" question="Your input is résumés that mix Chinese and English. Your three examples are English news articles. What is wrong?" options={[
    ["Three examples are too few.", "wrong:few"], ["They do not look like the real input.", "correct"], ["They need more tags.", "wrong:tags"], ["Examples must not be in English.", "wrong:english"]
  ]} art={<div className="mismatch"><p><b>要干的活</b>张明 · Data Analyst</p><p><b>给的例子</b>Markets rose on Friday…</p></div>} />,
  <Check slideId="check2" practiceId="one-left" question="With three examples, most tickets are right. One kind still fails: anger with no request. What next?" options={[
    ["Make the three examples longer.", "wrong:longer"], ["Remove them and start again.", "wrong:restart"], ["Write “ALWAYS be accurate”.", "wrong:loud"], ["Add one example of that kind.", "correct"]
  ]} art={<div className="slots4"><b>退款</b><b>咨询</b><b>物流</b><i>缺一块</i></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="写一个好例子"><Steps slideId="demo" look="code" rows={[
    { k: "<example>", v: "先包起来", tone: "sun" }, { k: "进：等了两周没到，把钱退我！", v: "用原话", tone: "sky" }, { k: "出：退款", v: "你要的样子", tone: "mint" }, { k: "因为：他明说了要退钱", v: "最值钱的一句", tone: "coral" }
  ]} says={["一个例子，一对标签。", "错字都留着，真的就长这样。", "不多写，就这两个字。", "它学到的，是你怎么想的。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="只能放三条，挑哪三条？"><Spot practiceId="pick-three" ask="点出最值得当例子的三条。" lines={[
    { id: "plain", text: "“我要退款。”" }, { id: "both", text: "“货迟到了，气死我，钱退回来！”", fault: "混着三种意思" }, { id: "track", text: "“请问快递到哪里了？”" }, { id: "angry", text: "“再也不买你们家的了！”", fault: "光生气，没要求" }, { id: "size", text: "“这件有 L 码吗？”" }, { id: "fake", text: "“又没货？蓝色的什么时候有？”", fault: "像抱怨，其实在问" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="七个毛病，开对药" tone="night"><Sorter practiceId="right-medicine" ask="开哪种药？点下面的格子。" done="药到病除" bins={[{ id: "ex", label: "给例子", sub: "样子乱", tone: "mint" }, { id: "desc", label: "改描述", sub: "拿错工具", tone: "sun" }, { id: "field", label: "改字段", sub: "编出来的", tone: "coral" }, { id: "sum", label: "去核对", sub: "算错账", tone: "sky" }]} items={[
    { id: "table", text: "抽出来的明细，有时是表格，有时是一段话", tag: "表格和段落", bin: "ex", why: "对，给它看你要哪种。" }, { id: "wrongtool", text: "该查订单，它总去查会员", tag: "查错地方", bin: "desc", why: "对，先看描述。" }, { id: "taxid", text: "发票上没有税号，它填了一个", tag: "假税号", bin: "field", why: "对，别逼它填。" }, { id: "sum", text: "每行加起来，跟总额差 10 块", tag: "差 10 块", bin: "sum", why: "对，让程序算一遍。" }, { id: "name", text: "同一个职位，有时写工程师，有时写 Engineer", tag: "两种叫法", bin: "ex", why: "对，给它看统一的写法。" }, { id: "member", text: "该查天气，它去搜新闻", tag: "搜新闻", bin: "desc", why: "对，还是描述。" }, { id: "date", text: "合同没写到期日，它给了一个", tag: "假日期", bin: "field", why: "" }
  ]} /></Frame>,
  <Pits title="三个坑，翻开看看" play="flip" pits={[
    { short: "越写越长", wrong: "样子又乱了，再补两段说明。", right: "给它看一个", why: "说明越长，漏得越多。" },
    { short: "只喂一种", wrong: "例子都用退款，最好找。", right: "挑不一样的", why: "不然它学会的是偏心。" },
    { short: "什么都加", wrong: "工具又拿错了，再加十个例子。", right: "先把描述写清楚", why: "病根不在例子，加了也是补丁。" }
  ]} />,
  <Wrap lines={[["样子乱", "给三到五个例子，包在标签里"], ["挑难的", "像真的活，专挑容易搞混的"], ["别乱开药", "拿错看描述，编造看字段，算错去核对"]]} tomorrow="怎么让格式一定对，又不逼它编？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Prompting best practices", why: "看 Use examples effectively，几个、怎么挑、怎么包", time: "10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
    { kind: "官方课程", title: "Providing examples", why: "加例子前后差在哪，不登录也能看", time: "5 分钟", url: "https://academy.claude.com/courses/building-with-the-claude-api/providing-examples" }
  ]} />
];
