import { useState } from "react";

// Day 10 · 内容对了，形态也要对. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sorter, Switch } from "./blocks";
import { TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const FORMS = [
  { id: "say", name: "一句话", tint: "coral", when: "自己问一句，马上要" },
  { id: "page", name: "Artifact", tint: "sky", when: "来回改，单独拿出去" },
  { id: "data", name: "表格数据", tint: "mint", when: "要导进别的系统" },
  { id: "skill", name: "Skill 出文档", tint: "bubblegum", when: "公司有固定模板" },
  { id: "code", name: "代码执行", tint: "sunshine", when: "要一个准确的数" }
] as const;

const Closet = () => <div className="closet" data-noclip>{FORMS.map((f) => <span key={f.id} className={`tint-${f.tint}`}><i aria-hidden />{f.name}</span>)}</div>;

/* ───────────── 2 · 五身衣服 ───────────── */

const CLASSES = [["周三晚班", 42], ["周六上午", 36], ["周日下午", 28]] as const;

function Outfit({ id }: { id: string }) {
  if (id === "say") return <div className="fit say10"><p>周三晚班人最多，42 人。</p></div>;
  if (id === "page") return <div className="fit page10"><h2>本月报名</h2><div>{CLASSES.map(([n, v]) => <span key={n}><i style={{ height: v * 4.4 }} /><b>{v}</b>{n}</span>)}</div></div>;
  if (id === "data") return <div className="fit csv10"><p>班级,人数</p>{CLASSES.map(([n, v]) => <p key={n}>{n},{v}</p>)}</div>;
  if (id === "skill") return <div className="fit doc10"><header>月度报告</header><b>一、报名情况</b><p>本月共三个班，报名 106 人。</p><b>二、下月安排</b><p>周三晚班加开一期。</p></div>;
  return <div className="fit code10"><p>42 + 36 + 28</p><strong>106</strong><em>数多少次，都是它</em></div>;
}

function Shape() {
  const step = useStep("shape");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? [0, 0, 1, 2, 4][Math.min(step, 4)] : 1);
  return (
    <Frame slideId="shape" eyebrow="五种形态" title="同一份报名数据，五身衣服">
      <div className="b-cols r wardrobe">
        <div className="hangers" role="group" aria-label="五种形态">{FORMS.map((f, i) => <button key={f.id} type="button" aria-pressed={i === at} className={`tint-${f.tint}${i === at ? " on" : ""}`} onClick={() => setPicked(i)}><b>{f.name}</b><span>{f.when}</span></button>)}</div>
        <div className="mirror10" key={at}><Outfit id={FORMS[at].id} /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 数红点 ───────────── */

const DOTS = Array.from({ length: 160 }, (_, i) => (i * 37 + ((i * i) % 23) * 11 + (i % 7) * 5) % 10 < 3);
const REDS = DOTS.filter(Boolean).length;
const GUESS = [REDS - 14, REDS - 5, REDS + 8, REDS + 19];

function Count() {
  const step = useStep("count");
  const { isClassroom } = useLesson();
  const [guess, setGuess] = useState<number | null>(null);
  const [ran, setRan] = useState(false);
  const go = ran || (isClassroom && step >= 2);
  let seen = 0;
  return (
    <Frame slideId="count" eyebrow="算数这件事" title="别数。红的有几个？" tone="night">
      <div className="b-cols l counting">
        <div className={`dots10${go ? " run" : ""}`} data-noclip aria-hidden>{DOTS.map((red, i) => { if (red) seen++; return <i key={i} className={red ? "red" : ""} style={{ transitionDelay: `${i * 8}ms` }}>{red && go ? seen : ""}</i>; })}</div>
        <div className="b-stack">
          <div className="guess10" role="group" aria-label="估一个数">{GUESS.map((g) => <button key={g} type="button" aria-pressed={guess === g} className={guess === g ? "on" : ""} onClick={() => setGuess(g)}>{g}</button>)}</div>
          <p className="b-mid" role="status">{go ? (guess === null ? "数出来的，不是估出来的" : `你估 ${guess}，差了 ${Math.abs(guess - REDS)} 个`) : guess === null ? "凭感觉，点一个" : "看着像，就说了。它也是"}</p>
          {go ? <p className="b-num sum10">{REDS}</p> : <button type="button" className="run-btn" onClick={() => setRan(true)}>跑代码</button>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · 在哪儿看 ───────────── */

const WIDE = [["班级", "人数", "单价", "折扣", "老师", "教室"], ["周三晚班", "42", "320", "9 折", "陈老师", "201"], ["周六上午", "36", "360", "无", "李老师", "305"], ["周日下午", "28", "360", "8 折", "王老师", "302"]];

function Place() {
  const step = useStep("place");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<"pc" | "phone" | "fixed" | null>(null);
  const at = picked ?? (isClassroom ? (step >= 1 ? "fixed" : "pc") : "phone");
  return (
    <Frame slideId="place" eyebrow="想想渠道" title="最后，在哪儿看？">
      <Switch label="在哪儿看" value={at} onChange={setPicked} options={[{ id: "pc", text: "电脑" }, { id: "phone", text: "手机" }, { id: "fixed", text: "手机，说清渠道" }]} />
      <div className="screens">
        <div className={`screen10 ${at}`} key={at} data-noclip>{at === "fixed" ? <ul><li><b>42 人</b>周三晚班，最多</li><li><b>36 人</b>周六上午</li><li><b>28 人</b>周日下午</li></ul> : <table><tbody>{WIDE.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table>}</div>
        <div className="b-stack"><p className="b-big" role="status">{at === "pc" ? "清清楚楚" : at === "phone" ? "老师和教室呢？" : "一眼看完"}</p>{at === "fixed" && <p className="b-text half10">“要贴进微信，用短句分点，别用表格。”</p>}</div>
      </div>
      <p className={`b-moral ${show(step, 2)}`}>给谁看，<span className="marker">就穿给谁看的衣服</span></p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="city-share" title="各个城市，占多少？"
    scene={<div className="b-quote tint-bubblegum rows10"><div aria-hidden>{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div><footer>报名表，150 行<br />要写进汇报</footer></div>}
    en="Which approach is the most reliable?" zh="哪种做法最稳？"
    options={[
      { en: "Let Claude read the sheet and report the shares.", zh: "让 Claude 看一遍表，直接报占比。", outcome: "wrong:estimate" },
      { en: "Ask it to calculate carefully, step by step.", zh: "让它一步一步仔细计算。", outcome: "wrong:careful" },
      { en: "Ask three times and keep the result that repeats.", zh: "问三遍，用重复出现的结果。", outcome: "wrong:repeat" },
      { en: "Use code execution, then check a few rows.", zh: "用代码执行来算，再抽查几行。", outcome: "correct" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const BILL = [["周一早班", 18, 300, 1], ["周三晚班", 42, 320, 0.9], ["周四晚班", 25, 320, 1], ["周五晚班", 20, 340, 0.95], ["周六上午", 36, 360, 1], ["周日下午", 28, 360, 0.8]] as const;
const got = (r: (typeof BILL)[number]) => Math.round(r[1] * r[2] * r[3]);
const TOTAL = BILL.reduce((s, r) => s + got(r), 0);

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const ok = (i: number) => mine.includes(i) || (isClassroom && step >= 2 && i % 2 === 1);
  const n = BILL.filter((_, i) => ok(i)).length;
  const r = BILL[last ?? 1];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="六个班，收了多少钱？" compact>
      <div className="b-cols l bill10">
        <div className="table10"><div className="head10"><span>班级</span><span>人数</span><span>单价</span><span>折扣</span><span>实收</span></div>
          {BILL.map((x, i) => <button key={x[0]} type="button" aria-pressed={ok(i)} className={ok(i) ? "ok" : ""} onClick={() => { setMine([...new Set([...mine, i])]); setLast(i); }}><span>{x[0]}</span><span>{x[1]}</span><span>{x[2]}</span><span>{x[3]}</span><span>{got(x).toLocaleString("en")}{ok(i) ? " ✓" : ""}</span></button>)}
          <div className="foot10"><span>合计</span><b>{TOTAL.toLocaleString("en")}</b></div></div>
        <div className="b-stack">
          <div className="calc10"><small>我的计算器</small><p>{r[1]} × {r[2]} × {r[3]}</p><strong>{last === null && n === 0 ? "点一行，按一遍" : got(r).toLocaleString("en")}</strong></div>
          <ol className="seen10"><li className={show(step, 1)}>公式对：人数 × 单价 × 折扣</li><li className={show(step, 2)}>抽查三行：{Math.min(n, 3)} / 3</li><li className={show(step, 3)}>六个班，一个没漏</li></ol>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 六个需求 ───────────── */

function Practice() {
  const { outcome, revealed, submit } = usePractice("six-forms");
  return (
    <Frame slideId="practice" eyebrow="你来做" title="六个需求，选身衣服" compact>
      <Sorter done={revealed} onDone={() => submit("correct")} end="六个都穿对了"
        boxes={FORMS.map((f) => ({ id: f.id, name: f.name, note: f.when, tint: f.tint }))}
        items={[
          { text: "“转化率”到底是什么意思？", box: "say", why: "自己问一句，一句话就够。", hint: "就你自己看，看完就走，要那么隆重吗？" },
          { text: "一张活动页面，要和同事来回改三轮。", box: "page", why: "一直改同一份，改完单独拿出去。", hint: "要改三轮呢，哪一种能一直改同一份？" },
          { text: "客户名单，要导进公司的客户系统。", box: "data", why: "给系统读的，要整整齐齐的列。", hint: "读它的不是人，是系统。" },
          { text: "两百条问卷，平均分和各档占比。", box: "code", why: "要准，就让它真的去算。", hint: "平均分、占比，这是要估，还是要算？" },
          { text: "季度汇报，必须用公司那套模板。", box: "skill", why: "模板固定，每次都一个样。", hint: "公司有固定模板，每次都从头教它排版吗？" },
          { text: "群里同事问：那个活动，到底定在哪天？", box: "say", why: "直接回一句，别让人点开文档。", hint: "群里就想看一个日期。" }
        ]} />
      {outcome && <TeacherReply practiceId="six-forms" outcome={outcome} />}
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="行，还是不行？" tone="night">
    <Judge yes="行" no="不行" items={[
      { say: "Artifact 看着高级，什么都做成它", truth: false, why: "一句话说得清的事，做成文档，别人还得多点一下。越简单越好。" },
      { say: "代码算出来的，整份就不用看了", truth: false, why: "退款算进去没有？分类标对没有？代码只管算，不管算什么。" },
      { say: "直接说：只要表格，别写别的", truth: true, why: "再把列名告诉它。形态本来就可以要求，不用自己手工整理。" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="域二走完了，真不错"
    keeps={[
      { big: "看场合穿", text: "谁来读，放在哪儿用", tint: "sky" },
      { big: "要准就跑代码", text: "“仔细算”，还是在估", tint: "sunshine" },
      { big: "你来看", text: "公式、范围、分类，归你管", tint: "mint" }
    ]}
    next="进域三。一件活摆在面前，那么多功能，拿哪几样？"
    read={{ title: "Creating with artifacts（Claude 101）", why: "什么适合做成 Artifact，什么直接回答就好。不看也不影响今天的内容。", href: "https://academy.claude.com/courses/claude-101/creating-with-artifacts", length: "10 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>内容对了<br />长得对吗？</>} lead="五身衣服，看场合穿" orbit={["一大坨字", "在手机上看", "仔细算算", "谁来读？"]} art={<Closet />} />,
  <Shape />, <Count />, <Place />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
