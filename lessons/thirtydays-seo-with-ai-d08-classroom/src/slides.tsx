import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { query } from "./queries";

/*
 * 30 天入门 SEO · Day 8 (series seo-with-ai, day seo-search-intent).
 * Source: jr-ai-learning seo-with-ai-days-2.ts (seo-search-intent: grouping rules, the reference table of
 * 21 keywords with page type and "第一屏最想看到", the unsure keywords and their reasons, mistakes);
 * numbers from queries.csv (seo-with-ai-materials.ts).
 * Visual: talk-deck-3d (dark cover, flip pair, rising intent cards); question and practice stay flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

type Intent = "learn" | "compare" | "buy";
const INTENT_NAME: Record<Intent, string> = { learn: "想了解", compare: "想对比", buy: "想购买" };

/** The day's result: the grouping table in short. */
function GroupCard() {
  return (
    <div className="record">
      <span className="record-title">搜索意图分组表</span>
      <dl>
        <dt>想了解</dt><dd><span className="verified">10 个</span> 教程或问答文章</dd>
        <dt>想对比</dt><dd><span className="pending-chip">2 个</span> 对比页</dd>
        <dt>想购买</dt><dd><span className="verified">9 个</span> 服务、价格、预约页或首页</dd>
        <dt>例</dt><dd>刹车调整 服务 → 服务页，第一屏：能调哪种刹车、多少钱</dd>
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
          <h1 className="hero-title cover-in"><span className="shine">按搜索意图</span><br />给词分组</h1>
          <p className="lead cover-in">把昨天留下的词分成想了解、想对比、想购买三组，每组写清用什么页面来接。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>只用课程资料：queries.csv 的 21 个查询词</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["想了解", "想对比", "想购买", "第一屏", "页面类型"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <GroupCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (two flip cards) ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const shop = query("刹车调整 服务");
  const squeak = query("碟刹异响");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="同样跟刹车有关，想办的事不一样">
      <div className="pair">
        <article className={`pair-card wash-mint flip3d${at(step, 0)}`}>
          <span className="pair-q">{shop.q}</span>
          <p>曝光 {shop.impressions} · 平均排名 {shop.position}</p>
          <p className="pair-want">想找一家店：能不能修、多少钱</p>
        </article>
        <article className={`pair-card wash-sky flip3d${at(step, 1)}`}>
          <span className="pair-q">{squeak.q}</span>
          <p>曝光 {squeak.impressions} · 平均排名 {squeak.position}</p>
          <p className="pair-want">想先弄明白：为什么会响</p>
        </article>
      </div>
      <p className={`data-note ${show(step, 2)}`}><span className="marker">搜索意图</span>　用户搜这个词时，真正想办的事。想了解的词塞进价格页，读者找不到答案就走了。</p>
    </Frame>
  );
}

/* ───────────── 3 · groups (dark, intent cards rise in turn) ───────────── */

const GROUPS = [
  { tone: "sky", name: "想了解", rule: "想知道为什么、怎么办、多久一次", page: "教程或问答文章", eg: ["自行车多久保养一次", "碟刹异响"] },
  { tone: "bubblegum", name: "想对比", rule: "在两种东西之间选", page: "对比页，写清各自适合谁", eg: ["真空胎和内胎哪个好"] },
  { tone: "mint", name: "想购买", rule: "已经想找店、问价、预约", page: "服务页、价格页、预约页、首页", eg: ["自行车保养多少钱", "单车维修 预约"] }
] as const;

function GroupsSlide() {
  const step = useStep("groups");
  const active = useActiveNode(step, 3, (s) => Math.max(0, Math.min(s - 1, 2)));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n + 1 : true);
  return (
    <Frame slideId="groups" eyebrow="讲解 · 分组标准" title="今天只分三组，各用一种页面接" tone="night">
      <div className="pitfalls">
        {GROUPS.map((g, i) => (
          <article key={g.name} className={`pit intent-card tone-${g.tone}${shown(i) ? " on" : ""}${active === i && step >= 1 ? " active" : ""}`}>
            <strong>{g.name}</strong>
            <p>{g.rule}</p>
            <span className="intent-eg">例：{g.eg.map((e, j) => <b key={e}>{j ? "、" : ""}{e}</b>)}</span>
            <span className="intent-page">用{g.page}接</span>
          </article>
        ))}
      </div>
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
          practiceId="check-page"
          question={inLang("“自行车多久保养一次”该用哪种页面来接？", "Which kind of page should answer 'how often should you service a bike'?")}
          options={[
            { label: inLang("价格页", "The prices page"), outcome: "wrong:price" },
            { label: inLang("预约页", "The booking page"), outcome: "wrong:booking" },
            { label: inLang("教程文章", "A how-to article"), outcome: "correct" },
            { label: inLang("首页", "The home page"), outcome: "other" }
          ]}
          rightNote="想了解的词，用文章接"
          retryNote="问自己：搜这个词的人第一屏最想看到什么？"
        />
        <div className="stack">
          <div className="question-card">
            <span className="task-label">queries.csv 里曝光最多的词</span>
            <p>{row.q}</p>
          </div>
          <div className="search-miss">
            <span className="task-label">它的数字</span>
            <p>曝光 {row.impressions} · 平均排名 {row.position} · 点击率 {row.ctr}</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (unsure keywords, cards lift in turn) ───────────── */

const UNSURE = [
  { words: ["自行车保养多少钱"], intent: "想购买", page: "价格页", reason: "可以算打听行情，也可以算想购买。搜价格的人离预约只差一步，第一屏要的是本店的价格。" },
  { words: ["自行车保养清单"], intent: "想了解", page: "教程文章", reason: "可能是想在家自己检查，也可能想知道店里保养包括什么。用教程文章接，文章里再链到服务页。" },
  { words: ["碟刹异响", "碟刹异响怎么处理"], intent: "想了解", page: "同一篇问答文章", reason: "都是想了解，第二个更具体，想要办法。两个词由同一篇文章接，不分开写两篇。" }
] as const;

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, 3, (s) => Math.max(0, Math.min(s - 1, 2)));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n + 1 : true);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="拿不准的词，这样定下来" tone="night">
      <div className="rule-row first">
        <p><b>办法 1</b>问自己：搜这个词的人点进来，第一屏最想看到什么？</p>
        <p><b>办法 2</b>在 Google 搜一下，看排在前面的是文章，还是店铺和价格页</p>
      </div>
      <div className="split-words">
        {UNSURE.map((u, i) => (
          <article key={u.words[0]} className={`split-card${shown(i) ? " on" : ""}${active === i && step >= 1 ? " active" : ""}`}>
            <div className="words">{u.words.map((w) => <span key={w}>{w}</span>)}</div>
            <strong>{u.intent} · {u.page}</strong>
            <p>{u.reason}</p>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice: program-checked grouping ───────────── */

/** Nine of the 21 keywords with their main intent and first screen, from the lesson's reference table. */
const WORDS: { q: string; intent: Intent; first: string }[] = [
  { q: "附近 自行车 保养", intent: "buy", first: "店在哪、营业时间、能不能当天取" },
  { q: "自行车爆胎怎么补", intent: "learn", first: "补胎的几个步骤" },
  { q: "刹车调整 服务", intent: "buy", first: "能调哪种刹车、多少钱" },
  { q: "真空胎和内胎哪个好", intent: "compare", first: "两种各适合谁" },
  { q: "自行车保养清单", intent: "learn", first: "一张检查项目清单" },
  { q: "碟刹异响", intent: "learn", first: "为什么响" },
  { q: "自行车保养多少钱", intent: "buy", first: "常规保养多少钱、要多久" },
  { q: "真空胎值得换吗", intent: "compare", first: "换的好处、代价" },
  { q: "电动自行车保养", intent: "buy", first: "做哪些、不做哪些、价格" }
];

type PracticeSpec = { prompt: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("intent-groups");
  const [picks, setPicks] = useState<Record<string, Intent>>({});
  const [wrong, setWrong] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const passed = outcome === "correct";
  const done = passed || revealed;

  useEffect(() => {
    if (!revealed || passed) return;
    setPicks(Object.fromEntries(WORDS.map((w) => [w.q, w.intent])));
    setWrong([]);
  }, [revealed, passed]);

  const pick = (q: string, intent: Intent) => {
    if (done) return;
    setPicks((previous) => ({ ...previous, [q]: intent }));
    setWrong((previous) => previous.filter((item) => item !== q));
  };

  const check = () => {
    setChecked(true);
    const blank = WORDS.filter((w) => !picks[w.q]);
    const off = WORDS.filter((w) => picks[w.q] && picks[w.q] !== w.intent);
    setWrong([...blank, ...off].map((w) => w.q));
    if (blank.length) submit("wrong:blank");
    else if (off.length) submit(`wrong:${off[0].intent}`);
    else submit("correct");
  };

  const counts = (["learn", "compare", "buy"] as Intent[]).map((i) => `${INTENT_NAME[i]} ${WORDS.filter((w) => (picks[w.q] ?? "") === i).length}`).join(" · ");
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (passed) note = { tone: "right", text: `9 个都对：${counts}` };
  else if (revealed) note = { tone: "right", text: "参考答案：每个词只有一个主意图" };
  else if (checked && wrong.length) note = { tone: "wrong", text: `黄色的 ${wrong.length} 个再看看，改好再点检查` };

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice intent">
        <div className="stack">
          <ul className="intent-list" aria-label="查询词">
            {WORDS.map((w) => {
              const row = query(w.q);
              const isWrong = wrong.includes(w.q);
              const ok = done || (checked && !isWrong && picks[w.q]);
              return (
                <li key={w.q} className={isWrong ? "missed" : ok ? "ticked" : ""}>
                  <span className="intent-word">{w.q}<small>曝光 {row.impressions} · 排名 {row.position}</small></span>
                  <span className="seg" role="group" aria-label={`${w.q} 的主意图`}>
                    {(["learn", "compare", "buy"] as Intent[]).map((i) => (
                      <button key={i} type="button" aria-pressed={picks[w.q] === i} disabled={done} onClick={() => pick(w.q, i)}>{INTENT_NAME[i].slice(1)}</button>
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="check-row">
            <button type="button" className="run-btn" onClick={check} disabled={done}>检查</button>
            {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          </div>
          {passed && <CopyBox label="写完全部 21 个词，发给 AI 检查" text={ASK} lines />}
        </div>
        <div className="stack">
          {!done && (
            <div className="task">
              <span className="task-label">做法</span>
              <p>给 queries.csv 里的 9 个词各点一组：了解、对比或购买。</p>
            </div>
          )}
          {done ? (
            <>
              <span className="task-label">第一屏最想看到（写进你的表）</span>
              <ul className="first-screen">
                {WORDS.map((w) => <li key={w.q}><b>{w.q}</b><span>{w.first}</span></li>)}
              </ul>
            </>
          ) : (
            <>
              <span className="task-label">三组的标准</span>
              <div className="legend">
                {GROUPS.map((g) => <p key={g.name}><b className={`tag-${g.tone}`}>{g.name}</b>{g.rule}，用{g.page}接</p>)}
              </div>
              <p className="page-facts"><b>拿不准？</b>问自己：搜这个词的人点进来，第一屏最想看到什么。</p>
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
    <Frame slideId="pitfalls" eyebrow="讲解 · 分组时" title="三个常见错" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">塞错页面</span>
          <p>想了解的词塞进价格页或服务页，读者点进来看不到答案</p>
          <span className="pit-chip">用文章接，文章里再链到服务页</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">标准前后不一</span>
          <p>前面把“多少钱”算想了解，后面同样的词又算想购买。先写三句标准，同类词照同一条理由处理</p>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">一个词好几组</span>
          <p>一个词标两三个意图，分组表等于没分。只留一个主意图，其他的写进备注</p>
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
          <div className="shot-wrap"><div className="shot"><GroupCard /></div></div>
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
  <GroupsSlide key="groups" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <PitfallsSlide key="pitfalls" />,
  <WrapSlide key="wrap" />
];
