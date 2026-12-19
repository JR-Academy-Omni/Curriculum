import { useState } from "react";

// Day 13 · 长对话不跑偏. One page per narration section, in the same order.

import { Ask, At, Cover, Judge, Sheet, Sorter, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const LAYERS = ["标题换一个吧", "加一段案例", "语气再轻松点", "还是用第一版", "数字放前面", "等等，先写结尾"];
const Glass = ({ n }: { n: number }) => (
  <div className="glass13" data-noclip aria-hidden>
    {LAYERS.slice(0, n).reverse().map((t, i) => <span key={t} style={{ rotate: `${(i % 2 ? -1 : 1) * 2}deg` }}>{t}</span>)}
    <b style={{ opacity: Math.max(0.16, 1 - n * 0.17) }}>别用感叹号</b>
  </div>
);

/* ───────────── 2 · 上下文是什么 ───────────── */

const SEEN: [string, string, string][] = [["你说过的话", "算，都在窗口里", "sky"], ["它写的稿子", "算，写过的也在", "mint"], ["你传的文件", "算，传进来就在", "sunshine"], ["你否掉的想法", "也算，一个字没删", "coral"]];
const DRAFTS: [string, string][] = [["应届生版", "已否掉"], ["线下摆摊版", "已否掉"], ["在职晚班版", "现在要的"]];

function Pile() {
  const step = useStep("pile");
  const [seen, setSeen] = useState<number | null>(null);
  return (
    <Frame slideId="pile" eyebrow="先弄清一个词" title="它到底看见了什么">
      <div className="b-cols fill pile13">
        <div className="b-stack">
          <p className="word13">上下文<small>context</small></p>
          <p className="b-mid" role="status">{seen === null ? "这一次对话里，它一起看得见的所有东西" : SEEN[seen][1]}</p>
        </div>
        <div className="win13">
          <b className="win13-tag">上下文窗口 context window</b>
          <div className={`chips13 ${show(step, 1)}`} role="group" aria-label="算不算上下文">{SEEN.map(([t, , tint], i) => <button key={t} type="button" aria-pressed={seen === i} className={`tint-${tint}${seen === i ? " on" : ""}`} onClick={() => setSeen(i)}>{t}</button>)}</div>
          <div className={`drafts13 ${show(step, 2)}`}>{DRAFTS.map(([t, s], i) => <p key={t} className={i === 2 ? "now" : ""}><b>{t}</b><span>{s}</span></p>)}</div>
          <p className={`nomark13 ${show(step, 2)}`}>没有哪一份标着“作废”</p>
          <div className={`bar13 ${show(step, 3)}`}><i style={{ width: "92%" }} /><span>别用感叹号</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 沉底 ───────────── */

function Drift() {
  const step = useStep("drift");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [yell, setYell] = useState(0);
  const n = mine ?? (isClassroom ? [0, 4, 4, 6, 6][Math.min(step, 4)] : 0);
  const y = mine !== null ? yell : isClassroom && step >= 2 ? 1 : 0;
  const say = n + y < 2 ? "好的，活动周六开始。" : n + y < 4 ? "好的，我们周六见哦！" : "太棒啦！！周六不见不散！！！";
  return (
    <Frame slideId="drift" eyebrow="为什么会跑偏" title="你说的话，沉下去了" tone="night">
      <div className="b-cols drift13">
        <div className="b-stack">
          <p className="b-ai big13" role="status" key={say}>{say}</p>
          <div className="b-row"><button type="button" className="run-btn" disabled={n >= 6} onClick={() => setMine(Math.min(6, n + 2))}>再聊十轮</button><button type="button" className="b-pill" disabled={yell > 2} onClick={() => { setMine(n); setYell(yell + 1); }}>再强调一遍</button></div>
          <p className="b-mid">{y ? "又多了一层，它还是忘" : n ? `第 ${n * 5 + 1} 轮` : "第 1 轮，记得清清楚楚"}</p>
        </div>
        <div className="cup13"><Glass n={n} />{y > 0 && <em key={y}>说了别用感叹号！× {y}</em>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 自动整理 ───────────── */

function Auto() {
  const step = useStep("auto");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"auto" | "own" | null>(null);
  const mode = mine ?? (isClassroom && step >= 3 ? "own" : "auto");
  return (
    <Frame slideId="auto" eyebrow="对话快满的时候" title="它会自己整理，够不够">
      <div className="b-cols fill auto13">
        <div className="b-stack">
          <div className="long13" aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} style={{ width: `${55 + ((i * 37) % 40)}%` }} />)}<b>快到上限</b></div>
          <p className={`b-mid ${show(step, 1)}`}>完整记录还在，它需要时能回头查</p>
        </div>
        <div className="b-stack">
          <Switch label="怎么保住约束" value={mode} onChange={setMine} options={[{ id: "auto", text: "只靠自动整理" }, { id: "own", text: "再自己写两行" }]} />
          <div className="sum13" role="status" key={mode}>
            <b>{mode === "auto" ? "概括后留下的" : "你放在手边的两行"}</b>
            {mode === "auto"
              ? <><p className="ok">秋季招生，招在职人群</p><p className="ask">预算上限三万 ？</p><p className="ask">不许提竞品名 ？</p></>
              : <><p className="ok">预算上限三万</p><p className="ok">不许提竞品名</p><em>需要时贴回对话里</em></>}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 五条路 ───────────── */

const WAYS = [
  { on: "漏了一条要求", go: "补一句", how: "“海报上要有截止日期。”", tint: "mint" },
  { on: "换话题了", go: "开个新对话", how: "推广方案归方案，招聘启事归启事", tint: "sky" },
  { on: "同一件事，越改越乱", go: "写交接摘要，重开", how: "越改越乱 · 新旧摇摆 · 否掉的又冒出来", tint: "coral" },
  { on: "这背景每次都要讲", go: "放进 Project", how: "课程设置、品牌语气", tint: "sunshine" },
  { on: "这是我的习惯", go: "交给记忆", how: "“我喜欢先看结论”", tint: "bubblegum" }
] as const;

function Four() {
  const step = useStep("four");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 2, 2, 3][Math.min(step, 5)] : 2);
  return (
    <Frame slideId="four" eyebrow="先看是哪种情况" title="五种情况，五条路">
      <div className="b-cols r fill ways13">
        <div className="b-stack" role="group" aria-label="哪种情况">{WAYS.map((w, i) => <button key={w.on} type="button" aria-pressed={i === at} className={`tint-${w.tint}${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{w.on}</button>)}</div>
        <div key={at} className={`sign13 tint-${WAYS[at].tint}`} role="status"><strong>{WAYS[at].go}</strong><p>{WAYS[at].how}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 走错路 ───────────── */

const ROUTES = [
  { name: "再强调一遍", out: "对话又长一截，旧稿一份没少", old: 3 },
  { name: "换更强的模型", out: "读得更细，毛病却在材料太乱", old: 3 },
  { name: "让它自己检查", out: "查的还是同一堆东西", old: 3 },
  { name: "去记忆里删", out: "被否掉的在对话里，不在记忆里", old: 3 },
  { name: "漏一条就重开", out: "背景重讲一遍，比补一句贵", old: 0 },
  { name: "摘要后重开", out: "干净的新对话，带着四块", old: 0 }
];

function Wrong() {
  const step = useStep("wrong");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 2, 4][Math.min(step, 4)] : 0);
  const r = ROUTES[at];
  const good = at === 5;
  return (
    <Frame slideId="wrong" eyebrow="小林的四十多轮" title="走错路，会怎样">
      <div className="b-cols fill route13">
        <div className="b-stack" role="group" aria-label="选哪条路">{ROUTES.map((x, i) => <button key={x.name} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{x.name}</button>)}</div>
        <div key={at} className={`res13 ${good ? "tint-mint" : "tint-coral"}`} role="status">
          <i>{good ? "对症" : at === 4 ? "过头了" : "不对症"}</i><strong>{r.name}</strong><p>{r.out}</p>
          <span>{r.old ? `旧稿还在：${r.old} 份` : "旧稿：0 份"}</span>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 四块 ───────────── */

const SLOTS = ["目标", "已定", "否掉", "下一步"];
const STUFF = [
  { t: "招在职人群，交主管审", slot: 0 }, { t: "中午吃什么", slot: -1 }, { t: "线上直播；预算待确认，上限三万", slot: 1 }, { t: "第三版标题的讨论", slot: -1 },
  { t: "应届生版，线下摆摊（人手不够）", slot: 2 }, { t: "先写朋友圈那一版", slot: 3 }, { t: "那句“辛苦啦”", slot: -1 }
];
const BOX_AT = [0, 2, 4, 5];

function Box() {
  const step = useStep("box");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const [junk, setJunk] = useState("");
  const packed = mine ?? (isClassroom ? BOX_AT.slice(0, Math.max(0, Math.min(step, 4))) : []);
  const full = packed.length === 4;
  return (
    <Frame slideId="box" eyebrow="当成搬家打包" title="哪些带走？">
      <div className="b-cols fill pack13">
        <div className="stuff13" role="group" aria-label="桌上的东西">{STUFF.map((s, i) => <button key={s.t} type="button" aria-pressed={packed.includes(i)} className={packed.includes(i) ? "gone" : ""} disabled={packed.includes(i)} onClick={() => { if (s.slot < 0) { setJunk(s.t); setMine(packed); } else { setJunk(""); setMine([...packed, i]); } }}>{s.t}</button>)}</div>
        <div className={`crate13${full ? " shut" : ""}`}>{SLOTS.map((name, k) => { const i = packed.find((x) => STUFF[x].slot === k); return <div key={name} className={i === undefined ? "" : "in"}><b>{name}</b><p>{i === undefined ? "" : STUFF[i].t}</p></div>; })}</div>
      </div>
      <p className="b-moral" role="status">{junk ? `“${junk}”，新家用不上` : full ? <>四块齐了，<span className="marker">封箱，走</span></> : `还差 ${4 - packed.length} 块`}</p>
    </Frame>
  );
}

/* ───────────── 8 · 否掉的要带 ───────────── */

function Reject() {
  const step = useStep("reject");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"no" | "yes" | null>(null);
  const [why, setWhy] = useState(false);
  const mode = mine ?? (isClassroom && step >= 2 ? "yes" : "no");
  const reason = why || (mine === null && isClassroom && step >= 3);
  return (
    <Frame slideId="reject" eyebrow="四块里最容易漏的" title="否掉的，一定要带">
      <div className="b-cols fill rej13">
        <div className="b-stack">
          <Switch label="摘要里带不带否掉" value={mode} onChange={(m) => { setMine(m); }} options={[{ id: "no", text: "没带否掉" }, { id: "yes", text: "带了否掉" }]} />
          <div className={`sheet13 ${mode}`} role="status"><b>否掉</b>{mode === "yes" ? <><p>应届生版</p><p>线下摆摊 {reason && <em>人手不够</em>}</p></> : <p className="empty">这一块是空的</p>}</div>
          {mode === "yes" && <button type="button" className="b-pill" onClick={() => setWhy(!why)}>{reason ? "原因在，条件变了能重新评估" : "假如，人手够了"}</button>}
        </div>
        <div className={`chat13 ${mode}`} key={mode}>
          <small>新对话里的草稿</small>
          <p>{mode === "no" ? "线上直播，晚班开课，再加一个周末线下摆摊点……" : "线上直播，晚班开课，朋友圈先发一版。"}</p>
          <footer>{mode === "no" ? "没人告诉它走过，摆摊就可能被写进方案" : "这条路被排除在外了"}</footer>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 9 · 多长 ───────────── */

const SIZES = [
  { name: "旧对话全文", h: 100, tint: "coral", say: "乱也跟着搬过去了" },
  { name: "缩短一半", h: 52, tint: "sunshine", say: "各部分都留一半，客套话也在" },
  { name: "挑出四块", h: 16, tint: "mint", say: "最小一堆，一页以内，够开工" }
];

function Size() {
  const step = useStep("size");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [2, 1, 2, 2, 0][Math.min(step, 4)] : 2);
  return (
    <Frame slideId="size" eyebrow="摘要要多长" title="挑，不是缩">
      <div className="b-cols r fill size13">
        <div className="b-stack" role="group" aria-label="三种写法">{SIZES.map((s, i) => <button key={s.name} type="button" aria-pressed={i === at} className={`tint-${s.tint}${i === at ? " on" : ""}`} onClick={() => setMine(i)}><b>{s.name}</b><i style={{ width: `${s.h}%` }} /></button>)}</div>
        <div className="verdict13" role="status" key={at}><strong>{SIZES[at].say}</strong><p>{at === 2 ? "换个没看过聊天的同事，只看这页能开工吗？" : at === 0 ? "新对话还没开始，就又累了" : "要的是挑，不是缩"}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · 那句话 ───────────── */

const ASKS = [
  { part: "分四块：目标、已确定的结论、明确否掉的方向、待办和下一步", name: "分四块", note: "替它定好格子。它照格子填，你照格子查。" },
  { part: "每块用短句", name: "用短句", note: "不让它写成作文。一条一条，核对起来快。" },
  { part: "（它交回来比原对话还长）", name: "写太长了", note: "回它一句：压成一页以内，只留四块，每块两句。" },
  { part: "不要加你的新建议", name: "不加新建议", note: "摘要记的是发生过的事。“或许可以改线上直播”一混进已定，你就分不清了。" }
];

function AskIt() {
  const step = useStep("ask");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 2, 3][Math.min(step, 4)] : 0);
  return (
    <Frame slideId="ask" eyebrow="请它写摘要" title="整句请求，念给你听">
      <div className="b-cols fill ask13">
        <div className="b-stack">
          <div className="req13"><p>这个对话已经很长了。请你为一个新对话写一份交接摘要，</p><p className={at === 0 ? "on" : ""}>分四块：目标、已确定的结论、明确否掉的方向、待办和下一步。</p><p className={at === 1 ? "on" : ""}>每块用短句，</p><p className={at === 3 ? "on" : ""}>不要加你的新建议。</p></div>
          <div className="b-row" role="group" aria-label="每一句的用处">{ASKS.map((a, i) => <button key={a.name} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => setMine(i)}>{a.name}</button>)}</div>
        </div>
        <div className="why13 tint-sunshine" role="status" key={at}><strong>{ASKS[at].name}</strong><p>{ASKS[at].note}</p>{at === 3 && <s>已定：或许可以改线上直播</s>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 11 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="short-fix" title="才聊了五轮"
    scene={<div className="b-quote tint-sunshine count13"><span>写得挺好</span><strong>260<small> / 200 字</small></strong><footer>才 5 轮<br />字数你说过</footer></div>}
    en="What is the best next step?" zh="下一步怎么做最好？"
    options={[
      { en: "Restate the 200-word limit in one short message.", zh: "发一句话，再说一遍 200 字的限制。", outcome: "correct" },
      { en: "Write a full handoff summary and start a new conversation.", zh: "写一份完整的交接总结，开新对话。", outcome: "wrong:restart" },
      { en: "Move to a more capable model and begin the notice again.", zh: "换更强的模型，通知从头写。", outcome: "wrong:model" },
      { en: "Save the word limit in a Project for all future work.", zh: "把字数限制存进 Project，以后都用。", outcome: "wrong:project" }
    ]} />
);

/* ───────────── 12 · 找错 ───────────── */

const TALK = [["重点招在职的人，晚上上课", "第 6 轮"], ["预算？大概三万，我再问问", "第 19 轮"], ["线下摆摊就算了，人手不够", "第 27 轮"], ["接下来先写朋友圈那一版", "第 41 轮"]];
const NOTE13 = [["目标", "招在职学员，主推晚班"], ["已定", "预算三万"], ["否掉", "线下摆摊"], ["下一步", "写朋友圈文案"]];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const found = tap === 1 || (isClassroom && step >= 2);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="摘要里，藏了一个错" compact>
      <div className="b-cols fill spot13">
        <div className="b-stack">{TALK.map(([t, n], i) => <p key={t} className={`b-me${found && i === 1 ? " hot" : ""}`}>{t}<small>{n}</small></p>)}</div>
        <div className={`note13 ${show(step, 0)}`} role="group" aria-label="交接摘要">{NOTE13.map(([k, v], i) => <button key={k} type="button" className={found && i === 1 ? "fixed" : tap === i ? "ok" : ""} onClick={() => setTap(i)}><b>{k}</b><span>{found && i === 1 ? <><s>{v}</s>预算待确认，上限三万</> : v}</span></button>)}</div>
      </div>
      <p className="spot-end" role="status">{found ? <>聊过和定了，<span className="marker">差一句你的确认</span></> : tap === null ? "对一对，点出写错的那条" : "这条对得上，再找找"}</p>
    </Frame>
  );
}

/* ───────────── 13 · 核对 ───────────── */

const LIMITS: [string, boolean][] = [["全部用简体中文", true], ["别提竞品的名字", false], ["控制在两页以内", true]];
const DECIDED: [string, boolean][] = [["主推晚班", true], ["海报用红色", false]];

function Verify() {
  const step = useStep("verify");
  const { isClassroom } = useLesson();
  const [lim, setLim] = useState<number[]>([]);
  const [dec, setDec] = useState<number[]>([]);
  const [fix, setFix] = useState(false);
  const mine0 = lim.length === 0 && dec.length === 0;
  const all = isClassroom && step >= 2;
  const limOn = (i: number) => lim.includes(i) || all;
  const decOn = (i: number) => dec.includes(i) || all;
  const patched = limOn(1) && (isClassroom && mine0 ? step >= 3 : fix);
  return (
    <Frame slideId="verify" eyebrow="摘要生成之后" title="核对，别省">
      <div className="b-cols fill ver13">
        <div className="b-stack">
          <b className="cap13">你说过的限制，摘要里有吗？</b>
          {LIMITS.map(([t, here], i) => <button key={t} type="button" className={`row13${limOn(i) ? (here || patched ? " ok" : " miss") : ""}`} onClick={() => { if (i === 1 && lim.includes(1)) setFix(true); setLim([...new Set([...lim, i])]); }}><span>{t}</span><em>{limOn(i) ? (here ? "在" : patched ? "补上了" : "漏了") : "点一下查"}</em></button>)}
        </div>
        <div className="b-stack">
          <b className="cap13">“已定”里，每条你拍过板吗？</b>
          {DECIDED.map(([t, did], i) => <button key={t} type="button" className={`row13${decOn(i) ? (did ? " ok" : " miss") : ""}`} onClick={() => setDec([...new Set([...dec, i])])}><span>{t}</span><em>{decOn(i) ? (did ? "拍过板" : "只是聊过") : "点一下问"}</em></button>)}
          <p className={`b-mid ${show(step, 1)}`}>新对话手里，只有这份摘要</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 14 · 新对话第一句 ───────────── */

const RETELL = {
  good: "目标是招在职人群，主推晚班，交主管审。预算待确认，上限三万。不提竞品，不走线下摆摊。",
  bad: "目标是招应届毕业生，预算三万已确认，可以加线下摆摊。"
};

function Reopen() {
  const step = useStep("reopen");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"good" | "bad" | null>(null);
  const mode = mine ?? (isClassroom && step >= 3 ? "bad" : "good");
  return (
    <Frame slideId="reopen" eyebrow="新对话" title="第一句，先让它复述">
      <div className="b-cols fill open13">
        <div className="b-stack">
          <p className="b-me">【交接摘要】目标……已定……否掉……下一步……<br />请先用三句话复述你对目标和限制的理解，我确认后再继续写第二部分。</p>
          <p className={`b-ai ${show(step, 1)}`} role="status" key={mode}>{RETELL[mode]}</p>
        </div>
        <div className="b-stack">
          <Switch label="复述对不对" value={mode} onChange={setMine} options={[{ id: "good", text: "复述对上了" }, { id: "bad", text: "复述里有错" }]} />
          <div className={`go13 ${mode === "good" ? "tint-mint" : "tint-coral"}`} role="status" key={`g${mode}`}>
            {mode === "good" ? <><strong>回一句“对，继续”</strong><p>再往下做第二部分</p></> : <><strong>回头改摘要</strong><p>改好，再开一个新对话。别在这里一条条补</p></>}
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 15 · 多天任务 ───────────── */

const DAYS = [["周一", "写朋友圈那一版"], ["周二", "做海报文案"], ["周三", "交主管审"]];

function Days() {
  const step = useStep("days");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [mate, setMate] = useState(false);
  const at = mine ?? (isClassroom && step >= 1 ? 1 : 0);
  const mateOn = mate || (isClassroom && step >= 3);
  return (
    <Frame slideId="days" eyebrow="一个方案做一个星期" title="每天收工，留一份">
      <div className="b-cols fill days13">
        <div className="b-stack" role="group" aria-label="哪一天">{DAYS.map(([d, n], i) => <button key={d} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}><b>{d}收工</b><span>摘要存进自己的文档</span></button>)}</div>
        <div className="b-stack">
          <div className="doc13" key={at}><small>{DAYS[at][0]}的摘要 · 下一步</small><strong className={step >= 2 || !isClassroom ? "hi" : ""}>{DAYS[at][1]}</strong><p>{at === 0 ? "周二早上，贴进新对话，先复述" : "第二天贴进去，接着做"}</p></div>
          <button type="button" className="b-pill" onClick={() => setMate(!mate)}>{mateOn ? "同事打开了同一份文档" : "小林请假，同事接手"}</button>
          {mateOn && <p className="b-mid" role="status">做到哪一步，哪些路走过，一看就懂</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 16 · Project 还是记忆 ───────────── */

function Where() {
  const step = useStep("where");
  return (
    <Frame slideId="where" eyebrow="存哪里" title="关于我，还是关于这类活" compact>
      <Sorter className="wh13" end="分好了。一个问题就够：关于人，还是关于活？"
        items={[
          { text: "我喜欢先看结论", box: "mem", why: "关于我这个人，记忆。", hint: "这是个人习惯，不是某类活的资料。" },
          { text: "这家公司的课程设置", box: "pro", why: "关于这类活，Project 的知识。", hint: "每次做这类活都要用，想想放哪。" },
          { text: "我习惯用简体中文", box: "mem", why: "个人偏好，记忆。", hint: "它描述的是你这个人。" },
          { text: "这个客户的行业术语表", box: "pro", why: "某类活的资料，放进它自己的 Project。", hint: "术语表是资料，不是习惯。" }
        ]}
        boxes={[{ id: "mem", name: "记忆", note: "关于我这个人", tint: "bubblegum" }, { id: "pro", name: "Project", note: "关于这类活", tint: "sunshine" }]} />
      <At slide="where" at={3} className="b-wash tint-sky where13"><p className="b-text">Project 用自己的记忆，也可能参考账号级记忆，不用别的 Project 的。{step >= 4 && <> 摘要里有客户姓名、合同金额，按公司规定办。</>}</p></At>
    </Frame>
  );
}

/* ───────────── 17 · 自己的交接摘要 ───────────── */

const Practice = () => (
  <Sheet practiceId="handover-note" title="你的交接摘要，四块"
    fields={[
      { id: "goal", label: "目标", hint: "给谁看，要什么样", tint: "sky" }, { id: "set", label: "已经定了", hint: "定了的，不是聊过的", tint: "mint" },
      { id: "no", label: "明确否掉", hint: "不要线下摆摊，人手不够", tint: "coral" }, { id: "next", label: "下一步", hint: "先写朋友圈那一版", tint: "sunshine" }
    ]}
    empty="四块写好，它就在这儿"
    compose={(v) => `【交接摘要】\n目标：${v.goal ?? ""}\n已经定了：${v.set ?? ""}\n明确否掉：${v.no ?? ""}\n下一步：${v.next ?? ""}\n\n请先用三句话复述你对目标和限制的理解，我确认后再继续。`}
    check={(v) => Object.values(v).join("").length > 400 ? "wrong:long" : /^(没有|无|暂无|没)/.test(v.no ?? "") || (v.no ?? "").length < 3 ? "wrong:reject" : ["goal", "set", "next"].some((k) => (v[k] ?? "").length < 4) ? "other" : "correct"} />
);

/* ───────────── 18 · 卡点 ───────────── */

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="行，还是不行？" tone="night">
    <Judge yes="行" no="不行" items={[
      { say: "聊了那么多，舍不得开新的", truth: false, why: "有用的几条，摘要里都带走了。剩下的，就是乱的来源。" },
      { say: "摘要它写的，直接贴", truth: false, why: "它会漏掉限制，也会把“聊过”写成“定了”。自己过一遍再贴。" },
      { say: "要做三天，每天收工写一张", truth: true, why: "第二天贴进去就接上了，同事接手也看得懂。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Hand Claude Cowork your first task", href: "https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop", length: "25 分钟" }} title="别喊了，搬家"
    keeps={[
      { big: "会沉底", text: "越聊越长，早先的规矩越淡", tint: "sky" },
      { big: "看情况", text: "小毛病补一句，跑偏了开新的", tint: "mint" },
      { big: "带四块", text: "目标、已定、否掉、下一步，核完再走", tint: "coral" }
    ]}
    next="记忆：怎么看、改、删，无痕聊天管什么。"
    read={{ title: "Working Memory（AI capabilities and limitations）", why: "为什么越聊越乱？看要点那一段。选看。", href: "https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory", length: "25 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>聊着聊着<br />它忘了？</>} lead="长对话，怎么拉回来" orbit={["太棒啦！", "第 30 轮", "说过不要了", "又来了"]} art={<Glass n={5} />} />,
  <Pile />, <Drift />, <Auto />, <Four />, <Wrong />, <Box />, <Reject />, <Size />, <AskIt />, <Check />, <Demo />, <Verify />, <Reopen />, <Days />, <Where />, <Practice />, <Pitfalls />, <Close />
]);
