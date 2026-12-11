import { useEffect, useMemo, useState } from "react";

import narration from "../narration/script.json";
import { CoverBackdrop, Orbit } from "./components/CoverScene";
import { parallax, useActiveNode } from "./components/depth";
import { ChoiceQuestion, CopyBox, Frame, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { PAGES_HTML } from "./pages";
import { query } from "./queries";

/*
 * 30 天入门 SEO · Day 11 (series seo-with-ai, day seo-title-meta).
 * Source: jr-ai-learning seo-with-ai-days-3.ts (seo-title-meta: title/description rules, the reference
 * before/after table, steps, mistakes); page HTML from seo-with-ai-materials.ts (guide-1.html, pricing.html,
 * services.html); numbers from queries.csv and pages.csv. The practice parses the learner's <head> with
 * DOMParser and checks it against each page's real body text.
 * Visual: talk-deck-3d (dark cover, before/after search snippet, lifted head cards); question and practice flat.
 */

const at = (step: number, n: number) => (step >= n ? " on" : "");

type PageId = "guide-1.html" | "pricing.html" | "services.html";

const doc = (html: string) => new DOMParser().parseFromString(html, "text/html");

/** What each page says today, read from its real HTML. */
const PAGES = (["guide-1.html", "pricing.html", "services.html"] as PageId[]).map((id) => {
  const page = doc(PAGES_HTML[id]);
  const description = page.querySelector('meta[name="description"]')?.getAttribute("content") ?? null;
  const body = (page.body.textContent ?? "").replace(/\s+/g, " ");
  return { id, title: page.title, description, body };
});
const pageOf = (id: PageId) => PAGES.find((p) => p.id === id)!;

const MAIN: Record<PageId, string> = { "guide-1.html": "自行车多久保养一次", "pricing.html": "自行车保养多少钱", "services.html": "刹车调整 服务" };

const AFTER: Record<PageId, { title: string; description: string }> = {
  "guide-1.html": { title: "自行车多久保养一次？3 个月、6 个月还是一年", description: "每周骑 3 次以上通勤，每 3 个月做一次常规保养；周末偶尔骑，每 6 个月一次；每年做一次全面保养。街角单车工坊告诉你怎么判断。" },
  "pricing.html": { title: "自行车保养多少钱？常规保养 $89，全面保养 $169", description: "常规保养 $89，约 60 分钟；全面保养 $169，约 2.5 小时；刹车调整每个 $25。零件另算，换之前先打电话告诉你价格。" },
  "services.html": { title: "刹车调整服务和单车维修｜街角单车工坊", description: "碟刹和圈刹都能做：调整、换刹车片、处理异响。另有常规保养、补胎换胎、变速调整、轮组调圈和电动自行车保养。" }
};

/** A search result as it roughly appears: site line, title, description. */
function Serp({ id, title, description, big = false }: { id: PageId; title: string; description: string | null; big?: boolean }) {
  return (
    <div className={`serp${big ? " big" : ""}`}>
      <span className="serp-site">街角单车工坊 · <span className="mono">www.example.com › {id}</span></span>
      <span className="serp-title">{title || "（没有标题）"}</span>
      <span className={`serp-desc${description ? "" : " none"}`}>{description || "（没有描述，Google 会从正文里摘一段）"}</span>
    </div>
  );
}

/** The day's result: guide-1 before and after. */
function BeforeAfterCard() {
  return (
    <div className="record">
      <span className="record-title">guide-1.html 改前 / 改后</span>
      <dl className="before-after">
        <dt>改前</dt><dd className="old">博客文章</dd>
        <dt>改后</dt><dd>{AFTER["guide-1.html"].title}</dd>
        <dt>上线</dt><dd><span className="verified">源代码里看到了</span></dd>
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
          <h1 className="hero-title cover-in"><span className="shine">重写标题和描述</span><br />3 页改前改后</h1>
          <p className="lead cover-in">让搜这个词的人，一眼就知道点进来能得到什么。改完上线，在源代码里确认。</p>
          <ul className="meta-chips night cover-in">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手改 3 页</li>
          </ul>
          <p className={`no-site${at(step, 2)}`}>练习页面：guide-1.html、pricing.html、services.html</p>
        </div>
        <div className="cover-stage">
          <Orbit items={["title", "description", "主词在前", "真数字", "源代码确认"]} cx={400} cy={300} rx={350} ry={225} />
          <div className={`cover-result float${at(step, 1)}`}>
            <span className="result-tag">下课时你会有</span>
            <BeforeAfterCard />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea (the same result, before and after) ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  const guide = pageOf("guide-1.html");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="搜索结果里，最显眼的是标题和描述">
      <div className="split">
        <div className="stack">
          <span className="task-label">改前</span>
          <Serp id="guide-1.html" title={guide.title} description={guide.description} big />
          <p className={`data-note ${show(step, 1)}`}>guide-1.html 3 个月 <b>曝光 9870</b>，<b>点击率 1.0%</b>（pages.csv）：看到的人很多，点进来的很少</p>
          <p className={`data-note ${show(step, 2)}`}><span className="marker">“博客文章”“街角单车工坊”</span>　放在哪个页面上都行</p>
        </div>
        <div className={`stack flip-in${at(step, 3)}`}>
          <span className="task-label">改后</span>
          <Serp id="guide-1.html" title={AFTER["guide-1.html"].title} description={AFTER["guide-1.html"].description} big />
          <p className="data-note">一眼就知道：这页回答多久保养一次，给了具体月数</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read (the real heads) ───────────── */

function HeadCode({ id, flagTitle }: { id: PageId; flagTitle: boolean }) {
  const page = pageOf(id);
  return (
    <pre className="code-head">
      {"<title>"}<mark className={flagTitle ? "same" : ""}>{page.title}</mark>{"</title>\n"}
      {page.description === null
        ? <span className="missing">（没有 description 这一行）</span>
        : <>{'<meta name="description"\n  content="'}<mark>{page.description}</mark>{'">'}</>}
    </pre>
  );
}

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解 · 查看网页源代码" title="先把改前原样抄下来">
      <div className="heads">
        {PAGES.map((p) => (
          <article key={p.id} className={`head-card${step >= 1 && p.id === "pricing.html" ? " focus" : ""}`}>
            <span className="url">{p.id}</span>
            <HeadCode id={p.id} flagTitle={step >= 2 && p.id !== "guide-1.html"} />
            <span className="note">主词：{MAIN[p.id]} · {query(MAIN[p.id]).impressions} / {query(MAIN[p.id]).position} / {query(MAIN[p.id]).ctr}</span>
          </article>
        ))}
      </div>
      <p className={`data-note ${show(step, 2)}`}><span className="marker">services 和 pricing 标题一样</span>　改完以后，3 页的标题互不相同。</p>
    </Frame>
  );
}

/* ───────────── 4 · check (flat) ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-title"
          question={inLang("pricing.html 的主词是“自行车保养多少钱”，选哪个标题？", "pricing.html's main keyword is 'bike service cost'. Which title do you pick?")}
          options={[
            { label: inLang("街角单车工坊｜自行车保养价格", "Corner Bike Workshop | Bike Service Prices"), outcome: "other" },
            { label: inLang("全城最低价！专业自行车保养", "Lowest price in town! Expert bike servicing"), outcome: "wrong:hype" },
            { label: inLang("自行车保养多少钱？常规保养 $89，全面保养 $169", "Bike Service Cost: Regular $89, Full $169"), outcome: "correct" },
            { label: inLang("自行车保养 单车保养 自行车维修 价格 便宜", "bike service bike repair cycle service price cheap"), outcome: "wrong:stuff" }
          ]}
          rightNote="$89 和 $169 都在价格表里"
          retryNote="主词放最前面，只写页面上有的"
        />
        <div className="stack">
          <div className="question-card">
            <span className="task-label">pricing.html 正文里有</span>
            <p>常规保养 $89，约 60 分钟；全面保养 $169，约 2.5 小时；刹车调整每个 $25；零件另算。</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo (rules, then three heads lift in turn) ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const active = useActiveNode(step, 3, (s) => Math.max(0, Math.min(s - 1, 2)));
  const shown = (n: number) => (Number.isFinite(step) ? step >= n + 1 : true);
  return (
    <Frame slideId="demo" eyebrow="老师带你做" title="主词在前，加一个真数字，品牌放最后" tone="night">
      <div className="rule-row first">
        <p><b>1</b>主词放最前面</p>
        <p><b>2</b>加 1 个页面上真有的数字</p>
        <p><b>3</b>品牌名放最后，不堆词</p>
        <p><b>4</b>描述只写这一页的事</p>
      </div>
      <div className="split-words">
        {PAGES.map((p, i) => (
          <article key={p.id} className={`split-card${shown(i) ? " on" : ""}${active === i && step >= 1 ? " active" : ""}`}>
            <span className="url">{p.id}</span>
            <strong>{AFTER[p.id].title}</strong>
            <p>{AFTER[p.id].description}</p>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice: edit three heads, checked by DOMParser ───────────── */

type Problem = "tags" | "unchanged" | "keyword" | "number" | "hype" | "same-title";
const ORDER: Problem[] = ["tags", "unchanged", "keyword", "number", "hype", "same-title"];
const HYPE = ["最好", "专业", "一站式", "欢迎来到", "全城", "最低"];
const squash = (s: string) => s.replace(/\s+/g, "");

const startHead = (id: PageId) => {
  const page = pageOf(id);
  return `<title>${page.title}</title>` + (page.description === null ? "" : `\n<meta name="description" content="${page.description}">`);
};

type Read = { title: string; description: string; problem: Problem | null; detail: string };

function readHead(id: PageId, text: string): Read {
  const parsed = doc(`<!doctype html><html><head>${text}</head><body></body></html>`);
  const titles = parsed.querySelectorAll("title");
  const metas = parsed.querySelectorAll('meta[name="description"]');
  const title = (titles[0]?.textContent ?? "").trim();
  const description = (metas[0]?.getAttribute("content") ?? "").trim();
  const page = pageOf(id);
  const fail = (problem: Problem, detail: string): Read => ({ title, description, problem, detail });
  if (metas.length === 0 && page.description === null) return fail("unchanged", "这页原来没有 description，要补上");
  if (titles.length !== 1 || metas.length !== 1 || !title || !description) return fail("tags", `找到 ${titles.length} 个 title、${metas.length} 个 description`);
  if (title === page.title || description === page.description) return fail("unchanged", title === page.title ? "标题还是原来的" : "描述还是原来的");
  const at = squash(title).indexOf(squash(MAIN[id]));
  if (at < 0 || at > squash(title).length / 2) return fail("keyword", `主词“${MAIN[id]}”不在前半截`);
  const body = squash(page.body);
  const missing = (`${title} ${description}`.match(/\d+(?:\.\d+)?/g) ?? []).find((n) => !body.includes(n));
  if (missing) return fail("number", `正文里找不到 ${missing}`);
  const hype = HYPE.find((w) => title.includes(w) || description.includes(w));
  if (hype) return fail("hype", `有“${hype}”`);
  return { title, description, problem: null, detail: "" };
}

const STARTER = "# 标题与描述：改前/改后\n\n## 页面 1：\n- 主词：\n- 现在的曝光 / 平均排名 / 点击率：\n- 改前 title：\n- 改前 description：\n- 改后 title：\n- 改后 description：\n- 上线日期：\n\n## 页面 2：\n（同上）\n\n## 页面 3：\n（同上）\n\n## 怎么确认已上线\n";

type PracticeSpec = { prompt: string };
const PRACTICE = narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } };
const ASK = PRACTICE.practice.spec.prompt;

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("title-meta");
  const [tab, setTab] = useState<PageId>("guide-1.html");
  const [heads, setHeads] = useState<Record<PageId, string>>(() => ({
    "guide-1.html": startHead("guide-1.html"), "pricing.html": startHead("pricing.html"), "services.html": startHead("services.html")
  }));
  const [checked, setChecked] = useState<Record<PageId, Read> | null>(null);
  const [codeOk, setCodeOk] = useState(false);
  const passed = outcome === "correct";
  const done = passed || revealed;

  useEffect(() => {
    if (!revealed || passed) return;
    const filled = Object.fromEntries(PAGES.map((p) => [p.id, `<title>${AFTER[p.id].title}</title>\n<meta name="description" content="${AFTER[p.id].description}">`])) as Record<PageId, string>;
    setHeads(filled);
    setChecked(null);
    setCodeOk(true);
  }, [revealed, passed]);

  const live = useMemo(() => readHead(tab, heads[tab]), [tab, heads]);

  const edit = (text: string) => {
    if (done) return;
    setHeads((previous) => ({ ...previous, [tab]: text }));
    setChecked(null);
    setCodeOk(false);
  };

  const check = () => {
    const reads = Object.fromEntries(PAGES.map((p) => [p.id, readHead(p.id, heads[p.id])])) as Record<PageId, Read>;
    const titles = PAGES.map((p) => reads[p.id].title);
    PAGES.forEach((p, i) => {
      if (!reads[p.id].problem && titles.indexOf(titles[i]) !== i) reads[p.id] = { ...reads[p.id], problem: "same-title", detail: "和另一页的标题一样" };
    });
    setChecked(reads);
    const first = ORDER.find((problem) => PAGES.some((p) => reads[p.id].problem === problem));
    if (first) {
      setTab(PAGES.find((p) => reads[p.id].problem === first)!.id);
      submit(`wrong:${first}`);
    } else setCodeOk(true);
  };

  const current = checked?.[tab];
  const page = pageOf(tab);
  let note: { tone: "right" | "wrong"; text: string } | null = null;
  if (passed) note = { tone: "right", text: "3 页都改好了，也上线了" };
  else if (revealed) note = { tone: "right", text: "参考写法已经填进去了" };
  else if (codeOk && outcome === "wrong:not-live") note = { tone: "wrong", text: "提交后等一两分钟，强制刷新，再看源代码" };
  else if (codeOk) note = { tone: "right", text: "代码检查都过了，最后一步：上线" };
  else if (checked) {
    const bad = PAGES.filter((p) => checked[p.id].problem).length;
    note = { tone: "wrong", text: `黄色的 ${bad} 页再改改：${current?.problem ? current.detail : "切过去看看"}` };
  }

  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice heads-edit">
        <div className="stack">
          {!done && !codeOk && (
            <div className="task">
              <span className="task-label">做法</span>
              <p>3 个标签各改一次：直接改框里的 title 和 description，pricing 要补上 description。</p>
            </div>
          )}
          <div className="tabs" role="tablist">
            {PAGES.map((p) => {
              const r = checked?.[p.id];
              const cls = done || codeOk ? "ok" : r ? (r.problem ? "bad" : "ok") : "";
              return <button key={p.id} type="button" role="tab" aria-selected={tab === p.id} className={cls} onClick={() => setTab(p.id)}>{p.id}</button>;
            })}
          </div>
          <textarea className={`head-editor${current?.problem ? " missed" : ""}`} value={heads[tab]} onChange={(event) => edit(event.target.value)} readOnly={done} spellCheck={false} aria-label={`${tab} 的 head`} />
          <p className="page-facts"><b>主词</b> {MAIN[tab]}　<b>正文里有</b> {tab === "guide-1.html" ? "每周 3 次以上每 3 个月、偶尔骑每 6 个月、每年全面保养" : tab === "pricing.html" ? "常规 $89 约 60 分钟、全面 $169 约 2.5 小时、刹车每个 $25、零件另算" : "碟刹和圈刹、换刹车片、处理异响，还有补胎、变速、调圈、电动车机械部分"}</p>
          <div className="check-row">
            <button type="button" className="run-btn" onClick={check} disabled={done || codeOk}>检查</button>
            {note && <p className={`verdict ${note.tone}`}>{note.text}</p>}
          </div>
        </div>
        <div className="stack">
          <span className="task-label">搜索结果大概的样子（{tab}）</span>
          <Serp id={tab} title={live.title || page.title} description={live.description || null} />
          {!codeOk && !done && (
            <ul className="rules-list compact">
              {["主词在标题前半截", "数字都能在正文里找到", "不写最好、专业、全城、最低这类词", "3 页标题互不相同"].map((r, i) => <li key={r}><span className="mark">{i + 1}</span><span>{r}</span></li>)}
            </ul>
          )}
          {codeOk && !done && (
            <div className="task">
              <span className="task-label">改到你的练习网站上，打开“查看网页源代码”</span>
              <p>看到新标题和新描述了吗？</p>
              <div className="live-row">
                <button type="button" className="run-btn" onClick={() => submit("correct")}>看到了</button>
                <button type="button" className="not-yet" onClick={() => submit("wrong:not-live")}>还没看到</button>
              </div>
            </div>
          )}
          {done && (
            <>
              <CopyBox label="① 对照表（写改前、改后和上线日期）" text={STARTER} lines />
              <CopyBox label="② 把 3 页的 head 发给 AI 检查格式" text={ASK} lines />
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
    <Frame slideId="pitfalls" eyebrow="讲解 · 改标题时" title="三个常见错" tone="night">
      <div className="pitfalls">
        <article className={`pit tone-sunshine${shown(0) ? " on" : ""}${active === 0 ? " active" : ""}`}>
          <span className="pit-big">同一套句式</span>
          <p>3 个描述只换了个关键词。换个页面还能用的话，就不够具体</p>
          <span className="pit-chip">每页只写自己的内容和数字</span>
        </article>
        <article className={`pit tone-sky${shown(1) ? " on" : ""}${active === 1 ? " active" : ""}`}>
          <span className="pit-big">太长、主词靠后</span>
          <p>一串词堆在一起，或者主词排在后面。放不下就删品牌名，别删主词</p>
        </article>
        <article className={`pit tone-mint${shown(2) ? " on" : ""}${active === 2 ? " active" : ""}`}>
          <span className="pit-big">两天就下结论</span>
          <p>Google 要几天才读到，还可能改写标题和摘要。第 26 天用同样长的前后两段时间来比</p>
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
          <div className="shot-wrap"><div className="shot"><BeforeAfterCard /></div></div>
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
