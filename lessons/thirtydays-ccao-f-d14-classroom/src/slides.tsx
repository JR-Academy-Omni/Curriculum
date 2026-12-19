import { useState } from "react";

// Day 14 · 管好记忆，用对无痕聊天. One page per narration section, in the same order.

import { Ask, Cover, Sheet, Swaps } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const Ghost = ({ on = true }: { on?: boolean }) => (
  <svg className={`ghost14${on ? " on" : ""}`} viewBox="0 0 200 220" aria-hidden><path d="M20 210V95a80 80 0 0 1 160 0v115l-27-24-26 24-27-24-27 24-26-24z" /><circle cx="74" cy="96" r="12" /><circle cx="126" cy="96" r="12" /></svg>
);
const Book = () => <div className="book14" data-noclip><p>做招聘的</p><p>预算很紧</p><p>喜欢先看结论</p><Ghost /></div>;

/* ───────────── 2 · 三个罐子 ───────────── */

const JARS = [
  { name: "过期", label: "正在招市场经理", say: "这周计划：先筛三份简历……", truth: "招聘两个月前就结束了", tint: "coral" },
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
      <p className={`b-moral ${show(step, 3)}`}>坏了，<span className="marker">它不会提醒你</span></p>
    </Frame>
  );
}

/* ───────────── 3 · 放哪儿 ───────────── */

const PLACES = [{ name: "记忆", q: "关于我这个人", tint: "mint" }, { name: "Project", q: "关于这类活", tint: "sky" }, { name: "这次对话", q: "就用这一次", tint: "sunshine" }] as const;
const INFO = [{ t: "我习惯先看结论", to: 0 }, { t: "某客户的品牌手册", to: 1 }, { t: "周三会议的议程", to: 2 }, { t: "我在做培训工作", to: 0 }, { t: "部门统一的报告格式", to: 1 }];

function Where() {
  const step = useStep("where");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [no, setNo] = useState(-1);
  const at = mine ?? (isClassroom ? Math.min(step, 3) : 0);
  const end = at >= INFO.length;
  return (
    <Frame slideId="where" eyebrow="它是关于谁的？" title="一条信息，放哪儿？" tone="night">
      <div className={`slip14${end ? " end" : ""}`} key={at} data-noclip><span>{end ? "五条都放对了" : INFO[at].t}</span></div>
      <div className="b-three place14" role="group" aria-label="放哪儿">{PLACES.map((p, i) => <button key={p.name} type="button" disabled={end} className={`tint-${p.tint}${no === i ? " no" : ""}`} onClick={() => { if (INFO[at].to === i) { setMine(at + 1); setNo(-1); } else { setMine(at); setNo(i); } }}><strong>{p.name}</strong><span>{p.q}</span><em data-noclip>{INFO.map((x, k) => k < at && x.to === i ? <i key={x.t} /> : null)}</em></button>)}</div>
      <p className="b-mid place-say" role="status">{no >= 0 ? "再问一句：它关于人、关于活，还是就这一次？" : <span className={show(step, 4)}>Project 默认也会参考账号记忆，想分开，去项目页关掉</span>}</p>
    </Frame>
  );
}

/* ───────────── 4 · 小幽灵 ───────────── */

const LAMPS = [{ t: "进聊天记录", off: true }, { t: "进记忆", off: true }, { t: "内容发给 Claude", off: false }, { t: "公司规定管着", off: false }];

function GhostPage() {
  const step = useStep("ghost");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const on = mine ?? (isClassroom && step >= 1);
  return (
    <Frame slideId="ghost" eyebrow="无痕聊天" title={on ? "灭了两盏，亮着两盏" : "打开它，哪几盏会灭？"} tone="night">
      <div className="b-cols r ghostrow">
        <button type="button" className="flip14" aria-pressed={on} onClick={() => setMine(!on)}><Ghost on={on} /><b>{on ? "无痕，开着" : "点一下，打开无痕"}</b></button>
        <div className="lamps14">{LAMPS.map((l) => <div key={l.t} className={on && l.off ? "off" : ""}><i aria-hidden /><b>{l.t}</b></div>)}</div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>管留不留痕，<span className="marker">不管能不能发</span></p>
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
  const taught = isClassroom ? (step >= 3 ? 6 : step >= 2 ? 1 : 0) : 0;
  const shown = (i: number) => i in mine || i < taught;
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
      { id: "old", label: "原来写的", hint: "正在招市场经理", tint: "coral" }, { id: "now", label: "现在改成", hint: "删掉，或者“在做新人培训”", tint: "mint" },
      { id: "ghost", label: "我开无痕的时候", hint: "随便问点和工作没关系的", tint: "sky" }
    ]}
    pick={{ ask: "开了无痕，公司的数据规定还算数吗？", options: ["不用管了", "照样算数"] }}
    empty="你的整理记录" check={(v, p) => p !== "照样算数" ? "wrong:rules" : v.old === v.now ? "wrong:same" : Object.values(v).some((x) => x.length < 2) || Object.values(v).length < 3 || (v.ghost ?? "").length < 4 ? "other" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个念头，划掉" tone="night">
    <Swaps items={[
      { say: "无痕，就等于保密", title: "话，已经说出去了", fix: "它只是不留在你的记录和记忆里。能不能发，看公司规定。", tint: "sky" },
      { say: "看了一眼，还行吧", title: "找那条“哪来的？”", fix: "过期的项目、变了的情况、想不起来的偏好，专找这三种。", tint: "sunshine" },
      { say: "客户资料全塞进记忆", title: "一个客户，一个 Project", fix: "个人记忆跟着你走，走到哪儿，说到哪儿。", tint: "coral" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="小本子，常翻翻"
    keeps={[
      { big: "会坏", text: "过期、记偏、串味，该改改，该删删", tint: "coral" },
      { big: "看关于谁", text: "人放记忆，活放 Project，一次的留对话", tint: "mint" },
      { big: "小幽灵", text: "管留不留痕，不管能不能发", tint: "sky" }
    ]}
    next="前三个域，做个体检。别紧张，不是判决。"
    read={{ title: "Use Claude’s chat search and memory", why: "记忆在哪看、怎么改、怎么删，官方步骤都在这儿。不看也不影响今天的内容。", href: "https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context", length: "10 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>它记着的你<br />还是你吗？</>} lead="翻翻小本子，见见小幽灵" orbit={["换岗了", "哪来的？", "三个月前", "无痕"]} art={<Book />} />,
  <Stale />, <Where />, <GhostPage />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
