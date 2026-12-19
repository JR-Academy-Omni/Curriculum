import { type CSSProperties, useState } from "react";

// Day 24 · 这件事能交给 AI 吗. One page per narration section, in the same order.

import { Ask, Cover, type Tint } from "./blocks";
import { FlipCards, TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const POOLS = [
  { k: "浅水区", s: "适合", tint: "mint", do: "自己下去玩", like: ["整理自己的笔记", "公开资料写概览"] },
  { k: "深水区", s: "加防护，才适合", tint: "sky", do: "先叫救生员", like: ["简历初筛", "给客户起草道歉信"] },
  { k: "没有水", s: "不适合", tint: "coral", do: "别跳", like: ["自动拒掉别人的贷款", "冒充别人写文章"] }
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

/* ───────────── 2 · 三个池子 ───────────── */

function Pools() {
  const step = useStep("pools");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step > i);
  const hot = isClassroom && step >= 4;
  return (
    <Frame slideId="pools" eyebrow="不止两种答案" title="先看，该下哪个池子">
      <div className="b-three row24" role="group" aria-label="三个泳池">{POOLS.map((p, i) => (
        <button key={p.k} type="button" aria-pressed={open(i)} className={`tint-${p.tint}${open(i) ? " open" : ""}${hot && i === 1 ? " hot" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}>
          <Pool n={i} /><strong>{p.k}</strong><em>{p.s}</em><span>{open(i) ? p.like.map((x) => <i key={x}>{x}</i>) : <i>{p.do}</i>}</span>
        </button>))}</div>
    </Frame>
  );
}

/* ───────────── 3 · 两封信 ───────────── */

const ASK6 = [["撤得回吗？", "能改", "发了就收不回"], ["错了多严重？", "改两个字", "一个人的饭碗"], ["要人懂人吗？", "不用", "他今晚睡得着吗"], ["谁负责？", "我，看一眼就行", "得有人当面说"], ["使用政策许吗？", "许", "不能没人把关"], ["公司许吗？", "许", "先问人事"]];

function Six() {
  const step = useStep("six");
  const { isClassroom } = useLesson();
  const [letter, setLetter] = useState<number | null>(null);
  const [mine, setMine] = useState<number[]>([]);
  const at = letter ?? (isClassroom && step >= 2 ? 1 : 0);
  const open = (i: number) => mine.includes(i) || (isClassroom && letter === null && (step === 1 ? i < 4 : step === 2 ? i < 3 : step >= 3));
  const go = (n: number) => { setLetter(n); setMine([]); };
  return (
    <Frame slideId="six" eyebrow="六句话，问一遍" title="都是写邮件，一样吗？" tone="night">
      <div className="b-switch" role="group" aria-label="哪一封信"><button type="button" aria-pressed={at === 0} className={at === 0 ? "on" : ""} onClick={() => go(0)}>把话改客气点</button><button type="button" aria-pressed={at === 1} className={at === 1 ? "on" : ""} onClick={() => go(1)}>通知他，合同不续了</button></div>
      <div className="lamps24" role="group" aria-label="六句话">{ASK6.map((a, i) => <button key={a[0]} type="button" aria-pressed={open(i)} className={open(i) ? (at ? "red" : "green") : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{a[0]}</strong><span>{open(i) ? a[1 + at] : "点一下"}</span></button>)}</div>
    </Frame>
  );
}

/* ───────────── 4 · 四道防护 ───────────── */

const GUARDS = [{ k: "拿掉姓名、年龄、照片", s: "先处理数据" }, { k: "只整理经历，不挑人", s: "限定范围" }, { k: "招聘负责人真看，能改", s: "懂行的人把关" }, { k: "告诉对方，用了 AI", s: "说明" }];

function Guards() {
  const step = useStep("guards");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= [1, 1, 2, 3][i]);
  const n = GUARDS.filter((_, i) => on(i)).length;
  return (
    <Frame slideId="guards" eyebrow="五十份简历，让它挑人" title="这个池子，能有水吗？">
      <div className="b-cols guards24">
        <div className="tank24" style={{ "--n": n / 4 } as CSSProperties}><div style={{ height: `${n * 20}%` }} /><svg viewBox="-60 -60 120 120" aria-hidden><circle r="46" /><path d={n === 4 ? "M-18 12q18 20 36 0" : "M-16 20q16-14 32 0"} /><circle className="e" cx="-15" cy="-6" r="6" /><circle className="e" cx="15" cy="-6" r="6" /></svg></div>
        <div className="b-stack taps24" role="group" aria-label="四道防护">{GUARDS.map((g, i) => <button key={g.k} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine(mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i])}><i aria-hidden /><strong>{g.k}</strong><span>{g.s}</span></button>)}
          <p className="b-mid" role="status">{n === 4 ? <span className="marker">可以下水了</span> : n === 0 ? "没水，别跳" : `还差 ${4 - n} 道`}</p></div>
      </div>
      <p className={`rule24 ${show(step, 4)}`}>会影响别人的事：<b>懂行的人把关，还要告诉本人</b></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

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

/* ───────────── 6 · 剪一刀 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(false);
  const cut = mine || (isClassroom && step >= 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="两百条反馈，剪一刀" compact>
      <div className={`film24${cut ? " cut" : ""}`}>
        <div className="half24 tint-mint"><b>读</b><b>分类</b><b>总结</b><span>{cut ? "交给它，错了能改" : ""}</span></div>
        <button type="button" disabled={cut} className="snip24" onClick={() => setMine(true)} aria-label="在这儿剪一刀"><svg viewBox="0 0 100 100" aria-hidden><circle cx="26" cy="76" r="15" /><circle cx="74" cy="76" r="15" /><path d="M34 63L70 8M66 63L30 8" /></svg></button>
        <div className={`half24 ${cut ? "tint-sky" : "tint-coral"}`}>{cut ? <><b>起草</b><b>主管逐封看</b><b>自己发</b></> : <><b className="wide">自动发给每位老师</b></>}<span>{cut ? "不公道就改，还要写明用了 AI" : "发出去，收不回来"}</span></div>
      </div>
      <p className="end24" role="status">{cut ? <>不是“不行”，是<span className="marker">换个做法，行</span></> : "该在哪儿剪？点那把剪刀"}</p>
    </Frame>
  );
}

/* ───────────── 7 · 六件事 ───────────── */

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
      <div className="guard24"><label><b>道歉信的救生员：谁，看什么，看完怎样</b><textarea rows={1} value={guard} disabled={done} placeholder="客户经理核对金额和承诺，看过再自己发" onChange={(e) => { setChanged(true); setGuard(e.target.value); }} /></label>
        {!done && <button type="button" className="run-btn" disabled={!all} onClick={check}>都安排好了</button>}</div>
      {outcome && !changed && <TeacherReply practiceId="six-swimmers" outcome={outcome} />}
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="漏了中间那个" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "不就是行，或者不行", title: "目的正当吗？", fix: "正当，再问缺哪道防护。补上，就行了。", tint: "sky" as Tint },
      { say: "它做得很好呀！", title: "先看谁负责", fix: "做得好，是能力。该不该，看后果和责任。", tint: "sunshine" as Tint },
      { say: "有人有钱，一律不行", title: "拦住的是决定", fix: "整理、起草、归纳，常常可以。最后那一下，留给人。", tint: "coral" as Tint }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="别再说“看情况”"
    keeps={[
      { big: "三个池子", text: "适合、加防护、不适合", tint: "mint" },
      { big: "六句话", text: "撤回、后果、懂人、负责、政策、公司", tint: "sunshine" },
      { big: "救生员", text: "谁，看什么，看完怎样", tint: "sky" }
    ]}
    next="“我来帮你打扫屋子！”你开门吗？"
    watch={{ title: "Lesson 3B: Capabilities & limitations", why: "它能力的边在哪儿，七分钟听明白。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=W5cga7xipRI", length: "7 分 20 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>这个池子<br />能跳吗？</>} lead="它做得了，不等于该给它做" orbit={["看情况吧", "它会写呀", "谁负责？", "不行不行"]} art={<CoverArt />} />,
  <Pools />, <Six />, <Guards />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
