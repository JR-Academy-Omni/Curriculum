import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax } from "./components/depth";
import { AFTER, BEFORE, CHECKED_ON, CONTROL, DAY2_GUIDE, PAGES, VERDICTS, dayOf, inspectJudgement, type CrawlPick, type JudgeResult, type Verdict } from "./compare";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 26 (series seo-with-ai, day seo-compare-gsc).
 * Source: jr-ai-learning seo-with-ai-days-6.ts (why, steps 1–5, mistakes, reference table) and
 * seo-with-ai-materials.ts (compare-14-days.csv, url-status-day26.csv, pages.csv).
 * Visual: the Day 1 3D frame (dark cover, flip cards, a tilted timeline, crawl tracks); question and practice flat.
 */

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");
const verdictLabel = (v: Verdict | null) => VERDICTS.find((x) => x.id === v)?.label ?? "—";

/* ───────────── 1 · welcome (dark cover) ───────────── */

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场" tone="night" backdrop={<CoverBackdrop />}>
      <div className="cover" {...parallax}>
        <div className="cover-copy">
          <h1 className="hero-title cover-in">改了 25 天<br /><span className="shine">Google 看到了吗</span></h1>
          <p className="lead cover-in">把现在的搜索控制台数据和 Day 2 对比：先看抓取，再看曝光，最后看点击。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>填 1 张对比表</li>
          </ul>
          <p className={`no-site${at(step, 1)}`}>课程数据：compare-14-days.csv、url-status-day26.csv、pages.csv</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["各 14 天", "最后抓取", "曝光", "点击率", "对照页"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result wide float${at(step, 2)}`}>
            <span className="result-tag">下课时你会有</span>
            <div className="result-card">
              <span className="record-title">对比表：改动前后各 14 天</span>
              <table className="mini">
                <thead><tr><th>页面</th><th>抓取在改动后</th><th>判断</th></tr></thead>
                <tbody>
                  {PAGES.filter((p) => p.verdict).map((p) => (
                    <tr key={p.page}><td className="code-font">{p.page.replace(".html", "")}</td><td className={p.after ? "ok" : "bad"}>{p.after ? "是" : "否"}</td><td>{verdictLabel(p.verdict)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · order (three cards flip in, numbered) ───────────── */

const ORDER = [
  { tone: "sunshine", head: "抓取和收录", text: "Google 有没有在改动之后重新抓取。没抓取，后面的数字都不算" },
  { tone: "sky", head: "曝光", text: "曝光动了，说明页面开始被看到" },
  { tone: "mint", head: "点击", text: "次数最少、波动最大，放在最后看" }
] as const;

function OrderSlide() {
  const step = useStep("order");
  return (
    <Frame slideId="order" eyebrow="讲解" title="先看抓取，再看曝光，最后看点击">
      <div className="show-cards solo order-cards">
        {ORDER.map((item, i) => (
          <article key={item.head} className={`show-card wash-${item.tone} flip3d${at(step, i)}`}>
            <span className="show-no">第 {i + 1} 看</span>
            <strong>{item.head}</strong>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 3 · ranges (dark; a tilted timeline) ───────────── */

function RangesSlide() {
  const step = useStep("ranges");
  const review = !Number.isFinite(step);
  return (
    <Frame slideId="ranges" eyebrow="讲解 · 日期" title="两段一样长：各 14 天" tone="night">
      <div className="timeline-stage">
        <div className="timeline">
          <div className="span before"><b>改动前 14 天</b><span>{BEFORE.from.slice(5)} 至 {BEFORE.to.slice(5)}</span></div>
          <div className="span after"><b>改动后 14 天</b><span>{AFTER.from.slice(5)} 至 {AFTER.to.slice(5)}</span></div>
          <div className={`span gap${review || step >= 1 ? " on" : ""}`}><b>数据不全</b><span>11-27、{CHECKED_ON.slice(8)}</span></div>
        </div>
        <div className="timeline-scale"><span>10-30</span><span>11-13</span><span>11-26</span><span>今天 {CHECKED_ON.slice(5)}</span></div>
      </div>
      <div className={`day2-card lift-in${at(step, 2)}`}>
        <div><span className="task-label">Day 2 基线 · 3 个月 · guide-1.html</span>
          <p>{DAY2_GUIDE.clicks} 次点击、{DAY2_GUIDE.imp} 次曝光、点击率 {DAY2_GUIDE.ctr}、平均排名 {DAY2_GUIDE.pos}</p></div>
        <div className="day2-rule"><s>95 − 23 = 少了 72 次</s><strong>只比比率：点击率 1.0% 对 1.5%</strong></div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-day2"
          question={inLang("guide-1 的点击：Day 2 是 95，改后 14 天是 23。能说少了 72 次吗？", "Day 2: 95 clicks. After 14 days: 23. Did clicks drop by 72?")}
          options={[
            { label: "能，95 减 23，少了 72 次", outcome: "wrong:subtract" },
            { label: "能，都是 guide-1 这一页", outcome: "wrong:same" },
            { label: "不能，一个 3 个月一个 14 天，只比点击率这类比率", outcome: "correct" },
            { label: "等数据延迟过去就能减", outcome: "wrong:delay" }
          ]}
          rightNote={inLang("次数不相减，只比比率", "Compare rates, not counts")}
          retryNote={inLang("先看两个数字的时间一样长吗？", "Are the two periods the same length?")}
        />
        <div className="fact-card">
          <span className="task-label">guide-1.html</span>
          <dl>
            <dt>Day 2</dt><dd>3 个月：95 次点击，点击率 1.0%</dd>
            <dt>改动后</dt><dd>14 天：23 次点击，点击率 1.5%</dd>
            <dt>改动前</dt><dd>14 天：14 次点击，点击率 0.9%</dd>
          </dl>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (dark; crawl tracks, then the CTR check and the control page) ───────────── */

/** Track runs from 11-06 to 11-26. */
const pos = (md: string) => `${((dayOf(md) - 6) / 20) * 100}%`;

function DemoSlide() {
  const step = useStep("demo");
  const review = !Number.isFinite(step);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="先比两个日期：改动和最后抓取" tone="night">
      <div className="tracks">
        <div className="track-legend"><span className="dot change" />改动日期<span className="dot crawl" />最后抓取</div>
        {PAGES.map((p, i) => (
          <div key={p.page} className={`track flip3d on${(review || step >= 1) && !p.after ? " late" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
            <span className="code-font track-name">{p.page}</span>
            <div className="track-line">
              <span className="dot change" style={{ left: pos(p.changed) }}><em>{p.changed}</em></span>
              <span className="dot crawl" style={{ left: pos(p.crawled) }}><em>{p.crawled}</em></span>
            </div>
            <span className={`track-verdict ${p.after ? "ok" : "bad"}`}>{p.after ? "是" : "否（早 5 天）"}</span>
          </div>
        ))}
      </div>
      <div className="demo-notes">
        <div className={`calc lift-in${at(step, 2)}`}><span className="task-label">验算 guide-1 点击率</span><p className="code-font">23 ÷ 1510 ≈ 1.5%</p></div>
        <div className={`calc lift-in${at(step, 3)}`}><span className="task-label">对照页 · 没改过</span><p><span className="code-font">{CONTROL.page}</span> 排名 {CONTROL.pos}，也升了 1.1</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (flat): fill the crawl column and three verdicts, the deck checks them ───────────── */

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("judge-pages");
  const [crawl, setCrawl] = useState<CrawlPick[]>(PAGES.map(() => ""));
  const [verdicts, setVerdicts] = useState<(Verdict | "")[]>(PAGES.map(() => ""));
  const [ctr, setCtr] = useState("");
  const [result, setResult] = useState<JudgeResult | null>(null);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    const c = PAGES.map((p) => (p.after ? "yes" : "no") as CrawlPick);
    const v = PAGES.map((p) => p.verdict ?? "");
    setCrawl(c); setVerdicts(v); setCtr("1.5");
    setResult(inspectJudgement(c, v, "1.5"));
  }, [revealed, outcome]);

  const check = () => {
    const next = inspectJudgement(crawl, verdicts, ctr);
    setResult(next);
    if (next.kind === "incomplete") submit("error");
    else submit(next.failed ? `wrong:${next.failed}` : "correct");
  };
  const bad = (kind: "crawl" | "verdict", i: number) =>
    !done && result?.kind === "checked" && (kind === "crawl" ? result.wrongCrawl : result.wrongVerdict).includes(i) ? " bad-cell" : "";

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "全对：抓取、判断、点击率都对得上" };
  else if (revealed) note = { tone: "right", text: "表里已经填上了课程的答案" };
  else if (result?.kind === "incomplete") note = { tone: "wrong", text: `还有 ${result.missing} 格没填` };
  else if (result?.kind === "checked" && result.failed === "ctr") note = { tone: "wrong", text: "点击率再算一次：23 ÷ 1510 × 100" };
  else if (result?.kind === "checked" && result.failed) note = { tone: "wrong", text: "标红的格子再看一下" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="judge">
        <div className="judge-head">
          <div className="task">
            <span className="task-label">做法</span>
            <p>先填“抓取在改动之后吗”，再给 3 页写判断，最后验算 guide-1 的点击率，点“检查”。</p>
          </div>
          <p className="range-note">改动前 {BEFORE.from} 至 {BEFORE.to} ｜ 改动后 {AFTER.from} 至 {AFTER.to}，各 14 天</p>
        </div>
        <table className="judge-table">
          <thead><tr><th>页面</th><th>改动</th><th>最后抓取</th><th>抓取在改动后？</th><th>点击率 前→后</th><th>排名 前→后</th><th>判断</th></tr></thead>
          <tbody>
            {PAGES.map((p, i) => (
              <tr key={p.page}>
                <td className="code-font page-cell">{p.page}</td><td data-label="改动">{p.changed}</td><td data-label="最后抓取">{p.crawled}</td>
                <td data-label="抓取在改动后？" className={bad("crawl", i)}>
                  <select value={crawl[i]} onChange={(e) => setCrawl((all) => all.map((c, j) => (j === i ? e.target.value as CrawlPick : c)))} disabled={done} aria-label={`${p.page} 抓取在改动后吗`}>
                    <option value="">选</option><option value="yes">是</option><option value="no">否</option>
                  </select>
                </td>
                <td data-label="点击率">{p.ctr}</td><td data-label="排名">{p.pos}</td>
                <td data-label="判断" className={bad("verdict", i)}>
                  {p.verdict ? (
                    <select value={verdicts[i]} onChange={(e) => setVerdicts((all) => all.map((v, j) => (j === i ? e.target.value as Verdict | "" : v)))} disabled={done} aria-label={`${p.page} 的判断`}>
                      <option value="">选</option>{VERDICTS.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}
                    </select>
                  ) : <span className="muted-cell">这页不用填</span>}
                </td>
              </tr>
            ))}
            <tr className="control-row"><td className="code-font page-cell">{CONTROL.page}</td><td colSpan={3}>没改过，对照用</td><td data-label="点击率">{CONTROL.ctr}</td><td data-label="排名">{CONTROL.pos}</td><td className="hide-phone">—</td></tr>
          </tbody>
        </table>
        <div className="judge-foot">
          <label className={`ctr-input${!done && result?.kind === "checked" && !result.ctrOk ? " bad-cell" : ""}`}>
            <span>guide-1 改后点击率：23 ÷ 1510 ≈</span>
            <input className="text-input" value={ctr} onChange={(e) => setCtr(e.target.value)} disabled={done} inputMode="decimal" aria-label="guide-1 改后点击率" />
            <span>%</span>
          </label>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (dark cards rise in turn) ───────────── */

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 常见错" title="三个常见错" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine wrong-way${shown(0) ? " on" : ""}${step === 0 ? " active" : ""}`}>
          <span className="pit-big">3 个月减 14 天</span>
          <p>拿 Day 2 的点击数减今天的，得出“掉了”或“涨了好多”</p>
          <span className="pit-fix">两段一样长，或者只比点击率这类比率</span>
        </article>
        <article className={`pit tone-sky wrong-way${shown(1) ? " on" : ""}${step === 1 ? " active" : ""}`}>
          <span className="pit-big">不看最后抓取</span>
          <p>把 services.html 的小变化当成改动的功劳</p>
          <span className="pit-fix">抓取在改动之前，数字和这次改动无关</span>
        </article>
        <article className={`pit tone-mint wrong-way${shown(2) ? " on" : ""}${step === 2 ? " active" : ""}`}>
          <span className="pit-big">最近两天“掉了”</span>
          <p>对比区间一直取到今天，最后几天偏低</p>
          <span className="pit-fix">数据晚 2–3 天出来，往前退几天</span>
        </article>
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
      <div className="wrap3d table-right">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot table-card tight">
            <span className="task-label">对比表 · 查看日期 {CHECKED_ON}</span>
            <table className="mini">
              <thead><tr><th>页面</th><th>点击率</th><th>排名</th><th>判断</th></tr></thead>
              <tbody>
                {PAGES.map((p) => (
                  <tr key={p.page}><td className="code-font">{p.page.replace(".html", "")}</td><td className="nowrap">{p.ctr}</td><td className="nowrap">{p.pos}</td><td>{p.verdict ? verdictLabel(p.verdict) : "幅度小，在波动里"}</td></tr>
                ))}
                <tr><td className="code-font">tubeless（对照）</td><td className="nowrap">{CONTROL.ctr}</td><td className="nowrap">{CONTROL.pos}</td><td>没改也升 1.1</td></tr>
              </tbody>
            </table>
          </div></div>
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
  <OrderSlide key="order" />,
  <RangesSlide key="ranges" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
