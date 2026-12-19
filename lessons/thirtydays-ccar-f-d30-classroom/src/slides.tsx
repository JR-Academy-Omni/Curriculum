import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Dial, Pits, Sorter, Steps, Switch, Verdict, Wrap, range, vars } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 30 facts: cca-f-cert-pack/thirty-days/day-30.md; retakes, renewal, appeals: CLAUDE_CERT_FAMILY.md.

/* ───────────── 有快有慢 ───────────── */

const QS = [0, 0, 1, 0, 1, 0, 0, 1];
function MixSlide() {
  const step = useStep("mix");
  const [mode, setMode] = useState("same");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 1 ? "mix" : "same"); }, [step]);
  const mix = mode === "mix";
  return (
    <Frame slideId="mix" eyebrow="讲解" title="快的省下来，喂给慢的">
      <div className="tape">{QS.map((slow, i) => <span key={i} className={slow ? "slow" : ""} style={vars({ "--w": !mix ? 2 : slow ? 2.85 : 1.15 })} data-free><b>{slow ? "场景" : "概念"}</b><em>{!mix ? "2" : slow ? "3" : "1+"}</em></span>)}<i className="spare" style={vars({ "--w": mix ? 1.7 : 0 })} /></div>
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "same", label: "每道两分钟", good: false }, { id: "mix", label: "有快有慢", good: true }]} /><Verdict good={mix} big={mix ? "省出时间，回头看" : "场景题，读不完"}>{mix ? "第一遍九十五到一百分钟。" : "概念题，又用不了那么久。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 先选，再标记 ───────────── */

function StuckSlide() {
  const step = useStep("stuck");
  const [mode, setMode] = useState("blank");
  useEffect(() => { if (Number.isFinite(step)) setMode(step === 2 ? "blank" : "pick"); }, [step]);
  const pick = mode === "pick";
  return (
    <Frame slideId="stuck" eyebrow="讲解" title="九十秒没头绪，就走" tone="night">
      <div className="duo">
        <div className="paper30"><p><b>第 24 题</b><i>标记</i></p>{["A", "B", "C", "D"].map((k) => <span key={k} className={pick && k === "C" ? "chosen" : ""}><em>{k}</em><u /></span>)}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "blank", label: "空着，标记", good: false }, { id: "pick", label: "先选，再标记", good: true }]} /><Verdict good={pick} big={pick ? "也还有机会" : "回不来，就是零"}>{pick ? "挑最像的那个，然后走。" : "你以为会回来，多半没空。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 第三十题看表 ───────────── */

function HalfwaySlide() {
  const step = useStep("halfway");
  const [left, setLeft] = useState(62);
  useEffect(() => { if (Number.isFinite(step)) setLeft(step >= 2 ? 45 : 62); }, [step]);
  const mood = left >= 60 ? "calm" : left > 45 ? "warn" : "fast";
  return (
    <Frame slideId="halfway" eyebrow="讲解" title="第三十题，抬头看表">
      <div className="duo even">
        <div className={`watch30 ${mood}`} style={vars({ "--p": `${(left / 120) * 360}deg` })}><div><em>第 30 题，还剩</em><b>{left}</b><span>分钟</span></div></div>
        <div className="side-col"><Dial label="拖一拖，还剩多少分钟" min={30} max={80} value={left} onChange={setLeft} /><Verdict good={mood === "calm"} big={mood === "calm" ? "就这个速度" : mood === "warn" ? "快一点点" : "提速，多标记"}>{mood === "calm" ? "稳稳往下走。" : mood === "warn" ? "卡住的题，早点放手。" : "没头绪的，选一个就走。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 台阶 ───────────── */

const STAIRS = [{ t: "第一次", wait: "等 14 天" }, { t: "第二次", wait: "等 30 天" }, { t: "第三次", wait: "等 90 天" }, { t: "第四次", wait: "这一年用完了" }];
function RetakeSlide() {
  const step = useStep("retake");
  const [at, setAt] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) setAt(Math.min(3, [0, 2, 3, 0][step] ?? 0)); }, [step]);
  return (
    <Frame slideId="retake" eyebrow="讲解" title="万一没过，有台阶" tone="night">
      <ol className="stairs">{STAIRS.map((one, i) => <li key={one.t} className={i === at ? "here" : i < at ? "past" : ""} style={vars({ "--h": `${34 + i * 22}%` })}><b>{one.t}</b><em>{i <= at ? one.wait : ""}</em></li>)}</ol>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setAt((at + 1) % 4)}>{at === 3 ? "从头再看" : "又没过"}</button><p className="say">{["先看成绩单，补最弱的那个域。", "一个月，够你把它补透。", "三个月。别再急着报名了。", "十二个月里最多四次，每次都要交钱。"][at]}</p></div>
    </Frame>
  );
}

/* ───────────── 续证 ───────────── */

function RenewSlide() {
  const step = useStep("renew");
  const [m, setM] = useState(3);
  useEffect(() => { if (Number.isFinite(step)) setM([3, 10, 13, 10][step] ?? 10); }, [step]);
  const ok = m <= 12;
  return (
    <Frame slideId="renew" eyebrow="讲解" title="过了，日历上再画一笔">
      <div className="year30">{range(13).map((i) => <span key={i} className={i + 1 === m ? (ok ? "now" : "now over") : i >= 12 ? "out30" : i + 1 < m ? "used" : ""}>{i < 12 ? i + 1 : "过期"}</span>)}</div>
      <div className="duo even film-foot"><Dial label={ok ? `拿到证书的第 ${m} 个月` : "第十三个月，过期了"} min={1} max={13} value={m} onChange={setM} /><Verdict good={ok} big={ok ? "免费评估，就续上" : "从头考，全价"}>{ok ? (m >= 10 ? "快到了，这两个月就去做。" : "不着急，先把提醒设好。") : "晚一天，也算过期。"}</Verdict></div>
    </Frame>
  );
}

const Cap = () => <div className="cert30"><em>30 天</em><b>毕业</b><p>{range(30).map((i) => <i key={i} />)}</p></div>;

export const slides = [
  <Cover title={["最后一课", "毕业了"]} lead="考场里怎么走，出来又怎么办。" chips={["2 次提问", "动手做 2 件"]} orbit={["第 30 题", "12 个月"]} art={<Cap />} />,
  <MixSlide />, <StuckSlide />, <HalfwaySlide />, <RetakeSlide />, <RenewSlide />,
  <Check slideId="check" practiceId="behind-at-thirty" question="You reach question 30 and only 45 minutes are left. What do you do?" options={[
    ["Keep the same pace.", "wrong:same"], ["Skip every scenario question.", "wrong:skip"], ["Go back and check the first 30.", "wrong:back"], ["Speed up: pick, flag and move on.", "correct"]
  ]} art={<div className="watch30 fast small30" style={vars({ "--p": "135deg" })}><div><em>还剩</em><b>45</b><span>分钟</span></div></div>} />,
  <Check slideId="check2" practiceId="last-two-minutes" question="Two minutes are left. Four questions are blank and six are flagged. What comes first?" options={[
    ["Fill in the four blanks.", "correct"], ["Reopen the six flagged ones.", "wrong:flags"], ["Work out one blank properly.", "wrong:one"], ["Submit early and relax.", "wrong:stop"]
  ]} art={<div className="blanks30">{range(10).map((i) => <i key={i} className={i < 4 ? "" : "f"}>{i < 4 ? "空" : "⚑"}</i>)}</div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="最后过一遍判据卡" tone="night"><Steps slideId="demo" follow={[0, 1, 2, 3]} rows={[
    { k: "读一句", v: "每次都必须，用 hook", tone: "sun" }, { k: "换个场景", v: "退款成立，删数据呢？", tone: "sky", note: "也成立，过" }, { k: "说不出来", v: "翻“两次都错”那一页", tone: "coral", note: "只补这一句" }, { k: "过完", v: "合上，去睡觉", tone: "mint", note: "二十分钟" }
  ]} says={["只拿这一张卡，不翻课文。", "换个场景还成立，才是真懂。", "卡住的那句，就是今天的任务。", "别加练，留点力气给明天。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="两条路，都写好"><Builder practiceId="two-dates" name="考完以后" slots={[
    { id: "day", label: "没过，当天", ask: "考完当天，写什么？", right: "写下自己哪里不熟", wrong: ["默写记得的题", "马上再报一次"], seat: 1 },
    { id: "wait", label: "再考", ask: "最早什么时候能再考？", right: "14 天以后", wrong: ["明天就行", "一年以后"], seat: 2 },
    { id: "valid", label: "过了，管到", ask: "证书能用多久？", right: "12 个月", wrong: ["一辈子", "3 年"], seat: 0 },
    { id: "renew", label: "到期前", ask: "趁没过期，做什么？", right: "去 Partner Academy 做免费评估", wrong: ["等过期了再说", "再交一次考试费"], seat: 1 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="考完了，什么能做" tone="night"><Sorter practiceId="after-exam" ask="能不能做？点下面的格子。" done="记自己，不记题" bins={[{ id: "yes", label: "可以", sub: "说的是你自己", tone: "mint" }, { id: "no", label: "不可以", sub: "说的是题", tone: "coral" }]} items={[
    { id: "weak", text: "写下：hook 的时机，我还不熟", tag: "记弱点", bin: "yes", why: "对，记自己，随便记。" }, { id: "group", text: "把记得的几道题，发到学习群", tag: "发群里", bin: "no", why: "对，题目是保密的。" }, { id: "domain", text: "照着成绩单的分域，补最弱的那一块", tag: "补弱域", bin: "yes", why: "对，它就是干这个用的。" }, { id: "noname", text: "去掉公司名字，只讲讲那个场景", tag: "讲场景", bin: "no", why: "对，场景也是题的一部分。" }, { id: "appeal", text: "对成绩有疑问，十四天内找 Pearson VUE", tag: "提异议", bin: "yes", why: "对，记住这个期限。" }, { id: "item", text: "申诉说，第二十题的答案不对", tag: "争一道题", bin: "no", why: "" }
  ]} /></Frame>,
  <Pits title="这三句，对还是不对？" play="judge" pits={[
    { short: "非弄明白", wrong: "这道题，我非弄明白不可。", right: "不对，走", why: "后面还有好几道，你本来就会。" },
    { short: "空着标记", wrong: "不会的，先空着，标记。", right: "不对，先选一个", why: "没空回来，空着就是零。" },
    { short: "考完能说", wrong: "考完了，题可以说了。", right: "不对，一直都不能", why: "保密协议，你点过接受的。" }
  ]} />,
  <Wrap title="毕业了" next="考前一天" lines={[["九十秒", "没头绪就走，先选一个"], ["第三十题", "抬头看表，六十分钟"], ["两条路", "没过有台阶，过了记得续"]]} tomorrow="判据卡翻一遍，二十分钟，然后睡觉。" />,
  <ClosingSlide links={[
    { kind: "官方页面", title: "认证常见问题 · Partner Academy", why: "续证和重考，考完来看一眼", time: "10 分钟", url: "https://anthropic-partners.skilljar.com/page/faq-certifications" },
    { kind: "YouTube", title: "Reflecting on a year of Claude Code", why: "考完了，听他们聊聊这一年", time: "18 分钟", url: "https://www.youtube.com/watch?v=Hth_tLaC2j8", pick: true }
  ]} />
];
