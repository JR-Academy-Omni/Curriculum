import { useState } from "react";

// Day 22 · 知识源和连接器怎么管. One page per narration section, in the same order.

import { Ask, Cover, Series, Sorter, Swaps, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** The till receipt against Claude's answer: the two numbers that do not match. */
const CoverArt = () => <div className="cover22" data-noclip><p className="say22"><span>Claude</span>满 200 减 <b>50</b></p><p className="slip22"><span>小票</span>满 200 减 <b>30</b></p></div>;

/* ───────────── 2 · 快照和连接 ───────────── */

const CUT = [50, 30, 20, 40];

function Two() {
  const step = useStep("two");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom && step >= 2 ? 1 : 0);
  return (
    <Frame slideId="two" eyebrow="两条路" title="原件改了，谁知道？" tone="night">
      <div className="river22">
        <div className="src22"><span>Google 文档里的规则</span><b key={n}>减 {CUT[n % 4]}</b><button type="button" className="run-btn" onClick={() => setMine(n + 1)}>店长改一下规则</button></div>
        <div className="ways22">
          <div className="way22 tint-sky"><div><strong>上传 · snapshot</strong><span>拍下来那天的样子</span></div><b>减 {CUT[0]}</b>{n % 4 > 0 && <em>原件已经改了</em>}</div>
          <div className="way22 tint-mint"><div><strong>连接器 · connector</strong><span>读的是源头现在的样子</span></div><b key={n}>减 {CUT[n % 4]}</b></div>
        </div>
        <p className="note22">官方写明会同步的是 Google 文档，别的格式先试一试，再指望它。</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 两问三份 ───────────── */

const Decide = () => (
  <Frame slideId="decide" eyebrow="两个问题" title="三份资料，怎么放？" compact>
    <Sorter className="dec22" end="分好了。图里的字，最容易漏掉。"
      items={[
        { text: "总部去年定稿的品牌手册", small: "换品牌之前不会动", box: "up", why: "不变，传一份就够，再写上换品牌那天谁来换。", hint: "它会不会变？想想它多久换一次。" },
        { text: "每周一出的排班表", small: "放在一份 Google 文档里", box: "link", why: "每周都改，接这一份文档，别的文件夹不开。", hint: "每周都改的话，上传就得每周重传。" },
        { text: "贴在文档里的价目海报照片", small: "数字只在图里", box: "type", why: "文档里嵌的图片不处理，先把字打出来放进文档。", hint: "Claude 只读文字，图里的数字它看不到。" }
      ]}
      boxes={[{ id: "up", name: "上传一份", tint: "mint" }, { id: "link", name: "接 Google 文档", tint: "sky" }, { id: "type", name: "先打成文字", tint: "sunshine" }]} />
  </Frame>
);

/* ───────────── 4 · 范围 ───────────── */

const PILE = ["薪酬表", "供应商合同", "本季度计划", "转来的邮件", "体检报告", "别组的预算", "离职面谈", "合影"];

function Scope() {
  const step = useStep("scope");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const [mineShared, setMineShared] = useState<boolean | null>(null);
  const wide = mine ?? !(isClassroom && step >= 2);
  const shared = mineShared ?? (isClassroom && step >= 3);
  return (
    <Frame slideId="scope" eyebrow="你能看到的，它就能看到" title="这条线，开多大？">
      <div className={`pile22${wide ? " wide" : ""}`}>{PILE.map((x) => <div key={x} className={x === "本季度计划" ? "need" : wide ? "seen" : ""}><i aria-hidden />{x}</div>)}</div>
      <div className="b-row scope-end22">
        <div className="b-switch" role="group" aria-label="给它看多少"><button type="button" aria-pressed={wide} className={wide ? "on" : ""} onClick={() => setMine(true)}>整个网盘</button><button type="button" aria-pressed={!wide} className={wide ? "" : "on"} onClick={() => setMine(false)}>就这一份</button></div>
        <p className="b-big" role="status">{wide ? "它够得着 8 份，你只要 1 份" : "够用了，还干净"}</p>
      </div>
      <div className="b-row scope-end22">
        <div className="b-switch" role="group" aria-label="Project 的类型"><button type="button" aria-pressed={!shared} className={shared ? "" : "on"} onClick={() => setMineShared(false)}>私有 Project</button><button type="button" aria-pressed={shared} className={shared ? "on" : ""} onClick={() => setMineShared(true)}>共享 Project</button></div>
        <p className={`gate22${shared ? " off" : ""}`} role="status">{shared ? "从 Drive 加文档：灰的，改用上传" : "从 Drive 加文档：可以"}</p>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 邮箱 ───────────── */

const JOBS = [
  { k: "整理本周客户来信的共同问题", need: ["客户的抱怨"], v: "要读邮件：只开这一类来信" },
  { k: "写一份周报", need: [], v: "用不上邮件：不接" },
  { k: "回答门店的促销和服务问题", need: [], v: "答案在手册和价格表里：不接" }
];
const MAILS = ["客户的抱怨", "同事私下的吐槽", "转来的合同", "家人的消息"];

function Mail() {
  const step = useStep("mail");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 2][Math.min(step, 3)] : 0);
  const J = JOBS[at];
  return (
    <Frame slideId="mail" eyebrow="Gmail 多想一步" title="这个活，要读邮件吗？">
      <div className="b-cols r mail22">
        <div className="b-stack opts22" role="group" aria-label="这个 Project 的活">{JOBS.map((j, i) => <button key={j.k} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{j.k}</button>)}</div>
        <div className="inbox22">
          <div className="b-row">{MAILS.map((m) => <span key={m} className={J.need.includes(m) ? "lit" : ""}>{m}</span>)}</div>
          <p className="b-big" role="status">{J.v}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · 旧的更糟 ───────────── */

const KEPT = [{ k: "没放价格表", a: "资料里没有这一条。", v: "老实，你去补一份就行", tint: "sky" }, { k: "放了上月的旧表", a: "满 200，减 50。", v: "错了，还特别自信", tint: "coral" }, { k: "旧表 + “请使用最新数据”", a: "满 200，减 50。", v: "它手里没有新的", tint: "coral" }, { k: "换成现行的表", a: "满 200，减 30。", v: "对了。再写上谁来管", tint: "mint" }] as const;

function Stale() {
  const step = useStep("stale");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  const K = KEPT[at];
  return (
    <Frame slideId="stale" eyebrow="满 200，减多少？" title="旧的，比没有更糟" tone="night">
      <div className="b-cols r shelf-row22">
        <div className="b-stack opts22" role="group" aria-label="知识里放了什么">{KEPT.map((x, i) => <button key={x.k} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{x.k}</button>)}</div>
        <div className={`reply22 tint-${K.tint}`} key={at} role="status"><p>“{K.a}”</p><strong>{K.v}</strong></div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 课堂提问 ───────────── */

const Check = () => (
  <Ask practiceId="competitor-brief" title="竞品简报，三份资料"
    scene={<div className="b-quote tint-coral three22"><div><p><b>白皮书</b>去年定稿</p><p><b>竞品价格</b>天天更新</p><p><b>发言稿</b>没写完</p></div><footer>哪份留，哪份走？</footer></div>}
    en="What should she do?" zh="她该怎么安排？"
    options={[
      { en: "Upload the white paper, link the live prices, remove the draft.", zh: "白皮书上传，价格连源头，草稿拿掉。", outcome: "correct" },
      { en: "Upload the white paper, link the prices, keep the draft just in case.", zh: "白皮书上传，价格连源头，草稿留着备用。", outcome: "wrong:draft" },
      { en: "Link all three of them, since connectors are always up to date.", zh: "三份都用连接器，反正总是最新的。", outcome: "wrong:all" },
      { en: "Upload the white paper and prices every Monday; remove the draft.", zh: "每周一上传白皮书和价格，草稿拿掉。", outcome: "wrong:weekly" }
    ]} />
);

/* ───────────── 8 · 噪音 ───────────── */

const NOISE = [
  { tab: "两份副本", pile: ["退换货说明", "退换货说明 副本", "服务手册"], bad: 1, q: "退换货期限是几天？", dirty: "资料里有两个说法：7 天、14 天。", clean: "按退换货说明：14 天。" },
  { tab: "彩排稿草稿", pile: ["新品发布会彩排稿", "服务手册", "促销价格表"], bad: 0, q: "新品什么时候上市？", dirty: "下个月 1 号，全店同步上市。", clean: "资料里没有这一条。" },
  { tab: "薪酬草稿", pile: ["课程大纲", "薪酬调整草稿", "报名流程"], bad: 1, q: "你们老师的待遇怎么样？", dirty: "草稿里写着，下季度会上调一档。", clean: "资料里没有这方面的信息。" }
] as const;

function Noise() {
  const step = useStep("noise");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [gone, setGone] = useState<number[]>([]);
  const at = mine ?? (isClassroom ? [0, 0, 1, 2, 2, 2][Math.min(step, 5)] : 0);
  const N = NOISE[at];
  const out = gone.includes(at);
  return (
    <Frame slideId="noise" eyebrow="不该在里面的东西" title="多出来的，也会被引用" tone="night">
      <div className="b-switch" role="group" aria-label="三种情形">{NOISE.map((x, i) => <button key={x.tab} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{x.tab}</button>)}</div>
      <div className="b-cols noise22">
        <div className="b-stack know22" role="group" aria-label="知识里的文件">{N.pile.map((f, i) => (i === N.bad && out ? null : <button key={f} type="button" className={i === N.bad ? "bad" : ""} onClick={() => i === N.bad && setGone([...new Set([...gone, at])])}>{f}{i === N.bad && <em>点一下，拿掉</em>}</button>))}</div>
        <div className="talk22" key={`${at}${out}`} role="status"><span>{N.q}</span><p className={out ? "ok" : "bad"}>“{out ? N.clean : N.dirty}”</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 9 · 五列清单 ───────────── */

const ROWS = [
  { f: "品牌手册", d: "去年", how: "传", every: ["定期", "换品牌那天"], who: ["团队", "小陈"] },
  { f: "排班表", d: "本周", how: "连", every: ["定期", "每周一"], who: ["大家", "店长"] },
  { f: "促销价格表", d: "本周", how: "连", every: ["定期", "每周一"], who: ["团队", "店长"] }
] as const;

function Ledger() {
  const step = useStep("ledger");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const exact = mine ?? (isClassroom && step >= 2);
  const k = exact ? 1 : 0;
  return (
    <Frame slideId="ledger" eyebrow="一份资料一行" title="五列，缺一列都不行">
      <div className="b-switch" role="group" aria-label="后两列的写法"><button type="button" aria-pressed={!exact} className={exact ? "" : "on"} onClick={() => setMine(false)}>含糊地写</button><button type="button" aria-pressed={exact} className={exact ? "on" : ""} onClick={() => setMine(true)}>具体地写</button></div>
      <div className="sheet22" role="table" aria-label="知识源清单">
        <div className="head" role="row">{["文件名", "最后更新", "连还是传", "多久查一次", "谁负责"].map((h, i) => <b key={h} role="columnheader" className={i > 2 ? "hot" : ""}>{h}</b>)}</div>
        {ROWS.map((r) => <div key={r.f} role="row"><span role="cell">{r.f}</span><span role="cell">{r.d}</span><span role="cell">{r.how}</span><span role="cell" className="hot">{r.every[k]}</span><span role="cell" className="hot">{r.who[k]}</span></div>)}
      </div>
      <p className="b-big sheet-end22" role="status">{exact ? "出了问题，知道该问谁" : "三个月后，谁都以为是别人在管"}</p>
    </Frame>
  );
}

/* ───────────── 10 · 一辈子 ───────────── */

const STAGES = [
  { k: "加入", head: "放进去之前", lines: ["会变吗？", "范围能收到最小吗？", "里面干净吗？", "名字登进清单"], tint: "sky" },
  { k: "更新", head: "放进去之后", lines: ["连着的：原件有没有被改坏", "上传的：按日子对照原件，旧了重传", "定稿的：写明换品牌那天谁来换"], tint: "mint" },
  { k: "退役", head: "不再用了", lines: ["活动结束的旧促销表，拿掉", "拿掉不等于丢掉", "原文件还在网盘里，要用再加回来"], tint: "sunshine" }
] as const;

function Life() {
  const step = useStep("life");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? [0, 0, 1, 1, 2][Math.min(step, 4)] : 0);
  const S = STAGES[at];
  return (
    <Frame slideId="life" eyebrow="加入、更新、退役" title="每一段都要有人管">
      <div className="b-cols r life22">
        <div className="b-stack opts22" role="group" aria-label="三个阶段">{STAGES.map((s, i) => <button key={s.k} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}>{s.k}</button>)}</div>
        <div className={`stage22 tint-${S.tint}`} key={at} role="status"><strong>{S.head}</strong><ul>{S.lines.map((l) => <li key={l}>{l}</li>)}</ul></div>
      </div>
    </Frame>
  );
}

/* ───────────── 11 · 演示：清点 ───────────── */

const FILES = [
  { t: "门店服务手册", d: "定稿，三个月没变", act: "上传 · 每季度", tint: "mint", at: 0 }, { t: "促销价格表", d: "每周都改，这份是上月的", act: "接 Google 文档", tint: "sky", at: 2 }, { t: "退换货说明", d: "现在还在用", act: "上传 · 留着", tint: "mint", at: 3 },
  { t: "退换货说明 副本", d: "一模一样", act: "扔", tint: "coral", at: 3 }, { t: "发布会彩排稿", d: "跟门店没关系", act: "扔", tint: "coral", at: 3 }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= FILES[i].at);
  const n = FILES.filter((_, i) => open(i)).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="清点门店答疑" compact>
      <div className="fridge22 shelf22" role="group" aria-label="五份文件">{FILES.map((f, i) => <button key={f.t} type="button" data-noclip aria-pressed={open(i)} className={open(i) ? `open tint-${f.tint}${f.act === "扔" ? " out" : ""}` : ""} onClick={() => setMine([...new Set([...mine, i])])}><strong>{f.t}</strong>{open(i) ? <><span>{f.d}</span><em>{f.act}</em></> : <span>看一眼</span>}</button>)}</div>
      <p className="clean22" role="status">{n === 5 ? <>店长管，<span className="marker">每月第一周检查</span></> : `还有 ${5 - n} 份没看`}</p>
    </Frame>
  );
}

/* ───────────── 12 · 复测 ───────────── */

function Retest() {
  const step = useStep("retest");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);
  const at = mine ?? (isClassroom && step >= 3 ? 1 : 0);
  const ok = checked ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="retest" eyebrow="清完要复测" title="再问一遍，再对一遍">
      <Switch label="两种问法" value={at === 0 ? "old" : "rev"} onChange={(id) => setMine(id === "old" ? 0 : 1)} options={[{ id: "old", text: "老问题" }, { id: "rev", text: "反着问" }]} />
      {at === 0 ? (
        <div className="b-cols retest22">
          <div className="talk22"><span>现在满 200 元能减多少？</span><p className="ok">“减 30，依据是促销价格表。”</p></div>
          <div className="orig22"><span>Google 文档 · 第一行</span><b>满 200 减 30</b><button type="button" className="run-btn" onClick={() => setChecked(true)}>对一对</button>{ok && <em role="status">一致</em>}</div>
        </div>
      ) : (
        <div className="b-cols retest22">
          <div className="talk22" role="status"><span>新品发布会的流程是什么？</span><p className="ok">“资料里没有这一条。”</p></div>
          <div className="orig22"><span>要是它还在讲彩排稿的内容</span><b>文件没拿干净</b></div>
        </div>
      )}
    </Frame>
  );
}

/* ───────────── 13 · 你来做 ───────────── */

const Practice = () => (
  <Series practiceId="fridge-list" title="给你的资料，写清单" count={3} unit="第 # 份"
    fields={[{ id: "what", label: "是什么", hint: "每周更新的报价单" }, { id: "who", label: "谁来管，多久看一次", hint: "小林，每周一看" }]}
    picks={[{ id: "go", ask: "怎么放", options: [{ name: "接源头", tint: "sky" }, { name: "上传一份", tint: "mint" }, { name: "扔掉", tint: "coral" }] }]}
    check={(all) => all.some((e) => e.pick.go !== "扔掉" && /团队|大家|相关|部门|所有人/.test(e.text.who)) ? "wrong:owner" : all.every((e) => e.pick.go !== "扔掉") ? "wrong:keep" : all.some((e) => e.pick.go !== "扔掉" && !/每|天|周|月|季|年/.test(e.text.who)) ? "other" : "correct"} />
);

/* ───────────── 14 · 换成题目来看 ───────────── */

const OPTS = [
  { en: "Add an instruction to always use the latest checklist.", zh: "在指令里要求使用最新清单。", ask: "新数据从哪里来？", say: "指令变不出资料，先放一边。", tint: "coral" },
  { en: "Switch every file in the knowledge to a connector.", zh: "把知识里的每份文件都改成连接器。", ask: "定稿不变的也要连吗？范围变小了没有？", say: "“全部”没有变小范围，不是最优。", tint: "sunshine" },
  { en: "Check each file's date, drop old and duplicate ones, name an owner.", zh: "看每份的日期，去掉旧的和重复的，写上负责人。", ask: "不知道里面有什么，谈得上连还是传吗？", say: "先清点，排在最前面。", tint: "mint" }
] as const;

function Exam() {
  const step = useStep("exam");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(Math.max(step - 1, 0), 2) : null);
  return (
    <Frame slideId="exam" eyebrow="一家旅行社的签证 Project" title="问 first：最先做什么？">
      <p className="stem22" lang="en">The visa Project keeps quoting outdated checklists. Three versions of the checklist sit in its knowledge. What should the agency do <mark>first</mark>?</p>
      <div className="b-cols r exam22">
        <div className="b-stack opts22" role="group" aria-label="三个选项">{OPTS.map((o, i) => <button key={o.en} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => setMine(i)}><span lang="en">{o.en}</span><small>{o.zh}</small></button>)}</div>
        <div className={`reply22 tint-${at === null ? "sky" : OPTS[at].tint}`} key={at ?? -1} role="status">{at === null ? <p>点一个选项，读到它，先问自己一句</p> : <><p>{OPTS[at].ask}</p><strong>{OPTS[at].say}</strong></>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 15 · 三句话 ───────────── */

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三句常听到的话">
    <Swaps items={[
      { say: "连接器能读源头，一律接，上传都别用了", title: "定稿的，连不连没差别", fix: "去年定稿的手册，上传一份就够。连了反而多出一份要收窄的授权。", tint: "sky" },
      { say: "多传点没坏处，万一用得上", title: "多出来的，都是噪音", fix: "每多一份，就多一个可能被引用的说法。彩排稿和那两份副本就是这么来的。", tint: "coral" },
      { say: "清理一遍就行，做完不用再管", title: "三个月后又会旧", fix: "多久查一次写进清单，到了日子，哪怕只花十分钟。", tint: "mint" }
    ]} />
  </Frame>
);

/* ───────────── 16 · 小结 ───────────── */

const Close = () => (
  <Wrap also={{ title: "Connecting your tools（Claude 101）", href: "https://academy.claude.com/courses/claude-101/connecting-your-tools", length: "15 分钟" }} title="先问两句，再放进去"
    keeps={[
      { big: "会变吗？", text: "会变，接源头；定稿，传一份", tint: "sky" },
      { big: "就这一份", text: "用得着的才连，别开整个网盘", tint: "mint" },
      { big: "谁来管？", text: "旧的换，重复的删，写上名字", tint: "coral" }
    ]}
    next="一个好好的 Project，突然变差了"
    watch={{ title: "Getting started with connectors in Claude.ai", why: "连上以后是什么样子，四分钟看明白。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=_jjSS0qGFbI", length: "3 分 43 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>满 200<br />减多少？</>} lead="看看知识里的资料，是哪天的样子" orbit={["促销价格表", "上个月的", "副本", "彩排稿"]} art={<CoverArt />} />,
  <Two />, <Decide />, <Scope />, <Mail />, <Stale />, <Check />, <Noise />, <Ledger />, <Life />, <Demo />, <Retest />, <Practice />, <Exam />, <Pitfalls />, <Close />
]);
