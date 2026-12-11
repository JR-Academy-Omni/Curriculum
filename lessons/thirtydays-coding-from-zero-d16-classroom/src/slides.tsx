import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { useTurn } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, inLang, lift, show, usePractice } from "./kit";
import { REVIEW_PROMPT, SPEC_QUESTIONS, SPEC_REFERENCE } from "./lessonCode";
import { useStep } from "./lessonContext";

/* ───────────── today's material ───────────── */

type Field = { name: string; what: string; looks: string };
type Spec = { problem: string; fields: Field[]; totals: string[]; notdo: string[] };

const REFERENCE: Spec = {
  problem: SPEC_REFERENCE.problem,
  fields: SPEC_REFERENCE.fields.map((field) => ({ ...field })),
  totals: [...SPEC_REFERENCE.totals],
  notdo: [...SPEC_REFERENCE.notdo]
};
const QUESTIONS = SPEC_QUESTIONS.split("\n").filter((line) => /^\d+\. /.test(line)).map((line) => line.replace(/^\d+\. /, ""));

/** tool-spec.md in the same layout as the handed-out starter. */
function toMarkdown(spec: Spec) {
  const fields = spec.fields.filter((field) => field.name.trim() || field.what.trim() || field.looks.trim());
  const rows = (fields.length ? fields : [{ name: "", what: "", looks: "" }]).map((field) => `| ${field.name.trim()} | ${field.what.trim()} | ${field.looks.trim()} |`);
  const totals = spec.totals.filter((item) => item.trim());
  const notdo = spec.notdo.filter((item) => item.trim());
  return [
    "# 记账小工具说明（第一版）",
    "",
    "## 它帮我解决什么",
    "",
    spec.problem.trim(),
    "",
    `## 每一笔记什么（${fields.length} 个字段）`,
    "",
    "| 字段 | 填什么 | 长什么样 |",
    "|---|---|---|",
    ...rows,
    "",
    "## 记完想看到什么汇总",
    "",
    ...(totals.length ? totals.map((item) => `- ${item.trim()}`) : ["- "]),
    "",
    "## 第一版不做的事",
    "",
    ...(notdo.length ? notdo.map((item, i) => `${i + 1}. ${item.trim()}`) : ["1. ", "2. ", "3. "]),
    ""
  ].join("\n");
}

/** The spec as a rendered page: the same three parts the learner writes. */
function SpecDoc({ spec, focus = null, hide = [], strike = {}, flag = {}, compact = false }: {
  spec: Spec;
  compact?: boolean;
  focus?: "fields" | "totals" | "notdo" | null;
  hide?: ("problem" | "fields" | "totals" | "notdo")[];
  strike?: Record<string, boolean>;
  flag?: Record<string, string>;
}) {
  return (
    <article className={`spec-doc ${compact ? "compact" : ""}`}>
      <span className="spec-file">expense-tracker/tool-spec.md</span>
      <h3>记账小工具说明（第一版）</h3>
      {!hide.includes("problem") && (
        <section>
          <h4>它帮我解决什么</h4>
          <p>{spec.problem}</p>
        </section>
      )}
      {!hide.includes("fields") && (
        <section className={focus === "fields" ? "on" : ""}>
          <h4>每一笔记什么（{spec.fields.length} 个字段）</h4>
          <table>
            <thead><tr><th>字段</th><th>填什么</th><th>长什么样</th></tr></thead>
            <tbody>
              {spec.fields.map((field) => (
                <tr key={field.name} className={strike[field.name] ? "gone" : ""}>
                  <td>{field.name}</td><td>{field.what}</td><td className={flag[field.name] ? "flag" : "looks"}>{flag[field.name] ?? field.looks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
      {!hide.includes("totals") && (
        <section className={focus === "totals" ? "on" : ""}>
          <h4>记完想看到什么汇总</h4>
          <ul>{spec.totals.map((item) => <li key={item} className={flag[item] ? "flag" : ""}>{item}</li>)}</ul>
        </section>
      )}
      {!hide.includes("notdo") && (
        <section className={focus === "notdo" ? "on" : ""}>
          <h4>第一版不做的事</h4>
          <ol>{spec.notdo.map((item) => <li key={item}>{item}</li>)}</ol>
        </section>
      )}
    </article>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "字段" },
  { text: "32.50", code: true },
  { text: "汇总" },
  { text: "第一版不做" },
  { text: "tool-spec.md", code: true },
  { text: "4 天做完" }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  const doc = <SpecDoc spec={REFERENCE} hide={["problem"]} compact />;
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float spec-cover ${step >= 1 ? "lit" : ""}`}>{doc}</div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">写一页<br />记账工具说明</h1>
        <p className="lead cover-in">写代码之前，先说清楚：记什么、看什么、第一版不做什么。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>你自己的花钱习惯</b>没记过账也行，想想上周钱花在哪了</p>
          <p><b>新建 expense-tracker 文件夹</b>今天的说明存在这里，后面 4 天都照着它做</p>
        </div>
        <div className="cover-result-phone spec-cover">{doc}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：一页纸，三块 ───────────── */

const FLOW = [
  { verb: "记什么", title: "每一笔填哪几样", note: "最多 5 个字段，每个写清填什么、长什么样", art: <code className="mini-tag">金额 · 32.50</code> },
  { verb: "看什么", title: "记完想看到什么汇总", note: "最多两条，每条写清怎么算", art: <code className="mini-tag">总支出</code> },
  { verb: "不做什么", title: "第一版先不做的事", note: "至少 3 件，每件一句话说为什么先不做", art: <code className="mini-tag">图表</code> }
];

function IdeaSlide() {
  const step = useStep("idea");
  const lifted = useTurn(step, FLOW.length);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一页纸，只写三块">
      <ol className="flow">
        {FLOW.map((node, i) => (
          <li key={node.verb} className={lift(step, i + 1, "flip")}>
            <div className={`flow-card ${lifted === i ? "up" : ""}`}>
              <span className="flow-no">{i + 1}</span>
              <div className="flow-art">{node.art}</div>
              <strong className="flow-title"><em>{node.verb}</em>{node.title}</strong>
              <p>{node.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={`odd-foot ${show(step, 4)}`}>后面 4 天，每天做一块，都照着这一页。</p>
    </Frame>
  );
}

/* ───────────── 3 · read：参考说明，一块一块看 ───────────── */

const READ_NOTES = [
  { part: "fields" as const, head: "4 个字段就够", body: "日期、金额、分类、备注。超过 4 样，大多数人第三天就不记了" },
  { part: "totals" as const, head: "两条汇总，都能用字段算出来", body: "总支出把金额加起来；分类小计按分类把金额分开加" },
  { part: "notdo" as const, head: "不做的，以后都可以再加", body: "先让“记一笔、看总数”跑起来，这才是每天会用的部分" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, READ_NOTES.length);
  const note = turn === null ? null : READ_NOTES[turn];
  return (
    <Frame slideId="read" eyebrow="讲解" title="一份写好的说明长这样" tone="night">
      <div className="read spec-read">
        <SpecDoc spec={REFERENCE} focus={note?.part ?? null} hide={["problem"]} compact />
        <div className="read-right">
          <div className={`read-note ${note ? "on" : ""}`}>
            <b>{note ? note.head : "三块，都写具体的东西"}</b>
            <p>{note ? note.body : "每一行都能拿去照着做"}</p>
          </div>
          <div className={`looks-callout ${show(step, 1)}`}>
            <span>“长什么样”写真实的值</span>
            <p><code>32.50</code>写出来才发现：要不要两位小数？能不能是负数？</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：想按月看，却没有日期 ───────────── */

const NO_DATE: Spec = {
  ...REFERENCE,
  fields: REFERENCE.fields.filter((field) => field.name !== "日期"),
  totals: ["总支出：所有记录加起来，保留两位小数", "每个月花了多少"]
};

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="by-month"
          question={inLang("右边这页说明，汇总里写了“每个月花了多少”，可字段里没有日期。怎么办？", "This spec wants a total for each month, but there is no date field. What do you do?")}
          options={[
            { label: inLang("先不管，写代码时再说", "Leave it; sort it out while coding"), outcome: "wrong:later" },
            { label: inLang("加上日期字段，或者把这条汇总放进“第一版不做”", "Add a date field, or move this total to the leave-it-out list"), outcome: "correct" },
            { label: inLang("让 AI 自己猜每笔是哪个月", "Let the AI guess the month of each entry"), outcome: "wrong:guess" }
          ]}
          rightNote="对：每条汇总都要能只用表格里的字段算出来"
          retryNote="想一想：没有日期，程序拿什么分月份？"
        />
        <div className="check-art rise">
          <SpecDoc spec={NO_DATE} hide={["problem", "notdo"]} flag={{ 每个月花了多少: "x" }} />
          <p className="art-caption">字段里没有日期</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：回答 5 个问题 → 字段 → 汇总 → 不做 → 请 AI 挑毛病 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? Math.min(step, 4) : 4;
  const hide: ("problem" | "fields" | "totals" | "notdo")[] = [];
  if (stage < 1) hide.push("fields");
  if (stage < 2) hide.push("totals");
  if (stage < 3) hide.push("notdo");
  const focus = stage === 1 ? "fields" : stage === 2 ? "totals" : stage === 3 ? "notdo" : null;
  const ask = [[0], [1], [2], [3, 4], [0, 1, 2, 3, 4]][stage];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="先回答 5 个问题，再一块一块写" compact>
      <div className="demo">
        <div className="stack">
          {stage < 4 ? (
            <div className="chat">
              <div className="chat-head"><span className="task-label">spec-questions.md · 写说明前先回答</span></div>
              <ol className="q-list">
                {QUESTIONS.map((question, i) => <li key={question} className={ask.includes(i) ? "on" : i < ask[0] ? "done" : ""}>{question}</li>)}
              </ol>
            </div>
          ) : (
            <CopyBox label="最后一步：整页发给 AI，请它挑毛病" text={REVIEW_PROMPT} />
          )}
        </div>
        <div className="demo-right spec-demo">
          <SpecDoc spec={REFERENCE} hide={hide} focus={focus} compact />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：在页面上写你的说明 ───────────── */

type CheckId = "fields" | "looks" | "totals" | "notdo";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "fields", text: "字段 3 到 5 个，每个都写了填什么、长什么样" },
  { id: "looks", text: "“长什么样”写的是真实的值，比如 32.50" },
  { id: "totals", text: "汇总最多两条，每条写了怎么算" },
  { id: "notdo", text: "“第一版不做”至少 3 件" }
];
/** "长什么样" that only names a kind of thing instead of showing a value. */
const VAGUE = /^(一个|一段|一句|填)?(数字|数|整数|小数|文字|文本|字|字符串|日期|时间|选项|内容|金额|分类|名字|名称|number|text|string|date|value)$/i;

type Verdict = { passed: CheckId[]; failed: string | null; found: string };

function judge(spec: Spec): Verdict {
  const fields = spec.fields.filter((field) => field.name.trim() || field.what.trim() || field.looks.trim());
  const totals = spec.totals.filter((item) => item.trim());
  const notdo = spec.notdo.filter((item) => item.trim());
  const passed: CheckId[] = [];
  const countOk = fields.length >= 3 && fields.length <= 5;
  const filledOk = fields.every((field) => field.name.trim() && field.what.trim() && field.looks.trim());
  const vague = fields.filter((field) => VAGUE.test(field.looks.trim()));
  const totalsOk = totals.length >= 1 && totals.length <= 2;
  const notdoOk = notdo.length >= 3;
  if (countOk && filledOk) passed.push("fields");
  if (fields.length && filledOk && !vague.length) passed.push("looks");
  if (totalsOk) passed.push("totals");
  if (notdoOk) passed.push("notdo");
  const found = vague.length ? `“${vague[0].name}”长什么样写的是“${vague[0].looks}”` : `${fields.length} 个字段 · ${totals.length} 条汇总 · ${notdo.length} 件不做`;
  let failed: string | null = null;
  if (fields.length > 5) failed = "too-many";
  else if (fields.length < 3) failed = "too-few";
  else if (!filledOk) failed = "empty-cell";
  else if (vague.length) failed = "vague";
  else if (!totalsOk) failed = totals.length ? "totals-many" : "totals";
  else if (!notdoOk) failed = "notdo";
  return { passed, failed, found };
}

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/markdown;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const EMPTY: Spec = { problem: "", fields: [{ name: "", what: "", looks: "" }], totals: [""], notdo: ["", "", ""] };

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("tool-spec");
  const [spec, setSpec] = useState<Spec>(EMPTY);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const done = outcome === "correct" || revealed;
  const ready = verdict?.failed === null;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setSpec(REFERENCE);
    setVerdict(judge(REFERENCE));
  }, [revealed, outcome]);

  // Changing the page after it passed means it has to be checked again before the AI step.
  useEffect(() => {
    if (!done) setVerdict((current) => (current && current.failed === null ? null : current));
  }, [spec]); // eslint-disable-line react-hooks/exhaustive-deps

  const setField = (i: number, key: keyof Field, value: string) =>
    setSpec((current) => ({ ...current, fields: current.fields.map((field, k) => (k === i ? { ...field, [key]: value } : field)) }));
  const setItem = (list: "totals" | "notdo", i: number, value: string) =>
    setSpec((current) => ({ ...current, [list]: current[list].map((item, k) => (k === i ? value : item)) }));
  const add = (list: "fields" | "totals" | "notdo") =>
    setSpec((current) => ({ ...current, [list]: [...current[list], list === "fields" ? { name: "", what: "", looks: "" } : ""] }) as Spec);

  const check = () => {
    const next = judge(spec);
    setVerdict(next);
    if (next.failed) submit(`wrong:${next.failed}`);
  };
  const stateOf = (id: CheckId) => (done ? "ticked" : !verdict ? "" : verdict.passed.includes(id) ? "ticked" : "missed");
  const prompt = REVIEW_PROMPT.replace("（把你的说明贴在这里）", toMarkdown(spec));

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "说明写好了：下载 tool-spec.md，存进 expense-tracker 文件夹" };
  else if (revealed) note = { tone: "right", text: "右边是参考说明，对照着写你自己的那份" };
  else if (outcome === "wrong:not-asked") note = { tone: "wrong", text: "复制上面这段发给 AI，按它的意见改一处，再回来点" };
  else if (verdict?.failed) note = { tone: "wrong", text: "红色那条按老师说的改，改好再点检查" };
  else if (ready) note = { tone: "right", text: "四条都过了。最后一步：发给 AI 挑毛病" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="写你自己的记账工具说明" compact>
      <div className="practice spec-practice">
        <div className="stack">
          {!ready && !done && <ol className="steps">
            <li>先只写字段表：4 个字段就够，“长什么样”写一个真实的值</li>
            <li>再写汇总（最多两条）和第一版不做的事（至少 3 件），点「检查」</li>
            <li>都过了，把整页发给 AI 挑毛病，改一处再回来</li>
          </ol>}
          <ul className="checklist" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}{item.id === "fields" && verdict && !revealed && <em className="found">{verdict.found}</em>}</span>
                </li>
              );
            })}
          </ul>
          {ready && !done ? (
            <>
              <CopyBox label="整页说明已经填进去了：复制发给 AI" text={prompt} compact />
              <div className="self-check">
                <span>AI 挑完毛病，你改了至少一处，或写下了为什么不改？</span>
                <div>
                  <button type="button" className="not-yet" onClick={() => submit("wrong:not-asked")}>还没发</button>
                  <button type="button" className="run-btn" onClick={() => submit("correct")}>改好了</button>
                </div>
              </div>
            </>
          ) : null}
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          {done && <button type="button" className="not-yet" onClick={() => download("tool-spec.md", toMarkdown(spec))}>下载 tool-spec.md</button>}
        </div>
        <div className="spec-form">
          <label className="spec-q">
            <span>它帮我解决什么</span>
            <textarea value={spec.problem} onChange={(event) => setSpec({ ...spec, problem: event.target.value })} disabled={done} rows={2} placeholder="想想上周钱花在哪了，月底卡在哪" />
          </label>
          <div className="spec-q">
            <span>每一笔记什么（最多 5 个字段）</span>
            <table className="spec-table">
              <thead><tr><th>字段</th><th>填什么</th><th>长什么样</th></tr></thead>
              <tbody>
                {spec.fields.map((field, i) => (
                  <tr key={i}>
                    {(["name", "what", "looks"] as const).map((key) => (
                      <td key={key}><input value={field[key]} onChange={(event) => setField(i, key, event.target.value)} disabled={done} aria-label={`第 ${i + 1} 个字段的${key === "name" ? "名字" : key === "what" ? "填什么" : "长什么样"}`} /></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {!done && <button type="button" className="add-row" onClick={() => add("fields")}>＋ 加一个字段</button>}
          </div>
          <div className="spec-q two">
            <div>
              <span>记完想看到什么汇总</span>
              {spec.totals.map((item, i) => <input key={i} value={item} onChange={(event) => setItem("totals", i, event.target.value)} disabled={done} aria-label={`第 ${i + 1} 条汇总`} />)}
              {!done && <button type="button" className="add-row" onClick={() => add("totals")}>＋ 加一条</button>}
            </div>
            <div>
              <span>第一版不做的事</span>
              {spec.notdo.map((item, i) => <input key={i} value={item} onChange={(event) => setItem("notdo", i, event.target.value)} disabled={done} aria-label={`第一版不做的第 ${i + 1} 件`} />)}
              {!done && <button type="button" className="add-row" onClick={() => add("notdo")}>＋ 加一件</button>}
            </div>
          </div>
          {!done && <button type="button" className="run-btn spec-run" onClick={check}>检查</button>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种常见错 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="说明写好了？对一对这三处" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">第一版什么都想要</span>
          <div className="fix-art chips-art">{["登录", "云同步", "多币种", "图表", "预算提醒"].map((item) => <span key={item}>{item}</span>)}</div>
          <p><b>每个都写进“第一版不做”</b>先让“记一笔、看总数”跑起来</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">金额：数字</span>
          <div className="fix-art line-art">
            <p><span>只写了</span><b className="weak">数字</b></p>
            <p className="add"><span>写真实的值</span><b>32.50</b></p>
          </div>
          <p><b>写出来才知道要想什么</b>两位小数？能不能是负数？</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">让 AI 直接写</span>
          <div className="fix-art quote-art"><p>{QUESTIONS[0]}</p></div>
          <p><b>这题只有你自己知道</b>AI 可以挑毛病，说明要写你的习惯</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>AI 建议加新功能？</b>先别加，写进“第一版不做”。第 25 天可以自己选一个功能来加
      </p>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${lift(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ReadSlide key="read" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
