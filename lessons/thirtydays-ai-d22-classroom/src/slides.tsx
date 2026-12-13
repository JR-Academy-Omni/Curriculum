import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 22). */

const ASK =
  "请写一个完整的单文件 HTML 预算小工具：输入筹备人数、每人费用和币种。人数必须是不小于 0 的整数，费用不小于 0 且最多两位小数；空白要报错，不当成 0。金额保留两位小数；改币种只换标签，不做汇率换算，也不加别的费用。";
const ASK_KEY_LINES = ["金额保留两位小数", "改币种只换标签，不做汇率换算"];

/** The budget rules from the lesson, as a pure function so the slide behaves like the finished tool. */
function budget(people: string, cost: string): { ok: true; total: string } | { ok: false; message: string } {
  const p = people.trim();
  const c = cost.trim();
  if (p === "") return { ok: false, message: "请填写人数" };
  if (!/^\d+$/.test(p)) return { ok: false, message: "人数要是不小于 0 的整数" };
  if (c === "") return { ok: false, message: "请填写每人费用" };
  if (!/^\d+(\.\d+)?$/.test(c)) return { ok: false, message: "费用要是不小于 0 的数" };
  if (/\.\d{3,}/.test(c)) return { ok: false, message: "费用最多两位小数" };
  const cents = Math.round(Number(c) * 100) * Number(p);
  return { ok: true, total: (cents / 100).toFixed(2) };
}

function Calc({ preset, compact = false }: { preset?: { people: string; cost: string }; compact?: boolean }) {
  const [people, setPeople] = useState(preset?.people ?? "6");
  const [cost, setCost] = useState(preset?.cost ?? "15");
  useEffect(() => {
    if (preset) { setPeople(preset.people); setCost(preset.cost); }
  }, [preset?.people, preset?.cost]);
  const result = budget(people, cost);
  const peopleBad = !result.ok && result.message.includes("人数");
  const costBad = !result.ok && result.message.includes("费用");
  return (
    <div className={`calc ${compact ? "compact" : ""}`}>
      <label className="calc-row"><span>筹备人数</span><input className={peopleBad ? "bad" : ""} value={people} inputMode="decimal" onChange={(e) => setPeople(e.target.value)} aria-label="筹备人数" /></label>
      <label className="calc-row"><span>每人费用</span><input className={costBad ? "bad" : ""} value={cost} inputMode="decimal" onChange={(e) => setCost(e.target.value)} aria-label="每人费用" /></label>
      <div className="calc-row"><span>币种</span><span className="fixed">AUD</span></div>
      {result.ok ? (
        <div className="calc-result ok">总额 <b>{result.total}</b> 澳元</div>
      ) : (
        <div className="calc-result err">{result.message}，不显示总额</div>
      )}
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">做一个会拦错误输入的预算小工具</h1>
          <p className="lead">算六个人的筹备费用，也要知道空白、负数和多余的小数该怎么办。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一个输入对了给总额、错了会提醒的小工具</strong>
          <Calc />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const rules = [
    ["1", "人数", "不小于 0 的整数"],
    ["2", "每人费用", "不小于 0，最多两位小数"],
    ["3", "空白", "报错，不当成 0"]
  ];
  return (
    <Frame slideId="idea" eyebrow="讲解" title="人数 × 每人费用 = 总额">
      <div className="split">
        <div className="stack">
          <div className="formula"><small>筹备小组</small>6 × 15 = <span>90.00</span> 澳元</div>
          <p className={`mini-note sun ${show(step, 1)}`}>练习用的筹备费用，不是票价；活动费用还没定</p>
        </div>
        <div className={`claims ${show(step, 2)}`}>
          {rules.map(([no, who, rule]) => (
            <div key={no} className="claim"><i>{no}</i><div><span>{who}</span><small>{rule}</small></div></div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · normal ───────────── */

const NORMAL = [
  { people: "6", cost: "15", total: "90.00" },
  { people: "6", cost: "15.5", total: "93.00" },
  { people: "0", cost: "15", total: "0.00" }
];

function NormalSlide() {
  const step = useStep("normal");
  const at = Math.min(step, 2);
  return (
    <Frame slideId="normal" eyebrow="讲解 · 第一步" title="先试正常值">
      <div className="split">
        <Calc preset={{ people: NORMAL[at].people, cost: NORMAL[at].cost }} />
        <table className="orders compact">
          <caption>三组正常输入</caption>
          <thead><tr><th>人数</th><th>每人费用</th><th>总额</th></tr></thead>
          <tbody>
            {NORMAL.map((row, i) => (
              <tr key={i} className={i === at ? "kept" : i < at ? "" : "faded-row"}>
                <td>{row.people}</td><td>{row.cost}</td><td>{row.total} 澳元</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-blank");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-blank"
          question={inLang("人数填了 6，每人费用那一格留空，工具该怎么办？", "The number of people is 6 and the cost box is empty. What should the tool do?")}
          options={[
            { label: inLang("当成 0，算出总额 0.00 澳元。", "Treat it as 0 and show a total of 0.00 AUD."), outcome: "wrong:zero" },
            { label: inLang("提示费用没填，不显示总额。", "Say the cost is missing and show no total."), outcome: "correct" },
            { label: inLang("自动填上 15，算出 90.00 澳元。", "Fill in 15 automatically and show 90.00 AUD."), outcome: "wrong:default" }
          ]}
          rightNote="空白不是零，是没填"
          retryNote="想一想：空白是 0 吗？工具又怎么知道该填多少？"
        />
        <div className="conditions">
          <div className="condition"><span className="condition-label">筹备人数</span><span className="condition-value">6</span></div>
          <div className="condition open"><span className="condition-label">每人费用</span><span className="condition-value">（空）</span></div>
          <div className={`mini-note warn ${show(done ? 1 : 0, 1)}`}>请填写每人费用，不显示总额</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · bad ───────────── */

const BAD = [
  ["人数", "（空）", "请填写人数"],
  ["人数", "-1", "要是不小于 0 的整数"],
  ["人数", "2.5", "要是整数"],
  ["每人费用", "（空）", "请填写每人费用"],
  ["每人费用", "-1", "要是不小于 0 的数"],
  ["每人费用", "15.555", "最多两位小数"]
];
const BAD_PRESET = [{ people: "2.5", cost: "15" }, { people: "6", cost: "15.555" }, { people: "6", cost: "15" }];

function BadSlide() {
  const step = useStep("bad");
  const at = Math.min(step, 2);
  return (
    <Frame slideId="bad" eyebrow="讲解 · 第二步" title="再试错误输入">
      <div className="split">
        <table className="orders compact err">
          <caption>这些输入都要报错</caption>
          <thead><tr><th>哪一项</th><th>输入</th><th>工具说</th></tr></thead>
          <tbody>
            {BAD.map((row, i) => (
              <tr key={i} className={step >= (i < 3 ? 0 : 1) ? "missing" : "faded-row"}>
                <td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="stack">
          <Calc preset={BAD_PRESET[at]} compact />
          <p className={`mini-note ${show(step, 2)}`}>输入一改，旧金额立刻清掉，不让错误看起来已经算好</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="把规则交给 AI">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 给的东西</span>
          <div className="file-card"><i>HTML</i><div>预算小工具<small>一个完整网页，能打开，也能再改</small></div></div>
          <Calc compact />
          <p className={`mini-note sun ${show(step, 3)}`}>没说过的费用，不许加</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice ───────────── */

const CHECKS = [
  { id: "normal", text: "正常值都对：6×15=90.00，6×15.5=93.00，0×15=0.00" },
  { id: "invalid", text: "人数空/-1/2.5，费用空/-1/15.555，都报错、不算总额" },
  { id: "clear", text: "输入一改，旧金额就清掉" },
  { id: "restore", text: "改回 6 人、15 澳元，重新显示 90.00 澳元，没有别的费用" }
] as const;

function PracticeSlide() {
  usePractice("budget-check");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>先试右边的小工具，每组记下：输入、应得、实际。想要自己的版本，把 ① 发到你用的 AI 对话里（用 CareerOS 的话，就是中间对话框）。</p>
          </div>
          <TaskChecklist practiceId="budget-check" checks={CHECKS} />
        </div>
        <div className="stack">
          <Calc compact />
          <CopyBox label="① 想要自己的版本，发这段" text={ASK} />
        </div>
      </div>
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
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">再练一次：筹备小组改成 8 人、每人 20 澳元，再测空白和 0，应该得到 160.00 澳元。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <NormalSlide key="normal" />,
  <CheckSlide key="check" />,
  <BadSlide key="bad" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <WrapSlide key="wrap" />
];
