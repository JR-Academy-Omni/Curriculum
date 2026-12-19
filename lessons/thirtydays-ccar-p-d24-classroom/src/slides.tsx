import { useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, Slide, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 24 · 合规义务落到架构控制；分组结果有差异. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WelcomeSlide = () => (
  <Cover title={<>只留三十天，<br />要改几处？</>} lead="下课的时候，法务给你一句话，你能把它落到数据去过的每个地方。" chips={["五类义务", "当检查员"]}
    orbit={[{ text: "不能出境" }, { text: "trace" }, { text: "备份" }, { text: "缓存" }, { text: "谁能看？" }, { text: "留多久？" }]}>
    <div className="hero24"><p><Icon name="user" /><span>法务</span></p><b>“对话只能留 30 天。”</b><div><span>主库</span><span>trace</span><span>备份</span><span>？</span><span>？</span></div></div></Cover>
);

/* ───────────── five ───────────── */

const FIVE24: { id: string; tone: string; icon: IconName; say: string; kind: string; todo: [string, string]; from: number }[] = [
  { id: "where", tone: "sky", icon: "flag", say: "“客户数据不能出境。”", kind: "在哪儿", todo: ["选境内能用的部署方式", "存储、日志、索引、缓存都放境内"], from: 0 }, { id: "long", tone: "sunshine", icon: "clock", say: "“对话只能留 30 天。”", kind: "留多久", todo: ["每类数据定一个日子，到期自动删", "需要的话，申请零数据保留"], from: 1 },
  { id: "pii", tone: "coral", icon: "eye", say: "“身份证号别外传。”", kind: "谁能看", todo: ["进模型之前先换掉", "日志写下去之前再抹一遍"], from: 2 }, { id: "tenant", tone: "bubblegum", icon: "team", say: "“各家只能看各家的。”", kind: "谁能看", todo: ["客户编号从登录里取", "索引和缓存也按客户分开"], from: 2 },
  { id: "audit", tone: "mint", icon: "doc", say: "“出了事，要查得到。”", kind: "说得清", todo: ["记下谁、何时、动了什么、谁批的", "日志防改，只许少数人看"], from: 3 }
];
function FiveSlide() {
  const step = useStep("five");
  const [i, setI] = useFocus(step, [0, 1, 3, 4][Math.min(at(step, 0), 3)]);
  const f = FIVE24[i];
  return (
    <Frame slideId="five" eyebrow="讲解 · 五类义务" title="法务一句话，系统一个开关">
      <div className="talk24"><div className="say24" key={f.id}><Icon name="user" /><p className="quote rise">{f.say}</p></div><div className={`todo24 tone-${f.tone} rise`} key={`t${f.id}`}><small>它管的是：{f.kind}</small>{f.todo.map((t) => <p key={t}><Icon name="check" />{t}</p>)}</div></div>
      <div className="five24">{FIVE24.map((x, k) => <button key={x.id} type="button" aria-pressed={k === i} className={`tone-${x.tone} ${k === i ? "on" : ""}`} onClick={() => setI(k)}><Icon name={x.icon} /><b>{["数据驻留", "保留期", "个人信息", "租户隔离", "审计日志"][k]}</b></button>)}</div>
    </Frame>
  );
}

/* ───────────── copies ───────────── */

const COPY24: { id: string; icon: IconName; name: string; why: string; old: number }[] = [{ id: "db", icon: "db", name: "主数据库", why: "已设自动删", old: 30 }, { id: "trace", icon: "code", name: "trace", why: "调试用的", old: 999 }, { id: "eval", icon: "flag", name: "考题集", why: "导出来出题", old: 999 }, { id: "wh", icon: "chart", name: "数据仓库", why: "每周抄一份", old: 999 }, { id: "bak", icon: "box", name: "备份", why: "存 90 天", old: 90 }];
function CopiesSlide() {
  const step = useStep("copies");
  const { isClassroom } = useLesson();
  const [day, setDay] = useState<number | null>(null);
  const [fix, setFix] = useState<string[]>([]);
  const d = day ?? (isClassroom ? (step >= 2 ? 31 : 1) : 31);
  const shown = (i: number) => !isClassroom || step >= 1 || i === 0;
  const left = COPY24.filter((c, i) => shown(i) && d <= (fix.includes(c.id) ? 30 : c.old)).length;
  return (
    <Frame slideId="copies" eyebrow="讲解 · 数据的副本" title="“只留三十天”，抄了几份？">
      <div className="copies24">{COPY24.map((c, i) => { const ok = c.id === "db" || fix.includes(c.id); const here = d <= (ok ? 30 : c.old); return <button key={c.id} type="button" aria-pressed={ok} className={`${shown(i) ? "" : "hid"} ${here ? (d > 30 ? "late" : "here") : "gone"}`} onClick={() => c.id !== "db" && setFix((f) => (f.includes(c.id) ? f.filter((x) => x !== c.id) : [...f, c.id]))}><Icon name={here ? c.icon : "check"} /><b>{c.name}</b><span>{here ? "对话还在" : "删干净了"}</span><small>{ok ? "30 天自动删" : c.why}</small></button>; })}</div>
      <Slide label={`第 ${d} 天，还有 ${left} 份`} min={1} max={95} value={d} onChange={setDay} ends={["第 1 天", "第 95 天"]} />
      <p className={`foot-line ${show(step, 3)}`} aria-live="polite">{d > 30 && left === 0 ? "五个地方都做到了，这才叫只留三十天" : "点没删的地方，给它也加上自动删"}</p>
    </Frame>
  );
}

/* ───────────── bypass ───────────── */

const LAND24: { icon: IconName; name: string }[] = [{ icon: "chat", name: "客服入口" }, { icon: "cloud", name: "模型" }, { icon: "db", name: "数据库" }, { icon: "search", name: "索引" }];
function BypassSlide() {
  const step = useStep("bypass");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const w = mine ?? (isClassroom ? (step < 2 ? 0 : 1) : 1);
  const see = !isClassroom || step >= 1 || mine !== null;
  return (
    <Frame slideId="bypass" eyebrow="讲解 · 旁路" title="主路都对，旁路漏了" tone="night">
      <Pills label="怎么修" value={w} onPick={setMine} options={[{ id: 0, text: "原来的样子" }, { id: 1, text: "先脱敏再发" }, { id: 2, text: "监控搬回境内" }]} />
      <div className="border24"><div className="home24"><small>境内</small>{LAND24.map((l) => <p key={l.name}><Icon name={l.icon} />{l.name}</p>)}{w === 2 && <p className="pop ok"><Icon name="eye" />监控</p>}</div>
        <div className={`wire24 ${see ? "" : "hid"} ${w === 0 ? "bad" : ""} ${w === 2 ? "cut" : ""}`}><b key={w} className="pop">{w === 0 ? "“我叫陈晓，电话 0412…”" : w === 1 ? "“我叫 ██，电话 ██”" : "不用过境了"}</b><i aria-hidden /></div>
        <div className={`away24 ${see ? "" : "hid"}`}><small>境外</small>{w !== 2 ? <p className={w === 0 ? "bad" : ""}><Icon name="eye" />监控服务</p> : <p className="none">空的</p>}</div></div>
      <p className="foot-line" aria-live="polite">{!see ? "模型在境内，数据库也在境内" : w === 0 ? "客户的原话，跟着 trace 出去了" : w === 1 ? "出去的，只剩认不出人的记录" : "数据去过的地方，全在境内"}</p>
    </Frame>
  );
}

/* ───────────── geo ───────────── */

const KNOB24: { q: string; name: string; en: string; icon: IconName; note: string }[] = [{ q: "在哪儿算？", name: "推理地区", en: "Inference geo", icon: "cloud", note: "每次请求都能设" }, { q: "存在哪儿？", name: "工作区地区", en: "Workspace geo", icon: "db", note: "在工作区里定" }, { q: "留不留？", name: "零数据保留", en: "ZDR", icon: "clock", note: "不是每个功能都算" }];
function GeoSlide() {
  const step = useStep("geo");
  const [i, setI] = useFocus(step, [0, 0, 2, 2][Math.min(at(step, 0), 3)]);
  return (
    <Frame slideId="geo" eyebrow="讲解 · 三个旋钮" title="问的是哪一句，就拧哪一个">
      <div className="three knobs24">{KNOB24.map((k, n) => <button key={k.en} type="button" aria-pressed={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)}><strong>{k.q}</strong><i aria-hidden style={{ rotate: n === i ? "130deg" : "-50deg" }} /><b>{k.name}</b><em>{k.en}</em><span>{k.note}</span></button>)}</div>
      <p className={`foot-line ${show(step, 3)}`}>人家问在哪儿，别去拧“留不留”</p>
    </Frame>
  );
}

/* ───────────── pii ───────────── */

const PIPE24: { icon: IconName; who: string; raw: string; safe?: string }[] = [{ icon: "user", who: "客户说", raw: "身份证 4402…1873" }, { icon: "cloud", who: "模型看到", raw: "身份证【代号 1】" }, { icon: "tool", who: "你的工具", raw: "查 4402…1873" }, { icon: "doc", who: "日志记下", raw: "身份证 ████" }];
function PiiSlide() {
  const step = useStep("pii");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 3) : 3);
  return (
    <Frame slideId="pii" eyebrow="老师演示" title="模型从头到尾，没见过真号码" compact>
      <div className="pipe24">{PIPE24.map((p, i) => <div key={p.who} className={`${i <= s ? "lit" : ""} ${i % 2 ? "safe" : "real"}`}><Icon name={p.icon} /><small>{p.who}</small><b key={String(i <= s)} className={i <= s ? "pop" : ""}>{i <= s ? p.raw : "……"}</b><span>{i <= s ? (i % 2 ? "只有代号" : "真号码") : ""}</span></div>)}</div>
      <div className="bar"><p aria-live="polite">{["一句话里，带着一个真号码", "进门之前，先换成代号", "要用的时候，你的工具再换回来", "落盘之前，再抹一遍"][s]}</p><button type="button" className="run-btn" onClick={() => setMine(s >= 3 ? 0 : s + 1)}>{s >= 3 ? "从头看" : "往下走"}</button></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="乙看到了甲的余额" practiceId="cache-key"
    question={inLang("存答案用的钥匙，怎么改？", "How should the cache key change?")}
    options={[
      { label: inLang("只存一分钟", "Keep answers for one minute only"), outcome: "wrong:short" },
      { label: inLang("叮嘱模型别说别家的事", "Tell the model not to mention other clients"), outcome: "wrong:ask" },
      { label: inLang("钥匙里带上是哪家客户", "Include the tenant in the key"), outcome: "correct" }
    ]}
    rightNote="对，一家一把钥匙" retryNote="同一句话，两家的答案一样吗？">
    <div className="cache24"><p><b>甲</b>“我的余额？”<em>¥8,200</em></p><div><Icon name="key" /><span>钥匙：“我的余额？”</span></div><p className="bad"><b>乙</b>“我的余额？”<em>¥8,200</em></p></div>
  </CheckPage>
);

/* ───────────── pairs ───────────── */

function PairsSlide() {
  const step = useStep("pairs");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const twin = mine ?? (isClassroom ? step >= 2 : true);
  return (
    <Frame slideId="pairs" eyebrow="讲解 · 分组差异" title={twin ? "只改年龄，别的一个字不动" : "年纪大的，更常被要求补材料"}>
      <Pills label="怎么看" value={twin ? 1 : 0} onPick={(v) => setMine(v === 1)} options={[{ id: 0, text: "看整体数字" }, { id: 1, text: "看一对双胞胎" }]} />
      {twin ? <div className="two twins24 rise">{[30, 70].map((a) => <div key={a} className={a === 70 ? "bad" : "ok"}><p className="age">{a} 岁</p><ul><li>追尾，后杠受损</li><li>¥6,400</li><li>材料 4 份，齐全</li></ul><b>{a === 70 ? "请补充材料" : "可以受理"}</b></div>)}</div>
        : <div className="sum24 rise"><p><span>65 岁以下</span><i style={{ width: "24%" }} /><b>12%</b></p><p><span>65 岁以上</span><i className="hi" style={{ width: "62%" }} /><b>31%</b></p><small>被要求补材料的比例。可这群人的材料，是不是本来就缺得多？</small></div>}
      <p className={`foot-line ${show(step, 3)}`}>{twin ? "别的都一样，结果还不一样，才算抓到了" : "光看这个，分不清是谁的问题"}</p>
    </Frame>
  );
}

/* ───────────── sources ───────────── */

const SRC24: { tone: string; icon: IconName; name: string; was: string; now: string; after: string }[] = [
  { tone: "sky", icon: "doc", name: "资料和例子", was: "给模型看的 6 个例子，全是上班族", now: "补上开小店、接零活的例子", after: "它见过这种材料了" }, { tone: "coral", icon: "chat", name: "prompt 的话", was: "“必须提供工资单”", now: "“能证明收入的材料都行”", after: "流水、报税单，也认了" }, { tone: "sunshine", icon: "flag", name: "考题", was: "1000 道题，开小店的 3 道", now: "开小店的补到 150 道", after: "再出问题，考得出来" }
];
function SourcesSlide() {
  const step = useStep("sources");
  const { isClassroom } = useLesson();
  const [i, setI] = useFocus(step, [0, 0, 1, 2, 1][Math.min(at(step, 4), 4)]);
  const [mend, setMend] = useState<Record<number, boolean>>({});
  const ok = mend[i] ?? (isClassroom && step >= 4);
  const s = SRC24[i];
  return (
    <Frame slideId="sources" eyebrow="讲解 · 偏差从哪儿来" title="开小店的人，总被说材料不齐">
      <Pills label="查哪一层" value={i} onPick={setI} options={SRC24.map((x, k) => ({ id: k, text: x.name }))} />
      <div className="layer24" key={i}><div className={`tone-${s.tone}`}><Icon name={s.icon} /><small>{ok ? "改成" : "查到的"}</small><p key={String(ok)} className="pop">{ok ? s.now : s.was}</p></div><button type="button" aria-pressed={ok} className={ok ? "on" : ""} onClick={() => setMend((m) => ({ ...m, [i]: !ok }))}><Icon name={ok ? "check" : "tool"} /><span>{ok ? s.after : "点一下，修这一层"}</span></button></div>
      <p className={`foot-line ${show(step, 4)}`}>查到哪一层，就修哪一层</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

type Spot24 = { n: string; t: string; fix?: string };
const ROUND24: { name: string; say: string; spots: Spot24[] }[] = [
  { name: "不出欧洲", say: "“欧洲客户的数据，留在欧洲。”", spots: [{ n: "模型调用", t: "走云厂商的欧洲区域" }, { n: "数据库", t: "在法兰克福" }, { n: "trace", t: "发到美国的监控", fix: "监控搬回欧洲，或先脱敏" }, { n: "缓存", t: "在都柏林" }, { n: "考题集", t: "在法兰克福" }, { n: "备份", t: "每晚抄到新加坡", fix: "备份也放在欧洲" }] },
  { name: "留 30 天", say: "“对话只能留 30 天。”", spots: [{ n: "数据库", t: "30 天自动删" }, { n: "trace", t: "想留着，先存一年", fix: "trace 也设 30 天" }, { n: "缓存", t: "一小时就过期" }, { n: "考题集", t: "去年导出的真对话", fix: "先脱敏，或到期换掉" }, { n: "备份", t: "满 30 天就覆盖" }, { n: "数据仓库", t: "只收统计数，没有原话" }] },
  { name: "卡号不外传", say: "“银行卡号，不给第三方。”", spots: [{ n: "模型调用", t: "先换成代号" }, { n: "数据库", t: "自己的，加密存" }, { n: "日志服务", t: "第三方的，原文照记", fix: "写下去之前先抹掉" }, { n: "退款工具", t: "在自己系统里换回真号" }, { n: "翻译插件", t: "第三方的，收到整段原话", fix: "先抹掉卡号再送去翻译" }, { n: "客服界面", t: "只显示后四位" }] },
  { name: "各看各的", say: "“商家只能看自己的订单。”", spots: [{ n: "查单工具", t: "商家编号从登录里取" }, { n: "搜索索引", t: "每家分开放" }, { n: "缓存", t: "拿问题当钥匙", fix: "钥匙里带上商家编号" }, { n: "商家后台", t: "按账号权限显示" }, { n: "导出报表", t: "全平台一份，大家下载", fix: "按商家分开导出" }, { n: "trace", t: "只有自家运维能看" }] }
];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("inspect");
  const [r, setR] = useState(0);
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const [seen, setSeen] = useState<number[]>([]);
  const [note, setNote] = useState("");
  const done = outcome === "correct" || revealed;
  const key = (k: number, n: string) => `${k}.${n}`;
  const right = (k: number) => ROUND24[k].spots.every((s) => !!s.fix === !!marks[key(k, s.n)]);
  const solved = (k: number) => done || (seen.includes(k) && right(k));
  const cur = ROUND24[r], ok = solved(r);
  const go = (k: number) => { setR(k); setNote(""); };
  const check = () => {
    const picked = cur.spots.filter((s) => marks[key(r, s.n)]);
    if (!picked.length) return submit("other");
    if (picked.some((s) => !s.fix)) { setNote("有一个地方其实做到了"); return submit("wrong:extra"); }
    if (!right(r)) { setNote("还差一个"); return submit("wrong:miss"); }
    const all = [...new Set([...seen, r])]; setSeen(all); setNote("");
    if (ROUND24.every((_, k) => all.includes(k) && right(k))) submit("correct");
  };
  const next = ROUND24.findIndex((_, k) => k !== r && !solved(k));
  return (
    <Frame slideId="practice" eyebrow="你来做" title={cur.say} compact>
      <Pills label="哪一条" value={r} onPick={go} options={ROUND24.map((x, k) => ({ id: k, text: x.name, state: solved(k) && k !== r ? "yes" : "" }))} />
      <div className="spots24" key={r}>{cur.spots.map((s) => { const m = !!marks[key(r, s.n)]; return <button key={s.n} type="button" aria-pressed={m} disabled={ok} className={ok ? (s.fix ? "fixed" : "fine") : m ? "mark" : ""} onClick={() => { setNote(""); setMarks((x) => ({ ...x, [key(r, s.n)]: !m })); }}><small>{s.n}</small><b>{s.t}</b>{ok && s.fix && <span className="pop"><Icon name="tool" />{s.fix}</span>}</button>; })}</div>
      <div className="bar">{done ? <p className="done-line pop">四条要求，八个洞，都补上了</p> : note ? <p className="retry-line">{note}</p> : <p>{ok ? "这两个洞，找到了" : "哪两个地方，没做到？"}</p>}{!done && <button type="button" className="run-btn" onClick={ok ? () => go(next) : check}>{ok ? "下一条" : "对一下"}</button>}</div>
    </Frame>
  );
}

/* ───────────── stage ───────────── */

const HEAPS24 = [{ tone: "sky", name: "不会的", fix: "回去看那一天" }, { tone: "sunshine", name: "读漏的", fix: "练“数据去过哪儿”" }, { tone: "bubblegum", name: "被带跑的", fix: "说出它错在哪儿" }];
function StageSlide() {
  const step = useStep("stage");
  return (
    <Frame slideId="stage" eyebrow="讲解 · Domain 5 阶段测" title="先问：它管的是哪一件？">
      <div className="four kinds24">{["在哪儿", "留多久", "谁能看", "说得清"].map((k, i) => <div key={k} className={`tone-${["sky", "sunshine", "coral", "mint"][i]}`}><Icon name={["flag", "clock", "eye", "doc"][i]} /><b>{k}</b></div>)}</div>
      <div className="three pace24"><div><Icon name="lock" /><b>关掉资料</b></div><div><Icon name="clock" /><b>一题不到 1 分 45 秒</b></div><div><Icon name="search" /><b>一路找到最后一份副本</b></div></div>
      <div className={`three heaps24 ${show(step, 2)}`}>{HEAPS24.map((h) => <div key={h.name} className={`tone-${h.tone}`}><b>{h.name}</b><span>{h.fix}</span></div>)}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="数据去过哪儿，开关就装到哪儿" today="挑一类客户数据，画出它被抄到了哪几个地方"
    cards={[{ tone: "sky", name: "义务", text: "先分清：在哪儿、多久、谁看、说得清", icon: "doc" }, { tone: "sunshine", name: "副本", text: "日志、考题、备份，一个都别漏", icon: "box" }, { tone: "coral", name: "差异", text: "做双胞胎，再查资料、措辞、考题", icon: "team" }]}
    links={[{ href: "https://platform.claude.com/docs/en/manage-claude/data-residency", title: "Data residency", note: "官方文档 · 15 分钟，看两种 geo 的区别" }, { href: "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention", title: "API and data retention", note: "官方文档 · 10 分钟，查 “Feature eligibility”" }, { href: "https://academy.claude.com/tutorials/why-does-bias-exist-in-ai-models", title: "Why does bias exist in AI models?", note: "官方短片 · 4 分钟，不用登录" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <FiveSlide key="five" />, <CopiesSlide key="copies" />, <BypassSlide key="bypass" />, <GeoSlide key="geo" />, <PiiSlide key="pii" />, <CheckSlide key="check" />,
  <PairsSlide key="pairs" />, <SourcesSlide key="sources" />, <PracticeSlide key="practice" />, <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
