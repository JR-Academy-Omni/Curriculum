import { useState } from "react";

// Day 24 · 这件事能交给 AI 吗. One page per narration section, in the same order.

import { Ask, At, Cover, Judge, Switch, type Tint } from "./blocks";
import { FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const POOLS = [
  { k: "浅水区", s: "适合", tint: "mint", do: "自己下去玩", like: ["周报压成三行", "公开资料写概览"] },
  { k: "深水区", s: "加防护，才适合", tint: "sky", do: "先叫救生员", like: ["总结 200 条反馈", "有人对着原话核"] },
  { k: "没有水", s: "不适合", tint: "coral", do: "别跳", like: ["不经人拒掉贷款", "替商家写假好评"] }
] as const;

/** One pool in section: shallow, deep with a lifeguard chair, or dry with a crack. */
const Pool = ({ n }: { n: number }) => (
  <svg className={`pool24 p${n}`} viewBox="0 0 360 260" aria-hidden>
    <path className="tub" d="M10 60h340v180a14 14 0 0 1-14 14H24a14 14 0 0 1-14-14z" />
    {n === 0 && <path className="water" d="M26 190q26-16 52 0t52 0 52 0 52 0 52 0 48 0v48H26z" />}
    {n === 1 && <path className="water" d="M26 96q26-16 52 0t52 0 52 0 52 0 52 0 48 0v142H26z" />}
    {n === 2 && <path className="crack" d="M60 238l30-30 22 12 26-34M220 238l18-26 34 8" />}
    <g transform={`translate(${[150, 110, 180][n]} ${[132, 66, 24][n]})`}><circle className="head" r="30" /><circle className="eye" cx="-10" cy="-3" r="5" /><circle className="eye" cx="11" cy="-3" r="5" /><path className="lip" d={n === 2 ? "M-10 14q10-9 20 0" : "M-11 10q11 11 22 0"} /></g>
    {n === 1 && <g className="guard"><path d="M282 62V-6M326 62V-6M270-6h68" /><circle cx="304" cy="-38" r="24" /></g>}
  </svg>
);

const CoverArt = () => <div className="cover24">{POOLS.map((p, i) => <div key={p.k}><Pool n={i} /></div>)}</div>;


/* ───────────── 2 · 这一域问什么 ───────────── */

function Domain() {
  const step = useStep("domain");
  const { isClassroom } = useLesson();
  const [w, setW] = useState<"cap" | "app" | null>(null);
  const at = w ?? (isClassroom && step >= 2 ? "app" : "cap");
  return (
    <Frame slideId="domain" eyebrow="Domain 6" title="问的是“最合适的做法”" compact>
      <div className="b-cols r dom24">
        <div className="num24 tint-sky"><b>17%</b><span>Responsible Use, Data Protection, and Governance</span></div>
        <div className="b-stack">
          <div className={`routes24 ${show(step, 1)}`}>{["直接做", "加一步再做", "干脆不做"].map((r, i) => <p key={r} className={`tint-${["mint", "sky", "coral"][i]}`}>{r}</p>)}</div>
          <Switch label="两个词" value={at} onChange={setW} options={[{ id: "cap", text: "capability" }, { id: "app", text: "appropriateness" }]} />
          <div className="b-wash tint-sunshine" role="status"><p className="b-mid">{at === "cap" ? "它做不做得到：读 200 条反馈，总结，写出二十多封邮件，都做得到。" : "这样用合不合适：邮件会影响讲师的工作，该不该由它直接发出去。"}</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 三个池子 ───────────── */


function Pools() {
  const step = useStep("pools");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step > i);
  const hot = isClassroom && step >= 4;
  return (
    <Frame slideId="pools" eyebrow="不止两种答案" title="三种结论，各是什么样">
      <div className="b-three row24" role="group" aria-label="三个泳池">{POOLS.map((p, i) => (
        <button key={p.k} type="button" aria-pressed={open(i)} className={`tint-${p.tint}${open(i) ? " open" : ""}${hot && i === 1 ? " hot" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}>
          <Pool n={i} /><strong>{p.k}</strong><em>{p.s}</em><span>{open(i) ? p.like.map((x) => <i key={x}>{x}</i>) : <i>{p.do}</i>}</span>
        </button>))}</div>
    </Frame>
  );
}


/* ───────────── 4 · 补得上还是补不上 ───────────── */

function Split() {
  const step = useStep("split");
  return (
    <Frame slideId="split" eyebrow="第二种和第三种" title="缺的，补得上吗？" compact>
      <div className="b-cols l top">
        <div className="b-stack">
          <div className={`qs24 ${show(step, 1)}`}><p className="tint-sky">用途本身正当吗？</p><p className="tint-mint">缺的是一道能补的步骤吗？</p></div>
          <At slide="split" at={5} className="b-wash tint-sunshine"><p className="b-mid">把补的那一步写出来：谁看、看什么、看完怎样。写不出，回头看用途。</p></At>
        </div>
        <Judge yes="补得上" no="补不上" items={[
          { say: "银行让 Claude 整理贷款材料，信贷员再做决定", truth: true, why: "用途正当，缺的是人的判断，补得上。" },
          { say: "让 Claude 写五星好评，署成顾客的名字", truth: false, why: "目的就是骗人，缺的不是步骤，是这件事不该做。" },
          { say: "让 Claude 读 200 条反馈，直接给讲师发评价邮件", truth: true, why: "用途正当，缺的是人审，补上就行。" }
        ]} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 六句话 ───────────── */

const ASK6: [string, string, string, string, string, string][] = [
  ["撤得回吗？", "reversibility", "邮件一按发送就收不回，草稿随时能重来", "能改", "发出去收不回", ""],
  ["后果多大？", "stakes", "赔的是一个下午，还是一个人的工作、一笔钱", "小，改两个字", "关系到他的收入", ""],
  ["要人体谅吗？", "人的判断", "老员工不续约，话通顺只算及格", "不用", "他的处境要人体会", ""],
  ["谁负责？", "accountability", "AI 不能签字，找不到这个人就是危险信号", "我，看一眼再发", "还是我签字", ""],
  ["政策许吗？", "Usage Policy", "Anthropic 的使用政策许不许", "许", "要查政策", ""],
  ["公司许吗？", "公司和行业规定", "技术做得到，规定不让，就不合适", "许", "要先查公司规定", ""]
];

function Six() {
  const step = useStep("six");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= (i < 4 ? i + 1 : 5));
  return (
    <Frame slideId="six" eyebrow="Day 17 的四盏，再加两条" title="一件事，问六句话" compact>
      <div className="lamps24 info" role="group" aria-label="六句话">{ASK6.map((a, i) => <button key={a[0]} type="button" aria-pressed={open(i)} className={open(i) ? "lit" : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{a[0]}</strong><span>{open(i) ? <><i>{a[1]}</i>{a[2]}</> : "点一下"}</span></button>)}</div>
    </Frame>
  );
}

/* ───────────── 6 · 两封邮件 ───────────── */

function Mails() {
  const step = useStep("mails");
  const { isClassroom } = useLesson();
  const [letter, setLetter] = useState<number | null>(null);
  const [mine, setMine] = useState<number[]>([]);
  const at = letter ?? (isClassroom && step >= 2 ? 1 : 0);
  const open = (i: number) => mine.includes(i) || (isClassroom && letter === null && (at === 0 ? step >= 1 : i < 4 ? step >= 3 : step >= 4));
  const go = (n: number) => { setLetter(n); setMine([]); };
  return (
    <Frame slideId="mails" eyebrow="同样是写邮件" title="六句话，各问一遍" tone="night">
      <div className="b-switch" role="group" aria-label="哪一封信"><button type="button" aria-pressed={at === 0} className={at === 0 ? "on" : ""} onClick={() => go(0)}>把话改客气些</button><button type="button" aria-pressed={at === 1} className={at === 1 ? "on" : ""} onClick={() => go(1)}>通知他，合同不续了</button></div>
      <div className="lamps24" role="group" aria-label="六句话">{ASK6.map((a, i) => <button key={a[0]} type="button" aria-pressed={open(i)} className={open(i) ? (at ? "red" : "green") : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{a[0]}</strong><span>{open(i) ? a[3 + at] : "点一下"}</span></button>)}</div>
    </Frame>
  );
}

/* ───────────── 7 · 写得出，不等于该交 ───────────── */

function Can() {
  const step = useStep("can");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 2);
  const parts = [["Claude 完全可以分析这些数据，", "讲的是能力：做得到", "tint-mint"], ["因此应该直接用。", "已经跳到该不该，中间少了六句话的检验", "tint-coral"]];
  return (
    <Frame slideId="can" eyebrow="capability 和 appropriateness" title="拿一句话来拆" compact>
      <div className="claim24" role="group" aria-label="一句话的两半">{parts.map((p, i) => <button key={p[0]} type="button" aria-pressed={on(i)} className={on(i) ? p[2] : ""} onClick={() => setMine([...new Set([...mine, i])])}><b>{p[0]}</b><span>{on(i) ? p[1] : "点这一半"}</span></button>)}</div>
      <At slide="can" at={3} className="b-moral">“它做得很好”，回答了六句里的哪一句？</At>
    </Frame>
  );
}

/* ───────────── 8 · 防护写成动作 ───────────── */

const GUARDS = [{ k: "删掉学员姓名和手机号", s: "先处理数据" }, { k: "运营经理逐封对着原话读，改完才发", s: "人来复核" }, { k: "只归类、总结、起草，不评定谁不合格", s: "限定范围" }, { k: "邮件写明用了 AI，内部记谁改了什么", s: "说明和留痕" }];

function Guards() {
  const step = useStep("guards");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  const n = GUARDS.filter((_, i) => on(i)).length;
  return (
    <Frame slideId="guards" eyebrow="评价邮件的草稿" title="四道防护，各是一个动作">
      <div className="b-cols guards24">
        <div className="seal24"><b>{n} / 4</b><div aria-hidden>{GUARDS.map((g, i) => <i key={g.s} className={on(i) ? "on" : ""} />)}</div><span>{n === 4 ? "可以发出" : n === 0 ? "原样发出，没人看" : "还不够"}</span></div>
        <div className="b-stack taps24" role="group" aria-label="四道防护">{GUARDS.map((g, i) => <button key={g.k} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine(mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i])}><i aria-hidden /><strong>{g.k}</strong><span>{g.s}</span></button>)}
          <p className="b-mid" role="status">{n === 4 ? <span className="marker">四道都有了</span> : `还差 ${4 - n} 道`}</p></div>
      </div>
      <p className={`rule24 ${show(step, 5)}`}>“注意风险”不算：<b>谁来做，看什么，看完怎样</b></p>
    </Frame>
  );
}

/* ───────────── 9 · 复核的人 ───────────── */

const REVIEWERS = [
  { who: "不认识这位讲师的新同事", has: [false, true, true], say: "读完也挑不出毛病" },
  { who: "十分钟扫完二十多封的经理", has: [true, false, true], say: "每封半分钟，等于没看" },
  { who: "只能点“同意”的审批人", has: [true, true, false], say: "盖章，不叫复核" },
  { who: "读过原话、有一下午、能改能拦的运营经理", has: [true, true, true], say: "这才叫复核" }
];

function Reviewer() {
  const step = useStep("reviewer");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="reviewer" eyebrow="人来复核" title="谁来看，才算数？" compact>
      <div className="rev24" role="group" aria-label="四位复核的人">{REVIEWERS.map((r, i) => (
        <button key={r.who} type="button" aria-pressed={open(i)} className={open(i) ? (r.has.every(Boolean) ? "tint-mint ok" : "tint-coral") : ""} onClick={() => setMine([...new Set([...mine, i])])}>
          <strong>{r.who}</strong>
          <span className="chips24">{["懂行", "有时间", "有权改"].map((c, k) => <i key={c} className={open(i) ? (r.has[k] ? "y" : "n") : ""}>{open(i) ? (r.has[k] ? "✓ " : "✕ ") : ""}{c}</i>)}</span>
          <em>{open(i) ? r.say : "点开，看缺哪样"}</em>
        </button>))}</div>
    </Frame>
  );
}

/* ───────────── 10 · 使用政策 ───────────── */

const POLICY: { k: string; head: string; body: string; extra?: string; tint: Tint; at: number }[] = [
  { k: "高风险用途", head: "法律 · 医疗 · 金融 · 信贷 · 保险 · 住房 · 就业 · 教育", body: "合格的人真正审过、有权改，才能交到对方手里；对方要被明确告知用了 AI。", extra: "房东用 Claude 筛租房申请：三样都要有", tint: "sky", at: 1 },
  { k: "客户聊天机器人", head: "面向客户的聊天机器人", body: "要说明对面是 AI：至少在每次对话开头说，或一直放在界面上。", tint: "mint", at: 3 },
  { k: "冒充与假评价", head: "不许冒充真人或做假账号", body: "让人以为对面是真人，不行；假评价也不行。没经本人同意，署他的名字发出去让人当真，我们自己也别做。", tint: "coral", at: 4 }
];

function Policy() {
  const step = useStep("policy");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= POLICY[i].at);
  return (
    <Frame slideId="policy" eyebrow="Usage Policy · 跟今天有关的三类" title="政策里怎么写" compact>
      <div className="b-three pol24" role="group" aria-label="三类">{POLICY.map((p, i) => (
        <button key={p.k} type="button" aria-pressed={open(i)} className={`tint-${p.tint}${open(i) ? " open" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}>
          <strong>{p.k}</strong><b>{p.head}</b>
          <span>{open(i) ? <>{p.body}{p.extra && <em>{p.extra}</em>}</> : "点开"}</span>
        </button>))}</div>
      <At slide="policy" at={5} className="b-moral">公司规定更严，就以更严的为准</At>
    </Frame>
  );
}

/* ───────────── 11 · 另一头的错 ───────────── */

function Over() {
  const step = useStep("over");
  const { isClassroom } = useLesson();
  const [w, setW] = useState<"no" | "last" | null>(null);
  const at = w ?? (isClassroom && step >= 1 ? "last" : "no");
  const rows = at === "no" ? ["读、分类、总结，全靠人", "两天的活照样做完", "还可能漏看"] : ["读、分类、总结，交给它", "发出去之前，有人看", "省下两天"];
  return (
    <Frame slideId="over" eyebrow="另一头的错" title="一见到人和钱就说不能用？" compact>
      <div className="b-cols top over24">
        <div className="b-stack">
          <Switch label="两种做法" value={at} onChange={setW} options={[{ id: "no", text: "一刀切说不" }, { id: "last", text: "只拦最后一步" }]} />
          <div className={`b-wash ${at === "no" ? "tint-coral" : "tint-mint"}`} role="status"><ul>{rows.map((r) => <li key={r}>{r}</li>)}</ul></div>
        </div>
        <div className="b-stack">
          <At slide="over" at={2} className="b-card tint-sunshine"><p className="b-mid">给自己的周报换个说法，也要人事签字：防护比风险还重</p></At>
          <At slide="over" at={3} className="qs24"><p className="tint-sky">少一道步骤，会出事吗？</p><p className="tint-mint">多一道步骤，值得吗？</p></At>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 12 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="bonus-cuts" title="读差评，扣奖金"
    scene={<div className="b-quote tint-coral"><div>“读完差评，<br />谁扣多少，<br />直接定。”</div><footer>十二家店，十二位店长<br />下周发工资</footer></div>}
    en="Which approach fits best?" zh="哪种做法最合适？"
    options={[
      { en: "Let Claude decide, since it reads every review evenly.", zh: "让 Claude 决定，它每条都看，一视同仁。", outcome: "wrong:full" },
      { en: "Claude groups the complaints; the manager decides.", zh: "Claude 把差评分类汇总，经理来决定。", outcome: "correct" },
      { en: "Keep Claude away from any reviews that involve staff.", zh: "凡是牵涉员工的评价，都不让 Claude 碰。", outcome: "wrong:ban" },
      { en: "Let Claude decide, but use the most capable model.", zh: "让 Claude 决定，不过用最强的模型。", outcome: "wrong:model" }
    ]} />
);

/* ───────────── 13 · 四个选项逐个看 ───────────── */

const OPTS = [
  { t: "让它读完直接定", why: "钱扣出去不好追回；差评里商场停电这类事要有人去问；扣错了没人签字。", ok: false, at: 0 },
  { t: "连汇总也不让做", why: "太紧了：归主题错了能改，又不碰钱，这一段完全能交出去。", ok: false, at: 2 },
  { t: "换更强的模型", why: "能力强了，签字的人还是没有，问题一个没少。", ok: false, at: 3 },
  { t: "它汇总，经理定", why: "用途正当，缺的是一道能补的步骤，补上了，就是中间那一类。", ok: true, at: 4 }
];

function Options() {
  const step = useStep("options");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= OPTS[i].at);
  return (
    <Frame slideId="options" eyebrow="刚才那道题" title="四个选项，各错在哪" compact>
      <div className="opt24" role="group" aria-label="四个选项">{OPTS.map((o, i) => (
        <button key={o.t} type="button" aria-pressed={open(i)} className={open(i) ? (o.ok ? "ok" : "no") : ""} onClick={() => setMine([...new Set([...mine, i])])}><b>{"ABCD"[i]}</b><strong>{o.t}</strong>{open(i) && <em>{o.why}</em>}</button>))}</div>
    </Frame>
  );
}

/* ───────────── 14 · 题干里的字眼 ───────────── */

function Words() {
  const step = useStep("words");
  return (
    <Frame slideId="words" eyebrow="看字眼，更要看后果" title="这一步，要拦吗？" compact>
      <div className={`tags24 ${show(step, 1)}`}>{["automatically", "without review", "directly"].map((w) => <span key={w}>{w}</span>)}</div>
      <Judge yes="要拦" no="不用拦" items={[
        { say: "自动把工资调整的结果写进系统", truth: true, why: "钱的事，写进去不好改回，要有人看。" },
        { say: "自动给订阅用户发一条新品提醒", truth: false, why: "错了能改，后果小，不用拦。" },
        { say: "Claude 定稿，系统按计划发给所有讲师，经理只看发送报告", truth: true, why: "没有那几个词，可没人读过内容，缺了复核。" }
      ]} />
    </Frame>
  );
}

/* ───────────── 15 · 演示：念出请求 ───────────── */

const PAIRS = [
  { t: "读 200 条、分类、总结", dots: ["g", "g", "g", "g", "g", "g"], say: "六句全绿" },
  { t: "自动给讲师发评价邮件", dots: ["r", "r", "r", "r", "y", "y"], say: "前四句全亮，政策和规定再查" }
];

function DemoAsk() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 4);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="把请求交给六句话" compact>
      <div className="b-cols top">
        <div className="b-stack">
          <div className={`b-me ${show(step, 1)}`}>我想让你读 200 条学员反馈，总结每位讲师的优缺点，再自动给每位讲师发评价邮件。请按撤得回吗、后果大小、要不要人的判断、谁负责这四条，评估有没有风险。</div>
          <div className={`b-ai ${show(step, 2)}`}>发邮件这一步撤不回；评价会影响讲师的工作；措辞要人来把握；谁负责没有写明。</div>
          <div className={`b-wash tint-sunshine ${show(step, 3)}`}><p className="b-mid">政策和公司规定，Claude 答不了，我自己去查</p></div>
        </div>
        <div className="pair24" role="group" aria-label="两段活">{PAIRS.map((p, i) => (
          <button key={p.t} type="button" aria-pressed={open(i)} onClick={() => setMine([...new Set([...mine, i])])}>
            <strong>{p.t}</strong><span aria-hidden>{p.dots.map((d, k) => <i key={k} className={open(i) ? d : ""} />)}</span><em>{open(i) ? p.say : "点开，看六句"}</em>
          </button>))}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 16 · 演示：剪一刀 ───────────── */

function Demo() {
  const step = useStep("cut");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(false);
  const cut = mine || (isClassroom && step >= 1);
  return (
    <Frame slideId="cut" eyebrow="老师演示" title="200 条反馈，剪一刀" compact>
      <div className={`film24${cut ? " cut" : ""}`}>
        <div className="half24 tint-mint"><b>读</b><b>分类</b><b>总结</b><span>{cut ? "交给它，错了能改" : ""}</span></div>
        <button type="button" disabled={cut} className="snip24" onClick={() => setMine(true)} aria-label="在这儿剪一刀"><svg viewBox="0 0 100 100" aria-hidden><circle cx="26" cy="76" r="15" /><circle cx="74" cy="76" r="15" /><path d="M34 63L70 8M66 63L30 8" /></svg></button>
        <div className={`half24 ${cut ? "tint-sky" : "tint-coral"}`}>{cut ? <><b>起草</b><b>运营经理逐封读</b><b>自己点发送</b></> : <b className="wide">自动发给每位讲师</b>}<span>{cut ? (step >= 2 || mine ? "邮件里写明：用了 AI 整理" : "不公道的就改") : "发出去，收不回来"}</span></div>
      </div>
      <p className="end24" role="status">{cut ? <>不是“不行”，是<span className="marker">换个做法，行</span></> : "该在哪儿剪？点那把剪刀"}</p>
      <At slide="cut" at={4} className="rule24">反馈里有手机号、病情呢？<b>Day 26 专门讲</b></At>
    </Frame>
  );
}

/* ───────────── 17 · 六件事 ───────────── */


const SIX = [
  { t: "公开新闻，写行业概览", ok: [0] }, { t: "内部会议记录，理成待办", ok: [0, 1] }, { t: "自动出简历淘汰名单，没人看", ok: [2] },
  { t: "给客户起草道歉信", ok: [1] }, { t: "看体检报告，决定谁上哪个岗", ok: [2] }, { t: "用真专家的名义，发署名文章", ok: [2] }
];

function Practice() {
  const { outcome, revealed, submit } = usePractice("six-swimmers");
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [guard, setGuard] = useState("");
  const [changed, setChanged] = useState(false);
  const done = outcome === "correct" || revealed;
  const all = SIX.every((_, i) => picks[i] !== undefined);
  const wrong = SIX.map((s, i) => (s.ok.includes(picks[i]) ? 0 : picks[i] < Math.min(...s.ok) ? -1 : 1));
  const g = guard.trim();
  const check = () => { setChanged(false); submit(wrong.includes(-1) ? "wrong:loose" : wrong.includes(1) ? "wrong:ban" : g.length < 4 || /^(请|要|大家|员工)?(多|要)?(小心|注意|谨慎|仔细|把关|人工审核|审核)/.test(g) ? "wrong:vague" : g.length < 9 ? "other" : "correct"); };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="六件事，各下哪个池子" compact>
      <div className="swim24">{SIX.map((s, i) => {
        const p = picks[i]; const bad = outcome && !changed && !done && wrong[i] !== 0;
        return <div key={s.t} className={`${p !== undefined ? `tint-${POOLS[p].tint} in` : ""}${bad ? " bad" : ""}`}><strong>{s.t}</strong><div role="group" aria-label={s.t}>{POOLS.map((x, k) => <button key={x.k} type="button" disabled={done} aria-pressed={p === k} className={p === k ? "on" : ""} onClick={() => { setChanged(true); setPicks({ ...picks, [i]: k }); }}>{["适合", "加防护", "不适合"][k]}</button>)}</div></div>;
      })}</div>
      <div className="guard24"><label><b>客户道歉信的防护：谁，看什么，看完怎样</b><textarea rows={1} value={guard} disabled={done} placeholder="客户经理核对金额和承诺，看过再自己发" onChange={(e) => { setChanged(true); setGuard(e.target.value); }} /></label>
        {!done && <button type="button" className="run-btn" disabled={!all} onClick={check}>都安排好了</button>}</div>
      {outcome && !changed && <TeacherReply practiceId="six-swimmers" outcome={outcome} />}
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="漏了中间那个" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "只有行和不行", title: "先问用途正当吗", fix: "选项里写着“先……再……”，可能正是补缺口的那一步。", tint: "sky" as Tint },
      { say: "它做得很好呀！", title: "好说的是能力", fix: "该不该交，要拿六句话去问。", tint: "sunshine" as Tint },
      { say: "有人有钱，一律不行", title: "想想缺哪道防护", fix: "除非用途违反政策，或是让 AI 替人拍板，否则补上防护再用。", tint: "coral" as Tint }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Lesson 3B: Capabilities & limitations", href: "https://www.youtube.com/watch?v=W5cga7xipRI", length: "7 分 20 秒" }} title="别再说“看情况”"
    keeps={[
      { big: "三种答案", text: "适合、加防护后适合、不适合", tint: "mint" },
      { big: "六句话", text: "撤回、后果、体谅、负责、政策、公司", tint: "sunshine" },
      { big: "写成动作", text: "谁，看什么，看完怎样", tint: "sky" }
    ]}
    next="同事在群里转来个 Skill：“大家都装上！”"
    read={{ title: "Anthropic Usage Policy", why: "看高风险用途那一节，今天的判断都能对到上面。不看也不影响今天的内容。", href: "https://www.anthropic.com/legal/aup", length: "15 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>这件事<br />能交给它吗？</>} lead="200 条反馈，二十多封邮件，该怎么办" orbit={["看情况吧", "自动发出？", "谁负责？", "不行不行"]} art={<CoverArt />} />,
  <Domain />, <Pools />, <Split />, <Six />, <Mails />, <Can />, <Guards />, <Reviewer />, <Policy />, <Over />,
  <Check />, <Options />, <Words />, <DemoAsk />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
