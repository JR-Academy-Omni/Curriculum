import { useState } from "react";

// Day 6 · 这份输出，能直接用吗. One page per narration section, in the same order.

import { Ask, Cover, Series, Switch } from "./blocks";
import { FlipCards, withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const VERDICTS = [{ name: "直接用", tint: "mint" }, { name: "改了用", tint: "sunshine" }, { name: "找懂行的人", tint: "coral" }] as const;
const Gates = () => <div className="gates" data-noclip>{VERDICTS.map((v) => <span key={v.name} className={`tint-${v.tint}`}><b>{v.name}</b></span>)}<i aria-hidden>输出</i></div>;

/* ───────────── 2 · 群里还是门口 ───────────── */

function Use() {
  const step = useStep("use");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<"chat" | "poster" | null>(null);
  const where = picked ?? (isClassroom && step < 1 ? "chat" : "poster");
  const [found, setFound] = useState<string[]>([]);
  const hit = (c: string) => found.includes(c) || (isClassroom && step >= 3);
  const typo = (c: string) => <button type="button" className={`typo${hit(c) ? " hit" : ""}`} disabled={where === "chat"} onClick={() => setFound([...new Set([...found, c])])}>{c}</button>;
  const n = ["培", "明"].filter(hit).length;
  return (
    <Frame slideId="use" eyebrow="先问用途" title="同一张纸，两种下场">
      <div className="b-cols l use">
        <div className={`notice ${where}`} key={where}><h2>周末烘{typo("培")}班</h2><p>周六上午十点开课<br />到前台报{typo("明")}</p></div>
        <div className="b-stack">
          <Switch label="用在哪里" value={where} onChange={setPicked} options={[{ id: "chat", text: "发部门群" }, { id: "poster", text: "门口海报" }]} />
          <p className="b-big use-say" role="status">{where === "chat" ? "没人在意" : n === 0 ? "有两个错字，找找" : n === 1 ? "还有一个" : "你的事故"}</p>
          <p className="b-mid">{where === "chat" ? "同事顺手就帮你挑了" : n < 2 ? "看到哪个不对，就点哪个" : "烘焙、报名，印之前改"}</p>
        </div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>先问：<span className="marker">这东西拿去干什么？</span></p>
    </Frame>
  );
}

/* ───────────── 3 · 三把尺子 ───────────── */

const RULERS = [{ id: "need", name: "对需求", tint: "coral" }, { id: "source", name: "对源材料", tint: "sky" }, { id: "rule", name: "对专业标准", tint: "mint" }] as const;
const PIECES = [
  { id: "need", was: "你要：欢迎新同事的邮件", got: "“感谢您一直以来选择我们的服务。”", found: "跑题了。这是写给客户的。", miss: "量不出来，字句都没毛病。你再想想，你要的是什么？" },
  { id: "source", was: "你给了：周会纪要", got: "“小李，周五前联系印刷厂。”", found: "纪要里没有小李，也没有周五。", miss: "量不出来。你手里有份纪要呢，拿它来比。" },
  { id: "rule", was: "你要：一份招聘启事", got: "“客户经理，限男性。”", found: "用工的规矩不答应。", miss: "量不出来，要求和材料都没说不行。那谁说不行？" }
];

function Rulers() {
  const step = useStep("rulers");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const [used, setUsed] = useState<Record<number, string>>({});
  const at = picked ?? (isClassroom && step >= 1 ? Math.min(step - 1, 2) : 0);
  const p = PIECES[at];
  const ruler = used[at] ?? (isClassroom && step >= 1 && step < 4 && at === step - 1 ? p.id : "");
  return (
    <Frame slideId="rulers" eyebrow="三把尺子" title="得有个东西，拿来比">
      <div className="b-row">{PIECES.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => setPicked(i)}>第 {i + 1} 份</button>)}</div>
      <div className="measure">
        <div className="sheet6"><small>{p.was}</small><p>{p.got}</p></div>
        <div className="rack" role="group" aria-label="挑一把尺子">{RULERS.map((r) => <button key={r.id} type="button" className={`ruler tint-${r.tint}${ruler === r.id ? (r.id === p.id ? " fits" : " off") : ""}`} onClick={() => { setPicked(at); setUsed({ ...used, [at]: r.id }); }}><b>{r.name}</b></button>)}</div>
      </div>
      <p className="b-big measure-say" role="status">{!ruler ? "该用哪一把？" : ruler === p.id ? <span className="marker">{p.found}</span> : <span className="miss6">{p.miss}</span>}</p>
    </Frame>
  );
}

/* ───────────── 4 · 一分钟 ───────────── */

const PARTS = [
  { sec: "10 秒", big: "拿去干什么？", small: "给谁看，用在哪儿", from: 0, to: 60, tint: "sky" },
  { sec: "20 秒", big: "拿什么来比？", small: "给过材料，就对材料", from: 60, to: 180, tint: "mint" },
  { sec: "30 秒", big: "最危险的一句？", small: "数字、日期、承诺、人名", from: 180, to: 360, tint: "coral" },
  { sec: "时间到", big: "三选一", small: "再补一句理由", from: 360, to: 360, tint: "sunshine" }
];

function Minute() {
  const step = useStep("minute");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? Math.min(step, 3) : 0);
  const p = PARTS[at];
  return (
    <Frame slideId="minute" eyebrow="一分钟" title="一分钟，下一个结论" tone="night">
      <div className="minute">
        <div className="clock" style={{ ["--to" as string]: `${p.to}deg` }}><i aria-hidden style={{ rotate: `${p.to}deg` }} /><b>{p.sec}</b></div>
        <div className="b-stack">
          <div className="minute-now" key={at}><p className="b-big">{p.big}</p><p className="b-mid">{p.small}</p></div>
          {at === 3 ? <div className="b-row three-v">{VERDICTS.map((v) => <span key={v.name} className={`b-wash tint-${v.tint}`}>{v.name}</span>)}</div> : null}
          <div className="b-row">{PARTS.map((x, i) => <button key={x.big} type="button" aria-pressed={i === at} aria-label={x.big} className={`tick6 tint-${x.tint}${i <= at ? " on" : ""}`} onClick={() => setPicked(i)}>{i + 1}</button>)}
            <button type="button" className="run-btn" disabled={at === 3} onClick={() => setPicked(at + 1)}>往下走</button></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="quote-table" title="二十页报价单，变成一张表"
    scene={<div className="b-quote tint-sky vendor"><table><tbody>{[["甲", "8,600", "30 天"], ["乙", "7,900", "45 天"], ["丙", "9,200", "15 天"]].map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table><footer>每家一行，干干净净<br />原来的报价单，有 20 页</footer></div>}
    en="What should you do next?" zh="你下一步最该做什么？"
    options={[
      { en: "Ask Claude to double-check its own table for errors.", zh: "让 Claude 自己再检查一遍表格。", outcome: "wrong:self" },
      { en: "Compare the key figures with the original quotes.", zh: "拿关键数字和原始报价单对一对。", outcome: "correct" },
      { en: "Have a more capable model build the table again.", zh: "换一个更强的模型，重做这张表。", outcome: "wrong:model" },
      { en: "Forward it now, since every vendor has a tidy row.", zh: "直接转发，每家都整整齐齐的。", outcome: "wrong:neat" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const ITEMS = ["王芳：周三前发场地合同", "李强：周四前统计报名人数", "陈晨：周五交海报初稿", "赵敏：下周一确认讲师时间", "王芳：月底付场地尾款", "小李：周五前联系印刷厂", "团队将继续高效协作"];
const MINUTES = ["场地合同，王芳说周三能发。", "报名人数，李强周四前给。", "海报初稿陈晨周五交。", "讲师时间，赵敏下周一确认。", "尾款月底付，王芳跟。", "要联系印刷厂。"];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? (step >= 4 ? 6 : step >= 2 ? 5 : step >= 1 ? 0 : -1) : -1);
  const end = isClassroom ? step >= 4 : at === 6;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="七条行动项，条条有出处吗？" compact>
      <div className="b-cols trace">
        <div className="b-stack items6" role="group" aria-label="行动项">{ITEMS.map((x, i) => <button key={x} type="button" aria-pressed={i === at} className={`${i === at ? "on" : ""}${i === 5 && (at === 5 || end) ? " fake" : ""}${i === 6 && end ? " gone" : ""}`} onClick={() => setPicked(i)}><i>{i + 1}</i>{x}</button>)}</div>
        <div className="b-stack">
          <div className="minutes6"><b>周会纪要</b>{MINUTES.map((m, i) => <p key={m} className={i === at ? (i === 5 ? "lit half" : "lit") : ""}>{m}</p>)}</div>
          <p className={`trace-say${at >= 5 ? " bad" : ""}`} role="status">{at < 0 ? "点一条，找它的原话" : at < 5 ? "找到了，有原话" : at === 5 ? "没人认领，也没说周五" : "一句空话，删。整份：改了用"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 五份结论 ───────────── */

const FEEL = /读着|读起来|感觉|觉得|挺好|不错|还行|通顺|流畅|专业|漂亮/;
const SEEN = /对|核|查|没有|材料|原|数字|日期|人名|合同|名单|法|同事|表/;

const Practice = () => (
  <Series practiceId="five-verdicts" title="五份输出，五个结论" count={5} unit="第 # 份"
    fields={[{ id: "what", label: "这是什么，拿去干什么", hint: "周会总结，发给老板" }, { id: "why", label: "一句理由", hint: "对着纪要看过，有一条日期是它补的" }]}
    picks={[{ id: "ruler", ask: "用哪把尺子", options: RULERS.map((r) => ({ name: r.name, tint: r.tint })) }, { id: "verdict", ask: "结论", options: VERDICTS.map((v) => ({ name: v.name, tint: v.tint })) }]}
    check={(all) => all.some((e) => FEEL.test(e.text.why) && !SEEN.test(e.text.why)) ? "wrong:feel" : all.some((e) => e.text.why.trim().length < 5) ? "other" : all.every((e) => e.pick.verdict === "直接用") ? "wrong:all-ok" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个卡点，翻开看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "这写得对不对啊？", title: "我给了它什么？", fix: "有材料，对材料。没有，就看需求。碰到法规行规，再找专业标准。", tint: "coral" },
      { say: "我再改改，应该行了吧", title: "改完心里有底吗？", fix: "没底，或者错了要出大事，就交给懂行的人。", tint: "sky" },
      { say: "我写的 prompt，肯定能用", title: "切题，不等于事实对", fix: "越是自己的活，越容易放过它。照样过一遍尺子。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="流畅，不等于正确"
    keeps={[
      { big: "先问用途", text: "发群里和挂门口，标准不一样", tint: "coral" },
      { big: "再挑尺子", text: "对需求、对源材料、对专业标准", tint: "sky" },
      { big: "三选一", text: "直接用、改了用、找懂行的人，说出理由", tint: "mint" }
    ]}
    next="它编出来的东西，长什么样？我们练练眼力。"
    watch={{ title: "Lesson 8: A closer look at Discernment", why: "从结果、过程、表现三个角度看一份输出。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=Y0KidGr9Z2Y", length: "5 分 23 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>这份输出<br />你敢用吗？</>} lead="一分钟，给它一个结论" orbit={["读着挺顺", "应该行吧", "发了再说", "排版真好"]} art={<Gates />} />,
  <Use />, <Rulers />, <Minute />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
