import { useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 25 · 审需求、ADR 和交接包. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const WelcomeSlide = () => (
  <Cover title={<>哪一句话，<br />将来会出事？</>} lead="下课的时候，给你三份文档，你能圈出埋着的雷，还能改好。" chips={["三种文档", "排六个雷"]}
    orbit={[{ text: "零错误" }, { text: "永远" }, { text: "保证" }, { text: "漏了谁？" }, { text: "半夜三点" }, { text: "99.99%" }]}>
    <div className="hero25"><small>需求文档 · 第 4 条</small><p>AI 助手回答客户问题，<mark>零错误</mark>。</p><div><Icon name="clock" /><span>三个月后，有人指着这句话</span></div></div></Cover>
);

/* ───────────── promise ───────────── */

const WORD25 = [{ bad: "回答零错误", hit: "零错误", good: "固定 300 道题里答对 95%，费率问题人工看过再发" }, { bad: "永远不会编造", hit: "永远", good: "每句话带出处，没出处就说不知道" }, { bad: "一秒回答，每次翻完全部资料", hit: "打架了", good: "先问哪个要紧：常见问题一秒内，难题允许等 15 秒" }];
function PromiseSlide() {
  const step = useStep("promise");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<number, boolean>>({});
  const on = (i: number) => mine[i] ?? (isClassroom ? step >= (i === 2 ? 3 : 2) : true);
  return (
    <Frame slideId="promise" eyebrow="讲解 · 需求和 SLA" title="先圈词，再改成量得出来的">
      <div className="words25">{WORD25.map((w, i) => { const o = on(i); return <button key={w.bad} type="button" aria-pressed={o} className={`${o ? "good" : ""} ${show(step, i === 2 ? 2 : 0)}`} onClick={() => setMine((m) => ({ ...m, [i]: !o }))}><em>{w.hit}</em><b key={String(o)} className="pop">{o ? w.good : `“${w.bad}”`}</b><span>{o ? "量得出来" : "点一下，改一改"}</span></button>; })}</div>
      <p className={`foot-line ${show(step, 3)}`}>现在改，改的是一行字</p>
    </Frame>
  );
}

/* ───────────── chain ───────────── */

const LINK25: { icon: IconName; name: string; up: number }[] = [{ icon: "cloud", name: "模型接口", up: 99.9 }, { icon: "search", name: "检索服务", up: 99.5 }, { icon: "key", name: "登录服务", up: 99.9 }];
function ChainSlide() {
  const step = useStep("chain");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const back = mine ?? (isClassroom && step >= 2);
  const total = LINK25.reduce((s, l, i) => (i === 1 && back ? s : s * (l.up / 100)), 1) * 100;
  const hours = Math.round((1 - total / 100) * 365 * 24);
  return (
    <Frame slideId="chain" eyebrow="讲解 · 可用性" title="承诺 99.99%，拿什么撑？" tone="night">
      <div className="chain25">{LINK25.map((l, i) => <div key={l.name} className={i === 1 && back ? "back" : ""}><Icon name={l.icon} /><b>{l.name}</b><strong>{l.up}%</strong><span>{i === 1 && back ? "挂了，就先给手册链接" : "断了，就全断"}</span></div>)}</div>
      <div className={`total25 ${show(step, 1)}`}><p>乘起来<b key={String(back)} className="pop">{total.toFixed(1)}%</b></p><p>一年大约停<b>{hours} 小时</b></p><button type="button" className="run-btn" onClick={() => setMine(!back)}>{back ? "拿掉后路" : "给检索补条后路"}</button></div>
      <p className="foot-line" aria-live="polite">{back ? "高了一点，可离 99.99% 还远着" : "一整条链，比最弱的一环还弱"}</p>
    </Frame>
  );
}

/* ───────────── adr ───────────── */

const CHAIR25: { id: string; icon: IconName; who: string; say: string; here?: boolean }[] = [{ id: "dev", icon: "code", who: "技术", say: "“功能都够用。”", here: true }, { id: "pm", icon: "user", who: "产品", say: "“下个月要上线。”", here: true }, { id: "law", icon: "doc", who: "法务", say: "“数据能不能留在境内？”" }, { id: "sec", icon: "shield", who: "安全", say: "“它能连到哪些内网？”" }, { id: "ops", icon: "clock", who: "运维", say: "“半夜坏了，我怎么弄？”" }, { id: "fin", icon: "money", who: "财务", say: "“用量翻倍，预算够吗？”" }];
function AdrSlide() {
  const step = useStep("adr");
  const { isClassroom } = useLesson();
  const [came, setCame] = useState<string[]>([]);
  const on = (c: typeof CHAIR25[number]) => c.here || came.includes(c.id) || (!isClassroom && !came.length);
  const n = CHAIR25.filter((c) => !on(c)).length;
  return (
    <Frame slideId="adr" eyebrow="讲解 · 决策记录 ADR" title="这个决定会碰到谁？数椅子">
      <div className="chairs25">{CHAIR25.map((c) => { const o = on(c); return <button key={c.id} type="button" aria-pressed={o} className={o ? (c.here ? "here" : "came") : "empty"} onClick={() => !c.here && setCame((x) => (x.includes(c.id) ? x.filter((y) => y !== c.id) : [...x, c.id]))}><Icon name={c.icon} /><b>{c.who}</b><p key={String(o)} className={o ? "pop" : ""}>{o ? c.say : "空椅子，点一下"}</p></button>; })}</div>
      <p className="foot-line" aria-live="polite">{n ? `还有 ${n} 把椅子空着` : "每个人的要求，都写进 ADR"}</p>
    </Frame>
  );
}

/* ───────────── claim ───────────── */

const CLAIM25 = [{ k: "装了什么", v: "工具层先去掉个人字段，输出再查一遍", icon: "gate" }, { k: "还剩什么", v: "客户自己写进正文的信息，可能漏掉", icon: "eye" }, { k: "谁盯着", v: "每周抽查 50 条，安全组看", icon: "user" }];
function ClaimSlide() {
  const step = useStep("claim");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const w = mine ?? (isClassroom && step < 1 ? 0 : 1);
  return (
    <Frame slideId="claim" eyebrow="讲解 · 夸大" title="哪一种写法，你更放心？">
      <Pills label="写法" value={w} onPick={setMine} options={[{ id: 0, text: "拍胸脯" }, { id: 1, text: "说得清" }]} />
      {w === 0 ? <div className="chest25 rise"><p>“模型<mark>不会</mark>泄露员工的个人信息。”</p><span>凭什么？出了事，谁担着？</span></div> : <div className="three proof25">{CLAIM25.map((c, i) => <div key={c.k} className="rise" style={{ animationDelay: `${i * 120}ms` }}><Icon name={c.icon} /><small>{c.k}</small><b>{c.v}</b></div>)}</div>}
      <p className={`foot-line ${show(step, 2)}`}>写查得到的事，别写它的人品</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="三句需求，先改哪句？" practiceId="which-line"
    question={inLang("哪句话，什么架构都接不住？", "Which line can no architecture deliver?")}
    options={[
      { label: inLang("支持中文和英文提问", "Supports questions in Chinese and English"), outcome: "wrong:lang" },
      { label: inLang("投诉类问题转人工", "Complaints go to a human agent"), outcome: "wrong:hand" },
      { label: inLang("对任何客户，绝不会说错", "Never says anything wrong to any customer"), outcome: "correct" }
    ]}
    rightNote="对，“绝不”两个字，签不了" retryNote="这句做得到，也测得出">
    <div className="pen25"><Icon name="doc" /><b>签字之前</b><p>把绝对的词，一个个圈出来</p></div>
  </CheckPage>
);

/* ───────────── handoff ───────────── */

const CALL25: { at: string; icon: IconName; what: string; need: string[] }[] = [{ at: "03:02", icon: "bolt", what: "限流报错刷屏了", need: ["怎么确认是谁的流量涨了", "先怎么降级", "找谁加额度"] }, { at: "03:40", icon: "chat", what: "回答突然变差", need: ["谁改过 prompt 或索引", "怎么退回上一版", "用哪套题对一下"] }, { at: "04:15", icon: "key", what: "工具全部连不上", need: ["用了哪几把密钥", "哪天到期", "谁有权限换"] }];
function HandoffSlide() {
  const step = useStep("handoff");
  const [i, setI] = useFocus(step, [0, 0, 1, 2, 2][Math.min(at(step, 0), 4)]);
  const [got, setGot] = useState(false);
  const has = got;
  const c = CALL25[i];
  return (
    <Frame slideId="handoff" eyebrow="老师演示" title="半夜三点，只有这包纸" tone="night" compact>
      <div className="night25"><div className="calls25">{CALL25.map((x, k) => <button key={x.at} type="button" aria-pressed={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}><small>{x.at}</small><b>{x.what}</b></button>)}</div>
        <div className="pack25" key={`${i}${has}`}><p className="head"><Icon name={c.icon} />翻开交接包，找这三样</p>{c.need.map((n, k) => <p key={n} className={`pop ${has ? "ok" : "no"}`} style={{ animationDelay: `${k * 120}ms` }}><Icon name={has ? "check" : "cross"} /><span>{n}</span><em>{has ? "第 " + (i * 3 + k + 2) + " 页" : "没写"}</em></p>)}</div></div>
      <div className="bar"><p aria-live="polite">{has ? "这才叫交接，人不在，纸在" : "只有架构图和功能清单，帮不上忙"}</p><button type="button" className="run-btn" onClick={() => setGot(!got)}>{has ? "换回原来那包" : "补齐再来一遍"}</button></div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

type Line25 = { t: string; fix?: [string, string]; right?: 0 | 1 };
const DOC25: { name: string; icon: IconName; lines: Line25[] }[] = [
  { name: "需求", icon: "doc", lines: [{ t: "推荐 5 件商品，两秒内出来" }, { t: "保证每个人都喜欢推荐结果", fix: ["点击率比现在高一成，跑四周对比", "保证大部分人都喜欢"], right: 0 }, { t: "下架商品不再推荐" }, { t: "系统全年不停机", fix: ["系统基本不停机", "推荐挂了就显示热销榜，可用性按依赖算"], right: 1 }] },
  { name: "决策记录", icon: "flag", lines: [{ t: "没选方案二，因为要多养一套数据库" }, { t: "只和技术、产品两个组对过", fix: ["补上法务和运维的要求，写明取舍", "再和技术组对一遍"], right: 0 }, { t: "模型不会推荐违禁品", fix: ["模型很少推荐违禁品", "上架名单先过滤，漏网的每天抽查"], right: 1 }, { t: "每月费用估在 ¥18,000，附算法" }] },
  { name: "交接包", icon: "box", lines: [{ t: "架构图、接口清单在附录" }, { t: "有问题找小林（他下月调走）", fix: ["写上小林的新电话", "常见故障照这张表处理，值班群常年有人"], right: 1 }, { t: "改动记录放在仓库，谁都能查" }, { t: "用的是最新的模型", fix: ["写明版本号、下线日期、怎么换", "模型会自动变好，不用管"], right: 0 }] }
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
  const fixed = (x: number) => done || (found.includes(x) && DOC25[x].lines.every((l, i) => !l.fix || cure[k(x, i)] === l.right));
  const open = done || found.includes(d);
  const check = () => {
    const mine = doc.lines.map((l, i) => ({ l, i })).filter(({ i }) => marks.includes(k(d, i)));
    if (!mine.length) return submit("other");
    if (mine.some(({ l }) => !l.fix)) { setNote("有一句其实没问题"); return submit("wrong:extra"); }
    if (mine.length < 2) { setNote("还差一个"); return submit("wrong:miss"); }
    setNote(""); setFound([...found, d]);
  };
  const mend = () => {
    const holes = doc.lines.map((l, i) => ({ l, i })).filter(({ l }) => l.fix);
    if (holes.some(({ i }) => cure[k(d, i)] === undefined)) return submit("other");
    if (holes.some(({ l, i }) => cure[k(d, i)] !== l.right)) { setNote("有一句，改了还是签不了"); return submit("wrong:fix"); }
    setNote("");
    const next = DOC25.findIndex((_, x) => x !== d && !fixed(x));
    if (next < 0) submit("correct"); else setD(next);
  };
  return (
    <Frame slideId="practice" eyebrow="你来做" title={open ? "换一句更好的" : "圈出两句，将来会出事的"} compact>
      <Pills label="哪一份" value={d} onPick={(x) => { setD(x); setNote(""); }} options={DOC25.map((x, i) => ({ id: i, text: x.name, state: fixed(i) && i !== d ? "yes" : "" }))} />
      <div className="doc25" key={d}>{doc.lines.map((l, i) => { const id = k(d, i), m = marks.includes(id); const v = done ? l.right : cure[id]; return open && l.fix ? <div key={l.t} className={`mend ${fixed(d) ? "ok" : ""}`}><s>{l.t}</s><div className="two">{l.fix.map((f, n) => <button key={f} type="button" disabled={done} aria-pressed={v === n} className={v === n ? "on" : ""} onClick={() => { setNote(""); setCure((c) => ({ ...c, [id]: n })); }}>{f}</button>)}</div></div>
        : <button key={l.t} type="button" disabled={open} aria-pressed={m} className={`line ${m && !open ? "mark" : ""}`} onClick={() => { setNote(""); setMarks((x) => (m ? x.filter((y) => y !== id) : [...x, id])); }}>{l.t}</button>; })}</div>
      <div className="bar">{done ? <p className="done-line pop">三张纸，六个雷，都排掉了</p> : note ? <p className="retry-line">{note}</p> : <p>{open ? "两处都挑一句换上去" : `圈了 ${doc.lines.filter((_, i) => marks.includes(k(d, i))).length} / 2`}</p>}{!done && <button type="button" className="run-btn" onClick={open ? mend : check}>{open ? "就这么改" : "对一下"}</button>}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="签字之前，先找那句话" today="翻出你手上的一份需求，圈出里面绝对的词"
    cards={[{ tone: "coral", name: "需求", text: "绝对的词，改成量得出来的", icon: "doc" }, { tone: "sky", name: "决策", text: "数椅子，写取舍，别吹", icon: "team" }, { tone: "sunshine", name: "交接包", text: "半夜三点，也翻得到答案", icon: "clock" }]}
    links={[{ href: "https://academy.claude.com/courses/ai-native-sdlc-playbook/requirements-and-design", title: "Requirements and design", note: "官方课程 · 5 分钟，不用登录" }, { href: "https://platform.claude.com/docs/en/api/rate-limits", title: "Rate limits", note: "官方文档 · 10 分钟，别承诺拿不到的吞吐量" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PromiseSlide key="promise" />, <ChainSlide key="chain" />, <AdrSlide key="adr" />, <ClaimSlide key="claim" />, <CheckSlide key="check" />,
  <HandoffSlide key="handoff" />, <PracticeSlide key="practice" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
