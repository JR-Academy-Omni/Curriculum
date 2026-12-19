import { useState } from "react";

// Day 26 · 敏感数据，先处理再上传. One page per narration section, in the same order.

import { Ask, Cover, Series, Sorter, Swaps } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const CoverArt = () => <div className="cover26" data-noclip>{[["姓名", "周", 1], ["手机", "0412", 1], ["部门", "运营", 0], ["工资", "8", 1], ["入职", "2023", 0]].map(([k, v, black]) => <p key={k as string}><b>{k}</b><span className={black ? "black" : ""}>{black ? "" : v}</span></p>)}<i>先别拖！</i></div>;

/* ───────────── 2 · 分级 ───────────── */

const Level = () => (
  <Frame slideId="level" eyebrow="先分级" title="这张，放哪一格？" compact>
    <Sorter className="lv26" end="分好了。再问一句：规定许不许？"
      items={[
        { text: "官网上的课程介绍", box: "pub", why: "谁都看得到，公开。", hint: "网上本来就有的，再想想？" }, { text: "下周的内部排班", box: "in", why: "不外传，也不怕同事看，内部。", hint: "泄露了不至于出大事，可也不给外人看。" },
        { text: "给客户的报价合同", box: "conf", why: "传出去，生意就难做了，保密。", hint: "对手要是看到了呢？" }, { text: "员工的身份证号", box: "law", why: "法律管着的个人信息，最高一级。", hint: "这个，法律专门管着。" },
        { text: "供应商名单", small: "像内部，又像保密", box: "conf", why: "拿不准，就按高一级算。对！", hint: "拿不准的时候，往高处放，还是往低处放？" }
      ]}
      boxes={[{ id: "pub", name: "公开", tint: "mint" }, { id: "in", name: "内部", tint: "sky" }, { id: "conf", name: "保密", tint: "sunshine" }, { id: "law", name: "受监管", note: "法律管着", tint: "coral" }]} />
  </Frame>
);

/* ───────────── 3 · 五十个人 ───────────── */

// Who still fits after each clue, exact and coarse. Dot 17 is 老周.
const LEFT = [[...Array(50).keys()], [3, 11, 17, 24, 38, 45], [17, 38], [17]];
const WIDE = [LEFT[0], LEFT[1], [3, 17, 24, 38, 45], [3, 17, 38, 45]];
const CLUES = [["财务部", "财务部"], ["2019 年 3 月 4 日入职", "2019 年前后入职"], ["月薪 23,500", "两万到三万"]];

function Who() {
  const step = useStep("who");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ n: number; soft: boolean } | null>(null);
  const { n, soft } = mine ?? { n: isClassroom ? [0, 2, 3, 3][Math.min(step, 3)] : 0, soft: isClassroom && step >= 3 };
  const left = (soft ? WIDE : LEFT)[n];
  return (
    <Frame slideId="who" eyebrow="表里没有名字" title="他是谁？" tone="night">
      <div className="b-cols l crowd-row26">
        <div className="crowd26" role="img" aria-label={`还剩 ${left.length} 个人`}>{LEFT[0].map((i) => <i key={i} className={left.includes(i) ? (left.length === 1 ? "him" : "") : "out"} />)}</div>
        <div className="b-stack clues26">
          {CLUES.map((c, i) => <button key={i} type="button" disabled={i > n} aria-pressed={i < n} className={i < n ? "on" : ""} onClick={() => setMine({ n: i < n ? i : i + 1, soft })}>{c[soft ? 1 : 0]}</button>)}
          <p className="left26" role="status"><b>{left.length}</b>{left.length === 1 ? "这不是老周吗！" : n === 0 ? "个人，点一条线索" : "个人"}</p>
          <button type="button" className="run-btn" disabled={n < 3} onClick={() => setMine({ n, soft: !soft })}>{soft ? "换回准确的" : "改粗一点"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 一条线 ───────────── */

const WAYS = [{ k: "先传，再让它去掉名字", end: "名字，已经过去了" }, { k: "没让它看，只算个数", end: "不过去，它怎么算？" }, { k: "开无痕聊天再传", end: "不留痕，可还是过去了" }, { k: "自己先处理，再传", end: "过去的，没有名字" }];

function Order() {
  const step = useStep("order");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(step, 4) - 1 : -1);
  const ok = at === 3;
  return (
    <Frame slideId="order" eyebrow="过去了，就算给出去了" title="过了这条线，回不来">
      <div className={`line26${at >= 0 ? " go" : ""}${ok ? " ok" : ""}`}><span>你的电脑</span><span>它那边</span><i className="fence" aria-hidden /><div key={at} className="file26" aria-hidden><b>{ok ? "E001" : "周建国"}</b><b>{ok ? "—" : "0412 339 …"}</b><u /><u /></div></div>
      <p className="b-big line-end26" role="status">{at >= 0 ? WAYS[at].end : "挑一种，看看过去了什么"}</p>
      <div className="b-four ways26" role="group" aria-label="四种做法">{WAYS.map((w, i) => <button key={w.k} type="button" aria-pressed={i === at} className={i === at ? (i === 3 ? "ok" : "on") : ""} onClick={() => setMine(i)}>{w.k}</button>)}</div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="city-count" title="数一数，哪个城市人最多"
    scene={<div className="b-quote tint-sky cols26"><div>{["姓名", "手机", "邮箱", "城市", "备注"].map((x) => <i key={x}>{x}</i>)}</div><footer>只想知道一件事：<br />哪个城市来的人最多？</footer></div>}
    en="Which columns should he keep?" zh="他该留哪几列？"
    options={[
      { en: "All five, because Claude can ignore what it does not need.", zh: "五列都留，用不着的 Claude 会自己忽略。", outcome: "wrong:all" },
      { en: "City and notes, since notes may explain the numbers.", zh: "城市和备注，备注可能说明原因。", outcome: "wrong:notes" },
      { en: "Name and city, so that duplicates are easy to spot.", zh: "姓名和城市，方便看出重复的。", outcome: "wrong:names" },
      { en: "Only the city column, with nothing else.", zh: "只留城市这一列。", outcome: "correct" }
    ]} />
);

/* ───────────── 6 · 一列一列 ───────────── */

const COLS = [
  { k: "姓名", v: "周建国", act: "删", now: "" }, { k: "工号", v: "20319", act: "换", now: "E001" }, { k: "身份证", v: "1101…", act: "删", now: "" }, { k: "手机", v: "0412…", act: "删", now: "" },
  { k: "部门", v: "财务", act: "留", now: "财务" }, { k: "入职", v: "3月4日", act: "换", now: "2019" }, { k: "月薪", v: "23,500", act: "换", now: "2–3万" }, { k: "原因", v: "“跟周…”", act: "读", now: "自己读" }
];
const ACT26: Record<string, string> = { 删: "tint-coral", 换: "tint-sky", 留: "tint-mint", 读: "tint-sunshine" };

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && (step >= 3 || (step >= 2 && i < 7)));
  const n = COLS.filter((_, i) => on(i)).length;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="离职表，一列一列来" compact>
      <p className="b-me ask26">只给你列名，没有数据。哪列删，哪列换，哪列留？</p>
      <div className="table26" role="group" aria-label="八列">{COLS.map((c, i) => <button key={c.k} type="button" data-noclip aria-pressed={on(i)} className={on(i) ? `on ${ACT26[c.act]}${c.act === "删" ? " gone" : ""}` : ""} onClick={() => setMine([...new Set([...mine, i])])}><b>{c.k}</b><span>{on(i) ? c.now : c.v}</span><em>{on(i) ? c.act : "?"}</em></button>)}</div>
      <p className="end26" role="status">{n === 8 ? <>在自己电脑上删好，<span className="marker">再问规定能不能传</span></> : "想知道：哪个部门，干多久就走，为什么"}</p>
    </Frame>
  );
}

/* ───────────── 7 · 你的表 ───────────── */

const Practice = () => (
  <Series practiceId="four-columns" title="你手边那张表，挑四列" count={4} unit="第 # 列"
    fields={[{ id: "col", label: "列名", hint: "手机号" }, { id: "why", label: "这次用不用得着", hint: "只看哪个城市人多，用不着" }]}
    picks={[
      { id: "lv", ask: "哪一级", options: [{ name: "公开", tint: "mint" }, { name: "内部", tint: "sky" }, { name: "保密", tint: "sunshine" }, { name: "受监管", tint: "coral" }] },
      { id: "act", ask: "怎么处理", options: [{ name: "删", tint: "coral" }, { name: "换掉", tint: "sky" }, { name: "留", tint: "mint" }] }
    ]}
    check={(all) => all.some((e) => /姓名|名字|手机|电话|身份证|邮箱|地址|生日|病/.test(e.text.col) && /公开|内部/.test(e.pick.lv)) ? "wrong:low" : all.some((e) => e.pick.lv === "受监管" && e.pick.act === "留") ? "wrong:keepid" : all.some((e) => /感觉|不太好|不舒服|随便|看着/.test(e.text.why)) ? "wrong:feel" : all.some((e) => e.text.why.trim().length < 4) ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="别骗自己" tone="night">
    <Swaps items={[
      { say: "这表也没啥吧", title: "先翻规定", fix: "没写，就去问负责的人。问到之前，按高一级处理。", tint: "sky" },
      { say: "备注那列，不重要", title: "名字就藏在那儿", fix: "人手写的，什么都可能有。用不着就删，要用先自己读。", tint: "sunshine" },
      { say: "传错了，悄悄删掉", title: "说出来", fix: "按公司流程上报。早一点说，就早一点能补。", tint: "coral" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="手，停一下"
    keeps={[
      { big: "往高放", text: "拿不准是哪一级，按高的算", tint: "sunshine" },
      { big: "先处理", text: "用不着的删，认得出人的换", tint: "sky" },
      { big: "再过线", text: "过去了，就算给出去了", tint: "coral" }
    ]}
    next="没规定，还是没人知道有规定？"
    read={{ title: "Claude for Nonprofits: Data handling and your AI use policy", why: "看“What data goes into Claude?”那一段，先分清哪些会进去。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/claude-for-nonprofits-data-handling-and-your-ai-use-policy", length: "25 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>两秒钟<br />之前</>} lead="表格拖进去之前，先做三件事" orbit={["三点要！", "就算个数", "没啥吧", "开无痕？"]} art={<CoverArt />} />,
  <Level />, <Who />, <Order />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
