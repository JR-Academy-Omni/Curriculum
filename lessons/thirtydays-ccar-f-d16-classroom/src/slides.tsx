import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Dial, Pits, Sorter, Steps, Switch, Tabs, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 16 facts: cca-f-cert-pack/thirty-days/day-16.md, Claude docs "Prompting best practices" (Be clear and direct).

const Ruler = () => <div className="ruler" data-free><p>仔细一点</p><div>{Array.from({ length: 21 }, (_, i) => <i key={i} />)}</div></div>;

/* ───────────── 同一句话 ───────────── */

function SwingSlide() {
  const step = useStep("swing");
  const taught = !Number.isFinite(step) ? 1 : step <= 0 ? 0 : step === 1 ? 1 : 2;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return (
    <Frame slideId="swing" eyebrow="讲解" title="同一句话，两个结果">
      <div className="cvs">{["第一份简历", "第二份简历"].map((name, i) => <div key={name} className={at > i ? (i === 0 ? "red" : "pass") : ""}><p>{name}</p><u /><u /><b>负责端到端交付</b><u />{at > i && <em>{i === 0 ? "不专业" : "没问题"}</em>}</div>)}</div>
      <div className="stage-foot"><p>{["它要审两份，里面有同一句话。", "这一份，它标了。", "一模一样的话，这次放过了。"][at]}</p><button type="button" className="go-btn" onClick={() => setAt((at + 1) % 3)}>{at < 2 ? "审一份" : "从头再看"}</button></div>
    </Frame>
  );
}

/* ───────────── 越说越重 ───────────── */

const VOL = ["保守一点", "非常保守一点！", "必须绝对保守！！！"];
function LoudSlide() {
  const step = useStep("loud");
  const [v, setV] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) setV(step <= 0 ? 0 : 2); }, [step]);
  return (
    <Frame slideId="loud" eyebrow="讲解" title="加三个感叹号，也没用" tone="night">
      <div className="duo even">
        <div className="side-col"><p className={`yell y${v}`} key={v}>{VOL[v]}</p><Dial label="说得多重" min={0} max={2} value={v} onChange={setV} /></div>
        <ul className="blank3">{["要标什么", "放过什么", "碰到什么才算"].map((t) => <li key={t}><b>{t}</b><span>空的</span></li>)}</ul>
      </div>
    </Frame>
  );
}

/* ───────────── 废话和真话 ───────────── */

const NOTES: [string, boolean][] = [["变量名 a 不够清楚", false], ["用户输入直接拼进了查询", true], ["函数名建议用动词", false], ["名字太长了", false], ["列表为空时会崩", true], ["建议改名叫 total", false], ["这个缩写不好懂", false], ["名字和文件不一致", false]];
function NoiseSlide() {
  const step = useStep("noise");
  const [mode, setMode] = useState("on");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "off" : "on"); }, [step]);
  const off = mode === "off";
  return (
    <Frame slideId="noise" eyebrow="讲解" title="废话太多，真话也没人看">
      <ul className={`notes8${off ? " off" : ""}${step === 1 ? " hint" : ""}`}>{NOTES.map(([t, real]) => <li key={t} className={real ? "real" : "fluff"}>{t}</li>)}</ul>
      <div className="duo even notes-foot"><Switch value={mode} onChange={setMode} options={[{ id: "on", label: "起名字，也报", good: false }, { id: "off", label: "先关掉这一类", good: true }]} /><p key={mode}>{off ? "两条，条条都值得看。" : "八条，你会看到第几条？"}</p></div>
    </Frame>
  );
}

const Code = ({ lines }: { lines: string[] }) => <pre className="snip">{lines.map((l, i) => <span key={i}>{l}</span>)}</pre>;

export const slides = [
  <Cover title={["“仔细一点”", "是多仔细"]} lead="它听不懂态度，听得懂尺子。今天把一句空话，改成能检查的。" chips={["2 次提问", "动手做 2 件"]} orbit={["标什么", "放过什么", "才算"]} art={<Ruler />} />,
  <SwingSlide />,
  <Frame slideId="three" eyebrow="讲解" title="说清三样，它就不用猜" tone="night"><Steps slideId="three" follow={[0, 1, 2, 2]} rows={[
    { k: "要标什么", v: "编的公司，编的数字", tone: "coral" }, { k: "放过什么", v: "中英混着写，排版喜好", tone: "mint" }, { k: "碰到什么才算", v: "整份简历里，找不到出处", tone: "sun" }
  ]} says={["说出具体的东西。", "不写，它就自己定。", "同事不用问你，也答得一样。"]} /></Frame>,
  <LoudSlide />, <NoiseSlide />,
  <Frame slideId="levels" eyebrow="讲解" title="什么叫严重，给它看一段"><Tabs slideId="levels" follow={[0, 0, 0, 2]} panels={[
    { tab: "严重", big: "会出大事", text: "用户打的字，直接拼进了数据库语句。", tone: "coral", art: <Code lines={["sql = \"… WHERE id=\"", "      + userInput"]} /> }, { tab: "一般", big: "有时会崩", text: "列表是空的，就取不到第一个。", tone: "sun", art: <Code lines={["first = items[0]", "show(first.name)"]} /> }, { tab: "小建议", big: "对，但啰嗦", text: "能写短一点，结果一样。", tone: "sky", art: <Code lines={["if (ok === true)", "  return true"]} /> }
  ]} /></Frame>,
  <Check slideId="check" practiceId="colleague-asks" question="You hand your new rule to a colleague. They try it on one résumé and ask you, “Does this one count?” What does that tell you?" options={[
    ["The colleague read it wrong.", "wrong:blame"], ["The model will cope, so it is fine.", "wrong:fine"], ["The rule is not clear enough yet.", "correct"], ["The rule is too short.", "wrong:short"]
  ]} art={<div className="asking"><p>“这个，算不算？”</p><b>规矩里，没写</b></div>} />,
  <Check slideId="check2" practiceId="let-go" question="The reviewer keeps reporting “missing null check”, even when the line above already checks it. What should you add?" options={[
    ["Say when it does not count.", "correct"], ["Tell it to be more careful.", "wrong:careful"], ["Turn off every comment.", "wrong:off"], ["Ask it to report more.", "wrong:more"]
  ]} art={<Code lines={["if (!user) return", "show(user.name)", "// “没检查空值”？"]} />} />,
  <Frame slideId="demo" eyebrow="老师演示" title="改掉一句空话" tone="night"><Steps slideId="demo" rows={[
    { k: "原来", v: "仔细审查，只报重要的，保守一点", tone: "coral", note: "没法检查" }, { k: "报", v: "会算错的，会漏数据的", tone: "sun" }, { k: "不报", v: "起名字，空行，格式", tone: "mint" }, { k: "才算", v: "说得出哪一行，什么输入会出错", tone: "sky" }
  ]} says={["重要，保守，都要靠猜。", "写具体的后果。", "交给格式化工具。", "说不出，就别报。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="把重要的投诉挑出来"><Builder practiceId="rewrite-prompt" name="改好以后" slots={[
    { id: "flag", label: "挑什么", ask: "第一格，挑什么？", right: "要退款的，说受了伤的", wrong: ["看着挺严重的", "客户很生气的"], seat: 2 },
    { id: "skip", label: "放过什么", ask: "第二格，放过什么？", right: "只问进度的，夸我们的", wrong: ["不重要的", "你觉得可以不管的"], seat: 0 },
    { id: "when", label: "碰到什么才算", ask: "第三格，碰到什么才算？", right: "信里写了订单号和要求", wrong: ["你很有把握的时候", "语气够强烈"], seat: 1 },
    { id: "level", label: "急和不急", ask: "怎么让它分得清急不急？", right: "每一档，放一条真实的原话", wrong: ["写一句“请准确分级”", "最多只许标三条急的"], seat: 0 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="能检查，还是空话" tone="night"><Sorter practiceId="rule-or-mood" ask="哪一边？点下面的格子。" done="筛子，拿好了" bins={[{ id: "rule", label: "能检查", sub: "说得出对还是错", tone: "mint" }, { id: "mood", label: "空话", sub: "要靠感觉", tone: "coral" }]} items={[
    { id: "senior", text: "只报资深工程师会在意的", tag: "资深会在意", bin: "mood", why: "对，十个人十个答案。" }, { id: "line", text: "说不出第几行，就别报", tag: "第几行", bin: "rule", why: "对，一查就知道。" }, { id: "tone", text: "语气要专业", tag: "要专业", bin: "mood", why: "对，哪种专业？没说。" }, { id: "source", text: "数字在文件里找不到出处，才标", tag: "找出处", bin: "rule", why: "对，翻一遍就知道。" }, { id: "best", text: "用你的最佳判断", tag: "最佳判断", bin: "mood", why: "对，问题又扔回去了。" }, { id: "skip", text: "generated 文件夹里的，一律不看", tag: "跳过文件夹", bin: "rule", why: "对，看名字就行。" }, { id: "sure", text: "有把握再说", tag: "有把握", bin: "mood", why: "" }
  ]} /></Frame>,
  <Pits title="这三句，对还是不对？" play="judge" pits={[
    { short: "写重", wrong: "写得更重一点，它就更准。", right: "不对，还是空的", why: "声音大了，标准没多一条。" },
    { short: "只写报", wrong: "写清楚要报什么，就够了。", right: "不对，还要写放过什么", why: "不写，它就替你决定。" },
    { short: "留着", wrong: "误报多的那类先留着，慢慢会好。", right: "不对，先关掉", why: "不然大家连真问题也不看了。" }
  ]} />,
  <Wrap lines={[["三样", "标什么，放过什么，碰到什么才算"], ["给它看", "每一档，放一段真的"], ["先关掉", "废话最多的那类，改好再开"]]} tomorrow="什么时候，一个例子顶得上十句话？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Prompting best practices", why: "看 Be clear and direct，有改前改后的对比", time: "10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices" },
    { kind: "推荐观看", title: "Claude Code Review, explained", why: "Anthropic 官方 YouTube，怎么让意见值得信，选看", time: "7 分钟", url: "https://www.youtube.com/watch?v=ghg9q7ptPtg", pick: true }
  ]} />
];
