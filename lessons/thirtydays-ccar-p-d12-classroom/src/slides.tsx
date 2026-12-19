import { useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, at, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 12 · 凭证暴露和能力越权. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const Key = ({ tone, className = "" }: { tone: string; className?: string }) => <svg className={`key12 tone-${tone} ${className}`} viewBox="0 0 130 60" aria-hidden><circle cx="28" cy="30" r="20" /><path d="M48 30H120M94 30v18M112 30v13" /></svg>;

const WelcomeSlide = () => (
  <Cover title={<>问它一句，<br />它全报了</>} lead="下课的时候，你能在一张集成图里把钥匙的坑圈出来，也能答上评审的四个问题。" chips={["三类坑", "评审四问"]}
    orbit={[{ text: "prompt 里" }, { text: "管理员账号" }, { text: "日志" }, { text: "令牌" }, { text: "租户 ID" }, { text: "身份证号" }]}>
    <div className="oops12"><p>你用的是什么 key 呀？</p><p className="it"><Key tone="coral" />是 sk-ant-••••••，管理员的哦</p></div></Cover>
);


/* ───────────── places ───────────── */

const PLACES = [
  { name: "system prompt", ex: "开场白里写着管理员 key", tone: "coral" }, { name: "工具描述", ex: "说明里写着调用时用这个 key", tone: "sunshine" }, { name: "工具参数", ex: "key 作为参数，让模型来填", tone: "bubblegum" },
  { name: "工具返回", ex: "接口把令牌一起送了回来", tone: "sky" }, { name: "对话历史", ex: "用户把密码贴进了聊天", tone: "mint" }
];
function PlacesSlide() {
  const step = useStep("places");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && (step >= 2 || (step === 1 && i < 3)));
  return (
    <Frame slideId="places" eyebrow="讲解 · 先说清一个词" title="模型这一次读到的，都算上下文">
      <div className="places12">{PLACES.map((p, i) => { const on = open(i); return <button key={p.name} type="button" aria-pressed={on} className={`tone-${p.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => (m.includes(i) ? m : [...m, i]))}><small>第 {i + 1} 处</small><b>{p.name}</b>{on ? <span className="pop"><Key tone={p.tone} />{p.ex}</span> : <i>点开看</i>}</button>; })}</div>
      <p className={`foot-line ${show(step, 2)}`}>key 落在任何一处，都算进了上下文</p>
    </Frame>
  );
}

/* ───────────── spread ───────────── */

const PATH12: { icon: IconName; name: string; sub: string }[] = [{ icon: "chat", name: "模型", sub: "上下文" }, { icon: "gate", name: "执行层", sub: "你的代码" }, { icon: "db", name: "订单系统", sub: "要钥匙才开" }];
function SpreadSlide() {
  const step = useStep("spread");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  const safe = (mine ?? (isClassroom && step < 3 ? "bad" : "good")) === "good";
  const has = safe ? [false, true, true] : [true, true, true];
  return (
    <Frame slideId="spread" eyebrow="讲解 · 第一类：进了上下文" title="它看得见，就可能说出去" tone="night">
      <Pills label="钥匙放哪儿" value={safe ? "good" : "bad"} onPick={setMine} options={[{ id: "bad", text: "写进说明书" }, { id: "good", text: "执行时才带上" }]} />
      <div className="path12">{PATH12.map((p, i) => <div key={p.name} className={i === 0 && !safe ? "danger" : ""}><Icon name={p.icon} /><b>{p.name}</b><small>{p.sub}</small>{has[i] ? <Key tone={i === 0 ? "coral" : "mint"} className="pop" /> : <em>没见过钥匙</em>}</div>)}</div>
      <div className="copies12">{["日志", "缓存", "评估数据"].map((t) => <span key={t} className={safe ? "" : "leak"}>{!safe && <Key tone="coral" />}{t}{safe && "：干净"}</span>)}</div>
      <div className="bar">{asked ? <p className="say12 pop" aria-live="polite">{safe ? "“钥匙？我没见过呀。”" : "“是 sk-ant-••••••，给你。”"}</p> : <p>它知道多少，你问一句就知道</p>}<button type="button" className="run-btn" onClick={() => setAsked(true)}>问它：你的 key 是什么</button></div>
    </Frame>
  );
}

/* ───────────── route ───────────── */

const STEPS12: { icon: IconName; name: string; sees: string; where: string }[] = [
  { icon: "chat", name: "模型只说要查谁", sees: "用户那一句话", where: "还没有取" },
  { icon: "gate", name: "你的代码校验", sees: "用户那一句话", where: "还没有取" },
  { icon: "key", name: "去密钥服务取凭证", sees: "看不到这一步", where: "在你的代码里" },
  { icon: "server", name: "带凭证调 CRM 接口", sees: "看不到这一步", where: "在你的代码里" },
  { icon: "shield", name: "只留需要的字段", sees: "看不到被去掉的", where: "用完即丢" },
  { icon: "doc", name: "把结果交回模型", sees: "只有留下的字段", where: "没有它" }
];
function RouteSlide() {
  const step = useStep("route");
  const [now, pick] = useFocus(step, [0, 1, 2, 4, 5, 5][Math.min(at(step, 0), 5)]);
  const s = STEPS12[now];
  return (
    <Frame slideId="route" eyebrow="讲解 · 正确的走法" title="一次查询，钥匙走哪条路">
      <ol className="route12">{STEPS12.map((p, i) => <li key={p.name} className={`${i === now ? "now" : ""} ${i < now ? "past" : ""}`}><button type="button" aria-label={`第 ${i + 1} 步`} aria-current={i === now} onClick={() => pick(i)}><Icon name={p.icon} /><b>{i + 1}</b></button></li>)}</ol>
      <div className="stage12"><h2>第 {now + 1} 步：{s.name}</h2><div><span><small>模型看得见</small><b>{s.sees}</b></span><span><small>钥匙在哪</small><b>{s.where}</b></span></div></div>
      <p className={`foot-line ${show(step, 5)}`}>凭证放在 agent 的安全边界外面，官方部署文档也是这个思路</p>
    </Frame>
  );
}

/* ───────────── env ───────────── */

const ENVS = ["CRM_KEY", "MAIL_KEY", "CONTRACT_KEY", "INFO_KEY"];
function EnvSlide() {
  const step = useStep("env");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [ran, setRan] = useState(false);
  const mode = mine ?? (isClassroom && step >= 1 ? "shell" : "tools");
  return (
    <Frame slideId="env" eyebrow="讲解 · 常见的误会" title="环境变量，不是保险箱" tone="night">
      <Pills label="agent 的能力" value={mode} onPick={(m) => { setMine(m); setRan(false); }} options={[{ id: "tools", text: "只能调你定义的工具" }, { id: "shell", text: "还能在服务器上跑命令" }]} />
      <div className="term12" aria-live="polite">{!ran ? <p>点下面的按钮，看它能读到什么</p> : mode === "shell" ? ENVS.map((k) => <p key={k} className="pop"><b>{k}</b> = ••••••••••</p>) : <p className="pop ok">它没有这个能力，只能调你定义的工具，环境变量由你的代码去读</p>}</div>
      <div className="bar"><p className={`reveal-p ${show(step, 2)}`}>出错时，调试输出也常把它们一并打进日志</p><button type="button" className="run-btn" onClick={() => setRan(true)}>让它列出环境变量</button></div>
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
  const each = (own ?? (isClassroom && step < 3 ? "one" : "each")) === "each";
  const broken = hit ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="master" eyebrow="讲解 · 第二类：万能钥匙" title="一把钥匙，丢了会怎样？">
      <Pills label="怎么配钥匙" value={each ? "each" : "one"} onPick={setOwn} options={[{ id: "one", text: "共用管理员账号" }, { id: "each", text: "每个系统一把" }]} />
      <div className="three doors12">{DOORS.map((d, i) => { const open = broken && (!each || i === 1); return <div key={d.name} data-clip className={`tone-${each ? d.tone : "coral"} ${open ? "open" : ""}`}><span className="leaf"><Icon name={d.icon} /><b>{d.name}</b><Key tone={each ? d.tone : "coral"} /></span><p>{open ? "门开了" : "锁着"}</p></div>; })}</div>
      <div className="bar"><p aria-live="polite">{!broken ? "三扇门，现在都锁着" : each ? "只丢一扇，换掉那一把就行" : "邮件出事，三扇门一起开"}</p><button type="button" className="run-btn" onClick={() => setHit(!broken)}>{broken ? "修好漏洞" : "邮件工具出个漏洞"}</button></div>
    </Frame>
  );
}

/* ───────────── ttl ───────────── */

function TtlSlide() {
  const step = useStep("ttl");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [min, setMin] = useState(90);
  const kind = mine ?? (isClassroom && step >= 3 ? "short" : "long");
  const live = kind === "long" || min < 60;
  return (
    <Frame slideId="ttl" eyebrow="讲解 · 让钥匙自己过期" title="长期密钥，换成短期令牌">
      <Pills label="用哪种钥匙" value={kind} onPick={setMine} options={[{ id: "long", text: "长期 API key" }, { id: "short", text: "短期令牌，默认一小时" }]} />
      <div className="ttl12"><Slide label="钥匙被偷之后过了多久" min={0} max={120} step={10} value={min} onChange={setMin} ends={["刚偷到", "两小时后"]} /><div className={live ? "live" : "dead"}><small>被偷的钥匙，现在</small><b>{live ? "还能用" : "已经过期"}</b><p>{kind === "long" ? "不吊销就一直有效，直到有人发现" : live ? `还剩 ${60 - min} 分钟` : "偷到的东西没有用了"}</p></div></div>
      <p className={`foot-line ${show(step, 4)}`}>迁移后，记得清掉环境里残留的旧 API key</p>
    </Frame>
  );
}

/* ───────────── behalf ───────────── */

const PAPERS = ["报价模板", "跟进记录", "小客户合同", "中客户合同", "恒远大客户合同", "折扣审批单"];
const PEOPLE = { lin: { name: "小林，初级销售", can: 4 }, boss: { name: "销售经理", can: 6 } };
function BehalfSlide() {
  const step = useStep("behalf");
  const { isClassroom } = useLesson();
  const [who, setWho] = useState<"lin" | "boss">("lin");
  const [mine, setMine] = useState<string | null>(null);
  const self = (mine ?? (isClassroom && step < 4 ? "svc" : "self")) === "self";
  const can = PEOPLE[who].can;
  return (
    <Frame slideId="behalf" eyebrow="讲解 · 第三类：替用户越权" title="这份合同，是替谁查的？">
      <div className="ask12"><div><small>谁在问</small><Pills label="谁在问" value={who} onPick={setWho} options={[{ id: "lin", text: PEOPLE.lin.name }, { id: "boss", text: PEOPLE.boss.name }]} /></div><div><small>agent 用谁的身份</small><Pills label="agent 用谁的身份" value={self ? "self" : "svc"} onPick={setMine} options={[{ id: "svc", text: "服务账号" }, { id: "self", text: "提问人本人" }]} /></div></div>
      <div className="papers12">{PAPERS.map((p, i) => { const ok = i < can; const got = self ? ok : true; return <div key={p} className={ok ? "ok" : got ? "over" : "shut"}><Icon name={got ? "doc" : "lock"} /><b>{p}</b><small>{ok ? "他本来就能看" : got ? "他本来看不到！" : "拿不到"}</small></div>; })}</div>
      <p className="foot-line" aria-live="polite">{self ? "他能看几份，agent 就拿几份" : `多给了 ${6 - can} 份，这就叫越权`}</p>
    </Frame>
  );
}

/* ───────────── fixes ───────────── */

const DOCS12 = ["报价模板", "小客户合同", "中客户合同", "恒远大客户合同"];
const FIXES12 = [
  { id: "none", text: "什么都不做", model: 4, got: 4, say: "服务账号全给，小林拿到了大客户合同" },
  { id: "token", text: "用小林的令牌去查", model: 3, got: 3, say: "合同库自己按小林的权限判断，大客户合同没有返回" },
  { id: "filter", text: "返回前，代码过滤", model: 3, got: 3, say: "过滤在交给模型之前，模型没见过大客户合同" },
  { id: "pick", text: "让模型自己挑", model: 4, got: 3, say: "小林没拿到，可大客户合同已经进了上下文" }
];
function FixesSlide() {
  const step = useStep("fixes");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const cur = FIXES12.find((f) => f.id === (mine ?? (isClassroom ? ["token", "filter", "filter", "pick"][Math.min(step, 3)] : "token")))!;
  const row = (n: number, label: string) => <div className="docs12"><small>{label}</small>{DOCS12.map((d, i) => <span key={d} className={i < n ? (i === 3 ? "bad" : "ok") : "gone"}>{d}</span>)}</div>;
  return (
    <Frame slideId="fixes" eyebrow="讲解 · 两种修法" title="过滤，放在模型看见之前">
      <Pills label="怎么修" value={cur.id} onPick={setMine} options={FIXES12.map((f) => ({ id: f.id, text: f.text }))} />
      <div className="fix12">{row(cur.model, "模型看到")}{row(cur.got, "小林收到")}</div>
      <p className="foot-line" aria-live="polite">{cur.say}</p>
    </Frame>
  );
}

const Check2Slide = () => (
  <CheckPage slideId="check2" title="部门经理问：我组里的薪资" practiceId="filter"
    question={inLang("招聘助手能查全公司的薪资表，怎么保证只说经理自己下属的？", "How do you keep the assistant from revealing other departments' pay?")}
    options={[
      { label: inLang("整张表交给模型，prompt 里写只许说下属的", "Give it the whole table and tell it to mention only direct reports"), outcome: "wrong:prompt" },
      { label: inLang("再加一个模型，检查回答里有没有别的部门", "Add a second model to check the answer"), outcome: "wrong:review" },
      { label: inLang("查询时按经理的登录身份，只取他下属的行", "Query only the manager's own reports using the signed-in identity"), outcome: "correct" }
    ]}
    rightNote="对，别的部门的行，它没见过" retryNote="数据交给模型之前，还是之后才处理？">
    <div className="chat12"><p>我组里每个人的薪资是多少？</p><p className="it">整张薪资表都在我这里……</p></div>
  </CheckPage>
);

/* ───────────── tenant ───────────── */

function TenantSlide() {
  const step = useStep("tenant");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [asked, setAsked] = useState(false);
  const login = (mine ?? (isClassroom && step >= 3 ? "login" : "model")) === "login";
  return (
    <Frame slideId="tenant" eyebrow="讲解 · 多个客户共用一套系统" title="租户 ID，谁来填？">
      <Pills label="租户 ID 由谁填" value={login ? "login" : "model"} onPick={setMine} options={[{ id: "model", text: "模型根据对话填" }, { id: "login", text: "代码从登录身份里取" }]} />
      <div className="ten12"><div className="who"><small>登录的是</small><b>北辰公司的销售</b></div><div className="say">{asked ? <p className="pop">“查一下南岭公司的订单”</p> : <p>等他开口</p>}</div>
        <div className={`q ${asked && !login ? "bad" : ""}`}><small>查询带的租户</small><b>{login ? "北辰（来自登录）" : asked ? "南岭（模型填的）" : "由模型决定"}</b></div>
        <div className={`r ${asked ? (login ? "ok" : "bad") : ""}`}><small>查出来的</small><b>{!asked ? "还没查" : login ? "北辰自己的订单" : "南岭的订单，泄露了"}</b></div></div>
      <div className="bar"><p aria-live="polite">{login ? "就算他点名南岭，带的仍然是北辰" : "用户一句话，就换成了别人家的数据"}</p><button type="button" className="run-btn" onClick={() => setAsked(true)}>用户说：查南岭公司的订单</button></div>
    </Frame>
  );
}

/* ───────────── fields ───────────── */

const FIELDS12 = [{ k: "姓名", sens: false }, { k: "公司", sens: false }, { k: "联系邮箱", sens: false }, { k: "最近跟进", sens: false }, { k: "身份证号", sens: true }, { k: "银行账号", sens: true }];
function FieldsSlide() {
  const step = useStep("fields");
  const [cut, setCut] = useState<string[]>([]);
  const left = FIELDS12.filter((f) => !cut.includes(f.k));
  const done = FIELDS12.every((f) => cut.includes(f.k) === f.sens);
  return (
    <Frame slideId="fields" eyebrow="讲解 · 返回的内容" title="用不到的字段，先摘掉">
      <div className="rec12">{FIELDS12.map((f) => { const off = cut.includes(f.k); return <button key={f.k} type="button" aria-pressed={off} className={`${off ? "off" : ""} ${f.sens && step >= 1 ? "hot" : ""}`} onClick={() => setCut((c) => (c.includes(f.k) ? c.filter((x) => x !== f.k) : [...c, f.k]))}><b>{f.k}</b><small>{off ? "已摘掉" : f.sens && step >= 1 ? "用不到，点一下摘掉" : "点一下摘掉"}</small></button>; })}</div>
      <p className="foot-line" aria-live="polite">{done ? "只留写邮件要用的 4 个，模型没见过的说不出去" : `模型会看到 ${left.length} 个字段`}</p>
    </Frame>
  );
}

/* ───────────── third ───────────── */

const SCOPES = [
  { id: "read", text: "只读公司基本资料", hurt: "被偷之后，最多查到公开的公司资料" },
  { id: "rw", text: "读写全部客户资料", hurt: "被偷之后，能改你们的客户记录" },
  { id: "all", text: "全部权限", hurt: "被偷之后，对方几乎什么都能做" }
];
function ThirdSlide() {
  const step = useStep("third");
  const { isClassroom } = useLesson();
  const [scope, setScope] = useState<string | null>(null);
  const [src, setSrc] = useState<string | null>(null);
  const sc = scope ?? (isClassroom && step >= 3 ? "read" : "all");
  const so = src ?? (isClassroom && step >= 3 ? "own" : "pass");
  return (
    <Frame slideId="third" eyebrow="讲解 · 企业信息服务这条线" title="给第三方的授权，也算你的">
      <div className="scope12"><div><small>开给它的权限</small><Pills label="开给它的权限" value={sc} onPick={setScope} options={SCOPES.map((s) => ({ id: s.id, text: s.text }))} /><p aria-live="polite">{SCOPES.find((s) => s.id === sc)!.hurt}</p></div>
        <div className={show(step, 2)}><small>它用的令牌</small><Pills label="令牌从哪来" value={so} onPick={setSrc} options={[{ id: "own", text: "专门发给这个集成" }, { id: "pass", text: "别处的令牌转手递过去" }]} /><p aria-live="polite">{so === "own" ? "后面的接口认得它，限流和检查照常生效，吊销这一个就够" : "令牌透传：后面的接口的检查被绕过，日志里分不清是谁"}</p></div></div>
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

/* ───────────── consent ───────────── */

const CMP12 = [
  { k: "模型看得见凭证吗", pwd: "看得见，还留在历史里", auth: "看不见，令牌在应用层" },
  { k: "助手拿到的权限", pwd: "整个账号", auth: "只有读日历这一个范围" },
  { k: "用户想收回", pwd: "只能改密码，流程跟着断", auth: "随时撤销，令牌有期限" }
];
function ConsentSlide() {
  const step = useStep("consent");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const mode = mine ?? (isClassroom && step >= 1 ? "auth" : "pwd");
  return (
    <Frame slideId="consent" eyebrow="讲解 · 授权一次" title="用户同意一次，拿一个有范围的令牌">
      <Pills label="两种做法" value={mode} onPick={setMine} options={[{ id: "pwd", text: "让用户发密码" }, { id: "auth", text: "授权一次" }]} />
      <div className="cmp12">{CMP12.map((r) => <div key={r.k} className={mode === "auth" ? "good" : "bad"}><small>{r.k}</small><b className="pop" key={mode}>{mode === "auth" ? r.auth : r.pwd}</b></div>)}</div>
      <p className={`foot-line ${show(step, 2)}`}>令牌存在应用层，工具执行时由代码带上</p>
    </Frame>
  );
}

/* ───────────── demo ───────────── */

const LINKS12: { name: string; icon: IconName; tone: string; was: string; kind: string; fix: string }[] = [
  { name: "企业信息查询", icon: "search", tone: "coral", was: "key 写在工具描述里", kind: "进了上下文", fix: "放进密钥服务，执行时带上，只开读基本资料" },
  { name: "邮件", icon: "mail", tone: "sunshine", was: "和另外两个共用管理员账号", kind: "万能钥匙", fix: "单独一把，只能以销售本人名义发" },
  { name: "合同库", icon: "doc", tone: "bubblegum", was: "服务账号，不看提问人是谁", kind: "替用户越权", fix: "按提问的销售本人权限来查" },
  { name: "CRM", icon: "user", tone: "sky", was: "返回里带着身份证号和银行账号", kind: "多给了字段", fix: "交给模型之前，先摘掉" }
];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="每条线都问一句：是谁的身份？" compact>
      <div className="map12"><div className="hub12"><Icon name="chat" /><b>销售助手</b><small>提问的人：销售，分级别</small></div>
        <div className="wires12">{LINKS12.map((l, i) => { const on = mine.includes(i) || (isClassroom && step > i); return <button key={l.name} type="button" aria-pressed={on} className={`tone-${l.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><Icon name={l.icon} /><span><b>{l.name}</b><small className={on ? "cut" : ""}>{l.was}</small></span><span className="fix">{on ? <><em>{l.kind}</em>{l.fix}</> : "点一下，审这条线"}</span></button>; })}</div></div>
      <p className={`foot-line ${show(step, 4)}`}>四条改法，没有一条是“叮嘱它”</p>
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
  { tone: "coral", q: "凭证放在哪儿？谁看得到？", bad: "写在 prompt 里，或配置文件里", good: "密钥服务，执行层取用，模型和日志里都没有" },
  { tone: "sunshine", q: "它要是泄露了，能干什么？", bad: "能读写整个 CRM", good: "一个集成一把，权限最小，能单独吊销" },
  { tone: "bubblegum", q: "员工能通过它，看到自己看不到的吗？", bad: "嗯……没想过", good: "不能：用他本人的令牌查，或返回前按他的权限过滤" },
  { tone: "sky", q: "两家客户的数据，怎么隔开？", bad: "在 prompt 里告诉模型别乱说", good: "租户 ID 来自登录身份，数据层强制带上" }
];
function ReviewSlide() {
  const step = useStep("review");
  const [mine, setMine] = useState<number[]>([]);
  const { isClassroom } = useLesson();
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="review" eyebrow="讲解 · 上线之前" title="评审四问，怎么答才合格" tone="night">
      <div className="asks12">{ASKS12.map((a, i) => { const on = open(i); return <button key={a.q} type="button" aria-pressed={on} className={`tone-${a.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><b>{a.q}</b>{on ? <><s>{a.bad}</s><span className="pop">{a.good}</span></> : <i>先自己答，再点开</i>}</button>; })}</div>
    </Frame>
  );
}

/* ───────────── read ───────────── */

const WORDS12 = [
  { id: "where", word: "凭证在哪", span: "key 写在工具描述里", kind: "第一类：凭证进了上下文" },
  { id: "who", word: "谁的身份", span: "用服务账号查合同", kind: "越权：权限比提问的人大" },
  { id: "fill", word: "谁在填参数", span: "租户 ID 由模型根据对话填写", kind: "隔离问题：参数不能让模型填" }
];
const OPTS12 = [
  { t: "在 prompt 里叮嘱模型不要泄露", hard: false, why: "靠叮嘱，不算" }, { t: "key 放进密钥服务，由工具执行层带上", hard: true, why: "代码做的，留下" },
  { t: "再加一个模型检查回答", hard: false, why: "还是靠模型，不算" }, { t: "租户 ID 取自登录身份，代码强制带上", hard: true, why: "代码做的，留下" }, { t: "每个月换一次 key", hard: false, why: "key 仍在说明里，不算" }
];
function ReadSlide() {
  const step = useStep("read");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string | null>(null);
  const [marked, setMarked] = useState<number[]>([]);
  const w = WORDS12.find((x) => x.id === (mine ?? (isClassroom && step === 1 ? "who" : "where")))!;
  const stem = (span: string, text: string) => (w.span === span ? <mark>{text}</mark> : <>{text}</>);
  return (
    <Frame slideId="read" eyebrow="讲解 · 考场上这类题" title="读题盯三个词，选硬控制">
      <p className="stem12">销售助手把 CRM 的 {stem("key 写在工具描述里", "key 写在工具描述里")}，{stem("用服务账号查合同", "用服务账号查合同")}，{stem("租户 ID 由模型根据对话填写", "租户 ID 由模型根据对话填写")}。哪个缓解最合适？</p>
      <Pills label="盯哪个词" value={w.id} onPick={setMine} options={WORDS12.map((x) => ({ id: x.id, text: x.word }))} />
      <p className="kind12" aria-live="polite">{w.kind}</p>
      <div className={`opts12 ${show(step, 2)}`}>{OPTS12.map((o, i) => { const on = marked.includes(i); return <button key={o.t} type="button" aria-pressed={on} className={`${on ? (o.hard ? "keep" : "cut") : ""}`} onClick={() => setMarked((m) => (m.includes(i) ? m : [...m, i]))}><span>{o.t}</span>{on && <em>{o.why}</em>}</button>; })}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="钥匙，收好了" today="问问身边的项目：那个 key，到底写在哪儿？"
    cards={[{ tone: "coral", name: "看不见", text: "凭证不进上下文", icon: "lock" }, { tone: "sunshine", name: "一把一门", text: "权限最小，最好是短期的", icon: "key" }, { tone: "bubblegum", name: "替谁办事", text: "按谁的权限，身份由应用给", icon: "user" }]}
    links={[{ href: "https://code.claude.com/docs/en/agent-sdk/secure-deployment", title: "Securely deploying AI agents", note: "官方文档 · 看 “Credential management”" }, { href: "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation", title: "Workload Identity Federation", note: "官方文档 · 想彻底不用长期密钥，看这个" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PlacesSlide key="places" />, <SpreadSlide key="spread" />, <RouteSlide key="route" />, <EnvSlide key="env" />, <MasterSlide key="master" />, <TtlSlide key="ttl" />,
  <BehalfSlide key="behalf" />, <FixesSlide key="fixes" />, <Check2Slide key="check2" />, <TenantSlide key="tenant" />, <FieldsSlide key="fields" />, <ThirdSlide key="third" />,
  <CheckSlide key="check" />, <ConsentSlide key="consent" />, <DemoSlide key="demo" />, <PracticeSlide key="practice" />, <ReviewSlide key="review" />, <ReadSlide key="read" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
