import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { query } from "./queries";

/*
 * 30 天入门 SEO · Day 10 (series seo-with-ai, day seo-monthly-five).
 * Source: jr-ai-learning seo-with-ai-days-2.ts (seo-monthly-five: three grounds, the reference five and
 * runners-up, steps, mistakes); numbers from queries.csv; pages from the Day 9 reference keyword map.
 * Visual: talk-deck-3d (dark cover, rising rule cards, five lifted pick cards); question and practice flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

/** A page address; the Chinese "待新写：" prefix is set in the body font, not mono. */
function Url({ u }: { u: string }) {
  const prefix = "待新写：";
  return u.startsWith(prefix) ? <><span className="zh">{prefix}</span>{u.slice(prefix.length)}</> : <>{u}</>;
}

/** The day's result: this month's five in short. */
function FiveCard() {
  return (
    <div className="record">
      <span className="record-title">本月 5 个关键词</span>
      <dl className="num-list">
        <dt>1</dt><dd>自行车多久保养一次 · 3240 / 8.4</dd>
        <dt>2</dt><dd>自行车保养多少钱 · 离成交最近</dd>
        <dt>4</dt><dd>碟刹异响 · <span className="verified">新写</span></dd>
        <dt>5</dt><dd>冬天自行车怎么存放 · 加两条内链</dd>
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
          <h1 className="hero-title cover-in"><span className="shine">本月只做 5 个词</span><br />每个理由写数字</h1>
          <p className="lead cover-in">从关键词地图里挑 5 个，写清目标页面、现在的曝光和排名、选它的理由和要做的动作。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>这 5 个词是后面 20 天的主线</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["已有曝光", "排名 8–20", "离成交近", "动作小", "一页一个名额"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <FiveCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (three grounds, cards rise in turn) ───────────── */

const GROUNDS = [
  { tone: "sky", title: "排名 8–20，已有曝光", body: "再往前挪几位，最容易看到变化", eg: query("自行车多久保养一次") },
  { tone: "coral", title: "离成交近", body: "搜价格的人，下一步就是预约", eg: query("自行车保养多少钱") },
  { tone: "mint", title: "动作小、花得少", body: "页面已经有了，加两条内链就行", eg: query("冬天自行车怎么存放") }
] as const;

function IdeaSlide() {
  const step = useStep("idea");
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="idea" eyebrow="讲解" title="选词只看三样">
      <div className="three-rules">
        {GROUNDS.map((g, i) => (
          <article key={g.title} className={`rule-card wash-${g.tone} rise${shown(i) ? " on" : ""}`}>
            <strong>{g.title}</strong>
            <p>{g.body}</p>
            <span className="eg">例：{g.eg.q}<br />曝光 {g.eg.impressions} · 排名 {g.eg.position}</span>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 3)}`}><span className="marker">一个页面只占一个名额</span>　同一页的其他词当相关词，顺带做。</p>
    </Frame>
  );
}

/* ───────────── 3 · read (the ten candidates) ───────────── */

/** The ten candidates and their page on the Day 9 reference map. */
const CANDIDATES = [
  { q: "自行车多久保养一次", page: "guide-1.html" },
  { q: "链条多久清洗一次", page: "guide-1.html" },
  { q: "自行车保养清单", page: "guide-1.html" },
  { q: "自行车保养多少钱", page: "pricing.html" },
  { q: "刹车调整 服务", page: "services.html" },
  { q: "电动自行车保养", page: "services.html" },
  { q: "真空胎和内胎哪个好", page: "tubeless-vs-tubes.html" },
  { q: "自行车掉链 跳档", page: "gear-adjustment-guide.html" },
  { q: "碟刹异响", page: "待新写：squeaky-disc-brakes.html" },
  { q: "冬天自行车怎么存放", page: "winter-bike-storage.html" }
].map((c) => ({ ...c, row: query(c.q), isNew: c.page.startsWith("待新写") }));

const isCore = (c: (typeof CANDIDATES)[number]) => c.row.rank >= 8 && c.row.rank <= 20 && c.row.impressions > 1000;

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="从地图里抄出 10 个候选">
      <table className="orders compact cand-table">
        <caption>候选词（数字来自 queries.csv，页面来自 Day 9 地图）</caption>
        <thead><tr><th>关键词</th><th>曝光</th><th>平均排名</th><th>点击率</th><th>地图上的页面</th></tr></thead>
        <tbody>
          {CANDIDATES.map((c) => {
            const cls = step >= 1 && isCore(c) ? "core" : "";
            const same = step >= 2 && c.page === "guide-1.html" ? " same" : "";
            return (
              <tr key={c.q} className={cls}>
                <td>{c.q}</td><td>{c.row.impressions}</td><td>{c.row.position}</td><td>{c.row.ctr}</td><td className={`page${same}`}><Url u={c.page} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  const row = query("自行车多久保养一次");
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-reason"
          question={inLang("给“自行车多久保养一次”写理由，哪句能交给老板看？", "Which reason for 'how often should you service a bike' can you hand to the owner?")}
          options={[
            { label: inLang("这个词很重要，流量潜力大", "This keyword matters and has huge traffic potential"), outcome: "wrong:vague" },
            { label: inLang("它的关键词难度低、竞争小", "Its keyword difficulty and competition are low"), outcome: "wrong:nodata" },
            { label: inLang(`曝光 ${row.impressions}，排名 ${row.position}，点击率 ${row.ctr}`, `${row.impressions} impressions, position ${row.position}, CTR ${row.ctr}`), outcome: "correct" },
            { label: inLang("Google 上搜的人很多", "Lots of people search for it on Google"), outcome: "other" }
          ]}
          rightNote="谁拿 queries.csv 来都能核对"
          retryNote="说不出数，就等于没写"
        />
        <div className="stack">
          <div className="question-card">
            <span className="task-label">规矩</span>
            <p>每条理由至少一个数字（曝光、排名、点击率），或一条具体依据（客人原话编号、店里的记录）。</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (the reference five, lifted in turn) ───────────── */

const PICKS = [
  { q: "自行车多久保养一次", page: "guide-1.html", why: "21 个词里曝光最多，点击率只有 1.0%；guide-1 3 个月曝光 9870，全站最高", act: "改旧页（Day 11–15）" },
  { q: "自行车保养多少钱", page: "pricing.html", why: "离成交最近；价格页标题只有“街角单车工坊”，和服务页一样", act: "改标题和描述（Day 11）" },
  { q: "刹车调整 服务", page: "services.html", why: "想购买的词，排名在 8–20；服务页标题和价格页重复", act: "改标题和描述、加内链（Day 11、13）" },
  { q: "碟刹异响", page: "待新写：squeaky-disc-brakes.html", why: "和“碟刹异响怎么处理”合计 2160 次曝光；店里 9–10 月 37 单工单记录", act: "写新页（Day 16–20）" },
  { q: "冬天自行车怎么存放", page: "winter-bike-storage.html", why: "数字最弱，可页面已有、没有页面链到它", act: "加两条内链，约 30 分钟（Day 13）" }
].map((p) => ({ ...p, row: query(p.q) }));

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, 5, (s) => Math.min(s, 4));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n : true);
  return (
    <Frame slideId="demo" eyebrow="老师带你做 · 参考清单" title="5 个词，5 个页面，理由都有数" tone="night">
      <div className="picks">
        {PICKS.map((p, i) => (
          <article key={p.q} className={`pick-card${shown(i) ? " on" : ""}${active === i ? " active" : ""}`}>
            <span className="node-no">{i + 1}</span>
            <strong>{p.q}</strong>
            <span className="url"><Url u={p.page} /></span>
            <span className="nums">{p.row.impressions} / {p.row.position} / {p.row.ctr}</span>
            <p>{p.why}</p>
            <span className="act">{p.act}</span>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice: program-checked five ───────────── */

type Rule = "count" | "same-page" | "no-new" | "no-core";
const RULES: { id: Rule; text: string }[] = [
  { id: "count", text: "正好 5 个" },
  { id: "same-page", text: "5 个词落在 5 个不同页面" },
  { id: "no-new", text: "至少 1 个要新写页面的词" },
  { id: "no-core", text: "至少 1 个排名 8–20、曝光过千的词" }
];
const REFERENCE = new Set(PICKS.map((p) => p.q));

function judgeFive(picked: Set<string>): { failed: Rule[]; clashes: Set<string> } {
  const chosen = CANDIDATES.filter((c) => picked.has(c.q));
  const byPage = new Map<string, string[]>();
  for (const c of chosen) byPage.set(c.page, [...(byPage.get(c.page) ?? []), c.q]);
  const clashes = new Set([...byPage.values()].filter((qs) => qs.length > 1).flat());
  const failed: Rule[] = [];
  if (chosen.length !== 5) failed.push("count");
  if (clashes.size) failed.push("same-page");
  if (!chosen.some((c) => c.isNew)) failed.push("no-new");
  if (!chosen.some(isCore)) failed.push("no-core");
  return { failed, clashes };
}

const STARTER = `# 本月 5 个关键词

日期：
本月可用时间：
选词规则：

| # | 关键词 | 目标页面 | 曝光 / 平均排名 / 点击率 | 选它的理由（写数字） | 预期动作（改旧页 / 写新页 / 加内链） |
|---|---|---|---|---|---|
| 1 |  |  |  |  |  |

## 落选、排到下月的词
| 关键词 | 为什么不是这个月 |
|---|---|
|  |  |`;

type PracticeSpec = { prompt: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("monthly-five");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [result, setResult] = useState<{ failed: Rule[]; clashes: Set<string> } | null>(null);
  const passed = outcome === "correct";
  const done = passed || revealed;

  useEffect(() => {
    if (!revealed || passed) return;
    setPicked(new Set(REFERENCE));
    setResult({ failed: [], clashes: new Set() });
  }, [revealed, passed]);

  const toggle = (q: string) => {
    if (done) return;
    setPicked((previous) => {
      const next = new Set(previous);
      if (next.has(q)) next.delete(q);
      else next.add(q);
      return next;
    });
    setResult(null);
  };

  const check = () => {
    const found = judgeFive(picked);
    setResult(found);
    submit(found.failed.length ? `wrong:${found.failed[0]}` : "correct");
  };

  const same = [...picked].filter((q) => REFERENCE.has(q)).length;
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (passed) note = { tone: "right", text: `4 条规则都过了，和参考清单有 ${same} 个相同` };
  else if (revealed) note = { tone: "right", text: "参考清单的 5 个词已经勾上" };
  else if (result?.failed.length) note = { tone: "wrong", text: `黄色的规则没过，现在勾了 ${picked.size} 个` };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice five">
        <div className="stack">
          <table className="orders compact cand-table">
            <caption>勾 5 个，作为本月主线</caption>
            <thead><tr><th>选</th><th>关键词</th><th>曝光</th><th>排名</th><th>地图上的页面</th></tr></thead>
            <tbody>
              {CANDIDATES.map((c) => {
                const on = picked.has(c.q);
                const cls = result?.clashes.has(c.q) ? "flag" : on ? "picked" : "";
                return (
                  <tr key={c.q} className={cls}>
                    <td className="pick"><input type="checkbox" checked={on} onChange={() => toggle(c.q)} disabled={done} aria-label={`选 ${c.q}`} /></td>
                    <td>{c.q}</td><td>{c.row.impressions}</td><td>{c.row.position}</td><td className="page"><Url u={c.page} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="stack">
          <div className="check-row">
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          </div>
          {done ? (
            <>
              <div className="task">
                <span className="task-label">参考清单 · 和你不同的，说得出带数字的理由就行</span>
                <p>{PICKS.map((p) => p.q).join("、")}</p>
              </div>
              <CopyBox label="① 清单（复制后写理由和落选的词）" text={STARTER} lines />
              {passed && <CopyBox label="② 请 AI 帮你核对理由" text={ASK} lines />}
            </>
          ) : (
            <>
              <span className="task-label">4 条规则</span>
              <ul className="rules-list">
                {RULES.map((r, i) => {
                  const state = result ? (result.failed.includes(r.id) ? "missed" : "ticked") : "";
                  return (
                    <li key={r.id} className={state}>
                      <span className="mark">{state === "ticked" ? "✓" : i + 1}</span>
                      <span>{r.text}</span>
                    </li>
                  );
                })}
              </ul>
            </>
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
    <Frame slideId="pitfalls" eyebrow="讲解 · 选词时" title="三个常见错" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">全挑大词</span>
          <p>“自行车”“单车维修”这种竞争极大的词，没看自己现有的曝光和排名</p>
          <span className="pit-chip">先从已有曝光、排名 8–20 的词里挑</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">说不出数字</span>
          <p>理由写“这个词很重要”“潜力大”。每条至少一个数字，或一条客人原话编号、店里的记录</p>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">挤在一页</span>
          <p>5 个词挤在同一个页面，这个月只改了一页。一页一个名额，其他当相关词</p>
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
          <div className="shot-wrap"><div className="shot"><FiveCard /></div></div>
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
