import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { query } from "./queries";

/*
 * 30 天入门 SEO · Day 9 (series seo-with-ai, day seo-keyword-map).
 * Source: jr-ai-learning seo-with-ai-days-2.ts (seo-keyword-map: map rules, the 11-row reference map,
 * pages left off the map, the brake check, mistakes); numbers from queries.csv and pages.csv
 * (seo-with-ai-materials.ts). Intents follow the Day 8 reference grouping.
 * Visual: talk-deck-3d (dark cover, tilted competing pages, rising split cards); question and practice flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

/** A page address; the Chinese "待新写：" prefix is set in the body font, not mono. */
function Url({ u }: { u: string }) {
  const prefix = "待新写：";
  return u.startsWith(prefix) ? <><span className="zh">{prefix}</span>{u.slice(prefix.length)}</> : <>{u}</>;
}

/** The day's result: the keyword map in short. */
function MapCard() {
  return (
    <div className="record">
      <span className="record-title">关键词地图</span>
      <dl>
        <dt>guide-1</dt><dd>自行车多久保养一次</dd>
        <dt>pricing</dt><dd>自行车保养多少钱</dd>
        <dt>待新写</dt><dd>碟刹异响（squeaky-disc-brakes.html）</dd>
        <dt>抢词检查</dt><dd><span className="verified">11 行 11 个主词</span> 没有重复</dd>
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
          <h1 className="hero-title cover-in"><span className="shine">画一张关键词地图</span><br />页面不再抢词</h1>
          <p className="lead cover-in">每个页面一行，写一个唯一的主关键词、两三个相关词和本月动作。任意两行的主词不重复。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>课程数据：pages.csv 的 14 个页面 + queries.csv 的 21 个词</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["主关键词", "相关词", "本月动作", "待新写", "抢词检查"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <MapCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (two tilted pages, one word) ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const word = query("自行车多久保养一次");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="两个页面抢一个词，Google 只能挑一个">
      <div className={`clash${at(step, 2)}`}>
        <article className="page-card left">
          <span className="url">/<span className="zh">（首页）</span></span>
          <strong>{step >= 2 ? "主词：自行车维修店" : "假如也瞄准它"}</strong>
          <p>{step >= 2 ? "首页接它自己的词：找店的人" : "和 guide-1 抢同一个词"}</p>
        </article>
        <div className="clash-word">
          <b>{word.q}</b>
          <span>曝光 {word.impressions} · 平均排名 {word.position}</span>
          <span className={show(step, 1)}>{step >= 2 ? "只给 guide-1.html" : "Google 只挑一个来排"}</span>
        </div>
        <article className="page-card right">
          <span className="url">guide-1.html</span>
          <strong>主词：{word.q}</strong>
          <p>教程文章，回答“多久保养一次”</p>
        </article>
      </div>
      <p className={`data-note ${show(step, 2)}`}><span className="marker">每个词在地图里只出现一次</span>　要么是某一页的主词，要么是某一页的相关词。</p>
    </Frame>
  );
}

/* ───────────── 3 · read (the map's real rows) ───────────── */

const MAP_ROWS = [
  { url: "/", state: "已有", intent: "想购买", main: "自行车维修店", related: "附近 自行车 保养", act: "暂缓（排 4.1，点击率 6.0%）" },
  { url: "pricing.html", state: "已有", intent: "想购买", main: "自行车保养多少钱", related: "单车调校 价格", act: "改标题和描述" },
  { url: "guide-1.html", state: "已有", intent: "想了解", main: "自行车多久保养一次", related: "自行车保养清单；链条多久清洗一次", act: "改标题和描述，重写结构" },
  { url: "待新写：squeaky-disc-brakes.html", state: "新写", intent: "想了解", main: "碟刹异响", related: "碟刹异响怎么处理", act: "新写" }
] as const;

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="地图一行一个页面">
      <table className="orders compact map-table">
        <caption>关键词地图（街角单车工坊，11 行里的 4 行）</caption>
        <thead><tr><th>页面</th><th>状态</th><th>意图</th><th>唯一主关键词</th><th>相关词</th><th>本月动作</th></tr></thead>
        <tbody>
          {MAP_ROWS.map((row) => (
            <tr key={row.url} className={step >= 1 && row.state === "新写" ? "focus-sun" : ""}>
              <td className="url"><Url u={row.url} /></td><td>{row.state}</td><td>{row.intent}</td><td className="main">{row.main}</td><td>{row.related}</td><td>{row.act}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={`data-note ${show(step, 2)}`}><b>不进地图：</b>old-page.html（活动已结束）、about.html、contact.html、blog.html（21 个查询里没有对应它们的词）</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-once"
          question={inLang("“自行车多久保养一次”已经是 guide-1 的主词。首页还能用它吗？", "'How often should you service a bike' is already guide-1's main keyword. Can the home page use it too?")}
          options={[
            { label: inLang("能，多一页多一次机会", "Yes: one more page, one more chance"), outcome: "wrong:double" },
            { label: inLang("能，给首页当相关词", "Yes, as a related keyword on the home page"), outcome: "wrong:related" },
            { label: inLang("能，只要首页标题写得不一样", "Yes, if the home page's title is worded differently"), outcome: "other" },
            { label: inLang("不能，每个词在地图里只出现一次", "No: each keyword appears only once on the map"), outcome: "correct" }
          ]}
          rightNote="首页去接它自己的词：自行车维修店"
          retryNote="同一个词出现在两页，就是自己跟自己抢"
        />
        <div className="stack">
          <div className="question-card">
            <span className="task-label">地图上已经有这一行</span>
            <p>guide-1.html → 自行车多久保养一次</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (brake words split across three pages) ───────────── */

const BRAKES = [
  { url: "services.html", words: ["刹车调整 服务"], job: "找店：能调哪种刹车、多少钱" },
  { url: "brake-pads-guide.html", words: ["自行车刹车片多久换"], job: "剩多厚要换" },
  { url: "待新写：squeaky-disc-brakes.html", words: ["碟刹异响", "碟刹异响怎么处理"], job: "为什么响、怎么办；服务页只留一句加链接" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, 3, (s) => Math.max(0, Math.min(s - 1, 2)));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n + 1 : true);
  return (
    <Frame slideId="demo" eyebrow="老师带你做 · 抢词检查" title="刹车的 4 个词，分给 3 个页面" tone="night">
      <div className="split-words">
        {BRAKES.map((b, i) => (
          <article key={b.url} className={`split-card${shown(i) ? " on" : ""}${active === i && step >= 1 && step <= 3 ? " active" : ""}`}>
            <span className="url"><Url u={b.url} /></span>
            <div className="words">{b.words.map((w) => <span key={w}>{w}</span>)}</div>
            <p>{b.job}</p>
          </article>
        ))}
      </div>
      <div className={`rule-row ${show(step, 4)}`}>
        <p><b>优先改</b>排名 8–20 且曝光过千，例：自行车多久保养一次（8.4，3240）</p>
        <p><b>暂缓</b>排名前 5、点击率正常，例：首页（排 4.1，点击率 6.0%）</p>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice: program-checked map ───────────── */

type Intent = "想了解" | "想购买";
/** Candidate keywords with their Day 8 intent; the related ones belong to a page as related keywords. */
const POOL: { q: string; intent: Intent }[] = [
  { q: "自行车保养多少钱", intent: "想购买" },
  { q: "单车调校 价格", intent: "想购买" },
  { q: "刹车调整 服务", intent: "想购买" },
  { q: "自行车多久保养一次", intent: "想了解" },
  { q: "链条多久清洗一次", intent: "想了解" },
  { q: "自行车刹车片多久换", intent: "想了解" },
  { q: "碟刹异响", intent: "想了解" },
  { q: "碟刹异响怎么处理", intent: "想了解" }
];

const PAGES = [
  { id: "pricing", url: "pricing.html", kind: "价格页 · 已有", intent: "想购买", main: "自行车保养多少钱", related: ["单车调校 价格"] },
  { id: "services", url: "services.html", kind: "服务页 · 已有", intent: "想购买", main: "刹车调整 服务", related: ["轮组调圈", "电动自行车保养"] },
  { id: "guide", url: "guide-1.html", kind: "教程：多久保养一次 · 已有", intent: "想了解", main: "自行车多久保养一次", related: ["自行车保养清单", "链条多久清洗一次"] },
  { id: "pads", url: "brake-pads-guide.html", kind: "教程：刹车片多久换 · 已有", intent: "想了解", main: "自行车刹车片多久换", related: [] },
  { id: "squeaky", url: "待新写：squeaky-disc-brakes.html", kind: "问答：碟刹为什么响 · 新写", intent: "想了解", main: "碟刹异响", related: ["碟刹异响怎么处理"] }
] as const;

type Problem = "blank" | "duplicate" | "intent" | "related" | "page";
const intentOf = (q: string) => POOL.find((p) => p.q === q)?.intent;

function judgeMap(picks: Record<string, string>): Record<string, Problem> {
  const out: Record<string, Problem> = {};
  for (const page of PAGES) {
    const q = picks[page.id];
    if (!q) { out[page.id] = "blank"; continue; }
    if (PAGES.some((other) => other.id !== page.id && picks[other.id] === q)) { out[page.id] = "duplicate"; continue; }
    if (intentOf(q) !== page.intent) { out[page.id] = "intent"; continue; }
    if (q === page.main) continue;
    out[page.id] = (page.related as readonly string[]).includes(q) ? "related" : "page";
  }
  return out;
}

const STARTER = `# 关键词地图

日期：
来源：Day 2 页面表 + Day 8 意图分组表

规则：任意两行的唯一主关键词不重复；已有曝光且排名 8–20 的优先考虑放进本月。

| 页面 URL（或“待新写”） | 页面状态（已有 / 新写） | 搜索意图 | 唯一主关键词 | 2–3 个相关词 | 本月动作（改标题 / 重写结构 / 新写 / 加内链 / 暂缓 / 下月） |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

## 没有分配的词和原因
-

## 抢词检查
-`;

type PracticeSpec = { prompt: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("keyword-map");
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [problems, setProblems] = useState<Record<string, Problem>>({});
  const [checked, setChecked] = useState(false);
  const passed = outcome === "correct";
  const done = passed || revealed;

  useEffect(() => {
    if (!revealed || passed) return;
    setPicks(Object.fromEntries(PAGES.map((p) => [p.id, p.main])));
    setProblems({});
  }, [revealed, passed]);

  const pick = (id: string, q: string) => {
    if (done) return;
    setPicks((previous) => ({ ...previous, [id]: q }));
    setProblems({});
    setChecked(false);
  };

  const check = () => {
    const found = judgeMap(picks);
    setProblems(found);
    setChecked(true);
    const order: Problem[] = ["blank", "duplicate", "intent", "related", "page"];
    const first = order.find((p) => Object.values(found).includes(p));
    submit(first ? `wrong:${first}` : "correct");
  };

  const wrongCount = Object.keys(problems).length;
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (passed) note = { tone: "right", text: "5 行 5 个主词，没有重复，意图都对上" };
  else if (revealed) note = { tone: "right", text: "参考答案：相关词挂在每行下面" };
  else if (checked && wrongCount) note = { tone: "wrong", text: `黄色的 ${wrongCount} 行再看看，改好再点检查` };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice map">
        <div className="stack">
          {!done && (
            <div className="task">
              <span className="task-label">做法</span>
              <p>给每个页面挑一个主关键词：不重复，意图对得上，挑这一页最该接的那个。</p>
            </div>
          )}
          <ul className="map-rows" aria-label="页面">
            {PAGES.map((page) => {
              const problem = problems[page.id];
              const ok = done || (checked && !problem && picks[page.id]);
              return (
                <li key={page.id} className={problem ? "missed" : ok ? "ticked" : ""}>
                  <span className="map-page"><span className="url"><Url u={page.url} /></span><span>{page.kind} · {page.intent}</span></span>
                  <select value={picks[page.id] ?? ""} onChange={(event) => pick(page.id, event.target.value)} disabled={done} aria-label={`${page.url} 的主关键词`}>
                    <option value="">选主关键词…</option>
                    {POOL.map((p) => <option key={p.q} value={p.q}>{p.q}</option>)}
                  </select>
                  {done && <span className="map-related">相关词：{page.related.length ? page.related.join("；") : "无"}</span>}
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
              <CopyBox label="① 地图（复制后把你全部页面填完）" text={STARTER} lines />
              <CopyBox label="② 填完发给 AI，请它做抢词检查" text={ASK} lines />
            </>
          ) : (
            <table className="orders compact query-table">
              <caption>候选的词（数字来自 queries.csv，意图来自 Day 8）</caption>
              <thead><tr><th>查询词</th><th>意图</th><th>曝光</th><th>排名</th></tr></thead>
              <tbody>
                {POOL.map((p) => {
                  const row = query(p.q);
                  return <tr key={p.q}><td>{p.q}</td><td>{p.intent}</td><td>{row.impressions}</td><td>{row.position}</td></tr>;
                })}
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
    <Frame slideId="pitfalls" eyebrow="讲解 · 画地图时" title="三个常见错" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">首页堆词</span>
          <p>首页一行堆了十几个不相关的词</p>
          <span className="pit-chip">每页 1 个主词、最多 3 个相关词，意图相同</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">一个词出现两次</span>
          <p>两个页面用同一个主词，或一个词既是 A 页主词又是 B 页相关词。看哪页回答得更直接，另一页换词</p>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">新写和已有混着</span>
          <p>看不出哪些要动手写。新写的页面单独一行，状态写“新写”，网址前加“待新写”</p>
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
          <div className="shot-wrap"><div className="shot"><MapCard /></div></div>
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
