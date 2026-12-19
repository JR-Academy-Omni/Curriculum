import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Order, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap, range } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 19 facts: cca-f-cert-pack/thirty-days/day-19.md, Claude docs "Batch processing".

/* ───────────── 重试 ───────────── */

function RetrySlide() {
  const step = useStep("retry");
  const [mode, setMode] = useState("bare");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "full" : "bare"); }, [step]);
  const full = mode === "full";
  return (
    <Frame slideId="retry" eyebrow="讲解" title="别光说不对，说哪里不对" tone="night">
      <div className={`resend ${mode}`} key={mode}>
        <div className="parcel"><p className="on">原来的单子</p><p className={full ? "on" : ""}>上次的答案：1208</p><p className={full ? "on hot" : ""}>明细加起来是 1280</p></div>
        <i aria-hidden>→</i>
        <div className="newans"><span>它的新答案</span><b>{full ? "1280" : "1208"}</b><em>{full ? "数字写反了，改好了" : "跟上次一模一样"}</em></div>
      </div>
      <div className="resend-foot"><Switch value={mode} onChange={setMode} options={[{ id: "bare", label: "原样再发", good: false }, { id: "full", label: "带上三样", good: true }]} /></div>
    </Frame>
  );
}

/* ───────────── 有救没救 ───────────── */

function HopelessSlide() {
  const step = useStep("hopeless");
  const [flip, setFlip] = useState(false);
  const [tries, setTries] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) { setFlip(step >= 1); setTries(step === 2 ? 5 : 0); } }, [step]);
  return (
    <Frame slideId="hopeless" eyebrow="讲解" title="有的错，试一百次也没用">
      <div className="two-bills">
        <div className="b-ok"><p>总额对不上</p><span>运动鞋　800</span><span>背包　480</span><b>答案就在单子上</b><em>再试一次</em></div>
        <div className="b-no"><p>没有税号</p>{flip ? <span>翻到背面：也没有</span> : <span>税号：（空的）</span>}<b className={tries >= 5 ? "fake" : ""}>{tries === 0 ? "答案不在单子上" : tries < 5 ? `试了 ${tries} 次，还是没有` : "“51 824 …” 它编的！"}</b>
          <div><button type="button" onClick={() => setFlip(!flip)}>{flip ? "翻回来" : "翻过来看"}</button><button type="button" onClick={() => setTries(tries >= 5 ? 0 : tries + 1)}>{tries >= 5 ? "算了，转给人" : "再试一次"}</button></div></div>
      </div>
    </Frame>
  );
}

/* ───────────── 行李条 ───────────── */

const BROKEN = [7, 19, 30];
function TagsSlide() {
  const step = useStep("tags");
  const [picked, setPicked] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setPicked(step >= 2); }, [step]);
  return (
    <Frame slideId="tags" eyebrow="讲解" title="三千件里，只挑坏的" tone="night">
      <div className={`tags${picked ? " picked" : ""}`}>{range(40).map((i) => <i key={i} className={BROKEN.includes(i) ? "broken" : ""}>{`inv-${String(i * 37 % 100).padStart(2, "0")}`}</i>)}</div>
      <div className="stage-foot"><p key={String(picked)}>{picked ? "只重交这三件，别的不动。" : "红的是坏的。号码在，就找得到。"}</p><button type="button" className="go-btn" onClick={() => setPicked(!picked)}>{picked ? "放回去" : "按号挑出来"}</button></div>
    </Frame>
  );
}

const Clock = () => <div className="clock24" data-free><i /><b>24h</b></div>;

export const slides = [
  <Cover title={["再来一次", "别白来"]} lead="查出错了，怎么试才有用？不急的活，怎么便宜一半？" chips={["2 次提问", "动手做 2 件"]} orbit={["重试", "custom_id", "50%", "batch"]} art={<Clock />} />,
  <RetrySlide />,
  <Frame slideId="judge" eyebrow="讲解" title="算账这种事，让程序来"><Tabs slideId="judge" follow={[1, 1, 0]} panels={[
    { tab: "它自己查", big: "看着都对", text: "刚算错的那个脑子，又来检查。", tone: "coral", art: <div className="selfcheck"><b>1208</b><i>我算的，没问题</i></div> }, { tab: "程序查", big: "一下就看出来", text: "又快，又不累，每次都一样。", tone: "mint", code: "800 + 480 === 1208  →  false", art: <div className="selfcheck"><b>≠</b><i>800 + 480 = 1280</i></div> }
  ]} /></Frame>,
  <HopelessSlide />,
  <Frame slideId="batch" eyebrow="讲解" title="不急的活，便宜一半" tone="night"><div className="lanes">
    <div className="slow"><Clock /><p><b>批处理</b><span>价钱：一半</span><span>最长等 24 小时</span><em>没人在等</em></p></div>
    <div className="fast"><div className="bolt">现在</div><p><b>马上做</b><span>价钱：全价</span><span>问了就答</span><em>有人在等</em></p></div>
  </div></Frame>,
  <TagsSlide />,
  <Frame slideId="cannot" eyebrow="讲解" title="它中途不能停下来问你"><Steps slideId="cannot" look="path" rows={[
    { k: "先查一下", v: "这份合同，是跟谁签的？", tone: "sky" }, { k: "等结果", v: "批处理里，没人递给它", tone: "coral", note: "卡在这里" }, { k: "再决定", v: "下一步查什么", tone: "sun" }
  ]} says={["要用工具去查。", "它没法半路停下来等。", "要一来一回的，别走批处理。"]} /></Frame>,
  <Check slideId="check" practiceId="who-checks" question="After extraction, you need to check that the line items add up to the total. Who should do this check?" options={[
    ["The model that just extracted it.", "wrong:self"], ["Ordinary code outside the model.", "correct"], ["A person, for every invoice.", "wrong:human"], ["The JSON schema.", "wrong:schema"]
  ]} art={<div className="sumup"><p>800</p><p>480</p><b>= 1208 ？</b></div>} />,
  <Check slideId="check2" practiceId="third-time" question="You have retried one invoice three times with the exact error attached. It still does not add up. What now?" options={[
    ["Keep retrying until it passes.", "wrong:forever"], ["Accept the last answer.", "wrong:accept"], ["Delete it without telling anyone.", "wrong:drop"], ["Stop and send it to a person.", "correct"]
  ]} art={<div className="lives"><i>✕</i><i>✕</i><i>✕</i><b>？</b></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="写一句有用的重试" tone="night"><Steps slideId="demo" rows={[
    { k: "原件", v: "发票 INV-2043 的全文", tone: "sky" }, { k: "上次的答案", v: "总额 1208", tone: "sun" }, { k: "哪里不对", v: "明细加起来是 1280，差 72", tone: "coral" }, { k: "去哪里看", v: "对着原件的明细，再看一遍", tone: "mint" }
  ]} says={["它要能回头看。", "它要知道自己说过什么。", "最要紧的，就是这一句。", "没有一句“仔细一点”。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="排一条夜里的流水线"><Order practiceId="night-line" ask="下一步，做什么？" done="早上来，只剩几张要人看" pool={["verify", "submit", "human", "stop", "match", "retry"]} steps={[
    { id: "submit", text: "三千张一起交批处理", rank: 1 }, { id: "match", text: "按 custom_id 认出谁是谁", rank: 2 }, { id: "verify", text: "程序查一遍", rank: 3 }, { id: "retry", text: "算错的，带着错误重试", rank: 4 }, { id: "human", text: "单子上没有的，转给人", rank: 4 }, { id: "stop", text: "重试还不过，也转给人", rank: 5 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="有人在等吗" tone="night"><Sorter practiceId="who-is-waiting" ask="走哪条路？点下面的格子。" done="该省的省，该快的快" bins={[{ id: "slow", label: "批处理", sub: "没人等，便宜一半", tone: "sky" }, { id: "fast", label: "马上做", sub: "有人等，或要一来一回", tone: "coral" }]} items={[
    { id: "comments", text: "每晚给五千条评论分好坏，早上出报表", tag: "评论分类", bin: "slow", why: "对，早上才看。" }, { id: "chat", text: "客服聊天，客人正在等", tag: "客服聊天", bin: "fast", why: "对，盯着屏幕呢。" }, { id: "translate", text: "周末把课程介绍翻成英文", tag: "翻译介绍", bin: "slow", why: "对，没人催。" }, { id: "merge", text: "合并代码之前，必须过的检查", tag: "合并前检查", bin: "fast", why: "对，它卡着别人呢。" }, { id: "lookup", text: "查一份资料，看了再决定查下一份", tag: "边查边定", bin: "fast", why: "对，要一来一回。" }, { id: "audit", text: "每周一次，检查旧文章有没有过时", tag: "旧文章检查", bin: "slow", why: "对，晚几小时没关系。" }, { id: "signup", text: "注册页面上，马上告诉他填对没有", tag: "注册提示", bin: "fast", why: "" }
  ]} /></Frame>,
  <Pits title="这三句，对还是不对？" play="judge" pits={[
    { short: "多试", wrong: "多试几次，总会对的。", right: "不对，要说哪里错", why: "看见的东西一样，答案也一样。" },
    { short: "再找找", wrong: "单子上没有的，让它再找找。", right: "不对，空着，转给人", why: "找着找着，它就编了。" },
    { short: "全换", wrong: "便宜一半，那就全换过去。", right: "不对，看有没有人在等", why: "批处理可能要等 24 小时。" }
  ]} />,
  <Wrap lines={[["带三样", "原件，上次的答案，哪里不对"], ["没有就是没有", "空着，转给人"], ["没人等", "走批处理，便宜一半"]]} tomorrow="四十个文件的大改动，一个人怎么审得过来？" />,
  <ClosingSlide links={[
    { kind: "Notebook", title: "Batch Processing with Message Batches API", why: "看 Monitoring 和 Retrieving 两段，从头走一遍", time: "20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/batch_processing.ipynb" },
    { kind: "官方文档", title: "Batch processing", why: "看 Batch limitations，哪些活走不了", time: "10 分钟", url: "https://platform.claude.com/docs/en/build-with-claude/batch-processing" }
  ]} />
];
