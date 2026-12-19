import { useState } from "react";

// Day 9 · 核多深，该交给谁. One page per narration section, in the same order.

import { Ask, At, Cover, Series, Sorter, Switch, type Tint } from "./blocks";
import { FlipCards, withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const DEPTHS = [{ name: "扫一眼", tint: "mint" }, { name: "抽查", tint: "sky" }, { name: "逐条核", tint: "sunshine" }, { name: "升级", tint: "coral" }] as const;
const Water = ({ at = -1 }: { at?: number }) => (
  <div className="water" data-noclip>{DEPTHS.map((d, i) => <span key={d.name} className={i === at ? "on" : ""}>{d.name}</span>)}<i className="diver" aria-hidden style={{ top: `${Math.max(0, at) * 25 + 12.5}%` }} /></div>
);

/* ───────────── 2 · 两个旋钮 ───────────── */

const HARM = ["错了也没事", "错了能更正", "影响信誉", "钱、合同、法规、健康"];
const WHO = ["自己", "团队", "客户"];
const SAY9 = ["水面上扫一眼，不离谱就行", "挑几个数字、名字、日期", "每个数字、每句承诺，都对", "换一个有资格的人来定"];

function Dive() {
  const step = useStep("dive");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ h: number; w: number } | null>(null);
  const taught = isClassroom ? [{ h: 0, w: 0 }, { h: 0, w: 0 }, { h: 1, w: 1 }, { h: 2, w: 2 }, { h: 3, w: 2 }][Math.min(step, 4)] : { h: 1, w: 1 };
  const v = mine ?? taught;
  const depth = v.h === 3 ? 3 : Math.max(v.h, v.w);
  return (
    <Frame slideId="dive" eyebrow="两个旋钮" title="错了会怎样？给谁看？" tone="night">
      <div className="b-cols dive">
        <Water at={depth} />
        <div className="b-stack">
          <div className="dialrow" role="group" aria-label="错了会怎样">{HARM.map((t, i) => <button key={t} type="button" aria-pressed={v.h === i} className={v.h === i ? "on" : ""} onClick={() => setMine({ ...v, h: i })}>{t}</button>)}</div>
          <div className="dialrow" role="group" aria-label="给谁看">{WHO.map((t, i) => <button key={t} type="button" aria-pressed={v.w === i} className={v.w === i ? "on" : ""} onClick={() => setMine({ ...v, w: i })}>给{t}看</button>)}</div>
          <div className="dive-say" key={depth} role="status"><b>{DEPTHS[depth].name}</b><p>{SAY9[depth]}</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 最危险的一句 ───────────── */

const MAIL = ["李女士您好，非常抱歉给您带来不便。", "您反映的问题，我们已经记录。", "我们将在五个工作日内为您全额退款。", "感谢您的理解与支持。"];

function Danger() {
  const step = useStep("danger");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const found = tap === 2 || (isClassroom && step >= 1);
  return (
    <Frame slideId="danger" eyebrow="一句话定深度" title="哪一句，最危险？">
      <div className="b-cols l hook">
        <div className={`mail9${found ? " sunk" : ""}`}>{MAIL.map((m, i) => <button key={m} type="button" className={found && i === 2 ? "bad" : tap === i ? "fine" : ""} onClick={() => setTap(i)}>{m}</button>)}</div>
        <div className="b-stack"><p className="b-big" role="status">{found ? "这是一句承诺" : tap === null ? "点出来" : "这句错了，补一句就好"}</p>{found && <p className="b-mid">发出去，公司就得兑现。谁有权答应？</p>}{found && <p className={`b-mid ${show(step, 3)}`}>只把这一句交给有权限的主管，其余几行照用。</p>}</div>
      </div>
      <p className={`b-moral ${show(step, 2)}`}>不看长短，<span className="marker">看最危险的那一句</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 找谁 ───────────── */

const PEOPLE = [{ name: "财务", tint: "sunshine" }, { name: "法务", tint: "sky" }, { name: "人事", tint: "mint" }, { name: "有权限的主管", tint: "coral" }] as const;
const CALLS = [{ t: "这笔费用，能不能报？", who: 0 }, { t: "合同里这条，能签吗？", who: 1 }, { t: "年假怎么折算工资？", who: 2 }, { t: "能答应客户全额退款吗？", who: 3 }];

function Who() {
  const step = useStep("who");
  const { isClassroom } = useLesson();
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState(-1);
  const done = at >= CALLS.length;
  return (
    <Frame slideId="who" eyebrow="升级" title="换一个，有资格定的人">
      <div className="b-cols phone9">
        <div className={`ring9${done ? " done" : ""}`} key={at}><small>{done ? "都接通了" : `来电 ${at + 1} / 4`}</small><p>{done ? "不知道归谁管？先问直属主管" : CALLS[at].t}</p></div>
        <div className="dir9" role="group" aria-label="找谁">{PEOPLE.map((p, i) => <button key={p.name} type="button" disabled={done} className={`tint-${p.tint}${wrong === i ? " no" : ""}`} onClick={() => { if (done) return; if (CALLS[at].who === i) { setAt(at + 1); setWrong(-1); } else setWrong(i); }}><b>{p.name}</b><span>{["钱的事", "合同和法规", "劳动关系", "对外承诺"][i]}</span></button>)}</div>
      </div>
      <p className={`b-moral ${show(step, 3)}`} role="status">{wrong >= 0 ? "这事不归我管，您再看看？" : <>说不清归谁管，<span className="marker">先问直属主管</span></>}</p>
    </Frame>
  );
}


/* ───────────── 扫一眼 ───────────── */

function Glance() {
  const step = useStep("glance");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"self" | "share" | null>(null);
  const use = mine ?? (isClassroom && step >= 2 ? "share" : "self");
  return (
    <Frame slideId="glance" eyebrow="最浅的一档" title="自己读的东西，扫一眼" compact>
      <div className="b-cols glance9">
        <div className="note9" data-noclip aria-hidden><small>行业文章，缩成十行</small>{[88, 70, 94, 62, 80, 74, 90, 58].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}<u className={use === "self" ? "sweep" : ""} /></div>
        <div className="b-stack">
          <Switch label="拿它做什么" value={use} onChange={setMine} options={[{ id: "self", text: "自己读，了解行情" }, { id: "share", text: "讲一个数字给同事" }]} />
          <div className={`verdict9 ${use === "self" ? "tint-mint" : "tint-sky"}`} key={use} role="status"><strong>{use === "self" ? "扫一眼" : "不止扫一眼了"}</strong><p>{use === "self" ? "读一遍，没有哪句读不通，就用" : "那个数字要对一下来源，至少是抽查"}</p></div>
          <div className={`chips9 ${show(step, 2)}`}><span>personal use</span><span>brainstorm</span><em>看到它们，就想到扫一眼</em></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 抽查 ───────────── */

const SPOT = [{ k: "周一到岗", c: "9:00", o: "9:00", ok: true }, { k: "在哪层楼", c: "5 楼", o: "3 楼", ok: false }, { k: "找谁报到", c: "小周", o: "小周", ok: true }];
const REST9 = ["周一领设备", "周二见导师", "周五部门午餐"];

function Spot() {
  const step = useStep("spot");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const taught = step >= 3 ? [0, 1, 2] : step >= 2 ? [0, 2] : [];
  const on = mine ?? (isClassroom ? taught : []);
  const wide = on.includes(1) && (!isClassroom || !!mine || step >= 3);
  return (
    <Frame slideId="spot" eyebrow="抽查 · spot check" title="第一周日程，抽三处对原件" compact>
      <div className="b-cols spot9">
        <div className="sheet9" role="group" aria-label="抽三处对原件">
          <p className="head9"><span>项目</span><span>Claude 写的</span><span>日程表原件</span></p>
          {SPOT.map((r, i) => {
            const open = on.includes(i);
            return <button key={r.k} type="button" aria-pressed={open} className={open ? (r.ok ? "tint-mint on" : "tint-coral on") : ""} onClick={() => setMine(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])}><b>{r.k}</b><span>{r.c}</span><span>{open ? `${r.o}${r.ok ? "  对" : "  错了"}` : "点开对一对"}</span></button>;
          })}
        </div>
        <div className="b-stack">
          <div className={`rest9${wide ? " go" : ""}`}>{REST9.map((r) => <p key={r}><b>{r}</b><span>{wide ? "逐条核" : "没抽到"}</span></p>)}</div>
          <p className="b-mid" role="status">{wide ? "抽到一处错，就扩大成逐条核" : on.length ? "继续抽，看看有没有搬错的" : "抽三处最要紧的，每一处回到原件上对"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 逐条核 ───────────── */

const CLAIMS = [{ t: "市场去年增长 18%", src: "行业报告第 12 页，对上了", ok: true }, { t: "新规 7 月 1 日起生效", src: "监管机构公告原文，对上了", ok: true }, { t: "三家头部客户已经采用", src: "找不到出处：删掉，或重新找", ok: false }];

function Line() {
  const step = useStep("line");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= 3);
  const all = CLAIMS.every((_, i) => open(i));
  return (
    <Frame slideId="line" eyebrow="发出去就收不回来" title="客户方案里的三句话" compact>
      <div className="claims9" role="group" aria-label="三句话">{CLAIMS.map((c, i) => (
        <button key={c.t} type="button" aria-pressed={open(i)} className={open(i) ? (c.ok ? "tint-mint on" : "tint-coral on") : ""} onClick={() => setMine([...new Set([...mine, i])])}><b>{c.t}</b><span>{open(i) ? c.src : "点一下，找它的出处"}</span></button>
      ))}</div>
      <p className="b-mid end9" role="status">{all ? "指不出原件的那一条，不能留" : "每一句，都要回到原始来源"}</p>
      <At slide="line" at={4} className="b-small end9">核的是事实对不对。对错你判断不了的，就是下一档。</At>
    </Frame>
  );
}

/* ───────────── 升级：缺资格，不是次数 ───────────── */

const DOM9 = ["钱", "合同", "法规", "健康"];

function Escalate() {
  const step = useStep("escalate");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ mode: "fact" | "tax"; n: number } | null>(null);
  const { mode, n } = mine ?? (isClassroom ? (step >= 1 ? { mode: "tax" as const, n: 10 } : { mode: "fact" as const, n: 3 }) : { mode: "fact" as const, n: 0 });
  const fill = mode === "fact" ? Math.min(n, 5) : 0;
  return (
    <Frame slideId="escalate" eyebrow="升级 · escalation" title="再核十遍，也补不上的" tone="night" compact>
      <div className="b-cols esc9">
        <div className="b-stack">
          <Switch label="核的是什么" value={mode} onChange={(id) => setMine({ mode: id, n: 0 })} options={[{ id: "fact", text: "报表里的数字" }, { id: "tax", text: "税务处理说明" }]} />
          <div className="meter9" aria-label="把握"><div>{[0, 1, 2, 3, 4].map((i) => <i key={i} className={i < fill ? "on" : ""} />)}</div><p role="status">{mode === "fact" ? (n === 0 ? "还没核" : `核了 ${n} 遍，越来越有把握`) : n === 0 ? "还没核" : `核了 ${n} 遍，还是判断不了`}</p></div>
          <button type="button" className="run-btn" onClick={() => setMine({ mode, n: n + 1 })}>再核一遍</button>
        </div>
        <div className="b-stack">
          <p className="b-mid">{mode === "fact" ? "缺的是次数，多对几遍就补上" : "缺的是资格，对一百遍也补不上"}</p>
          <div className={`dom9 ${show(step, 2)}`}>{DOM9.map((d) => <span key={d}>{d}</span>)}</div>
          <At slide="escalate" at={3} className="b-small">legal · tax · medical，题干里看到，就想到升级</At>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 休假政策 ───────────── */

const Leave = () => (
  <Frame slideId="leave" eyebrow="一份员工休假政策" title="哪些你能核，哪些不能？" compact>
    <Sorter className="lv9" end="分开了。能核的你核完，核不了的单独交出去。"
      items={[
        { text: "格式统不统一", box: "me", why: "对着看就行，你能核。", hint: "格式，你自己就判断得了。" },
        { text: "年假怎么折算", box: "up", why: "核十遍也没用，交给人事负责人。", hint: "折算有没有依据，你手里没有。" },
        { text: "和现有制度冲突吗", box: "me", why: "对着旧制度翻一遍，你能核。", hint: "旧制度就在手边，你对得了。" },
        { text: "病假工资怎么算", box: "up", why: "牵涉钱和劳动法规，交出去。", hint: "这是钱，还牵涉法规。" },
        { text: "语气对员工友不友好", box: "me", why: "读一遍就知道，你能核。", hint: "语气你读得出来。" },
        { text: "符不符合当地劳动法", box: "up", why: "要有资格的人来判断，法务或人事负责人。", hint: "这个你没有判断的依据。" }
      ]}
      boxes={[{ id: "me", name: "我能核", tint: "mint" }, { id: "up", name: "交给人事或法务", tint: "coral" }]} />
  </Frame>
);

/* ───────────── 三个问题 ───────────── */

const QS9 = ["出错有实际损失吗？", "我有资格判断对错吗？", "规矩上，有专人该确认吗？"];
const CASES9 = {
  pay: { name: "试用期按 80% 发工资", a: [["有", "bad"], ["没有", "bad"], ["有，人事负责人", "bad"]], v: "升级", t: "tint-coral", say: "三个问题都指向升级" },
  hi: { name: "“我们都很期待你加入”", a: [["没有", "ok"], ["有", "ok"], ["没有", "ok"]], v: "不用上交", t: "tint-mint", say: "什么都往上交，一样是偷懒" }
} as const;

function Three() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"pay" | "hi" | null>(null);
  const kase = mine ?? (isClassroom && step >= 3 ? "hi" : "pay");
  const c = CASES9[kase];
  const ans = !isClassroom || !!mine || step >= 2;
  return (
    <Frame slideId="three" eyebrow="该不该升级" title="问自己三句" compact>
      <Switch label="哪一句" value={kase} onChange={setMine} options={[{ id: "pay", text: CASES9.pay.name }, { id: "hi", text: CASES9.hi.name }]} />
      <div className="b-cols three9">
        <ul className="qs9">{QS9.map((q, i) => <li key={q}><span>{q}</span><b className={ans ? `a-${c.a[i][1]}` : ""}>{ans ? c.a[i][0] : "?"}</b></li>)}</ul>
        <div className={`verdict9 ${c.t}`} key={kase} role="status"><strong>{ans ? c.v : "…"}</strong><p>{ans ? c.say : "先回答三个问题"}</p></div>
      </div>
      <At slide="three" at={4} className="b-small end9">题干里看到有损失、你没资格、公司有专人管，就想到升级。</At>
    </Frame>
  );
}

/* ───────────── 同一段话，换用途 ───────────── */

const USES = [
  { k: "自己读，了解行情", d: 0, say: "扫一眼就够" }, { k: "放进发给团队的周报", d: 1, say: "抽查数字和日期，对一下来源" },
  { k: "放进给客户的方案", d: 2, say: "逐条核，每条回到原文" }, { k: "引用其中一条法规", d: 3, say: "查法规原文，再请合规的人看一眼" }
];

function Same() {
  const step = useStep("same");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 1, 2, 2][Math.min(step, 3)] : 1);
  return (
    <Frame slideId="same" eyebrow="同一段行业动态" title="这次，拿它干什么？" tone="night" compact>
      <div className="b-cols same9">
        <Water at={USES[at].d} />
        <div className="b-stack">
          <div className="dialrow col9" role="group" aria-label="用途">{USES.map((u, i) => <button key={u.k} type="button" aria-pressed={at === i} className={at === i ? "on" : ""} onClick={() => setMine(i)}>{u.k}</button>)}</div>
          <div className="dive-say" key={at} role="status"><b>{DEPTHS[USES[at].d].name}</b><p>{USES[at].say}</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 题干里的字眼 ───────────── */

function Exam() {
  const [mine, setMine] = useState<"talk" | "report" | null>(null);
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const w = mine ?? (isClassroom && step >= 1 ? "report" : "talk");
  return (
    <Frame slideId="exam" eyebrow="晨会那题，换一换" title="字眼，往哪边走？" compact>
      <div className="b-row exam9">
        <Switch label="同一份销售小结" value={w} onChange={setMine} options={[{ id: "talk", text: "周一晨会口头讲" }, { id: "report", text: "放进客户季度报告" }]} />
        <p className="b-mid" key={w} role="status">{w === "talk" ? "抽查：当场能更正" : "逐条核：对外，收不回来"}</p>
      </div>
      <Sorter className="ex9" end="分好了。题干里不会写“请逐条核”，档位靠这些字眼读出来。"
        items={[
          { text: "external", small: "对外", box: "deep", why: "对外，往深处走。", hint: "对外的东西，出错就收不回来。" },
          { text: "draft", small: "草稿", box: "shallow", why: "草稿，往浅处走。", hint: "草稿还要再改，往浅处。" },
          { text: "regulatory", small: "法规", box: "deep", why: "法规，往深处走。", hint: "牵涉法规，要深。" },
          { text: "can be corrected", small: "能更正", box: "shallow", why: "能更正，往浅处走。", hint: "错了能改，往浅处。" },
          { text: "irreversible", small: "收不回来", box: "deep", why: "收不回来，往深处走。", hint: "收不回来，要深。" },
          { text: "commitment", small: "承诺", box: "deep", why: "承诺，往深处走。", hint: "答应了就得兑现，要深。" }
        ]}
        boxes={[{ id: "shallow", name: "往浅处", note: "扫一眼、抽查", tint: "mint" }, { id: "deep", name: "往深处", note: "逐条核、升级", tint: "coral" }]} />
    </Frame>
  );
}

/* ───────────── 带什么过去 ───────────── */

const PARTS3 = [
  { k: "草稿", say: "李姐，附件是新同事入职邮件的草稿。", miss: "他不知道原文是什么" },
  { k: "核过的部分", say: "欢迎语和日程我核过了，不用看。", miss: "他会把你核过的再核一遍" },
  { k: "要他定的问题", say: "要请你定的只有一件：试用期内按百分之八十发工资，这条对不对？", miss: "他得先猜你到底想问什么" }
];

function Handoff() {
  const step = useStep("handoff");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const on = mine ?? (isClassroom && step >= 3 ? [0, 1, 2] : []);
  const missing = PARTS3.findIndex((_, i) => !on.includes(i));
  return (
    <Frame slideId="handoff" eyebrow="转给人事负责人" title="带三样过去" compact>
      <div className="b-cols hand9">
        <div className="b-stack">
          <div className="attach9" role="group" aria-label="带什么">{PARTS3.map((p, i) => <button key={p.k} type="button" aria-pressed={on.includes(i)} className={on.includes(i) ? "on" : ""} onClick={() => setMine(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])}>{p.k}</button>)}</div>
          <p className="b-mid reply9" role="status">{on.length === 3 ? "他一眼看懂，只要回一句：对，还是不对" : on.length === 0 ? "只说一句“你看看”，他得先问你三个问题" : PARTS3[missing].miss}</p>
        </div>
        <div className="msg9" aria-label="转交话">{PARTS3.map((p, i) => <p key={p.k} className={on.includes(i) ? "on" : ""}>{on.includes(i) ? p.say : "…"}</p>)}</div>
      </div>
      <At slide="handoff" at={4} className="b-small end9">对方给了明确的答复，才算做完。把消息发出去，还不算。</At>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="standup-numbers" title="周一晨会，口头讲一下"
    scene={<div className="b-quote tint-sky bars9"><div aria-hidden><i /><i /><i /><i /></div><footer>上周销售小结<br />数字来自你上传的报表</footer></div>}
    en="How much checking does this summary need?" zh="这份小结要核到什么程度？"
    options={[
      { en: "None, because it stays within the team.", zh: "不用核，反正是团队内部。", outcome: "wrong:skip" },
      { en: "A spot-check of key figures against the report.", zh: "抽查几个关键数字，和报表对。", outcome: "correct" },
      { en: "A line-by-line check, as for a client report.", zh: "逐条核，和给客户的报告一样。", outcome: "wrong:all" },
      { en: "Escalation to finance before the meeting.", zh: "开会前升级给财务。", outcome: "wrong:up" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const PARTS9 = [
  { t: "欢迎加入！很高兴和你成为同事。", d: 0, why: "错了也没事" },
  { t: "第一周：周一领设备，周二见导师，周五部门午餐。", d: 1, why: "对着日程表看一遍" },
  { t: "试用期按月发放 80% 薪资，转正后补发差额。", d: 3, why: "钱，加上劳动法规" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const seen = (i: number) => mine.includes(i) || (isClassroom && step >= 2);
  const sent = isClassroom ? step >= 5 : PARTS9.every((_, i) => seen(i));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一封邮件，三种深度" compact>
      <div className="layers">{PARTS9.map((p, i) => (
        <button key={p.t} type="button" className={`${seen(i) ? `open tint-${DEPTHS[p.d].tint}` : ""}`} aria-pressed={seen(i)} onClick={() => setMine([...new Set([...mine, i])])}>
          <p>{p.t}</p><span>{seen(i) ? <><b>{DEPTHS[p.d].name}</b>{p.why}</> : <b>多深？</b>}</span></button>))}</div>
      <p className="layer-end" role="status">{sent ? <>前两段照发。工资这段，<span className="marker">等人事负责人确认</span></> : isClassroom && step >= 3 ? "对着人事制度原文：没写的，不发" : "一段一段，标深度"}</p>
    </Frame>
  );
}

/* ───────────── 7 · 六份 ───────────── */

const Practice = () => (
  <Series practiceId="six-depths" title="六份东西，各潜多深" count={6} unit="第 # 份"
    fields={[{ id: "what", label: "这是什么，给谁看", hint: "给客户的报价邮件" }, { id: "harm", label: "错了会怎样", hint: "报低了，得按错的价格做" }]}
    picks={[{ id: "boss", ask: "最后谁说了算", options: [{ name: "我自己", tint: "mint" }, { name: "主管", tint: "coral" }, { name: "财务", tint: "sunshine" }, { name: "法务", tint: "sky" }, { name: "人事", tint: "bubblegum" }] }, { id: "depth", ask: "潜多深", options: DEPTHS.map((d) => ({ name: d.name, tint: d.tint })) }]}
    check={(all) => !all.some((e) => e.pick.depth === "升级") ? "wrong:none" : all.some((e) => e.pick.depth === "升级" && e.pick.boss === "我自己") ? "wrong:self" : all.every((e) => ["逐条核", "升级"].includes(e.pick.depth)) ? "wrong:all-deep" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个潜水误区，翻开看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "全都逐条核，最保险", title: "力气会撒光", fix: "读书笔记核三遍，合同反而来不及看。按后果分。", tint: "coral" },
      { say: "我大概知道，不用麻烦别人", title: "大概，不够", fix: "钱、合同、法规、健康，判断不了就交出去。", tint: "sky" },
      { say: "先让它评评有没有风险", title: "找不找人，你来定", fix: "它可以帮你列问题清单。该专业的人看的，直接送过去。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Lesson 10: A closer look at Diligence", href: "https://www.youtube.com/watch?v=QbLf2zb3oPc", length: "6 分 51 秒" }} title="潜多深，心里有数了"
    keeps={[
      { big: "两个问题", text: "错了会怎样，给谁看", tint: "sky" },
      { big: "最险一句", text: "四档看它，不看长短", tint: "sunshine" },
      { big: "换人来定", text: "钱、合同、法规、健康，交给有资格的人", tint: "coral" }
    ]}
    next="同一份内容，放在对话里，还是做成文档、表格？"
    read={{ title: "Writing an AI diligence statement", why: "交付物要说明用了 AI，可以照它的五项来写。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/writing-an-ai-diligence-statement", length: "15 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>今天<br />潜多深？</>} lead="力气，花在会出事的地方" orbit={["都核一遍？", "扫一眼", "该问谁？", "来不及了"]} art={<Water at={1} />} />,
  <Dive />, <Glance />, <Spot />, <Line />, <Escalate />, <Leave />, <Three />, <Same />, <Check />, <Exam />, <Danger />, <Who />, <Handoff />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
