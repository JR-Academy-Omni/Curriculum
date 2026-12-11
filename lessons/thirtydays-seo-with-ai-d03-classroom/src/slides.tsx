import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/*
 * 30 天入门 SEO · Day 3 (series seo-with-ai, day seo-index-check).
 * Source: jr-ai-learning seo-with-ai-days-1.ts Day 3 (zh) and the course files zh/data/site-search.md,
 * indexing-summary.csv and not-indexed-urls.csv (街角单车工坊, exported 2026-11-02, recorded 2026-11-05).
 * Visual: talk-deck-3d (dark cover, 3D number cards, lifted workflow nodes); tables and practice flat.
 */

/** indexing-summary.csv: reason (Search Console wording), pages. */
const REASONS = [
  { reason: "Page with redirect", pages: 2 },
  { reason: "Alternate page with proper canonical tag", pages: 2 },
  { reason: "Crawled - currently not indexed", pages: 2, focus: true },
  { reason: "Not found (404)", pages: 1 },
  { reason: "Discovered - currently not indexed", pages: 1, focus: true },
  { reason: "URL marked 'noindex'", pages: 1 },
  { reason: "Duplicate without user-selected canonical", pages: 1 }
] as const;

type Kind = "normal" | "noindex" | "broken" | "crawl";
/** not-indexed-urls.csv, with the lesson's verdict: `act` true = 要处理 / 要看. */
const URLS: { url: string; reason: string; crawled: string; kind: Kind; act: boolean }[] = [
  { url: "http://example.com/", reason: "Page with redirect", crawled: "2026-10-28", kind: "normal", act: false },
  { url: "http://www.example.com/", reason: "Page with redirect", crawled: "2026-10-21", kind: "normal", act: false },
  { url: "https://www.example.com/?ref=newsletter", reason: "Alternate page with proper canonical tag", crawled: "2026-10-19", kind: "normal", act: false },
  { url: "https://www.example.com/pricing.html?utm_source=facebook", reason: "Alternate page with proper canonical tag", crawled: "2026-10-24", kind: "normal", act: false },
  { url: "https://www.example.com/blog-page-2.html", reason: "Crawled - currently not indexed", crawled: "2026-10-12", kind: "crawl", act: true },
  { url: "https://www.example.com/tools-checklist.html", reason: "Crawled - currently not indexed", crawled: "2026-09-30", kind: "crawl", act: true },
  { url: "https://www.example.com/spring-sale.html", reason: "Not found (404)", crawled: "2026-10-26", kind: "broken", act: true },
  { url: "https://www.example.com/tubeless-setup-video.html", reason: "Discovered - currently not indexed", crawled: "-", kind: "crawl", act: true },
  { url: "https://www.example.com/booking-thanks.html", reason: "URL marked 'noindex'", crawled: "2026-10-15", kind: "noindex", act: false },
  { url: "https://www.example.com/pricing-old.html", reason: "Duplicate without user-selected canonical", crawled: "2026-10-09", kind: "broken", act: true }
];

const short = (url: string) => url.replace("https://www.example.com", "").replace(/^\/$/, "/") || "/";

/** On / off class for a 3D part tied to the teacher's step. */
const at = (step: number, n: number) => (step >= n ? " on" : "");

/** The day's result: the index note. */
function IndexCard() {
  return (
    <div className="record">
      <span className="record-title">收录清单</span>
      <span className="record-sub">记录日期 2026-11-05 · 街角单车工坊</span>
      <ul className="lines">
        <li><b>site: 估算</b><span>约 16 条（不当准数）</span></li>
        <li><b>已编入索引</b><span>14 页</span></li>
        <li><b>未编入索引</b><span>10 页，每页带原因原话</span></li>
        <li><b>要处理</b><span>5 条：404、重复、读了没收、还没来读</span></li>
      </ul>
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
          <h1 className="hero-title cover-in"><span className="shine">Google 收了几页</span><br />没收的为什么</h1>
          <p className="lead cover-in">页面没被收录，就搜不到。今天查两件事：收了多少页，没收的各是什么原因，哪些是故意的，哪些真有问题。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手分 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>报告还没数据？用课程的三个文件：site-search.md、indexing-summary.csv、not-indexed-urls.csv</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["site:", "已编入索引", "未编入索引", "原因原话", "要处理吗"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <IndexCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · what (two 3D number cards) ───────────── */

function WhatSlide() {
  const step = useStep("what");
  return (
    <Frame slideId="what" eyebrow="讲解" title="收录：Google 把页面放进索引库">
      <p className={`lead-line ${show(step, 0)}`}>索引库就是 Google 搜索时去找的那个库。页面不在库里，别人就搜不到它。</p>
      <div className="vs-cards">
        <article className={`vs-card wash-sunshine flip3d${at(step, 1)}`}>
          <span className="task-label">在 Google 搜索框里搜</span>
          <span className="vs-query" lang="en">site:www.example.com</span>
          <span className="vs-big">约 16 条</span>
          <p>粗略估计，只当参照</p>
        </article>
        <span className={`vs-ne${at(step, 2)}`} aria-hidden>≠</span>
        <article className={`vs-card wash-mint flip3d${at(step, 2)}`}>
          <span className="task-label">Search Console · 网页编入索引报告</span>
          <span className="vs-big">已收录 14 页</span>
          <span className="vs-sub">未收录 10 页</span>
          <p>准确数字以这里为准</p>
        </article>
      </div>
      <p className={`data-note ${show(step, 3)}`}>两个数都记下来：收录一栏写 14，site: 的 16 单独一行，注明是估计。</p>
    </Frame>
  );
}

/* ───────────── 3 · reasons (the real indexing-summary.csv) ───────────── */

function ReasonsSlide() {
  const step = useStep("reasons");
  return (
    <Frame slideId="reasons" eyebrow="讲解 · 原因" title="没收录的 10 页，分在 7 种原因里">
      <div className="table-split">
        <table className="data-table roomy">
          <thead><tr><th>原因（Search Console 原话）</th><th>页数</th></tr></thead>
          <tbody>
            {REASONS.map((r) => (
              <tr key={r.reason} className={step >= 2 && "focus" in r ? "focus" : ""}><td lang="en">{r.reason}</td><td>{r.pages}</td></tr>
            ))}
          </tbody>
          <tfoot><tr><td>合计</td><td>10</td></tr></tfoot>
        </table>
        <div className="stack side-notes">
          <div className={`side-card wash-sky ${show(step, 1)}`}>
            <span className="task-label">照英文原话抄</span>
            <p>别翻译。后面查资料，搜原话最准</p>
          </div>
          <div className={`side-card wash-sunshine ${show(step, 2)}`}>
            <span className="task-label" lang="en">Discovered</span>
            <p>知道这个地址，还没来读：多半缺链接指向它</p>
          </div>
          <div className={`side-card wash-coral ${show(step, 3)}`}>
            <span className="task-label" lang="en">Crawled</span>
            <p>读过了，先不收：要看内容本身</p>
          </div>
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
          practiceId="check-discovered"
          question={inLang("Discovered - currently not indexed 是什么意思？", "What does 'Discovered - currently not indexed' mean?")}
          options={[
            { label: inLang("Google 已经读过，选择先不收", "Google read the page and chose not to index it yet"), outcome: "wrong:crawled" },
            { label: inLang("页面不存在了", "The page no longer exists"), outcome: "wrong:404" },
            { label: inLang("Google 知道这个地址，但还没来读", "Google knows the URL but has not read it yet"), outcome: "correct" },
            { label: inLang("页面故意设置了不让收录", "The page is set to stay out of the index on purpose"), outcome: "other" }
          ]}
          rightNote="Discovered 没来读，Crawled 读了没收"
          retryNote="看看原因开头那个词：Discovered，发现了"
        />
        <div className="stack">
          <span className="task-label">报告里是这样写的</span>
          <div className="report-line">
            <span lang="en">Discovered - currently not indexed</span>
            <span className="report-url" lang="en">/tubeless-setup-video.html</span>
            <span className="report-meta">最后抓取：-</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (workflow + three kinds) ───────────── */

const STEPS = [
  { no: 1, head: "搜 site:", body: "记下大概条数和日期", out: "约 16 条" },
  { no: 2, head: "两个页数", body: "网页编入索引报告", out: "14 页 / 10 页" },
  { no: 3, head: "抄地址", body: "原因原话 + 最后抓取日期", out: "每页一行" },
  { no: 4, head: "分三种", body: "正常、故意、要处理", out: "每行一个判断" },
  { no: 5, head: "存文件", body: "末尾写要处理几条", out: "收录清单" }
] as const;

const KINDS = [
  { tone: "mint", head: "正常 · 不用动", body: "跳转到正式地址；带参数的地址，规范标签指对了正式页" },
  { tone: "sky", head: "故意 · 不用动", body: "页面标了 noindex，本来就不想被搜到，比如预约成功页" },
  { tone: "coral", head: "要处理 / 要看", body: "404、重复没定主版本、读了没收、还没来读" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, STEPS.length, (s) => Math.min(s, 4));
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="做收录清单，一共五步" tone="night">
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
      <div className={`kinds ${show(step, 3)}`}>
        {KINDS.map((k) => (
          <article key={k.head} className={`kind tone-${k.tone}`}><b>{k.head}</b><p>{k.body}</p></article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice (program-checked on the page) ───────────── */

const CHECKS: { id: Kind; text: string }[] = [
  { id: "normal", text: "跳转和带参数的地址标成不用动" },
  { id: "noindex", text: "故意 noindex 的预约成功页标成不用动" },
  { id: "broken", text: "404 和重复页标成要处理" },
  { id: "crawl", text: "读了没收、还没来读的标成要处理" }
];

type Marks = Record<string, boolean | undefined>;
type Result = { passed: Kind[]; outcome: string };

/** Checks each row's mark against the lesson's verdict, group by group. */
function judge(marks: Marks): Result | null {
  if (URLS.some((u) => marks[u.url] === undefined)) return null;
  const passed = CHECKS.map((c) => c.id).filter((kind) => URLS.filter((u) => u.kind === kind).every((u) => marks[u.url] === u.act));
  const firstFail = CHECKS.map((c) => c.id).find((kind) => !passed.includes(kind));
  return { passed, outcome: firstFail ? `wrong:${firstFail}` : "correct" };
}

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("index-triage");
  const [marks, setMarks] = useState<Marks>({});
  const [result, setResult] = useState<Result | null>(null);
  const [empty, setEmpty] = useState(false);
  const done = outcome === "correct" || revealed;

  useEffect(() => {
    if (!revealed || outcome === "correct") return;
    setMarks(Object.fromEntries(URLS.map((u) => [u.url, u.act])));
    setResult({ passed: CHECKS.map((c) => c.id), outcome: "correct" });
  }, [revealed, outcome]);

  const mark = (url: string, act: boolean) => { if (!done) setMarks((m) => ({ ...m, [url]: act })); };
  const check = () => {
    const next = judge(marks);
    setEmpty(!next);
    setResult(next);
    submit(next ? (next.outcome as Parameters<typeof submit>[0]) : "error");
  };
  const stateOf = (id: Kind) => (done ? "ticked" : !result ? "" : result.passed.includes(id) ? "ticked" : "missed");
  const toFix = URLS.filter((u) => marks[u.url] === true).length;

  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (outcome === "correct") note = { tone: "right", text: "四条都过了：5 条不用动，5 条要处理" };
  else if (revealed) note = { tone: "right", text: "答案已标好：跳转、带参数、故意 noindex 不用动" };
  else if (empty) note = { tone: "wrong", text: "十行都选好，再点检查" };
  else if (result) note = { tone: "wrong", text: "黄色那一类回去看原因，改好再点检查" };

  return (
    <Frame slideId="practice" eyebrow="你来做" title="10 个没收录的地址，逐条判断">
      <div className="practice-grid wide-left" data-outcome={outcome ?? ""}>
        <table className="data-table triage">
          <thead><tr><th>原因（原话）</th><th>地址</th><th>你的判断</th></tr></thead>
          <tbody>
            {URLS.map((u) => (
              <tr key={u.url}>
                <td lang="en" className="reason-cell">{u.reason}</td>
                <td lang="en" className="url-cell">{u.url.startsWith("http://") ? u.url : short(u.url)}</td>
                <td>
                  <span className="toggle" role="group" aria-label={`判断 ${u.url}`}>
                    <button type="button" className={`keep${marks[u.url] === false ? " on" : ""}`} disabled={done} onClick={() => mark(u.url, false)}>不用动</button>
                    <button type="button" className={`act${marks[u.url] === true ? " on" : ""}`} disabled={done} onClick={() => mark(u.url, true)}>要处理</button>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="stack">
          <div className="task compact-task">
            <span className="task-label">做法</span>
            <p>只按原因判断，不猜页面内容。十行都选好，点检查。</p>
          </div>
          <ul className="checklist" aria-label="检查">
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
            <span className="picked-count">标了要处理：{toFix} 条</span>
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
          </div>
          {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · pitfalls (cards rise in turn) ───────────── */

const PITS = [
  { tone: "sunshine", big: "site: 当准数", body: "把约 16 条写成“收录了 16 页”", fix: "准数看 Search Console，两个数写在一起" },
  { tone: "sky", big: "只记了页数", body: "没记每个地址和原因，下一步没法分类", fix: "每个地址一行，原因照英文原话抄" },
  { tone: "mint", big: "见到就修", body: "连跳转、故意 noindex 的页面也去改", fix: "先分类，只处理 404、重复、没读到或读了没收的" }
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
          <div className="shot-wrap"><div className="shot"><IndexCard /></div></div>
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
  <WhatSlide key="what" />,
  <ReasonsSlide key="reasons" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
