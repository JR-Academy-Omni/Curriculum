import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { useTurn } from "./components/kit";
import { PracticeLab } from "./components/PracticeLab";
import { CodeLines, LiveTracker, type PlayStep } from "./components/Tracker";
import { CHECK_ORDER, type CheckId, checkDay } from "./dayCheck";
import { ChoiceQuestion, DAY_LABEL, Frame, Highlighted, inLang, lift, show } from "./kit";
import { useStep } from "./lessonContext";
import { AI_REQUEST, FINISHED_JS, INDEX_HTML, STARTER_JS } from "./trackerCode";
import { TEST_EXPENSES, add } from "./trackerLab";

const SCROLL = { do: "scroll" as const };
const REFRESH = { do: "refresh" as const };
const DELETE_TAXI = { do: "delete" as const, match: "打车" };
const DELETE_FIRST = { do: "delete" as const, match: "" };
const SIX = TEST_EXPENSES.map(add);
const FULL_RUN: PlayStep[] = [...SIX, DELETE_TAXI, ...Array.from({ length: 5 }, () => DELETE_FIRST), REFRESH, SCROLL];
const PASTE_NOTE = "（把 app.js 贴在这里）";
const REQUEST_WITH_CODE = AI_REQUEST.replace(PASTE_NOTE, STARTER_JS);
const REQUEST_SHOWN = AI_REQUEST.replace(`\n\n${PASTE_NOTE}`, "").trim();

/** The six test expenses as the finished tracker saves them, so the cover opens already filled in. */
const SAVED_SIX = {
  "expense-entries": JSON.stringify(TEST_EXPENSES.map((e, i) => ({ id: i + 1, date: e.date, amount: Number(e.amount), category: e.category, note: e.note })))
};

const TONE: Record<string, string> = { 餐饮: "coral", 交通: "sky", 日用: "mint" };
const SUBTOTAL: Record<string, string> = { 餐饮: "44.50", 交通: "29.50", 日用: "25.50" };

/* ───────────── 1 · welcome：深色 3D 封面，六笔账按分类算好 ───────────── */

const ORBIT = [
  { text: "按分类" },
  { text: "餐饮：44.50" },
  { text: "renderSummary()", code: true },
  { text: "99.50", code: true },
  { text: "还没有记录" },
  { text: "totals", code: true }
];

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result tall float ${step >= 1 ? "lit" : ""}`}>
            <LiveTracker html={INDEX_HTML} js={FINISHED_JS} storage={SAVED_SIX} play={[SCROLL]} zoom={0.62} tilt="right" />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">按分类<br />统计花费</h1>
        <p className="lead cover-in">总支出下面多一块“按分类”：餐饮、交通、日用各花了多少；一笔都没有时，显示一句提示。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要用到</span>
          <p><b>app.js</b>第 19 天做好的那份</p>
          <p><b>index.html</b>今天的新版，多了“按分类”一块</p>
          <p><b>测试数据</b>6 笔，3 个分类，这页上都有</p>
        </div>
        <div className="cover-result-phone">
          <LiveTracker html={INDEX_HTML} js={FINISHED_JS} storage={SAVED_SIX} play={[SCROLL]} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：真的六笔测试数据，分组 → 加总 → 核对 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const grouped = step >= 1;
  const rows = grouped ? [...TEST_EXPENSES].sort((a, b) => Object.keys(TONE).indexOf(a.category) - Object.keys(TONE).indexOf(b.category)) : TEST_EXPENSES;
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先分组，再加总，最后核对">
      <div className="group-board">
        <table className="expense-table rise">
          <thead><tr><th>日期</th><th>金额</th><th>分类</th><th>备注</th></tr></thead>
          <tbody>
            {rows.map((e) => (
              <tr key={e.note} className={grouped ? `wash-${TONE[e.category]}` : ""}>
                <td>{e.date}</td><td className="num">{e.amount}</td><td><span className={`cat cat-${TONE[e.category]}`}>{e.category}</span></td><td>{e.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="group-side">
          <ul className={`subtotals ${lift(step, 2)}`}>
            {Object.keys(TONE).map((c) => (
              <li key={c} className={`wash-${TONE[c]}`}><span className={`cat cat-${TONE[c]}`}>{c}</span><b>{SUBTOTAL[c]}</b></li>
            ))}
          </ul>
          <p className={`sum-check ${lift(step, 3)}`}>44.50 + 29.50 + 25.50 = <b>99.50</b><span>正好等于总支出</span></p>
          <p className={`empty-note ${lift(step, 4)}`}><span>一笔都没有时</span>还没有记录。填上面的表单，记下第一笔吧。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：renderSummary，四处轮流亮起 ───────────── */

const PICK = [70, 83, 85, 86, 87, 88, 91, 92, 93, 94, 95, 96, 97, 99, 101, 103];
const FOCUS = [
  { lines: [85, 86, 87, 88], label: "第 85–88 行", title: "先判断有没有记录", note: "没有就显示提示，然后 return，不再往下算" },
  { lines: [91, 92, 93, 94, 95, 96, 97], label: "第 91–97 行", title: "totals：按分类加", note: "每笔按分类加进对应的格子" },
  { lines: [99, 101, 103], label: "第 99–103 行", title: "一个分类一行", note: "写成“餐饮：44.50”，toFixed(2) 保留两位" },
  { lines: [70], label: "第 70 行", title: "写在 render 最后", note: "新增、删除、刷新都经过这里，小计都会重算" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, FOCUS.length);
  const focus = turn === null ? [] : FOCUS[turn].lines;
  return (
    <Frame slideId="read" eyebrow="讲解" title="renderSummary，四处最要紧" tone="night">
      <div className="read">
        <CodeLines code={FINISHED_JS} pick={PICK} dense hot={FOCUS.flatMap((f) => f.lines)} focus={focus} label="app.js 的 renderSummary" />
        <ol className="note-cards">
          {FOCUS.map((f, i) => (
            <li key={f.title} className={`note-card ${turn === i ? "on" : ""} ${lift(step, i + 1)}`}>
              <span className="note-lines">{f.label}</span>
              <code>{f.title}</code>
              <p>{f.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="stale-subtotal"
          question={inLang("删掉打车 25.00 以后，列表和总支出都变了，交通却还是 29.50。哪里出了问题？", "After deleting the taxi 25.00, the list and the total change, but Transport still shows 29.50. What went wrong?")}
          options={[
            { label: inLang("renderSummary() 只在添加时调用了", "renderSummary() is only called when adding"), outcome: "correct" },
            { label: inLang("没有记录时少了 emptyText.hidden = false", "emptyText.hidden = false is missing for no entries"), outcome: "wrong:empty" },
            { label: inLang("小计少了 toFixed(2)", "The subtotals are missing toFixed(2)"), outcome: "wrong:fixed" }
          ]}
          rightNote="对：挪到 render 的最后，删除也会重算"
          retryNote="想一想：删除以后，谁没被叫到？"
        />
        <div className="check-art rise">
          <div className="flash-art">
            <div className="flash-frame">
              <span className="flash-row filled">总支出：99.50</span>
              <span className="flash-row filled">交通：29.50</span>
              <span className="flash-label">删掉打车 25.00</span>
            </div>
            <span className="flash-arrow" aria-hidden>→</span>
            <div className="flash-frame blank">
              <span className="flash-row filled">总支出：74.50</span>
              <span className="flash-row filled stale">交通：29.50</span>
              <span className="flash-label">交通没动</span>
            </div>
          </div>
          <p className="art-caption">小计和总计对不上了</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：清空 → 填六笔 → 删打车 → 全删完刷新 ───────────── */

const DEMO_STEPS: Record<number, PlayStep[]> = {
  1: [SCROLL],
  2: [...SIX, SCROLL],
  3: [...SIX, DELETE_TAXI, SCROLL],
  4: FULL_RUN
};

function DemoSlide() {
  const step = useStep("demo");
  const at = Number.isFinite(step) ? Math.min(step, 4) : 4;
  const notes = ["换 index.html，发要求", "清空：显示提示", "填六笔：99.50", "删打车：交通 4.50", "全删完刷新：提示回来"];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="清空、填六笔、删打车" compact>
      <div className="demo">
        <div className="stack">
          <div className="chat">
            <div className="chat-head"><span className="task-label">① 发给 AI：要求 + app.js</span></div>
            <p className="chat-text small"><Highlighted text={REQUEST_SHOWN} marks={["没有记录时显示 empty 那段提示", "在 render 的最后调用它"]} on /></p>
          </div>
          <ol className="demo-timeline">
            {notes.map((note, i) => <li key={note} className={i <= at ? (i === at ? "now" : "done") : ""}>{note}</li>)}
          </ol>
        </div>
        <div className="demo-right">
          <span className="task-label">② 右边是真的在跑</span>
          <LiveTracker html={INDEX_HTML} js={at >= 1 ? FINISHED_JS : STARTER_JS} play={DEMO_STEPS[at] ?? [SCROLL]} playKey={`step-${at}`} zoom={0.62} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：贴回 app.js，程序替你填六笔、删、清空 ───────────── */

const CHECK_TEXT: Record<CheckId, string> = {
  "empty-hint": "一笔都没有时显示提示，没有 NaN 或 undefined",
  six: "填完 6 笔：餐饮 44.50、交通 29.50、日用 25.50，总支出 99.50",
  "after-delete": "删掉打车：交通 4.50，总支出 74.50",
  "all-deleted": "全删完再刷新：提示又出现，总支出 0.00"
};

function PracticeSlide() {
  return (
    <PracticeLab
      practiceId="category-summary"
      title="给记账工具加上“按分类”"
      steps={["复制 ① 的要求（带上了第 19 天的 app.js），发给 AI，把回的完整 app.js 贴进 ②", "在旁边的工具里填几笔试试，再点「检查」：从空的开始，填 6 笔、删打车、全删完"]}
      order={CHECK_ORDER}
      text={CHECK_TEXT}
      check={checkDay}
      html={INDEX_HTML}
      finished={FINISHED_JS}
      placeholder={"// 贴进 AI 回的完整 app.js\n// 今天的 index.html 已经换好了"}
      copyLabel="① 要求：复制时自动带上 app.js"
      copyShown={REQUEST_SHOWN}
      copyText={REQUEST_WITH_CODE}
      play={[...SIX, DELETE_TAXI, SCROLL]}
      busyText="正在替你填 6 笔、删打车、再全删完……"
      rightText="四条都过了：小计加起来，永远等于总计"
      refreshable
    />
  );
}

/* ───────────── 7 · verify：三张卡依次翻入 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="数字对不上？先看这三处" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">删除后小计没变</span>
          <div className="fix-art code-art"><code>renderSummary();</code></div>
          <p><b>写在 render 的最后</b>不要只放在添加那段里</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">空白或 NaN</span>
          <div className="fix-art code-art"><code>entries.length === 0</code></div>
          <p><b>先判断空</b>是就显示提示并 return，不再往下算</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">加起来差一点点</span>
          <div className="fix-art tail-art"><s>12.5元</s><b>12.50</b></div>
          <p><b>逐笔对照测试数据</b>多半是分类选错，或金额带了“元”变成 NaN</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>拿计算器</b>先把每个分类单独加一遍；找到那一笔，记下当时输了什么，明天写问题描述用得上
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
