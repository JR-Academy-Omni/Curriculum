import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Pits, Sorter, Spot, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 18 facts: cca-f-cert-pack/thirty-days/day-18.md, Claude docs "Define tools", "Strict tool use", "Structured outputs".

/* ───────────── 模具 ───────────── */

const Mould = ({ filled }: { filled?: boolean }) => <div className="mould" data-free>{["类别", "金额", "日期"].map((k, i) => <p key={k}><b>{k}</b><span>{filled ? ["退款", "360", "12 月 5 日"][i] : ""}</span></p>)}</div>;
const BAD = [["好的！这是结果：", "{ 类别: 退款 }"], ["```json", "{ 类别: 退款 }"], ["{ 类别: 退款,, }", "多了一个逗号"]];
function MouldSlide() {
  const step = useStep("mould");
  const [mode, setMode] = useState("ask");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "tool" : "ask"); }, [step]);
  const ok = mode === "tool";
  return (
    <Frame slideId="mould" eyebrow="讲解" title="别拜托它，给它一个模具" tone="night">
      <div className="three-out" data-free key={mode}>{ok ? [0, 1, 2].map((i) => <div key={i} className="good"><Mould filled /><em>读得了</em></div>) : BAD.map(([a, b]) => <div key={a} className="bad"><p>{a}</p><p>{b}</p><em>读不了</em></div>)}</div>
      <div className="mould-foot"><Switch value={mode} onChange={setMode} options={[{ id: "ask", label: "“请务必返回 JSON”", good: false }, { id: "tool", label: "工具加 input_schema", good: true }]} /></div>
    </Frame>
  );
}

/* ───────────── 样子对，数不对 ───────────── */

function SyntaxSlide() {
  const step = useStep("syntax");
  const [look, setLook] = useState("shape");
  useEffect(() => { if (Number.isFinite(step)) setLook(step >= 1 ? "truth" : "shape"); }, [step]);
  const truth = look === "truth";
  return (
    <Frame slideId="syntax" eyebrow="讲解" title="格子对了，数不一定对">
      <div className="duo even">
        <div className={`bill ${look}`} data-free><p><span>运动鞋</span><b>240</b></p><p><span>背包</span><b>120</b></p><p className="sum"><span>total</span><b>380</b></p>{truth && <em>240 + 120 = 360</em>}</div>
        <div className="side-col"><Switch value={look} onChange={setLook} options={[{ id: "shape", label: "看样子", good: true }, { id: "truth", label: "算一算", good: false }]} /><Verdict good={!truth} big={truth ? "差了 20" : "格式合格"}>{truth ? "模具不会算账，这个要另外查。" : "有 total 这一格，里面是数字。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 必填还是可空 ───────────── */

function BlankSlide() {
  const step = useStep("blank");
  const [mode, setMode] = useState("must");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 3 ? "may" : "must"); }, [step]);
  const may = mode === "may";
  return (
    <Frame slideId="blank" eyebrow="讲解" title="必填，就是在逼它编" tone="night">
      <div className="duo even">
        <div className="paper-in"><p>发票 INV-2043</p><span>供应商：南岸文具</span><span>总额：360</span><i>上面没有采购单号</i></div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "must", label: "必填", good: false }, { id: "may", label: "可以空着", good: true }]} />
          <div className={`po ${mode}`} key={mode}><b>采购单号</b><code>{may ? "null" : "PO-88213"}</code><span>{may ? "诚实：没写，就是没有" : "像真的，其实是编的"}</span></div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 留个出口 ───────────── */

function OtherSlide() {
  const step = useStep("other");
  const [out, setOut] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setOut(step >= 2); }, [step]);
  return (
    <Frame slideId="other" eyebrow="讲解" title="给选项，留一个出口">
      <div className="doors4">{["发票", "贷记单", "形式发票"].map((d, i) => <div key={d} className={!out && i === 0 ? "wrong" : ""}><b>{d}</b>{!out && i === 0 && <span>送货单</span>}</div>)}
        <button type="button" aria-pressed={out} className={out ? "open" : ""} onClick={() => setOut(!out)}><b>{out ? "其他" : "加一个出口"}</b>{out && <span>这是一张送货单</span>}</button></div>
      <p className="big-say" key={String(out)}>{out ? "它不用撒谎了，还告诉你这是什么。" : "来了一张送货单。没有它的位置，只好硬塞。"}</p>
    </Frame>
  );
}

export const slides = [
  <Cover title={["填格子", "不许编"]} lead="格式一定对，用模具。可有的格子，别逼它填。" chips={["2 次提问", "动手做 2 件"]} orbit={["schema", "enum", "null", "strict"]} art={<Mould filled />} />,
  <MouldSlide />,
  <Frame slideId="force" eyebrow="讲解" title="一定要填，怎么说"><Steps slideId="force" follow={[0, 1, 2, 3]} rows={[
    { k: "好几个模具", v: "不知道来的是哪种单子", tone: "sun", note: "any" }, { k: "只有一个", v: "每次都用它", tone: "coral", note: "点名" }, { k: "每格都要合格", v: "类型、名字，一个不差", tone: "mint", note: "strict: true" }, { k: "新型号不接受强制", v: "比如 Opus 5.5、Sonnet 5.5", tone: "sky", note: "auto 加 strict" }
  ]} says={["必须挑一个来填。", "不用它挑，你定了。", "写在工具的定义里。", "也可以用官方的结构化输出。"]} /></Frame>,
  <SyntaxSlide />, <BlankSlide />, <OtherSlide />,
  <Check slideId="check" practiceId="explain-first" question="You want Claude to explain its reasoning first and then call the tool. With tool_choice any, it never explains. What do you do?" options={[
    ["Write “explain first” in capitals.", "wrong:louder"], ["Force that one tool by name.", "wrong:named"], ["Use auto and ask for that tool.", "correct"], ["Set tool_choice to none.", "wrong:none"]
  ]} art={<div className="hush"><b>先说理由？</b><i>……</i><Mould filled /></div>} />,
  <Check slideId="check2" practiceId="what-strict-does" question="A colleague says: “I set strict: true, so Claude will always call this tool.” What does strict really do?" options={[
    ["It makes the inputs match the schema.", "correct"], ["It does both jobs at once.", "wrong:both"], ["It checks that the values are true.", "wrong:truth"], ["It makes the call faster.", "wrong:speed"]
  ]} art={<div className="twoknobs"><p><code>tool_choice</code><b>用不用</b></p><p><code>strict</code><b>？</b></p></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="先分三堆，再写" tone="night"><Tabs slideId="demo" follow={[0, 0, 1, 2]} panels={[
    { tab: "每张都有", big: "必填", text: "没有它们，就不算一张发票。", tone: "coral", art: <div className="pile3">{["发票号", "供应商", "日期", "总额"].map((t) => <b key={t}>{t}</b>)}</div> }, { tab: "可能没有", big: "可以空着", text: "单子上没写，就填 null。", tone: "sky", art: <div className="pile3">{["采购单号", "付款期限", "送货日期"].map((t) => <b key={t}>{t}</b>)}</div> }, { tab: "就那几个", big: "给选项，留出口", text: "单据类型，别忘了加一个其他。", tone: "mint", art: <div className="pile3">{["币种", "单据类型"].map((t) => <b key={t}>{t}</b>)}</div> }
  ]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="简历的格子，分三堆"><Sorter practiceId="three-piles" ask="哪一堆？点下面的格子。" done="一个字都不用编" bins={[{ id: "must", label: "必填", sub: "每份都有", tone: "coral" }, { id: "may", label: "可以空着", sub: "可能没写", tone: "sky" }, { id: "enum", label: "给选项", sub: "答案就几个", tone: "mint" }]} items={[
    { id: "name", text: "姓名", tag: "姓名", bin: "must", why: "对，每份都有。" }, { id: "visa", text: "签证类型", tag: "签证类型", bin: "enum", why: "对，记得留一个其他。" }, { id: "linkedin", text: "LinkedIn 链接", tag: "LinkedIn", bin: "may", why: "对，很多人没写。" }, { id: "level", text: "最高学历", tag: "学历", bin: "enum", why: "对，就那几档。" }, { id: "phone", text: "手机号，有的人只留邮箱", tag: "手机号", bin: "may", why: "对，别逼它编号码。" }, { id: "last", text: "上一家公司，应届生没有", tag: "上一家公司", bin: "may", why: "对，没有就空着。" }, { id: "fulltime", text: "想找全职、兼职还是合同工", tag: "工作形式", bin: "enum", why: "对，三个选项加其他。" }, { id: "email", text: "邮箱，报名时一定要留", tag: "邮箱", bin: "must", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这张模具，哪里会出事？"><Spot practiceId="schema-review" ask="点出会出事的三处。" lines={[
    { id: "tool", text: "把“抽送货单”定义成一个工具" }, { id: "no", text: "送货单号：文字，必填" }, { id: "signer", text: "签收人：必填。有的单子没人签", fault: "逼它编，改成可空" }, { id: "total", text: "件数：数字，必填" }, { id: "kind", text: "送货方式，只能选：快递，自提", fault: "没有“其他”" }, { id: "plead", text: "prompt 里写：一定要返回合法 JSON！！", fault: "还在拜托它" }
  ]} /></Frame>,
  <Pits title="三个坑，划掉它" play="strike" pits={[
    { short: "拜托", wrong: "大写一句“必须返回 JSON”，就稳了。", right: "用工具加 schema", why: "一句话是拜托，模具才是保证。" },
    { short: "合格就对", wrong: "格式都合格，数一定没问题。", right: "再算一遍", why: "模具管样子，不管真假。" },
    { short: "全必填", wrong: "每一格都设成必填，信息最全。", right: "可能没有的，让它空着", why: "不然你得到一张填满的假表。" }
  ]} />,
  <Wrap lines={[["给模具", "工具加 schema，格式才一定对"], ["不管真假", "合格不等于正确"], ["让它空着", "可空的可空，选项里留个其他"]]} tomorrow="数不对，怎么让它自己改过来？" />,
  <ClosingSlide links={[
    { kind: "Notebook", title: "Extracting Structured JSON using Claude and Tool Use", why: "看最后的 Example 5，事先不知道有哪些格子", time: "15 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/extracting_structured_json.ipynb" },
    { kind: "官方文档", title: "Structured outputs", why: "看 Invalid outputs，什么时候还是会出错", time: "10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/structured-outputs" },
    { kind: "推荐观看", title: "Strict tool use: Stop rejecting your own calls", why: "Anthropic 官方 YouTube，strict 开和不开各跑一遍，选看", time: "5 分钟", url: "https://www.youtube.com/watch?v=iX5OdlZnmec", pick: true }
  ]} />
];
