import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { QUERIES, query } from "./queries";

/*
 * 30 天入门 SEO · Day 7 (series seo-with-ai, day seo-query-evidence).
 * Source: jr-ai-learning seo-with-ai-days-2.ts (seo-query-evidence: steps, reference filter table, mistakes),
 * seo-with-ai-materials.ts (queries.csv), Day 6 reference list (question numbers and wording).
 * Visual: talk-deck-3d (dark cover, flip cards, lifted workflow nodes); question and practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");
const TO_VERIFY = "待验证";

/** The day's result: the filter table's top lines and totals. */
function FilterCard() {
  return (
    <div className="record">
      <span className="record-title">查询词筛选表</span>
      <dl>
        <dt>数据来源</dt><dd>queries.csv · 2026-08-01 至 2026-10-31 · 太平洋时间</dd>
        <dt>有依据</dt><dd><span className="verified">21 个词</span> 对上 Day 6 的 22 条问题</dd>
        <dt>没想到的</dt><dd>“单车调校 价格”“轮组调圈”</dd>
        <dt>待验证</dt><dd><span className="pending-chip">28 条</span> 22 + 28 = 50</dd>
      </dl>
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
          <h1 className="hero-title cover-in"><span className="shine">对照查询词</span><br />只留有依据的词</h1>
          <p className="lead cover-in">昨天的 50 个问题，今天拿 Search Console 的查询表过一遍：有真实曝光的留下写上数字，找不到的标“待验证”。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>没有自己网站的数据？用课程的 queries.csv，21 个查询词</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["点击", "曝光", "点击率", "平均排名", "待验证"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <FilterCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (two flip cards) ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const kept = query("自行车保养多少钱");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="有依据的留下，找不到的标“待验证”">
      <div className="two-bins">
        <article className={`bin wash-mint flip3d${at(step, 0)}`}>
          <span className="bin-tag tag-mint">有依据</span>
          <strong>Search Console 里有曝光</strong>
          <p>数字照导出文件原样抄，再写上对得上的 Day 6 问题编号</p>
          <div className="bin-row">
            <span>#1 保养一次多少钱？</span>
            <span className="arrow" aria-hidden>→</span>
            <span><b>{kept.q}</b>　曝光 {kept.impressions} · 点击 {kept.clicks}</span>
          </div>
        </article>
        <article className={`bin wash-sunshine flip3d${at(step, 1)}`}>
          <span className="bin-tag tag-sunshine">待验证</span>
          <strong>查询表里找不到</strong>
          <p>按编号列出来，不删，也不写搜索量</p>
          <div className="bin-row">
            <span>#2 骑了一年没保养过，会不会很贵？</span>
            <span className="arrow" aria-hidden>→</span>
            <span><b>待验证</b></span>
          </div>
        </article>
      </div>
      <p className={`data-note ${show(step, 2)}`}><span className="marker">找不到 ≠ 没人搜</span>　Search Console 出于隐私，不列很少人搜的词。</p>
    </Frame>
  );
}

/* ───────────── 3 · read (the real query table) ───────────── */

const COLUMNS = [
  { head: "查询", note: "别人在搜索框里打的词" },
  { head: "曝光", note: "页面在搜索结果里出现了几次" },
  { head: "点击", note: "被点进来几次" },
  { head: "点击率", note: "点击 ÷ 曝光" },
  { head: "平均排名", note: "平均排在第几位" }
] as const;

function ReadSlide() {
  const step = useStep("read");
  const rows = QUERIES.slice(0, 8);
  return (
    <Frame slideId="read" eyebrow="讲解" title="先读懂查询表的五列">
      <p className={`source-strip ${show(step, 1)}`}>
        <b>数据来源</b> queries.csv　<b>日期范围</b> 2026-08-01 至 2026-10-31　<b>时区</b> 太平洋时间　<b>共</b> 21 个查询词
      </p>
      <div className="read-grid">
        <table className="orders compact">
          <caption>queries.csv（前 8 行，按点击排）</caption>
          <thead><tr><th>查询</th><th>点击</th><th>曝光</th><th>点击率</th><th>平均排名</th></tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.q} className={step >= 3 && row.q === "自行车多久保养一次" ? "focus-sun" : ""}>
                <td>{row.q}</td><td>{row.clicks}</td><td>{row.impressions}</td><td>{row.ctr}</td><td>{row.position}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="col-cards">
          {COLUMNS.map((col, i) => (
            <div key={col.head} className={`col-card flip3d${at(step, i < 3 ? 2 : 3)}`}>
              <b>{col.head}</b><span>{col.note}</span>
            </div>
          ))}
        </div>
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
          practiceId="check-missing"
          question={inLang("Day 6 第 2 条在查询表里找不到，你会怎么处理？", "Day 6 question 2 is not in the query table. What do you do with it?")}
          options={[
            { label: inLang("删掉，反正没人搜", "Delete it: nobody searches for it"), outcome: "wrong:delete" },
            { label: inLang("让 AI 估一个月搜索量，填进曝光列", "Ask an AI for a monthly volume and put it in the impressions column"), outcome: "wrong:estimate" },
            { label: inLang("列进“待验证”，写上编号留着", "List it under 'to verify' by number and keep it"), outcome: "correct" },
            { label: inLang("对到“自行车保养多少钱”那一行", "Match it to the 'bike service cost' row"), outcome: "wrong:force" }
          ]}
          rightNote="不删、不编数字，两周后再导出看看"
          retryNote="数字只认 Search Console 的，找不到的也不删"
        />
        <div className="stack">
          <div className="question-card">
            <span className="task-label">Day 6 第 2 条</span>
            <p>骑了一年没保养过，会不会很贵？</p>
          </div>
          <div className="search-miss">
            <span className="task-label">在 queries.csv 的 21 个查询词里找</span>
            <p>没有一个是在问“一年没保养贵不贵”</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow nodes lift in turn) ───────────── */

const STEPS = [
  { head: "拿数据", body: "最近 3 个月的查询表，或 queries.csv", out: "写上来源、日期、时区" },
  { head: "对编号", body: "每个查询词找意思对得上的 Day 6 问题", out: "21 个词对上 22 条问题" },
  { head: "找新说法", body: "后台有、Day 6 没想到的说法", out: "单列一小段" },
  { head: "列待验证", body: "没对上的问题按编号列出，写统计", out: "22 + 28 = 50" },
  { head: "AI 核对", body: "每个数字能在原文件同一行找到吗", out: "找不到的数字为 0" }
] as const;

/** demo-01 → 1, demo-02/03 → 2, demo-04 → 4 (3 done), demo-05 → 5. */
const nodeOfStep = (step: number) => [0, 1, 1, 3, 4][Math.min(step, 4)];

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, nodeOfStep);
  const tune = query("单车调校 价格");
  const truing = query("轮组调圈");
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="一个词一个词对回 Day 6 的问题" tone="night">
      <ol className="flow3d five">
        {STEPS.map((s, i) => (
          <li key={s.head} className={`node${i === active ? " active" : ""}${i < active ? " done" : ""}`}>
            <span className="node-no">{i + 1}</span>
            <strong>{s.head}</strong>
            <p>{s.body}</p>
            <span className="node-out"><small>做完</small>{s.out}</span>
            {i < STEPS.length - 1 && <span className="node-arrow" aria-hidden>→</span>}
          </li>
        ))}
      </ol>
      <div className={`methods ${show(step, 2)}`}>
        <article className="method rise">
          <b>说法不同</b>
          <p>#1 保养一次多少钱 ↔ 搜索框里打的是“{tune.q}”（曝光 {tune.impressions}）</p>
        </article>
        <article className="method rise">
          <b>说法不同</b>
          <p>#21 我的轮子有点摆 ↔ 搜的是“{truing.q}”（曝光 {truing.impressions}）</p>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice: program-checked matching ───────────── */

/** Six Day 6 questions and the queries that answer them (from the lesson's reference filter table). */
const ITEMS = [
  { id: "q1", no: 1, text: "保养一次多少钱？要多久？", accept: ["自行车保养多少钱", "单车调校 价格"] },
  { id: "q2", no: 2, text: "骑了一年没保养过，会不会很贵？", accept: [] },
  { id: "q21", no: 21, text: "我的轮子有点摆，能修吗？", accept: ["轮组调圈"] },
  { id: "q13", no: 13, text: "碟刹响是什么原因？", accept: ["碟刹异响", "碟刹异响怎么处理"] },
  { id: "q42", no: 42, text: "你们周一开门吗？", accept: [] },
  { id: "q44", no: 44, text: "附近哪里有单车维修店？", accept: ["附近 自行车 保养", "自行车维修店"] }
] as const;

type Problem = "blank" | "force" | "missing" | "mismatch";

function judge(item: (typeof ITEMS)[number], picked: string): Problem | null {
  if (!picked) return "blank";
  const accept: readonly string[] = item.accept;
  if (accept.length === 0) return picked === TO_VERIFY ? null : "force";
  if (picked === TO_VERIFY) return "missing";
  return accept.includes(picked) ? null : "mismatch";
}

const STARTER = `# 查询词筛选表

日期：
数据来源（Search Console 导出 / 课程 queries.csv）：
日期范围：

## 有依据的词（来自 Search Console）
| 查询词 | 点击 | 曝光 | 点击率 | 平均排名 | 对应 Day 6 问题编号 |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

## 后台有、Day 6 没想到的说法
-

## 待验证（Day 6 有，Search Console 里没找到）
- 编号：

## 统计
- 有依据的词：  个，对上 Day 6 的  条问题
- 待验证：  条`;

type PracticeSpec = { prompt: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("query-match");
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [problems, setProblems] = useState<Record<string, Problem>>({});
  const [checked, setChecked] = useState(false);
  const passed = outcome === "correct";
  const done = passed || revealed;

  useEffect(() => {
    if (!revealed || passed) return;
    setPicks(Object.fromEntries(ITEMS.map((item) => [item.id, item.accept[0] ?? TO_VERIFY])));
    setProblems({});
  }, [revealed, passed]);

  const check = () => {
    const found: Record<string, Problem> = {};
    for (const item of ITEMS) {
      const problem = judge(item, picks[item.id] ?? "");
      if (problem) found[item.id] = problem;
    }
    setProblems(found);
    setChecked(true);
    const order: Problem[] = ["blank", "force", "missing", "mismatch"];
    const first = order.find((p) => Object.values(found).includes(p));
    submit(first ? `wrong:${first}` : "correct");
  };

  const pick = (id: string, value: string) => {
    if (done) return;
    setPicks((previous) => ({ ...previous, [id]: value }));
    setProblems((previous) => { const next = { ...previous }; delete next[id]; return next; });
  };

  const wrongCount = Object.keys(problems).length;
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (passed) note = { tone: "right", text: "6 条都对：4 条有依据，2 条待验证" };
  else if (revealed) note = { tone: "right", text: "参考答案：找不到的两条标了待验证" };
  else if (checked && wrongCount) note = { tone: "wrong", text: `黄色的 ${wrongCount} 条再看看，改好再点检查` };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice match">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>给 6 条问题各选一个意思对得上的查询词，表里找不到就选“待验证”。</p>
          </div>
          <ul className="match-list" aria-label="Day 6 问题">
            {ITEMS.map((item) => {
              const problem = problems[item.id];
              const ok = done || (checked && !problem && picks[item.id]);
              return (
                <li key={item.id} className={problem ? "missed" : ok ? "ticked" : ""}>
                  <span className="match-q"><b>#{item.no}</b> {item.text}</span>
                  <select value={picks[item.id] ?? ""} onChange={(event) => pick(item.id, event.target.value)} disabled={done} aria-label={`#${item.no} 对上的查询词`}>
                    <option value="">选一个…</option>
                    {QUERIES.map((row) => <option key={row.q} value={row.q}>{row.q}</option>)}
                    <option value={TO_VERIFY}>待验证（表里找不到）</option>
                  </select>
                </li>
              );
            })}
          </ul>
          <div className="check-row">
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          </div>
        </div>
        <div className="stack">
          {passed ? (
            <>
              <CopyBox label="① 筛选表（复制后把你的 50 条做完）" text={STARTER} lines />
              <CopyBox label="② 做完发给 AI，请它核对数字" text={ASK} lines />
            </>
          ) : (
            <table className="orders compact query-table">
              <caption>queries.csv · 21 个查询词</caption>
              <thead><tr><th>查询</th><th>曝光</th><th>点击</th><th>排名</th></tr></thead>
              <tbody>
                {QUERIES.map((row) => (
                  <tr key={row.q}><td>{row.q}</td><td>{row.impressions}</td><td>{row.clicks}</td><td>{row.position}</td></tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

function PitfallsSlide() {
  const step = useStep("pitfalls");
  const active = useActiveNode(step, 3, (s) => Math.min(s, 2));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="pitfalls" eyebrow="讲解 · 存表之前" title="三件事别做" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">别混数字</span>
          <p>AI 或别的工具估的“月搜索量”，不和 Search Console 的曝光写在同一列</p>
          <span className="pit-chip">真要写：另起一列，写清来源</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">别删</span>
          <p>找不到的问题列进“待验证”。两周后再导出一次，长出曝光的挪进保留表，写上日期</p>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">别只看 7 天</span>
          <p>日期范围选最近 3 个月，词才够多、数字才稳。网站太新的，用课程的 queries.csv 练，并在表头写明</p>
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
      <div className="wrap3d">
        <div className="takeaways-list">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal-row wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className="stack">
          <div className="shot-wrap"><div className="shot"><FilterCard /></div></div>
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
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
