import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Pits, Sorter, Spot, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 6 facts: cca-f-cert-pack/thirty-days/day-06.md, Claude docs "Hooks" (Agent SDK) and "Hooks reference" (exit codes).

/* ───────────── 一条线，三个时刻 ───────────── */

const MOMENTS = [
  { name: "PreToolUse", when: "还没跑", tone: "coral", say: "说不行，它就真的不跑。" },
  { name: "工具", when: "正在跑", tone: "sun", say: "钱、邮件、文件，都在这一下发生。" },
  { name: "PostToolUse", when: "跑完了", tone: "sky", say: "能补一句话，能改模型看到的，撤不回来。" }
];
function Track({ at, onPick }: { at?: number; onPick?: (i: number) => void }) {
  return <div className="track3">{MOMENTS.map((one, i) => onPick
    ? <button key={one.name} type="button" aria-pressed={i === at} className={`t-${one.tone}${i === at ? " on" : ""}`} onClick={() => onPick(i)}><b>{one.name}</b><span>{one.when}</span></button>
    : <p key={one.name} className={`t-${one.tone} on`}><b>{one.name}</b><span>{one.when}</span></p>)}</div>;
}
function LineSlide() {
  const step = useStep("line");
  const taught = !Number.isFinite(step) || step <= 0 ? 1 : step === 1 ? 0 : 2;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return <Frame slideId="line" eyebrow="讲解" title="工具跑之前，和跑之后" tone="night"><Track at={at} onPick={setAt} /><p className="big-say" key={at}>{MOMENTS[at].say}</p></Frame>;
}

/* ───────────── 听最严的 ───────────── */

const ANSWERS = ["allow", "ask", "defer", "deny"];
const RESULT = ["放行", "先问人", "先挂起", "不许跑"];
function RankSlide() {
  const step = useStep("rank");
  const [votes, setVotes] = useState([0, 1, 0]);
  useEffect(() => { if (Number.isFinite(step)) setVotes(step >= 2 ? [0, 1, 3] : [0, 1, 0]); }, [step]);
  const top = Math.max(...votes);
  return (
    <Frame slideId="rank" eyebrow="讲解" title="好几道门一起说话，听谁的">
      <div className="duo wide">
        <div className="voters">{["身份检查", "金额检查", "风控检查"].map((name, i) => (
          <button key={name} type="button" className={`v${votes[i]}${votes[i] === top ? " win" : ""}`} onClick={() => setVotes((all) => all.map((v, j) => j === i ? (v + 1) % 4 : v))}><b>{name}</b><code>{ANSWERS[votes[i]]}</code><span>点一下换一个</span></button>
        ))}</div>
        <div className={`ruling v${top}`} key={top}><span>最后听</span><b>{ANSWERS[top]}</b><em>{RESULT[top]}</em></div>
      </div>
      <p className="ladder4">{[...ANSWERS].reverse().map((one, i) => <span key={one} className={3 - i === top ? "win" : ""}>{one}</span>)}<em>越靠左越大</em></p>
    </Frame>
  );
}

/* ───────────── 钱和门 ───────────── */

function MoneySlide() {
  const step = useStep("money");
  const [side, setSide] = useState("after");
  const [gone, setGone] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) { setSide(step >= 2 ? "before" : "after"); setGone(step >= 1); } }, [step]);
  const before = side === "before";
  return (
    <Frame slideId="money" eyebrow="讲解" title="门装在后面，拦得住吗？" tone="night">
      <div className={`wire-money ${side}${gone ? " sent" : ""}`} data-free>
        <span className="purse">公司账户</span><i className="pipe" /><span className="shield">检查</span><i className="coin" key={`${side}${gone}`}>¥</i><span className="purse far">对方账户</span>
      </div>
      <div className="duo even money-foot">
        <div className="side-col"><Switch value={side} onChange={(id) => { setSide(id); setGone(false); }} options={[{ id: "after", label: "PostToolUse", good: false }, { id: "before", label: "PreToolUse", good: true }]} /><button type="button" className="go-btn" onClick={() => setGone((x) => !x)}>{gone ? "再来一次" : "转一笔违规的"}</button></div>
        <Verdict good={before && gone} big={!gone ? "还没动" : before ? "钱还在" : "已经出去了"}>{!gone ? "按一下，看看这笔钱会不会走。" : before ? "检查在前，转账根本没跑。" : "检查在后，顶多记一笔账。"}</Verdict>
      </div>
    </Frame>
  );
}

/* ───────────── 收拾日期 ───────────── */

const DATES = [["订单系统", "1793577600"], ["学籍系统", "2026-11-02T11:00:00+11:00"], ["课表", "11 月 2 日"]];
function CleanSlide() {
  const step = useStep("clean");
  const [mode, setMode] = useState("raw");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "clean" : "raw"); }, [step]);
  const ok = mode === "clean";
  return (
    <Frame slideId="clean" eyebrow="讲解" title="后面这道门，用来收拾数据">
      <div className="duo wide">
        <div className="dates">{DATES.map(([name, raw], i) => <p key={name + mode} className={ok ? "tidy" : `mess m${i}`}><b>{name}</b><code>{ok ? "2026-11-02" : raw}</code></p>)}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "raw", label: "原样给它", good: false }, { id: "clean", label: "先收拾", good: true }]} /><Verdict good={ok} big={ok ? "一种写法" : "三种写法"}>{ok ? "模型看到的，整整齐齐。" : "模型得自己猜，自己换算，很容易错。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 退出码 ───────────── */

const CODES = [{ n: 0, big: "正常", text: "接着走。想拦，就在输出里写 JSON，回答 deny。", run: "按 JSON 的回答办", good: true }, { n: 1, big: "照跑", text: "它只当脚本自己出错了，命令继续。", run: "rm -rf build  … 执行了", good: false }, { n: 2, big: "拦住了", text: "命令不跑，标准错误里的原因送给模型。", run: "已拦截：不许删除这个目录", good: true }];
function ExitSlide() {
  const step = useStep("exit");
  const taught = !Number.isFinite(step) || step <= 1 ? 1 : step === 2 ? 2 : 0;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return (
    <Frame slideId="exit" eyebrow="讲解" title="脚本退出时，报哪个数">
      <div className="duo even">
        <div className="shell-box"><p>$ rm -rf build</p><p className="dim">hook：发现危险命令</p><p>exit {CODES[at].n}</p><p key={at} className={at === 1 ? "ran" : "held"}>{CODES[at].run}</p></div>
        <div className="side-col"><div className="exit-keys">{CODES.map((one, i) => <button key={one.n} type="button" aria-pressed={i === at} className={i === at ? (one.good ? "on good" : "on bad") : ""} onClick={() => setAt(i)}>exit {one.n}</button>)}</div><Verdict good={CODES[at].good} big={CODES[at].big}>{CODES[at].text}</Verdict></div>
      </div>
    </Frame>
  );
}

export const slides = [
  <Cover title={["前面能拦", "后面拦不住"]} lead="hook 只差一前一后，考试最爱在这里挖坑。" chips={["2 次提问", "动手做 2 件"]} orbit={["deny", "ask", "allow", "defer", "exit 2"]} art={<Track />} />,
  <LineSlide />,
  <Frame slideId="four" eyebrow="讲解" title="前面这道门，有四种回答"><Tabs slideId="four" follow={[0, 0, 1, 2, 3]} panels={[
    { tab: "deny", big: "不许跑", text: "写上原因，模型才知道接下来该做什么。", tone: "coral", code: "permissionDecision: \"deny\"" }, { tab: "ask", big: "先问人", text: "停下来，等人点头。", tone: "sun", code: "permissionDecision: \"ask\"" }, { tab: "allow", big: "放行", text: "还能顺手把参数改安全一点。", tone: "mint", code: "permissionDecision: \"allow\", updatedInput" }, { tab: "defer", big: "先挂起", text: "现在不办，以后再接着办。", tone: "sky", code: "permissionDecision: \"defer\"" }
  ]} /></Frame>,
  <RankSlide />, <MoneySlide />, <CleanSlide />,
  <Frame slideId="more-hooks" eyebrow="讲解" title="还有两个，混个脸熟" tone="night"><Tabs slideId="more-hooks" panels={[
    { tab: "SubagentStop", big: "它收工了", text: "正好检查交回来的东西，格式对不对。", tone: "pink" }, { tab: "Stop", big: "全停下了", text: "适合把这次的进度存起来。", tone: "mint" }
  ]} /></Frame>,
  <ExitSlide />,
  <Check slideId="check" practiceId="after-the-fact" question="A PostToolUse hook finds that a transfer broke the rules. What can it still do?" options={[
    ["Undo the transfer.", "wrong:undo"], ["Deny the transfer.", "wrong:deny"], ["Run the transfer again.", "wrong:retry"], ["Log it and tell the model.", "correct"]
  ]} art={<Track />} />,
  <Check slideId="check2" practiceId="fix-the-input" question="You want a file write to go ahead, but to a temporary folder. What should the PreToolUse hook return?" options={[
    ["deny, with a reason.", "wrong:deny"], ["allow, with updatedInput.", "correct"], ["updatedToolOutput.", "wrong:out"], ["Exit code 1.", "wrong:exit"]
  ]} art={<div className="swap"><p>/prod/report.csv</p><i aria-hidden>↓</i><p>/tmp/report.csv</p></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="退款前面那道门"><Steps slideId="demo" look="code" follow={[0, 2, 4, 5]} rows={[
    { k: "PreToolUse  matcher: refund", v: "只管退款这个工具", tone: "ink" }, { k: "if not verified:", v: "身份验过没有？", tone: "coral" }, { k: "  deny  \"请先完成身份验证\"", v: "告诉它先做什么", tone: "coral" }, { k: "if amount > limit:", v: "金额超没超？", tone: "sun" }, { k: "  ask", v: "停下，等人点头", tone: "sun" }, { k: "allow", v: "都过了，放行", tone: "mint" }
  ]} says={["别的工具，它不插手。", "先查最严的那一条。", "不写原因，它会原地重试。", "再查第二条。", "人点了头，才接着走。", "最严的放最前面。"]} /></Frame>,
  <Frame slideId="demo2" eyebrow="老师演示" title="查订单后面那道门" tone="night"><Steps slideId="demo2" look="path" rows={[
    { k: "status: 3", v: "订单系统这样回", tone: "coral" }, { k: "猜", v: "3 是什么？模型只能猜", tone: "coral" }, { k: "翻译", v: "3 换成“已开课”，日期换成一种", tone: "sky", note: "PostToolUse" }, { k: "看得懂", v: "模型拿到的，是人话", tone: "mint" }
  ]} says={["原样交给它，后面就难说了。", "猜对是运气。", "只改它看到的，不拦任何东西。", "语气和排版，还是交给 prompt。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="这件事，放哪儿"><Sorter practiceId="front-back-prompt" ask="放哪儿？点下面的格子。" done="前面拦，后面改，偏好交给 prompt" bins={[{ id: "pre", label: "前面", sub: "PreToolUse", tone: "coral" }, { id: "post", label: "后面", sub: "PostToolUse", tone: "sky" }, { id: "prompt", label: "prompt", sub: "偏好，错得起", tone: "mint" }]} items={[
    { id: "limit", text: "超过限额的退款，没人批准不许执行", tag: "退款限额", bin: "pre", why: "对，钱出去之前就得停。" }, { id: "dates", text: "三个系统的日期，统一成一种写法", tag: "统一日期", bin: "post", why: "对，有了结果才好收拾。" }, { id: "tone", text: "说话像朋友一样亲切", tag: "语气", bin: "prompt", why: "对，这是偏好。" }, { id: "mask", text: "查到的手机号，别让模型看到中间四位", tag: "遮手机号", bin: "post", why: "对，改的是模型看到的那份。" }, { id: "rm", text: "正式目录里，不许删文件夹", tag: "不许删", bin: "pre", why: "对，动手之前拦住。" }, { id: "first", text: "回答时先说结论，再解释", tag: "先说结论", bin: "prompt", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这道门，为什么拦不住" tone="night"><Spot practiceId="broken-hook" mono ask="有两行写错了，点出来" lines={[
    { id: "event", text: "PostToolUse:", fault: "要用 PreToolUse" }, { id: "matcher", text: "  matcher: Bash" }, { id: "grep", text: "  if command contains \"rm -rf\":" }, { id: "echo", text: "    echo \"不许删除\" >&2" }, { id: "exit", text: "    exit 1", fault: "要用 exit 2" }
  ]} /></Frame>,
  <Pits title="三个坑，翻过来看" play="flip" pits={[
    { short: "在后面拦", wrong: "用 PostToolUse 阻止违规转账。", right: "拦，要在前面", why: "后面那道门开的时候，钱已经走了。" },
    { short: "什么都写 hook", wrong: "语气、排版，也写成 hook。", right: "偏好给 prompt", why: "hook 留给错一次就出事的那几步。" },
    { short: "exit 1", wrong: "发现危险命令，用 exit 1 退出。", right: "exit 2 才拦", why: "默认情况下，1 只算脚本出错，命令照跑。" }
  ]} />,
  <Wrap lines={[["要拦在前", "后面那道门，只能补充或改写"], ["最严的算", "deny，defer，ask，allow"], ["exit 2", "默认只有它拦得住，1 照跑"]]} tomorrow="大任务怎么拆？会话要不要接着用？" />,
  <ClosingSlide links={[
    { kind: "官方代码", title: "hooks.py", why: "先找哪个函数在工具前拦，哪个在工具后补信息", time: "10 分钟", url: "https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/hooks.py" },
    { kind: "官方文档", title: "Hooks reference", why: "看 Exit code output，考前再查一遍", time: "10 分钟", url: "https://code.claude.com/docs/en/hooks" },
    { kind: "推荐观看", title: "Claude Code Hooks: Turn “Usually Follows” Into “Cannot Skip”", why: "Anthropic 官方 YouTube，选看", time: "3 分钟", url: "https://www.youtube.com/watch?v=1m0huCacWPs", pick: true }
  ]} />
];
