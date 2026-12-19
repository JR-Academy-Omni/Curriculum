import { type ReactNode, useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Sorter, Spot, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 17 facts: cca-f-cert-pack/thirty-days/day-17.md, Claude docs "Prompting best practices" (Use examples effectively) and the XML-tags section, exam guide 4.2.
// One thread: a clothing shop asks Claude to read return tickets and hand back three things (category, what the customer wants, reason).

const T1 = "等了两周货没到，把钱退给我，你们太不负责了。", T2 = "你们客服态度也太差了。", T3 = "怎么又没有大一号的？", T4 = "衣服破了个洞，你们看着办吧。";
const RUN_A: [string, string][] = [["类别", "退款"], ["客户要什么", "把钱退回来"], ["理由", "货迟到了两周"]];
const RUN_B = "这位客户想退款，他等了两周货没到，很不满意，理由是货迟到了。";
const RUN_C: [string, string][] = [["类别", "退款"], ["理由", "货迟到了两周"]];

/* ───────────── 同一张工单，跑三次 ───────────── */

const Rows = ({ rows, gap }: { rows: [string, string][]; gap?: string }) => <>{rows.map(([k, v]) => <span key={k}><b>{k}</b>{v}</span>)}{gap && <span className="gone"><b>{gap}</b>漏了</span>}</>;
function Runs({ shown }: { shown: boolean }) {
  return (
    <div className="d17-runs" key={String(shown)}>
      <p className="d17-tk"><b>工单</b>“{T1}”</p>
      <div className="d17-cards">
        <div className="d17-card"><i>第 1 次</i>{<Rows rows={RUN_A} />}</div>
        <div className="d17-card">{shown ? <><i>第 2 次</i><Rows rows={RUN_A} /></> : <><i>第 2 次</i><span className="para">{RUN_B}</span></>}</div>
        <div className="d17-card">{shown ? <><i>第 3 次</i><Rows rows={RUN_A} /></> : <><i>第 3 次</i><Rows rows={RUN_C} gap="客户要什么" /></>}</div>
      </div>
    </div>
  );
}
function MachineSlide() {
  const step = useStep("machine");
  const [mode, setMode] = useState("words");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 3 ? "shown" : "words"); }, [step]);
  const ok = mode === "shown";
  return (
    <Frame slideId="machine" eyebrow="讲解" title="说明写长了，还是三个样" tone="night">
      <Runs shown={ok} />
      <div className="duo even mill-foot"><Switch value={mode} onChange={setMode} options={[{ id: "words", label: "只有说明", good: false }, { id: "shown", label: "加一个例子", good: true }]} /><Verdict good={ok} big={ok ? "一个模样" : "三个样子"}>{ok ? "这样的工单进来，这样的三样出去。" : "前两次样子不同，第三次漏了一样。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── few-shot 是什么 ───────────── */

const Prompt = ({ ex }: { ex?: boolean }) => (
  <div className="d17-prompt">
    <p><b>指令</b>读退货工单，交三样</p>
    {ex && <p className="p-ex"><b>一个例子</b><code>进：{T1}</code><code>出：退款 ｜ 把钱退回来 ｜ 他明确要求退钱</code></p>}
    <p><b>要处理的</b>新的一张工单</p>
  </div>
);
const Reqs = () => <div className="d17-reqs"><p className="on"><b>请求 1</b>带着例子，照着写</p><p><b>请求 2</b>没再带，又回到 zero-shot</p></div>;
const Bar = () => <div className="d17-bar"><i className="a">指令</i><i className="b">例子</i><i className="b">例子</i><i className="b">例子</i><i className="c">要处理的工单</i></div>;

const WhatSlide = () => (
  <Frame slideId="what" eyebrow="讲解" title="few-shot，到底是什么"><Tabs slideId="what" follow={[1, 1, 0, 2, 3]} panels={[
    { tab: "没有例子", big: "zero-shot", text: "只有文字说明，格式靠它自己理解。", tone: "sky", art: <Prompt /> },
    { tab: "放进例子", big: "few-shot", text: "一个例子，就是一份输入加上你想要的输出。", tone: "mint", art: <Prompt ex /> },
    { tab: "不是训练", big: "只管这一次", text: "模型没有变。下一次请求，例子要再带上。", tone: "sun", art: <Reqs /> },
    { tab: "要占位置", big: "少而准", text: "例子每次都占上下文，官方建议三到五个。", tone: "coral", art: <Bar /> }
  ]} /></Frame>
);

/* ───────────── 格式稳了 ───────────── */

const CHIPS = ["类别", "要什么", "理由"];
const Cmt = ({ text, on }: { text: ReactNode; on: number[] }) => <div className="d17-cmt"><p>{text}</p><div>{CHIPS.map((c, i) => <i key={c} className={on.includes(i) ? "on" : ""}>{c}</i>)}</div></div>;
const BeforeOuts = () => <div className="d17-cmts"><Cmt text="类别：退款｜客户要什么：把钱退回来｜理由：货迟到了两周" on={[0, 1, 2]} /><Cmt text={RUN_B} on={[0, 1, 2]} /><Cmt text="类别：退款｜理由：货迟到了两周" on={[0, 2]} /></div>;
const AfterOuts = () => <div className="d17-cmts slim"><Cmt text={<>“{T1}”<br />退款 · 把钱退回来 · 他明确要求退钱</>} on={[0, 1, 2]} /><Cmt text={<>“{T2}”<br />退款 · 要个说法 · 客户很不满意</>} on={[0, 1, 2]} /><Cmt text={<>“{T3}”<br />退款 · 要大一号 · 缺货</>} on={[0, 1, 2]} /></div>;
const ExampleOut = () => (
  <dl className="d17-sample"><dt>工单</dt><dd>{T1}</dd><dt>类别</dt><dd>退款</dd><dt>客户要什么</dt><dd>把钱退回来</dd><dt>理由</dt><dd>他明确要求退钱，货迟到只是背景</dd></dl>
);
const FormatSlide = () => (
  <Frame slideId="format" eyebrow="讲解" title="第一个例子放进去，格式稳了"><Tabs slideId="format" follow={[1, 1, 1, 2, 2]} panels={[
    { tab: "改前", big: "三个样", text: "只有说明，同一张工单跑出三个样子。", tone: "coral", art: <BeforeOuts /> },
    { tab: "放一个例子", big: "三样写全", text: "类别、客户要什么、理由，都给它看一遍。", tone: "sun", art: <ExampleOut /> },
    { tab: "改后", big: "都是三行", text: "格式稳了。可类别那一行，全是退款。", tone: "mint", art: <AfterOuts /> }
  ]} /></Frame>
);

/* ───────────── 包起来 ───────────── */

const PARTS: [string, string, string, string][] = [["instructions", "<instructions>", "读退货工单，交三样", "t-sun"], ["context", "<context>", "我们是一家卖衣服的网店", "t-pink"], ["example", "<examples> › <example>", "工单 → 退款，把钱退回来，理由", "t-mint"], ["input", "<input>", "“请问快递到哪里了？”", "t-sky"]];
function WrapSlide() {
  const step = useStep("wrapit");
  const [mode, setMode] = useState("mix");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "tag" : "mix"); }, [step]);
  const tag = mode === "tag";
  return (
    <Frame slideId="wrapit" eyebrow="讲解" title="几个，怎么包起来">
      <p className="d17-count"><span>官方文档 3–5 个</span><span>考试指南（含糊场景）2–4 个</span><b>都是少而准</b></p>
      <div className="duo even">
        <div className={`wrapbox ${mode}`} key={mode}>{PARTS.map(([name, code, text, tone]) => <p key={name} className={tag ? tone : ""}>{tag && <code>{code}</code>}<b>{text}</b></p>)}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "mix", label: "混在一起", good: false }, { id: "tag", label: "包起来", good: true }]} /><Verdict good={tag} big={tag ? "分得清" : "哪句是活？"}>{tag ? "标签名前后一致，一看就懂。" : "它会把例子，也当成要处理的工单。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 偏食，也要像真工单 ───────────── */

const FEED = { same: ["退款", "退款", "退款", "退款"], mix: ["退款", "投诉", "咨询", "物流"] };
const TICKETS: [string, string][] = [[`“${T2}”`, "投诉"], [`“${T3}”`, "咨询"], ["“货到哪了？”", "物流"]];
type Mode = "same" | "mix" | "stiff" | "real";
function PickySlide() {
  const step = useStep("picky");
  const [mode, setMode] = useState<Mode>("same");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 5 ? "real" : step >= 4 ? "stiff" : step >= 2 ? "mix" : "same"); }, [step]);
  const real = mode === "stiff" || mode === "real";
  const mix = mode === "mix";
  return (
    <Frame slideId="picky" eyebrow="讲解" title="例子要多样，也要像真工单" tone="night">
      {real ? (
        <div className="d17-real" key={mode}>
          <p className="job"><b>要处理的真工单</b>衣服 size 不对，穿不了，咋办</p>
          <p className={`eg ${mode}`}><b>给它的例子</b>{mode === "stiff" ? "尊敬的客服：本人申请退还货款。" : "这件 M 码太小，穿不上，能退吗"}</p>
        </div>
      ) : (
        <div className="feed" key={mode}><div className="plate"><p>喂进去的例子</p>{FEED[mode as "same" | "mix"].map((f, i) => <b key={i} className={`f-${f}`}>{f}</b>)}</div>
          <ul>{TICKETS.map(([t, right]) => <li key={t}><span>{t}</span><b className={mix ? `f-${right}` : "f-退款"}>{mix ? right : "退款"}</b><em>{mix ? "✓" : "✕"}</em></li>)}</ul></div>
      )}
      <div className="feed-foot"><Switch value={mode} onChange={(id) => setMode(id as Mode)} options={[{ id: "same", label: "全是退款", good: false }, { id: "mix", label: "四种各一个", good: true }, { id: "stiff", label: "客服腔", good: false }, { id: "real", label: "真工单", good: true }]} />
        {real && <Verdict good={mode === "real"} big={mode === "real" ? "像真工单" : "对不上"}>{mode === "real" ? "口气、错字都留着。" : "学到的写法，和真工单不挨着。"}</Verdict>}</div>
    </Frame>
  );
}

/* ───────────── 挑含糊的 ───────────── */

const Ticket = ({ text, marks, to }: { text: string; marks: string[]; to: string }) => <div className="ticket"><p>{text}</p><div>{marks.map((m) => <i key={m} className={m === to ? "yes" : ""}>{m}</i>)}</div></div>;

/* ───────────── 把理由写进例子 ───────────── */

function ReasonSlide() {
  const step = useStep("reason");
  const [mode, setMode] = useState("bare");
  useEffect(() => { if (Number.isFinite(step)) setMode(step === 3 ? "bare" : step >= 2 ? "why" : "bare"); }, [step]);
  const why = mode === "why";
  return (
    <Frame slideId="reason" eyebrow="讲解" title="把理由写进例子">
      <div className="duo even">
        <div className="d17-ex" key={mode}>
          <p><b>进</b>{T1}</p>
          <p><b>出 · 类别</b>退款</p>
          {why ? <><p><b>客户要什么</b>把钱退回来</p><p className="because"><b>理由</b>他明确要求退钱。货迟到是背景，生气是情绪。</p></> : <p className="blank"><b>理由</b>（只写了类别）</p>}
        </div>
        <div className="side-col">
          <div className="d17-new"><b>新来的工单</b><p>“{T4}”</p></div>
          <Switch value={mode} onChange={setMode} options={[{ id: "bare", label: "只有类别", good: false }, { id: "why", label: "类别加理由", good: true }]} />
          <Verdict good={why} big={why ? "归投诉" : "只能猜"}>{why ? "他没提明确要求，不替他决定成退款。" : "例子里没有，只能找最像的那一条。"}</Verdict>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 代码审查：四样、误报 ───────────── */

const CHIPS4 = ["位置", "问题", "严重", "建议"];
const Cmt4 = ({ text, on }: { text: string; on: number[] }) => <div className="d17-cmt"><p>{text}</p><div>{CHIPS4.map((c, i) => <i key={c} className={on.includes(i) ? "on" : ""}>{c}</i>)}</div></div>;
const BadCmts = () => <div className="d17-cmts"><Cmt4 text="这里不好。" on={[]} /><Cmt4 text="第 42 行，SQL 是拼出来的。" on={[0, 1]} /><Cmt4 text="退款那段，catch 是空的，严重。" on={[1, 2]} /></div>;
const ExampleCmt = () => (
  <dl className="d17-sample"><dt>位置</dt><dd>第 42 行</dd><dt>问题</dt><dd>用户输入直接拼进 SQL 语句，会被注入</dd><dt>严重程度</dt><dd>严重</dd><dt>建议</dt><dd>改成参数化查询</dd></dl>
);
type Ln = [string, ("bad" | "ok")?];
const Code = ({ lines, note }: { lines: Ln[]; note: string }) => <div className="d17-codewrap"><pre className="d17-code">{lines.map(([t, k], i) => <span key={i} className={k}>{t}</span>)}</pre><p className="d17-note">{note}</p></div>;
const ReviewSlide = () => (
  <Frame slideId="review" eyebrow="讲解" title="技术同事的审查机器人"><Tabs slideId="review" follow={[0, 0, 1, 1, 2, 3, 3, 4]} panels={[
    { tab: "改前", big: "参差不齐", text: "指令写了“说清问题在哪、有多严重”，评论还是三个样。", tone: "pink", art: <BadCmts /> },
    { tab: "四样写全", big: "位置问题严重建议", text: "给一条写全的例子，后面的评论就都带着这四样。", tone: "sun", art: <ExampleCmt /> },
    { tab: "真问题", big: "要报", text: "错误被悄悄吞掉，没人知道扣款失败。", tone: "coral", art: <Code note="严重 · 至少记日志，再把错误抛出去" lines={[["try {"], ["  await charge(order);"], ["} catch (e) {", "bad"], ["}", "bad"]]} /> },
    { tab: "可以接受", big: "不报", text: "有日志，默认值是故意的，失败查得到。", tone: "mint", art: <Code note="不用报 · 失败有记录，默认值是有意的" lines={[["try {"], ["  rate = await getRate(cur);"], ["} catch (e) {"], ['  log.warn("rate down", e);', "ok"], ["  rate = DEFAULT_RATE;", "ok"], ["}"]]} /> },
    { tab: "分支没测", big: "团队定规矩", text: "我们团队定：处理钱的失败分支必须有测试，所以报。", tone: "sky", art: <Code note="报 · 补一条退款失败的测试" lines={[["✓ refund succeeds"], ["✗ refund fails  (没有测试)", "bad"]]} /> }
  ]} /></Frame>
);

/* ───────────── 文档长得不一样 ───────────── */

const Pair = ({ a, b }: { a: [string, string]; b: [string, string] }) => <div className="d17-pair"><p><b>{a[0]}</b>{a[1]}</p><p><b>{b[0]}</b>{b[1]}</p></div>;
const Spoons = () => <div className="d17-spoon"><p className="src">送货单：纽扣小半箱，布料两大卷</p><p className="no"><b>没有例子</b>约 4 公斤<small>原文没说过</small></p><p className="yes"><b>有例子</b>数量 2 ｜ 单位 大卷<small>原样保留，不换算</small></p></div>;
const LayoutsSlide = () => (
  <Frame slideId="layouts" eyebrow="讲解" title="文档长得不一样"><Tabs slideId="layouts" follow={[0, 0, 1, 2, 2]} panels={[
    { tab: "引用写在哪", big: "两种都要见过", text: "研究资料里，括号在句子后面，或者集中在文末。", tone: "sky", art: <Pair a={["写在句子里", "……效果显著（Chen, 2021）。"]} b={["集中在文末", "……效果显著。 参考文献：Chen (2021) ……"]} /> },
    { tab: "方法写在哪", big: "有节，或散着", text: "单独一节 Methods，或藏在正文细节里。", tone: "mint", art: <Pair a={["单独一节", "Methods：线上问卷，随机抽取受访者"]} b={["散在正文", "……我们通过线上问卷，随机抽取受访者……"]} /> },
    { tab: "口语计量", big: "原样保留", text: "两大卷、小半箱，不换算，也不编数字。", tone: "coral", art: <Spoons /> }
  ]} /></Frame>
);

/* ───────────── 字段不对 ───────────── */

const Invoice = ({ foot, value, tag }: { foot: string; value: string; tag: string }) => <div className="d17-inv"><p><b>供应商发票 2291</b><span>Total 1,320.00</span></p><p className="foot">{foot}</p><p className="out">tax_id<i>{value}</i><small>{tag}</small></p></div>;
const Fork = () => <div className="d17-fork"><p className="q">回去翻原文：有这个信息吗？</p><p className="y"><b>有</b>它没找到，加例子</p><p className="n"><b>没有</b>它却填了，字段改可空</p><p className="z"><b>没有</b>字段也空着，本来就对</p></div>;
const EmptySlide = () => (
  <Frame slideId="empty" eyebrow="讲解" title="字段不对，两种病根"><Tabs slideId="empty" follow={[0, 0, 1, 1, 2, 2, 2]} panels={[
    { tab: "发票 A", big: "该有，却空着", text: "税号在页脚，叫 Tax ref，字段却是空的。加页脚写法的例子。", tone: "sky", art: <Invoice foot="页脚　Tax ref: 7741-208" value="（空）" tag="原文有，没找到" /> },
    { tab: "发票 B", big: "不该有，却填了", text: "整张发票没有税号，它却填了一个。字段改成可空。", tone: "coral", art: <Invoice foot="页脚　（没有税号）" value="7741-208" tag="编出来的" /> },
    { tab: "怎么分", big: "回去翻原文", text: "有，就是没找到。没有，空着本来就对。", tone: "mint", art: <Fork /> }
  ]} /></Frame>
);

/* ───────────── 选错工具 ───────────── */

const Tool = ({ name, text, long }: { name: string; text: string; long?: boolean }) => <p className={`d17-tool${long ? " long" : ""}`}><code>{name}</code>{text}</p>;
const ToolArt = ({ n }: { n: 0 | 1 | 2 }) => n === 0 ? (
  <div className="d17-tools"><Tool name="get_order" text="查订单信息" /><Tool name="get_member" text="查会员资料" /><p className="d17-note">分不出谁是谁</p></div>
) : n === 1 ? (
  <div className="d17-tools"><Tool long name="get_order" text="按订单号查订单，含发货状态。顾客给了单号，就用它。" /><p className="d17-ask">“单号 8841，发货了没”<i>→ get_order</i></p></div>
) : (
  <div className="d17-tools"><p className="d17-ask">“我那个单子怎么回事”<i>→ 还是会选错</i></p><p className="d17-eg"><b>加 2–4 个例子</b>进：我那个单子怎么回事<br />用：get_order，因为他在说订单，不是账号资料</p></div>
);
const ToolSlide = () => (
  <Frame slideId="toolpick" eyebrow="讲解" title="选错工具，什么时候轮到例子"><Tabs slideId="toolpick" follow={[0, 0, 1, 2, 2]} panels={[
    { tab: "描述太短", big: "先改描述", text: "只有一句话，两个工具分不开。", tone: "sun", art: <ToolArt n={0} /> },
    { tab: "描述清楚了", big: "已经选对", text: "写明了什么时候用，这一类请求就稳了。", tone: "mint", art: <ToolArt n={1} /> },
    { tab: "含糊的请求", big: "这时加例子", text: "只剩某类含糊请求出错，才写带理由的例子。", tone: "sky", art: <ToolArt n={2} /> }
  ]} /></Frame>
);

/* ───────────── 考试里怎么读英文题 ───────────── */

const OPTS = ["Rewrite the instructions to be twice as long.", "Add examples that show the full three-part output.", "Set the temperature to 0.", "Add a second call that rewrites each output into one format."];
function ExamSlide() {
  const step = useStep("exam");
  const all = !Number.isFinite(step);
  const lit1 = all || step >= 1, lit2 = all || step >= 2;
  return (
    <Frame slideId="exam" eyebrow="讲解" title="考试里怎么读英文题">
      <p className="d17-stem">A returns-ticket classifier <em className={lit1 ? "lit" : ""}>already has detailed instructions</em>: return the category, what the customer wants, and the reason. Even so, its output is <em className={lit2 ? "lit" : ""}>inconsistent</em>. What is the best next change?</p>
      <ol className="d17-opts">{OPTS.map((t, i) => {
        const cur = !all && step === 3 + i, past = !all && step > 3 + i, right = i === 1;
        const state = all ? (right ? "right" : "") : cur ? (right ? "right now" : "now") : past ? (right ? "right" : "out") : (right && step > 6 ? "right" : "");
        return <li key={t} className={state}><i>{"ABCD"[i]}</i><span>{t}</span></li>;
      })}</ol>
    </Frame>
  );
}

const CuesSlide = () => (
  <Frame slideId="cues" eyebrow="讲解" title="换了线索，答案怎么变"><Steps slideId="cues" follow={[1, 2, 3, 3]} rows={[
    { k: "加例子", v: "detailed instructions · inconsistent", tone: "mint" },
    { k: "改描述", v: "the descriptions are minimal", tone: "sun" },
    { k: "字段可空", v: "the value is not in the source", tone: "coral" },
    { k: "加校验", v: "the totals do not match", tone: "sky" }
  ]} says={["指令已详细，输出不一致。", "描述太简短，先改描述。", "原文里没有，字段可空。", "总数对不上，加校验。"]} /></Frame>
);

export const slides = [
  <Cover title={["同样的工单", "三个样子？"]} lead="退货工单每次交出来的样子都不一样。给它看例子，可有些毛病，给例子也没用。" chips={["3 次提问", "动手做 2 件"]} orbit={["<example>", "3–5 个", "理由"]} art={<Runs shown />} />,
  <MachineSlide />, <WhatSlide />, <FormatSlide />, <WrapSlide />, <PickySlide />,
  <Frame slideId="edge" eyebrow="讲解" title="挑那些容易搞混的"><Tabs slideId="edge" follow={[0, 0, 1, 2]} panels={[
    { tab: "什么都有一点", big: "归退款", text: "他明确提了要求，就按要求归，不归物流，也不归投诉。", tone: "coral", art: <Ticket text={`“${T1}”`} marks={["物流", "退款", "投诉"]} to="退款" /> }, { tab: "只是生气", big: "归投诉", text: "骂了一通，没提任何要求，没有要求可以按。", tone: "sun", art: <Ticket text={`“${T2}”`} marks={["投诉"]} to="投诉" /> }, { tab: "像抱怨，其实在问", big: "归咨询", text: "他想知道有没有大一号，是在问商品信息。", tone: "sky", art: <Ticket text={`“${T3}”`} marks={["投诉", "咨询"]} to="咨询" /> }
  ]} /></Frame>,
  <ReasonSlide />, <ReviewSlide />, <LayoutsSlide />, <EmptySlide />,
  <Check slideId="nullcheck" practiceId="empty-or-missing" question="A contract extractor often returns an empty expiry_date, though the date is in an appendix as “valid through”. What is the best next step?" options={[
    ["Make the field nullable.", "wrong:nullable"], ["Lower the temperature to 0.", "wrong:temp"], ["Add examples with appendix dates.", "correct"], ["Tell it to be more careful.", "wrong:careful"]
  ]} art={<div className="d17-contract"><p className="a"><b>附件 2</b>valid through 30 June</p><p className="o">expiry_date<i>（空）</i></p></div>} />,
  <ToolSlide />,
  <Frame slideId="cure" eyebrow="讲解" title="先找病根，再开药" tone="night"><Steps slideId="cure" follow={[0, 0, 1, 2, 3, 4]} rows={[
    { k: "样子乱，含糊判不准", v: "给例子", tone: "mint", note: "例子" }, { k: "原文有，却抽不到", v: "给例子，示范那种写法", tone: "mint", note: "例子" }, { k: "描述只有一句话", v: "先改描述", tone: "sun", note: "描述" }, { k: "原文没有，却填了", v: "字段允许为空", tone: "coral", note: "字段" }, { k: "加起来对不上", v: "加一步校验", tone: "sky", note: "校验" }
  ]} says={["例子把空间收窄，把界线演示出来。", "它没见过这种写法，给它看。", "它挑工具看描述，依据缺了一块。", "必填在逼它交差，例子教不了。", "例子不会替它算账。"]} /></Frame>,
  <Check slideId="check" practiceId="off-topic" question="Your input is résumés that mix Chinese and English. Your three examples are English news articles. What is wrong?" options={[
    ["Three examples are too few.", "wrong:few"], ["They do not look like the real input.", "correct"], ["They need more tags.", "wrong:tags"], ["Examples must not be in English.", "wrong:english"]
  ]} art={<div className="mismatch"><p><b>要干的活</b>张明 · Data Analyst</p><p><b>给的例子</b>Markets rose on Friday…</p></div>} />,
  <Check slideId="check2" practiceId="one-left" question="With three examples, most tickets are right. One kind still fails: anger with no request. What next?" options={[
    ["Make the three examples longer.", "wrong:longer"], ["Remove them and start again.", "wrong:restart"], ["Write “ALWAYS be accurate”.", "wrong:loud"], ["Add one example of that kind.", "correct"]
  ]} art={<div className="slots4"><b>退款</b><b>咨询</b><b>物流</b><i>缺一块</i></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="从零写第一个例子"><Steps slideId="demo" look="code" follow={[0, 1, 2, 3, 4, 5]} rows={[
    { k: "先定规则", v: "有要求按要求归", tone: "sun" }, { k: `进：“${T1}”`, v: "用原话", tone: "sky" }, { k: "出：退款 · 把钱退回来 · 理由", v: "三样写全", tone: "mint" }, { k: "再写两个", v: "投诉、咨询", tone: "coral" }, { k: "拿新工单试", v: "一二十张没见过的", tone: "pink" }, { k: "缺哪种补哪种", v: "别把原来的改长", tone: "sun" }
  ]} says={["规则不先定，例子就是乱的。", "错字都留着，真的就长这样。", "三样都要有，理由别省。", "三个例子，三个边界，已经能用。", "看哪种边界还在出错。", "也可以请 Claude 看看够不够多样。"]} /></Frame>,
  <ExamSlide />, <CuesSlide />,
  <Frame slideId="practice" eyebrow="你来做" title="只能放三条，挑哪三条？"><Spot practiceId="pick-three" ask="点出最值得当例子的三条。" lines={[
    { id: "plain", text: "“我要退款。”" }, { id: "both", text: "“货迟到了，气死我，钱退回来！”", fault: "混着三种意思" }, { id: "track", text: "“请问快递到哪里了？”" }, { id: "angry", text: "“再也不买你们家的了！”", fault: "光生气，没要求" }, { id: "size", text: "“这件有 L 码吗？”" }, { id: "fake", text: "“又没货？蓝色的什么时候有？”", fault: "像抱怨，其实在问" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="九个毛病，开对药" tone="night"><Sorter practiceId="right-medicine" ask="开哪种药？点下面的格子。" done="药到病除" bins={[{ id: "ex", label: "给例子", sub: "样子乱 · 原文有", tone: "mint" }, { id: "desc", label: "改描述", sub: "拿错工具", tone: "sun" }, { id: "field", label: "改字段", sub: "原文没有", tone: "coral" }, { id: "sum", label: "去核对", sub: "算错账", tone: "sky" }]} items={[
    { id: "table", text: "抽出来的明细，有时是表格，有时是一段话", tag: "表格/段落", bin: "ex", why: "对，给它看你要哪种。" }, { id: "wrongtool", text: "工具描述只有一句话，该查订单时它总去查会员", tag: "查错", bin: "desc", why: "对，先看描述。" }, { id: "taxid", text: "发票上没有税号，它填了一个", tag: "假税号", bin: "field", why: "对，别逼它填。" }, { id: "sum", text: "每行加起来，跟总额差 10 块", tag: "差 10 块", bin: "sum", why: "对，让程序算一遍。" }, { id: "name", text: "同一个职位，有时写工程师，有时写 Engineer", tag: "两种叫法", bin: "ex", why: "对，给它看统一的写法。" }, { id: "foot", text: "税号写在页脚，叫 Tax ref，字段却返回空", tag: "页脚号", bin: "ex", why: "对，原文有，给它看页脚的写法。" }, { id: "member", text: "工具描述只有一句话，该查天气时它去搜新闻", tag: "搜新闻", bin: "desc", why: "对，还是描述。" }, { id: "attach", text: "到期日写在合同附件里，字段却返回空", tag: "附件日", bin: "ex", why: "对，原文有，给它看从附件抽取的例子。" }, { id: "date", text: "合同里没写到期日，它给了一个", tag: "假日期", bin: "field", why: "" }
  ]} /></Frame>,
  <Frame slideId="verify" eyebrow="常见错误" title="四个常见的坑"><Steps slideId="verify" follow={[0, 1, 2, 3]} rows={[
    { k: "把说明加长", v: "加了三段，格式还是飘", tone: "coral", note: "坑一" }, { k: "只放退款例子", v: "骂人的、问尺码的，全标退款", tone: "sun", note: "坑二" }, { k: "自己写客服腔", v: "和真工单的口气对不上", tone: "sky", note: "坑三" }, { k: "加二十个例子", v: "查订单的描述还是一句话", tone: "mint", note: "坑四" }
  ]} says={["说明越长，越容易打架和漏。", "例子里有什么，它就觉得都长那样。", "例子要像真工单。", "它挑工具主要看描述。"]} /></Frame>,
  <Wrap title="回到那张退货工单" lines={[["先看指令", "清楚了还不稳，给 3–5 个例子"], ["挑例子", "像真工单，不重样，有理由"], ["没用就回头", "看原文和工具描述"]]} tomorrow="格式怎么保证对？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Prompting best practices", why: "看 Use examples effectively，几个、怎么挑、怎么包", time: "10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
    { kind: "官方课程", title: "Providing examples", why: "加例子前后差在哪，不登录也能看", time: "5 分钟", url: "https://academy.claude.com/courses/building-with-the-claude-api/providing-examples" }
  ]} />
];
