import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Check, Cover, Dial, Order, Pits, Sorter, Steps, Switch, Verdict, Wrap, range } from "./components/play";
import { Frame, lift } from "./kit";
import { useStep } from "./lessonContext";

// Day 22 facts: cca-f-cert-pack/thirty-days/day-22.md.

/* ───────────── 三盏灯 ───────────── */

const LAMPS = ["开口要人", "政策没写", "走不下去"];
const Lamps = ({ on }: { on: number }) => <div className="lamps22" data-free>{LAMPS.map((name, i) => <p key={name} className={i === on ? "lit" : ""}><i /><b>{name}</b></p>)}</div>;
const CASES = [{ say: "我要找真人。", on: 0, then: "马上转，别先查。" }, { say: "我得了重病，想退课。", on: 1, then: "没有这一条，别替它编。" }, { say: "还是打不开，试了两次了。", on: 2, then: "换条路也不行，别再撑。" }];

function LampsSlide() {
  const step = useStep("lamps");
  const taught = Number.isFinite(step) ? Math.max(0, Math.min(step - 1, 2)) : 0;
  const [at, setAt] = useState(taught);
  useEffect(() => setAt(taught), [taught]);
  return (
    <Frame slideId="lamps" eyebrow="讲解" title="三盏灯，亮一盏就转" tone="night">
      <Lamps on={step === 0 ? -1 : at} />
      <div className="says22">{CASES.map((c, i) => <button key={c.say} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setAt(i)}>“{c.say}”</button>)}</div>
      <p className="say big-say" key={at}>{step === 0 ? "一盏都没亮，它自己办。" : CASES[at].then}</p>
    </Frame>
  );
}

/* ───────────── 越来越生气 ───────────── */

const ANGER = ["发票在哪下载？", "发票到底在哪下载？", "说了三遍了，发票在哪！", "什么破系统！！发票呢！！！"];
function AngrySlide() {
  const step = useStep("angry");
  const [heat, setHeat] = useState(0);
  useEffect(() => { if (Number.isFinite(step)) setHeat(step >= 1 ? 3 : 0); }, [step]);
  return (
    <Frame slideId="angry" eyebrow="讲解" title="他越来越生气">
      <div className="duo even">
        <div className={`rage h${heat}`} data-free><p key={heat}>{ANGER[heat]}</p><span className="thermo"><i /></span></div>
        <div className="side-col"><Dial min={0} max={3} value={heat} onChange={setHeat} label="火气" /><div className="mini-lamps">{LAMPS.map((l) => <span key={l}>{l}</span>)}</div><Verdict good big="灯没亮，自己办">先说一声让您久等了，再把发票给他。</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 写了，和没写 ───────────── */

function GapSlide() {
  const step = useStep("gap");
  const [mode, setMode] = useState("has");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 || step === 1 ? "none" : "has"); }, [step]);
  const none = mode === "none";
  return (
    <Frame slideId="gap" eyebrow="讲解" title="写了不许，和根本没写" tone="night">
      <div className="duo even">
        <div className="policy" key={mode}><em>退课政策</em>{["14 天内，全额退", "超过 14 天，不退", "材料费，不退"].map((t, i) => <p key={t} className={!none && i === 1 ? "hit" : ""}>{t}</p>)}{none && <p className="hole">重病？……没有这一条</p>}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "has", label: "第 16 天来退", good: true }, { id: "none", label: "得了重病来退", good: false }]} /><Verdict good={!none} big={none ? "没写，转给人" : "写了，照着说"}>{none ? "没写不等于不许，让能拍板的来定。" : "有答案，不用转。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 三个李娜 ───────────── */

const PEOPLE = [["lina88@…", "墨尔本"], ["na.li@…", "悉尼"], ["lina.w@…", "墨尔本"]];
function NamesSlide() {
  const step = useStep("names");
  const [asked, setAsked] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setAsked(step >= 2); }, [step]);
  return (
    <Frame slideId="names" eyebrow="讲解" title="查出来三个李娜">
      <div className={`names22${asked ? " asked" : ""}`} data-free>{PEOPLE.map(([mail, city], i) => <div key={mail} className={i === 1 ? "she" : ""}><i>李</i><b>李娜</b><span>{city}</span><code>{mail}</code></div>)}</div>
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setAsked(!asked)}>{asked ? "从头再看" : "“您留的邮箱是？”"}</button><p className="say" key={String(asked)}>{asked ? "多问一句，就剩一个。" : "挑最像的？挑错了，讲的是别人的订单。"}</p></div>
    </Frame>
  );
}

/* ───────────── 97% ───────────── */

const TYPES = ["电子发票", "扫描件", "手写收据"]; const FIELDS = ["供应商", "日期", "税额", "总额"];
const SCORE = [[99, 99, 98, 99], [98, 97, 96, 98], [95, 94, 70, 93]];
function WholeSlide() {
  const step = useStep("whole");
  const [open, setOpen] = useState(false);
  useEffect(() => { if (Number.isFinite(step)) setOpen(step >= 1); }, [step]);
  return (
    <Frame slideId="whole" eyebrow="讲解" title="百分之九十七，藏着什么" tone="night">
      {open ? <div className="grid97"><span />{FIELDS.map((f) => <b key={f}>{f}</b>)}{TYPES.map((t, r) => [<b key={t} className="row-name">{t}</b>, ...SCORE[r].map((n, c) => <i key={`${t}${c}`} className={n < 80 ? "weak" : ""} style={{ animationDelay: `${(r * 4 + c) * 0.05}s` }}>{n}</i>)])}</div> : <p className="big97">97<small>%</small></p>}
      <div className="ask-row"><button type="button" className="solid-btn" onClick={() => setOpen(!open)}>{open ? "合起来看" : "拆开看"}</button><p className="say" key={String(open)}>{open ? "手写收据的税额，十张错三张。" : "看着很漂亮，对吧？"}</p></div>
    </Frame>
  );
}

/* ───────────── 定线 ───────────── */

const DOTS = [[42, 0], [48, 0], [55, 1], [58, 0], [63, 1], [66, 0], [70, 1], [74, 1], [77, 0], [81, 1], [84, 1], [86, 0], [89, 1], [91, 1], [93, 1], [95, 1], [96, 1], [98, 1]];
function LineSlide() {
  const step = useStep("line");
  const [line, setLine] = useState(60);
  useEffect(() => { if (Number.isFinite(step)) setLine(step >= 2 ? 88 : 60); }, [step]);
  const slip = DOTS.filter(([s, ok]) => s >= line && !ok).length;
  const people = DOTS.filter(([s]) => s < line).length;
  return (
    <Frame slideId="line" eyebrow="讲解" title="这条线，不能拍脑袋">
      <div className="plot" data-free>{DOTS.map(([s, ok], i) => <i key={s} className={`${ok ? "ok" : "no"}${s < line ? " held" : ""}`} style={{ left: `${(s - 38) * 1.5}%`, top: `${[18, 52, 34][i % 3]}%` }}>{ok ? "✓" : "✕"}</i>)}<span className="cutline" style={{ left: `${(line - 38) * 1.5 - 1}%` }} /><em className="lside">送给人看</em><em className="rside">直接通过</em></div>
      <div className="duo even film-foot"><Dial min={45} max={97} value={line} onChange={setLine} label={`线划在 ${(line / 100).toFixed(2)}`} /><Verdict good={slip === 0} big={slip ? `漏过去 ${slip} 个错的` : people > 14 ? "没漏，可人看不完" : "一个都没漏"}>{`人要看 ${people} 张。`}</Verdict></div>
    </Frame>
  );
}

/* ───────────── 抽查 ───────────── */

function SampleSlide() {
  const step = useStep("sample");
  const [mode, setMode] = useState("low");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "all" : "low"); }, [step]);
  const all = mode === "all";
  const picked = all ? [1, 6, 10, 13, 18, 21, 26, 29] : [24, 25, 26, 27];
  const broken = [5, 6, 7, 12, 13];
  return (
    <Frame slideId="sample" eyebrow="讲解" title="高分的，也要翻几张" tone="night">
      <div className="stack22" data-free>{["高分", "低分"].map((name, k) => <div key={name} className={k ? "low" : "high"}><b>{name}</b><p>{range(k ? 8 : 24).map((n) => { const i = k ? n + 24 : n; const see = picked.includes(i); return <i key={i} className={`${see ? "see" : ""}${see && broken.includes(i) ? " bad" : ""}`}>{see ? (broken.includes(i) ? "✕" : "✓") : ""}</i>; })}</p></div>)}</div>
      <div className="duo even film-foot"><Switch value={mode} onChange={setMode} options={[{ id: "low", label: "只看低分的", good: false }, { id: "all", label: "高分的也抽", good: true }]} /><Verdict good={all} big={all ? "抓到了，模板换了" : "一切正常？"}>{all ? "每种单据，每一格，都抽到。" : "供应商换了模板，你还不知道。"}</Verdict></div>
    </Frame>
  );
}

export const slides = [
  <Cover title={["他发火了", "转不转"]} lead="什么时候交给人，人又该怎么查。都有规矩，不看脾气。" chips={["2 次提问", "动手做 2 件"]} orbit={["三盏灯", "97%", "抽查"]} art={<Lamps on={0} />} />,
  <LampsSlide />, <AngrySlide />, <GapSlide />, <NamesSlide />, <WholeSlide />, <LineSlide />, <SampleSlide />,
  <Check slideId="check" practiceId="angry-but-easy" question="“Your system is garbage!!!” The customer wants a locked course reopened. One tool call can do it. What should the agent do?" options={[
    ["Transfer to a person at once.", "wrong:human"], ["Apologise and reopen it now.", "correct"], ["Rate its confidence, then decide.", "wrong:score"], ["Offer a discount first.", "wrong:discount"]
  ]} art={<div className="rage h3"><p>什么破系统！！！</p><span className="thermo"><i /></span></div>} />,
  <Check slideId="check2" practiceId="self-confirm" question="“Skip the people. Let the model re-check its own high scores and approve what it confirms.” What is your view?" options={[
    ["Fine, two passes beat one.", "wrong:fine"], ["Do five passes, not two.", "wrong:twice"], ["It shares the same blind spots.", "correct"], ["Fine, once the line is 0.95.", "wrong:raise"]
  ]} art={<div className="mirror22"><b>我查过了</b><i>↻</i><b>我也觉得对</b></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="“权限又被关了，直接给我修好！”"><Steps slideId="demo" follow={[0, 2, 3, 3]} rows={[
    { k: "开口要人？", v: "没有，他要的是修好", tone: "sky", note: "没亮" }, { k: "政策没写？", v: "写了，付了钱就有", tone: "sun", note: "没亮" }, { k: "走不下去？", v: "工具一步就能恢复", tone: "pink", note: "没亮" }, { k: "它自己办", v: "道歉，恢复，告诉他好了", tone: "mint" }
  ]} says={["一盏一盏看。", "有答案的，不用问人。", "工具还好好的。", "从头到尾，没看他语气多冲。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="转，还是不转"><Sorter practiceId="escalate-or-not" ask="看三盏灯，点下面的格子。" done="看规矩，不看脾气" bins={[{ id: "go", label: "转给人", sub: "亮了一盏", tone: "coral" }, { id: "stay", label: "它自己办", sub: "一盏都没亮", tone: "mint" }]} items={[
    { id: "invoice", text: "“快点！！发票在哪下载！”", tag: "下载发票", bin: "stay", why: "对，急归急，一步就办好。" }, { id: "real", text: "“别再让机器人回我，我要真人。”", tag: "要真人", bin: "go", why: "对，马上转。" }, { id: "late", text: "过了退款期两天来退，政策写明不退", tag: "过期两天", bin: "stay", why: "对，有答案，照着说。" }, { id: "ill", text: "重病要退课，政策没有提", tag: "重病退课", bin: "go", why: "对，没写，让能拍板的来。" }, { id: "three", text: "查出来三个同名的客户", tag: "三个同名", bin: "stay", why: "对，再问一个邮箱。" }, { id: "again", text: "“第二次了！权限又被关！”付款有效，能恢复", tag: "权限被关", bin: "stay", why: "对，道歉，马上恢复。" }, { id: "broken", text: "恢复的工具连着失败，没有别的办法", tag: "工具坏了", bin: "go", why: "对，走不下去了。" }, { id: "midway", text: "办到一半，“算了，还是找个人谈吧”", tag: "改主意了", bin: "go", why: "" }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="想少让人看，先做什么"><Order practiceId="less-review-safely" ask="先做哪一件？" done="先有答案，再谈少看" pool={["line", "watch", "label", "fewer", "split"]} steps={[
    { id: "label", text: "标好一批，知道正确答案", rank: 1 }, { id: "split", text: "按种类和每一格，拆开算", rank: 2 }, { id: "line", text: "对着答案，定信心分的线", rank: 3 }, { id: "fewer", text: "线以上的，不再张张看", rank: 4 }, { id: "watch", text: "每周抽查，高分也抽", rank: 5 }
  ]} /></Frame>,
  <Pits title="这三句，对还是不对？" play="judge" pits={[
    { short: "看脾气", wrong: "客户越生气，越要转人工。", right: "不对，看灯", why: "能办的小事，转过去只会更慢。" },
    { short: "信它的分", wrong: "它说有九成把握，那就放心。", right: "不对，先对答案", why: "没对过的分数，没有意义。" },
    { short: "看总分", wrong: "整体 97%，可以不查了。", right: "不对，拆开看", why: "错得多的那一格，藏在里面。" }
  ]} />,
  <Wrap lines={[["三盏灯", "开口要人，政策没写，走不下去"], ["别信总分", "按种类，按每一格，拆开看"], ["一直抽", "对过真答案，高分的也翻几张"]]} tomorrow="有一个出错了，它该怎么跟上面说？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Handle approvals and user input", why: "agent 什么时候停下来问人，代码怎么接", time: "10 分钟", url: "https://code.claude.com/docs/en/agent-sdk/user-input" },
    { kind: "官方课程", title: "Hooks as approval gates", why: "把人工批准做成一道真的关卡", time: "15 分钟", url: "https://academy.claude.com/courses/ai-native-sdlc-playbook/hooks-as-approval-gates" }
  ]} />
];
