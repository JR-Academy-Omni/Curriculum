import { useState } from "react";

// Day 10 · 内容对了，形态也要对. One page per narration section, in the same order.

import { Ask, Cover, Judge, Sorter, Switch } from "./blocks";
import { TeacherReply, withQuiz, Wrap } from "./cert";
import { CopyButton, Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/** What is on screen: the learner's own pick wins, otherwise the narration decides (classroom) or `alone`. */
function useAt<T>(id: string, byStep: (step: number) => T, alone: T): [T, (v: T) => void, number] {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<T | null>(null);
  return [mine ?? (isClassroom ? byStep(step) : alone), setMine, step];
}

const FORMS = [
  { id: "say", name: "一句话", tint: "coral", when: "自己问一句，马上要" },
  { id: "page", name: "Artifact", tint: "sky", when: "来回改，单独拿出去" },
  { id: "data", name: "表格数据", tint: "mint", when: "要导进别的系统" },
  { id: "skill", name: "Skill 出文档", tint: "bubblegum", when: "公司有固定模板" },
  { id: "code", name: "代码执行", tint: "sunshine", when: "要一个准确的数" }
] as const;

const Closet = () => <div className="closet" data-noclip>{FORMS.map((f) => <span key={f.id} className={`tint-${f.tint}`}><i aria-hidden />{f.name}</span>)}</div>;

const BILL = [["周一早班", 18, 300, 1], ["周三晚班", 42, 320, 0.9], ["周四晚班", 25, 320, 1], ["周五晚班", 20, 340, 0.95], ["周六上午", 36, 360, 1], ["周日下午", 28, 360, 0.8]] as const;
const got = (r: (typeof BILL)[number]) => Math.round(r[1] * r[2] * r[3]);
const TOTAL = BILL.reduce((s, r) => s + got(r), 0);
const fmt = (n: number) => n.toLocaleString("en");

/* ───────────── 谁来读 ───────────── */

const WIDE = [["班级", "人数", "单价", "折扣", "老师", "教室"], ["周三晚班", "42", "320", "9 折", "陈老师", "201"], ["周六上午", "36", "360", "无", "李老师", "305"], ["周日下午", "28", "360", "8 折", "王老师", "302"]];

function Readers() {
  const [at, pick, step] = useAt<"wide" | "line">("readers", (s) => (s >= 2 ? "line" : "wide"), "wide");
  return (
    <Frame slideId="readers" eyebrow="先问两句" title="谁来读？在哪儿用？" compact>
      <div className="b-cols">
        <div className="b-stack">
          <Switch label="发给老板的两种样子" value={at} onChange={pick} options={[{ id: "wide", text: "六列宽表格" }, { id: "line", text: "一句话" }]} />
          <p className="b-big" role="status">{at === "wide" ? "右边几列，要左右划" : "三秒钟，看完了"}</p>
          <div className={`b-wash tint-sunshine ${show(step, 4)}`}><b>Output Adaptation and Format Selection</b><p className="b-small">按读者和渠道，选合适的形态</p></div>
        </div>
        <div className="phone10" data-noclip><header>老板 · 手机上看</header>
          {at === "wide" ? <table><tbody>{WIDE.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table> : <p>周三晚班人最多，42 人。</p>}
        </div>
      </div>
      <div className={`chips10 ${show(step, 5)}`} aria-label="题干里的提示词">{["谁来读", "放在哪儿", "要导入"].map((c) => <span key={c}>{c}</span>)}<em>出现这些字眼，就是在提示你选形态</em></div>
    </Frame>
  );
}

/* ───────────── 一句话的事 ───────────── */

function Inline() {
  const [at, pick, step] = useAt<"doc" | "say">("inline", (s) => (s >= 1 ? "say" : "doc"), "say");
  return (
    <Frame slideId="inline" eyebrow="内联 · inline" title="同事问：周日下午几个人？">
      <Switch label="两种回法" value={at} onChange={pick} options={[{ id: "doc", text: "开个文档窗口" }, { id: "say", text: "回一句话" }]} />
      <div className="b-cols">
        <div className="b-stack"><p className="b-me">周日下午那班收了多少人？</p>
          {at === "say" ? <p className="reply10" key="s">二十八人。</p> : <div className="paper10" key="d"><header>周日下午 · 报名情况</header><p>班级：周日下午</p><p>单价：360 元</p><p className="hit">人数：28</p><p>折扣：8 折</p></div>}
        </div>
        <div className="b-stack"><p className="b-big" role="status">{at === "say" ? "看完，就去忙了" : "点进去，翻到第三行，才看到"}</p>
          <div className={`b-wash tint-sky ${show(step, 3)}`}><b>东西一长，就散在聊天里</b><p className="b-small">要改三轮的页面放在这儿，得翻着找最新那一版：第一版、第二版、第三版……</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── Artifact ───────────── */

const ROUNDS = [
  { say: "给六个班做一页报名公告", cols: ["班级", "单价", "人数"], foot: "" },
  { say: "价格列放到最后", cols: ["班级", "人数", "单价"], foot: "" },
  { say: "加一行报名方式", cols: ["班级", "人数", "单价"], foot: "报名方式：在线填表" }
];
const AN = [["周三晚班", 42, 320], ["周六上午", 36, 360], ["周日下午", 28, 360]] as const;

function Artifact() {
  const [at, pick, step] = useAt<number>("artifact", (s) => Math.min(s, 2), 0);
  const r = ROUNDS[at];
  const cell = (row: (typeof AN)[number], c: string) => (c === "班级" ? row[0] : c === "人数" ? row[1] : row[2]);
  return (
    <Frame slideId="artifact" eyebrow="Artifact" title="在同一份上，改三轮">
      <Switch label="第几轮" value={String(at)} onChange={(v) => pick(Number(v))} options={ROUNDS.map((x, i) => ({ id: String(i), text: `第 ${i + 1} 轮` }))} />
      <div className="b-cols l">
        <div className="win10" data-noclip key={at}><header><span>报名公告</span><em className={show(step, 3)}>分享 · 现在只有你看得到</em></header>
          <table><thead><tr>{r.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{AN.map((row) => <tr key={row[0]}>{r.cols.map((c) => <td key={c}>{cell(row, c)}</td>)}</tr>)}</tbody></table>
          {r.foot && <p className="foot-line10">{r.foot}</p>}
        </div>
        <div className="chat10">{ROUNDS.map((x, i) => i <= at && <p key={x.say} className="b-me">{x.say}</p>)}
          <p className={`b-small ${show(step, 4)}`}>一句话的事，不用开窗口</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 结构化数据 ───────────── */

const CSV = [["班级", "人数", "单价", "折扣"], ...BILL.map((r) => [r[0], String(r[1]), String(r[2]), String(r[3])])];

function Data() {
  const [at, pick, step] = useAt<"text" | "csv">("data", (s) => (s >= 2 ? "csv" : "text"), "csv");
  return (
    <Frame slideId="data" eyebrow="结构化数据 · structured data" title="要导进系统，要的是整齐的格子">
      <Switch label="两种回答" value={at} onChange={pick} options={[{ id: "text", text: "它回的一段话" }, { id: "csv", text: "你要的 CSV" }]} />
      <div className="b-cols">
        {at === "text"
          ? <p className="talk10" key="t">六个班里，周三晚班报名最多，一共 42 人，打九折，单价 320 元。其次是周六上午 36 人，再往后是周日下午 28 人……</p>
          : <div className="csv10" data-noclip key="c">{CSV.map((r) => <p key={r[0]}>{r.join(",")}</p>)}</div>}
        <div className="b-stack"><p className="b-big" role="status">{at === "text" ? "数字得一个个抄进去" : "第一行列名，一行一个班"}</p>
          <div className={`grid10 ${show(step, 3)}`} data-noclip aria-hidden>{CSV.slice(0, 4).map((r) => r.map((c, i) => <span key={r[0] + i}>{c}</span>))}</div>
          <div className={`chips10 ${show(step, 4)}`}>{["导入", "贴进电子表格", "给系统用"].map((c) => <span key={c}>{c}</span>)}</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── Skill ───────────── */

function Skill() {
  const [at, pick, step] = useAt<"hand" | "skill">("skill", (s) => (s >= 1 ? "skill" : "hand"), "skill");
  return (
    <Frame slideId="skill" eyebrow="Skill 生成的文档" title="每个月，都长一个样">
      <Switch label="两种做法" value={at} onChange={pick} options={[{ id: "hand", text: "每次在对话里描述排版" }, { id: "skill", text: "用做好的 Skill" }]} />
      <div className="b-cols">
        <div className="months10" key={at}>
          <div className="mdoc10"><header>3 月月报</header><i /><i /></div>
          <div className={`mdoc10 ${at === "hand" ? "drift" : ""}`}><header>4 月月报</header><i /><i /></div>
        </div>
        <div className="b-stack">
          <p className="b-big" role="status">{at === "hand" ? "这个月漂亮，下个月变了样" : "标题、配色、页脚，每个月一样"}</p>
          <div className={`files10 ${show(step, 2)}`}>{["Word", "PowerPoint", "Excel"].map((f) => <span key={f}>{f}</span>)}</div>
          <div className={`b-wash tint-bubblegum ${show(step, 3)}`}><p className="b-mid">固定模板 ✓　要 Office 文件 ✓</p><p className="b-small">两条都占了，才找 Skill</p></div>
          <p className={`b-small ${show(step, 4)}`}>只用一次的临时页面：不用 Skill</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 怎么挑 ───────────── */

const CASES = [
  { say: "老板在群里问一句", form: "内联", why: "一句话就够，留在聊天里", tint: "coral" },
  { say: "周五的汇报，要改三轮", form: "Artifact", why: "同一份上改，最后单独拿出去", tint: "sky" },
  { say: "月底进公司模板的正式版", form: "Skill", why: "固定模板，要一份 Word", tint: "bubblegum" }
] as const;

function Choose() {
  const step = useStep("choose");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= 3);
  return (
    <Frame slideId="choose" eyebrow="长回答，要不要做成品？" title="先问两件事" compact>
      <div className="two10"><span>会不会被反复修改？</span><span>会不会被单独拿出去用？</span></div>
      <div className="cases10" role="group" aria-label="三个场合">{CASES.map((c, i) => (
        <button key={c.say} type="button" aria-pressed={on(i)} className={on(i) ? `on tint-${c.tint}` : ""} onClick={() => setMine([...new Set([...mine, i])])}><span>{c.say}</span><strong>{on(i) ? c.form : "？"}</strong><em>{on(i) ? c.why : "点一下"}</em></button>
      ))}</div>
      <div className={`b-cols two ${show(step, 4)}`}><p className="b-wash tint-sky"><b>两千字总结，老板读完就放下</b>留在聊天里</p><p className="b-wash tint-mint"><b>同样两千字，要改三轮、发给客户</b>Artifact</p></div>
    </Frame>
  );
}

/* ───────────── 数红点 ───────────── */

const DOTS = Array.from({ length: 160 }, (_, i) => (i * 37 + ((i * i) % 23) * 11 + (i % 7) * 5) % 10 < 3);
const REDS = DOTS.filter(Boolean).length;
const GUESS = [REDS - 14, REDS - 5, REDS + 8, REDS + 19];

function Count() {
  const step = useStep("count");
  const { isClassroom } = useLesson();
  const [guess, setGuess] = useState<number | null>(null);
  const [ran, setRan] = useState(false);
  const go = ran || (isClassroom && step >= 3);
  let seen = 0;
  return (
    <Frame slideId="count" eyebrow="算数这件事" title="别数。红的有几个？" tone="night">
      <div className="b-cols l counting">
        <div className={`dots10${go ? " run" : ""}`} data-noclip aria-hidden>{DOTS.map((red, i) => { if (red) seen++; return <i key={i} className={red ? "red" : ""} style={{ transitionDelay: `${i * 8}ms` }}>{red && go ? seen : ""}</i>; })}</div>
        <div className="b-stack">
          <div className="guess10" role="group" aria-label="估一个数">{GUESS.map((g) => <button key={g} type="button" aria-pressed={guess === g} className={guess === g ? "on" : ""} onClick={() => setGuess(g)}>{g}</button>)}</div>
          <p className="b-mid" role="status">{go ? (guess === null ? "数出来的，不是估出来的" : `你估 ${guess}，差了 ${Math.abs(guess - REDS)} 个`) : guess === null ? "凭感觉，点一个" : "看着像，就说了。它也是"}</p>
          {go ? <p className="b-num sum10">{REDS}</p> : <button type="button" className="run-btn" onClick={() => setRan(true)}>跑代码</button>}
          <div className={`vs10 ${show(step, 4)}`}><span>估：周三晚班约占 <b>25%</b></span><span>数：12,096 ÷ 52,980 ≈ <b>23%</b></span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 代码执行 ───────────── */

const STAGES = [
  { name: "上传表格", note: "六个班的报名表，CSV 也行" },
  { name: "它写程序", note: "在它那边的运行环境里写、里跑" },
  { name: "程序数每一行", note: "人数 × 单价 × 折扣，再加总" },
  { name: "结果和过程", note: "数字回来，计算过程也摆着" }
];
const NEEDS = [["求和、占比", true], ["平均、增长率", true], ["哪个班人最多", false]] as const;

function Code() {
  const [at, pick, step] = useAt<number>("code", (s) => Math.min(s + 1, 3), 0);
  const [need, setNeed] = useState<number | null>(null);
  const shown = need ?? (step >= 3 ? 2 : step >= 2 ? 0 : -1);
  return (
    <Frame slideId="code" eyebrow="代码执行 · code execution" title="让程序去数" compact>
      <div className="flow10" role="group" aria-label="四个环节">{STAGES.map((s, i) => <button key={s.name} type="button" aria-pressed={i === at} className={i === at ? "on" : ""} onClick={() => pick(i)}><b>{i + 1}</b><strong>{s.name}</strong></button>)}</div>
      <p className="b-mid flow-note10" role="status">{STAGES[at].note}</p>
      <div className="b-cols">
        <div className="needs10" role="group" aria-label="要不要跑程序">{NEEDS.map((n, i) => <button key={n[0]} type="button" aria-pressed={shown === i} className={shown === i ? (n[1] ? "yes" : "no") : ""} onClick={() => setNeed(i)}>{n[0]}</button>)}</div>
        <p className="b-big" role="status">{shown < 0 ? "点一个，看要不要跑程序" : NEEDS[shown][1] ? "要准，就让程序去算" : "六个数一眼看完，用不着"}</p>
      </div>
      <div className={`chips10 ${show(step, 4)}`}>{["精确", "合计", "占比", "多少行"].map((c) => <span key={c}>{c}</span>)}<em>数据里有错，也会算出整齐的错数</em></div>
    </Frame>
  );
}

/* ───────────── 三种说法 ───────────── */

const WORDS = [
  { say: "请仔细算", ok: false, why: "只是写得慢一点，写的还是文字" },
  { say: "一步一步算", ok: false, why: "每一步都是一句话，错的那步也写得头头是道" },
  { say: "多算几遍，取一致的", ok: false, why: "几遍一样，只说明每次估得差不多" },
  { say: "请用代码执行来算，并把计算过程给我看", ok: true, why: "换成让程序去算，过程摆在那里" }
];

function Careful() {
  const [at, pick, step] = useAt<number>("careful", (s) => Math.min(s, 3), 0);
  const w = WORDS[at];
  return (
    <Frame slideId="careful" eyebrow="请求怎么写" title="哪一句，真的在算？">
      <div className="b-cols l">
        <div className="words10" role="group" aria-label="四种写法">{WORDS.map((x, i) => <button key={x.say} type="button" aria-pressed={i === at} className={i === at ? (x.ok ? "ok" : "no") : ""} onClick={() => pick(i)}>{x.say}</button>)}</div>
        <div className={`verdict10 ${w.ok ? "ok" : "no"}`} role="status" key={at}><strong>{w.ok ? "真的在算" : "还是在写字"}</strong><p>{w.why}</p></div>
      </div>
      <div className={`copy10 ${show(step, 4)}`}><span>表格已经上传，就再加一句“用这份表格算”。</span><CopyButton text="请用代码执行来算，并把计算过程给我看。" label="复制这句" /></div>
    </Frame>
  );
}

/* ───────────── 算对了，还看三样 ───────────── */

type Mode = "ok" | "formula" | "range" | "class";
const MODES: { id: Mode; text: string }[] = [{ id: "ok", text: "全对" }, { id: "formula", text: "公式" }, { id: "range", text: "范围" }, { id: "class", text: "分类" }];
const PICKED = [1, 3, 5];

function Verify() {
  const [at, pick, step] = useAt<Mode>("verify", (s) => (["ok", "formula", "range", "class", "ok", "ok"] as Mode[])[Math.min(s, 5)], "ok");
  const rows: (typeof BILL)[number][] = at === "range" ? BILL.slice(0, 5) : [...BILL];
  const pay = (r: (typeof BILL)[number]) => (at === "formula" ? r[1] * r[2] : got(r));
  const refund = at === "class" ? 1080 : 0;
  const total = rows.reduce<number>((s, r) => s + pay(r), 0) + refund;
  const say = { ok: "公式、范围、分类，都对", formula: "漏了折扣：每个乘法都对，整张表不是你要的", range: "六个班，只有五行：那一行去哪儿了？", class: "退费的钱也加进了收入：算得准，算错了东西" }[at];
  return (
    <Frame slideId="verify" eyebrow="算对了，还要看三样" title="公式、范围、分类" compact>
      <Switch label="哪一样出了错" value={at} onChange={pick} options={MODES} />
      <div className="b-cols l">
        <div className="table10"><div className="head10"><span>班级</span><span>人数</span><span>单价</span><span>折扣</span><span>实收</span></div>
          {rows.map((r, i) => <div key={r[0]} className={`row10${step >= 4 && PICKED.includes(i) ? " pick" : ""}`}><span>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span><span>{r[3]}</span><span>{fmt(pay(r))}</span></div>)}
          {refund > 0 && <div className="row10 bad"><span>周六上午 退费</span><span>3</span><span>360</span><span>1</span><span>{fmt(refund)}</span></div>}
          <div className="foot10"><span>合计</span><b>{fmt(total)}</b></div></div>
        <div className="b-stack"><p className="b-big" role="status">{say}</p>
          <p className={`b-wash tint-mint ${show(step, 4)}`}><b>抽三行</b>人数最多的、带折扣的、最靠下的</p>
          <p className={`b-wash tint-sunshine ${show(step, 5)}`}><b>请求里先说清</b>退费的行，不算进收入</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 提问 ───────────── */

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

/* ───────────── 演示 ───────────── */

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
        <div className="b-stack">
          <p className="b-me ask10">用代码执行，算每个班的实收金额。实收等于人数乘单价再乘折扣。再算六个班的总收入，结果整理成表格。</p>
          <div className="table10"><div className="head10"><span>班级</span><span>人数</span><span>单价</span><span>折扣</span><span>实收</span></div>
            {BILL.map((x, i) => <button key={x[0]} type="button" aria-pressed={ok(i)} className={ok(i) ? "ok" : ""} onClick={() => { setMine([...new Set([...mine, i])]); setLast(i); }}><span>{x[0]}</span><span>{x[1]}</span><span>{x[2]}</span><span>{x[3]}</span><span>{fmt(got(x))}{ok(i) ? " ✓" : ""}</span></button>)}
            <div className="foot10"><span>合计</span><b>{fmt(TOTAL)}</b></div></div>
        </div>
        <div className="b-stack">
          <div className="calc10"><small>我的计算器</small><p>{r[1]} × {r[2]} × {r[3]}</p><strong>{last === null && n === 0 ? "点一行，按一遍" : fmt(got(r))}</strong></div>
          <ol className="seen10"><li className={show(step, 1)}>公式对：人数 × 单价 × 折扣</li><li className={show(step, 2)}>抽查三行：{Math.min(n, 3)} / 3</li><li className={show(step, 3)}>六个班，一个没漏，没有退费混进来</li></ol>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 渠道和读者 ───────────── */

const READERS = [
  { who: "老板", gets: "一页纸，三个数", tint: "sunshine" },
  { who: "带班老师", gets: "排班待办，写着负责人", tint: "mint" },
  { who: "对外的客户", gets: "套模板的正式文档", tint: "bubblegum" }
] as const;

function Channel() {
  const [at, pick, step] = useAt<"pc" | "phone" | "fixed">("channel", (s) => (s >= 2 ? "fixed" : "phone"), "pc");
  return (
    <Frame slideId="channel" eyebrow="想想渠道" title="最后，在哪儿看？" compact>
      <Switch label="在哪儿看" value={at} onChange={pick} options={[{ id: "pc", text: "电脑" }, { id: "phone", text: "手机" }, { id: "fixed", text: "手机，说清渠道" }]} />
      <div className="screens">
        <div className={`screen10 ${at}`} key={at} data-noclip>{at === "fixed" ? <ul><li><b>42 人</b>周三晚班，最多</li><li><b>36 人</b>周六上午</li><li><b>28 人</b>周日下午</li></ul> : <table><tbody>{WIDE.map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table>}</div>
        <div className="b-stack"><p className="b-big" role="status">{at === "pc" ? "清清楚楚" : at === "phone" ? "老师和教室呢？" : "一眼看完"}</p>{at === "fixed" ? <p className="b-text half10">“这份要贴进微信，用几行短句，不要表格，结论放最前面。”</p> : <p className={`b-small ${show(step, 1)}`}>贴进微信、邮件正文，复杂格式常常会丢</p>}</div>
      </div>
      <div className={`readers10 ${show(step, 3)}`}>{READERS.map((r) => <p key={r.who} className={`tint-${r.tint} b-wash`}><b>{r.who}</b>{r.gets}</p>)}</div>
    </Frame>
  );
}

/* ───────────── 你来做 ───────────── */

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
      { say: "Artifact 看着高级，什么都做成它", truth: false, why: "只想知道哪个班人最多，开个窗口就是多余，一句话回答就够了。" },
      { say: "代码算出来的，整份就不用看了", truth: false, why: "退费的行算进去没有？公式、范围、分类，代码都不管，要你看。" },
      { say: "要导入系统，直接说：只要表格，别写别的", truth: true, why: "把列名一起写上：班级、人数、单价、折扣。拿到一大段文字，让它重出一份。" }
    ]} />
  </Frame>
);

/* ───────────── 五天串起来 ───────────── */

const CHAIN = [
  { name: "Output Evaluation and Fitness for Purpose", note: "能直接用、要改，还是要人更正", ask: "题干问：这份东西能不能直接用？", tint: "coral" },
  { name: "Hallucination Detection and Verification", note: "说得很肯定，却没有出处", ask: "题干问：这句话有没有出处？", tint: "sky" },
  { name: "Review Depth and Escalation", note: "错了会怎样，给谁看", ask: "题干问：核到什么程度，交给谁？", tint: "mint" },
  { name: "Output Adaptation and Format Selection", note: "读者和渠道，决定形态", ask: "题干问：发给谁、放在哪儿，用哪种形态？", tint: "sunshine" }
] as const;

function Domain() {
  const step = useStep("domain");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const at = mine ?? (isClassroom ? Math.min(Math.max(step - 1, 0), 3) : 3);
  return (
    <Frame slideId="domain" eyebrow="Domain 2 · 20%" title="一份报名汇报，走完五天">
      <p className="b-mid tag10">Output Evaluation and Quality Control</p>
      <div className="chain10" role="group" aria-label="四项技能">{CHAIN.map((c, i) => (
        <button key={c.name} type="button" aria-pressed={i === at} className={`${show(step, i + 1)} tint-${c.tint}${i === at ? " on" : ""}`} onClick={() => setMine(i)}><b>{c.name}</b><span>{c.note}</span></button>
      ))}</div>
      <p className="b-moral" role="status">{CHAIN[at].ask}</p>
    </Frame>
  );
}

const Close = () => (
  <Wrap also={{ title: "Create and edit files with Claude", href: "https://academy.claude.com/tutorials/create-and-edit-files-with-claude-to-eliminate-hours-of-busy-work", length: "10 分钟" }} title="域二走完了，真不错"
    keeps={[
      { big: "看场合穿", text: "谁来读，放在哪儿用", tint: "sky" },
      { big: "要准就跑代码", text: "“仔细算”，还是在估", tint: "sunshine" },
      { big: "你来看", text: "公式、范围、分类，归你管", tint: "mint" }
    ]}
    next="进域三。一件活摆在面前，那么多功能，拿哪几样？"
    read={{ title: "Creating with artifacts（Claude 101）", why: "哪些适合做成 Artifact，不看也不影响今天的内容。", href: "https://academy.claude.com/courses/claude-101/creating-with-artifacts", length: "10 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>内容对了<br />长得对吗？</>} lead="五身衣服，看场合穿" orbit={["一大坨字", "在手机上看", "仔细算算", "谁来读？"]} art={<Closet />} />,
  <Readers />, <Inline />, <Artifact />, <Data />, <Skill />, <Choose />, <Count />, <Code />, <Careful />, <Verify />, <Check />, <Demo />, <Channel />, <Practice />, <Pitfalls />, <Domain />, <Close />
]);
