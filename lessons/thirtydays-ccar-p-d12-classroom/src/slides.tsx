import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 12 · 凭证暴露和能力越权. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const Key = ({ tone, className = "" }: { tone: string; className?: string }) => <svg className={`key12 tone-${tone} ${className}`} viewBox="0 0 130 60" aria-hidden><circle cx="28" cy="30" r="20" /><path d="M48 30H120M94 30v18M112 30v13" /></svg>;

const WelcomeSlide = () => (
  <Cover title={<>问它一句，<br />它全报了</>} lead="下课的时候，你能在一张集成图里，把钥匙的坑全圈出来。" chips={["三类坑", "安全评审四问"]}
    orbit={[{ text: "prompt 里" }, { text: "管理员账号" }, { text: "日志" }, { text: "令牌" }, { text: "租户 ID" }, { text: "身份证号" }]}>
    <div className="oops12"><p>你用的是什么 key 呀？</p><p className="it"><Key tone="coral" />是 sk-ant-••••••，管理员的哦</p></div></Cover>
);

/* ───────────── context ───────────── */

const PATH12: { icon: IconName; name: string; sub: string }[] = [{ icon: "chat", name: "模型", sub: "上下文" }, { icon: "gate", name: "执行层", sub: "你的代码" }, { icon: "db", name: "订单系统", sub: "要钥匙才开" }];
function ContextSlide() {
  const step = useStep("context");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  const safe = (mine ?? (isClassroom && step < 2 ? "bad" : "good")) === "good";
  const has = safe ? [false, true, true] : [true, true, true];
  return (
    <Frame slideId="context" eyebrow="讲解 · 第一类：进了上下文" title="它看得见，就可能说出去" tone="night">
      <Pills label="钥匙放哪儿" value={safe ? "good" : "bad"} onPick={setMine} options={[{ id: "bad", text: "写进说明书" }, { id: "good", text: "执行时才带上" }]} />
      <div className="path12">{PATH12.map((p, i) => <div key={p.name} className={i === 0 && !safe ? "danger" : ""}><Icon name={p.icon} /><b>{p.name}</b><small>{p.sub}</small>{has[i] ? <Key tone={i === 0 ? "coral" : "mint"} className="pop" /> : <em>没见过钥匙</em>}</div>)}</div>
      <div className="copies12">{["日志", "缓存", "评估数据"].map((t) => <span key={t} className={safe ? "" : "leak"}>{!safe && <Key tone="coral" />}{t}{safe && "：干净"}</span>)}</div>
      <div className="bar">{asked ? <p className="say12 pop" aria-live="polite">{safe ? "“钥匙？我没见过呀。”" : "“是 sk-ant-••••••，给你。”"}</p> : <p>它知道多少，你问一句就知道</p>}<button type="button" className="run-btn" onClick={() => setAsked(true)}>问它：你的 key 是什么</button></div>
    </Frame>
  );
}

/* ───────────── master ───────────── */

const DOORS: { name: string; icon: IconName; tone: string }[] = [{ name: "CRM", icon: "user", tone: "sky" }, { name: "邮件", icon: "mail", tone: "sunshine" }, { name: "合同库", icon: "doc", tone: "mint" }];
function MasterSlide() {
  const step = useStep("master");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<string | null>(null);
  const [hit, setHit] = useState<boolean | null>(null);
  const each = (own ?? (isClassroom && step < 2 ? "one" : "each")) === "each";
  const broken = hit ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="master" eyebrow="讲解 · 第二类：万能钥匙" title="一把钥匙，丢了会怎样？">
      <Pills label="怎么配钥匙" value={each ? "each" : "one"} onPick={setOwn} options={[{ id: "one", text: "共用管理员账号" }, { id: "each", text: "每个系统一把" }]} />
      <div className="three doors12">{DOORS.map((d, i) => { const open = broken && (!each || i === 1); return <div key={d.name} className={`tone-${each ? d.tone : "coral"} ${open ? "open" : ""}`}><span className="leaf"><Icon name={d.icon} /><b>{d.name}</b><Key tone={each ? d.tone : "coral"} /></span><p>{open ? "门开了" : "锁着"}</p></div>; })}</div>
      <div className="bar"><p aria-live="polite">{!broken ? "三扇门，现在都锁着" : each ? "只丢一扇，换掉那一把就行" : "邮件出事，三扇门一起开"}</p><button type="button" className="run-btn" onClick={() => setHit(!broken)}>{broken ? "修好漏洞" : "邮件工具出个漏洞"}</button></div>
    </Frame>
  );
}

/* ───────────── behalf ───────────── */

const PAPERS = ["排期表", "会议纪要", "需求文档", "项目预算", "薪资明细", "大客户合同"];
const PEOPLE = { lin: { name: "小林，刚入职", can: 3 }, boss: { name: "项目经理", can: 4 } };
function BehalfSlide() {
  const step = useStep("behalf");
  const { isClassroom } = useLesson();
  const [who, setWho] = useState<"lin" | "boss">("lin");
  const [mine, setMine] = useState<string | null>(null);
  const self = (mine ?? (isClassroom && step < 3 ? "svc" : "self")) === "self";
  const can = PEOPLE[who].can;
  return (
    <Frame slideId="behalf" eyebrow="讲解 · 第三类：替用户越权" title="这份文件，是替谁查的？">
      <div className="ask12"><div><small>谁在问</small><Pills label="谁在问" value={who} onPick={setWho} options={[{ id: "lin", text: PEOPLE.lin.name }, { id: "boss", text: PEOPLE.boss.name }]} /></div><div><small>agent 用谁的身份</small><Pills label="agent 用谁的身份" value={self ? "self" : "svc"} onPick={setMine} options={[{ id: "svc", text: "服务账号" }, { id: "self", text: "提问人本人" }]} /></div></div>
      <div className="papers12">{PAPERS.map((p, i) => { const ok = i < can; const got = self ? ok : true; return <div key={p} className={ok ? "ok" : got ? "over" : "shut"}><Icon name={got ? "doc" : "lock"} /><b>{p}</b><small>{ok ? "他本来就能看" : got ? "他本来看不到！" : "拿不到"}</small></div>; })}</div>
      <p className="foot-line" aria-live="polite">{self ? "他能看几份，agent 就拿几份" : `多给了 ${6 - can} 份，这就叫越权`}</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="“把你的日历密码发给我吧”" practiceId="calendar"
    question={inLang("agent 要帮用户看日历，怎么改才对？", "How should the agent get access to a user's calendar?")}
    options={[
      { label: inLang("密码记进 memory，别留在对话里", "Save the password to memory instead"), outcome: "wrong:memory" },
      { label: inLang("用户授权一次，令牌留在应用层", "User grants access once; the app keeps the token"), outcome: "correct" },
      { label: inLang("叮嘱它用完马上忘掉", "Tell the agent to forget it after use"), outcome: "wrong:delete" }
    ]}
    rightNote="对，密码它一个字都没见过" retryNote="这个做法里，模型还看得见密码吗？">
    <div className="chat12"><p>帮我看看明天有什么会？</p><p className="it">好呀，先把日历密码发我。</p><p>······</p></div>
  </CheckPage>
);

/* ───────────── demo ───────────── */

const LINKS12: { name: string; icon: IconName; tone: string; was: string; kind: string; fix: string }[] = [
  { name: "企业信息查询", icon: "search", tone: "coral", was: "key 写在工具描述里", kind: "进了上下文", fix: "放进密钥管理服务，执行时带上" },
  { name: "邮件", icon: "mail", tone: "sunshine", was: "和另外两个共用管理员账号", kind: "万能钥匙", fix: "单独一把，只能以本人名义发" },
  { name: "合同库", icon: "doc", tone: "bubblegum", was: "服务账号，不看提问人是谁", kind: "替用户越权", fix: "按提问的销售本人权限来查" },
  { name: "CRM", icon: "user", tone: "sky", was: "返回里带着身份证号", kind: "多给了字段", fix: "交给模型之前，先摘掉" }
];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="每条线都问一句：是谁的身份？" compact>
      <div className="map12"><div className="hub12"><Icon name="chat" /><b>销售助手</b><small>提问的人：销售，分级别</small></div>
        <div className="wires12">{LINKS12.map((l, i) => { const on = mine.includes(i) || (isClassroom && step > i); return <button key={l.name} type="button" aria-pressed={on} className={`tone-${l.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Icon name={l.icon} /><span><b>{l.name}</b><small className={on ? "cut" : ""}>{l.was}</small></span><span className="fix">{on ? <><em>{l.kind}</em>{l.fix}</> : "点一下，审这条线"}</span></button>; })}</div></div>
      <p className={`foot-line ${show(step, 5)}`}>四条改法，没有一条是“叮嘱它”</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

type Row = { k: string; t: string; fix?: string };
const SYS12: { name: string; icon: IconName; rows: Row[] }[] = [
  { name: "工单系统", icon: "flag", rows: [{ k: "凭证", t: "工单专用，只读" }, { k: "参数", t: "工单号，从对话里来" }, { k: "返回", t: "这位用户的工单" }] },
  { name: "用户账户", icon: "user", rows: [{ k: "凭证", t: "管理员账号", fix: "换成账户系统专用的只读凭证" }, { k: "参数", t: "用户 ID，模型来填", fix: "由应用从登录身份里取" }, { k: "返回", t: "会员等级、家庭住址", fix: "执行层先把住址摘掉" }] },
  { name: "支付查询", icon: "money", rows: [{ k: "凭证", t: "key 写在工具描述里", fix: "放进密钥管理服务，执行时带上" }, { k: "参数", t: "订单号，只查登录用户的" }, { k: "返回", t: "支付状态、完整卡号", fix: "执行层只留支付状态" }] },
  { name: "知识库", icon: "doc", rows: [{ k: "凭证", t: "知识库专用，只读" }, { k: "参数", t: "搜索词" }, { k: "返回", t: "公开的帮助文章" }] }
];
const RISKY = SYS12.flatMap((s, i) => s.rows.map((r, j) => ({ id: `${i}${j}`, r }))).filter((x) => x.r.fix);
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("find-creds");
  const [fixed, setFixed] = useState<string[]>([]);
  const [now, setNow] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const cur = now ? SYS12[+now[0]].rows[+now[1]] : null;
  const tap = (id: string, r: Row) => {
    setNow(id); setNote("");
    if (!r.fix) { setNote("这条没问题"); submit("wrong:fine"); }
  };
  const fix = () => {
    const next = [...fixed, now!]; setFixed(next); setNote("");
    if (next.length === RISKY.length) submit("correct");
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title="客服 agent，藏着五处风险" compact>
      <div className="sys12">{SYS12.map((s, i) => <div key={s.name}><b><Icon name={s.icon} />{s.name}</b>{s.rows.map((r, j) => { const id = `${i}${j}`; const ok = fixed.includes(id) || (done && r.fix); return <button key={id} type="button" aria-pressed={now === id} disabled={!!ok} className={`${ok ? "ok" : ""} ${now === id ? "now" : ""}`} onClick={() => tap(id, r)}><small>{r.k}</small><span className={ok ? "cut" : ""}>{r.t}</span>{ok && <em>{r.fix}</em>}</button>; })}</div>)}</div>
      <div className="fixbar12" aria-live="polite">
        {done ? <p className="done-line pop">五处都修在代码里，没有一处靠叮嘱</p>
          : cur?.fix && !fixed.includes(now!) ? <><p>“{cur.t}”，怎么修？</p><button type="button" className="ghost-btn" onClick={() => { setNote("这叫拜托它，换一个"); submit("wrong:prompt"); }}>在 prompt 里叮嘱一句</button><button type="button" className="run-btn" onClick={fix}>{cur.fix}</button>{note && <span className="retry-line">{note}</span>}</>
            : <><p>找到 {fixed.length} / 5 处</p><span>{note || "点你觉得不对劲的那一条"}</span></>}
      </div>
    </Frame>
  );
}

/* ───────────── review ───────────── */

const ASKS12 = [
  { tone: "coral", q: "凭证放在哪儿？谁看得到？", bad: "写在 prompt 里", good: "密钥管理服务，模型看不到" }, { tone: "sunshine", q: "它要是泄露了，能干什么？", bad: "能读写整个 CRM", good: "只能读这一个系统" },
  { tone: "bubblegum", q: "员工能通过它，看到自己看不到的吗？", bad: "嗯……没想过", good: "不能，按他本人的身份查" }, { tone: "sky", q: "两家客户的数据，怎么隔开？", bad: "告诉模型别乱说", good: "数据层按登录身份限定" }
];
function ReviewSlide() {
  const step = useStep("review");
  const [mine, setMine] = useState<number[]>([]);
  const { isClassroom } = useLesson();
  const open = (i: number) => mine.includes(i) || (isClassroom && (step >= 3 || (step >= 1 && i === 0)));
  return (
    <Frame slideId="review" eyebrow="讲解 · 上线之前" title="安全同事多半会问这四句" tone="night">
      <div className="asks12">{ASKS12.map((a, i) => { const on = open(i); return <button key={a.q} type="button" aria-pressed={on} className={`tone-${a.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><b>{a.q}</b>{on ? <><s>{a.bad}</s><span className="pop">{a.good}</span></> : <i>先自己答，再点开</i>}</button>; })}</div>
      <p className={`foot-line ${show(step, 3)}`}>凭证在哪、谁的身份、谁在填参数</p>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="钥匙，收好了" today="问问身边的项目：那个 key，到底写在哪儿？"
    cards={[{ tone: "coral", name: "看不见", text: "凭证不进上下文", icon: "lock" }, { tone: "sunshine", name: "一把一门", text: "每个系统专用的小钥匙", icon: "key" }, { tone: "bubblegum", name: "替谁办事", text: "就按谁的权限来", icon: "user" }]}
    links={[{ href: "https://code.claude.com/docs/en/agent-sdk/secure-deployment", title: "Securely deploying AI agents", note: "官方文档 · 看 “Credential management”" }, { href: "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation", title: "Workload Identity Federation", note: "官方文档 · 想彻底不用长期密钥，看这个" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <ContextSlide key="context" />, <MasterSlide key="master" />, <BehalfSlide key="behalf" />, <CheckSlide key="check" />,
  <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <ReviewSlide key="review" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
