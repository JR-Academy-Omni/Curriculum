import { useState } from "react";

import { type Bin, CheckPage, Cover, Icon, QuizPage, Slide, SortBoard, type SortItem, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 3 · 哪些交给 Claude，哪些留给人. One slide per narration section, same ids and order.

const BINS: Bin[] = [
  { id: "claude", name: "Claude 做", hint: "撤得回，后果轻", tone: "sky", icon: "chat" },
  { id: "both", name: "一起做", hint: "它先干，人复核", tone: "sunshine", icon: "team" },
  { id: "human", name: "人做", hint: "撤不回，或有人签字", tone: "coral", icon: "user" }
];

const WelcomeSlide = () => (
  <Cover title={<>哪一步<br />留给人？</>} lead="下课的时候，你能拿着三把尺子，把一条流程一步一步分清楚。" chips={["三把尺子", "量一条理赔"]}
    orbit={[{ text: "撤得回吗" }, { text: "打款" }, { text: "谁签字" }, { text: "后果" }, { text: "起草" }, { text: "审批" }]}>
    <div className="cover-bins">{BINS.map((b, i) => <div key={b.id} className={`tone-${b.tone}`}><Icon name={b.icon} /><b>{b.name}</b>{["收材料", "估损", "打款"].slice(i, i + 1).map((t) => <span key={t}>{t}</span>)}<span>{["起草通知", "标疑点", "批不批"][i]}</span></div>)}</div>
  </Cover>
);

/* ───────────── undo ───────────── */

const ACTS = [
  { icon: "mail", name: "起草一封邮件", back: "删掉重写", cost: 4 },
  { icon: "doc", name: "把照片分进文件夹", back: "拖回去就行", cost: 8 },
  { icon: "chat", name: "把估损金额告诉客户", back: "能改，但很难看", cost: 62 },
  { icon: "money", name: "打一笔理赔款", back: "打电话，走流程，还可能得罪客户", cost: 100 }
];
function UndoSlide() {
  const step = useStep("undo");
  const [now, pick] = useFocus(step, at(step, 3) >= 2 ? 3 : 0);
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
      <p className={`foot-line ${show(step, 3)}`}>越难撤回，越要有人守在那一步前面。不是每一步。</p>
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
  const [now, pick] = useFocus(step, at(step, 2) >= 2 ? 1 : step === 1 ? 0 : -1);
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
      <p className={`foot-line ${show(step, 3)}`}>后果重的，撤得回也别放手：Claude 出草稿，人来定稿</p>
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
  const [now, pick] = useFocus(step, at(step, -1) === 1 ? 0 : step === 2 ? 2 : -1);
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
      <p className={`foot-line ${show(step, 2)}`}>材料它整理，疑点它标，签字的是人</p>
    </Frame>
  );
}

/* ───────────── bins ───────────── */

const AMOUNTS = [
  { big: "200 元", note: "公司允许自动过，事后抽查", bin: 0 },
  { big: "2,000 元", note: "超出了自动通过的额度", bin: 1 },
  { big: "5 万元", note: "要有授权的人签字", bin: 2 }
];
function BinsSlide() {
  const step = useStep("bins");
  const [amount, setAmount] = useState(0);
  const a = AMOUNTS[amount];
  return (
    <Frame slideId="bins" eyebrow="讲解 · 三栏" title="同一张报销单，会自己挪位置">
      <div className="lanes">
        {BINS.map((b, i) => <div key={b.id} className={`lane tone-${b.tone} ${a.bin === i ? "here" : ""} ${i === 1 ? show(step, 1) : ""}`}><Icon name={b.icon} /><b>{b.name}</b><p>{b.hint}</p></div>)}
        <div className={`claim at${a.bin} ${show(step, 2)}`}><small>报销单</small><b>{a.big}</b></div>
      </div>
      <div className={`lane-slider ${show(step, 2)}`}><Slide label="拖动金额" min={0} max={2} value={amount} onChange={setAmount} ends={["小额", "大额"]} /><p aria-live="polite">{a.note}</p></div>
    </Frame>
  );
}

/* ───────────── meeting ───────────── */

const RETURNS = [["收申请", 0], ["看照片", 0], ["核对订单", 0], ["在退货期内吗", 0], ["算退款金额", 1], ["批准", 1], ["打款", 2]] as const;
const RETURN_NOTES = ["交给 Claude，业务方高兴了", "小额按规则走，事后抽查；大额人来批", "撤不回来。大额的，人确认了才出去"];
function MeetingSlide() {
  const step = useStep("meeting");
  const { isClassroom } = useLesson();
  const [split, setSplit] = useState(false);
  const [look, setLook] = useState<number | null>(null);
  const open = split || (isClassroom && step >= 2);
  return (
    <Frame slideId="meeting" eyebrow="讲解 · 会议室" title={open ? "吵的其实是最后两三步" : "全自动，还是全人工？"}>
      {!open ? (
        <div className="fight">
          <p className="quote rise"><b>业务方</b>退货全自动吧，人手不够了。</p>
          <p className="quote right rise"><b>安全团队</b>退款涉及钱，每一笔都得人批。</p>
          <button type="button" className="run-btn" onClick={() => setSplit(true)}>去白板上拆开</button>
        </div>
      ) : (
        <>
          <ol className="board7">{RETURNS.map(([name, b], i) => <li key={name} className={`rise tone-${BINS[b].tone}`}><button type="button" aria-pressed={look === b} className={look === b ? "on" : ""} onClick={() => setLook(b)}><small>{i + 1}</small><b>{name}</b><span>{BINS[b].name}</span></button></li>)}</ol>
          <p className="foot-line" aria-live="polite">{look === null ? "点一步，看它为什么放这里" : RETURN_NOTES[look]}</p>
        </>
      )}
    </Frame>
  );
}

/* ───────────── check ───────────── */

const CheckSlide = () => (
  <CheckPage title="这一步放哪一栏？" practiceId="expense-bin"
    question={inLang("200 元以下的报销，要不要批？", "Who should approve expense claims under 200?")}
    options={[
      { label: inLang("人做：每张都由主管批", "A person approves each one"), outcome: "wrong:human" },
      { label: inLang("一起做：Claude 看完，人再看一遍", "Claude checks, then a person rechecks"), outcome: "wrong:together" },
      { label: inLang("Claude 做：按规则通过，人抽查", "Claude approves by rule, people sample"), outcome: "correct" }
    ]}
    rightNote="对。要是换成 5 万元，就得重新量" retryNote="再读一遍右边的规定，人已经站在哪儿了？">
    <div className="rule-card flip"><Icon name="doc" /><b>公司报销规定</b><p><span className="marker">200 元以下</span>，可以自动通过。</p><p>财务每月<span className="marker">随机抽查</span>。</p><p>发现问题，再找本人核对。</p></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const CLAIM = [
  { name: "收材料", r: [0, 0, 0], bin: 0, why: "分错了重新分，没人受影响。" },
  { name: "提取保单号、时间", r: [0, 1, 0], bin: 0, why: "字段对不上，就转给人。" },
  { name: "看材料齐不齐", r: [0, 0, 0], bin: 0, why: "缺件提醒，先出草稿。" },
  { name: "标疑点", r: [0, 1, 1], bin: 1, why: "它标出来，查不查专员定。" },
  { name: "估损金额", r: [1, 1, 1], bin: 1, why: "告诉了客户再改，就难看了。它给区间，定损员确认。" },
  { name: "赔，还是不赔", r: [1, 2, 2], bin: 2, why: "专员有授权，专员签字。" },
  { name: "打款", r: [2, 2, 2], bin: 2, why: "钱出去难追回，最后一下人来批。" },
  { name: "发结果通知", r: [1, 1, 1], bin: 1, why: "它起草，拒赔的由人过一遍。" }
];
const RULERS = [["撤回", ["很容易", "有点难", "很难"]], ["后果", ["轻", "中", "重"]], ["责任人", ["没有", "要看一眼", "要签字"]]] as const;
function DemoSlide() {
  const step = useStep("demo");
  const [now, pick] = useFocus(step, [2, 3, 4, 6, 7, 7][Math.min(at(step, 0), 5)] * (Number.isFinite(step) ? 1 : 0));
  const c = CLAIM[now];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="量一条车险理赔" compact>
      <ol className="claim-line">{CLAIM.map((x, i) => <li key={x.name}><button type="button" className={`tone-${BINS[x.bin].tone} ${i === now ? "on" : ""} ${i <= now ? "seen" : ""}`} aria-pressed={i === now} onClick={() => pick(i)}><small>{i + 1}</small>{x.name}</button></li>)}</ol>
      <div className="measure">
        <div className="rulers">{RULERS.map(([name, words], i) => <div key={name} className={`ruler v${c.r[i]}`}><b>{name}</b><span><i style={{ width: `${[14, 55, 100][c.r[i]]}%` }} /></span><em>{words[c.r[i]]}</em></div>)}</div>
        <div className={`verdict3 tone-${BINS[c.bin].tone}`} key={now}><Icon name={BINS[c.bin].icon} /><b>{BINS[c.bin].name}</b><p>{c.why}</p></div>
      </div>
      <div className="bar"><p>{now === 4 ? "能改，不等于能撤回。要看改的代价。" : now === 7 ? "真正要留给人的，就两三步。" : "三把尺子，一把一把量。"}</p><button type="button" className="run-btn" onClick={() => pick((now + 1) % 8)}>{now === 7 ? "从头再量" : "量下一步"}</button></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const ONBOARD: SortItem[] = [
  { id: "offer", text: "起草 offer 信", sub: "还没发出去，HR 会看", bin: ["claude", "both"], why: "草稿随便改。发出去之前，HR 本来就会看一眼。", wrong: "over" },
  { id: "salary", text: "定下最终薪资", sub: "写进合同，部门经理签字", bin: "human", why: "有明确的责任人，写进合同就很难收回来。", wrong: "owner" },
  { id: "papers", text: "检查入职材料齐不齐", sub: "缺了就提醒新人补", bin: "claude", why: "看漏了再补一次就行，谁也不用签字。", wrong: "over" },
  { id: "idcheck", text: "身份证件和姓名对不上", sub: "可能是录错，也可能有问题", bin: ["both", "human"], why: "它能标出来，可是放不放行，得人来判断。", wrong: "risk" },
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
  { text: "准确率 98%，打款也全自动", why: "准，不代表责任能转走" },
  { text: "每一步都让人审一遍", why: "太慢，最后都闭眼点通过" },
  { text: "Claude 备好材料，打款前由人批", why: "人站在撤不回来的那一步前面", ok: true },
  { text: "全交给 Claude，月底看日志", why: "看到的时候，钱早出去了" }
];
function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [cut, setCut] = useState<number[]>([]);
  const [tip, setTip] = useState("");
  const told = isClassroom ? [[], [0], [0, 1], [0, 1, 3], [0, 1, 3]][Math.min(step, 4)] ?? [0, 1, 3] : [];
  const out = [...new Set([...cut, ...told])];
  return (
    <Frame slideId="traps" eyebrow="讲解 · 考场读法" title="先别找对的，先划错的" tone="night">
      <div className="strike">
        {OPTIONS.map((o, i) => (
          <button key={o.text} type="button" className={`${out.includes(i) ? "cut" : ""} ${o.ok && out.length === 3 ? "left" : ""}`} aria-pressed={out.includes(i)}
            onClick={() => { if (o.ok) setTip("这个先留着，再看看别的"); else { setTip(""); setCut((c) => [...new Set([...c, i])]); } }}>
            <b>{"ABCD"[i]}</b><span>{o.text}</span>{(out.includes(i) || (o.ok && out.length === 3)) && <em>{o.why}</em>}
          </button>
        ))}
      </div>
      <div className="bar"><p aria-live="polite">{out.length === 3 ? "三个划掉，剩下的就是它" : tip || "觉得不行的，点一下划掉"}</p></div>
      <p className={`foot-line ${show(step, 4)}`}>写“一起做”，要写清谁先、谁后、谁拍板</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="你有三把尺子了" today="想一个你手上的流程，找出撤不回来的那一步"
    cards={[{ tone: "coral", name: "能撤回吗", text: "越难撤回，越要有人守在前面", icon: "clock" }, { tone: "sky", name: "后果重吗", text: "重的，它出草稿，人定稿", icon: "flag" }, { tone: "mint", name: "谁负责", text: "签字的，得是一个人", icon: "user" }]}
    links={[{ href: "https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-delegation", title: "A closer look at Delegation", note: "Claude Academy 免费课 · 官方标注 20 分钟" }, { href: "https://www.anthropic.com/engineering/building-effective-agents", title: "Building effective agents", note: "官方文章 · 看 “When (and when not) to use agents”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <UndoSlide key="undo" />, <RiskSlide key="risk" />, <OwnerSlide key="owner" />, <BinsSlide key="bins" />, <MeetingSlide key="meeting" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <TrapsSlide key="traps" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
