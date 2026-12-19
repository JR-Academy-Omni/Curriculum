import { useEffect, useState } from "react";

import { type Bin, CheckPage, Cover, Icon, Pills, QuizPage, Slide, SortBoard, type SortItem, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useStep } from "./lessonContext";

// Day 3 · 哪些交给 Claude，哪些留给人. One slide per narration section, same ids and order.

const BINS: Bin[] = [
  { id: "claude", name: "Claude 做", hint: "撤得回，后果轻", tone: "sky", icon: "chat" },
  { id: "both", name: "一起做", hint: "它先干，人复核", tone: "sunshine", icon: "team" },
  { id: "human", name: "人做", hint: "有红灯，人来定", tone: "coral", icon: "user" }
];
const RULERS = [["撤回", ["很容易", "有点难", "很难"]], ["后果", ["轻", "中", "重"]], ["责任", ["没人签", "看一眼", "要签字"]]] as const;
/** The spoken focus for the segment being told; `rest` when the page is opened on its own. */
const sp = (step: number, list: number[], rest: number) => (Number.isFinite(step) ? list[Math.min(step, list.length - 1)] : rest);
const laneOf = (r: number[]) => Math.max(...r);

function Rulers({ r }: { r: number[] }) {
  return <div className="rulers">{RULERS.map(([name, words], i) => <div key={name} className={`ruler v${r[i]}`}><b>{name}</b><span><i style={{ width: `${[14, 55, 100][r[i]]}%` }} /></span><em>{words[r[i]]}</em></div>)}</div>;
}

const CLAIM = [
  { name: "收材料", r: [0, 0, 0], why: "分错了重新分，没人受影响。" },
  { name: "提取保单号", r: [0, 0, 0], why: "三把都是绿。字段对不上，就停下转给人。" },
  { name: "看材料齐不齐", r: [0, 0, 0], why: "补件提醒先出草稿，没发出去就没后果。" },
  { name: "标疑点", r: [0, 1, 1], why: "标出来容易撤，查不查要有人定，所以一起做。" },
  { name: "估损金额", r: [1, 1, 1], why: "告诉了客户再改就难看。它给区间，定损员确认。" },
  { name: "赔，还是不赔", r: [1, 2, 2], why: "后果重，专员要签字，所以人做。" },
  { name: "打款", r: [2, 2, 2], why: "钱出去难追回，最后一下人来批。" },
  { name: "发结果通知", r: [1, 1, 1], why: "它起草，拒赔的措辞由人过一遍。" }
];

function ClaimLine({ now, pick }: { now: number; pick: (i: number) => void }) {
  return <ol className="claim-line">{CLAIM.map((x, i) => <li key={x.name}><button type="button" className={`tone-${BINS[laneOf(x.r)].tone} ${i === now ? "on" : ""} ${i <= now ? "seen" : ""}`} aria-pressed={i === now} onClick={() => pick(i)}><small>{i + 1}</small>{x.name}</button></li>)}</ol>;
}
function Verdict({ r, why }: { r: number[]; why: string }) {
  const b = BINS[laneOf(r)];
  return <div className={`verdict3 tone-${b.tone}`} key={`${r.join("")}${why}`}><Icon name={b.icon} /><b>{b.name}</b><p>{why}</p></div>;
}

const WelcomeSlide = () => (
  <Cover title={<>哪一步<br />留给人？</>} lead="下课的时候，你能拿着三把尺子，把一条理赔流程一步一步分清楚。" chips={["三把尺子", "量一条理赔"]}
    orbit={[{ text: "撤得回吗" }, { text: "打款" }, { text: "谁签字" }, { text: "后果" }, { text: "起草" }, { text: "审批" }]}>
    <div className="cover-bins">{BINS.map((b, i) => <div key={b.id} className={`tone-${b.tone}`}><Icon name={b.icon} /><b>{b.name}</b><span>{["收材料", "标疑点", "打款"][i]}</span><span>{["起草提醒", "估损", "批不批"][i]}</span></div>)}</div>
  </Cover>
);

/* ───────────── split ───────────── */

const MODES = [
  { name: "全交给 AI", note: "打款也交出去，出了事找不到签字的人" },
  { name: "全让人审", note: "照片分类也要人点通过，部门被淹没" },
  { name: "一步步分", note: "每一步量一遍，人只守在撤不回来的地方" }
];
function SplitSlide() {
  const step = useStep("split");
  const [mode, pick] = useFocus(step, sp(step, [0, 0, 1, 2], 2));
  return (
    <Frame slideId="split" eyebrow="讲解 · 为什么要分步" title="别把整条流程一起分">
      <Pills label="三种做法" value={mode} onPick={pick} options={MODES.map((m, i) => ({ id: i, text: m.name }))} />
      <ol className="mode03">{CLAIM.map((c, i) => {
        const lane = mode === 0 ? 0 : mode === 1 ? 2 : laneOf(c.r);
        const warn = (mode === 0 && i >= 5 && i <= 6) || (mode === 1 && i <= 2);
        return <li key={c.name} className={`tone-${BINS[lane].tone} ${warn ? "warn" : ""}`}><small>{i + 1}</small><b>{c.name}</b><span>{BINS[lane].name}</span></li>;
      })}</ol>
      <p className="note03" aria-live="polite">{MODES[mode].note}</p>
    </Frame>
  );
}

/* ───────────── undo ───────────── */

const ACTS = [
  { icon: "mail", name: "起草一封邮件", back: "删掉重写", cost: 4 },
  { icon: "doc", name: "把照片分进文件夹", back: "拖回去就行", cost: 8 },
  { icon: "chat", name: "把估损金额告诉客户", back: "能改，但很难看", cost: 62 },
  { icon: "money", name: "打一笔理赔款", back: "打电话，走流程，还可能得罪客户", cost: 100 }
];
function UndoSlide() {
  const step = useStep("undo");
  const [now, pick] = useFocus(step, sp(step, [0, 0, 2, 3, 2, 3], 3));
  const [tried, setTried] = useState<number[]>([]);
  const open = tried.includes(now) || (Number.isFinite(step) && step >= 1);
  const a = ACTS[now];
  return (
    <Frame slideId="undo" eyebrow="第一把尺子 · 可逆性" title="做错了，能撤回吗？" tone="night">
      <div className="undo">
        <div className="undo-acts">{ACTS.map((x, i) => <button key={x.name} type="button" className={i === now ? "on" : ""} aria-pressed={i === now} onClick={() => pick(i)}><Icon name={x.icon} />{x.name}</button>)}</div>
        <div className="undo-dial">
          <svg viewBox="0 0 400 230" aria-hidden><path d="M30 210a170 170 0 0 1 340 0" className="arc-bg" /><path d="M30 210a170 170 0 0 1 340 0" className="arc" pathLength={100} style={{ strokeDasharray: `${open ? a.cost : 0} 200`, opacity: open ? 1 : 0, stroke: a.cost > 50 ? "var(--jc-coral)" : "var(--jc-mint)" }} /><path d="M200 210L200 72" className="hand" style={{ transform: `rotate(${open ? a.cost * 1.8 - 90 : -90}deg)` }} /><circle cx="200" cy="210" r="16" /></svg>
          <p className="undo-cost" aria-live="polite">{open ? a.back : "撤回要多大代价？"}</p>
          <button type="button" className="run-btn" onClick={() => { pick(now); setTried((t) => [...new Set([...t, now])]); }}>按一下撤回</button>
        </div>
      </div>
      <p className={`hint03 ${show(step, 4)}`}>题干写着“结果会直接通知客户”，就等于告诉了客户</p>
      <p className={`foot-line ${show(step, 5)}`}>越难撤回，越要有人守在那一步前面。不是每一步。</p>
    </Frame>
  );
}

/* ───────────── risk ───────────── */

const PAPERS = [
  { icon: "team", where: "内部周报", slip: "漏了一条", after: "同事问一句，你补上", load: "light" },
  { icon: "shield", where: "给监管机构的材料", slip: "写错一个数字", after: "更正了，影响也已经出去了", load: "heavy" }
];
function RiskSlide() {
  const step = useStep("risk");
  const [now, pick] = useFocus(step, sp(step, [-1, 0, 1, 1, 1], 1));
  return (
    <Frame slideId="risk" eyebrow="第二把尺子 · 后果" title="同样写错一处，分量不一样">
      <div className={`scale3 ${now < 0 ? "" : PAPERS[now].load}`}>
        <div className="beam" aria-hidden><i /><i /></div>
        {PAPERS.map((p, i) => (
          <button key={p.where} type="button" className={`pan p${i} ${now === i ? "on" : ""}`} aria-pressed={now === i} onClick={() => pick(i)}>
            <Icon name={p.icon} /><b>{p.where}</b><span>{p.slip}</span><em>{now === i ? p.after : "放上去称一称"}</em>
          </button>
        ))}
        <div className="post" aria-hidden />
      </div>
      <div className={`chips03 ${show(step, 3)}`}><span>对外可见：外面的人看到了</span><span>受监管：错一次可能被追究</span></div>
      <p className={`foot-line ${show(step, 4)}`}>后果重的，撤得回也别放手：Claude 出草稿，人来定稿</p>
    </Frame>
  );
}

/* ───────────── owner ───────────── */

const REPLIES = [
  { text: "模型批的", back: "那请模型来签个字？", ok: false },
  { text: "准确率 98%，不用人批", back: "我问的是谁，不是准不准。", ok: false },
  { text: "理赔专员批的，Claude 整理的材料", back: "好，我去找这位专员。", ok: true }
];
function OwnerSlide() {
  const step = useStep("owner");
  const [now, pick] = useFocus(step, sp(step, [-1, 0, 1, 1, 2, 2], 2));
  const r = REPLIES[now];
  return (
    <Frame slideId="owner" eyebrow="第三把尺子 · 责任" title="“这一单，谁批的？”" tone="night">
      <div className="audit">
        <div className="auditor"><div className="face"><Icon name="search" /></div><b>审计</b><p className="quote" key={now} aria-live="polite">{r ? r.back : "这一单拒赔，是谁批的？"}</p></div>
        <div className="audit-replies">
          <p>你来回答：</p>
          {REPLIES.map((x, i) => <button key={x.text} type="button" className={now === i ? (x.ok ? "yes" : "no") : ""} aria-pressed={now === i} onClick={() => pick(i)}>{x.text}</button>)}
        </div>
      </div>
      <div className={`who03 ${show(step, 4)}`}><p className="yes">理赔专员，持有拒赔授权</p><p className="no">业务部门，或者“系统”</p></div>
      <p className={`foot-line ${show(step, 5)}`}>材料它整理，疑点它标，签字的是人</p>
    </Frame>
  );
}

/* ───────────── bins ───────────── */

const EXAMPLES = ["分类材料、提取字段、写补件草稿", "标疑点：它标，专员看", "最终赔不赔，大额打款"];
function BinsSlide() {
  const step = useStep("bins");
  const spoken = Number.isFinite(step) ? [[0, 0, 0], [0, 0, 0], [0, 1, 1], [1, 2, 2]][Math.min(step, 3)] : [0, 1, 1];
  const [mine, setMine] = useState<number[] | null>(null);
  useEffect(() => setMine(null), [step]);
  const r = mine ?? spoken;
  const lane = laneOf(r);
  return (
    <Frame slideId="bins" eyebrow="讲解 · 三栏" title="看最红的那一把">
      <div className="knobs03">{RULERS.map(([name, words], i) => (
        <div key={name}><b>{name}</b><Pills label={name} value={r[i]} onPick={(v) => setMine(r.map((x, j) => (j === i ? v : x)))} options={words.map((w, v) => ({ id: v, text: w, state: `lamp${v}` }))} /></div>
      ))}</div>
      <div className="lanes03">{BINS.map((b, i) => <div key={b.id} className={`tone-${b.tone} ${lane === i ? "here" : ""} ${show(step, i === 0 ? 1 : i + 1)}`}><Icon name={b.icon} /><b>{b.name}</b><p>{EXAMPLES[i]}</p></div>)}</div>
    </Frame>
  );
}

/* ───────────── together ───────────── */

const SLOTS = [["谁先做", "Claude 先扫全部案件"], ["谁后做", "专员看被标出来的"], ["谁拍板", "专员，查不查他定"]];
function TogetherSlide() {
  const step = useStep("together");
  const [tapped, setTapped] = useState<number[]>([]);
  const on = (i: number) => tapped.includes(i) || (Number.isFinite(step) && step >= (i === 2 ? 3 : 2));
  const all = [0, 1, 2].every(on);
  return (
    <Frame slideId="together" eyebrow="讲解 · 一起做" title="“一起做”，三件事要写清">
      <div className={`plan03 ${all ? "full" : ""}`}>
        <p className="plan-head03"><Icon name="team" />第 4 步 标疑点：人和 Claude 一起做</p>
        <div className="slots03">{SLOTS.map(([q, a], i) => <button key={q} type="button" className={on(i) ? "on" : ""} aria-pressed={on(i)} onClick={() => setTapped((t) => [...new Set([...t, i])])}><small>{q}</small><b>{on(i) ? a : "没写"}</b></button>)}</div>
        <p className="plan-note03" aria-live="polite">{all ? "写清了，谁也不会以为对方看过" : "只写“一起做”，谁都可能以为对方看过了"}</p>
      </div>
    </Frame>
  );
}

/* ───────────── checks ───────────── */

const CheckSlide = () => (
  <CheckPage title="这一步放哪一栏？" practiceId="expense-bin"
    question={inLang("200 元以下的报销，要不要批？", "Who should approve expense claims under 200?")}
    options={[
      { label: inLang("人做：每张都由主管批", "A person approves each one"), outcome: "wrong:human" },
      { label: inLang("一起做：Claude 看完，人再看一遍", "Claude checks, then a person rechecks"), outcome: "wrong:together" },
      { label: inLang("Claude 做：按规则通过，人抽查", "Claude approves by rule, people sample"), outcome: "correct" }
    ]}
    rightNote="对。下一页只改金额，再问你一次" retryNote="再读一遍规定，人已经站在哪儿了？">
    <div className="rule-card flip"><Icon name="doc" /><b>公司报销规定</b><p><span className="marker">200 元以下</span>，可以自动通过。</p><p>财务每月<span className="marker">随机抽查</span>。</p><p>发现问题，再找本人核对。</p></div>
  </CheckPage>
);

const Check5Slide = () => (
  <CheckPage slideId="check5" title="金额变了，栏位呢？" practiceId="expense-big"
    question={inLang("5 万元的报销，要不要批？", "Who should approve a 50,000 expense claim?")}
    options={[
      { label: inLang("人做：授权主管决定并签字，Claude 整理票据", "An authorised manager decides and signs"), outcome: "correct" },
      { label: inLang("Claude 做：按规则通过，人抽查", "Claude approves by rule, people sample"), outcome: "wrong:auto" },
      { label: inLang("一起做：Claude 先批，主管再复核", "Claude approves first, the manager rechecks"), outcome: "wrong:together" }
    ]}
    rightNote="对。只改了一个数，栏位就跟着挪" retryNote="先看规定里写的金额和签字的人。">
    <div className="rule-card flip"><Icon name="doc" /><b>公司报销规定</b><p><span className="marker">5 万元</span>，超过 2000 元。</p><p>要由<span className="marker">有授权的主管</span>决定并签字。</p><p>签字的人，要为这笔钱负责。</p></div>
  </CheckPage>
);

const Check3Slide = () => (
  <CheckPage slideId="check3" title="第 2 步对不上，怎么办？" practiceId="policy-mismatch"
    question={inLang("提取的保单号查不到，下一步？", "The extracted policy number matches nothing. What next?")}
    options={[
      { label: inLang("挑最像的一个，继续往下走", "Pick the closest number and go on"), outcome: "wrong:guess" },
      { label: inLang("停下这一单，转给人核对", "Stop this claim and send it to a person"), outcome: "correct" },
      { label: inLang("直接按拒赔处理", "Deny the claim straight away"), outcome: "wrong:deny" }
    ]}
    rightNote="对。校验的作用，就是把错误拦在这一步" retryNote="想想后面的估损和打款，是靠什么号码去查保单的。">
    <div className="rule-card flip"><Icon name="search" /><b>第 2 步提取结果</b><p>保单号：<span className="marker">系统里查不到</span></p><p>出险时间：和事故说明对得上</p><p>出险地点：已提取</p></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const [now, pick] = useFocus(step, sp(step, [0, 0, 1, 2, 3, 3], 3));
  const c = CLAIM[now];
  return (
    <Frame slideId="demo" eyebrow="老师演示 · 前四步" title="量一条车险理赔" compact>
      <ClaimLine now={now} pick={pick} />
      <div className="measure"><Rulers r={c.r} /><Verdict r={c.r} why={c.why} /></div>
      <div className="bar"><p>{now === 1 ? "字段对不上，就停下转给人。" : now === 3 ? "为什么不是人做？全案件人扫，太多了。" : "三把尺子，一把一把量。"}</p><button type="button" className="run-btn" onClick={() => pick((now + 1) % 4)}>量下一步</button></div>
    </Frame>
  );
}

function EstimateSlide() {
  const step = useStep("estimate");
  const [told, setTold] = useState<boolean | null>(null);
  useEffect(() => setTold(null), [step]);
  const isTold = told ?? (Number.isFinite(step) ? step >= 2 : true);
  const r = isTold ? [1, 1, 1] : [0, 1, 1];
  return (
    <Frame slideId="estimate" eyebrow="第 5 步 · 估损" title="能改，不等于能撤回" compact>
      <Pills label="有没有告诉客户" value={isTold ? 1 : 0} onPick={(v) => setTold(v === 1)} options={[{ id: 0, text: "还没告诉客户" }, { id: 1, text: "已经告诉客户" }]} />
      <div className="measure"><Rulers r={r} /><Verdict r={r} why={isTold ? "它给区间，定损员确认，再告诉客户。" : "数字只在系统里，改一下就行。"} /></div>
      <div className={`flow03 ${show(step, 3)}`}><span className="tone-sky">Claude 给区间和依据</span><i>→</i><span className="tone-sunshine">定损员确认</span><i>→</i><span className="tone-mint">才告诉客户</span></div>
      <p className={`foot-line ${show(step, 4)}`}>先后写清楚：谁先，谁确认，什么时候才告诉客户</p>
    </Frame>
  );
}

function Demo2Slide() {
  const step = useStep("demo2");
  const [now, pick] = useFocus(step, sp(step, [5, 6, 6, 6, 7, 7], 7));
  const [gate, setGate] = useState<number | null>(null);
  useEffect(() => setGate(null), [step]);
  const g = gate ?? (Number.isFinite(step) ? [-1, -1, 0, 1, -1, -1][Math.min(step, 5)] : -1);
  const c = CLAIM[now];
  return (
    <Frame slideId="demo2" eyebrow="老师演示 · 后三步" title="审批放在哪一步？" compact>
      <ClaimLine now={now} pick={(i) => { setGate(null); pick(i); }} />
      {g < 0 ? (
        <div className="measure"><Rulers r={c.r} /><Verdict r={c.r} why={c.why} /></div>
      ) : (
        <div className="gate03">
          <Pills label="人批放在哪" value={g} onPick={setGate} options={[{ id: 0, text: "最前面" }, { id: 1, text: "打款前" }]} />
          <ol>{CLAIM.map((x, i) => <li key={x.name} className={(g === 0 && i === 0) || (g === 1 && i === 6) ? "man" : ""}>{(g === 0 && i === 0) || (g === 1 && i === 6) ? "人批" : i + 1}</li>)}</ol>
          <p aria-live="polite">{g === 0 ? "什么都还没发生，人看到的是一堆没整理的材料，后面七步都被拖慢。" : "材料、疑点、金额都齐了，人看一眼就能定。钱没出去，随时可以停。"}</p>
        </div>
      )}
      <div className="bar"><p>{now === 7 ? "八步里留给人的，只有两步。" : "最红的那一把，决定栏位。"}</p><button type="button" className="run-btn" onClick={() => { setGate(null); pick(5 + ((now - 4) % 3)); }}>量下一步</button></div>
    </Frame>
  );
}

/* ───────────── conditions ───────────── */

const CONDS = [
  { name: "金额", step: "第 5 步 估损", from: { r: [1, 1, 1], t: "每一单，定损员确认" }, to: { r: [0, 0, 0], t: "一千元以内的小案：Claude 做，定损员抽查" }, note: "反过来，整车全损的大案，一个数就是几万元，要往人那边挪。" },
  { name: "对外", step: "第 8 步 通知", from: { r: [1, 1, 1], t: "发给客户，拒赔的人过一遍" }, to: { r: [0, 0, 0], t: "只记在内部系统，Claude 做" }, note: "一旦要发给客户，外面的人看到，就退回一起做。" },
  { name: "监管", step: "第 4 步 标疑点", from: { r: [0, 1, 1], t: "Claude 标，专员看" }, to: { r: [0, 1, 2], t: "持证调查员写依据，决定是否上报" }, note: "最后那个决定要有人负责，责任变红，留给人。" },
  { name: "业务量翻十倍", step: "第 7 步 打款前审批", from: { r: [2, 2, 2], t: "每一笔人批" }, to: { r: [2, 2, 2], t: "小额按规则放行加抽查，大额逐笔人批" }, note: "不是取消审批，而是分层，让人只批该批的。", layered: true }
];
function ConditionsSlide() {
  const step = useStep("conditions");
  const [now, pick] = useFocus(step, sp(step, [0, 0, 1, 2, 3, 3], 3));
  const c = CONDS[now];
  const Card = ({ side, label, extra }: { side: { r: number[]; t: string }; label: string; extra?: boolean }) => (
    <div className={`cond-card03 tone-${BINS[extra ? 1 : laneOf(side.r)].tone}`}><small>{label}</small><b>{extra ? "分层" : BINS[laneOf(side.r)].name}</b><p>{side.t}</p></div>
  );
  return (
    <Frame slideId="conditions" eyebrow="讲解 · 条件变了" title="同一步，条件一变就换栏">
      <Pills label="哪类条件" value={now} onPick={pick} options={CONDS.map((x, i) => ({ id: i, text: x.name }))} />
      <p className="cond-step03">{c.step}</p>
      <div className="cond-row03"><Card side={c.from} label="原来" /><i aria-hidden>→</i><Card side={c.to} label="条件变了以后" extra={"layered" in c} /></div>
      <p className="note03">{c.note}</p>
      <p className={`foot-line ${show(step, 5)}`}>变的是读数，不是 Claude。读到这四个词，回头重新量</p>
    </Frame>
  );
}

/* ───────────── fatigue ───────────── */

const LOADS = [{ n: 40, per: "12 分钟" }, { n: 120, per: "4 分钟" }, { n: 480, per: "1 分钟" }, { n: 1000, per: "不到半分钟" }];
function FatigueSlide() {
  const step = useStep("fatigue");
  const [now, pick] = useFocus(step, sp(step, [0, 0, 3, 3, 3], 3));
  const l = LOADS[now];
  return (
    <Frame slideId="fatigue" eyebrow="讲解 · 为什么不能全审" title="审得越多，看得越少" tone="night">
      <div className="tally03"><div><small>每天待批</small><b>{l.n} 单</b></div><div><small>每单能看</small><b>{l.per}</b></div></div>
      <div className="fatigue-slider03"><Slide label="拖动单量" min={0} max={3} value={now} onChange={pick} ends={["少", "多"]} /></div>
      <ol className={`dots03 ${now >= 2 ? "rush" : ""}`}>{Array.from({ length: 24 }, (_, i) => <li key={i} className={i === 15 ? "odd" : ""} />)}</ol>
      <p className="note03" aria-live="polite">{now >= 3 ? "有问题的那一单混在里面，人已经点惯了通过，手一滑就过去了。" : now >= 2 ? "每单只有一分钟，开始只看第一眼。" : "单量少，每一单都能认真看。"}</p>
      <p className={`foot-line ${show(step, 3)}`}>审批要少而准：只放在撤不回来的那一步前面</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const ONBOARD: SortItem[] = [
  { id: "offer", text: "起草 offer 信", sub: "还没发出去，HR 会看", bin: ["claude", "both"], why: "草稿随便改。发出去之前，HR 本来就会看一眼。", wrong: "over" },
  { id: "salary", text: "定下最终薪资", sub: "写进合同，部门经理签字", bin: "human", why: "有明确的责任人，写进合同就很难收回来。Claude 可以备资料，拍板的是经理。", wrong: "owner" },
  { id: "papers", text: "检查入职材料齐不齐", sub: "缺了就提醒新人补", bin: "claude", why: "看漏了再补一次就行，谁也不用签字，三把都是绿。", wrong: "over" },
  { id: "idcheck", text: "身份证件和姓名对不上", sub: "可能是录错，也可能有问题", bin: "both", why: "它能标出来，可是放不放行要人判断。和标疑点是同一种步骤。", wrong: "risk" },
  { id: "mailbox", text: "开通公司邮箱", sub: "用模板，开错了可以关", bin: "claude", why: "按模板开，错了关掉重开，后果很轻。", wrong: "over" },
  { id: "proddb", text: "开通生产数据库权限", sub: "里面有客户资料", bin: ["both", "human"], why: "给错了可能泄露客户资料，后果重，得有人点头。", wrong: "risk" },
  { id: "plan", text: "写第一周的日程草稿", sub: "团队负责人可以随时改", bin: "claude", why: "改起来零成本，放手让它写。", wrong: "over" },
  { id: "payroll", text: "第一笔工资打款", sub: "银行账号刚录进系统", bin: "human", why: "钱出去难追回，账号又是新录的，人来确认最后一下。", wrong: "undo" }
];
const PracticeSlide = () => (
  <Frame slideId="practice" eyebrow="你来做" title="给新员工入职分个工" compact><SortBoard practiceId="sort-onboarding" items={ONBOARD} bins={BINS} doneText="八步都有着落了。点卡片看理由" /></Frame>
);

/* ───────────── traps ───────────── */

const OPTIONS = [
  { text: "准确率 98%，打款也全自动", why: "数字好看，可准不等于责任能转走" },
  { text: "每一步都让人审一遍", why: "听着最稳，最后都闭眼点通过" },
  { text: "Claude 备好材料，打款前由人批", why: "人站在撤不回来的那一步前面", ok: true },
  { text: "全交给 Claude，月底看日志", why: "有记录，可看到的时候钱早出去了" }
];
function TrapsSlide() {
  const step = useStep("traps");
  const [cut, setCut] = useState<number[]>([]);
  const [tip, setTip] = useState("");
  const told = Number.isFinite(step) ? [[], [0], [0, 1], [0, 1, 3], [0, 1, 3]][Math.min(step, 4)] : [];
  const out = [...new Set([...cut, ...told])];
  return (
    <Frame slideId="traps" eyebrow="讲解 · 考场读法" title="先找三样，再划错的" tone="night" compact>
      <div className="find03"><span>撤不回来的一步</span><span>后果重的一步</span><span>写了谁负责</span></div>
      <div className="strike">
        {OPTIONS.map((o, i) => (
          <button key={o.text} type="button" className={`${out.includes(i) ? "cut" : ""} ${o.ok && out.length === 3 ? "left" : ""}`} aria-pressed={out.includes(i)}
            onClick={() => { if (o.ok) setTip("这个先留着，再看看别的"); else { setTip(""); setCut((c) => [...new Set([...c, i])]); } }}>
            <b>{"ABCD"[i]}</b><span>{o.text}</span>{(out.includes(i) || (o.ok && out.length === 3)) && <em>{o.why}</em>}
          </button>
        ))}
      </div>
      <div className="bar"><p aria-live="polite">{out.length === 3 ? "三个划掉，剩下的就是它" : tip || "觉得不行的，点一下划掉"}</p></div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="你有三把尺子了" today="想一个你手上的流程，找出撤不回来的那一步"
    cards={[{ tone: "coral", name: "能撤回吗", text: "越难撤回，越要有人守在前面", icon: "clock" }, { tone: "sky", name: "后果重吗", text: "重的，它出草稿，人定稿", icon: "flag" }, { tone: "mint", name: "谁负责", text: "签字的，得是一个人", icon: "user" }]}
    links={[{ href: "https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-delegation", title: "A closer look at Delegation", note: "Claude Academy 免费课 · 官方标注 20 分钟" }, { href: "https://www.anthropic.com/engineering/building-effective-agents", title: "Building effective agents", note: "官方文章 · 看 “When (and when not) to use agents”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <SplitSlide key="split" />, <UndoSlide key="undo" />, <RiskSlide key="risk" />, <OwnerSlide key="owner" />, <BinsSlide key="bins" />, <TogetherSlide key="together" />,
  <CheckSlide key="check" />, <Check5Slide key="check5" />, <DemoSlide key="demo" />, <Check3Slide key="check3" />, <EstimateSlide key="estimate" />, <Demo2Slide key="demo2" />,
  <ConditionsSlide key="conditions" />, <FatigueSlide key="fatigue" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
