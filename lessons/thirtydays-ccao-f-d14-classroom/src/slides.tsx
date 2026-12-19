import { useState } from "react";

// Day 14 · 管好记忆，用对无痕聊天. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sheet, Sorter, Swaps, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const Ghost = ({ on = true }: { on?: boolean }) => (
  <svg className={`ghost14${on ? " on" : ""}`} viewBox="0 0 200 220" aria-hidden><path d="M20 210V95a80 80 0 0 1 160 0v115l-27-24-26 24-27-24-27 24-26-24z" /><circle cx="74" cy="96" r="12" /><circle cx="126" cy="96" r="12" /></svg>
);
const Book = () => <div className="book14" data-noclip><p>写秋季招生文案</p><p>预算很紧</p><p>喜欢口语化</p><Ghost /></div>;


/* ───────────── 它记什么 ───────────── */

const TOPICS = [{ k: "岗位", v: "在培训公司做运营" }, { k: "写法", v: "通知喜欢写短句" }, { k: "长期的事", v: "每周发一份周报" }];

function What() {
  const step = useStep("what");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"yes" | "no" | null>(null);
  const view = mine ?? (isClassroom && step >= 3 ? "no" : "yes");
  return (
    <Frame slideId="what" eyebrow="记忆，memory" title="它记什么，不记什么" compact>
      <Switch label="看哪一边" value={view} onChange={setMine} options={[{ id: "yes", text: "本子里记的" }, { id: "no", text: "别往里塞的" }]} />
      {view === "yes"
        ? <div className="b-cols what14"><div className="b-stack"><p className="b-me">这周的通知写短一点，我在培训公司做运营。</p><p className="b-ai">好的，这样写……</p></div>
          <div className={`topics14 tint-mint ${show(step, 1)}`} aria-label="它自己记下的主题">{TOPICS.map((t) => <div key={t.k}><b>{t.k}</b><span>{t.v}</span></div>)}<p className={`b-mid ${show(step, 2)}`}>下次开口，直接进正事</p></div></div>
        : <div className="b-cols what14"><div className="b-stack nope14">{["五十页的产品手册", "一个客户的全部背景"].map((x) => <p key={x} className="b-mid"><s>{x}</s></p>)}</div>
          <div className="b-stack"><p className="b-card tint-sky b-big">放进 Project</p><p className={`b-small ${show(step, 4)}`}>公司账号里，记忆开不开可能由管理员定。</p></div></div>}
    </Frame>
  );
}

/* ───────────── 是它，还是别的 ───────────── */

const TRY = [
  { t: "新开对话，好了", r: "是对话太长。带着交接摘要，重新起步。" },
  { t: "新开对话，照样往老方向靠", r: "老方向不在这个对话里。去查记忆和项目。" },
  { t: "开个无痕，不这样了", r: "记忆嫌疑大。自定义的写作风格它还会用，所以只能排除记忆。" },
  { t: "只在某个 Project 里这样", r: "先看这个项目的指令、资料和项目记忆。" },
  { t: "出了 Project 也这样", r: "是账号记忆。先找出相关的几条，读清楚，再动手。" }
];

function Spot() {
  const step = useStep("spot");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(step, 4) : -1);
  return (
    <Frame slideId="spot" eyebrow="觉得不对劲的时候" title="问题在对话里，还是本子里？" compact>
      <div className="b-cols r spot14">
        <div className="b-stack try14" role="group" aria-label="试一试的结果">{TRY.map((x, i) => <button key={x.t} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{x.t}</button>)}</div>
        <div className="b-stack verdict14" role="status">{at < 0 ? <p className="b-big">点一种结果</p> : <p key={at} className="b-big">{TRY[at].r}</p>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 看、改、删 ───────────── */

const TABS = [{ id: "look", text: "在哪看" }, { id: "edit", text: "改" }, { id: "del", text: "删" }, { id: "after", text: "改完" }, { id: "pause", text: "暂停/重置" }] as const;
type Tab = (typeof TABS)[number]["id"];

function Tools() {
  const step = useStep("tools");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Tab | null>(null);
  const tab: Tab = mine ?? (isClassroom ? (["look", "edit", "del", "del", "after", "pause"] as const)[Math.min(step, 5)] : "look");
  const late = !isClassroom || step >= 3 || mine === "del";
  return (
    <Frame slideId="tools" eyebrow="三个动作" title="查看，编辑，删除" compact>
      <Switch label="哪个动作" value={tab} onChange={setMine} options={TABS.map((t) => ({ id: t.id, text: t.text }))} />
      <div className="tools14" key={tab}>
        {tab === "look" && <><p className="crumb14">设置  ›  Your Claude  ›  Claude’s memory  <b>Open</b></p><div className="b-three">{["在培训公司做运营", "通知喜欢写短句", "每周发一份周报"].map((x) => <p key={x} className="b-card tint-mint">{x}</p>)}</div><p className="b-mid">点开能读，能改，能删</p></>}
        {tab === "edit" && <div className="b-cols"><div className="b-card tint-sunshine"><strong>过期</strong><p className="b-mid">它以前对，现在不对了</p><p className="b-small">改成现在的情况，或者删</p></div><div className="b-card tint-coral"><strong>错误</strong><p className="b-mid">一开始就记歪了</p><p className="b-small">改准</p></div></div>}
        {tab === "del" && <div className="b-cols"><div className="b-card tint-sky"><strong>删除 delete</strong><p className="b-mid">不想留的，没用的</p><p className="b-small">拿不准，用编辑</p></div><div className="del14"><p><span>删掉聊天</span><i aria-hidden>✕</i></p><p className={`keep14b ${late ? "" : "off"}`}><span>记忆条目</span><b>还在</b></p></div></div>}
        {tab === "after" && <div className="b-cols"><div className="b-card tint-sunshine"><strong>旧对话</strong><p className="b-mid">早用过那条，不会变</p></div><div className="b-card tint-mint"><strong>新对话</strong><p className="b-mid">问一句，才看得出来</p></div></div>}
        {tab === "pause" && <div className="b-cols"><div className="b-card tint-sky"><strong>暂停 pause</strong><p className="b-mid">旧的留着，不用也不再记</p></div><div className="b-card tint-coral"><strong>重置 reset</strong><p className="b-mid">永久删光，含各个项目的</p><p className="b-small">撤不回来</p></div></div>}
      </div>
    </Frame>
  );
}

/* ───────────── Project 的小本子 ───────────── */

function Scope() {
  const step = useStep("scope");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const off = mine ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="scope" eyebrow="每个 Project 一本" title="账号记忆，和项目记忆" compact>
      <div className="acct14 tint-mint"><b>账号记忆</b><span>称呼用“伙伴们”</span><span>喜欢短句</span></div>
      <div className="b-cols proj14">
        {["客户甲 Project", "客户乙 Project"].map((n, i) => (
          <div key={n} className={`b-card tint-sky ${show(step, 0)}`}><strong>{n}</strong><p className="b-small">项目记忆：只属于这一个项目</p>
            {i === 0 ? <p className={`link14 ${show(step, 1)}`}>参考账号记忆</p>
              : <button type="button" aria-pressed={off} className={`link14 sw14${off ? " off" : ""}`} onClick={() => setMine(!off)}>{off ? "使用账号记忆：关" : "使用账号记忆：开"}</button>}</div>))}
      </div>
      <p className={`b-mid scope-say14 ${show(step, 3)}`} role="status">{off ? "关掉账号记忆，甲客户的称呼就进不了乙客户的稿子" : mine !== null ? "开着的时候，账号记忆里的称呼会带进每个项目" : "点一下乙项目的开关"}</p>
    </Frame>
  );
}

/* ───────────── 另外两盏灯 ───────────── */

const Limits = () => {
  const step = useStep("limits");
  return (
    <Frame slideId="limits" eyebrow="另外两盏灯" title="这个问题，看哪一边？" compact>
      <Sorter className="lim14" end="分清了。无痕管留不留，规定管许不许给。"
        items={[
          { text: "这段对话，要不要出现在聊天记录里", box: "trace", why: "留不留痕，看无痕和记忆设置。", hint: "这是留不留的事，不是许不许的事。" },
          { text: "一份带身份证号的名单，能不能贴进去", box: "rule", why: "能不能给，看公司规定。开无痕也一样。", hint: "无痕管留不留痕，管不了这份名单能不能发。" },
          { text: "这次聊的内容，要不要记进本子", box: "trace", why: "进不进记忆，看记忆设置。", hint: "进不进本子，是留不留的事。" },
          { text: "客户没公布的数字，能不能给 Claude", box: "rule", why: "许不许给，看公司规定。", hint: "内容一发出去就算给了，规定管的是这一步。" }
        ]}
        boxes={[{ id: "trace", name: "留不留痕", note: "无痕、记忆设置", tint: "sky" }, { id: "rule", name: "许不许给", note: "公司的数据规定", tint: "coral" }]} />
      <p className={`foot14 ${show(step, 1)}`}>不进聊天记录，默认仍保留 30 天</p>
    </Frame>
  );
};

/* ───────────── 本子里有不该有的 ───────────── */

const FIX = [{ h: "先删那一条", d: "在设置里删。只删聊天不够，记下的那条还在。" }, { h: "新对话问一句", d: "确认它不再提起。" }, { h: "按流程上报", d: "写清是什么、大概什么时候。早说，别人才来得及补救。" }];

function Sensitive() {
  const step = useStep("sensitive");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= (i === 2 ? 2 : 1));
  return (
    <Frame slideId="sensitive" eyebrow="翻到一条不该有的" title="客户没公布的数字，在本子里" compact>
      <div className="b-three fix14" role="group" aria-label="三步">{FIX.map((f, i) => <button key={f.h} type="button" aria-pressed={on(i)} className={`tint-${["coral", "sky", "sunshine"][i]}${on(i) ? " on" : ""}`} onClick={() => setMine(on(i) ? mine.filter((x) => x !== i) : [...mine, i])}><i>{i + 1}</i><strong>{f.h}</strong><span>{on(i) ? f.d : "点开"}</span></button>)}</div>
      <p className={`foot14 ${show(step, 3)}`}>敏感话题默认不进记忆，但别指望它替你把关。</p>
    </Frame>
  );
}

/* ───────────── 写下你的无痕规矩 ───────────── */

const Rule = () => {
  const step = useStep("rule");
  return (
    <Frame slideId="rule" eyebrow="一两句，写得能照着做" title="哪条是好规矩？" compact>
      <Judge yes="好规矩" no="坏规矩" items={[
        { say: "敏感的事用无痕。", truth: false, why: "“敏感”谁来定没说清，而且无痕解决不了数据能不能发。" },
        { say: "无关工作、问完就算的事开无痕；要接着做的放 Project；涉及公司数据的先按规定处理。", truth: true, why: "场合具体，Project 有去处，规定也写进去了。" },
        { say: "开了无痕，就不用管公司的数据规定。", truth: false, why: "内容照样发过去，规定一条没少。" }
      ]} />
      <p className={`foot14 ${show(step, 3)}`}>三个月后的你，看得懂吗？</p>
    </Frame>
  );
};

/* ───────────── 2 · 三个罐子 ───────────── */

const JARS = [
  { name: "过期", label: "在写秋季招生文案", say: "这期培训通知，先聊聊招生的亮点……", truth: "招生两个月前就结束了", tint: "coral" },
  { name: "记偏", label: "预算很紧", say: "建议用免费场地，茶水自备……", truth: "那只是一次小聚餐", tint: "sunshine" },
  { name: "串味", label: "称呼要用“伙伴们”", say: "尊敬的伙伴们，合同如下……", truth: "这是另一个客户的叫法", tint: "bubblegum" }
] as const;

function Stale() {
  const step = useStep("stale");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom && step >= 1 ? Math.min(step - 1, 2) : -1);
  return (
    <Frame slideId="stale" eyebrow="像冰箱里的东西" title="三种坏掉的记忆">
      <div className="b-cols jars14">
        <div className="shelf14" role="group" aria-label="三罐记忆">{JARS.map((j, i) => <button key={j.name} type="button" data-noclip aria-pressed={i === at} className={`tint-${j.tint}${i === at ? " on" : ""}`} onClick={() => setMine(i)}><i aria-hidden /><span>{j.label}</span><b>{i === at ? j.name : "点开"}</b></button>)}</div>
        <div className="b-stack smell14">{at < 0 ? <p className="b-big">点开一罐</p> : <><p className="b-ai" key={at}>{JARS[at].say}</p><p className="b-big" role="status">{JARS[at].truth}</p></>}</div>
      </div>
      <p className={`b-moral ${show(step, 4)}`}>坏了，<span className="marker">它不会提醒你</span></p>
    </Frame>
  );
}

/* ───────────── 3 · 放哪儿 ───────────── */

const PLACES = [{ name: "记忆", q: "关于我这个人", tint: "mint" }, { name: "Project", q: "关于这类活", tint: "sky" }, { name: "这次对话", q: "就用这一次", tint: "sunshine" }] as const;
const INFO = [{ t: "我写东西喜欢短句", to: 0 }, { t: "某客户的产品参数表", to: 1 }, { t: "下午临时会议的要点", to: 2 }, { t: "我在做培训工作", to: 0 }, { t: "部门的报告按同一个格式", to: 1 }];

function Where() {
  const step = useStep("where");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [no, setNo] = useState(-1);
  const at = mine ?? (isClassroom ? Math.min(step, 4) : 0);
  const end = at >= INFO.length;
  return (
    <Frame slideId="where" eyebrow="它是关于谁的？" title="一条信息，放哪儿？" tone="night">
      <div className={`slip14${end ? " end" : ""}`} key={at} data-noclip><span>{end ? "五条都放对了" : INFO[at].t}</span></div>
      <div className="b-three place14" role="group" aria-label="放哪儿">{PLACES.map((p, i) => <button key={p.name} type="button" disabled={end} className={`tint-${p.tint}${no === i ? " no" : ""}`} onClick={() => { if (INFO[at].to === i) { setMine(at + 1); setNo(-1); } else { setMine(at); setNo(i); } }}><strong>{p.name}</strong><span>{p.q}</span><em data-noclip>{INFO.map((x, k) => k < at && x.to === i ? <i key={x.t} /> : null)}</em></button>)}</div>
      <p className="b-mid place-say" role="status">{no >= 0 ? "再问一句：它关于人、关于活，还是就这一次？" : <span className={show(step, 4)}>全组都要守的，写进共用 Project 的指令</span>}</p>
    </Frame>
  );
}

/* ───────────── 小幽灵 ───────────── */

const LAMPS = [{ t: "进聊天记录", off: true }, { t: "进记忆", off: true }, { t: "内容发给 Claude", off: false }, { t: "公司规定管着", off: false }];
const USES = ["随手问件和工作无关的事，不想变成长期偏好", "看看没有那本本子时，Claude 怎么答", "要接着做的活，不开，放 Project", "没有无痕，发第一条前在“+”里关 Memory"];

function GhostPage() {
  const step = useStep("ghost");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const on = mine ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="ghost" eyebrow="无痕聊天" title={on ? "灭了两盏，亮着两盏" : "打开它，哪几盏会灭？"} tone="night" compact>
      <div className="b-cols r ghostrow">
        <button type="button" className="flip14" aria-pressed={on} onClick={() => setMine(!on)}><Ghost on={on} /><b>{on ? "无痕，开着" : "点一下，打开无痕"}</b></button>
        <div className="lamps14">{LAMPS.map((l) => <div key={l.t} className={on && l.off ? "off" : ""}><i aria-hidden /><b>{l.t}</b></div>)}</div>
      </div>
      <div className="uses14">{USES.map((u, i) => <p key={u} className={`${show(step, [2, 2, 3, 4][i])} ${i === 0 || i === 1 ? "yes14" : "no14"}`}><b>{i < 2 ? "适合" : i === 2 ? "不适合" : "项目里"}</b>{u}</p>)}</div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="old-role" title="换岗了，它不知道"
    scene={<div className="b-quote tint-mint"><span>“这期培训，<br />建议先筛简历……”</span><footer>她上个月<br />从招聘转去做培训</footer></div>}
    en="What should she do first?" zh="她先该做什么？"
    options={[
      { en: "Begin each chat with a reminder about her new role.", zh: "每次对话开头，提醒一遍新岗位。", outcome: "wrong:remind" },
      { en: "Use incognito chats for all of her work from now on.", zh: "以后所有工作都用无痕聊天。", outcome: "wrong:ghost" },
      { en: "Find the entry about her old role and update it.", zh: "找到旧岗位那条记忆，改掉。", outcome: "correct" },
      { en: "Switch to a more capable model and ask again.", zh: "换更强的模型，再问一次。", outcome: "wrong:model" }
    ]} />
);

/* ───────────── 6 · 翻本子 ───────────── */

const NOTES14 = [
  { t: "在写秋季招生文案", act: "删掉", now: "招生两个月前结束了" }, { t: "喜欢口语化的写法", act: "留着", now: "现在也是" },
  { t: "预算很紧张", act: "改一改", now: "预算看具体项目" }, { t: "在一家培训公司做运营", act: "留着", now: "没变" },
  { t: "正在找新房子", act: "删掉", now: "不想留，也用不上" }, { t: "周报发给王经理", act: "改一改", now: "周报发给新主管" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<Record<number, string>>({});
  const taught = isClassroom ? (step >= 5 ? [0, 1, 2, 3, 4, 5] : step >= 4 ? [0, 2, 4, 5] : step >= 3 ? [0, 2] : step >= 2 ? [0] : []) : [];
  const shown = (i: number) => i in mine || taught.includes(i);
  const n = NOTES14.filter((_, i) => shown(i)).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="现在，还成立吗？" compact>
      <div className="pages14">{NOTES14.map((x, i) => (
        <div key={x.t} className={shown(i) ? `done ${{ 删掉: "del", 留着: "keep14", 改一改: "edit" }[x.act]}` : ""}><p>{x.t}</p>{shown(i) ? <span role="status"><b>{x.act}</b>{x.now}</span> : <div role="group" aria-label={x.t}>{["留着", "改一改", "删掉"].map((a) => <button key={a} type="button" onClick={() => setMine({ ...mine, [i]: a })}>{a}</button>)}</div>}</div>))}</div>
      <p className="pages-end" role="status">{n === 6 ? <>再开个新对话，<span className="marker">试一句</span></> : `还有 ${6 - n} 条`}</p>
    </Frame>
  );
}

/* ───────────── 7 · 自己的 ───────────── */

const Practice = () => (
  <Sheet practiceId="memory-clean" title="翻一遍你的小本子"
    fields={[
      { id: "old", label: "原来写的", hint: "在写秋季招生文案", tint: "coral" }, { id: "now", label: "现在改成", hint: "删掉，或者“在做新人培训”", tint: "mint" },
      { id: "ghost", label: "我开无痕的时候", hint: "随便问点和工作没关系的", tint: "sky" }
    ]}
    pick={{ ask: "开了无痕，公司的数据规定还算数吗？", options: ["不用管了", "照样算数"] }}
    empty="你的整理记录" check={(v, p) => p !== "照样算数" ? "wrong:rules" : v.old === v.now ? "wrong:same" : Object.values(v).some((x) => x.length < 2) || Object.values(v).length < 3 || (v.ghost ?? "").length < 4 ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个动作，容易走偏" tone="night">
    <Swaps items={[
      { say: "改完，回旧对话问一句", title: "要新开一个对话", fix: "那条记忆在旧对话里早就用过了，新对话才看得出来。", tint: "sky" },
      { say: "一怒之下，点重置", title: "逐条改，留住有用的", fix: "重置撤不回来，各个项目的记忆也一起没了。", tint: "sunshine" },
      { say: "客户资料全塞进记忆", title: "一个客户，一个 Project", fix: "个人记忆跟着你走，走到哪儿，说到哪儿。", tint: "coral" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Use incognito chats（帮助中心）", href: "https://support.claude.com/en/articles/12260368-use-incognito-chats", length: "5 分钟" }} title="小本子，常翻翻"
    keeps={[
      { big: "会坏", text: "过期、记偏、串味，定期翻，该改改，该删删", tint: "coral" },
      { big: "看关于谁", text: "人放记忆，这类活放 Project，一次的留对话", tint: "mint" },
      { big: "小幽灵", text: "管留不留痕，不管能不能发", tint: "sky" }
    ]}
    next="前三个域的十五道题，做个体检。别紧张，不是判决。"
    read={{ title: "Use Claude’s chat search and memory", why: "记忆在哪看、怎么改、怎么删、怎么暂停，官方步骤都在这儿，再配上无痕聊天那篇一起读。", href: "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context", length: "10 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>它记着的你<br />还是你吗？</>} lead="翻翻小本子，见见小幽灵" orbit={["换岗了", "哪来的？", "三个月前", "无痕"]} art={<Book />} />,
  <What />, <Stale />, <Spot />, <Tools />, <Check />, <Demo />, <Where />, <Scope />, <GhostPage />, <Limits />, <Sensitive />, <Rule />, <Practice />, <Pitfalls />, <Close />
]);
