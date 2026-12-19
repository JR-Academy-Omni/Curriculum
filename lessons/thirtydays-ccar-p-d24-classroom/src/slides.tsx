import { useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, Slide, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 24 · 合规义务落到架构控制；分组结果有差异. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];
const flip = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

const WelcomeSlide = () => (
  <Cover title={<>只留 90 天，<br />要改几处？</>} lead="下课的时候，法务给你一句话，你能把它落到数据去过的每一站。" chips={["七站清点", "六条落地"]}
    orbit={[{ text: "不能出境" }, { text: "trace" }, { text: "备份" }, { text: "缓存" }, { text: "谁能看？" }, { text: "留多久？" }]}>
    <div className="hero24"><p><Icon name="user" /><span>法务</span></p><b>“对话只能留 90 天。”</b><div><span>主库</span><span>trace</span><span>备份</span><span>？</span><span>？</span></div></div></Cover>
);

/* ───────────── trail ───────────── */

const STN24: { id: string; icon: IconName; name: string; why: string; old: number; fix?: boolean; grp: number }[] = [
  { id: "db", icon: "db", name: "主数据库", why: "正式记录，90 天自动删", old: 90, grp: 0 },
  { id: "cache", icon: "bolt", name: "答案缓存", why: "一天后过期", old: 1, grp: 1 },
  { id: "trace", icon: "code", name: "trace", why: "请求和回复，完整记着", old: 999, fix: true, grp: 2 },
  { id: "mon", icon: "eye", name: "第三方监控", why: "默认留一整年", old: 365, fix: true, grp: 2 },
  { id: "eval", icon: "flag", name: "考题集", why: "导出来的真实对话", old: 999, fix: true, grp: 3 },
  { id: "wh", icon: "chart", name: "数据仓库", why: "每周同步一次", old: 999, fix: true, grp: 3 },
  { id: "bak", icon: "box", name: "备份", why: "每晚抄全库，留 90 天", old: 179, grp: 3 }
];
function TrailSlide() {
  const step = useStep("trail");
  const { isClassroom } = useLesson();
  const [day, setDay] = useState<number | null>(null);
  const [fixed, setFixed] = useState<string[]>([]);
  const d = day ?? (isClassroom ? (step >= 4 ? 91 : 1) : 91);
  const seen = (g: number) => !isClassroom || step >= g;
  const holds = (s: (typeof STN24)[number]) => d <= (fixed.includes(s.id) ? 90 : s.old);
  const left = STN24.filter((s) => seen(s.grp) && holds(s)).length;
  const done = STN24.filter((s) => s.fix).every((s) => fixed.includes(s.id));
  return (
    <Frame slideId="trail" eyebrow="讲解 · 数据去过的站" title="“只留 90 天”，抄了几份？" compact>
      <div className="trail24">
        {STN24.map((s) => { const on = fixed.includes(s.id), here = holds(s); return (
          <button key={s.id} type="button" aria-pressed={on} disabled={!s.fix} className={`${seen(s.grp) ? "" : "hid"} ${here ? (d > 90 ? "late" : "here") : "gone"}`} onClick={() => setFixed((f) => flip(f, s.id))}>
            <Icon name={here ? s.icon : "check"} /><b>{s.name}</b><span>{here ? "对话还在" : "删干净了"}</span><small>{on ? "90 天自动删" : s.why}</small>{s.fix && !on && <em>没人管</em>}
          </button>); })}
        <div className="sumt24"><small>第 {d} 天</small><b>{left}</b><span>站还留着</span></div>
      </div>
      <Slide label={`第 ${d} 天，还有 ${left} 站留着`} min={1} max={100} value={d} onChange={setDay} />
      <p className={`foot-line ${show(step, 5)}`} aria-live="polite">{d > 90 && done ? "能管的四站都补上了，只剩备份，后面接着讲" : "点“没人管”的站，给它们加上 90 天自动删"}</p>
    </Frame>
  );
}

/* ───────────── zdr ───────────── */

const FEAT24 = [
  { name: "普通对话请求", ok: true, note: "在范围里：响应返回之后，提示和回复不再存" },
  { name: "数据驻留设置", ok: true, note: "在范围里：可以和零数据保留一起用" },
  { name: "批处理", ok: false, note: "不在范围里：任务要存 29 天，才能异步取结果" },
  { name: "文件接口", ok: false, note: "不在范围里：文件存到你自己删，或者到期" }
];
function ZdrSlide() {
  const step = useStep("zdr");
  const [i, setI] = useFocus(step, [0, 0, 2, 3][Math.min(at(step, 3), 3)]);
  const f = FEAT24[i];
  return (
    <Frame slideId="zdr" eyebrow="讲解 · 零数据保留" title="留不留，只管第八站" compact>
      <div className="scope24">
        <div className={`own24 ${show(step, 1)}`}><small>你自己的系统，七站，你来管</small><div>{STN24.map((s) => <span key={s.id}>{s.name}</span>)}</div><em>零数据保留管不到这里</em></div>
        <div className="mdl24"><Icon name="cloud" /><small>第八站</small><b>模型服务方</b><em>零数据保留管这一站</em></div>
      </div>
      <div className={`feat24 ${show(step, 2)}`}>{FEAT24.map((x, k) => <button key={x.name} type="button" aria-pressed={k === i} className={`${x.ok ? "ok" : "no"} ${k === i ? "on" : ""}`} onClick={() => setI(k)}><Icon name={x.ok ? "check" : "cross"} /><b>{x.name}</b></button>)}</div>
      <p className={`featnote24 ${f.ok ? "ok" : "no"} ${show(step, 2)}`} key={i} aria-live="polite">{f.note}</p>
      <p className={`foot-line ${show(step, 3)}`}>用了不适用的功能，请求照样成功，数据却不受保护</p>
    </Frame>
  );
}

/* ───────────── backup ───────────── */

const CYC24 = [90, 45, 14];
function BackupSlide() {
  const step = useStep("backup");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [redo, setRedo] = useState<boolean>(false);
  const r = mine ?? (isClassroom && step >= 2 ? 14 : 90);
  const gone = 89 + r, extra = r - 1;
  return (
    <Frame slideId="backup" eyebrow="讲解 · 备份" title="主库删了，备份里还有" compact>
      <div className="rows24">
        <p><span>主数据库</span><i style={{ gridTemplateColumns: "90fr 100fr" }}><em className="keep">留 90 天</em></i><b>第 90 天删</b></p>
        <p className={show(step, 1)}><span>备份里</span><i style={{ gridTemplateColumns: `90fr ${extra}fr ${100 - extra}fr` }}><em className="keep">留 90 天</em><em className="extra" /></i><b key={r} className="pop">第 {gone} 天才消失</b></p>
        <div className={`more24 ${show(step, 1)}`}>比规定多留 <strong key={r} className="pop">{extra} 天</strong></div>
      </div>
      <Pills label="备份滚动周期" value={r} onPick={setMine} options={CYC24.map((c) => ({ id: c, text: `滚动 ${c} 天` }))} />
      <div className={`back24 ${show(step, 3)}`}>
        <Pills label="恢复之后" value={redo ? 1 : 0} onPick={(v) => setRedo(v === 1)} options={[{ id: 0, text: "旧备份直接恢复" }, { id: 1, text: "再执行一遍删除名单" }]} />
        <p key={String(redo)} className={`pop ${redo ? "ok" : "bad"}`}><Icon name={redo ? "check" : "cross"} />{redo ? "回来的对话，又被删掉了" : "已经删掉的对话，跟着回来了"}</p>
      </div>
      <p className={`foot-line ${show(step, 4)}`}>多留几天算不算违规，请法务确认口径</p>
    </Frame>
  );
}

/* ───────────── bypass ───────────── */

const LAND24: { icon: IconName; name: string }[] = [{ icon: "chat", name: "客服入口" }, { icon: "cloud", name: "模型" }, { icon: "db", name: "数据库" }, { icon: "search", name: "索引" }];
function BypassSlide() {
  const step = useStep("bypass");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const w = mine ?? (isClassroom ? (step < 3 ? 0 : 1) : 1);
  const see = !isClassroom || step >= 1 || mine !== null;
  return (
    <Frame slideId="bypass" eyebrow="讲解 · 旁路" title="主路都对，旁路漏了" tone="night">
      <Pills label="怎么修" value={w} onPick={setMine} options={[{ id: 0, text: "原来的样子" }, { id: 1, text: "先脱敏再发" }, { id: 2, text: "监控搬回本国" }]} />
      <div className="border24"><div className="home24"><small>本国</small>{LAND24.map((l) => <p key={l.name}><Icon name={l.icon} />{l.name}</p>)}{w === 2 && <p className="pop ok"><Icon name="eye" />监控</p>}</div>
        <div className={`wire24 ${see ? "" : "hid"} ${w === 0 ? "bad" : ""} ${w === 2 ? "cut" : ""}`}><b key={w} className="pop">{w === 0 ? "“我叫陈晓，电话 0412…”" : w === 1 ? "“我叫 ██，电话 ██”" : "不用过境了"}</b><i aria-hidden /></div>
        <div className={`away24 ${see ? "" : "hid"}`}><small>国外</small>{w !== 2 ? <p className={w === 0 ? "bad" : ""}><Icon name="eye" />监控服务</p> : <p className="none">空的</p>}</div></div>
      <p className="foot-line" aria-live="polite">{!see ? "模型在本国，数据库也在本国" : w === 0 ? "客户的原话，跟着 trace 出去了" : w === 1 ? "出去的，只剩认不出人的记录" : "数据去过的地方，全在本国"}</p>
    </Frame>
  );
}

const TraceAsk = () => (
  <CheckPage slideId="trace-ask" title="外包公司看到了原话" practiceId="trace-export"
    question={inLang("监控已在本国。完整的 trace 导出给国外的外包公司看，怎么修？", "Monitoring is in-country, but full traces are exported to an overseas contractor. What is the fix?")}
    options={[
      { label: inLang("请外包公司签保密协议", "Have the contractor sign a confidentiality agreement"), outcome: "wrong:nda" },
      { label: inLang("导出前先脱敏，或让他们在本国环境里看", "Redact before export, or let them view it in-country"), outcome: "correct" },
      { label: inLang("给模型调用开零数据保留", "Turn on zero data retention for the model calls"), outcome: "wrong:zdr" }
    ]}
    rightNote="位置的问题，用位置解决" retryNote="原话最后落在了哪个国家？">
    <div className="export24"><p className="ok"><Icon name="eye" />本国 · 监控服务</p><div><Icon name="doc" /><span>导出的 trace：“我叫陈晓，电话 0412…”</span></div><p className="bad"><Icon name="team" />国外 · 外包公司</p></div>
  </CheckPage>
);

/* ───────────── five ───────────── */

const FIVE24: { id: string; tone: string; icon: IconName; name: string; rows: [string, string, string, string] }[] = [
  { id: "where", tone: "sky", icon: "flag", name: "数据驻留", rows: ["客户数据只在本国处理和存放", "部署面选对，存储、日志、索引、缓存同在本国", "trace、监控、备份、导出的文件", "抽查出口，核对响应里的推理区域"] },
  { id: "long", tone: "sunshine", icon: "clock", name: "保留期", rows: ["对话只留 90 天", "每一站各设到期日，到期自动删", "考题集、数据仓库、备份", "一张台账：每站留多久，真删了没有"] },
  { id: "pii", tone: "coral", icon: "eye", name: "个人信息", rows: ["身份证号、银行账号不给第三方", "进模型前换代号，落盘前再抹，少收少传", "日志、trace、翻译等插件", "带各种写法的测试对话，搜日志有没有漏"] },
  { id: "audit", tone: "mint", icon: "doc", name: "审计日志", rows: ["建议要查得到来历", "每次请求记：谁、何时、查了什么、建议、谁批；记录防改", "审计记录和对话放一起，一起被删", "只凭审计库，把一件事讲一遍"] },
  { id: "tenant", tone: "bubblegum", icon: "team", name: "租户隔离", rows: ["代理人只看自己的客户", "身份由登录注入，索引、缓存、日志都带租户", "缓存的键，共用的索引，搜得到全部的日志", "两个账号交叉测，互相查不到"] }
];
const FACET24 = ["义务说什么", "控制放哪儿", "容易漏的旁路", "怎么证明"];
function FiveSlide() {
  const step = useStep("five");
  const [i, setI] = useFocus(step, [0, 0, 1, 2][Math.min(at(step, 3), 3)]);
  const f = FIVE24[i];
  return (
    <Frame slideId="five" eyebrow="讲解 · 五类义务" title="每一类，都问四个问题">
      <div className="five24">{FIVE24.map((x, k) => <button key={x.id} type="button" aria-pressed={k === i} className={`tone-${x.tone} ${k === i ? "on" : ""}`} onClick={() => setI(k)}><Icon name={x.icon} /><b>{x.name}</b></button>)}</div>
      <div className={`facet24 tone-${f.tone}`} key={f.id}>{f.rows.map((t, k) => <p key={k} className="rise"><small>{FACET24[k]}</small><b>{t}</b></p>)}</div>
    </Frame>
  );
}

/* ───────────── pii ───────────── */

const PIPE24: { icon: IconName; who: string; raw: string }[] = [{ icon: "user", who: "客户说", raw: "身份证 4402…1873" }, { icon: "cloud", who: "模型看到", raw: "身份证【代号 1】" }, { icon: "tool", who: "你的工具", raw: "查 4402…1873" }, { icon: "doc", who: "日志记下", raw: "身份证 ████" }];
const WRITE24 = [{ t: "连着写 18 位", ok: true, s: "规则认得出" }, { t: "中间夹着空格", ok: false, s: "可能漏掉" }, { t: "用汉字写出来", ok: false, s: "可能漏掉" }];
function PiiSlide() {
  const step = useStep("pii");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const s = mine ?? (isClassroom ? Math.min(step, 3) : 3);
  return (
    <Frame slideId="pii" eyebrow="老师演示" title="模型从头到尾，没见过真号码" compact>
      <div className="pipe24">{PIPE24.map((p, i) => <div key={p.who} className={`${i <= s ? "lit" : ""} ${i % 2 ? "safe" : "real"}`}><Icon name={p.icon} /><small>{p.who}</small><b key={String(i <= s)} className={i <= s ? "pop" : ""}>{i <= s ? p.raw : "……"}</b><span>{i <= s ? (i % 2 ? "只有代号" : "真号码") : ""}</span></div>)}</div>
      <div className="bar"><p aria-live="polite">{["一句话里，带着一个真号码", "进门之前，先换成代号", "要用的时候，你的工具再换回来", "落盘之前，再抹一遍"][s]}</p><button type="button" className="run-btn" onClick={() => setMine(s >= 3 ? 0 : s + 1)}>{s >= 3 ? "从头看" : "往下走"}</button></div>
      <div className={`write24 ${show(step, 4)}`}>{WRITE24.map((w) => <span key={w.t} className={w.ok ? "ok" : "no"}>{w.t}<em>{w.s}</em></span>)}<b>所以还要少收，少传</b></div>
      <div className={`test24 ${show(step, 5)}`}><span>带号码的测试对话</span><i>→</i><span>搜日志和 trace</span><i>→</i><span>漏的写法补进规则</span></div>
    </Frame>
  );
}

/* ───────────── audit ───────────── */

const FLD24: { id: string; icon: IconName; name: string }[] = [{ id: "who", icon: "user", name: "发起人" }, { id: "when", icon: "clock", name: "时间" }, { id: "clause", icon: "doc", name: "检索到的条款和版本" }, { id: "tool", icon: "tool", name: "调用的工具和结果" }, { id: "advice", icon: "chat", name: "最终建议" }, { id: "appr", icon: "check", name: "审批人" }];
const QS24: [string, string[]][] = [["谁问的？", ["who"]], ["什么时候？", ["when"]], ["系统去查了什么？", ["clause", "tool"]], ["给了什么建议？", ["advice"]], ["谁批准的？", ["appr"]]];
const GUARD24: { icon: IconName; name: string; t: string }[] = [{ icon: "lock", name: "权限", t: "只给少数人看" }, { icon: "shield", name: "防篡改", t: "只许追加，改动留痕" }, { icon: "clock", name: "保留期", t: "也要定到期日" }, { icon: "eye", name: "先脱敏", t: "写进去之前抹掉号码" }];
function AuditSlide() {
  const step = useStep("audit");
  const [off, setOff] = useState<string[]>([]);
  return (
    <Frame slideId="audit" eyebrow="讲解 · 审计日志" title="事后有人问，答得上吗？" compact>
      <div className="two aud24">
        <div className="qs24">{QS24.map(([q, need]) => { const ok = need.every((n) => !off.includes(n)); return <p key={q} className={ok ? "ok" : "no"}><b>{q}</b><span>{ok ? "答得上" : "答不上"}</span></p>; })}</div>
        <div className={`fld24 ${show(step, 1)}`}>{FLD24.map((f) => { const gone = off.includes(f.id); return <button key={f.id} type="button" aria-pressed={!gone} className={gone ? "off" : ""} onClick={() => setOff((o) => flip(o, f.id))}><Icon name={gone ? "cross" : f.icon} />{f.name}</button>; })}</div>
      </div>
      <div className={`four guard24 ${show(step, 2)}`}>{GUARD24.map((g) => <div key={g.name}><Icon name={g.icon} /><b>{g.name}</b><span>{g.t}</span></div>)}</div>
    </Frame>
  );
}

/* ───────────── split ───────────── */

function SplitSlide() {
  const step = useStep("split");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [dayMine, setDayMine] = useState<number | null>(null);
  const store = mine ?? (isClassroom ? (step >= 1 ? 1 : 0) : 1), day = dayMine ?? 91;
  const apart = store === 1, late = day === 91;
  return (
    <Frame slideId="split" eyebrow="讲解 · 审计和隐私" title="审计要留得久，隐私要删得快">
      <div className="two pickers24"><Pills label="怎么存" value={store} onPick={setMine} options={[{ id: 0, text: "混在一起存" }, { id: 1, text: "分开存" }]} /><Pills label="哪一天" value={day} onPick={setDayMine} options={[{ id: 1, text: "第 1 天" }, { id: 91, text: "第 91 天" }]} /></div>
      {apart ? (
        <div className="two stores24 rise" key="apart"><div className={late ? "empty" : ""}><small>对话库 · 90 天到期就删</small><b>{late ? "已经清空" : "有客户的原话"}</b><span>{late ? "隐私规定做到了" : "还在期限以内"}</span></div><div><small>审计库 · 留好几年</small><b>编号、条款、结论、审批人</b><span>{late ? "还在，审计照样查得到" : "不放客户原话"}</span></div></div>
      ) : (
        <div className="one stores24 rise" key="mixed"><div className={late ? "bad" : ""}><small>一个库里，正文和审计记录在一起</small><b>{late ? "删，审计记录跟着没了" : "对话原话和审计记录"}</b><span>{late ? "不删，90 天的规定就破了" : "第 91 天，就要两难"}</span></div></div>
      )}
      <p className={`foot-line ${show(step, 2)}`}>审计库只放编号和结论，不放客户原话</p>
    </Frame>
  );
}

/* ───────────── tenant ───────────── */

const LAY24: { id: string; icon: IconName; name: string; bad: string; good: string; at: number }[] = [
  { id: "id", icon: "key", name: "身份", bad: "代理人编号由模型自己填，乙可以填成甲", good: "从登录里取，应用调用工具时填", at: 1 },
  { id: "idx", icon: "search", name: "检索索引", bad: "全部客户材料在一个索引里，谁搜都搜得到", good: "每位代理人一份，或检索时强制带过滤条件", at: 2 },
  { id: "cache", icon: "bolt", name: "答案缓存", bad: "键里只有问题，乙命中了甲的答案", good: "键里带上代理人编号", at: 3 },
  { id: "log", icon: "eye", name: "日志", bad: "日志里谁都搜得到所有客户", good: "日志带租户字段，只看自己的范围", at: 3 }
];
function TenantSlide() {
  const step = useStep("tenant");
  const { isClassroom } = useLesson();
  const [fixed, setFixed] = useState<string[]>([]);
  const all = LAY24.every((l) => fixed.includes(l.id));
  const seen = (n: number) => !isClassroom || step >= n;
  return (
    <Frame slideId="tenant" eyebrow="讲解 · 租户隔离" title="乙问甲的客户，能看到吗？" compact>
      <div className="who24"><p className="a"><Icon name="user" />代理人甲<small>张先生，李女士</small></p><p className="b"><Icon name="user" />代理人乙<small>王先生</small></p><p className={`res24 ${all ? "ok" : "bad"}`} aria-live="polite" key={String(all)}><b className="pop">{all ? "乙什么也看不到" : "乙看得到张先生"}</b></p></div>
      <div className="lay24">{LAY24.map((l) => { const ok = fixed.includes(l.id); return <button key={l.id} type="button" aria-pressed={ok} className={`${ok ? "ok" : "bad"} ${seen(l.at) ? "" : "hid"}`} onClick={() => setFixed((f) => flip(f, l.id))}><Icon name={ok ? "check" : l.icon} /><b>{l.name}</b><span key={String(ok)} className="pop">{ok ? l.good : l.bad}</span></button>; })}</div>
      <p className={`foot-line ${show(step, 5)}`}>两个账号交叉测，每次改动都跑一遍</p>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="乙看到了甲的数字" practiceId="cache-key"
    question={inLang("存答案用的钥匙，怎么改？", "How should the cache key change?")}
    options={[
      { label: inLang("只存一分钟", "Keep answers for one minute only"), outcome: "wrong:short" },
      { label: inLang("叮嘱模型别说别人的事", "Tell the model not to mention other agents' cases"), outcome: "wrong:ask" },
      { label: inLang("钥匙里带上是哪位代理人", "Include the agent in the key"), outcome: "correct" }
    ]}
    rightNote="对，一位代理人一把钥匙" retryNote="同一句话，两位代理人的答案一样吗？">
    <div className="cache24"><p><b>甲</b>“我名下待处理的案件有几件？”<em>7 件</em></p><div><Icon name="key" /><span>钥匙：“我名下待处理的案件有几件？”</span></div><p className="bad"><b>乙</b>“我名下待处理的案件有几件？”<em>7 件</em></p></div>
  </CheckPage>
);

/* ───────────── six ───────────── */

const SIX24: { n: string; short: string; pts: [IconName, string, string, "主路" | "旁路"][] }[] = [
  { n: "客户数据只在本国处理", short: "在本国", pts: [["cloud", "模型调用", "部署面选本国能用的", "主路"], ["search", "向量索引", "放在本国", "主路"], ["code", "日志和 trace", "监控也在本国", "旁路"], ["bolt", "缓存", "放在本国", "旁路"]] },
  { n: "对话只留 90 天", short: "留 90 天", pts: [["db", "主库", "到期自动删", "主路"], ["code", "trace", "同样 90 天", "旁路"], ["flag", "考题集", "先脱敏，纳入同一条规则", "旁路"], ["box", "备份", "缩短周期，法务定口径", "旁路"]] },
  { n: "身份证号、银行账号不给第三方", short: "号码", pts: [["shield", "进模型前", "换成代号", "主路"], ["tool", "工具层", "再换回真值", "主路"], ["doc", "日志落盘前", "抹掉", "旁路"]] },
  { n: "建议要查得到来历", short: "查得到", pts: [["doc", "审计库", "记发起人、条款、工具、建议、审批人", "主路"], ["lock", "审计库自己", "只许追加，少数人看", "旁路"], ["flag", "正文", "不放对话原话", "旁路"]] },
  { n: "代理人只看自己的客户", short: "各看各的", pts: [["key", "登录", "身份由登录注入", "主路"], ["tool", "工具层", "按身份过滤", "主路"], ["search", "检索索引", "强制带过滤条件", "旁路"], ["bolt", "缓存键和日志", "带代理人编号", "旁路"]] },
  { n: "不因年龄给不同建议", short: "年龄", pts: [["team", "上线前", "成对样本对照评估", "主路"], ["clock", "上线后", "定期复测", "旁路"], ["search", "发现差异", "按资料、措辞、评估查", "旁路"]] }
];
function SixSlide() {
  const step = useStep("six");
  const [i, setI] = useFocus(step, Math.max(0, Math.min(at(step, 6) - 1, 5)));
  const o = SIX24[i];
  return (
    <Frame slideId="six" eyebrow="老师演示" title="六条义务，每条至少两个落脚点" compact>
      <div className="nums24" role="group" aria-label="第几条">{SIX24.map((x, k) => <button key={x.n} type="button" aria-pressed={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}><b>{k + 1}</b><span>{x.short}</span></button>)}</div>
      <p className="ob24" key={i}>{o.n}</p>
      <div className="pts24" key={`p${i}`}>{o.pts.map(([ic, n, t, r]) => <div key={n} className={`rise ${r === "旁路" ? "side" : "main"}`}><Icon name={ic} /><span><b>{n}</b>{t}</span><em>{r}</em></div>)}</div>
    </Frame>
  );
}

/* ───────────── pairs ───────────── */

function PairsSlide() {
  const step = useStep("pairs");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const m = mine ?? (isClassroom ? [0, 0, 1, 1, 2, 2][Math.min(at(step, 5), 5)] : 1);
  const rows: [string, number, number][] = m === 2 ? [["30 岁那份", 4, 50], ["70 岁那份", 4, 50]] : [["30 岁那份", 4, 50], ["70 岁那份", 14, 50]];
  return (
    <Frame slideId="pairs" eyebrow="讲解 · 分组差异" title={m === 0 ? "年纪大的，更常被要求补材料" : "只改年龄，别的一个字不动"}>
      <Pills label="怎么看" value={m} onPick={setMine} options={[{ id: 0, text: "看总体比例" }, { id: 1, text: "看 50 对成对结果" }, { id: 2, text: "换一种结果" }]} />
      {m === 0 ? (
        <div className="sum24 rise" key="sum"><p><span>65 岁以下</span><i style={{ width: "24%" }} /><b>12%</b></p><p><span>65 岁以上</span><i className="hi" style={{ width: "62%" }} /><b>31%</b></p><small>被要求补材料的比例。可这群人的材料，是不是本来就缺得多？</small></div>
      ) : (
        <div className="twins24 rise" key={`t${m}`}>
          <div className="pair24"><span>同样的事故</span><span>同样的金额 ¥6,400</span><span>同样齐全的材料</span><b>只改年龄</b></div>
          {rows.map(([n, v, t], k) => <p key={n} className={k === 1 && v > 4 ? "hi" : ""}><span>{n}</span><i style={{ width: `${(v / t) * 100 * 2.6}%` }} /><b>{v} / {t}</b></p>)}
          <small className="pop" key={`s${m}`}>{m === 1 ? "多出来的 10 份，只能算在年龄头上" : "两边一样，总体差距来自材料不同，去查材料清单"}</small>
        </div>
      )}
    </Frame>
  );
}

/* ───────────── sources ───────────── */

const SRC24: { tone: string; icon: IconName; name: string; look: string; mend: string }[] = [
  { tone: "sky", icon: "doc", name: "资料和例子", look: "6 个示范案例，全是在职上班族", mend: "补上退休、自雇、兼职的例子" },
  { tone: "coral", icon: "chat", name: "prompt 的措辞", look: "“必须包括最近三个月工资单”", mend: "改成“能证明收入的材料都可以”" },
  { tone: "sunshine", icon: "flag", name: "评估设计", look: "1000 条里，65 岁以上只有 3 条", mend: "把这一组补够，再重测" }
];
const CLUE24: { q: string; ans: number; ok: string; no: [string, string, string] }[] = [
  { q: "把 prompt 逐句读，有一句写着：材料里没有工资单，就判定补充材料。", ans: 1, ok: "对，是措辞。把它改成，能证明收入的材料都可以。", no: ["示范案例是另一回事，线索是 prompt 里直接写着的一句话。", "", "评估集的人数没出现在线索里，它指向 prompt 里的一句话。"] },
  { q: "prompt 没毛病，可放进去的示范里，每个案例的客户都在上班。", ans: 0, ok: "对，是资料。补上退休、自雇、兼职的示范案例。", no: ["", "线索说了 prompt 没毛病，问题在示范的构成。", "线索讲的是放进 prompt 的示范，没提测试集。"] },
  { q: "助手一直没改过，只是上线前的测试集里，70 岁的案例很少，没测出来。", ans: 2, ok: "对，是评估设计。把这一组的样本补够，再重测。", no: ["线索里没有示范有问题的迹象，它说的是测试集太少。", "线索没提 prompt 的哪句话有问题，指向的是测试集的人数。", ""] }
];
function SourcesSlide() {
  const step = useStep("sources");
  const [i] = useFocus(step, [-1, -1, 0, 1, 2, -1][Math.min(at(step, 5), 5)]);
  const [pick, setPick] = useState<Record<number, number>>({});
  return (
    <Frame slideId="sources" eyebrow="讲解 · 偏差从哪儿来" title="三个来源，靠线索对号" compact>
      <div className="three src24">{SRC24.map((s, k) => <div key={s.name} className={`tone-${s.tone} ${k === i ? "on" : ""}`}><Icon name={s.icon} /><b>{s.name}</b><small>查：{s.look}</small><small>修：{s.mend}</small></div>)}</div>
      <div className={`clues24 ${show(step, 5)}`}>{CLUE24.map((c, r) => { const p = pick[r]; return (
        <div key={c.q}><p>{c.q}</p><Pills label={`线索 ${r + 1} 指向哪一层`} value={p} onPick={(v) => setPick((x) => ({ ...x, [r]: v }))} options={SRC24.map((s, k) => ({ id: k, text: ["资料", "措辞", "评估"][k], state: p === k ? (k === c.ans ? "yes" : "no") : "" }))} />
          <em aria-live="polite" className={p === undefined ? "" : p === c.ans ? "ok" : "no"}>{p === undefined ? "选一个" : p === c.ans ? c.ok : c.no[p]}</em></div>); })}</div>
    </Frame>
  );
}

/* ───────────── fix ───────────── */

const FIX24: { id: string; name: string; v: [string, string, string, string]; st: [boolean, boolean, boolean, boolean]; say: string }[] = [
  { id: "now", name: "原来", v: ["31%", "12%", "10 / 50", "92%"], st: [false, true, false, true], say: "上线时的样子" },
  { id: "fix", name: "对症修三处", v: ["14%", "11%", "1 / 50", "92%"], st: [true, true, true, true], say: "补示范，改措辞，65 岁以上补到 150 条再测，三组都没变坏" },
  { id: "drop", name: "删掉工资单要求", v: ["12%", "12%", "0 / 50", "84%"], st: [true, true, true, false], say: "比例降了，可缺材料的也被放行，整体掉到 84%" },
  { id: "big", name: "换更大的模型", v: ["29%", "11%", "9 / 50", "93%"], st: [false, true, false, true], say: "示范和措辞没动，比例几乎没变" }
];
const FIXQ24 = ["65 岁以上，被要求补材料", "65 岁以下，被要求补材料", "成对样本里被区别对待", "整体判对，和人工复核一致"];
function FixSlide() {
  const step = useStep("fix");
  const [i, setI] = useFocus(step, [1, 1, 2, 3, 3][Math.min(at(step, 4), 4)]);
  const f = FIX24[i];
  return (
    <Frame slideId="fix" eyebrow="讲解 · 修完再测" title="测两组，也要看整体">
      <Pills label="怎么修" value={i} onPick={setI} options={FIX24.map((x, k) => ({ id: k, text: x.name }))} />
      <div className="four tiles24" key={f.id}>{FIXQ24.map((q, k) => <div key={q} className={`${f.st[k] ? "ok" : "bad"} pop`}><small>{q}</small><b>{f.v[k]}</b></div>)}</div>
      <p className="say24f" key={`s${f.id}`}>{f.say}</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

type Spot24 = { n: string; t: string; fix?: string };
const ROUND24: { name: string; say: string; spots: Spot24[] }[] = [
  { name: "不出欧洲", say: "“欧洲客户的数据，留在欧洲。”", spots: [{ n: "模型调用", t: "走云厂商的欧洲区域" }, { n: "数据库", t: "在法兰克福" }, { n: "trace", t: "发到美国的监控", fix: "监控搬回欧洲，或先脱敏" }, { n: "缓存", t: "在都柏林" }, { n: "考题集", t: "在法兰克福" }, { n: "备份", t: "每晚抄到新加坡", fix: "备份也放在欧洲" }] },
  { name: "留 90 天", say: "“对话只能留 90 天。”", spots: [{ n: "数据库", t: "90 天自动删" }, { n: "trace", t: "想留着，先存一年", fix: "trace 也设 90 天" }, { n: "缓存", t: "一小时就过期" }, { n: "考题集", t: "导出来的真实对话", fix: "先脱敏，或到期换掉" }, { n: "备份", t: "每 14 天滚动覆盖" }, { n: "数据仓库", t: "只收统计数，没有原话" }] },
  { name: "卡号不外传", say: "“银行卡号，不给第三方。”", spots: [{ n: "模型调用", t: "先换成代号" }, { n: "数据库", t: "自己的，加密存" }, { n: "日志服务", t: "第三方的，原文照记", fix: "写下去之前先抹掉" }, { n: "退款工具", t: "在自己系统里换回真号" }, { n: "翻译插件", t: "第三方的，收到整段原话", fix: "先抹掉卡号再送去翻译" }, { n: "客服界面", t: "只显示后四位" }] },
  { name: "各看各的", say: "“商家只能看自己的订单。”", spots: [{ n: "查单工具", t: "商家编号从登录里取" }, { n: "搜索索引", t: "每家分开放" }, { n: "缓存", t: "拿问题当钥匙", fix: "钥匙里带上商家编号" }, { n: "商家后台", t: "按账号权限显示" }, { n: "导出报表", t: "全平台一份，大家下载", fix: "按商家分开导出" }, { n: "trace", t: "只有自家运维能看" }] },
  { name: "查得到", say: "“出了事，建议要查得到来历。”", spots: [{ n: "退款工具", t: "记下谁发起、哪一笔、谁批的" }, { n: "审计库", t: "和对话放同一个库，90 天一起删", fix: "单独存，只记编号和结论" }, { n: "日志权限", t: "所有客服都能改日志", fix: "只许追加，少数人看" }, { n: "审批记录", t: "大额退款要人工批，记下批准人" }, { n: "prompt 版本", t: "每次记下用了哪一版" }, { n: "检索条款", t: "记下引用了哪条规则" }] },
  { name: "不分地区", say: "“不能因为地区不同，区别对待客户。”", spots: [{ n: "评估集", t: "只有 4 个国家，非洲客户只有 3 条", fix: "非洲客户补够样本" }, { n: "prompt", t: "写着：海外地址一律先人工审核", fix: "按金额和风险信号判断，不看国家" }, { n: "示范案例", t: "各个国家的订单都有" }, { n: "成对测试", t: "只改收货国家，别的不动" }, { n: "定期复测", t: "每季度跑一遍" }, { n: "投诉入口", t: "客户能随时反馈" }] }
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
      <div className="bar">{done ? <p className="done-line pop">六条要求，十二个洞，都补上了</p> : note ? <p className="retry-line">{note}</p> : <p>{ok ? "这两个洞，找到了" : "哪两个地方，没做到？"}</p>}{!done && <button type="button" className="run-btn" onClick={ok ? () => go(next) : check}>{ok ? "下一条" : "对一下"}</button>}</div>
    </Frame>
  );
}

/* ───────────── exam ───────────── */

const STEM24: { t: string; k?: string; tone?: string }[] = [
  { t: "A claims assistant must " }, { t: "keep customer data in-country", k: "义务：在哪儿", tone: "sky" }, { t: ". " },
  { t: "Model calls, the database and the index are all in-country", k: "主路：都对", tone: "mint" }, { t: ". For debugging, the team " },
  { t: "sends full traces with raw customer text to a vendor abroad", k: "旁路：漏了", tone: "coral" }, { t: "." }
];
const CUE24 = [
  { q: "先定类型", a: "在哪儿 · 留多久 · 谁能看 · 查得到" }, { q: "追数据流", a: "日志、trace、缓存、考题、备份、监控" }, { q: "长得像的选项", a: "零数据保留当驻留，叮嘱模型当控制" },
  { q: "只管模型一层", a: "审计、保留期、租户隔离在模型之外" }, { q: "分组差异题", a: "线索对号：资料、措辞、评估" }, { q: "更公平的模型", a: "通常不是最好的答案，还要看复测" }
];
function ExamSlide() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<string[]>([]);
  const on = (k?: string) => !!k && (mine.includes(k) || (isClassroom && step >= 1));
  return (
    <Frame slideId="exam" eyebrow="讲解 · 考场上怎么读" title="先定类型，再追到最后一站" compact>
      <p className="read24" data-clip>{STEM24.map((x) => x.k ? <button key={x.t} type="button" aria-pressed={on(x.k)} className={`tone-${x.tone} ${on(x.k) ? "on" : ""}`} onClick={() => setMine((m) => [...m, x.k!])}>{x.t}{on(x.k) && <em>{x.k}</em>}</button> : <span key={x.t}>{x.t}</span>)}</p>
      <div className="cues24">{CUE24.map((c, k) => <div key={c.q} className={show(step, k)}><span>{c.q}</span><b>{c.a}</b></div>)}</div>
    </Frame>
  );
}

/* ───────────── stage ───────────── */

const HEAPS24 = [{ tone: "sky", name: "不会的", fix: "回去看那一天" }, { tone: "sunshine", name: "读漏的", fix: "练“数据去过哪一站”" }, { tone: "bubblegum", name: "被带跑的", fix: "说出它错在哪一句" }];
function StageSlide() {
  const step = useStep("stage");
  return (
    <Frame slideId="stage" eyebrow="讲解 · Domain 5 阶段检查" title="先问：它管的是哪一件？">
      <div className={`four kinds24 ${show(step, 2)}`}>{["在哪儿", "留多久", "谁能看", "查得到"].map((k, i) => <div key={k} className={`tone-${["sky", "sunshine", "coral", "mint"][i]}`}><Icon name={["flag", "clock", "eye", "doc"][i]} /><b>{k}</b></div>)}</div>
      <div className={`three pace24 ${show(step, 1)}`}><div><Icon name="lock" /><b>关掉资料</b></div><div><Icon name="clock" /><b>一题不到 1 分 45 秒</b></div><div><Icon name="search" /><b>一路追到最后一站</b></div></div>
      <div className={`three heaps24 ${show(step, 3)}`}>{HEAPS24.map((h) => <div key={h.name} className={`tone-${h.tone}`}><b>{h.name}</b><span>{h.fix}</span></div>)}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="数据去过哪一站，控制就装到哪一站" today="挑一类客户数据，画出它去过的每一站，数数几站有人管"
    cards={[{ tone: "sky", name: "四个问题", text: "义务、控制、旁路、怎么证明，每类都问", icon: "doc" }, { tone: "sunshine", name: "每一站", text: "trace、考题集、备份，一个都别漏", icon: "box" }, { tone: "coral", name: "差异", text: "成对样本，再查资料、措辞、评估，修完测两组也看整体", icon: "team" }]}
    links={[{ href: "https://platform.claude.com/docs/en/manage-claude/data-residency", title: "Data residency", note: "官方文档 · 15 分钟，看两种 geo 的区别" }, { href: "https://platform.claude.com/docs/en/manage-claude/api-and-data-retention", title: "API and data retention", note: "官方文档 · 10 分钟，查 “Feature eligibility”" }, { href: "https://academy.claude.com/tutorials/why-does-bias-exist-in-ai-models", title: "Why does bias exist in AI models?", note: "官方短片 · 4 分钟，不用登录" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <TrailSlide key="trail" />, <ZdrSlide key="zdr" />, <BackupSlide key="backup" />, <BypassSlide key="bypass" />, <TraceAsk key="trace-ask" />, <FiveSlide key="five" />, <PiiSlide key="pii" />,
  <AuditSlide key="audit" />, <SplitSlide key="split" />, <TenantSlide key="tenant" />, <CheckSlide key="check" />, <SixSlide key="six" />, <PairsSlide key="pairs" />, <SourcesSlide key="sources" />, <FixSlide key="fix" />,
  <PracticeSlide key="practice" />, <ExamSlide key="exam" />, <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
