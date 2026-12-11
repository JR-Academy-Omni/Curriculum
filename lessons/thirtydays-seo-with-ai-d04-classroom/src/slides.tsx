import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 4 (series seo-with-ai, day seo-pagespeed).
 * Source: jr-ai-learning seo-with-ai-days-1.ts Day 4 (zh) and the course file zh/data/pagespeed.csv
 * (街角单车工坊, tested 2026-11-03). Thresholds: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
 * Visual: talk-deck-3d (dark cover, flip cards, lifted workflow nodes); the data and practice stay flat.
 */

type Metric = "lcp" | "inp" | "cls";
const LIMIT: Record<Metric, number> = { lcp: 2.5, inp: 200, cls: 0.1 };
const UNIT: Record<Metric, string> = { lcp: " 秒", inp: " 毫秒", cls: "" };

/** pagespeed.csv as shipped: page, device, LCP (s), INP (ms), CLS, score, PageSpeed's biggest problems. */
const ROWS = [
  { page: "首页", device: "手机", lcp: 3.4, inp: 180, cls: 0.02, score: 61, issue: "首屏大图 2.9 MB，没有按手机尺寸缩小；两套网页字体加载完才显示文字；预约插件的脚本挡住了首屏" },
  { page: "首页", device: "电脑", lcp: 1.9, inp: 70, cls: 0.01, score: 88, issue: "首屏大图 2.9 MB；预约插件的脚本挡住了首屏" },
  { page: "pricing.html", device: "手机", lcp: 2.1, inp: 90, cls: 0.31, score: 72, issue: "价格表图片没写宽和高，图片一出来表格就往下跳；Cookie 提示条把内容往下推；有一份没用到的样式表" },
  { page: "pricing.html", device: "电脑", lcp: 1.2, inp: 40, cls: 0.18, score: 90, issue: "价格表图片没写宽和高；Cookie 提示条把内容往下推" },
  { page: "guide-1.html", device: "手机", lcp: 4.6, inp: 240, cls: 0.19, score: 38, issue: "5 张手机直出的照片，每张 1.1–3.8 MB；视频播放器一打开页面就加载；广告脚本在点击时跑长任务" },
  { page: "guide-1.html", device: "电脑", lcp: 2.4, inp: 110, cls: 0.12, score: 79, issue: "5 张大照片；视频播放器一打开页面就加载" }
] as const;

const METRICS: Metric[] = ["lcp", "inp", "cls"];
const fails = (row: (typeof ROWS)[number], m: Metric) => row[m] > LIMIT[m];
const cellId = (i: number, m: Metric) => `${i}-${m}`;
const FAIL_CELLS = ROWS.flatMap((row, i) => METRICS.filter((m) => fails(row, m)).map((m) => cellId(i, m)));
/** guide-1 desktop CLS 0.12: just over the line, the cell learners miss most. */
const EDGE_CELL = cellId(5, "cls");
const fmtValue = (m: Metric, v: number) => `${v}${UNIT[m]}`;

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The day's result: the speed log, mobile rows. */
function SpeedCard() {
  return (
    <div className="record top-card">
      <span className="record-title">测速记录</span>
      <span className="record-sub">2026-11-03 · 3 个核心页 · 手机</span>
      <table className="mini">
        <thead><tr><th>页面</th><th>LCP</th><th>INP</th><th>CLS</th></tr></thead>
        <tbody>
          {ROWS.filter((r) => r.device === "手机").map((r) => (
            <tr key={r.page}>
              <td lang="en">{r.page}</td>
              {METRICS.map((m) => <td key={m} className={fails(r, m) ? "bad" : "ok"}>{fmtValue(m, r[m])}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <span className="record-more">电脑 3 行另记 · 最大的 3 个问题 + 谁来改</span>
    </div>
  );
}

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in"><span className="shine">给 3 个核心页</span><br />测一次速度</h1>
          <p className="lead cover-in">页面打开慢、点了没反应、排版乱跳，访客会直接走。今天用 Google 的免费测速工具找出最大的 3 个问题。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手标 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>只用课程资料：pagespeed.csv，3 个页面，手机和电脑各一行</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["LCP", "INP", "CLS", "手机", "电脑"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <SpeedCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · metrics (three flip cards) ───────────── */

const CARDS = [
  { tone: "sky", name: "LCP", line: "≤ 2.5 秒", note: "页面上最大那块内容出现用了多久" },
  { tone: "mint", name: "INP", line: "≤ 200 毫秒", note: "你点一下页面，多久才有反应" },
  { tone: "sunshine", name: "CLS", line: "≤ 0.1", note: "页面加载时内容跳动的程度，没有单位" }
] as const;

function MetricsSlide() {
  const step = useStep("metrics");
  return (
    <Frame slideId="metrics" eyebrow="讲解" title="三个指标，三条达标线">
      <div className="word-cards three">
        {CARDS.map((c, i) => (
          <article key={c.name} className={`word-card wash-${c.tone} flip3d${at(step, i)}`}>
            <strong lang="en">{c.name}</strong>
            <span className="word-value">{c.line}</span>
            <p>{c.note}</p>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 3)}`}>INP 只能从真实用户的数据里读。新网站、访客少时常常没有：写“无数据”，不要估。</p>
    </Frame>
  );
}

/* ───────────── 3 · data (the real pagespeed.csv) ───────────── */

function DataSlide() {
  const step = useStep("data");
  return (
    <Frame slideId="data" eyebrow="讲解 · 原料" title="pagespeed.csv：3 个页面 × 手机和电脑">
      <table className="data-table speed">
        <thead><tr><th>页面</th><th>设备</th><th>LCP</th><th>INP</th><th>CLS</th><th>得分</th><th>PageSpeed 列出的最大问题</th></tr></thead>
        <tbody>
          {ROWS.map((r, i) => (
            <tr key={i} className={step >= 1 && r.device === "手机" ? "top" : ""}>
              <td lang="en">{r.page}</td><td>{r.device}</td>
              {METRICS.map((m) => <td key={m}>{fmtValue(m, r[m])}</td>)}
              <td>{r.score}</td>
              <td className={`wrap-cell issue${step >= 2 ? " lit" : ""}`}>{r.issue}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`data-note slim ${show(step, 1)}`}>3 个页面都是手机比电脑差。原因从最后一列抄原话，不要自己编。</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-edge"
          question={inLang("guide-1.html 电脑端 CLS 是 0.12，达标了吗？", "guide-1.html has a desktop CLS of 0.12. Does it pass?")}
          options={[
            { label: inLang("达标：0.12 和 0.1 差不多", "Pass: 0.12 is about the same as 0.1"), outcome: "wrong:close-enough" },
            { label: inLang("不用看：以手机为主，电脑不用记", "Skip it: only mobile counts"), outcome: "wrong:desktop" },
            { label: inLang("达标：0.12 秒已经很快", "Pass: 0.12 seconds is fast"), outcome: "other" },
            { label: inLang("没达标：0.12 比 0.1 大", "Fail: 0.12 is above 0.1"), outcome: "correct" }
          ]}
          rightNote="超了一点点，也是没达标"
          retryNote="拿 0.12 直接和达标线 0.1 比"
        />
        <div className="stack">
          <span className="task-label">测速结果里的这一行</span>
          <div className="report-line">
            <span lang="en">guide-1.html · 电脑</span>
            <span className="metric-row"><span>LCP 2.4 秒</span><span>INP 110 毫秒</span><b>CLS 0.12</b></span>
            <span className="report-meta">达标线：CLS ≤ 0.1</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow + who fixes) ───────────── */

const STEPS = [
  { no: 1, head: "选 3 页", body: "首页、最关键的页、最想推的文章", out: "3 个完整网址" },
  { no: 2, head: "测", body: "pagespeed.web.dev，手机和电脑", out: "每页 6 个数" },
  { no: 3, head: "汇表", body: "对照达标线，数没达标的", out: "手机、电脑各几项没过" },
  { no: 4, head: "找原因", body: "诊断一栏，抄原话", out: "离达标线最远的 3 个" },
  { no: 5, head: "标谁来改", body: "自己能改，还是找别人", out: "先动手哪一个" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="测速，一共五步" tone="night">
      <span className="gsc-pill mono" lang="en">pagespeed.web.dev</span>
      <ol className="flow3d five short">
        {STEPS.map((s, i) => (
          <li key={s.no} className={`node${i === active ? " active" : ""}${i < active ? " done" : ""}`}>
            <span className="node-no">{s.no}</span>
            <strong>{s.head}</strong>
            <p>{s.body}</p>
            <span className="node-out"><small>做完</small>{s.out}</span>
            {i < STEPS.length - 1 && <span className="node-arrow" aria-hidden>→</span>}
          </li>
        ))}
      </ol>
      <div className={`kinds two ${show(step, 4)}`}>
        <article className="kind tone-mint"><b>自己能改</b><p>压缩图片、给图片写宽和高、换一张小图</p></article>
        <article className="kind tone-coral"><b>要找别人</b><p>广告脚本、预约插件、Cookie 提示条：谁装的就找谁</p></article>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (program-checked on the page) ───────────── */

const PROBLEMS = [
  { id: "guide-photos", text: "guide-1.html（手机）：5 张手机直出的照片，每张 1.1–3.8 MB", self: true },
  { id: "pricing-size", text: "pricing.html（手机）：价格表图片没写宽和高", self: true },
  { id: "home-hero", text: "首页（手机）：首屏大图 2.9 MB", self: true },
  { id: "guide-ads", text: "guide-1.html：广告脚本在点击时跑长任务", self: false }
] as const;

type CheckId = "missed" | "extra" | "self" | "others";
const CHECKS: { id: CheckId; text: string }[] = [
  { id: "missed", text: "没达标的格子都标出来了" },
  { id: "extra", text: "达标的格子没有标错" },
  { id: "self", text: "图片问题标成自己能改" },
  { id: "others", text: "广告脚本标成要找别人" }
];
type Result = { passed: CheckId[]; outcome: string };

function judge(cells: string[], who: Record<string, boolean | undefined>): Result | null {
  if (PROBLEMS.some((p) => who[p.id] === undefined)) return null;
  const missedCells = FAIL_CELLS.filter((c) => !cells.includes(c));
  const extra = cells.some((c) => !FAIL_CELLS.includes(c));
  const selfOk = PROBLEMS.filter((p) => p.self).every((p) => who[p.id] === true);
  const othersOk = PROBLEMS.filter((p) => !p.self).every((p) => who[p.id] === false);
  const passed: CheckId[] = [];
  if (!missedCells.length) passed.push("missed");
  if (!extra) passed.push("extra");
  if (selfOk) passed.push("self");
  if (othersOk) passed.push("others");
  let outcome = "correct";
  if (missedCells.length) outcome = missedCells.length === 1 && missedCells[0] === EDGE_CELL ? "wrong:edge" : "wrong:missed";
  else if (extra) outcome = "wrong:extra";
  else if (!selfOk) outcome = "wrong:self";
  else if (!othersOk) outcome = "wrong:others";
  return { passed, outcome };
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("speed-log");
  const [cells, setCells] = useState<string[]>([]);
  const [who, setWho] = useState<Record<string, boolean | undefined>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [empty, setEmpty] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setCells([...FAIL_CELLS]);
    setWho(Object.fromEntries(PROBLEMS.map((p) => [p.id, p.self])));
    setResult({ passed: CHECKS.map((c) => c.id), outcome: "correct" });
  }, [revealed, outcome]);

  const toggleCell = (id: string) => { if (!done) setCells((list) => (list.includes(id) ? list.filter((c) => c !== id) : [...list, id])); };
  const setFix = (id: string, self: boolean) => { if (!done) setWho((w) => ({ ...w, [id]: self })); };
  const check = () => {
    const next = judge(cells, who);
    setEmpty(!next);
    setResult(next);
    submit(next ? (next.outcome as Parameters<typeof submit>[0]) : "error");
  };
  const stateOf = (id: CheckId) => (done ? "ticked" : !result ? "" : result.passed.includes(id) ? "ticked" : "missed");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：手机 5 项、电脑 2 项没达标" };
  else if (revealed) note = { tone: "right", text: "答案已标好：7 格没达标，广告脚本找别人" };
  else if (empty) note = { tone: "wrong", text: "右边四个问题都选好，再点检查" };
  else if (result) note = { tone: "wrong", text: "黄色那条按老师说的改，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="标出没达标的格子，再定谁来改">
      <div className="practice-grid even" data-outcome={outcome ?? ""}>
        <div className="stack">
          <p className="limits">点一下格子 = 没达标　<b>LCP ≤ 2.5 秒</b><b>INP ≤ 200 毫秒</b><b>CLS ≤ 0.1</b></p>
          <table className="data-table cells">
            <thead><tr><th>页面</th><th>设备</th><th>LCP</th><th>INP</th><th>CLS</th></tr></thead>
            <tbody>
              {ROWS.map((r, i) => (
                <tr key={i}>
                  <td lang="en">{r.page}</td><td>{r.device}</td>
                  {METRICS.map((m) => {
                    const id = cellId(i, m);
                    const on = cells.includes(id);
                    return (
                      <td key={m}>
                        <button type="button" className={`cell-btn${on ? " on" : ""}`} aria-pressed={on} disabled={done} onClick={() => toggleCell(id)}>{fmtValue(m, r[m])}</button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <span className="picked-count">已标没达标：{cells.length} 格</span>
        </div>
        <div className="stack">
          <ul className="fix-list" aria-label="谁来改">
            {PROBLEMS.map((p) => (
              <li key={p.id}>
                <span>{p.text}</span>
                <span className="toggle" role="group" aria-label={`谁来改：${p.text}`}>
                  <button type="button" className={`keep${who[p.id] === true ? " on" : ""}`} disabled={done} onClick={() => setFix(p.id, true)}>自己能改</button>
                  <button type="button" className={`act${who[p.id] === false ? " on" : ""}`} disabled={done} onClick={() => setFix(p.id, false)}>要找别人</button>
                </span>
              </li>
            ))}
          </ul>
          <ul className="checklist two-col" aria-label="检查">
            {CHECKS.map((item) => {
              const state = stateOf(item.id);
              return (
                <li key={item.id} className={state}>
                  <span className="tick" aria-hidden>{state === "ticked" ? "✓" : state === "missed" ? "!" : ""}</span>
                  <span>{item.text}</span>
                  <span />
                </li>
              );
            })}
          </ul>
          <div className="check-row">
            {note ? <p className={`verdict ${note.tone}`}>{note.text}</p> : <span />}
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

const PITS = [
  { tone: "sunshine", big: "只测了电脑", body: "看着都不错，其实手机上最慢", fix: "每页手机、电脑各测一次，以手机为主" },
  { tone: "sky", big: "只抄了总分", body: "比如 38 分，没记三个数和原因", fix: "记 LCP、INP、CLS 和工具写的最大问题" },
  { tone: "mint", big: "估了一个 INP", body: "没有真实用户数据，随手填了个数", fix: "没有就写“无数据”" }
] as const;

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错误" title="三个坑，提前绕开" tone="night">
      <div className="pitfalls">
        {PITS.map((p, i) => (
          <article key={p.big} className={`pit tone-${p.tone}${shown(i) ? " on" : ""}${active === i ? " active" : ""}`}>
            <span className="pit-big">{p.big}</span>
            <p>{p.body}</p>
            <span className="pit-chip">{p.fix}</span>
          </article>
        ))}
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
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><SpeedCard /></div></div>
          <div className={`next-card ${show(step, 1)}`}>
            <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
            <p className="next-title">明天：{narration.summary.next}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <MetricsSlide key="metrics" />,
  <DataSlide key="data" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
