import { useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 27 (series seo-with-ai, day seo-too-early-note).
 * Source: jr-ai-learning plans/seo-with-ai.json Day 27 and the lesson text seo-with-ai-days-6.ts
 * (goal, 5 steps, finished note, mistakes). Table rows are the course files url-status-day26.csv and
 * compare-14-days.csv (seo-with-ai-materials.ts), copied as they are.
 * Visual: talk-deck-3d like Day 1 (dark cover, flip cards, lifted nodes); question and practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

/** url-status-day26.csv (URL Inspection, read 2026-11-28). */
const URL_STATUS = [
  { page: "guide-1.html", what: "标题和描述、标题层级、5 张图、常见问题", changed: "11-14", crawl: "11-19" },
  { page: "pricing.html", what: "标题和描述", changed: "11-13", crawl: "11-22" },
  { page: "services.html", what: "标题和描述；加了 3 条内链", changed: "11-13", crawl: "11-08" },
  { page: "winter-bike-storage.html", what: "有 2 条内链指向它了", changed: "11-15", crawl: "11-24" },
  { page: "squeaky-disc-brakes.html", what: "新文章；已请求编入索引", changed: "11-20", crawl: "11-21" },
  { page: "old-page.html", what: "301 跳转到 pricing.html", changed: "11-23", crawl: "11-25" }
] as const;

/** The finished note in short: what the cover, the practice answer and the wrap show. */
function JudgeCard({ full = false }: { full?: boolean }) {
  return (
    <div className="judge">
      <span className="judge-title">判断记录</span>
      <div className="judge-cols">
        <div className="judge-col now">
          <b>现在能验证</b>
          <ul>
            <li>常见问题标记 0 个错误</li>
            <li>old-page 落在价格页</li>
            {full && <li>站点地图状态“成功”</li>}
            <li>services 还没被重新抓取</li>
          </ul>
        </div>
        <div className="judge-col wait">
          <b>还太早 · 4–8 周</b>
          <ul>
            <li>新文章排名：12-18 再看</li>
            <li>点击率保持：1-15 再看</li>
            {full && <li>验证修复：2 周后再看</li>}
          </ul>
        </div>
      </div>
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
          <h1 className="hero-title cover-in"><span className="shine">哪些现在能验证</span><br />哪些还太早</h1>
          <p className="lead cover-in">这个月改了标题、内链、图片、常见问题，还发了新文章。今天把它们分成两类，写进一页判断记录。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>老板问“新文章怎么还没排第一”，翻开这一页就有回答</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["标记校验", "跳转落点", "抓取日期", "排名", "点击率"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <JudgeCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (two flip cards) ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="一个问题，把改动分成两类">
      <p className="ask-pill">问自己：<span className="marker">我明天打开哪个页面，就能确认它对不对？</span></p>
      <div className="two-kinds">
        <article className={`kind-card wash-mint flip3d${at(step, 1)}`}>
          <span className="kind-tag">说得出 → 现在能验证</span>
          <strong>看“对不对”</strong>
          <ul>
            <li>标记有没有错</li>
            <li>跳转落在哪一页</li>
            <li>Google 有没有重新抓取</li>
            <li>站点地图的状态</li>
          </ul>
        </article>
        <article className={`kind-card wash-sunshine flip3d${at(step, 2)}`}>
          <span className="kind-tag">说不出 → 还太早</span>
          <strong>看“有没有用” · 4–8 周</strong>
          <ul>
            <li>排名</li>
            <li>点击率能不能保持</li>
            <li>新文章排第几</li>
            <li>验证修复的结果</li>
          </ul>
        </article>
      </div>
      <p className={`data-note ${show(step, 3)}`}>排名动了一点点，也别往左边放。五天没涨就推倒重写，等于重新开始等。</p>
    </Frame>
  );
}

/* ───────────── 3 · read (the real url-status table, rows lift) ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解 · 看抓取日期" title="先看 Google 读没读到新版" tone="night">
      <div className={`status-table${at(step, 1)}${at(step, 2) ? " focus" : ""}`}>
        <div className="status-row head">
          <span>网址</span><span>改了什么</span><span>改动日期</span><span>最后抓取</span><span>读到新版？</span>
        </div>
        {URL_STATUS.map((row, i) => {
          const fresh = row.crawl > row.changed;
          return (
            <div key={row.page} className={`status-row${fresh ? "" : " stale"}`} style={{ transitionDelay: step >= 1 && step < 2 ? `${i * 80}ms` : undefined }}>
              <span className="mono" lang="en">{row.page}</span>
              <span>{row.what}</span>
              <span className="mono">{row.changed}</span>
              <span className="mono">{row.crawl}</span>
              <span className={fresh ? "yes" : "no"}>{fresh ? "✓ 读到了" : "✗ 还是旧版"}</span>
            </div>
          );
        })}
      </div>
      <p className="table-src">课程资料 url-status-day26.csv · 2026-11-28 在网址检查里读到</p>
      <p className={`night-note ${show(step, 3)}`}>服务页：先请求重新编入索引，等抓取晚于 11-13 再看</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-services"
          question={inLang("服务页的点击和排名都好了一点，能说新标题起作用了吗？", "services.html got a few more clicks and a better position. Can you say the new title worked?")}
          options={[
            { label: inLang("能，点击从 23 涨到了 25", "Yes, clicks went from 23 to 25"), outcome: "wrong:clicks" },
            { label: inLang("不能，Google 还没读到新版，先请求重新编入索引", "No, Google has not read the new version yet; request indexing first"), outcome: "correct" },
            { label: inLang("能，排名从 9.7 到了 9.1", "Yes, position went from 9.7 to 9.1"), outcome: "wrong:rank" },
            { label: inLang("不能，因为 14 天太长了", "No, because 14 days is too long"), outcome: "other" }
          ]}
          rightNote="抓取在改动之前，数字说明不了新标题"
          retryNote="看右边：最后抓取是哪天，改动是哪天"
        />
        <div className="fact-card">
          <span className="task-label">services.html</span>
          <dl>
            <dt>改动日期</dt><dd className="mono">2026-11-13</dd>
            <dt>最后抓取</dt><dd className="mono">2026-11-08</dd>
            <dt>点击</dt><dd className="mono">23 → 25</dd>
            <dt>平均排名</dt><dd className="mono">9.7 → 9.1</dd>
          </dl>
          <p className="fact-src">改动前后各 14 天，课程资料 compare-14-days.csv 和 url-status-day26.csv</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (five nodes lift in turn) ───────────── */

const STEPS = [
  { no: 1, head: "列清单", body: "每条改动写页面、改了什么、哪天上线", out: "没日期写“日期不详”" },
  { no: 2, head: "分两类", body: "明天打开哪个页面能确认？", out: "现在能验证 / 还太早" },
  { no: 3, head: "真去核对", body: "能验证的逐条打开看", out: "没看过写“未核对”" },
  { no: 4, head: "补日期", body: "还太早的写为什么要等", out: "上线日 +4 周、+8 周" },
  { no: 5, head: "回答老板", body: "三句话，只用表里的数字", out: "加一行“本周不动”" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="写一页判断记录，一共五步" tone="night">
      <ol className="flow3d five">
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
      <div className={`date-track ${show(step, 3)}`}>
        <span className="track-label">新文章</span>
        <span className="track-stop"><b>11-20</b>发布</span>
        <span className="track-gap">+28 天</span>
        <span className="track-stop hot"><b>12-18</b>满 4 周</span>
        <span className="track-gap">+56 天</span>
        <span className="track-stop hot"><b>2027-01-15</b>满 8 周</span>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (sorted on the page, checked by the program) ───────────── */

type Kind = "now" | "wait";
const ITEMS: { id: string; text: string; kind: Kind }[] = [
  { id: "faq", text: "guide-1.html 的常见问题标记有没有错误", kind: "now" },
  { id: "keep", text: "guide-1 和价格页点击率的好转能不能保持", kind: "wait" },
  { id: "redirect", text: "打开 old-page.html，是不是落在价格页", kind: "now" },
  { id: "newrank", text: "新文章 squeaky-disc-brakes.html 会排第几", kind: "wait" },
  { id: "sitemap", text: "站点地图在 Search Console 里的状态", kind: "now" },
  { id: "services", text: "services.html 的新标题有没有带来更多点击", kind: "wait" },
  { id: "crawl", text: "改过的页面有没有被 Google 重新抓取", kind: "now" },
  { id: "fix", text: "索引报告里“验证修复”的结果", kind: "wait" }
];

/** Reads "12-18", "12/18", "12月18日", "2026-12-18" … as year (if given), month and day. */
function readDate(text: string): { y?: number; m: number; d: number } | null {
  const nums = (text.match(/\d+/g) ?? []).map(Number);
  if (nums.length >= 3 && nums[0] > 999) return { y: nums[0], m: nums[1], d: nums[2] };
  if (nums.length === 2) return { m: nums[0], d: nums[1] };
  return null;
}
const isDate = (text: string, y: number, m: number, d: number) => {
  const r = readDate(text);
  return !!r && r.m === m && r.d === d && (r.y === undefined || r.y === y);
};

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("too-early-sort");
  const [picks, setPicks] = useState<Record<string, Kind>>({});
  const [four, setFour] = useState("");
  const [eight, setEight] = useState("");
  const [checked, setChecked] = useState(false);
  const done = outcome === "correct" || revealed;

  const pick = (id: string, kind: Kind) => { if (!done) { setPicks((p) => ({ ...p, [id]: kind })); setChecked(false); } };
  const check = () => {
    setChecked(true);
    if (ITEMS.some((item) => !picks[item.id]) || !four.trim() || !eight.trim()) return submit("other");
    if (ITEMS.some((item) => item.kind === "wait" && picks[item.id] === "now")) return submit("wrong:rank");
    if (ITEMS.some((item) => item.kind === "now" && picks[item.id] === "wait")) return submit("wrong:check");
    if (!isDate(four, 2026, 12, 18) || !isDate(eight, 2027, 1, 15)) return submit("wrong:date");
    submit("correct");
  };

  const rowState = (item: (typeof ITEMS)[number]) => {
    if (done) return " right";
    if (!checked || !picks[item.id]) return "";
    return picks[item.id] === item.kind ? " right" : " miss";
  };
  const shown = (item: (typeof ITEMS)[number]) => (done ? item.kind : picks[item.id]);
  const dateState = (ok: boolean, value: string) => (done ? " right" : checked && value.trim() ? (ok ? " right" : " miss") : "");

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "全对：左边四条看对不对，右边四条看有没有用" };
  else if (revealed) note = { tone: "right", text: "上面已经分好了，右边是写成记录的样子" };
  else if (outcome === "other") note = { tone: "wrong", text: "八条都点好、两个日期都填上，再检查" };
  else if (outcome === "wrong:rank" || outcome === "wrong:check") note = { tone: "wrong", text: "标黄的那几条放错了边，挪过去再检查" };
  else if (outcome === "wrong:date") note = { tone: "wrong", text: "分类全对了，日期从 11-20 往后数天数再填" };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice sort-practice">
        <div className="stack">
          <ul className="sorter" aria-label="本月改动">
            {ITEMS.map((item) => (
              <li key={item.id} className={`sort-row${rowState(item)}`}>
                <span>{item.text}</span>
                <span className="sort-btns">
                  <button type="button" className={`sort-btn now${shown(item) === "now" ? " on" : ""}`} disabled={done} onClick={() => pick(item.id, "now")}>现在能验证</button>
                  <button type="button" className={`sort-btn wait${shown(item) === "wait" ? " on" : ""}`} disabled={done} onClick={() => pick(item.id, "wait")}>还太早</button>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>每条改动点一下：现在能验证，还是还太早。再替新文章算两个回头看的日期，点检查。</p>
          </div>
          {done ? (
            <JudgeCard full />
          ) : (
            <div className="date-card">
              <span className="task-label">新文章 2026-11-20 发布，哪天回头看？</span>
              <label className={`date-field${dateState(isDate(four, 2026, 12, 18), four)}`}>
                <span>满 4 周</span>
                <input value={four} onChange={(e) => { setFour(e.target.value); setChecked(false); }} placeholder="年-月-日" aria-label="满 4 周的日期" />
              </label>
              <label className={`date-field${dateState(isDate(eight, 2027, 1, 15), eight)}`}>
                <span>满 8 周</span>
                <input value={eight} onChange={(e) => { setEight(e.target.value); setChecked(false); }} placeholder="年-月-日" aria-label="满 8 周的日期" />
              </label>
              <button type="button" className="run-btn" onClick={check}>检查</button>
            </div>
          )}
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · answer (the three sentences, numbers traced back) ───────────── */

const TRACE = [
  { num: "11-21", from: "最后抓取 · url-status-day26.csv" },
  { num: "46 次曝光", from: "改后曝光 · compare-14-days.csv" },
  { num: "第 24 位", from: "改后平均排名 24.3 · compare-14-days.csv" },
  { num: "12-18、1-15", from: "发布日 11-20 加 28 天、56 天" }
] as const;

function AnswerSlide() {
  const step = useStep("answer");
  const on = step >= 1;
  return (
    <Frame slideId="answer" eyebrow="核对" title="老板问“为什么还没排第一”，三句话">
      <div className="answer">
        <blockquote className="quote-card">
          <p>“新文章 11 月 20 日才发布，到现在 7 天。Google <span className={on ? "marker" : ""}>11 月 21 日</span>读过一次，已收录，现在平均排在<span className={on ? "marker" : ""}>第 24 位</span>，有 <span className={on ? "marker" : ""}>46 次曝光</span>。</p>
          <p>新文章通常要几周才稳定下来，所以我们 <span className={step >= 2 ? "marker" : ""}>12 月 18 日和 1 月 15 日</span>各看一次，现在不改它，改了反而要重新等。”</p>
        </blockquote>
        <div className="stack">
          <ul className={`trace ${show(step, 1)}`}>
            {TRACE.map((t) => (<li key={t.num}><b>{t.num}</b><span>{t.from}</span></li>))}
          </ul>
          <p className={`hold-card ${show(step, 3)}`}><b>本周不动</b>不重写 guide-1 和价格页的标题</p>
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
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><JudgeCard /></div></div>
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
  <IdeaSlide key="idea" />,
  <ReadSlide key="read" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <AnswerSlide key="answer" />,
  <WrapSlide key="wrap" />
];
