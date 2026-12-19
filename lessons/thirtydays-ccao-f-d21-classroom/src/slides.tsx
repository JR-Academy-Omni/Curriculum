import { useState } from "react";

// Day 21 · 配一个 Project. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sheet, Sorter, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* ───────────── 2 · 桌子 ───────────── */

const THINGS = [
  { id: "note", name: "指令", role: "每次都要守的规矩", eg: "语气亲切，别超过三百字", tint: "sunshine" }, { id: "shelf", name: "知识", role: "要用的时候去查", eg: "手册、价目表、课程大纲", tint: "sky" },
  { id: "recipe", name: "Skill", role: "照着做的步骤", eg: "先核对，再写，最后列变更", tint: "mint" }, { id: "book", name: "项目记忆", role: "聊过的，它自己记", eg: "别的 Project 翻不到", tint: "bubblegum" }
] as const;

/** The desk: a note on the wall, a shelf, a recipe card and a notebook. `on` marks what has been looked at. */
function Desk({ on, pick }: { on: (i: number) => boolean; pick?: (i: number) => void }) {
  const art = [
    <div key="n" className="note21" aria-hidden><i /><i /><i /></div>, <div key="s" className="shelf21" aria-hidden>{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}</div>,
    <div key="r" className="recipe21" aria-hidden><b>1</b><b>2</b><b>3</b></div>, <div key="b" className="book21" aria-hidden><i /></div>
  ];
  return (
    <div className="desk21">
      {THINGS.map((t, i) => pick
        ? <button key={t.id} type="button" aria-pressed={on(i)} aria-label={t.name} className={`thing21 ${t.id}${on(i) ? ` on tint-${t.tint}` : ""}`} onClick={() => pick(i)}>{art[i]}<strong>{on(i) ? t.name : "这是什么？"}</strong></button>
        : <div key={t.id} className={`thing21 ${t.id} on tint-${t.tint}`}>{art[i]}</div>)}
      <div className="top21" aria-hidden />
    </div>
  );
}

function DeskPage() {
  const step = useStep("desk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const at = last ?? (isClassroom ? Math.min(step, 5) - 1 : -1);
  const T = at >= 0 && at < 4 ? THINGS[at] : null;
  return (
    <Frame slideId="desk" eyebrow="一个 Project" title="桌上四样东西" tone="night">
      <Desk on={(i) => mine.includes(i) || (isClassroom && step >= i + 1)} pick={(i) => { setLast(i); setMine([...new Set([...mine, i])]); }} />
      <div className={`tell21${T ? ` tint-${T.tint}` : ""}`} key={at} role="status">{T ? <><strong>{T.role}</strong><span>{T.eg}</span></> : <strong>点一样，看看它管什么</strong>}</div>
    </Frame>
  );
}

/* ───────────── 3 · 淹没 ───────────── */

function Bury() {
  const step = useStep("bury");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const n = mine ?? (isClassroom ? [0, 1, 4, 0, 0, 0][Math.min(step, 5)] : 0);
  const rev = mine === null && isClassroom && step >= 4;
  return (
    <Frame slideId="bury" eyebrow="看得见，不等于顾得上" title="那句规矩，去哪儿了？">
      <div className="b-cols wall-row21">
        <div className="wall21" data-noclip>
          {rev ? <div className="doc21"><b>知识文件 · 第 3 页</b><i /><i /><p>别超过三百字</p><i /><i /></div> : <p className="rule21">别超过三百字</p>}
          {Array.from({ length: n * 3 }, (_, i) => <i key={i} data-noclip aria-hidden style={{ left: `${(i * 37) % 62}%`, top: `${(i * 23) % 56}%`, transform: `rotate(${((i * 7) % 13) - 6}deg)` }} />)}
        </div>
        <div className="b-stack">
          <p className="b-num">{n * 10}<small> 页上墙</small></p>
          <p className="b-big" role="status">{rev ? "夹在资料里，只当参考" : n === 0 ? "规矩，一抬头就看见" : n < 3 ? "有点乱了……" : "规矩？什么规矩？"}</p>
          <div className="b-row"><button type="button" className="run-btn" disabled={n >= 4} onClick={() => setMine(n + 1)}>再贴十页</button><button type="button" className="b-pill" disabled={n === 0} onClick={() => setMine(0)}>搬回书架</button></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 下周 ───────────── */

const LINES = [{ t: "读者是报名的学员", keep: true }, { t: "周四晚上八点开课", keep: false }, { t: "三百字以内，要贴进群里", keep: true }, { t: "这周讲 Excel 函数", keep: false }, { t: "资料里没有，就说没有", keep: true }];

function Week() {
  const step = useStep("week");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [turned, setTurned] = useState(false);
  const flip = turned || (isClassroom && step >= 2);
  const right = LINES.every((l, i) => l.keep !== mine.includes(i));
  return (
    <Frame slideId="week" eyebrow="写进指令，还是当场说" title="下周，还成立吗？" tone="night">
      <div className="week21">
        <div className={`cal21${flip ? " flip" : ""}`} aria-hidden><b>{flip ? "下周" : "这周"}</b><i /></div>
        <div className="lines21" role="group" aria-label="五句交代">{LINES.map((l, i) => <button key={l.t} type="button" disabled={flip} aria-pressed={mine.includes(i)} className={`${mine.includes(i) ? "pick" : ""}${flip ? (l.keep ? " stay" : " fall") : ""}`} onClick={() => setMine(mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i])}><span>{l.t}</span>{flip && <em>{l.keep ? "写进指令" : "当场说"}</em>}</button>)}</div>
      </div>
      <div className="b-row end21"><button type="button" className="run-btn" disabled={!flip && !mine.length} onClick={() => { setTurned(!flip); if (flip) setMine([]); }}>{flip ? "再挑一次" : "翻到下周"}</button><p className="b-mid" role="status">{flip ? (mine.length ? (right ? "全挑对了！" : "对照一下，哪句看走眼了") : "三句留下，两句作废") : "点出下周就作废的"}</p></div>
    </Frame>
  );
}

/* ───────────── 书架 / Skill ───────────── */

const Shelf = () => (
  <Frame slideId="shelf" eyebrow="知识这一格" title="放不放进书架？" compact>
    <Judge yes="放知识" no="不放" items={[
      { say: "四十页的员工手册", truth: true, why: "要翻着查，是资料，放知识。" },
      { say: "回复一律用“你”，不用“您”", truth: false, why: "每次都要守，是规矩，放指令。" },
      { say: "产品价目表", truth: true, why: "报价时去翻，是资料，放知识。" },
      { say: "这一次要写的主题", truth: false, why: "只管这一次，当次请求里说。" }
    ]} />
  </Frame>
);

const SkillPage = () => (
  <Frame slideId="skill" eyebrow="两样容易混" title="被查阅，还是被执行？" compact>
    <Sorter className="sk21" end="分好了。查的放书架，做的做成 Skill。"
      items={[
        { text: "员工手册", box: "look", why: "要用时翻一翻，被查阅。", hint: "它是翻着找答案的，还是照着一步步做的？" },
        { text: "投诉回复的三个固定步骤", box: "run", why: "每一步都得走一遍，被执行。", hint: "漏一步就等于没做，它是查的，还是做的？" },
        { text: "产品参数表", box: "look", why: "要用时查一行，被查阅。", hint: "有人会照着它一步步操作吗？" },
        { text: "每周日报的固定四步", box: "run", why: "每次都照着走，被执行。", hint: "每次都一样的动作，是查，还是做？" },
        { text: "客户常见问题汇总", box: "look", why: "有人问了就去找，被查阅。", hint: "它回答“有什么”，还是“怎么做”？" }
      ]}
      boxes={[{ id: "look", name: "被查阅", note: "放知识", tint: "sky" }, { id: "run", name: "被执行", note: "做成 Skill", tint: "mint" }]} />
  </Frame>
);

/* ───────────── 写指令 ───────────── */

const SIX = ["做什么", "给谁看", "多长什么格式", "什么语气", "必须守的规矩", "资料里没有怎么办"];
const WRITE = [{ k: "给谁看", bad: "读者是学员", good: "已报名、白天上班、用手机看群消息的成年人" }, { k: "格式", bad: "简短一点", good: "三百字以内，分三小段" }, { k: "语气", bad: "专业", good: "像班主任在群里提醒" }];

function Write() {
  const step = useStep("write");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="write" eyebrow="一份指令回答六件事" title="把含糊的词，换成能核对的" compact>
      <div className="chips21">{SIX.map((x, i) => <span key={x}>{x}</span>)}</div>
      <div className="rows21" role="group" aria-label="三个含糊的词">{WRITE.map((w, i) => (
        <button key={w.k} type="button" aria-pressed={on(i)} className={on(i) ? "on" : ""} onClick={() => setMine(mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i])}>
          <b>{w.k}</b><span>{on(i) ? w.good : w.bad}</span><em>{on(i) ? "能核对" : "含糊，点一下换"}</em>
        </button>
      ))}</div>
    </Frame>
  );
}

function Why() {
  const step = useStep("why");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const on = mine ?? (isClassroom ? [false, true, false, true][Math.min(step, 3)] : true);
  return (
    <Frame slideId="why" eyebrow="规矩后面跟一句原因" title="只有数字，和有原因" compact>
      <div className="b-cols fill why21">
        <div className="slip21"><b>一条规矩</b><p>不超过 200 字</p>
          <button type="button" aria-pressed={on} className={on ? "on" : ""} onClick={() => setMine(!on)}><span>因为会贴进手机短信</span><i aria-hidden /></button></div>
        <div className="b-stack chat21">
          <p className="b-me">这周的内容特别多，写通知。</p>
          <p className={`b-ai ${on ? "good" : "bad"}`} key={String(on)} role="status">{on ? "更有可能：先舍掉次要的，把重点留在 200 字内。" : "只剩字面上的 200 字。字面管不到的地方，靠猜。"}</p>
          <p className="b-mid">{on ? "知道为什么，就知道怎么取舍" : "猜对是运气"}</p>
        </div>
      </div>
    </Frame>
  );
}

function Clash() {
  const step = useStep("clash");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const gone = mine ?? (isClassroom && step >= 2 ? [0] : []);
  const both = gone.length === 0;
  const flip = (i: number) => setMine(gone.includes(i) ? gone.filter((x) => x !== i) : [...gone, i]);
  const RULES = ["尽量详细", "不超过 200 字，因为要贴进群里"];
  return (
    <Frame slideId="clash" eyebrow="规矩一多，会打架" title="两条拉扯，Claude 只好猜" tone="night" compact>
      <div className="clash21">
        <div className="rules21" role="group" aria-label="两条规矩">{RULES.map((r, i) => <button key={r} type="button" aria-pressed={!gone.includes(i)} className={gone.includes(i) ? "out" : ""} onClick={() => flip(i)}>{r}<em>{gone.includes(i) ? "删掉了" : "点一下删掉"}</em></button>)}
          <p className={`miss21 ${show(step, 2)}`}>资料里没有的，直接说没有，再说需要谁来补</p></div>
        <div className="days21" aria-label="三天的回复长度">{["周一", "周二", "周三"].map((d, i) => <div key={d}><i className={both ? `wob${i}` : gone.includes(0) ? "short" : "long"} /><b>{d}</b></div>)}</div>
      </div>
      <p className="b-mid clash-say21" role="status">{both ? "今天长，明天短" : gone.length === 2 ? "没有规矩，更没谱" : "只留一条，长度稳定了"}</p>
    </Frame>
  );
}

const LINES2 = [{ t: "读者是已报名的学员", to: "" }, { t: "三百字以内，因为要贴进群里", to: "" }, { t: "员工手册全文，四十页", to: "搬去知识" }, { t: "先核对，再写，再列变更", to: "留给 Skill" }, { t: "这周讲 Excel 函数", to: "删掉，当次说" }, { t: "资料里没有，就说没有", to: "" }];

function Short() {
  const step = useStep("short");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const out = (i: number) => LINES2[i].to !== "" && (mine.includes(i) || (isClassroom && step >= 2));
  const left = LINES2.filter((_, i) => !out(i)).length;
  const all = LINES2.every((l, i) => l.to === "" || out(i));
  return (
    <Frame slideId="short" eyebrow="一屏以内" title="哪几行不该在这儿？" compact>
      <div className="short21">
        <div className={`page21${all ? " fit" : ""}`}>{LINES2.map((l, i) => (
          <button key={l.t} type="button" className={out(i) ? "gone" : ""} onClick={() => setMine([...new Set([...mine, i])])}><span>{l.t}</span><em>{out(i) ? l.to : l.to === "" ? "每次都成立" : "点一下"}</em></button>
        ))}</div>
        <p className="b-mid" role="status">{all ? "只剩每次都成立的，一屏装得下" : `还有 ${left} 行，哪几行是别的东西？`}</p>
      </div>
    </Frame>
  );
}

function Split() {
  const step = useStep("split");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"one" | "two" | null>(null);
  const way = mine ?? (isClassroom && step >= 3 ? "two" : "one");
  return (
    <Frame slideId="split" eyebrow="一件事一个 Project" title="两个班，放一起行吗？" compact>
      <Switch label="放一起，还是分开" value={way} onChange={setMine} options={[{ id: "one", text: "放在一个 Project" }, { id: "two", text: "各建一个" }]} />
      <div className="split21">
        <div className={`proj21 ${way}`}>
          <div><b>A 公司班</b><span>3 月 3 日开课</span></div>
          {way === "one" ? null : <hr aria-hidden />}
          <div><b>B 公司班</b><span>3 月 10 日开课</span></div>
          <small className={show(step, 2)}>记忆也在同一个本子里</small>
        </div>
        <div className="b-stack chat21"><p className="b-me">B 公司的通知，几号开课？</p>
          <p className={`b-ai ${way === "one" ? "bad" : "good"}`} key={way} role="status">{way === "one" ? "两家的日期都在手边，A 公司的 3 月 3 日可能被带进来。" : "手边只有 B 公司的资料：3 月 10 日。"}</p></div>
      </div>
      <p className={`share21 ${show(step, 5)}`}>共享给同事：他们看得到里面的知识和指令</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="onboarding-qa" title="新员工问答，怎么摆？"
    scene={<div className="b-quote tint-sky hands21"><div aria-hidden><i>三十页手册</i><i>用“你”，最多五句</i><i>先确认，再列，最后附</i></div><footer>三样东西<br />各放哪儿？</footer></div>}
    en="Which setup works best?" zh="怎么安排最好？"
    options={[
      { en: "Put all three in the instructions, where Claude always sees them.", zh: "三样都放指令，Claude 总能看到。", outcome: "wrong:all" },
      { en: "Handbook in knowledge, rule in instructions, sequence as a Skill.", zh: "手册进知识，规矩进指令，顺序做成 Skill。", outcome: "correct" },
      { en: "Put all three in knowledge, with the rule on the first page.", zh: "三样都进知识，规矩写在第一页。", outcome: "wrong:rule" },
      { en: "Upload the handbook, and type the rule and sequence each time.", zh: "手册上传，规矩和顺序每次都打一遍。", outcome: "wrong:type" }
    ]} />
);

/* ───────────── 6 · 通知助手 ───────────── */

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const on = mine ?? !(isClassroom && step >= 4);
  const asked = !isClassroom || step >= 4 || mine !== null;
  const lines = ["写每周的课程通知", "给已经报名的成年学员看", "亲切，像班主任在群里提醒", "三百字以内，因为要贴进微信群", "结尾留出报名链接的位置"];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="课程通知助手" compact>
      <div className="b-cols fill demo21">
        <div className="slip21"><b>指令</b>{lines.map((x, i) => <p key={x} className={show(step, i < 3 ? 1 : 2)}>{x}</p>)}
          <button type="button" aria-pressed={on} className={on ? "on" : ""} onClick={() => setMine(!on)}><span>资料里没有的，直接说没有</span><i aria-hidden /></button>
          <small className={`file21 ${show(step, 3)}`}>知识：课程大纲、上课时间表</small></div>
        <div className="b-stack chat21">
          <p className={`b-me ${show(step, 3)}`}>这周讲 Excel 函数，周四晚八点开课，写通知。</p>
          <p className={`b-ai good ${show(step, 3)}`}>稿子在三百字内，结尾留着报名链接的位置。</p>
          {asked && <p className="b-me">周五补课几点？</p>}
          {asked && <p className={`b-ai ${on ? "good" : "bad"}`} key={String(on)} role="status">{on ? "资料里没有补课安排，需要你补充。" : "周五晚上七点补课，别迟到哦！"}</p>}{asked && <p className="b-mid">{on ? "老实，好同事" : "七点？谁说的？"}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 自己的桌子 ───────────── */

const Practice = () => (
  <Sheet practiceId="my-project" title="收拾你的桌子"
    fields={[
      { id: "job", label: "帮我做什么，给谁看", hint: "写每周课程通知，给报名的学员", tint: "coral" }, { id: "rule", label: "便签：规矩", hint: "三百字以内，因为要贴进群里；没有就说没有", tint: "sunshine", rows: 3 },
      { id: "doc", label: "书架：资料", hint: "课程大纲、上课时间表", tint: "sky" }, { id: "skill", label: "菜谱：步骤", hint: "核对时间，写通知，列出变更", tint: "mint" }
    ]}
    pick={{ ask: "又接了一家不相关的客户，怎么办？", options: ["放一起，省事", "另建一个"] }}
    empty="你的桌子，在这儿" copy="复制去用"
    check={(v, p) => p !== "另建一个" ? "wrong:mix" : (v.rule ?? "").length > 220 ? "wrong:paste" : /详尽|详细|完整/.test(v.rule ?? "") && /简短|简洁|以内|不超过/.test(v.rule ?? "") ? "wrong:fight" : ["job", "rule", "doc", "skill"].some((k) => (v[k] ?? "").length < 4) ? "other" : "correct"} />
);

function Pitfalls() {
  const step = useStep("pitfalls");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const items = [
    { say: "聊天里说一句“以后都别超过三百字”", title: "规矩写进指令", fix: "记忆怎么归纳、留下哪几句，你不一定控制得住。每次都要生效的，写进指令。", tint: "sunshine" },
    { say: "Skill 只属于某一个 Project", title: "Skill 到处能用", fix: "它在 Claude 里通用，用不用得上，看眼前的事相不相关。", tint: "mint" },
    { say: "put everything in the instructions", title: "先停一下", fix: "看到 everything、all，问它：这堆里，有没有要被查阅的，有没有要被照着做的？", tint: "coral" }
  ];
  const on = picked ?? (isClassroom ? Math.min(step, 2) : 0);
  return (
    <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="收拾完的三个坑" tone="night">
      <div className="b-swaps">
        <div className="b-thoughts" role="group" aria-label="三个坑">
          {items.map((it, i) => <button key={it.say} type="button" aria-pressed={i === on} className={`${i === on ? "on" : ""}${isClassroom && step > i ? " seen" : ""}`} onClick={() => setPicked(i)}>{it.say}</button>)}
        </div>
        <div key={on} className={`b-answer tint-${items[on].tint}`} role="status"><strong>{items[on].title}</strong><p>{items[on].fix}</p></div>
      </div>
    </Frame>
  );
}

const Close = () => (
  <Wrap also={{ title: "Introduction to projects（Claude 101）", href: "https://academy.claude.com/courses/claude-101/introduction-to-projects", length: "15 分钟" }} title="桌子，收拾好了"
    keeps={[
      { big: "各就各位", text: "规矩进指令，资料进知识，步骤成 Skill", tint: "sky" },
      { big: "下周呢？", text: "还成立，写进指令；作废的，当场说", tint: "sunshine" },
      { big: "分开", text: "不相关的活，各用各的 Project", tint: "coral" }
    ]}
    next="书架上那本，是不是过期了？"
    read={{ title: "Intro to Projects", why: "七分钟官方短片，边看边把自己的搭起来。不看也不影响今天的内容。", href: "https://academy.claude.com/tutorials/intro-to-projects", length: "7 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>每周五的<br />那五分钟</>} lead="存进一个 Project，下周不用再说" orbit={["第三遍了", "谁来看？", "照着做", "别超字数"]} art={<Desk on={() => true} />} />,
  <DeskPage />, <Bury />, <Shelf />, <SkillPage />, <Check />, <Week />, <Write />, <Why />, <Clash />, <Short />, <Split />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
