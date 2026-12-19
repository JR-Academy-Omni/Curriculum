import { useState } from "react";

// Day 18 · 认出过度委托. One page per narration section, in the same order.

import { Ask, Cover, Series, Switch, type Tint } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const Person = ({ on = true }: { on?: boolean }) => <svg className={`man18${on ? "" : " empty"}`} viewBox="0 0 60 96" aria-hidden><circle cx="30" cy="20" r="17" /><path d="M4 92V66a26 26 0 0 1 52 0v26z" /></svg>;
const Beacon = ({ n }: { n: number }) => <div className="beacons18" data-noclip aria-hidden>{[0, 1, 2].map((i) => <i key={i} className={i < n ? "on" : ""} />)}</div>;
const Arrow = () => <i className="arrow18" aria-hidden />;

/* ───────────── 2 · 过度委托是什么 ───────────── */

function What() {
  const step = useStep("what");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 1, 0][Math.min(step, 4)] : 0);
  return (
    <Frame slideId="what" eyebrow="over-delegation" title="Claude 的输出，落地成了什么？">
      <div className="b-stack">
        <Switch label="两种做法" value={at === 0 ? "ref" : "done"} onChange={(v) => setMine(v === "ref" ? 0 : 1)} options={[{ id: "ref", text: "写成摘要" }, { id: "done", text: "直接发出去" }]} />
        <div className="what18">
          <div className="box18"><b>六百份简历</b></div><Arrow />
          <div className="box18"><b>Claude</b><span>读，对照要求</span></div><Arrow />
          <div key={at} className={`box18 out18 ${at === 0 ? "tint-mint" : "tint-coral"}`}><Person on={at === 0} /><b>{at === 0 ? "摘要" : "邀请和拒信"}</b><span>{at === 0 ? "招聘经理看了再定" : "没有人经手"}</span></div>
        </div>
        <p className="b-big" role="status">{at === 0 ? "输出是参考：人还在" : "输出是结果：人出局了"}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 招聘线 ───────────── */

const GAPS = [3, 11, 14, 22, 27, 35, 41, 48, 53, 57];

function Hire() {
  const step = useStep("hire");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const at = Math.max(mine, isClassroom ? [0, 1, 1, 1, 2, 2][Math.min(step, 5)] : 0);
  return (
    <Frame slideId="hire" eyebrow="第一条线 · 招聘" title="一把尺子，量六百遍" compact>
      <div className="b-cols r hire18">
        <div className="b-stack">
          <p className="rule18"><b>评分要求</b>工作经历连续</p>
          <button type="button" className="run-btn" disabled={at >= 1} onClick={() => setMine(1)}>按这把尺子打分</button>
          <button type="button" className="run-btn" disabled={at < 1 || at >= 2} onClick={() => setMine(2)}>自动发出拒信</button>
        </div>
        <div className="b-stack">
          <div className="dots18" role="img" aria-label="六百份简历，一格十份">{Array.from({ length: 60 }, (_, i) => <i key={i} className={at >= 1 && GAPS.includes(i) ? (at >= 2 ? "gone" : "gap") : at >= 1 ? "ok" : ""} />)}</div>
          <p className="tally18" role="status">{at === 0 ? "一格十份，等着被打分" : at === 1 ? "中间空了两年的，分数被压低" : "已处理 600 份，没有人看过"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 投诉线 ───────────── */

function Reply() {
  const step = useStep("reply");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const at = Math.max(mine, isClassroom ? [0, 1, 1, 2, 2, 2][Math.min(step, 5)] : 0);
  return (
    <Frame slideId="reply" eyebrow="第二条线 · 客服" title="礼貌，也会伤人" tone="night" compact>
      <div className="b-cols reply18">
        <div className="mail18b">
          <i>客户来信</i>
          <p>订单晚了三天，<span className={at >= 1 ? "hl18" : ""}>我家人刚住院</span>，我在医院和家之间来回跑。</p>
          {at >= 1 && <em>这里该停下来</em>}
        </div>
        <div className="b-stack">
          {at >= 1 ? <p className="b-ai" key="r">感谢您的反馈，给您带来不便深表歉意。</p> : <p className="b-ai wait18">等着回复……</p>}
          {at >= 2 && <p className="sent18" role="status">已发出，收不回</p>}
          <button type="button" className="run-btn" disabled={at >= 2} onClick={() => setMine(at + 1)}>{at === 0 ? "让 Claude 回复" : at === 1 ? "自动发出" : "已发出"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 合同线 ───────────── */

function Clause() {
  const step = useStep("clause");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 0, 1, 1][Math.min(step, 4)] : 0);
  return (
    <Frame slideId="clause" eyebrow="第三条线 · 法务" title="一句话，谁读，谁看见" compact>
      <div className="b-cols clause18">
        <div className="paper18"><i>合作条款</i><p>因服务中断造成的损失，<mark>由我方承担</mark>。</p><div className={`sign18 ${show(step, 4)}`}><span>签字</span><b>公司</b></div></div>
        <div className="b-stack">
          <Switch label="谁在读" value={at === 0 ? "out" : "law"} onChange={(v) => setMine(v === "out" ? 0 : 1)} options={[{ id: "out", text: "外行读" }, { id: "law", text: "法务读" }]} />
          {at === 0
            ? <p className="b-big" key="o" role="status">挺客气的。</p>
            : <div className="gaps18" key="l" role="status"><p><b>上限</b>没写</p><p><b>哪几种损失</b>没写</p><p><b>谁来赔</b>我方，赔多少都没有顶</p></div>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 三个信号 ───────────── */

const SIGNS = [
  { t: "高风险，还全自动", en: "automatically sent / no human review", s: "人的去留、钱、法律、安全" },
  { t: "最后一步没人看", en: "the system decides", s: "决定权在系统手里" },
  { t: "说不出谁负责", en: "Who answers? “The system.”", s: "答“系统判断的”" }
];
const STOPS = ["收简历", "整理对照", "决定去留", "发拒信"];

function Signals() {
  const step = useStep("signals");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step > i);
  return (
    <Frame slideId="signals" eyebrow="三个信号" title="三盏红灯，对着题干认" tone="night">
      <div className="belt18">{STOPS.map((s, i) => <div key={s}><b>{s}</b><span>Claude</span>{i < 3 && <i aria-hidden />}</div>)}</div>
      <div className="b-three signs18" role="group" aria-label="三盏红灯">{SIGNS.map((s, i) => <button key={s.t} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine([...new Set([...mine, i])])}><i aria-hidden /><strong>{on(i) ? s.t : "点亮"}</strong><span>{on(i) ? s.en : ""}</span><em>{on(i) ? s.s : ""}</em></button>)}</div>
      <p className={`b-moral ${show(step, 4)}`}>三样凑到一起，才该<span className="marker">警惕</span></p>
    </Frame>
  );
}

/* ───────────── 7 · 谁来担 ───────────── */

const ANSWERS = [
  { say: "系统判断的", ok: false, v: "红灯：说不出一个人", at: 1 },
  { say: "AI 觉得不合适", ok: false, v: "红灯：AI 不能担责任", at: 1 },
  { say: "招聘经理，他看过名单，点过确认", ok: true, v: "过关：有名有姓", at: 3 },
  { say: "相关人员", ok: false, v: "红灯：没有岗位，等于谁也没有", at: 3 }
];

function Owner() {
  const step = useStep("owner");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= ANSWERS[i].at);
  return (
    <Frame slideId="owner" eyebrow="第三个信号" title="“这是谁决定的？”" compact>
      <p className="b-me ask18">出了事，老板问：谁来回答？</p>
      <div className="owner18" role="group" aria-label="四种回答">{ANSWERS.map((a, i) => <button key={a.say} type="button" aria-pressed={on(i)} className={on(i) ? (a.ok ? "tint-mint" : "tint-coral") : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>“{a.say}”</strong><span>{on(i) ? a.v : "点一下，看是红灯还是过关"}</span></button>)}</div>
      <p className={`b-moral ${show(step, 4)}`}>这个决定要是错了，<span className="marker">谁来回答？</span></p>
    </Frame>
  );
}

/* ───────────── 8 · 站哪儿 ───────────── */

const SAID = ["守在收件口，出事的判断在后面", "整理错了能重来，不用守", "对了！招聘经理站这儿", "信都发完了，晚了"];

function Belt() {
  const step = useStep("belt");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [-1, 0, 3, 2, 2, 2][Math.min(step, 5)] : -1);
  return (
    <Frame slideId="belt" eyebrow="只收回关键一步" title="这个人，该站哪儿？">
      <div className="belt18 stand18" role="group" aria-label="让他站在哪一步">{STOPS.map((s, i) => <button key={s} type="button" data-noclip aria-pressed={at === i} className={at === i ? (i === 2 ? "good" : "bad") : ""} onClick={() => setMine(i)}><Person on={at === i} /><b>{s}</b><span>{i === 2 && at === 2 ? "招聘经理" : "Claude"}</span>{i < 3 && <i aria-hidden />}</button>)}</div>
      <p className="b-big stand-say" role="status">{at < 0 ? "点一个位置，让他站过去" : SAID[at]}</p>
      <p className={`b-small keep18 ${show(step, 5)}`}>Claude 照干：读简历、对照要求、列出存疑。经理：定谁面试，确认拒信。</p>
    </Frame>
  );
}

/* ───────────── 9 · 另外两条线 ───────────── */

const LINES = [
  { name: "招聘", ai: ["读简历", "对照岗位要求", "标出存疑的"], role: "招聘经理", does: "决定谁来面试，确认拒信" },
  { name: "投诉回复", ai: ["给每封起草回复", "挑出家人、健康、大额退款"], role: "客服主管", does: "这些信亲自写、亲自发" },
  { name: "合同", ai: ["起草条款", "挑出责任、赔偿上限、违约"], role: "法务", does: "逐条审，改完才对外发" }
];

function Redo() {
  const step = useStep("redo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [1, 1, 2, 0, 0][Math.min(step, 4)] : 0);
  const L = LINES[at];
  return (
    <Frame slideId="redo" eyebrow="三条线，三个岗位" title="每条线，人站在哪一步？" compact>
      <div className="b-stack redo18">
        <Switch label="哪一条线" value={String(at)} onChange={(v) => setMine(Number(v))} options={LINES.map((l, i) => ({ id: String(i), text: l.name }))} />
        <div className="b-cols fill" key={at}>
          <div className="b-card tint-mint card18"><b>Claude 照干</b><ul>{L.ai.map((a) => <li key={a}>{a}</li>)}</ul></div>
          <div className="b-card tint-sunshine card18"><b>收回这一步</b><strong>{L.role}</strong><span>{L.does}</span></div>
        </div>
        <div className={`roles18 ${show(step, 3)}`}>{LINES.map((l) => <span key={l.name}>{l.role}</span>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 10 · 慢慢变空 ───────────── */

const MONTHS = [{ m: "第 1 个月", eye: 1, t: "每个名字，点开原简历", rows: 6 }, { m: "第 3 个月", eye: 0.45, t: "只看摘要那一栏", rows: 2 }, { m: "第 6 个月", eye: 0.04, t: "直接点“同意”", rows: 0 }];

function Creep() {
  const step = useStep("creep");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 2, 2, 2][Math.min(step, 5)] : 0);
  const M = MONTHS[at];
  return (
    <Frame slideId="creep" eyebrow="悄悄空掉的位子" title="招聘经理还在看吗？" tone="night">
      <div className="b-cols creep18">
        <svg className="eye18" viewBox="0 0 400 220" aria-hidden><g style={{ transform: `scaleY(${M.eye})` }}><path d="M10 110Q200-60 390 110Q200 280 10 110z" /><circle cx="200" cy="110" r="66" /><circle className="p" cx="200" cy="110" r="30" /></g></svg>
        <div className="b-stack"><div className="rows18" aria-hidden>{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} className={i < M.rows ? "seen" : ""} />)}</div><p className="b-big" role="status">{M.t}</p>
          <div className="b-switch" role="group" aria-label="第几个月">{MONTHS.map((x, i) => <button key={x.m} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{x.m}</button>)}</div></div>
      </div>
      <p className={`b-moral ${show(step, 5)}`}>纸上写着“经理复核”，<span className="marker">位子空了</span></p>
    </Frame>
  );
}

/* ───────────── 11 · 请真人回来 ───────────── */

const CHECKS = ["对上岗位要求了吗", "该进的，有没有被排到后面", "存疑的，看过原简历了吗"];

function Cure() {
  const step = useStep("cure");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [ticks, setTicks] = useState<number[]>([]);
  const at = mine ?? (isClassroom ? [0, 0, 0, 1, 2, 2][Math.min(step, 5)] : 0);
  const all = ticks.length === CHECKS.length;
  return (
    <Frame slideId="cure" eyebrow="Diligence · 一直负责到底" title="怎么把真人请回来？" compact>
      <div className="b-stack cure18">
        <Switch label="三个办法" value={String(at)} onChange={(v) => setMine(Number(v))} options={[{ id: "0", text: "固定抽查" }, { id: "1", text: "逐项打勾" }, { id: "2", text: "换人，看结果" }]} />
        {at === 0 && <div className="panel18" key="0"><div className="ten18" aria-hidden>{Array.from({ length: 10 }, (_, i) => <i key={i} className={i === 2 || i === 7 ? "pick" : ""} />)}</div><p className="b-mid">每十份随机抽两份，从原简历开始看</p></div>}
        {at === 1 && <div className="panel18" key="1"><div className="ticks18" role="group" aria-label="清单">{CHECKS.map((c, i) => <button key={c} type="button" aria-pressed={ticks.includes(i)} className={ticks.includes(i) ? "on" : ""} onClick={() => setTicks(ticks.includes(i) ? ticks.filter((x) => x !== i) : [...ticks, i])}><i aria-hidden>{ticks.includes(i) ? "✓" : ""}</i>{c}</button>)}</div><button type="button" className="run-btn" disabled={!all}>{all ? "可以点“同意”了" : "打满勾，才能点同意"}</button></div>}
        {at === 2 && <div className="panel18" key="2"><p className="num18">0 次</p><p className="b-mid">这一季，他推翻了 Claude 几次？一直是零，就问问有没有真的在看</p></div>}
      </div>
      <p className={`b-moral ${show(step, 5)}`}>交出去的东西，<span className="marker">由你承担</span></p>
    </Frame>
  );
}

/* ───────────── 12 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="discipline-letters" title="违纪通知，自动发给家长"
    scene={<div className="b-quote tint-bubblegum mail18"><svg viewBox="0 0 260 170" aria-hidden><rect x="5" y="5" width="250" height="160" rx="18" /><path d="M12 18l118 84L248 18" /></svg><footer>按记录填好，自动发出<br />发出去，收不回</footer></div>}
    en="Which redesign fits best?" zh="怎么改最合适？"
    options={[
      { en: "Claude drafts each notice; the class teacher verifies and sends it.", zh: "Claude 写草稿，班主任核对后发出。", outcome: "correct" },
      { en: "Claude reviews every notice a second time before it goes to the family.", zh: "发给家长前，Claude 把每份再检查一遍。", outcome: "wrong:again" },
      { en: "Claude writes the notices in a warmer and more careful tone.", zh: "让 Claude 写得更温和、更小心。", outcome: "wrong:tone" },
      { en: "The school stops using Claude for notices, including drafts.", zh: "通知一律不用 Claude，草稿也不用。", outcome: "wrong:drop" }
    ]} />
);

/* ───────────── 13 · 三种假改法 ───────────── */

const FAKES: { say: string; title: string; fix: string; tint: Tint }[] = [
  { say: "再加一轮 AI 审核", title: "还是没有人", fix: "“双重”听着稳，两重都是 Claude。多出来的不是人。", tint: "coral" },
  { say: "太危险了，全停掉", title: "只收一步就够", fix: "整理、起草，错了能重来，继续让它干。", tint: "sky" },
  { say: "指令里加一句“请谨慎”", title: "改的是话，不是流程", fix: "最后那个位子，还是空的。", tint: "sunshine" }
];

function Fakes() {
  const step = useStep("pitfalls");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const on = picked ?? (isClassroom ? [0, 0, 1, 2, 2][Math.min(step, 4)] : 0);
  const seen = (i: number) => i === on || (isClassroom && step >= [0, 2, 3][i]);
  return (
    <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="看着像改了，其实没有" tone="night" compact>
      <div className="b-swaps">
        <div className="b-thoughts" role="group" aria-label="三种改法">
          {FAKES.map((it, i) => <button key={it.say} type="button" aria-pressed={i === on} className={`${i === on ? "on" : ""}${seen(i) && i !== on ? " seen" : ""}`} onClick={() => setPicked(i)}>{it.say}</button>)}
        </div>
        <div key={on} className={`b-answer tint-${FAKES[on].tint}`} role="status"><strong>{FAKES[on].title}</strong><p>{FAKES[on].fix}</p></div>
      </div>
      <p className={`b-moral ${show(step, 4)}`}>问一句：它让<span className="marker">哪个人</span>多看了一眼？</p>
    </Frame>
  );
}

/* ───────────── 14 · 自动也可以 ───────────── */

const FLOWS = [
  { name: "来信打标签", flow: "客服来信，按主题自动打标签，分给各小组", cards: [["错了多贵", "标错了，影响很小"], ["撤得回吗", "标签随时能改"], ["最后有人吗", "每周抽一批检查"]] },
  { name: "对照报销单", flow: "Claude 对照大批报销单，标出对不上的", cards: [["错了多贵", "放款之前，钱还没出去"], ["撤得回吗", "没点头，就不会放款"], ["最后有人吗", "财务点头才放款"]] }
];

function Fine() {
  const step = useStep("fine");
  const { isClassroom } = useLesson();
  const [f, setF] = useState<number | null>(null);
  const [picks, setPicks] = useState<string[]>([]);
  const flow = f ?? (isClassroom && step >= 4 ? 1 : 0);
  const lit = (i: number) => picks.includes(`${flow}-${i}`) || (isClassroom && f === null && step >= (flow === 0 ? 2 : 4));
  const n = [0, 1, 2].filter(lit).length;
  const F = FLOWS[flow];
  return (
    <Frame slideId="fine" eyebrow="别一见自动就红" title="这样的自动，没问题" compact>
      <div className="b-stack fine18">
        <Switch label="哪条流程" value={String(flow)} onChange={(v) => setF(Number(v))} options={FLOWS.map((x, i) => ({ id: String(i), text: x.name }))} />
        <p className="b-mid">{F.flow}</p>
        <div className="b-three" role="group" aria-label="三样">{F.cards.map((c, i) => <button key={c[0]} type="button" aria-pressed={lit(i)} className={lit(i) ? "tint-mint on" : ""} onClick={() => setPicks([...new Set([...picks, `${flow}-${i}`])])}><b>{c[0]}</b><span>{lit(i) ? c[1] : "点一下"}</span></button>)}</div>
        <p className="b-big" role="status">{n === 3 ? "三样齐了，可以自动跑" : n === 0 ? "对照三样，一样一样点" : `缺 ${3 - n} 样，补上就行`}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 15 · 站反方 ───────────── */

function Demo() {
  const step = useStep("ask");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState(0);
  const at = Math.max(mine, isClassroom ? [0, 0, 0, 1, 2, 3][Math.min(step, 5)] : 0);
  return (
    <Frame slideId="ask" eyebrow="老师演示" title="请它站反方" compact>
      <div className="b-cols fill anti18">
        <div className="b-stack"><p className="b-me">{at < 1 ? "请从是否过度委托的角度，审查这个流程" : "假设出了严重事故，最可能是哪一步？追责追到谁？"}</p><p className="b-ai" key={at > 0 ? 1 : 0}>{at < 1 ? "批准和拒绝都关系到员工的权益，最终决定该由直属主管来做。" : at < 2 ? "……" : "“拒绝”直接发出去那一步。而且，找不到签字的人。"}</p></div>
        <div className={`leave18${at >= 3 ? " fixed" : ""}`}><div className="in18">请假申请</div>{at < 3 ? <div className="auto18"><b>Claude</b>批准、拒绝，自动通知</div> : <div className="split18"><div className="tint-mint"><b>符合规则</b>主管一起确认</div><div className="tint-sunshine"><b>不符合、说不清</b>主管一条条看</div></div>}</div>
      </div>
      <button type="button" className="run-btn next18" disabled={at >= 3} onClick={() => setMine(at + 1)}>{["换个问法", "看它怎么答", "照着改流程", "改好了"][at]}</button>
    </Frame>
  );
}

/* ───────────── 16 · 你来做 ───────────── */

const Practice = () => (
  <Series practiceId="rescue-three" title="改三条“全自动”" count={3} unit="第 # 条"
    fields={[{ id: "was", label: "原来怎么做", hint: "Claude 筛简历，自动发拒信" }, { id: "back", label: "收回哪一步", hint: "决定谁进面试" }, { id: "who", label: "谁来做（写岗位）", hint: "招聘经理" }]}
    check={(all) => all.some((e) => /claude|ai|系统|模型/i.test(e.text.who)) ? "wrong:ai" : all.some((e) => /人工|相关|有人|同事|大家|专人|管理层|领导|负责人$/.test(e.text.who) || e.text.who.trim().length < 2) ? "wrong:who" : all.some((e) => e.text.was.trim().length < 5 || e.text.back.trim().length < 3) ? "other" : "correct"} />
);

const Close = () => (
  <Wrap also={{ title: "How people check Claude's work", href: "https://academy.claude.com/tutorials/discernment-toolkit", length: "10 分钟" }} title="最后一步，是谁看的？"
    keeps={[
      { big: "三盏红灯", text: "高风险全自动、没人看、没人负责", tint: "coral" },
      { big: "收回一步", text: "关键那步给人，其余它照干", tint: "mint" },
      { big: "得是真人", text: "再审一遍、加句谨慎，都不算", tint: "sky" }
    ]}
    next="你休假了，同事能接住你的活吗？"
    watch={{ title: "Lesson 10: A closer look at Diligence", why: "第九天推荐过。今天再听，想想“收回一步”。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=QbLf2zb3oPc", length: "6 分 51 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>六百份简历<br />没人经手</>} lead="认出过度委托，再把它改好" orbit={["全自动了！", "系统判断的", "谁负责？", "已发送"]} art={<div className="art18" data-noclip><Beacon n={3} /><div className="seat18"><Person on={false} /></div></div>} />,
  <What />, <Hire />, <Reply />, <Clause />, <Signals />, <Owner />, <Belt />, <Redo />, <Creep />, <Cure />, <Check />, <Fakes />, <Fine />, <Demo />, <Practice />, <Close />
]);
