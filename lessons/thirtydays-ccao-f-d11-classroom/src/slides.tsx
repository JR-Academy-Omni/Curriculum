import { useState } from "react";

// Day 11 · 这件活，用哪几样功能. One page per narration section, in the same order.

import { Ask, Cover, Series, Swaps, type Tint } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const TOOLS: { name: string; tint: Tint; does: string; eg: string }[] = [
  { name: "对话", tint: "coral", does: "问一次，答一次", eg: "“这句英文怎么说更客气？”" },
  { name: "Projects", tint: "sky", does: "一类活的工作间", eg: "客户 A 的资料和规矩，都放这儿" },
  { name: "记忆", tint: "mint", does: "记住你这个人", eg: "你做运营，喜欢先看结论" },
  { name: "连接器", tint: "sunshine", does: "去别的系统里拿资料", eg: "Drive 里那张天天变的表" },
  { name: "Research", tint: "bubblegum", does: "查很多来源，写成报告", eg: "十几家机构的规定，逐条带引用" },
  { name: "Artifacts", tint: "coral", does: "能反复改的成品", eg: "活动页面，改三轮还是同一份" },
  { name: "代码执行", tint: "sky", does: "真的去算", eg: "两百条反馈，占比多少" },
  { name: "Skills", tint: "mint", does: "打包好的一套做法", eg: "每周照同一套步骤出周报" }
];

const Box = () => <div className="box11" data-noclip>{TOOLS.map((t) => <span key={t.name} className={`tint-${t.tint}`}>{t.name}</span>)}</div>;

/* ───────────── 2 · 八样 ───────────── */

function Eight() {
  const step = useStep("eight");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const lit = isClassroom ? [[0], [1, 2], [3, 4], [5, 6, 7]][Math.min(step, 3)] : [];
  const at = picked ?? (lit.length ? lit[0] : 1);
  const t = TOOLS[at];
  return (
    <Frame slideId="eight" eyebrow="工具箱" title="八样，各管一段">
      <div className="eight">
        <div className="keys11" role="group" aria-label="八样功能">{TOOLS.map((x, i) => <button key={x.name} type="button" aria-pressed={i === at} className={`tint-${x.tint}${i === at ? " on" : ""}${lit.includes(i) ? " lit" : ""}`} onClick={() => setPicked(i)}>{x.name}</button>)}</div>
        <div className={`card11 tint-${t.tint}`} key={at} role="status"><strong>{t.does}</strong><p>{t.eg}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 三扇门 ───────────── */

const KINDS = [{ name: "规则", sub: "一直生效", put: "Project 指令", tint: "sky" }, { name: "做法", sub: "用到才叫", put: "Skill", tint: "mint" }, { name: "计算", sub: "要准", put: "代码执行", tint: "sunshine" }] as const;
const SAYS = [
  { t: "所有回复，都用新人看得懂的话。", k: 0, no: "“所有回复”，是一直都要，还是偶尔？" },
  { t: "竞品分析，按这七步走，最后出这张表。", k: 1, no: "有步骤，做竞品的时候才用到。" },
  { t: "两百条反馈里，提到加班的占百分之几？", k: 2, no: "百分之几，这个数得准。" }
];

function Three() {
  const [at, setAt] = useState(0);
  const [no, setNo] = useState(-1);
  const [open, setOpen] = useState(-1);
  const s = SAYS[at];
  const pick = (k: number) => { if (open >= 0) return; if (k === s.k) { setOpen(k); setNo(-1); } else setNo(k); };
  return (
    <Frame slideId="three" eyebrow="最容易混的三样" title="规则、做法，还是计算？">
      <p className="say11" key={at}>“{s.t}”</p>
      <div className="gates11" role="group" aria-label="三扇门">{KINDS.map((k, i) => <button key={k.name} type="button" className={`tint-${k.tint}${open === i ? " open" : ""}${no === i ? " no" : ""}`} onClick={() => pick(i)}><b>{k.name}</b><span>{open === i ? `放进 ${k.put}` : k.sub}</span></button>)}</div>
      <div className="b-row end11"><p className="b-mid" role="status">{open >= 0 ? (at === 2 ? "三句都分清了" : "对，门开了") : no >= 0 ? s.no : "点一扇门"}</p>
        {open >= 0 && <button type="button" className="run-btn" onClick={() => { setAt(at === 2 ? 0 : at + 1); setOpen(-1); }}>{at === 2 ? "再来一遍" : "下一句"}</button>}</div>
    </Frame>
  );
}

/* ───────────── 4 · 接力 ───────────── */

const RELAY: { name: string; job: string; tint: Tint; without: string }[] = [
  { name: "Project", job: "放规矩和背景", tint: "sky", without: "每个月，都得从头讲一遍规矩" },
  { name: "连接器", job: "读最新的表", tint: "sunshine", without: "读的是上个月的旧表，还写得很漂亮" },
  { name: "代码执行", job: "算环比", tint: "coral", without: "环比是估的，老板一按计算器就露馅" },
  { name: "Artifact", job: "出成品", tint: "bubblegum", without: "改一个字，整段重新复制一遍" },
  { name: "Skill", job: "固定成做法", tint: "mint", without: "下个月，步骤又得从头教" }
];

function Combine() {
  const step = useStep("combine");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const off = mine ?? (isClassroom && step === 2 ? 1 : -1);
  return (
    <Frame slideId="combine" eyebrow="接力跑" title="月度复盘，五棒接力" tone="night">
      <div className="relay">{RELAY.map((r, i) => <button key={r.name} type="button" data-noclip aria-pressed={off !== i} className={`tint-${r.tint}${off === i ? " off" : ""}`} onClick={() => setMine(off === i ? -1 : i)}><i>{i + 1}</i><b>{r.name}</b><span>{r.job}</span></button>)}</div>
      <p className="b-big relay-say" role="status">{off < 0 ? "拔掉一样试试" : RELAY[off].without}</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="exit-interviews" title="每个季度的离职访谈"
    scene={<div className="b-quote tint-sky words11"><span><mark>每季度</mark>都有新文档，放在 <mark>Drive</mark> 里</span><span><mark>固定格式</mark>，占比要<mark>算准</mark></span><footer>几十份离职访谈</footer></div>}
    en="Which combination fits best?" zh="哪种组合最合适？"
    options={[
      { en: "Memory, so that Claude recalls each interview.", zh: "记忆，让 Claude 记住每份访谈。", outcome: "wrong:memory" },
      { en: "Project, connector, code execution and a Skill.", zh: "Project、连接器、代码执行，加一个 Skill。", outcome: "correct" },
      { en: "Research, so that each report cites many sources.", zh: "Research，让报告引用很多来源。", outcome: "wrong:research" },
      { en: "Upload the files and total the reasons by hand.", zh: "每次上传文件，占比自己手算。", outcome: "wrong:upload" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const JOBS = [{ t: "算报名转化率", key: "要算准", use: "代码执行", tint: "sky" }, { t: "写一篇推送草稿", key: "反复改", use: "Artifacts", tint: "coral" }, { t: "列出要跟进的客户", key: "在邮箱里，天天变", use: "连接器", tint: "sunshine" }, { t: "记住我的偏好？", key: "和这三件事没关系", use: "划掉", tint: "bubblegum" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= (i === 3 ? 2 : 1));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="周一的三件活，怎么配？" compact>
      <div className="jobs11">{JOBS.map((j, i) => <button key={j.t} type="button" aria-pressed={open(i)} className={`tint-${j.tint}${open(i) ? " open" : ""}${i === 3 ? " extra" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}><p>{j.t}</p><span>{open(i) ? j.key : "圈关键词"}</span><b>{open(i) ? j.use : "？"}</b></button>)}</div>
    </Frame>
  );
}

/* ───────────── 7 · 配方卡 ───────────── */

const Practice = () => (
  <Series practiceId="five-recipes" title="五张配方卡" count={5} unit="第 # 张"
    fields={[{ id: "job", label: "这周要做的一件事", hint: "周五整理 120 份问卷" }, { id: "why", label: "为什么这样配", hint: "要算准占比，格式每次都一样" }]}
    picks={[{ id: "use", ask: "用哪几样（可以点亮好几样）", multi: true, options: TOOLS.map((t) => ({ name: t.name, tint: t.tint })) }]}
    check={(all) => {
      const n = all.map((e) => e.pick.use.split("、").length);
      if (n.some((x) => x >= 6)) return "wrong:all-in";
      if (n.filter((x) => x >= 3).length < 2) return "wrong:thin";
      if (all.some((e) => /^(因为)?(比较|很|更)?(方便|好用|快|简单)[。！]?$/.test(e.text.why.trim()))) return "wrong:lazy";
      return all.some((e) => e.text.job.trim().length < 4) ? "other" : "correct";
    }} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个念头，最容易配错" tone="night">
    <Swaps items={[
      { say: "Skill 不就是长一点的指令？", title: "指令一直在，Skill 用到才叫", fix: "每次对话都要带着的，放指令。做某件事才用的，做成 Skill。", tint: "mint" },
      { say: "我每周上传一次最新表格", title: "传上去，就开始过期", fix: "天天变的资料，用连接器。定稿的文件，上传就好。", tint: "sunshine" },
      { say: "全打开，总没错吧", title: "说不出理由的，就关掉", fix: "考场上最全的那个选项，常常就是坑。", tint: "coral" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="先圈词，再挑功能"
    keeps={[
      { big: "先归类", text: "规则、做法，还是计算", tint: "sky" },
      { big: "接力跑", text: "一样管一段，谁也不抢活", tint: "sunshine" },
      { big: "砍一刀", text: "说不出理由的，不要", tint: "coral" }
    ]}
    next="背后跑的是哪一档模型？一律用最强的，对吗？"
    read={{ title: "Working with skills（Claude 101）", why: "重复的做法，怎么交给 Skill。不看也不影响今天的内容。", href: "https://academy.claude.com/courses/claude-101/working-with-skills", length: "15 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>这件活<br />拿哪几样？</>} lead="八样工具，各管一段" orbit={["全打开？", "每周都要", "要算准", "天天在变"]} art={<Box />} />,
  <Eight />, <Three />, <Combine />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
