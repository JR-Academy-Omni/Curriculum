import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Dial, Order, Pits, Steps, Switch, Verdict, Wrap, range } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 26 facts: cca-f-cert-pack/thirty-days/day-26.md; 60 questions, 120 minutes: CLAUDE_CERT_FAMILY.md.

/* ───────────── 照真考来 ───────────── */

const DESK = [["手机", "t1"], ["笔记", "t2"], ["AI 聊天", "t3"], ["暂停", "t4"]];
function RealSlide() {
  const step = useStep("real");
  const [mode, setMode] = useState("open");
  useEffect(() => { if (Number.isFinite(step)) setMode(step === 1 ? "open" : "closed"); }, [step]);
  const closed = mode === "closed";
  return (
    <Frame slideId="real" eyebrow="讲解" title="照真考的样子来">
      <div className="duo">
        <div className={`desk26${closed ? " clean" : ""}`} data-free><div className="screen26"><b>1 / 60</b><i /><i /><i /></div>{DESK.map(([name, c]) => <span key={name} className={c}>{name}</span>)}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "open", label: "就查一下", good: false }, { id: "closed", label: "全收起来", good: true }]} /><Verdict good={closed} big={closed ? "这才是你" : "这是谁的分数？"}>{closed ? "哪里慌，哪里慢，今天就知道。" : "好看是好看，考场上可没有它们。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 一道题花多久 ───────────── */

const Cells = ({ done, flag }: { done: number; flag?: boolean }) => <div className="cells">{range(60).map((i) => <i key={i} className={`${i < done ? "ok" : ""}${flag && i === 29 ? " mid" : ""}`}>{flag && i === 29 ? 30 : ""}</i>)}</div>;
function PaceSlide() {
  const step = useStep("pace");
  const [sec, setSec] = useState(150);
  useEffect(() => { if (Number.isFinite(step)) setSec(step >= 2 ? 100 : 120); }, [step]);
  const done = Math.min(60, Math.floor(7200 / sec)), left = Math.max(0, 120 - sec), good = left >= 10 && sec >= 75;
  return (
    <Frame slideId="pace" eyebrow="讲解" title="一道题，花多久" tone="night">
      <div className="duo">
        <Cells done={done} flag />
        <div className="side-col"><Dial min={60} max={180} value={sec} onChange={setSec} label={`平均每道 ${sec} 秒`} /><Verdict good={good} big={done < 60 ? `还有 ${60 - done} 道没看` : left === 0 ? "一分钟不剩" : `留 ${left} 分钟回头`}>{done < 60 ? "时间到了，后面的题还没见过面。" : sec < 75 ? "太赶了，故事都没读完。" : `第 30 题，用掉 ${Math.round(sec / 2)} 分钟。`}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 再磨一分钟 ───────────── */

function StuckSlide() {
  const step = useStep("stuck");
  const [min, setMin] = useState(3);
  useEffect(() => { if (Number.isFinite(step)) setMin([3, 7, 7, 3][step] ?? 3); }, [step]);
  const gone = Math.ceil(((min - 3) * 60) / 100);
  return (
    <Frame slideId="stuck" eyebrow="讲解" title="再磨一分钟，代价是谁">
      <div className="duo even">
        <div className={`timer26${min > 3 ? " hot" : ""}`}><em>这一道，花了</em><b>{min}<small> 分钟</small></b><span>{min > 3 ? "还是没想出来" : "没头绪"}</span></div>
        <div className="lost26"><p>后面这几道，你本来会的</p><div>{range(6).map((i) => <b key={i} className={i >= 6 - gone ? "gone" : ""}>{55 + i}</b>)}</div></div>
      </div>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setMin(min >= 9 ? 3 : min + 1)}>{min >= 9 ? "算了，回到三分钟" : "再磨一分钟"}</button><button type="button" className="flag-btn" onClick={() => setMin(3)}>选一个，标记，走</button><p className="say" key={gone}>{gone ? `搭进去 ${gone} 道。` : "现在走，一道都不丢。"}</p></div>
    </Frame>
  );
}

/* ───────────── 最后一句 ───────────── */

function LastSlide() {
  const step = useStep("last");
  const [mode, setMode] = useState("first");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "best" : "first"); }, [step]);
  const first = mode === "first";
  return (
    <Frame slideId="last" eyebrow="讲解" title="先读最后一句">
      <div className="story26"><p>退款规则写在 prompt 里。上线以后，偶尔还有超额的单子，自己退了。</p><b key={mode}>{first ? "团队第一步，该做什么？" : "最可靠的改法，是什么？"}</b></div>
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "first", label: "问第一步", good: true }, { id: "best", label: "问最可靠", good: true }]} /><Verdict good big={first ? "先查，漏在哪" : "退款前，装一道门"}>{first ? "找到原因，再动手。" : "要的是保证，用 PreToolUse hook 拦。"}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 三刀 ───────────── */

const OPTS = [{ t: "把规则加粗，再写两遍", cut: "靠嘱咐" }, { t: "再来一个 agent，复查每笔退款", cut: "自己管自己" }, { t: "退款之前用 hook 拦，转给人", cut: "" }, { t: "整个系统，重写成多 agent", cut: "小题大做" }];
const TURN = [0, 1, 3];
function KnivesSlide() {
  const step = useStep("knives");
  const [n, setN] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) setN(step); }, [step]);
  return (
    <Frame slideId="knives" eyebrow="讲解" title="三刀下去，剩下一个" tone="night">
      <ol className="slices">{OPTS.map((o, i) => { const at = TURN.indexOf(i), cut = at >= 0 && at < n; return <li key={o.t} className={cut ? "cut" : n >= 3 ? "left" : ""}><i>{"ABCD"[i]}</i><b>{o.t}</b>{cut && <em>{o.cut}</em>}</li>; })}</ol>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setN(n >= 3 ? 0 : n + 1)}>{n >= 3 ? "重新来" : `切第${"一二三"[n]}刀`}</button><p className="say" key={n}>{["题目说：超额的退款，绝对不能自动退。", "拜托，不是保证。", "还是靠模型的判断。", "就剩它了。"][Math.min(n, 3)]}</p></div>
    </Frame>
  );
}

const Clock26 = () => <div className="clock26"><b>120</b><span>分钟</span><em>60 道题</em></div>;

export const slides = [
  <Cover title={["两个小时", "怎么花"]} lead="模考 A。先学会花时间，再去做题。" chips={["2 次提问", "动手做 2 件"]} orbit={["标记", "第 30 题"]} art={<Clock26 />} />,
  <RealSlide />, <PaceSlide />, <StuckSlide />, <LastSlide />, <KnivesSlide />,
  <Check slideId="check" practiceId="pause-halfway" question="One hour into the mock exam you feel tired and want a ten-minute break. What should you do?" options={[
    ["Pause the timer and rest.", "wrong:pause"], ["Keep going to the end.", "correct"], ["Stop and look over your notes.", "wrong:look"], ["Save the second half for tomorrow.", "wrong:half"]
  ]} art={<div className="clock26 small"><b>60</b><span>分钟过去了</span></div>} />,
  <Check slideId="check2" practiceId="low-score-tonight" question="It is 10 p.m. The mock is done and the score is lower than you hoped. What is the best thing to do now?" options={[
    ["Start a second mock right away.", "wrong:again"], ["Read every answer explanation tonight.", "wrong:answers"], ["Cancel your exam plan.", "wrong:quit"], ["Write down the results and go to sleep.", "correct"]
  ]} art={<div className="moon26"><i /><b>22:00</b></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="我怎么读一道题"><Steps slideId="demo" follow={[0, 1, 2, 3]} rows={[
    { k: "最后一句", v: "最可靠的改法，是什么？", tone: "sun", note: "要保证" }, { k: "圈约束", v: "超额，绝对不能", tone: "sky" }, { k: "找线索", v: "规则写了，还是偶尔漏", tone: "pink", note: "prompt 靠不住" }, { k: "动刀", v: "退款之前，用 hook 拦", tone: "mint", note: "剩这一个" }
  ]} says={["先看它问什么。", "硬要求，圈上。", "这句不是废话，是线索。", "再强调、退完再追，都划掉。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="误报太多，没人看了"><Builder practiceId="read-one-item" name="团队第一步该做什么？" slots={[
    { id: "ask", label: "它问", ask: "先读最后一句。它在问什么？", right: "第一步", wrong: ["最便宜的办法", "最可靠的办法"], seat: 2 },
    { id: "circle", label: "圈", ask: "圈哪几个字？", right: "误报太多", wrong: ["夜里", "同事"], seat: 0 },
    { id: "cut", label: "划掉", ask: "哪个先划掉？", right: "推倒，换成五个 agent", wrong: ["看看误报都是哪一类", "写清什么要报"], seat: 1 },
    { id: "pick", label: "选", ask: "剩两个，选哪个？", right: "先看误报集中在哪一类", wrong: ["先把审查关掉一个月", "先把超时调短"], seat: 2 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="排一排这两个小时" tone="night"><Order practiceId="plan-two-hours" ask="接下来，做什么？" done="照着它，去做模考 A" pool={["flags", "first", "save", "room", "finish", "half"]} steps={[
    { id: "room", text: "手机拿走，AI 关掉", rank: 1 }, { id: "first", text: "从第 1 题开始，卡住就标记", rank: 2 }, { id: "half", text: "第 30 题，看一眼时间", rank: 3 }, { id: "finish", text: "走完 60 题，一道都不空", rank: 4 }, { id: "flags", text: "回头看标记过的题", rank: 5 }, { id: "save", text: "记下分数和标记，合上电脑", rank: 6 }
  ]} /></Frame>,
  <Pits title="三个坑，翻开看" play="flip" pits={[
    { short: "开卷", wrong: "我就查一下。", right: "合上，全程不查", why: "查一下，整套就没用了。" },
    { short: "接着做", wrong: "分数低，再来一套。", right: "先翻错题", why: "毛病还在，再做还是错。" },
    { short: "猜分数", wrong: "75%，真考稳过了。", right: "只看哪里弱", why: "不是官方题库，换算不了。" }
  ]} />,
  <Wrap lines={[["一口气", "不查，不停"], ["100 分钟", "第 30 题看表，卡住就标记"], ["先读最后一句", "圈约束，切三刀"]]} tomorrow="翻错题。最值钱的，在那里面。" />,
  <ClosingSlide links={[
    { kind: "官方测验", title: "Final Assessment · Building with the Claude API", why: "做完模考 A 再来。它不代表真考的难度", time: "15 分钟", url: "https://academy.claude.com/courses/building-with-the-claude-api/final-assessment" }
  ]} />
];
