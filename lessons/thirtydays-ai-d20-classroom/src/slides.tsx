import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 20). */

const RAW_CSV = [
  "group_id,received_date,people,event_date",
  "R01,2026-10-12,3,2026-10-17",
  "R02,2026-10-13,4,2026-10-17",
  "R03,2026-10-13,1,2026-10-17",
  "R04,2026-10-14,2,2026-10-17"
].join("\n");
const ASK =
  "请用下面的原始 CSV 画一张柱状图：纵轴从 0 开始，刻度一样宽，每根柱子标上人数、日期和算式（比如 4+1=5）。只解释这三天的样本，不要编原因。";
const ASK_KEY_LINES = ["纵轴从 0 开始，刻度一样宽", "只解释这三天的样本"];
const FOLLOW_UP =
  "再加两天：周四 0 人；周五没有数据，留空。请重新画图：周四画 0，周五标“缺失”，不要画成 0；写明有效天数，日均只除以已知的天数；原来的版本也保留。";

type BarData = { label: string; sub?: string; value: number | null; tone?: "focus" };

function Chart({ bars, max = 6, plot = 300, caption }: { bars: BarData[]; max?: number; plot?: number; caption?: string }) {
  const ticks = Array.from({ length: max + 1 }, (_, i) => i);
  return (
    <div className="chart" style={{ "--plot-h": `${plot}px` } as React.CSSProperties}>
      <div className="chart-body">
        <div className="chart-grid">
          {ticks.map((v) => <div key={v} className="chart-tick" style={{ bottom: `${(v / max) * 100}%` }}><span>{v}</span></div>)}
        </div>
        <div className="chart-cols">
          {bars.map((bar) => (
            <div key={bar.label} className="bar-col">
              <div className="bar-area">
                {bar.value === null ? (
                  <div className="bar missing"><span className="bar-val">缺失</span></div>
                ) : (
                  <div className={`bar ${bar.tone ?? ""} ${bar.value === 0 ? "zero" : ""}`} style={bar.value === 0 ? undefined : { height: `${(bar.value / max) * 100}%` }}>
                    <span className="bar-val">{bar.value}</span>
                  </div>
                )}
              </div>
              <span className="bar-label">{bar.label}{bar.sub && <small>{bar.sub}</small>}</span>
            </div>
          ))}
        </div>
      </div>
      {caption && <p className="chart-caption">{caption}</p>}
    </div>
  );
}

const THREE: BarData[] = [
  { label: "10月12日", sub: "3", value: 3 },
  { label: "10月13日", sub: "4+1=5", value: 5, tone: "focus" },
  { label: "10月14日", sub: "2", value: 2 }
];
const FIVE: BarData[] = [
  ...THREE,
  { label: "10月15日", sub: "0", value: 0 },
  { label: "10月16日", sub: "无记录", value: null }
];

const GROUPS = [
  ["R01", "10月12日", "3"],
  ["R02", "10月13日", "4"],
  ["R03", "10月13日", "1"],
  ["R04", "10月14日", "2"]
] as const;

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">从原始数据画一张不说假话的图</h1>
          <p className="lead">按日期加总报名人数，让 AI 画图，再分清“零”和“没有记录”。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一张图，加一句数据撑得住的话</strong>
          <Chart bars={THREE} plot={200} caption="三天样本里，周二报名人数最多。" />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先按日期加总，再画图">
      <div className="split">
        <table className="orders compact">
          <caption>四组报名记录</caption>
          <thead><tr><th>组</th><th>报名日期</th><th>人数</th></tr></thead>
          <tbody>
            {GROUPS.map((row) => (
              <tr key={row[0]} className={step >= 1 && row[1] === "10月13日" ? "focus" : ""}>
                <td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="stack">
          <div className={`sum-tiles ${show(step, 1)}`}>
            <div className="sum-tile"><span>10月12日</span><b>3</b></div>
            <div className="sum-tile hot"><span>10月13日 · 周二<small>两组：4 + 1</small></span><b>5</b></div>
            <div className="sum-tile"><span>10月14日</span><b>2</b></div>
          </div>
          <div className={`total-card ${show(step, 2)}`}>三天合计 <span>10</span> 人</div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="让 AI 画图">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 画出来的图</span>
          <Chart bars={THREE} plot={260} />
          <p className={`mini-note sun ${show(step, 3)}`}>柱子对不对，拿表去对一遍</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-rate");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-rate"
          question={inLang("周二报名 5 人，占全部 10 人的一半。能说“周二的转化率是 50%”吗？", "Tuesday had 5 of the 10 sign-ups, half of them. Can you say “Tuesday's conversion rate is 50%”?")}
          options={[
            { label: inLang("能，周二的转化率是 50%。", "Yes, Tuesday's conversion rate is 50%."), outcome: "wrong:rate" },
            { label: inLang("不能。数据里没有访问量，50% 只是周二占了报名人数的一半。", "No. There is no visit count; 50% only means Tuesday had half of the sign-ups."), outcome: "correct" },
            { label: inLang("能，说明周二的推广最有效。", "Yes, it shows Tuesday's promotion worked best."), outcome: "wrong:cause" }
          ]}
          rightNote="只能说：周二占了报名人数的一半"
          retryNote="想一想：这份数据里有没有“看过页面的人数”？"
        />
        <div className="conditions">
          <div className="condition"><span className="condition-label">有的数据</span><span className="condition-value">每天的报名人数</span></div>
          <div className={`condition ${done ? "open" : ""}`}><span className="condition-label">没有的数据</span><span className="condition-value">看过页面的人数</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · gap ───────────── */

function GapSlide() {
  const step = useStep("gap");
  return (
    <Frame slideId="gap" eyebrow="讲解 · 零和缺失" title="零是零，没有记录是没有记录">
      <div className="split">
        <div className="stack">
          <table className="orders compact">
            <caption>再加两天</caption>
            <thead><tr><th>日期</th><th>人数</th><th>意思</th></tr></thead>
            <tbody>
              <tr className="kept"><td>10月15日 周四</td><td>0</td><td>有这天，没人报名</td></tr>
              <tr className="missing"><td>10月16日 周五</td><td>（空）</td><td>没有记录</td></tr>
            </tbody>
          </table>
          <div className={`avg-card ${show(step, 2)}`}>
            <p className="right">已知 4 天，合计 10：10 ÷ 4 = 2.5</p>
            <p className={`${step >= 3 ? "struck" : ""}`}>把周五当 0：10 ÷ 5 = 2</p>
          </div>
        </div>
        <div className={show(step, 1)}><Chart bars={FIVE} plot={290} /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "sum", text: "三根柱子是 3、5、2，加起来是 10；周二那两组是 4+1=5" },
  { id: "axis", text: "纵轴从 0 开始，刻度一样宽，柱高和表里的数字对得上" },
  { id: "missing", text: "周四画 0，周五标“缺失”；日均是 2.5，不是 2" },
  { id: "claims", text: "没有写原因、趋势或转化率，只说样本里的事实" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("chart-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框），先发 ①，拿到图后再发 ②，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="chart-check" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的图，对照四条核对</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <>
              <Chart bars={FIVE} plot={240} />
              <p className="mini-note">已知四天合计 10，日均 2.5；周五缺失，不画成 0。三天样本里，周二最多。</p>
            </>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={`${ASK}\n\n${RAW_CSV}`} />
              <CopyBox label="② 拿到图以后，再发这段" text={FOLLOW_UP} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  const claims = [
    { text: "三天样本里，周二报名人数最多", ok: true, why: "表里能直接数出来" },
    { text: "周二的推广效果最好", ok: false, why: "原因，数据里没有" },
    { text: "报名人数在增长", ok: false, why: "趋势，只有几天，说不了" },
    { text: "周二的转化率是 50%", ok: false, why: "没有访问量，算不出转化率" }
  ];
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="图只能说它撑得住的话">
      <div className="split">
        <div className="claims">
          {claims.map((claim) => (
            <div key={claim.text} className={`claim ${step >= 1 ? (claim.ok ? "ok" : "no") : ""}`}>
              <i>{step >= 1 ? (claim.ok ? "✓" : "✗") : ""}</i>
              <div><span>{claim.text}</span>{step >= 1 && <small>{claim.why}</small>}</div>
            </div>
          ))}
        </div>
        <div className={`save-card ${show(step, 2)}`}>
          <span className="task-label">一起存下来</span>
          <p>图、算式、数据来源和局限，放在同一份作品里；下次打开，你还认得每个数是从哪来的。</p>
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
          <p className="transfer">再练一次：换一份材料，另存一个版本，原来的作品留着。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <DemoSlide key="demo" />,
  <CheckSlide key="check" />,
  <GapSlide key="gap" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
