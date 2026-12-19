import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Dial, Pits, Sorter, Spot, Steps, Switch, Verdict, Wrap, range } from "./components/play";
import { Frame, lift } from "./kit";
import { useStep } from "./lessonContext";

// Day 21 facts: cca-f-cert-pack/thirty-days/day-21.md, Claude docs "Context windows", Claude Code docs "Subagents".

/* ───────────── 桌子 ───────────── */

type Part = { name: string; size: number; tone: string };
const Desk = ({ parts, full }: { parts: Part[]; full?: boolean }) => (
  <div className={`jar${full ? " full" : ""}`} data-free>{parts.map((p) => <p key={p.name} className={`t-${p.tone}`} style={{ flexBasis: `${p.size}%` }}><b>{p.name}</b></p>)}</div>
);
const base: Part[] = [{ name: "你的规矩", size: 8, tone: "coral" }, { name: "工具说明", size: 12, tone: "pink" }];

function JarSlide() {
  const step = useStep("jar");
  const [turns, setTurns] = useState(3);
  useEffect(() => { if (Number.isFinite(step)) setTurns(step >= 2 ? 30 : 3); }, [step]);
  const chat = Math.min(52, turns * 1.74);
  const full = turns >= 30;
  return (
    <Frame slideId="jar" eyebrow="讲解" title="它的桌子就这么大" tone="night">
      <div className="duo even">
        <Desk full={full} parts={[...base, { name: "聊过的每一句", size: Math.max(8, chat), tone: "sky" }, { name: "查回来的", size: 10, tone: "sun" }, { name: "它要说的", size: 8, tone: "mint" }]} />
        <div className="side-col"><Dial min={1} max={30} value={turns} onChange={setTurns} label={`聊到第 ${turns} 轮`} /><Verdict good={!full} big={full ? "快摆满了" : turns > 14 ? "越堆越高" : "还很空"}>{turns > 14 ? "每发一次，前面的全要再带一遍。" : "五样东西，都摆在同一张桌子上。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 工具占地方 ───────────── */

function ToolsSlide() {
  const step = useStep("tools");
  const [mode, setMode] = useState("all");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "six" : "all"); }, [step]);
  const few = mode === "six";
  return (
    <Frame slideId="tools" eyebrow="讲解" title="还没开口，先占了一截" tone="night">
      <div className="duo even">
        <div className={`pegs${few ? " few" : ""}`} data-free>{range(70).map((i) => <i key={i} className={[3, 17, 28, 41, 52, 66].includes(i) ? "keep" : ""} />)}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "all", label: "70 个都挂着", good: false }, { id: "six", label: "只留 6 个", good: true }]} /><Verdict good={few} big={few ? "地方空出来了" : "先占了一大片"}>{few ? "挑的范围小，也不容易拿错。" : "说明全摆上来，还容易拿错。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 滑动窗口 ───────────── */

function SlideSlide() {
  const step = useStep("slide");
  const [turn, setTurn] = useState(4);
  useEffect(() => { if (Number.isFinite(step)) setTurn(step >= 1 ? 16 : 4); }, [step]);
  const lost = turn - 5 > 2;
  return (
    <Frame slideId="slide" eyebrow="讲解" title="订单号，是怎么滑走的">
      <div className="film" data-free>{range(16).map((i) => { const n = i + 1; const seen = n <= turn && n > turn - 6; return <i key={n} className={`${n === 2 ? "key" : ""}${seen ? " seen" : n <= turn ? " gone" : ""}`}><small>{n}</small>{n === 2 ? "订单号" : ""}</i>; })}</div>
      <div className="duo even film-foot"><Dial min={2} max={16} value={turn} onChange={setTurn} label={`聊到第 ${turn} 轮，只留 6 轮`} /><div className={`bubble21${lost ? " lost" : ""}`} key={String(lost)}>{lost ? "请问您的订单号是多少？" : "订单 8841，我帮您看一下。"}</div></div>
    </Frame>
  );
}

/* ───────────── 钉起来 ───────────── */

function FactsSlide() {
  const step = useStep("facts");
  const [mode, setMode] = useState("pin");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "sum" : "pin"); }, [step]);
  const pin = mode === "pin";
  return (
    <Frame slideId="facts" eyebrow="讲解" title="要紧的，单独钉起来" tone="night">
      <div className="duo even">
        {pin ? <ul className="pinboard">{[["订单号", "8841"], ["要退", "418.50 澳元"], ["最晚", "4 月 3 日"], ["答应过", "全额退，不收手续费"]].map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>
          : <div className="press"><p>4 月 3 日前，退 418.50 澳元</p><i>压</i><p className="flat">稍后会有部分退款</p></div>}
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "pin", label: "钉在板子上", good: true }, { id: "sum", label: "交给摘要", good: false }]} /><Verdict good={pin} big={pin ? "每次都带着" : "数字没了"}>{pin ? "聊到第几轮，它都看得见。" : "哪天退，退多少，全压成一句空话。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 剪一剪 ───────────── */

const KEEP = { 4: "状态", 11: "金额", 18: "日期", 27: "地址", 33: "商品" } as Record<number, string>;
function TrimSlide() {
  const step = useStep("trim");
  const [cut, setCut] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setCut(step >= 1); }, [step]);
  return (
    <Frame slideId="trim" eyebrow="讲解" title="四十个字段，你只要五个">
      <div className={`fields21${cut ? " cut" : ""}`} data-free>{range(40).map((i) => <i key={i} className={KEEP[i] ? "keep" : ""}>{KEEP[i] ?? ""}</i>)}</div>
      <div className="trim-foot"><button type="button" className="solid-btn" onClick={() => setCut(!cut)}>{cut ? "放回来看看" : "剪一下"}</button><p className={lift(step, 2)}><b>要紧的放最前面。</b>开头和结尾记得牢，中间容易漏。</p></div>
    </Frame>
  );
}

/* ───────────── 派人去翻 ───────────── */

function ExploreSlide() {
  const step = useStep("explore");
  const [mode, setMode] = useState("self");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "send" : "self"); }, [step]);
  const send = mode === "send";
  const heap = <div className="heap" key={mode}>{range(18).map((i) => <i key={i} style={{ animationDelay: `${i * 0.05}s`, rotate: `${(i * 7) % 11 - 5}deg` }} />)}</div>;
  return (
    <Frame slideId="explore" eyebrow="讲解" title="翻箱倒柜，别在自己桌上" tone="night">
      <div className="desks" data-free>
        <div className="desk21 main"><b>你的桌子</b>{send ? <p className="page1">一页总结</p> : heap}</div>
        <div className={`desk21 sub${send ? "" : " off"}`}><b>{send ? "Explore 的桌子" : "没派人"}</b>{send && heap}</div>
      </div>
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "self", label: "自己翻", good: false }, { id: "send", label: "派 subagent", good: true }]} /><Verdict good={send} big={send ? "桌子还是干净的" : "活没干，桌子满了"}>{send ? "要紧的，再记进一个文件。" : "翻出来的，全堆在这儿。"}</Verdict></div>
    </Frame>
  );
}

export const slides = [
  <Cover title={["聊着聊着", "它就忘了"]} lead="它的桌子就这么大。什么该留，什么该收，你来定。" chips={["2 次提问", "动手做 2 件"]} orbit={["context rot", "/compact", "Explore", "事实块"]} art={<div className="memo21"><p>订单号 8841</p><p>好的！</p><p>……</p><p className="q">请问您的订单号是？</p></div>} />,
  <JarSlide />,
  <Frame slideId="big" eyebrow="讲解" title="换张大桌子，行不行">
    <div className="twodesk">{[["小桌子", 12, "一眼就找到"], ["大桌子，堆满", 60, "找得到吗？"]].map(([name, n, note], k) => <div key={String(name)} className={`mess m${k}`} data-free><div>{range(Number(n)).map((i) => <i key={i} className={i === (k ? 37 : 5) ? "hit" : ""} />)}</div><b>{name}</b><span>{note}</span></div>)}</div>
    <p className="say big-say">放得下，不等于找得准。</p>
  </Frame>,
  <ToolsSlide />, <SlideSlide />, <FactsSlide />, <TrimSlide />, <ExploreSlide />,
  <Check slideId="check" practiceId="bigger-slider" question="At turn 30 the agent asks for the order number again. The team wants to keep 40 turns, not 12. What is your advice?" options={[
    ["Good, forty is plenty.", "wrong:more"], ["Summarise the old turns.", "wrong:summary"], ["Pin it in a facts block.", "correct"], ["Ask the customer again every session.", "wrong:ask"]
  ]} art={<div className="memo21"><p>订单号 8841</p><p>……</p><p className="q">请问您的订单号是？</p></div>} />,
  <Check slideId="check2" practiceId="lost-in-the-middle" question="You give Claude ten reports at once. The key finding sits in report six, and it keeps missing it. What do you change first?" options={[
    ["Move the key finding to the top.", "correct"], ["Write it in capital letters.", "wrong:caps"], ["Add two more reports.", "wrong:add"], ["Switch to a bigger window.", "wrong:window"]
  ]} art={<div className="ten21" data-free>{range(10).map((i) => <i key={i} className={i === 5 ? "hit" : ""}>{i + 1}</i>)}</div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="退课客服，钉哪几样" tone="night"><Steps slideId="demo" follow={[0, 2, 3, 4]} rows={[
    { k: "学员号", v: "查什么都要用它", tone: "sun" }, { k: "哪门课", v: "报了两门，别退错", tone: "sky" }, { k: "付了多少", v: "一分都不能差", tone: "mint" }, { k: "答应过什么", v: "客户记得，它不记得", tone: "coral", note: "最容易漏" }, { k: "有新的", v: "马上更新", tone: "pink" }
  ]} says={["先问：丢了哪样会出事？", "名字要写全。", "数字写原样。", "这一样，最常惹麻烦。", "板子是活的，跟着聊天走。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="钉起来，还是随它滑"><Sorter practiceId="pin-or-slide" ask="钉不钉？点下面的格子。" done="就钉这四样" bins={[{ id: "pin", label: "钉在板子上", sub: "丢了会出事", tone: "coral" }, { id: "go", label: "随它滑走", sub: "忘了也没事", tone: "sky" }]} items={[
    { id: "hello", text: "“你好，在吗？”", tag: "在吗", bin: "go", why: "对，打个招呼而已。" }, { id: "order", text: "“我的报名号是 E-7702。”", tag: "报名号", bin: "pin", why: "对，后面全靠它。" }, { id: "amount", text: "“我一共付了 1,180 澳元。”", tag: "1,180 澳元", bin: "pin", why: "对，数字原样留着。" }, { id: "weather", text: "“今天墨尔本又下雨了。”", tag: "下雨", bin: "go", why: "对，聊聊天。" }, { id: "promise", text: "客服：“好的，这次不收你手续费。”", tag: "不收手续费", bin: "pin", why: "对，这是我们答应的。" }, { id: "deadline", text: "客服：“退款最晚 5 月 9 日办。”", tag: "5 月 9 日", bin: "pin", why: "对，过了就麻烦了。" }, { id: "thanks", text: "“谢谢，你人真好。”", tag: "谢谢", bin: "go", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这张派工单，哪里不对"><Spot practiceId="fix-the-dispatch" ask="点出派得不对的三条。" lines={[
    { id: "entry", text: "派一个去找：支付的入口在哪个文件？" }, { id: "whole", text: "派一个去：把整个仓库读一遍", fault: "太大，要拆" }, { id: "notes", text: "要紧的发现，记进 notes.md" }, { id: "raw", text: "回来的时候，把读过的文件原文都带上", fault: "只要总结" }, { id: "pass", text: "派下一个之前，把上一步的结论交给它" }, { id: "main", text: "剩下的，主对话自己慢慢翻", fault: "桌子会满" }
  ]} /></Frame>,
  <Pits title="三个坑，翻开看看" play="flip" pits={[
    { short: "调大窗口", wrong: "老忘事，窗口调大就好。", right: "钉起来", why: "调大，只是晚一点忘。" },
    { short: "砍短说明", wrong: "工具太多，说明砍短点。", right: "少挂几个", why: "说明太短，它拿错得更多。" },
    { short: "自己翻", wrong: "主对话里，把代码翻一遍。", right: "派人去翻", why: "只收一页总结，桌子才干净。" }
  ]} />,
  <Wrap lines={[["桌子就这么大", "什么都要摆，大也不一定找得准"], ["要紧的钉住", "号码、金额、日期、承诺"], ["派人去翻", "只收总结，记进文件"]]} tomorrow="客户发火了，要不要转人工？" />,
  <ClosingSlide links={[
    { kind: "官方 Notebook", title: "Automatic Context Compaction", why: "同一批工单，收拾和不收拾各跑一遍", time: "20 分钟", url: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/automatic-context-compaction.ipynb" },
    { kind: "官方文章", title: "Effective context engineering", why: "看长任务那一节，几种办法放一起比", time: "10 分钟", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { kind: "推荐观看", title: "Context Management in Claude Code", why: "Anthropic 官方 YouTube，选看", time: "4 分钟", url: "https://www.youtube.com/watch?v=eW3oTyfeWZ0", pick: true }
  ]} />
];
