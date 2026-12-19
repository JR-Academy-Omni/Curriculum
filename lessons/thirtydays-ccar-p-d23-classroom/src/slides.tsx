import { useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, Slide, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 23 · 风险排序. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WelcomeSlide = () => (
  <Cover title={<>三十条风险，<br />先修哪五条？</>} lead="下课的时候，给你一张全是“高”的清单，你能排出先后，还说得出理由。" chips={["四个地方", "医院的清单"]}
    orbit={[{ text: "谁碰得到？" }, { text: "会怎样？" }, { text: "配额" }, { text: "供应链" }, { text: "收得回吗" }, { text: "多贵？" }]}>
    <div className="hero23">{["高", "高", "高", "高", "？", "高", "高", "高", "高"].map((x, i) => <b key={i} className={x === "？" ? "q" : ""}>{x}</b>)}</div></Cover>
);

/* ───────────── allhigh ───────────── */

const WALL23: { t: string; who?: string; then?: string }[] = [{ t: "答错营业时间" }, { t: "查到别家数据", who: "所有客户", then: "数据泄露" }, { t: "周报漏了一句" }, { t: "语气太生硬" }, { t: "上传文件能触发退款", who: "任何人", then: "钱出去了" }, { t: "报表没对齐" }, { t: "后台答案过时" }, { t: "一家用光大家的配额", who: "所有客户", then: "全部停机" }, { t: "图标有点糊" }];
function AllHighSlide() {
  const step = useStep("allhigh");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const open = mine ?? (isClassroom ? step >= 2 : true);
  return (
    <Frame slideId="allhigh" eyebrow="讲解 · 全是高" title={open ? "加两列，自己浮上来" : "全是高，就是没排"} compact>
      <div className={`wall23 ${open ? "open" : ""}`}>{WALL23.map((w) => <div key={w.t} className={open ? (w.who ? "up" : "down") : ""}><b>{w.t}</b>{!open ? <em>高</em> : w.who ? <span className="pop">{w.who}，{w.then}</span> : <span>碰到了，也不要紧</span>}</div>)}</div>
      <div className="bar"><p aria-live="polite">{open ? "九条里，真正急的是三条" : "这季度只修得了几条，你修哪条？"}</p><button type="button" className="run-btn" onClick={() => setMine(!open)}>{open ? "换回全是高" : "加上两列"}</button></div>
    </Frame>
  );
}

/* ───────────── reach ───────────── */

const WHO23 = ["5 个管理员", "所有客户", "任何人"], THEN23 = ["答错一句话", "看到别人的数据", "把钱转走"];
function ReachSlide() {
  const step = useStep("reach");
  const { isClassroom } = useLesson();
  const [who, setWho] = useState<number | null>(null);
  const [then, setThen] = useState<number | null>(null);
  const w = who ?? (isClassroom && step < 2 ? (step >= 1 ? 2 : 0) : 2), t = then ?? (isClassroom && step < 1 ? 0 : 2);
  const s = w + t;
  return (
    <Frame slideId="reach" eyebrow="讲解 · 暴露程度" title="谁碰得到？碰到会怎样？">
      <div className="reach23"><div><p className="ask23">谁碰得到</p><Pills label="谁碰得到" value={w} onPick={setWho} options={WHO23.map((x, i) => ({ id: i, text: x }))} /><p className="ask23">碰到会怎样</p><Pills label="碰到会怎样" value={t} onPick={setThen} options={THEN23.map((x, i) => ({ id: i, text: x }))} />
        <p key={s} className={`say23 pop l${s}`} aria-live="polite">{["记下来就行", "排进下个月", "这周要看", "今天就动手", "今晚别睡了"][s]}</p></div>
        <div className="heat23" aria-hidden>{[2, 1, 0].flatMap((r) => [0, 1, 2].map((c) => <i key={`${r}${c}`} className={`l${r + c} ${r === t && c === w ? "here" : ""}`} />))}<small className="x">碰得到的人越来越多 →</small></div></div>
    </Frame>
  );
}

/* ───────────── four ───────────── */

const FOUR23: { tone: string; icon: IconName; name: string; also: string; ask: string; eg: string }[] = [
  { tone: "coral", icon: "gate", name: "门口", also: "攻击面", ask: "谁能送东西进来？门后面连着什么？", eg: "任何人能传文件，后面连着退款" }, { tone: "sunshine", icon: "eye", name: "自己出错", also: "失败模式", ask: "错了，有人知道吗？", eg: "subagent 失败了，报告里一个字没提" },
  { tone: "sky", icon: "bolt", name: "油箱", also: "token 与配额耗尽", ask: "谁能把它烧光？", eg: "一个请求打转，全公司用不了" }, { tone: "bubblegum", icon: "box", name: "借来的零件", also: "依赖与供应链", ask: "它变了，你会知道吗？", eg: "第三方 server 半夜多了个写工具" }
];
function FourSlide() {
  const step = useStep("four");
  const [i, setI] = useFocus(step, Math.min(at(step, 0), 3));
  const f = FOUR23[i];
  return (
    <Frame slideId="four" eyebrow="讲解 · 四类风险" title="四个地方，挨个找一遍">
      <div className="four tabs23">{FOUR23.map((x, k) => <button key={x.name} type="button" aria-pressed={k === i} className={`tone-${x.tone} ${k === i ? "on" : ""}`} onClick={() => setI(k)}><Icon name={x.icon} /><b>{x.name}</b><small>{x.also}</small></button>)}</div>
      <div key={i} className={`find23 tone-${f.tone} rise`}><p>{f.ask}</p><span>{f.eg}</span></div>
    </Frame>
  );
}

/* ───────────── quota ───────────── */

const TEN23 = ["甲", "乙", "丙", "丁"];
function QuotaSlide() {
  const step = useStep("quota");
  const { isClassroom } = useLesson();
  const [cap, setCap] = useState<boolean | null>(null);
  const [spin, setSpin] = useState<number | null>(null);
  const c = cap ?? (isClassroom ? step >= 3 : false);
  const n = spin ?? (isClassroom ? (step === 0 ? 0 : step === 1 ? 2 : 4) : 4);
  const used = c ? Math.min(n * 25, 25) : n * 25, left = 100 - (c ? 0 : used);
  return (
    <Frame slideId="quota" eyebrow="讲解 · 配额耗尽" title="乙在打转，丙丁也遭殃" tone="night">
      <Pills label="怎么分" value={c ? 1 : 0} onPick={(v) => { setCap(v === 1); setSpin(0); }} options={[{ id: 0, text: "共用一桶，没上限" }, { id: 1, text: "每家一份，转几圈就停" }]} />
      <div className="tank23">{c ? <div className="cups23">{TEN23.map((t, i) => <div key={t}><i style={{ height: `${i === 1 ? 100 - used * 4 : 100}%` }} /><b>{t}</b></div>)}</div> : <div className="pool23"><i style={{ height: `${left}%` }} /><b>还剩 {left}%</b></div>}
        <div className="users23">{TEN23.map((t, i) => { const dead = c ? i === 1 && n > 0 : left === 0; return <p key={t} className={i === 1 && n > 0 && !dead ? "loop" : dead ? "dead" : ""}><b>{t}</b><span>{i === 1 ? (n === 0 ? "正常提问" : c ? "转到上限，停了" : dead ? "打转，停不下来" : `转了 ${n * 50} 圈`) : dead ? "用不了了" : "正常使用"}</span></p>; })}</div></div>
      <div className="bar"><p aria-live="polite">{c ? (n ? "它只喝光了自己那一份" : "现在再让它转转看") : left === 0 ? "没做错事的人，也停了" : "桶是大家的，谁都能喝"}</p><button type="button" className="run-btn" disabled={n >= 4} onClick={() => setSpin(n + 1)}>让乙再转 50 圈</button></div>
    </Frame>
  );
}

/* ───────────── gut ───────────── */

const GUT23 = [{ t: "AI 答错一句话", feel: 95, real: 22 }, { t: "语气不够热情", feel: 78, real: 8 }, { t: "第三方自己更新", feel: 34, real: 74 }, { t: "配额没有上限", feel: 22, real: 82 }, { t: "客户数据没隔开", feel: 14, real: 98 }];
function GutSlide() {
  const step = useStep("gut");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const real = mine ?? (isClassroom ? step >= 1 : true);
  const order = [...GUT23].sort((a, b) => (real ? b.real - a.real : b.feel - a.feel)).map((x) => x.t);
  return (
    <Frame slideId="gut" eyebrow="讲解 · 高估和低估" title={real ? "安静的，浮上来了" : "显眼的，总排第一"} compact>
      <Pills label="怎么排" value={real ? 1 : 0} onPick={(v) => setMine(v === 1)} options={[{ id: 0, text: "凭感觉排" }, { id: 1, text: "按那两句话排" }]} />
      <div className="gut23" data-clip>{GUT23.map((g) => { const r = order.indexOf(g.t); const quiet = g.real > g.feel; return <div key={g.t} style={{ transform: `translateY(${r * 100}%)` }}><p className={quiet ? "quiet" : "loud"}><b>{r + 1}</b><span>{g.t}</span><i style={{ width: `${(real ? g.real : g.feel) * 0.42}%` }} /></p></div>; })}</div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="明天只修一条" practiceId="first-one"
    question={inLang("修哪条？", "You can fix only one risk tomorrow. Which one?")}
    options={[
      { label: inLang("后台助手的答案过时，5 个管理员在用", "Outdated answers in a tool five admins use"), outcome: "wrong:old" },
      { label: inLang("公开客服能读上传的文件，还能退款", "A public agent reads uploads and can refund"), outcome: "correct" },
      { label: inLang("首页的推荐语，格式偶尔会乱", "Home page blurbs are sometimes misformatted"), outcome: "wrong:many" }
    ]}
    rightNote="对，门开着，钱在门后面" retryNote="碰到它，最坏会怎样？">
    <div className="ask2-23"><p><Icon name="team" />谁碰得到？</p><p><Icon name="bolt" />碰到会怎样？</p></div>
  </CheckPage>
);

/* ───────────── undo ───────────── */

const DAYS23 = [0, 1, 7, 30];
function UndoSlide() {
  const step = useStep("undo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const i = mine ?? (isClassroom && step < 3 ? 0 : 3);
  const out = [["全部客户用不了", "停"], ["恢复了，在补单", "好"], ["没人再提了", "好"], ["没人再提了", "好"]][i], leak = [["3 份合同发到外面", "漏"], ["对方已经下载", "漏"], ["被转发了 12 次", "漏"], ["还在外面，收不回来", "漏"]][i];
  return (
    <Frame slideId="undo" eyebrow="老师演示" title="停机和泄露，谁排前面？" compact>
      <p className={`first23 ${show(step, 1)}`}><b>1</b>租户编号由模型来填，可能查到别家的数据</p>
      <div className="two undo23"><div key={`o${i}`} className={out[1] === "停" ? "bad" : "ok"}><small>共用配额被烧光</small><Icon name={out[1] === "停" ? "cross" : "check"} /><b>{out[0]}</b></div><div className="bad"><small>文件能发到任意地址</small><Icon name="cross" /><b>{leak[0]}</b></div></div>
      <Slide label={i === 0 ? "出事当天" : `${DAYS23[i]} 天以后`} min={0} max={3} value={i} onChange={setMine} ends={["当天", "30 天"]} />
      <p className={`foot-line ${show(step, 4)}`}>差不多严重，先管收不回来的</p>
    </Frame>
  );
}

/* ───────────── cost ───────────── */

const COST23 = [{ t: "邮件只许发给订单上的人", hot: true, cheap: true, d: "半天" }, { t: "给每家分配额", hot: true, cheap: true, d: "两天" }, { t: "重做租户隔离", hot: true, cheap: false, d: "两个月" }, { t: "把周报格式理一理", hot: false, cheap: true, d: "一小时" }, { t: "换一套报表系统", hot: false, cheap: false, d: "三个月" }];
const CELL23 = [{ hot: true, cheap: true, name: "今天就修", tone: "coral" }, { hot: true, cheap: false, name: "排上日子", tone: "sunshine" }, { hot: false, cheap: true, name: "顺手再说", tone: "mint" }, { hot: false, cheap: false, name: "记下来，定期看", tone: "sky" }];
function CostSlide() {
  const step = useStep("cost");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const on = mine ?? (isClassroom ? (step < 1 ? [] : [0, 1, 2, 3, 4]) : [0, 1, 2, 3, 4]);
  return (
    <Frame slideId="cost" eyebrow="讲解 · 修复成本" title="急不急，贵不贵" compact>
      <div className="cost23"><div className="deck23">{COST23.map((c, i) => <button key={c.t} type="button" aria-pressed={on.includes(i)} className={on.includes(i) ? "on" : ""} onClick={() => setMine(on.includes(i) ? on.filter((x) => x !== i) : [...on, i])}>{c.t}<small>修它要{c.d}</small></button>)}</div>
        <div className="grid23">{CELL23.map((g) => <div key={g.name} className={`tone-${g.tone}`}><b>{g.name}</b><small>{g.hot ? "急" : "不急"}，{g.cheap ? "便宜" : "贵"}</small>{COST23.map((c, i) => on.includes(i) && c.hot === g.hot && c.cheap === g.cheap && <p key={c.t} className="pop">{c.t}</p>)}</div>)}</div></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const RISK23: { id: string; t: string; who: string; after: string; top?: { opts: [string, string, string]; ok: number } }[] = [
  { id: "style", t: "回答的语气有点生硬", who: "患者", after: "有人说：它像机器人" },
  { id: "file", t: "查病历时，病历号由模型填", who: "所有患者", after: "张阿姨看到了别人的化验单", top: { opts: ["叮嘱它别填错", "病历号从登录里取", "换个更准的模型"], ok: 1 } },
  { id: "roster", t: "排班表格式偶尔乱", who: "3 个排班员", after: "手动改了两次" },
  { id: "eval", t: "考题半年没更新", who: "开发团队", after: "补了 20 道新题" },
  { id: "dose", t: "直接告诉患者吃多少药，没人看", who: "所有患者", after: "有人照着吃，进了急诊", top: { opts: ["用药剂量转给药师回答", "提示它谨慎一点", "在页脚写上仅供参考"], ok: 0 } },
  { id: "park", t: "停车场信息过时", who: "开车来的人", after: "多绕了一圈" },
  { id: "week", t: "周报漏了小事", who: "办公室", after: "没人发现" },
  { id: "quota", t: "挂号和聊天共用配额，没上限", who: "任何人", after: "聊天打转，全院挂不了号", top: { opts: ["请大家少聊一点", "月底看看用量", "挂号单独留一份，每次对话限轮数"], ok: 2 } },
  { id: "plug", t: "翻译插件有新版，没升", who: "开发团队", after: "旧版照常用" },
  { id: "icon", t: "图标加载慢", who: "患者", after: "多等了一秒" }
];
const TOP23 = RISK23.filter((r) => r.top);
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("hospital");
  const [pick, setPick] = useState<string[]>([]);
  const [ran, setRan] = useState(false);
  const [fix, setFix] = useState(false);
  const [cure, setCure] = useState<Record<string, number>>({});
  const [soft, setSoft] = useState(false);
  const done = outcome === "correct" || revealed;
  const two = fix || done;
  const tap = (id: string) => { setRan(false); setPick((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < 3 ? [...p, id] : p)); };
  const month = () => { if (pick.length < 3) return submit("other"); setRan(true); if (TOP23.some((r) => !pick.includes(r.id))) return submit("wrong:pick"); setFix(true); };
  const heal = () => { if (TOP23.some((r) => cure[r.id] === undefined)) return submit("other"); const ok = TOP23.every((r) => cure[r.id] === r.top!.ok); setSoft(!ok); submit(ok ? "correct" : "wrong:soft"); };
  const bad = ran ? TOP23.filter((r) => !pick.includes(r.id)).length : 0;
  return (
    <Frame slideId="practice" eyebrow="你来做" title={two ? "这三条，怎么拦？" : "医院的助手，只修得了三条"} compact>
      {!two ? <div className="risks23">{RISK23.map((r) => { const on = pick.includes(r.id); const hit = ran && !on; return <button key={r.id} type="button" aria-pressed={on} className={`${on ? "on" : ""} ${hit ? (r.top ? "hit" : "mild") : ""}`} onClick={() => tap(r.id)}><b>{r.t}</b><small>{hit ? r.after : `碰得到：${r.who}`}</small></button>; })}</div>
        : <div className="cure23">{TOP23.map((r) => { const v = done ? r.top!.ok : cure[r.id]; const no = soft && !done && v !== r.top!.ok; return <div key={r.id} className={done ? "ok" : no ? "no" : ""}><b>{r.t}</b><small>不修的话：{r.after}</small><Pills label={r.t} value={v} disabled={done} onPick={(k) => { setSoft(false); setCure((c) => ({ ...c, [r.id]: k })); }} options={r.top!.opts.map((o, k) => ({ id: k, text: o }))} /></div>; })}</div>}
      <div className="bar">{done ? <p className="done-line pop">三条都拦住了，剩下七条下个月再看</p> : bad ? <p className="retry-line">这个月，出了 {bad} 件大事</p> : soft ? <p className="retry-line">标红的办法，是在跟模型商量</p> : <p>{two ? "选对了。每条配一个真拦得住的" : `选了 ${pick.length} / 3`}</p>}{!done && <button type="button" className="run-btn" onClick={two ? heal : month}>{two ? "就这么拦" : "过一个月"}</button>}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="四句话，排出先后" today="拿你项目里的三条风险，每条写一句谁碰得到，一句最坏会怎样"
    cards={[{ tone: "coral", name: "谁碰得到", text: "门口站的是五个人，还是所有人", icon: "gate" }, { tone: "sunshine", name: "会怎样", text: "差不多严重，先管收不回来的", icon: "bolt" }, { tone: "sky", name: "多贵", text: "急又便宜的，今天就修", icon: "money" }]}
    links={[{ href: "https://code.claude.com/docs/en/agent-sdk/secure-deployment", title: "Securely deploying AI agents", note: "官方文档 · 15 分钟，看 “Threat model” 和 “Security principles”" }, { href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_agent_security_review.ipynb", title: "Review your agents' sessions for security issues", note: "官方 Notebook · 20 分钟，看 “What to do with a finding”" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <AllHighSlide key="allhigh" />, <ReachSlide key="reach" />, <FourSlide key="four" />, <QuotaSlide key="quota" />, <GutSlide key="gut" />, <CheckSlide key="check" />,
  <UndoSlide key="undo" />, <CostSlide key="cost" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
