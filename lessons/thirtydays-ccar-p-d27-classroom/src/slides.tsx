import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 27 · 两个小时，怎么坐下来. One slide per narration section, same ids and order.

const WelcomeSlide = () => (
  <Cover title={<>两个小时，<br />怎么坐下来？</>} lead="今天不讲新知识，只练坐法。跟着小周，从九点坐到十点五十二分。" chips={["四招", "一道完整的题", "十分钟小考场"]}
    orbit={[{ text: "第 12 题" }, { text: "Select TWO" }, { text: "还剩几分钟？" }, { text: "先标记" }, { text: "第 35 题" }, { text: "问的是什么？" }]}>
    <div className="hero27"><Icon name="clock" /><strong>120<small>分钟</small></strong><p>一口气坐完 <b>70</b> 题</p><div aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} className={i < 35 ? "half" : ""} />)}</div></div></Cover>
);

/* ───────────── clock ───────────── */

const spent = (n: number) => Math.round((n * 120) / 70);
const BUDGET27 = [{ t: "1 分钟", s: "概念短题" }, { t: "1 分半", s: "普通的题" }, { t: "2 分半", s: "长材料的题，最多" }];
function ClockSlide() {
  const step = useStep("clock");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const q = mine ?? (isClassroom && step < 1 ? 1 : 35);
  const m = spent(q);
  return (
    <Frame slideId="clock" eyebrow="讲解 · 节奏" title="一道题，一分四十二秒">
      <div className="clock27"><div className="dial27"><svg viewBox="0 0 200 200" aria-hidden><circle cx="100" cy="100" r="84" /><circle cx="100" cy="100" r="84" className="go" pathLength={120} strokeDasharray={`${m} 120`} transform="rotate(-90 100 100)" /></svg><b key={q}>{m}<small>分钟</small></b></div>
        <div className="sum27"><p>120 分钟 ÷ 70 题</p><strong>1 分 42 秒</strong><p>平均一道题</p></div></div>
      <div className={`bud27 ${show(step, 2)}`}>{BUDGET27.map((b) => <div key={b.t}><b>{b.t}</b><span>{b.s}</span></div>)}</div>
      <Slide label={`第 ${q} 题，表上该走到 ${m} 分钟`} min={1} max={70} value={q} onChange={setMine} ends={["第 1 题", "第 70 题"]} />
      <p className={`foot-line ${show(step, 1)}`}>{step >= 3 ? "做得快的时候，省下的时间留给标记的题" : "第 35 题，表上是 60 分钟，刚好一半"}</p>
    </Frame>
  );
}

/* ───────────── pace ───────────── */

const MARKS27 = [{ q: 12, goal: 21, real: 21, tip: "正点。可这一题她会卡三分钟" }, { q: 24, goal: 41, real: 47, tip: "慢了 6 分钟，接下来的短题别恋战" }, { q: 35, goal: 60, real: 72, tip: "慢了 12 分钟，还剩 48 分钟做 35 道题" }];
function PaceSlide() {
  const step = useStep("pace");
  const [k, setK] = useFocus(step, step >= 3 ? 2 : step === 2 ? 1 : 0);
  const [pace, setPace] = useState<number | null>(null);
  return (
    <Frame slideId="pace" eyebrow="讲解 · 路标" title="三个路标，早点看表">
      <div className="pace27">{MARKS27.map((m, i) => {
        const seen = step >= (i < 2 ? 2 : 3);
        const d = m.real - m.goal;
        return <button key={m.q} type="button" aria-pressed={i === k} className={`${i === k ? "on" : ""} ${seen ? (d > 0 ? "late" : "fine") : ""}`} onClick={() => setK(i)}>
          <small>第 {m.q} 题</small><strong>{m.goal} 分钟</strong><span>表上该走到这里</span>
          <p className={seen ? "real27 reveal on" : "real27 reveal"}>小周 {m.real} 分钟 · {d > 0 ? `慢 ${d} 分钟` : "正点"}</p></button>;
      })}</div>
      <p className="foot-line" aria-live="polite">{step < 2 ? "第 35 题是中点，走快走慢，后面都还有一半的路" : MARKS27[k].tip}</p>
      <div className={`pacebtn27 ${show(step, 4)}`}><Pills label="你的表上" value={pace} onPick={(v) => setPace(pace === v ? null : v)} options={[{ id: 0, text: "我快了" }, { id: 1, text: "我慢了" }]} />
        <p className="tip27" aria-live="polite">{pace === 0 ? "好事。多出来的时间，留给标记的题" : pace === 1 ? "别慌。多排除，少细读，拿不准就标记" : "你是哪一种？点一下"}</p></div>
    </Frame>
  );
}

/* ───────────── last ───────────── */

const LINES27 = [
  ["A bank's assistant drafts replies to customers about account fees.", "银行的助手替客服起草关于账户费用的回信。"],
  ["Last week it quoted a monthly fee that is not on the price list.", "上周它报出了一个价格表上没有的月费。"],
  ["The price list is a spreadsheet, and the assistant has no tool that can read it.", "价格表是一份表格，助手没有能读它的工具。"],
  ["A human reviews only the replies the assistant flags as unsure, and this one was not flagged.", "真人只看助手标了拿不准的回复，这一封没有被标记。"]
];
const ASKS27 = [{ en: "What is the root cause of the wrong fee?", zh: "报错费用的根本原因是什么？", hit: 2, tab: "问根本原因" }, { en: "Which change would have put a human in front of this reply?", zh: "哪项改动能让真人在这封回复发出前看到它？", hit: 3, tab: "问真人审查" }];
const KW27 = [["最先失效的组件", "看负载和各组件的上限"], ["最该加的控制", "看风险和副作用"], ["缺了哪个评估维度", "看事故属于哪一类"]];
function LastSlide() {
  const step = useStep("last");
  const [a, setA] = useFocus(step, step >= 2 ? 1 : 0);
  const ask = ASKS27[a];
  return (
    <Frame slideId="last" eyebrow="讲解 · 第一招" title="先看最后一句" compact>
      <ul className="lines27">{LINES27.map(([en, zh], i) => <li key={en} className={step >= 1 ? (i === ask.hit ? "hit" : "dim") : ""}><span>{en}</span><small>{zh}</small></li>)}</ul>
      <div className={`askrow27 ${show(step, 1)}`}><Pills label="最后一句" value={a} onPick={setA} options={ASKS27.map((x, i) => ({ id: i, text: x.tab }))} />
        <div className="ask27"><b>{ask.en}</b><small>{ask.zh}</small></div></div>
      {step >= 4 ? <div className="kw27 rise">{KW27.map(([x, y]) => <div key={x}><b>{x}</b><span>{y}</span></div>)}</div>
        : <p className={`foot-line ${show(step, 3)}`}>没有目标地读完四行，读完才发现读错了线索</p>}
    </Frame>
  );
}

/* ───────────── ring ───────────── */

const EYES27 = [["驻留", "决定部署面"], ["不可逆", "审批放在那一步之前"], ["有副作用", "重试要幂等"], ["多租户", "键里带租户，服务器核对"], ["预算上限", "硬上限要在代码里卡住"], ["SLA", "看承诺做不做得到"], ["只读", "只给读的权限"], ["第三方", "内容不可信，也看供应链"]];
const RING_OPTS27 = [["Ask the agent, in its prompt, to double-check each email before sending", "在提示词里让代理发送前再检查一遍"], ["Add a human approval step before the send action", "在发送动作之前加一道人工批准"], ["Switch to a larger model", "换一个更大的模型"], ["Review the sent emails once a week", "每周查看一次已发出的邮件"]];
function RingSlide() {
  const step = useStep("ring");
  const [w, setW] = useFocus(step, step >= 3 ? 1 : -1);
  const ringed = w === 1 || step >= 3;
  return (
    <Frame slideId="ring" eyebrow="讲解 · 第二招" title="圈出题眼" compact>
      <div className="ring27"><div><div className="eyes27">{EYES27.map(([t], i) => <button key={t} type="button" aria-pressed={i === w} className={i === w ? "on" : ""} onClick={() => setW(i === w ? -1 : i)}>{t}</button>)}</div>
        <p className="eyetip27" aria-live="polite">{w >= 0 ? `${EYES27[w][0]}，通常指向：${EYES27[w][1]}` : "点一个词，看它通常指向什么"}</p></div>
        <div className={`qa27 ${show(step, 2)}`}><p><b>An agent can send one email to every customer. A sent email <mark className={ringed ? "ring" : ""}>cannot be recalled</mark>. Which change is the most direct way to make it safer? (Select ONE.)</b><small>代理能给每位客户发邮件，发出去的邮件收不回来。哪项改动最直接地让它更安全？选一项。</small></p>
          <ul>{RING_OPTS27.map(([en, zh], i) => <li key={en} className={step >= 3 ? (i === 1 ? "win" : "out") : ""}><b>{"ABCD"[i]}</b><span>{en}<small>{zh}</small></span>{step >= 3 && i === 1 && <Icon name="check" />}</li>)}</ul></div></div>
    </Frame>
  );
}

/* ───────────── kinds ───────────── */

const KINDS27 = [
  { name: "叮嘱模型", tone: "sky", icon: "chat", why: "改起来最快，写一句就算做了事", ok: "语气、格式这类软要求，叮嘱最直接", at: [1, 2] },
  { name: "换更大的模型", tone: "mint", icon: "bolt", why: "听着像升级，花钱也多", ok: "材料说明任务超出了现有模型的能力", at: [3, 3] },
  { name: "调参数", tone: "sunshine", icon: "tool", why: "看着是对症下药", ok: "材料证明问题恰好出在这个参数上", at: [4, 4] },
  { name: "完美方案", tone: "bubblegum", icon: "shield", why: "什么都好，什么都不用付出", ok: "题目问的就是哪个最划算，要比代价", at: [5, 5] }
];
function KindsSlide() {
  const step = useStep("kinds");
  const [turned, setTurned] = useState<boolean[]>([false, false, false, false]);
  return (
    <Frame slideId="kinds" eyebrow="讲解 · 第三招" title="四种老长相，各有例外">
      <div className="kinds27">{KINDS27.map((k, i) => { const open = (step >= k.at[1]) !== turned[i]; return (
        <button key={k.name} type="button" aria-pressed={open} className={`tone-${k.tone} ${show(step, k.at[0])}`} onClick={() => setTurned(turned.map((t, j) => (j === i ? !t : t)))}>
          <span className="kh27"><Icon name={k.icon} /><b>{k.name}</b></span><span className="why27">诱人在于：{k.why}</span>
          {open ? <span className="okk27"><small>什么时候反而对</small>{k.ok}</span> : <span className="tap27">点一下，看例外</span>}</button>); })}</div>
    </Frame>
  );
}

/* ───────────── strike ───────────── */

const STR27 = [["Raise the timeout to 90 seconds", "把超时调到 90 秒", ""], ["Add a prompt line asking the model to wait longer", "在提示词里加一句，请模型多等一会", "超时在接口那一层，模型管不着"], ["Switch to a larger model", "换一个更大的模型", "毛病不在模型"], ["Review the logs once a week", "每周看一次日志", "事后才看见"]];
function StrikeSlide() {
  const step = useStep("strike");
  const [mine, setMine] = useState<number[] | null>(null);
  const out = mine ?? (step >= 2 ? [1, 2, 3] : []);
  const ringed = step >= 1;
  const flip = (i: number) => setMine(out.includes(i) ? out.filter((x) => x !== i) : [...out, i]);
  const allThree = out.length === 3 && !out.includes(0);
  return (
    <Frame slideId="strike" eyebrow="讲解 · 第三招" title="划掉，要有理由" compact>
      <div className="sq27"><p><b>A nightly report job calls a slow, <mark className={ringed ? "ring" : ""}>read-only</mark> export API. Last night the call timed out at 30 seconds and <mark className={ringed ? "ring" : ""}>nothing was written</mark> anywhere. Retried, the same call <mark className={ringed ? "ring" : ""}>finished in 45 seconds</mark>. What is the simplest fix? (Select ONE.)</b>
        <small>一个报表任务每晚调用一个很慢的只读导出接口。昨晚 30 秒超时，没有写出任何数据，重试后 45 秒完成。最简单的修法是什么？选一项。</small></p></div>
      <div className="sopts27">{STR27.map(([en, zh, why], i) => <button key={en} type="button" aria-pressed={out.includes(i)} className={`${out.includes(i) ? "gone" : ""} ${allThree && i === 0 ? "win" : ""}`} onClick={() => flip(i)}>
        <b>{"ABCD"[i]}</b><span className="t">{en}<small>{zh}</small></span>{out.includes(i) && why && <em className="pop">{why}</em>}{allThree && i === 0 && <Icon name="check" />}</button>)}</div>
      <p className="foot-line" aria-live="polite">{allThree ? "留下的，是材料证明过的那个参数" : out.length ? "划得有理由才划，想不出理由就留着" : "点一项，把它划掉"}</p>
    </Frame>
  );
}

const Check2Slide = () => (
  <CheckPage slideId="check2" title="回复太生硬，怎么改？" practiceId="tone-fix"
    question={inLang("最后一句问最直接的改法。你怎么选？", "The question asks for the most direct fix. What do you pick?")}
    options={[
      { label: inLang("每封回复发出前，加一道人工批准", "Add human approval before every reply"), outcome: "wrong:approve" },
      { label: inLang("在 system prompt 里写一句语气要求，附一个例句", "Add a tone line and an example to the system prompt"), outcome: "correct" },
      { label: inLang("换成最大的模型", "Switch to the largest model"), outcome: "wrong:bigger" }
    ]}
    rightNote="只是语气，请求就够了" retryNote="材料里有风险吗？">
    <div className="tone27"><p className="quote">“您的退款申请已受理，请知悉。”</p><div><Icon name="check" /><b>没有风险</b></div><div><Icon name="check" /><b>没有副作用</b></div><div><Icon name="check" /><b>没有数据问题</b></div></div>
  </CheckPage>
);

/* ───────────── multi ───────────── */

const MULTI27 = { en: "An agent reads customer emails that may contain hostile instructions. Which TWO controls most reduce the risk that it acts on them? (Select TWO.)", zh: "代理会读客户邮件，邮件里可能夹着恶意指令。哪两项最能降低它照做的风险？选两个。",
  opts: [{ t: "Give the agent only the permissions its job needs", z: "只给它这份工作需要的权限", ok: true }, { t: "Tell it in the prompt to ignore instructions inside emails", z: "在提示词里叮嘱它别理邮件里的指令" }, { t: "Require human approval before any send or change action", z: "发送或修改之前，要人工批准", ok: true }, { t: "Switch to a larger model", z: "换一个更大的模型" }, { t: "Lower the temperature", z: "把温度调低" }] as { t: string; z: string; ok?: boolean }[] };
function MultiSlide() {
  const [pick, setPick] = useState<number[]>([]);
  const n = pick.length;
  const ok = n === 2 && pick.every((i) => MULTI27.opts[i].ok);
  return (
    <Frame slideId="multi" eyebrow="讲解 · 多选题" title="先数，要选几个" compact>
      <div className="multi27"><p><b>{MULTI27.en}</b><small>{MULTI27.zh}</small></p><div className="count27" aria-hidden>{[0, 1, 2].map((i) => <i key={i} className={i < n ? (n > 2 ? "over" : "in") : i > 1 ? "none" : ""} />)}</div></div>
      <div className="opts27">{MULTI27.opts.map((o, i) => <button key={o.t} type="button" aria-pressed={pick.includes(i)} className={pick.includes(i) ? (ok ? "ok" : "on") : ""} onClick={() => setPick(pick.includes(i) ? pick.filter((x) => x !== i) : [...pick, i])}><b>{"ABCDE"[i]}</b><span>{o.t}<small>{o.z}</small></span></button>)}</div>
      <p className="foot-line" aria-live="polite">{n === 0 ? "题目要两个，你先选" : n === 1 ? "还差一个，题目写了选两个" : n > 2 ? "多了，题目只要两个" : ok ? "对，数量对，也正是这两个" : "数量对了，再看看是不是这两个"}</p>
    </Frame>
  );
}

/* ───────────── mark ───────────── */

const QUEUE27 = ["已经缩到两个选项的", "有点印象的", "完全没见过的"];
function MarkSlide() {
  const step = useStep("mark");
  const [why, setWhy] = useState<number | null>(null);
  return (
    <Frame slideId="mark" eyebrow="讲解 · 第四招" title="先填一个，再标记" compact>
      <div className="mark27"><div className="mq27"><Icon name="flag" /><b>第 17 题</b><span>当前答案 B</span><em>已标记</em></div>
        <div className={show(step, 1)}><div className="dots27" aria-hidden>{Array.from({ length: 70 }, (_, i) => <i key={i} />)}</div><p className="cap27">70 题里有 10 题不计分，分不出是哪些，所以每题都答</p></div>
        <div className={`queue27 ${show(step, 2)}`}><b>还剩 8 分钟，6 道标记，先看</b>{QUEUE27.map((t, i) => <span key={t}><i>{i + 1}</i>{t}</span>)}</div>
        <div className={show(step, 3)}><Pills label="回头时" value={why} onPick={(v) => setWhy(why === v ? null : v)} options={[{ id: 0, text: "重读发现漏看了不可逆" }, { id: 1, text: "只是觉得 C 好像也行" }]} />
          <p className="res27" aria-live="polite">{why === 0 ? "改成 C。理由写得出来：漏看了关键词" : why === 1 ? "不改，B 留着。没有新的理由" : "回头看到答案，要不要改？点一种情况"}</p></div></div>
      <p className={`foot-line ${show(step, 4)}`}>写不出理由的改动，改回去</p>
    </Frame>
  );
}

/* ───────────── worked ───────────── */

const WORK27 = [{ t: "超时从 10 秒调到 30 秒", no: "只是调参数" }, { t: "在提示词里叮嘱别重复退款", no: "模型看不到重试" }, { t: "退款工具带上幂等键", no: "" }, { t: "每周审一次退款日志", no: "事后补救" }];
const SECS27 = [0, 5, 25, 35, 48, 60, 60];
const MSG27 = ["先别急着读日志", "第一步，先看最后一句，5 秒", "第二步，读日志，跳过订单和物流的介绍，20 秒", "第三步，草稿纸上写四个词，10 秒", "第四步，先划掉前两项", "第四步，看完四个选项，共 25 秒", "一共 60 秒，没有一步是重读"];
function WorkedSlide() {
  const step = useStep("worked");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 6) : 6);
  return (
    <Frame slideId="worked" eyebrow="老师演示 · 第 9 题" title="一道题，一分钟" compact>
      <div className="work27"><div className="log27"><small className={s >= 2 ? "skip" : ""}>订单、物流、退款三个系统的介绍{s >= 2 && "（跳过）"}</small>{["退款，超时", "自动重试", "第二次成功"].map((t, i) => <p key={t}><i>{i + 1}</i>{t}</p>)}<p className="bad"><Icon name="money" />客户收到两笔退款</p><b className={s >= 1 ? "lit" : ""}>哪项改动，最能防止再次发生？选一项</b></div>
        <div className="side27"><div className={`note27 ${s >= 3 ? "" : "hid"}`}><small>草稿纸</small>{["有副作用", "超时", "重试", "重复执行"].map((t) => <span key={t}>{t}</span>)}</div>
          <ul>{WORK27.map((o, i) => <li key={o.t} className={(s >= 4 && i < 2) || (s >= 5 && i === 3) ? "out" : s >= 5 && i === 2 ? "win" : ""}><span>{o.t}</span>{o.no && ((s >= 4 && i < 2) || (s >= 5 && i === 3)) && <em className="pop">{o.no}</em>}{s >= 5 && i === 2 && <Icon name="check" />}</li>)}</ul></div></div>
      <div className="bar"><p aria-live="polite">{MSG27[s]}</p><b className="secs27">{SECS27[s]} 秒</b><button type="button" className="run-btn" onClick={() => setMine(s >= 6 ? 0 : s + 1)}>{s >= 6 ? "从头看" : "往下走"}</button></div>
    </Frame>
  );
}

/* ───────────── calm ───────────── */

const CALM27 = [
  { name: "卡住三分钟", steps: ["选更像的那个", "打上标记", "往下走"], why: "再想下去，是拿后面题的时间换这一道", tone: "coral" },
  { name: "连着三道没把握", steps: ["停十秒，深呼吸两次", "对眼前这道用排除法选一个", "标记，继续"], why: "下一道是新题，不会因为前三道难就变难", tone: "sky" },
  { name: "看到没见过的", steps: ["先看最后一句，圈题眼", "比做法，不比名字", "选最像的，标记"], why: "不认识的名字，常常只是背景", tone: "mint" }
];
function CalmSlide() {
  const step = useStep("calm");
  const [k, setK] = useFocus(step, step >= 3 ? 2 : step === 2 ? 1 : 0);
  const c = CALM27[k];
  return (
    <Frame slideId="calm" eyebrow="讲解 · 慌的时候" title="卡住的三种时刻">
      <Pills label="哪种时刻" value={k} onPick={setK} options={CALM27.map((x, i) => ({ id: i, text: x.name }))} />
      <ol key={k} className="calm27">{c.steps.map((t, i) => <li key={t} className={`rise tone-${c.tone}`}><i>{i + 1}</i><b>{t}</b></li>)}</ol>
      <p className="foot-line" aria-live="polite">{c.why}</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="第 58 题，没见过的配置名" practiceId="unseen"
    question={inLang("你怎么办？", "What do you do now?")}
    options={[
      { label: inLang("停下来，使劲回忆这个名字在哪里见过", "Stop and try to remember where you saw the name"), outcome: "wrong:recall" },
      { label: inLang("看最后一句和题眼，选最像的，标记", "Read the last sentence, find the constraint, pick, mark"), outcome: "correct" },
      { label: inLang("整题空着，直接做下一题", "Leave it blank and move on"), outcome: "wrong:blank" }
    ]}
    rightNote="名字只是背景，比的是做法" retryNote="不能耗着，也不能放弃">
    <div className="stuck27"><p><small>第</small><strong>58</strong><small>题</small></p><div><Icon name="clock" /><b>时间还算充裕</b></div><div className="bad"><Icon name="search" /><b>一个没见过的名字</b></div></div>
  </CheckPage>
);

/* ───────────── practice ───────────── */

const CARDS27: { t: string; feel: string; min: number }[] = [{ t: "整页陌生配置", feel: "没见过", min: 6 }, { t: "幂等键", feel: "一看就会", min: 1 }, { t: "最小权限", feel: "一看就会", min: 1 }, { t: "生僻新名词", feel: "没见过", min: 5 }, { t: "两项都像对", feel: "要想想", min: 2 }, { t: "驻留定部署", feel: "一看就会", min: 1 }, { t: "很长的日志", feel: "要想想", min: 3 }, { t: "又在叮嘱模型", feel: "一看就会", min: 1 }];
type Act27 = "do" | "flag" | "skip";
const ACTS27: { id: Act27; text: string }[] = [{ id: "do", text: "现在做" }, { id: "flag", text: "猜一个，标记" }, { id: "skip", text: "空着" }];
const RIGHT27 = CARDS27.map((c): Act27 => (c.min >= 5 ? "flag" : "do"));
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("ten-minutes");
  const [acts, setActs] = useState<{ i: number; a: Act27 }[]>([]);
  const [rang, setRang] = useState(false);
  const done = outcome === "correct" || revealed;
  const list = revealed && outcome !== "correct" ? RIGHT27.map((a, i) => ({ i, a })) : acts;
  const of = (i: number) => list.find((x) => x.i === i)?.a;
  const cost = (x: { i: number; a: Act27 }) => (x.a === "do" ? CARDS27[x.i].min : x.a === "flag" ? 0.5 : 0);
  const used = list.reduce((s, x) => s + cost(x), 0);
  let clock = 0;
  const got = new Set<number>();
  list.forEach((x) => { clock += cost(x); if (x.a === "do" && clock <= 10) got.add(x.i); });
  const seen = rang || done;
  const set = (i: number, a: Act27) => { setRang(false); setActs([...acts.filter((x) => x.i !== i), { i, a }]); };
  const bell = () => {
    if (acts.length < 8) return submit("other");
    setRang(true);
    if (used > 10) return submit("wrong:order");
    if (acts.some((x) => x.a === "skip")) return submit("wrong:blank");
    submit(acts.every((x) => x.a === RIGHT27[x.i]) ? "correct" : "wrong:timid");
  };
  const left = 10 - used;
  return (
    <Frame slideId="practice" eyebrow="你来做 · 一共十分钟" title="先做哪几张？" compact>
      <div className="exam27">{CARDS27.map((c, i) => { const a = of(i); return <div key={c.t} className={seen && a === "do" ? (got.has(i) ? "ok" : "late") : a ? `a-${a}` : ""}><p><b>{c.t}</b><small>{c.feel} · {c.min} 分钟</small></p><div role="group" aria-label={c.t}>{ACTS27.map((x) => <button key={x.id} type="button" aria-pressed={a === x.id} disabled={done} className={a === x.id ? "on" : ""} onClick={() => set(i, x.id)}>{x.text}</button>)}</div></div>; })}</div>
      <div className="bar"><div className="tank27"><i style={{ width: `${Math.min(100, used * 10)}%` }} className={left < 0 ? "over" : ""} /><b>{left < 0 ? `超了 ${-left} 分钟` : `还剩 ${left} 分钟`}</b></div>{seen ? <p className={done ? "done-line" : "retry-line"}>稳稳拿到 {got.size} 分{list.some((x) => x.a === "flag") ? `，还猜了 ${list.filter((x) => x.a === "flag").length} 道` : ""}</p> : <p>每张都是一分</p>}{!done && <button type="button" className="run-btn" onClick={bell}>打铃</button>}</div>
    </Frame>
  );
}

/* ───────────── env ───────────── */

const BEFORE27 = ["两个小时不会被打扰", "手机放到够不着的地方", "不查资料", "不开别的窗口", "做完之前不看解析"];
const NOTE27 = [["总用时", "小周 112 分钟"], ["第 35 题时的表", "小周 72 分钟"], ["标记了几道", "小周 6 道"]];
function EnvSlide() {
  const step = useStep("env");
  const [on, setOn] = useState<string[]>([]);
  const all = [...BEFORE27, ...NOTE27.map((n) => n[0])];
  const flip = (t: string) => setOn(on.includes(t) ? on.filter((x) => x !== t) : [...on, t]);
  const btn = (t: string, sub?: string) => <button key={t} type="button" aria-pressed={on.includes(t)} className={on.includes(t) ? "on" : ""} onClick={() => flip(t)}><span className="box27">{on.includes(t) && <Icon name="check" />}</span><b>{t}</b>{sub && <small>{sub}</small>}</button>;
  return (
    <Frame slideId="env" eyebrow="讲解 · 考场环境" title="环境照考场来" compact>
      <div className="env27"><div className={show(step, 0)}><p className="hd27">开考前</p><div className="ticks27">{BEFORE27.map((t) => btn(t))}</div></div>
        <div className={show(step, 2)}><p className="hd27">考完，先别看解析，记三样</p><div className="ticks27">{NOTE27.map(([t, s]) => btn(t, s))}</div></div></div>
      <p className={`foot-line ${show(step, 1)}`}>{on.length === all.length ? "都准备好了" : `还差 ${all.length - on.length} 项`}</p>
    </Frame>
  );
}

/* ───────────── after ───────────── */

const SEVEN27: { d: string; ok: number; n: number; why: [string, string][] }[] = [
  { d: "Integration", ok: 9, n: 15, why: [["读漏", "没注意工具有副作用"], ["读漏", "没注意多租户"], ["不会", "检索架构选错"], ["不会", "什么时候全放进上下文"], ["带跑", "选了在 prompt 里叮嘱"], ["读漏", "没看到预算上限"]] },
  { d: "Solution Design", ok: 9, n: 13, why: [["不会", "分不清 workflow 和 agent"], ["读漏", "漏看了不可逆"], ["带跑", "选了换更大的模型"], ["读漏", "没圈出部署面"]] },
  { d: "Evaluation", ok: 8, n: 12, why: [["不会", "不知道要测波动"], ["带跑", "选了模型自己说有把握"], ["读漏", "没看到评委没校准"], ["不会", "分不清评估维度"]] },
  { d: "Governance", ok: 9, n: 11, why: [["读漏", "没看到不可信内容"], ["带跑", "选了事后看日志"]] },
  { d: "Models & Context", ok: 7, n: 9, why: [["不会", "缓存顺序记反"], ["带跑", "选了调个参数"]] },
  { d: "Dev Productivity", ok: 3, n: 5, why: [["不会", "权限模式记混"], ["读漏", "没看到在生产环境"]] },
  { d: "Stakeholder", ok: 3, n: 5, why: [["读漏", "没找出做不到的承诺"], ["带跑", "选了最完整的那个"]] }
];
const WHY27: Record<string, string> = { 不会: "sky", 读漏: "sunshine", 带跑: "bubblegum" };
const FIX27 = [["不会", "回去补知识", "sky"], ["读漏", "练圈约束", "sunshine"], ["带跑", "练划掉", "bubblegum"]];
function AfterSlide() {
  const step = useStep("after");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [i, setI] = useFocus(step, step === 1 || step === 2 ? 6 : 0);
  const split = (mine ?? (isClassroom && step < 1 ? 0 : 1)) === 1;
  const c = SEVEN27[i];
  return (
    <Frame slideId="after" eyebrow="讲解 · 考完以后" title="考完，别只看总分" compact>
      <Pills label="怎么看" value={split ? 1 : 0} onPick={setMine} options={[{ id: 0, text: "只看总分" }, { id: 1, text: "分七格看" }]} />
      {split ? <div className="seven27"><div className="cells27">{SEVEN27.map((x, k) => { const p = Math.round((x.ok / x.n) * 100); return <button key={x.d} type="button" aria-pressed={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}><small>{x.d}</small><b>{x.ok}/{x.n}</b><span>{p}%</span><i style={{ width: `${p}%` }} /></button>; })}</div>
        <ul key={i} className="rise">{c.why.map(([k, t]) => <li key={t} className={`tone-${WHY27[k]}`}><b>{k}</b>{t}</li>)}</ul></div>
        : <div className="total27 rise"><strong>69%</strong><p>哪儿有问题？看不出来</p></div>}
      {step >= 4 && split ? <div className="fix27 rise">{FIX27.map(([a, b, t]) => <span key={a} className={`tone-${t}`}><b>{a}</b>{b}</span>)}</div>
        : <p className={`foot-line ${split ? "" : "hid"}`}>只有 4 题的那格，晃一题就差 25 个点</p>}
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="时间，花在拿得到分的题上" today="找两个小时，照这四招坐一次，做完先记三个数字"
    cards={[{ tone: "sky", name: "先看问什么", text: "再圈出决定性的约束", icon: "eye" }, { tone: "coral", name: "划掉", text: "看着在干活，却没打在要害上的", icon: "cross" }, { tone: "sunshine", name: "标记", text: "拿不准，先选一个，往下走", icon: "flag" }]}
    links={[{ href: "https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/certificate-quiz", title: "Deploying Claude Enterprise with confidence", note: "官方课程测验 · 约 10 分钟，讲团队落地，不是认证考题" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ClockSlide key="clock" />, <PaceSlide key="pace" />, <LastSlide key="last" />, <RingSlide key="ring" />, <KindsSlide key="kinds" />, <StrikeSlide key="strike" />, <Check2Slide key="check2" />,
  <MultiSlide key="multi" />, <MarkSlide key="mark" />, <WorkedSlide key="worked" />, <CalmSlide key="calm" />, <CheckSlide key="check" />, <PracticeSlide key="practice" />, <EnvSlide key="env" />, <AfterSlide key="after" />,
  <QuizPage key="quiz" title="英文题，先试试手" />, <WrapSlide key="wrap" />
];
