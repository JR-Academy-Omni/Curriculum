import { useEffect, useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 25 · 审需求、ADR 和交接包. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WelcomeSlide = () => (
  <Cover title={<>哪一句话，<br />将来会出事？</>} lead="下课的时候，给你三份文档，你能圈出埋着的缺口，还能改好。" chips={["三份文档", "排六个缺口"]}
    orbit={[{ text: "零错误" }, { text: "99.99%" }, { text: "漏了谁？" }, { text: "半夜三点" }, { text: "值班渠道" }, { text: "没选的路" }]}>
    <div className="hero25"><small>需求文档 · 第 4 条</small><p>助手对员工提问的回答，<mark>零错误</mark>。</p><div><Icon name="clock" /><span>三个月后，有人指着这句话</span></div></div></Cover>
);

/* ───────────── cost ───────────── */

const COST25 = [
  { name: "启动会", icon: "chat", big: "改一行字", steps: ["把零错误换成量得出来的目标", "多讨论十来分钟", "写进需求，大家签字"] },
  { name: "上线以后", icon: "bolt", big: "一轮返工", steps: ["先承认当初的承诺做不到", "重新谈指标，补测试，补人工复核的班次", "告诉在用的员工，哪些回答要自己再核对"] },
  { name: "监管来问", icon: "shield", big: "一场整改", steps: ["解释当初为什么答应", "说明评估过什么，为什么没有人复核", "交整改计划，保存证据"] }
] as const;
function CostSlide() {
  const step = useStep("cost");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const i = mine ?? (isClassroom ? Math.max(0, Math.min(step - 1, 2)) : 0);
  const c = COST25[i];
  return (
    <Frame slideId="cost" eyebrow="讲解 · 为什么在纸上改" title="同一句话，三个时刻三种价钱">
      <Pills label="哪个时刻" value={i} onPick={setMine} options={COST25.map((x, k) => ({ id: k, text: x.name }))} />
      <div className="two cost25">
        <div className="stairs25" aria-hidden>{COST25.map((x, k) => <i key={x.name} className={k === i ? "on" : ""} style={{ height: `${38 + k * 30}%` }}><span>{x.name}</span></i>)}</div>
        <div className="ticket25 rise" key={i}><Icon name={c.icon} /><b>{c.big}</b><ul>{c.steps.map((s) => <li key={s}>{s}</li>)}</ul></div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>越晚改，要通知的人越多</p>
    </Frame>
  );
}

/* ───────────── a paper with lines to tap (SLA, ADR, handoff) ───────────── */

type Line25 = { t: string; kind?: string; rows?: string[]; ok?: string };
function DocPage({ id, eyebrow, title, name, labels, lines, plan, tone }: {
  id: string; eyebrow: string; title: string; name: string; labels: string[]; lines: Line25[]; plan: [number, number][]; tone?: "canvas" | "night";
}) {
  const step = useStep(id);
  const [pick, setPick] = useState<number | null>(null);
  useEffect(() => setPick(null), [step]);
  const taught = Number.isFinite(step) ? plan[Math.min(step, plan.length - 1)] : null;
  const [line, lvl] = pick !== null ? [pick, 3] : taught ?? [lines.findIndex((l) => l.rows), 3];
  const cur = line >= 0 ? lines[line] : null;
  return (
    <Frame slideId={id} eyebrow={eyebrow} title={title} tone={tone} compact>
      <div className="two docp25">
        <div className={`paper25 ${lines.length > 5 ? "dense" : ""}`}><p className="name25"><Icon name="doc" />{name}</p>
          {lines.map((l, i) => <button key={l.t} type="button" aria-pressed={i === line} className={`${i === line ? "on" : ""} ${l.ok ? "fine" : ""}`} onClick={() => setPick(i)}>{l.t}</button>)}</div>
        <div className="pane25" aria-live="polite">
          {!cur && <p className="hint25">点一句，看它哪里会出事</p>}
          {cur && cur.ok && <div className="rise" key={`ok${line}`}><span className="kind25 good">没毛病</span><div className="row25"><p>{cur.ok}</p></div></div>}
          {cur && cur.rows && <div className="rise" key={`bad${line}`}>
            {lvl >= 1 && <span className="kind25">{cur.kind}</span>}
            {cur.rows.map((r, k) => lvl >= Math.min(k + 2, 3) && <div className={`row25 r${k}`} key={k}><small>{labels[k]}</small><p>{r}</p></div>)}</div>}
        </div>
      </div>
    </Frame>
  );
}

const ABS25: Line25[] = [
  { t: "助手对员工提问的回答，零错误。", kind: "绝对化的承诺", rows: ["模型每次生成都带随机性，检索和提示词再好，也只能把出错压低，压不到零。写成保证，错一次就是违约。", "在合规部维护的 300 道固定题上，答对率不低于 95%；涉及上报金额线的回答，合规部值班同事确认后才标为已确认。目标值由双方商定。"] },
  { t: "回答质量让员工满意。", kind: "没写怎么量", rows: ["谁来判断满意，用什么量，低到多少算违约，一个字没写。出了争议，双方各用各的标准。", "员工在每条回答下点有帮助或没帮助，按月统计，有帮助的比例不低于 80%；没帮助的每周抽查 20 条，找原因。"] },
  { t: "只回答内部制度问题，不处理客户个案。", ok: "范围清楚，一看就能判断有没有越界。认得出好句子，才不会把整份纸改乱。" }
];
const AbsSlide = () => (
  <DocPage id="absolute" eyebrow="讲解 · 需求和 SLA" title="三句话，哪句会出事？" name="SLA 草稿 · 合规问答助手" labels={["为什么出问题", "改成这样"]} lines={ABS25}
    plan={[[0, 1], [0, 2], [0, 2], [0, 3], [0, 3], [1, 2], [1, 3], [2, 3]]} />
);

/* ───────────── chain ───────────── */

function ChainSlide() {
  const step = useStep("chain");
  const { isClassroom } = useLesson();
  const [a, setA] = useState(999);
  const [b, setB] = useState(999);
  const [mine, setMine] = useState<boolean | null>(null);
  const back = mine ?? (isClassroom && step >= 4);
  const total = (a / 1000) * (b / 1000) * 100;
  const down = (1 - total / 100) * 8760;
  const downText = down >= 1 ? `${down.toFixed(1)} 小时` : `${Math.round(down * 60)} 分钟`;
  return (
    <Frame slideId="chain" eyebrow="讲解 · 可用性" title="承诺 99.99%，拿什么撑？" tone="night" compact>
      <div className="two chain25">
        <div className="deps25"><div className="dep25"><Icon name="cloud" /><Slide label={`模型接口 ${(a / 10).toFixed(1)}%`} min={990} max={1000} value={a} onChange={setA} /></div>
          <div className="dep25"><Icon name="search" /><Slide label={`检索服务 ${(b / 10).toFixed(1)}%`} min={990} max={1000} value={b} onChange={setB} /></div></div>
        <div className={`total25 ${show(step, 1)}`}><p>两个都在，约<b className="pop" key={total.toFixed(1)}>{total.toFixed(1)}%</b></p>
          <p className={show(step, 2)}>一年大约停 <b>{downText}</b><small>承诺 99.99%，一年只允许停约 53 分钟</small></p>
          <button type="button" className={`run-btn ${show(step, 4)}`} onClick={() => setMine(!back)}>{back ? "拿掉降级页" : "给它补降级页"}</button></div>
      </div>
      {back && <div className="split25 rise"><div className="tone-mint"><small>有回应</small><b>约 99.95%</b><span>入口和降级页自己的水平</span></div><div className="tone-sunshine"><small>拿到 AI 答案</small><b>{total.toFixed(1)}%</b><span>还是两个依赖相乘</span></div></div>}
      <p className={`foot-line ${show(step, 3)}`} aria-live="polite">{back ? "两件事分开写，各写数字和量法" : "乘出来的数，比最弱的一环还低"}</p>
    </Frame>
  );
}

/* ───────────── clash ───────────── */

const TIER25 = [
  { max: 2, name: "两秒以内", text: "只取最相关的两三段，不做长推理", fit: "适合常见问题", tone: "sky" },
  { max: 9, name: "三到九秒", text: "多取几处，做简短的推理", fit: "介于两者之间", tone: "sunshine" },
  { max: 20, name: "十秒以上", text: "全量检索，深入推理", fit: "适合复杂的跨制度问题", tone: "mint" }
];
function ClashSlide() {
  const step = useStep("clash");
  const { isClassroom } = useLesson();
  const [sec, setSec] = useState(1);
  const k = TIER25.findIndex((t) => sec <= t.max);
  return (
    <Frame slideId="clash" eyebrow="讲解 · 互相冲突" title="一秒内，又要翻完全部" compact>
      <p className="quote25">“所有回答 1 秒内返回，且每次检索全部制度文件并深入推理。”</p>
      <div className="two clash25">
        <div className="wait25"><Slide label={`员工愿意等 ${sec} 秒`} min={1} max={20} value={sec} onChange={setSec} ends={["1 秒", "20 秒"]} />
          <p className="say25" aria-live="polite">{k === 2 ? "全量检索做得到，可常见问题不该等这么久" : k === 0 ? "一秒内，全量检索加深入推理做不到" : "中间档，两头都没完全满足"}</p></div>
        <div className="tiers25">{TIER25.map((t, i) => <div key={t.name} className={`tone-${t.tone} ${i === k ? "on" : ""}`}><b>{t.name} · {t.fit}</b><p>{t.text}</p></div>)}</div>
      </div>
      <div className={`two fix25 ${show(step, isClassroom ? 3 : 0)}`}><div className="tone-sky"><b>常见问题</b><p>走合规部已核对过的答案，一秒内</p></div><div className="tone-mint"><b>复杂问题</b><p>全量检索加深入推理，允许等十几秒</p></div></div>
    </Frame>
  );
}

/* ───────────── talk ───────────── */

const TALK25: { name: string; tone: string; icon: IconName; say: string }[] = [
  { name: "能承诺什么", tone: "coral", icon: "flag", say: "零错误没有任何系统保证得了，我们能承诺的是：回答的答对率，有明确的目标。" },
  { name: "怎么量", tone: "sky", icon: "chart", say: "在合规部维护的 300 道题上，答对率不低于 95%，每月测一次，结果发给您。" },
  { name: "谁兜底", tone: "mint", icon: "shield", say: "涉及上报金额线的回答，合规部值班同事确认后才标为已确认；其余都带制度出处，出了错有记录，有固定的人更正。" }
];
function TalkSlide() {
  const step = useStep("talk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= (i < 2 ? 2 : 3));
  const spoken = TALK25.filter((_, i) => open(i));
  return (
    <Frame slideId="talk" eyebrow="讲解 · 对业务方开口" title="先说能承诺什么" compact>
      <div className="three talk25">{TALK25.map((t, i) => <button key={t.name} type="button" aria-pressed={open(i)} className={`tile tone-${t.tone} ${open(i) ? "on" : ""}`} onClick={() => setMine((m) => (m.includes(i) ? m.filter((x) => x !== i) : [...m, i]))}><Icon name={t.icon} /><b>第 {i + 1} 句 · {t.name}</b><p key={String(open(i))} className={open(i) ? "pop" : ""}>{open(i) ? t.say : "点开，看这一句怎么说"}</p></button>)}</div>
      <p className={`quote ${spoken.length ? "pop" : ""} ${show(step, 1)}`} key={spoken.length}>{spoken.length ? spoken.map((s) => s.say).join("") : "三句拼起来，就是你要说的话"}</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="业务方说“永远不出错”" practiceId="opener"
    question={inLang("评审会上，业务方说：助手必须永远不出错。你怎么接？", "In the review, the business owner says the assistant must never be wrong. How do you reply?")}
    options={[
      { label: inLang("“永远不出错做不到，换个目标吧。”", "\"Never being wrong is impossible. Pick another goal.\""), outcome: "wrong:no" },
      { label: inLang("“零错误没系统保证得了。我们承诺题集上的答对率，金额线由合规部确认，其余带出处可查。”", "\"No system gives zero errors. We commit to a test-set accuracy, compliance confirms the money lines, the rest cites sources.\""), outcome: "correct" },
      { label: inLang("“好的，我们会尽力做到。”", "\"Understood, we will do our best.\""), outcome: "wrong:try" }
    ]}
    rightNote="先说能承诺的，再说量法和兜底" retryNote="想想业务方真正要的是什么">
    <div className="pen25"><Icon name="user" /><b>合规部负责人</b><p>“助手必须永远不出错，这是监管的要求。”</p></div>
  </CheckPage>
);

/* ───────────── adr ───────────── */

const ADR25: Line25[] = [
  { t: "背景：合规部希望员工用一句话查到内部制度。", kind: "缺约束", rows: ["做这个决定的约束：时间、规模、合规要求。", "只有目的。银行的数据驻留要求、上线时间，一条没写。"] },
  { t: "选项：A，云厂商的托管部署。B，自建在行内机房。", kind: "没选的没写理由", rows: ["每个选项是什么，没选的为什么不选。", "B 为什么没选，一个字没写。半年后有人问，只能把会议重开一遍。"] },
  { t: "决定：选 A。", kind: "合格", rows: ["选了哪个，在什么条件下成立。", "选了 A，写得清楚，这一块没毛病。"] },
  { t: "取舍：上线快，月费低。", kind: "只写了好处", rows: ["为了这些好处，放弃了什么。", "写的是好处。代价没写，比如数据存放的位置，不再完全由行内掌握。"] },
  { t: "剩余风险：模型不会泄露员工的个人信息。", kind: "变成了一句保证", rows: ["做完所有控制以后，还剩什么，谁在盯着。", "这是一句保证，不是风险。后面单独看怎么改。"] }
];
const AdrSlide = () => (
  <DocPage id="adr" eyebrow="讲解 · 决策记录 ADR" title="一份 ADR 的五块" name="ADR · 合规问答助手的部署方式" labels={["该写什么", "这份里"]} lines={ADR25}
    plan={[[-1, 0], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3]]} />
);

/* ───────────── chairs ───────────── */

const CHAIR25: { id: string; icon: IconName; who: string; ask: string; miss: string; here?: boolean }[] = [
  { id: "biz", icon: "team", who: "合规部", ask: "助手要能一句话查到制度。", miss: "", here: true },
  { id: "dev", icon: "code", who: "技术", ask: "功能都够用。", miss: "", here: true },
  { id: "law", icon: "doc", who: "法务合规", ask: "员工的问题和制度文件，能不能出境？数据存在哪个地区？", miss: "上线前被审查拦下，或上线后审计才发现，只能整体迁移。" },
  { id: "sec", icon: "shield", who: "安全", ask: "助手能连到哪些内网？日志里会留下什么？", miss: "越权访问要等渗透测试才发现，上线只能延期。" },
  { id: "ops", icon: "clock", who: "运维", ask: "我们只会维护行内机房，云上出了事谁来修？", miss: "半夜出事，没有人会处理。" },
  { id: "fin", icon: "money", who: "财务", ask: "用量翻倍，预算还够吗？", miss: "月中预算用完，服务被叫停。" },
  { id: "user", icon: "user", who: "用户", ask: "分行网点网络慢的时候，答案要等多久？", miss: "员工嫌慢，没人愿意用。" }
];
const BY_STEP25 = [[], [], ["law"], ["sec", "ops"], ["fin", "user"], ["law", "sec", "ops", "fin", "user"]];
function ChairsSlide() {
  const step = useStep("chairs");
  const { isClassroom } = useLesson();
  const [came, setCame] = useState<string[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  useEffect(() => setSel(null), [step]);
  const taught = isClassroom && Number.isFinite(step) ? BY_STEP25[Math.min(step, 5)] : isClassroom ? BY_STEP25[5] : [];
  const on = (c: (typeof CHAIR25)[number]) => c.here || came.includes(c.id) || taught.includes(c.id);
  const n = CHAIR25.filter((c) => !on(c)).length;
  const shown = CHAIR25.find((c) => c.id === (sel ?? taught.at(-1) ?? (came.at(-1) ?? "")));
  return (
    <Frame slideId="chairs" eyebrow="讲解 · ADR 漏了谁" title="这个决定会碰到谁？数椅子" compact>
      <div className="chairs25">{CHAIR25.map((c) => { const o = on(c); return <button key={c.id} type="button" aria-pressed={o} className={o ? (c.here ? "here" : "came") : "empty"} onClick={() => { setSel(c.id); if (!c.here) setCame((x) => (x.includes(c.id) ? x : [...x, c.id])); }}><Icon name={c.icon} /><b>{c.who}</b><small>{o ? (c.here ? "已经在桌上" : "已入座") : "空椅子，点一下"}</small></button>; })}</div>
      <div className="seat25" aria-live="polite">{shown && !shown.here ? <div className="rise" key={shown.id}><p><small>{shown.who}会问</small><b>{shown.ask}</b></p><p><small>漏了他</small><b>{shown.miss}</b></p></div> : <p className="hint25">点一把空椅子，听他会问什么</p>}</div>
      <p className="foot-line" aria-live="polite">{n ? `还有 ${n} 把椅子空着` : "每个人的要求，都写进 ADR"}</p>
    </Frame>
  );
}

/* ───────────── claim ───────────── */

const AFTER25 = [{ k: "用了什么控制", tone: "mint", icon: "gate", v: "检索结果进入模型之前，工具层先去掉身份证号、手机号等个人字段；输出再检测一遍，命中就拦截。格式用结构化输出约束，程序校验不过就重试，再不过转人工。" },
  { k: "剩下什么风险", tone: "sunshine", icon: "eye", v: "员工自己写进问题里的个人信息，和检测规则没覆盖的写法，仍可能出现在回答里；格式校验偶尔会失败。" },
  { k: "怎么监控", tone: "sky", icon: "chart", v: "每周抽查 50 条回答，由安全组复核，发现一条就补规则并记录；格式校验失败率每天看，超过商定的线就报警。" }];
function ClaimSlide() {
  const step = useStep("claim");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const w = mine ?? (isClassroom && step >= 2 ? 1 : 0);
  return (
    <Frame slideId="claim" eyebrow="讲解 · 夸大模型" title="同一块，改前改后" compact>
      <Pills label="哪种写法" value={w} onPick={setMine} options={[{ id: 0, text: "改前" }, { id: 1, text: "改后" }]} />
      {w === 0 ? <div className="chest25 rise"><small>剩余风险</small><p>模型<mark>不会</mark>泄露员工的个人信息，也会<mark>始终</mark>按规定的格式输出。</p><span>凭什么？出了事，谁担着？</span></div>
        : <div className="three proof25">{AFTER25.map((c, i) => <div key={c.k} className={`tone-${c.tone} ${i === 0 ? show(step, 3) : show(step, 4)} ${w ? "rise" : ""}`}><Icon name={c.icon} /><small>{c.k}</small><p>{c.v}</p></div>)}</div>}
      <p className={`foot-line ${show(step, 5)}`}>写查得到的事，别写它的人品</p>
    </Frame>
  );
}

const Check2Slide = () => (
  <CheckPage slideId="check2" title="财务问：预算够吗？" practiceId="budget"
    question={inLang("财务总监问：用量翻倍，预算还够吗？ADR 里没写。怎么补最合适？", "Finance asks: if usage doubles, is the budget enough? The ADR is silent. What is the best fix?")}
    options={[
      { label: inLang("回他：预算是财务自己的事", "Reply that budget is finance's own business"), outcome: "wrong:skip" },
      { label: inLang("把月费数字加粗，放到文档最前面", "Bold the monthly cost and move it to the top"), outcome: "wrong:bold" },
      { label: inLang("在取舍里补：翻倍时的费用，超了预算怎么办", "Add to the trade-offs: the cost at double usage and what happens if the budget is exceeded"), outcome: "correct" }
    ]}
    rightNote="财务的约束，要写进取舍" retryNote="哪个选项真的回答了他的问题？">
    <div className="pen25"><Icon name="money" /><b>财务总监</b><p>“用量翻倍，预算还够吗？”</p></div>
  </CheckPage>
);

/* ───────────── handoff ───────────── */

const PKG25: Line25[] = [
  { t: "系统架构图，见第 2 页。", ok: "架构图要有，可半夜出故障时，它不会告诉你先做什么。" },
  { t: "功能清单：问答、出处链接、反馈按钮。", ok: "功能清单要有，可它回答的是系统能做什么，不是坏了怎么办。" },
  { t: "模型：使用当前最新的 Claude 模型。", kind: "缺依赖 · 模型版本", rows: ["没人知道用的是哪一版。官方给每个模型标了状态和退役日期，退役以后请求直接报 404 错误。", "写清具体模型名，它的退役日期，谁收通知（共用邮箱），怎么迁移；迁移前用 300 道固定题重测。"] },
  { t: "密钥：已配置在环境变量里。", kind: "缺依赖 · 密钥", rows: ["几把，各管什么，哪天到期，谁能换，都不知道。过期那天，所有工具调用一起失败。", "一张密钥清单：用途、到期日、值班渠道、轮换步骤、换完怎么验证。"] },
  { t: "额度：默认额度足够使用。", kind: "缺假设 · 额度", rows: ["够到多少流量？涨到多少要申请？找谁申请？一个数字也没有。", "写明按多少请求量设计，额度是多少，到几成报警，谁负责申请。"] },
  { t: "运维手册：待补充。", kind: "缺 runbook", rows: ["出事时没有可照做的步骤，只能打电话问人。", "每种常见故障写四件事：看见什么，先查什么，做什么，什么时候叫人。"] },
  { t: "有问题请联系项目负责人小周。", kind: "联系人是个人", rows: ["小周下个月调走，之后每次出事，都是打给一个不在的人。", "写成值班渠道：合规助手值班群，值班表，升级路径。"] }
];
const HandoffSlide = () => (
  <DocPage id="handoff" eyebrow="老师演示 · 交接包" title="半夜三点，缺什么？" name="交接包 · 目录和要点" labels={["半夜会怎样", "补成这样"]} lines={PKG25} tone="night"
    plan={[[-1, 0], [4, 3], [2, 2], [2, 2], [2, 3], [3, 3]]} />
);

/* ───────────── drills ───────────── */

type Card25 = { k: string; icon: IconName; say: string; fixed: string; state: "ok" | "luck" | "miss" | "lock" };
function DrillPage({ id, title, at, alert, cards, stuck, stuckAt, patchAt }: { id: string; title: string; at: string; alert: string; cards: Card25[]; stuck: number; stuckAt: number; patchAt: number }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const fixed = mine ?? (isClassroom && step >= patchAt);
  return (
    <Frame slideId={id} eyebrow="老师演示 · 半夜演练" title={title} tone="night" compact>
      <div className="alert25"><b>{at}</b><span>{alert}</span></div>
      <div className={`four drill25 ${show(step, 1)}`}>{cards.map((c, i) => {
        const st = fixed ? "done" : c.state;
        return <div key={c.k} className={`card25 ${st} ${!fixed && i === stuck && step >= stuckAt ? "stuck" : ""}`}><small><Icon name={c.icon} />{c.k}</small><p key={String(fixed)} className={fixed ? "pop" : ""}>{fixed ? c.fixed : c.state === "lock" ? "走不到这一步" : c.say}</p></div>;
      })}</div>
      <div className="bar"><p aria-live="polite">{fixed ? "补齐以后，四步都走得通" : `照着原来那包，走到「${cards[stuck].k}」就停了`}</p><button type="button" className="run-btn" onClick={() => setMine(!fixed)}>{fixed ? "换回原来那包" : "补齐再走一遍"}</button></div>
    </Frame>
  );
}

const Drill1Slide = () => (
  <DrillPage id="drill1" title="三点零二分：限流报错刷屏" at="03:02" alert="模型接口大量返回 429，速率限制" stuck={1} stuckAt={2} patchAt={3}
    cards={[
      { k: "看见什么", icon: "bolt", state: "ok", say: "告警自己写着：429，速率限制。", fixed: "429，错误类型是速率限制，响应里带着建议等待的秒数。" },
      { k: "先查什么", icon: "search", state: "miss", say: "包里没写：流量面板在哪，额度是多少，同组织还有谁在用。", fixed: "看流量面板，对比昨天同一时刻；查额度和同组织的项目；错误里注明涨得太快，就是用量涨得太快。" },
      { k: "做什么", icon: "tool", state: "lock", say: "", fixed: "按等待秒数退避重试；先停夜间批量任务；不紧急的提问先返回合规手册链接。" },
      { k: "什么时候叫人", icon: "user", state: "lock", say: "", fixed: "降级开着，15 分钟还没恢复，叫平台值班，申请提高额度。" }
    ]} />
);
const Drill2Slide = () => (
  <DrillPage id="drill2" title="三点四十：回答突然变差" at="03:40" alert="合规部反馈：同样的问题，今天的回答变差了" stuck={2} stuckAt={3} patchAt={4}
    cards={[
      { k: "看见什么", icon: "chat", state: "ok", say: "员工反馈：回答变差，有的没有出处。", fixed: "员工反馈回答变差，有的没有出处；先确认不是个别问题。" },
      { k: "先查什么", icon: "search", state: "luck", say: "碰巧：值班群里有人记得，上周三改过提示词。", fixed: "看变更记录：提示词，索引和文件，模型版本；用 300 道固定题重跑；看检索回来的片段相不相关。" },
      { k: "做什么", icon: "tool", state: "miss", say: "提示词直接改在页面上，没有旧版本，也没写怎么退。", fixed: "按回滚步骤退回上一版提示词或索引，再用 300 道题验证；金额线问题先转人工。" },
      { k: "什么时候叫人", icon: "user", state: "lock", say: "", fixed: "退回后答对率没恢复，或金额线回答出错，叫合规部值班同事和负责提示词的同事。" }
    ]} />
);
const Drill3Slide = () => (
  <DrillPage id="drill3" title="四点十五：工具全部连不上" at="04:15" alert="所有工具调用失败，错误 401" stuck={3} stuckAt={3} patchAt={4}
    cards={[
      { k: "看见什么", icon: "key", state: "ok", say: "401：密钥格式不对，被撤销，或已过期。", fixed: "401：密钥格式不对、被撤销或已过期；先看是哪一把。" },
      { k: "先查什么", icon: "search", state: "luck", say: "碰巧：服务日志里写着，是检索服务那把。", fixed: "看密钥清单：哪一把，哪天到期；对照服务日志确认。" },
      { k: "做什么", icon: "tool", state: "luck", say: "没有步骤，凭经验摸索，勉强走完。", fixed: "生成新密钥，写进密钥管理系统，让服务重新读取，再试一次调用。" },
      { k: "什么时候叫人", icon: "user", state: "miss", say: "联系人是已经调走的小周，电话打不通，没有值班渠道。", fixed: "安全组值班渠道批准轮换，清单里写着谁能批。" }
    ]} />
);

/* ───────────── runbook ───────────── */

const RUN25: { k: string; tone: string; icon: IconName; good: string; thin: string }[] = [
  { k: "看见什么", tone: "coral", icon: "eye", good: "告警：模型接口 429 超过阈值；面板：每分钟请求数。", thin: "告警响了。" },
  { k: "先查什么", tone: "sky", icon: "search", good: "先看流量，再看同组织的项目，最后看错误里有没有注明涨得太快。", thin: "排查原因。" },
  { k: "做什么", tone: "mint", icon: "tool", good: "按等待秒数退避重试；停夜间批量任务；打开降级页；用查询确认恢复。", thin: "处理问题。" },
  { k: "什么时候叫人", tone: "sunshine", icon: "user", good: "降级开着 15 分钟没恢复，叫平台值班群。", thin: "必要时联系相关人员。" }
];
function RunbookSlide() {
  const step = useStep("runbook");
  const { isClassroom } = useLesson();
  const [thin, setThin] = useState<number[]>([]);
  const [chan, setChan] = useState<boolean | null>(null);
  const ch = chan ?? (isClassroom && step >= 5);
  return (
    <Frame slideId="runbook" eyebrow="讲解 · runbook 和联系人" title="每种故障，写四件事" compact>
      <div className={`four run25 ${show(step, 1)}`}>{RUN25.map((r, i) => { const t = thin.includes(i); return <button key={r.k} type="button" aria-pressed={t} className={`tile tone-${r.tone} ${t ? "thin" : ""}`} onClick={() => setThin((x) => (x.includes(i) ? x.filter((y) => y !== i) : [...x, i]))}><Icon name={r.icon} /><b>{r.k}</b><p key={String(t)} className="pop">{t ? r.thin : r.good}</p><small>{t ? "这样写，半夜没法用" : "点一下，看太省的写法"}</small></button>; })}</div>
      <div className={`contact25 ${ch ? "chan" : ""} ${show(step, 4)}`}><div><small>联系人这样写</small><p key={String(ch)} className="pop">{ch ? "合规助手值班群，值班表和升级路径写在旁边；15 分钟无人响应，升级到部门负责人。" : "有问题请联系项目负责人小周。"}</p></div><button type="button" className="run-btn" onClick={() => setChan(!ch)}>{ch ? "换回写人名" : "改成值班渠道"}</button></div>
    </Frame>
  );
}

/* ───────────── stale ───────────── */

const DOCS25 = ["SLA", "ADR", "交接包"];
const CHANGE25: { name: string; fix: (string | null)[] }[] = [
  { name: "换了模型版本", fix: ["用 300 道题重测，答对率可能要改", "补记为什么换，取舍是什么", "版本，退役日期，迁移步骤"] },
  { name: "换了检索服务", fix: ["可用性的算式要重算", "补记新的决定和取舍", "依赖清单，runbook 先查什么"] },
  { name: "改了降级方案", fix: ["降级后的承诺要重写", null, "runbook 里的步骤"] },
  { name: "大改了提示词", fix: ["重测答对率", null, "版本记录，回滚步骤"] },
  { name: "轮换密钥，换了值班的人", fix: [null, null, "密钥清单，值班表"] }
];
function StaleSlide() {
  const step = useStep("stale");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const i = mine ?? (isClassroom ? (step >= 2 ? 1 : step >= 1 ? 0 : -1) : 0);
  const c = CHANGE25[i];
  return (
    <Frame slideId="stale" eyebrow="讲解 · 文档会过期" title="改了系统，也要改纸" compact>
      <div className="two stale25">
        <div className="chg25" role="group" aria-label="哪种改动">{CHANGE25.map((x, k) => <button key={x.name} type="button" aria-pressed={k === i} className={k === i ? "on" : ""} onClick={() => setMine(k)}>{x.name}</button>)}</div>
        <div className="docs25">{DOCS25.map((d, k) => { const f = c?.fix[k]; return <div key={d} className={f ? "lit" : ""}><b>{d}</b><p key={`${i}${k}`} className={f ? "pop" : ""}>{c ? (f ?? "这次可以不动") : "点一种改动"}</p></div>; })}</div>
      </div>
      <p className={`foot-line ${show(step, 3)}`}>合入之前问一句：对应的文档改了吗？</p>
    </Frame>
  );
}

/* ───────────── exam reading ───────────── */

const READ25: { k: string; tone: string; icon: IconName; look: string }[] = [
  { k: "需求 / SLA", tone: "coral", icon: "doc", look: "绝对的词，高过依赖的可用性，互相冲突，没写怎么量" },
  { k: "ADR", tone: "sky", icon: "flag", look: "漏了谁的约束，没选的路，对模型行为的保证" },
  { k: "交接包", tone: "mint", icon: "box", look: "假设，依赖，runbook，回滚，值班渠道" }
];
const OPT25 = [
  { t: ["Add screenshots of the vendor's dashboard", "加上厂商控制台的截图"], why: "截图让文档更好看，可安全团队的约束仍然没写。没有补上任何缺口。" },
  { t: ["Expand the feature comparison by two more pages", "把功能对比再加两页"], why: "更长不等于更完整。功能对比本来就不缺，缺的是被漏掉的人。" },
  { t: ["Add the security constraint, how access is limited, and the remaining risk", "补上安全的约束，访问怎么限制，剩下什么风险"], why: "对。补的是被漏掉的干系人，还写了控制和剩余风险。", right: true },
  { t: ["Move the ADR into a more modern template", "把 ADR 换进更新的模板"], why: "换模板只改了外观，内容的缺口原样还在。" }
];
function ExamSlide() {
  const step = useStep("exam");
  const [seen, setSeen] = useState<number[]>([]);
  return (
    <Frame slideId="exam" eyebrow="讲解 · 考场" title="先认文档，再找缺口" compact>
      <div className={`three read25 ${show(step, 1)}`}>{READ25.map((r, i) => <div key={r.k} className={`tone-${r.tone} ${show(step, i === 0 ? 1 : 2)}`}><Icon name={r.icon} /><b>{r.k}</b><p>{r.look}</p></div>)}</div>
      <div className={`stem25 ${show(step, 3)}`}>
        <p className="q25">An ADR recommends a vendor and lists only its benefits. Security says the assistant can reach internal systems, and the ADR never mentions it. Which change helps most?</p><p className="qz25">一份 ADR 推荐了一家厂商，只写了好处。安全团队说助手能连到内部系统，ADR 一个字没提。哪个改动最有用？</p>
        <div className="opts25">{OPT25.map((o, i) => <button key={o.t[0]} type="button" aria-pressed={seen.includes(i)} className={seen.includes(i) ? (o.right ? "right" : "wrong") : ""} onClick={() => setSeen((s) => (s.includes(i) ? s : [...s, i]))}><b>{o.t[0]}</b><small>{o.t[1]}</small>{seen.includes(i) && <span className="pop">{o.why}</span>}</button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

type Fix25 = { t: string; fix: [string, string]; right: 0 | 1; yes: string; no: string };
type Doc25 = { name: string; icon: IconName; lines: { t: string; f?: Fix25 }[] };
const DOC25: Doc25[] = [
  { name: "需求", icon: "doc", lines: [{ t: "推荐 5 件商品，两秒内出来" },
    { t: "保证每个人都喜欢推荐结果", f: { t: "", fix: ["点击率比现在高一成，跑四周对比", "保证大部分人都喜欢"], right: 0, yes: "有目标，有量法，四周后能对账。", no: "“大部分”没说是多少，谁来量，仍然没法对账。" } },
    { t: "下架商品不再推荐" },
    { t: "系统全年不停机", f: { t: "", fix: ["系统基本不停机", "推荐挂了就显示热销榜，可用性按依赖算"], right: 1, yes: "承诺不超过依赖，推荐挂了还有热销榜接住。", no: "“基本”量不出来，也没说推荐挂了怎么办。" } }] },
  { name: "决策记录", icon: "flag", lines: [{ t: "没选方案二，因为要多养一套数据库" },
    { t: "只和技术、产品两个组对过", f: { t: "", fix: ["补上法务和运维的要求，写明取舍", "再和技术组对一遍"], right: 0, yes: "漏掉的人补上了，取舍也写下来。", no: "再对技术组，漏掉的人还是没来。" } },
    { t: "模型不会推荐违禁品", f: { t: "", fix: ["模型很少推荐违禁品", "上架名单先过滤，漏网的每天抽查"], right: 1, yes: "写了控制，也写了监控，剩下的风险有人盯。", no: "“很少”还是对模型行为的判断，没有控制，也没有监控。" } },
    { t: "每月费用估在 ¥18,000，附算法" }] },
  { name: "交接包", icon: "box", lines: [{ t: "架构图、接口清单在附录" },
    { t: "有问题找小林（他下月调走）", f: { t: "", fix: ["写上小林的新电话", "常见故障照这张表处理，值班群常年有人"], right: 1, yes: "步骤写在纸上，渠道不随人走。", no: "人调走，电话迟早失效，值班的人也不好半夜打给别的部门。" } },
    { t: "改动记录放在仓库，谁都能查" },
    { t: "用的是最新的模型", f: { t: "", fix: ["写明版本号、下线日期、怎么换", "模型会自动变好，不用管"], right: 0, yes: "到了下线日期，知道怎么换。", no: "模型有下线日期，下线以后请求会失败，不会自动变好。" } }] }
];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("three-docs");
  const [d, setD] = useState(0);
  const [marks, setMarks] = useState<string[]>([]);
  const [found, setFound] = useState<number[]>([]);
  const [cure, setCure] = useState<Record<string, number>>({});
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const doc = DOC25[d];
  const k = (a: number, b: number) => `${a}.${b}`;
  const holes = (x: number) => DOC25[x].lines.map((l, i) => ({ l, i })).filter(({ l }) => l.f);
  const fixed = (x: number) => done || (found.includes(x) && holes(x).every(({ l, i }) => cure[k(x, i)] === l.f!.right));
  const open = done || found.includes(d);
  const check = () => {
    const mine = doc.lines.map((l, i) => ({ l, i })).filter(({ i }) => marks.includes(k(d, i)));
    if (!mine.length) return submit("other");
    if (mine.some(({ l }) => !l.f)) { setNote("有一句其实没问题：它量得出来，也做得到"); return submit("wrong:extra"); }
    if (mine.length < 2) { setNote("还差一个，每份里有两处"); return submit("wrong:miss"); }
    setNote(""); setFound([...found, d]);
  };
  const mend = () => {
    const hs = holes(d);
    if (hs.some(({ i }) => cure[k(d, i)] === undefined)) return submit("other");
    const bad = hs.find(({ l, i }) => cure[k(d, i)] !== l.f!.right);
    if (bad) { setNote(bad.l.f!.no); return submit("wrong:fix"); }
    setNote("");
    const next = DOC25.findIndex((_, x) => x !== d && !fixed(x));
    if (next < 0) submit("correct"); else setD(next);
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title={open ? "换一句更好的" : "圈出两句，将来会出事的"} compact>
      <Pills label="哪一份" value={d} onPick={(x) => { setD(x); setNote(""); }} options={DOC25.map((x, i) => ({ id: i, text: x.name, state: fixed(i) && i !== d ? "yes" : "" }))} />
      <div className="doc25" key={d}>{doc.lines.map((l, i) => { const id = k(d, i), m = marks.includes(id); const v = done ? l.f?.right : cure[id];
        return open && l.f ? <div key={l.t} className={`mend ${fixed(d) ? "ok" : ""}`}><s>{l.t}</s><div className="two">{l.f.fix.map((f, n) => (done && n !== l.f!.right) ? null : <button key={f} type="button" disabled={done} aria-pressed={v === n} className={v === n ? "on" : ""} onClick={() => { setNote(""); setCure((c) => ({ ...c, [id]: n })); }}>{f}</button>)}{done && <small className="yes25">{l.f.yes}</small>}</div></div>
          : <button key={l.t} type="button" disabled={open} aria-pressed={m} className={`line ${m && !open ? "mark" : ""}`} onClick={() => { setNote(""); setMarks((x) => (m ? x.filter((y) => y !== id) : [...x, id])); }}>{l.t}</button>; })}</div>
      <div className="bar">{done ? <p className="done-line pop">三张纸，六个缺口，都排掉了</p> : note ? <p className="retry-line">{note}</p> : <p>{open ? "两处都挑一句换上去" : `圈了 ${doc.lines.filter((_, i) => marks.includes(k(d, i))).length} / 2`}</p>}{!done && <button type="button" className="run-btn" onClick={open ? mend : check}>{open ? "就这么改" : "对一下"}</button>}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="签字之前，先找那句话" today="翻出你手上的一份需求，圈出里面绝对的词"
    cards={[{ tone: "coral", name: "需求", text: "绝对的词，改成量得出来的目标", icon: "doc" }, { tone: "sky", name: "决策", text: "数椅子，写代价，别吹", icon: "team" }, { tone: "sunshine", name: "交接包", text: "半夜三点，也翻得到答案", icon: "clock" }]}
    links={[{ href: "https://academy.claude.com/courses/ai-native-sdlc-playbook/requirements-and-design", title: "Requirements and design", note: "官方课程 · 5 分钟，不用登录" }, { href: "https://platform.claude.com/docs/en/api/rate-limits", title: "Rate limits", note: "官方文档 · 10 分钟，别承诺拿不到的吞吐量" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <CostSlide key="cost" />, <AbsSlide key="absolute" />, <ChainSlide key="chain" />, <ClashSlide key="clash" />, <TalkSlide key="talk" />, <CheckSlide key="check" />,
  <AdrSlide key="adr" />, <ChairsSlide key="chairs" />, <ClaimSlide key="claim" />, <Check2Slide key="check2" />, <HandoffSlide key="handoff" />,
  <Drill1Slide key="drill1" />, <Drill2Slide key="drill2" />, <Drill3Slide key="drill3" />, <RunbookSlide key="runbook" />, <StaleSlide key="stale" />, <ExamSlide key="exam" />,
  <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
