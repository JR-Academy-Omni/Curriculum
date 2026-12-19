import { type CSSProperties, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverFan, Say, Steps, Verdicts } from "./play";

/** Lets the local click-through check find right and wrong answers; nothing is added to a build. */
const qa = (ok: boolean) => (import.meta.env.DEV ? { "data-a": ok ? "1" : "0" } : {});

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 29 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["归因", "线索词", "隔两天", "改期"].map((text) => ({ text }))}><CoverFan items={["域 6", "域 2", "模考 B"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">别从头<br />再学一遍</h1>
        <p className="lead cover-in">复盘表在手，<br />只补最弱的两个域</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一份<b>补强计划</b></p>
      </div>
    </Frame>
  );
}

/* 药方：四种毛病，四瓶药，配对了才亮 */
const SYM = [
  { n: "不知道", sign: "题里的东西，你没学过，或者没动手做过", rx: "回那一天，把动手练习做完", why: "光看不做，下次还是不知道", c: "coral" },
  { n: "知道但判断错", sign: "概念你都懂，选的时候偏了", rx: "重读错题，圈出线索词", why: "“只在本机”“没有例外”，这些词就是答案", c: "sky" },
  { n: "读题失误", sign: "漏看了一句，或者看反了", rx: "每题先读最后一句", why: "先知道它在问什么，再读场景", c: "mint" },
  { n: "时间不够", sign: "最后十几题，是蒙的", rx: "三分钟就标记，走", why: "想不通的先放着，回头还有时间", c: "sunshine" }
];
const BOTTLES = [2, 0, 3, 1];

function CureSlide() {
  const step = useStep("cure");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [got, setGot] = useState<number[]>([]);
  const [miss, setMiss] = useState<{ b: number; n: number } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = isClassroom ? step : -1;
  const at = own ?? Math.max(0, Math.min(taught - 1, 3));
  const solved = (i: number) => got.includes(i) || taught >= i + 1;
  const all = SYM.every((_, i) => solved(i));
  const brew = (k: number) => {
    if (solved(at)) return;
    if (k === at) { setGot((g) => [...g, at]); setMiss(null); } else setMiss((m) => ({ b: k, n: (m?.n ?? 0) + 1 }));
  };
  return (
    <Frame slideId="cure" eyebrow="四种毛病，四张药方" title="不同的病，不同的药" compact>
      <div className="syms">{SYM.map((x, i) => (
        <button key={x.n} type="button" className={`sym g-${x.c} ${i === at ? "on" : ""} ${solved(i) ? "done" : ""}`} onClick={() => { setOwn(i); setMiss(null); }}><b>{x.n}</b><span>{x.sign}</span></button>
      ))}</div>
      <div className={`rx ${solved(at) ? "open" : ""}`} key={`${at}-${solved(at)}`}>
        <i>药方</i>
        {solved(at) ? <><b>{SYM[at].rx}</b><span>{SYM[at].why}</span></> : <b className="rx-wait">给“{SYM[at].n}”选一瓶药</b>}
      </div>
      <div className="bottles">{BOTTLES.map((k) => (
        <button key={`${k}-${miss?.b === k ? miss.n : 0}`} type="button" {...qa(k === at)} className={`bottle ${solved(k) ? "lit" : ""} ${miss?.b === k ? "no" : ""}`} onClick={() => brew(k)}>{SYM[k].rx}</button>
      ))}</div>
      <Say>{all ? "四种毛病，四瓶药，一瓶不乱" : solved(at) ? "配对了。点上面别的毛病，接着配" : miss ? "这瓶不对症，再看看这种毛病的样子" : "点一瓶药，放到这张药方上"}</Say>
    </Frame>
  );
}

/* 线索词抢答：八句英文线索，三选一，连对有连击 */
const CLUES = [
  { en: "Nobody is waiting for the result, and we keep hitting 429.", opts: ["用 Batch API，批处理", "把超时调得更长", "换成最大的模型"], ok: 0, day: 10, note: "没人等结果，又在限流：批处理" },
  { en: "cache_read is zero.", opts: ["把 max_tokens 调大", "前缀里有会变的东西", "多发几个预热请求"], ok: 1, day: 15, note: "每次都变的内容在前缀里，缓存永远对不上" },
  { en: "It must happen every time, no exceptions.", opts: ["在 prompt 里再强调一遍", "多给它一个范例", "写成 hook，由程序执行"], ok: 2, day: 8, note: "必须每次都做的事，不靠 prompt，交给 hook" },
  { en: "HTTP 200, but the answer is cut off.", opts: ["看 stop_reason", "把请求重发一遍", "换成流式输出"], ok: 0, day: 4, note: "200 不等于说完了，终止原因看 stop_reason" },
  { en: "Works on my laptop, fails in CI.", opts: ["升级模型版本", "配置层级：哪一层没带上", "加大上下文窗口"], ok: 1, day: 12, note: "本机好、CI 不行，查是哪一层的配置没生效" },
  { en: "It passes the schema, but the amount is wrong.", opts: ["换一个更严的 schema 写法", "代码里加业务校验", "把 temperature 调到 0"], ok: 1, day: 18, note: "schema 只管形状，金额对不对要靠业务校验" },
  { en: "Another user's data appeared in my answer.", opts: ["把 temperature 调到 0", "清一下缓存", "会话隔离：每人一份上下文"], ok: 2, day: 11, note: "别人的数据跑进来，先查会话有没有隔离" },
  { en: "The API key is in the browser bundle.", opts: ["把 key 混淆一下", "走服务端代理，key 放服务端", "限制每分钟请求数"], ok: 1, day: 23, note: "key 不进浏览器，放服务端，前端走代理" }
];

function ClueSlide() {
  const step = useStep("clue");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ at: number; res: number[] } | null>(null);
  const first = CLUES[0].ok;
  const taught = step <= 0 ? { at: 0, res: [] as number[] } : step === 1 ? { at: 0, res: [first] } : { at: 1, res: [first] };
  const { at, res } = own ?? (isClassroom && Number.isFinite(step) ? taught : { at: 0, res: [] as number[] });
  const right = res.map((p, i) => p === CLUES[i].ok);
  const streak = (() => { let n = 0; for (let i = right.length - 1; i >= 0 && right[i]; i--) n++; return n; })();
  const best = right.reduce((m, ok, i) => { let n = 0; for (let j = i; j >= 0 && right[j]; j--) n++; return ok ? Math.max(m, n) : m; }, 0);
  const done = at >= CLUES.length;
  const c = CLUES[Math.min(at, CLUES.length - 1)];
  const answered = res.length > at;
  const score = right.filter(Boolean).length;
  const slipped = CLUES.filter((_, i) => res[i] !== undefined && !right[i]);
  return (
    <Frame slideId="clue" eyebrow="一句线索，一盏灯" title="看到它，你想到什么？" tone="night" compact>
      <div className="rounds">
        {CLUES.map((x, i) => <i key={x.en} className={i < res.length ? (right[i] ? "ok" : "miss") : i === at ? "now" : ""} />)}
        <span className={`combo ${streak >= 2 ? "hot" : ""}`} style={{ "--s": Math.min(streak, 6) } as CSSProperties}>连击 ×{streak}</span>
      </div>
      {done ? (
        <div className="clue-end">
          <p className="clue-score"><b>{score}</b> / {CLUES.length}<small>最长连击 ×{best}</small></p>
          <p className="clue-word">{score >= 7 ? "线索词，你已经看得很准了。" : score >= 4 ? "不错。漏掉的几句，今晚翻翻对应的那几天。" : "没关系，这正好告诉你今晚该翻哪几天。"}</p>
          {slipped.length > 0 && <p className="clue-days">{slipped.map((x) => <span key={x.en}>第 {x.day} 天</span>)}</p>}
          <button type="button" className="big-btn run-btn" onClick={() => setOwn({ at: 0, res: [] })}>再抢一遍</button>
        </div>
      ) : (
        <>
          <div className="clue-card" key={at}><b>{c.en}</b></div>
          <div className="picks3">{c.opts.map((o, i) => (
            <button key={o} type="button" {...qa(i === c.ok)} disabled={answered}
              className={answered ? (i === c.ok ? "right" : i === res[at] ? "wrong" : "dim") : ""}
              onClick={() => setOwn({ at, res: [...res, i] })}>{o}</button>
          ))}</div>
          <div className="row clue-foot">
            <Say>{answered ? `${c.note}（第 ${c.day} 天）` : at === 0 ? "抢一个，答错不扣分" : "下一句来了"}</Say>
            {answered && <button type="button" className="big-btn run-btn" onClick={() => setOwn({ at: at + 1, res })}>{at === CLUES.length - 1 ? "看结果" : "下一句"}</button>}
          </div>
        </>
      )}
    </Frame>
  );
}

/* 圈线索：一道英文长题，只有两处真线索 */
type Bit = { t: string } | { id: string; t: string; hit?: boolean; note: string };
const BITS: Bit[] = [
  { t: "A support service turned on " }, { id: "on", t: "prompt caching", note: "它开了缓存，可这没说哪里出了错" }, { t: " to cut its bill. " },
  { id: "cost", t: "Costs did not drop.", note: "成本没降是结果，不是原因" }, { t: " Every response shows " },
  { id: "cache", t: "cache_read_input_tokens: 0.", hit: true, note: "对。缓存一次都没读到" }, { t: " " },
  { id: "week", t: "Last week,", note: "只是个时间，帮不上选择" }, { t: " a developer added " },
  { id: "idl", t: "a unique request ID", hit: true, note: "对。每次都不同的东西放在了最前面" }, { t: " as the first line of the system prompt. " },
  { id: "same", t: "The model has not changed.", note: "没换模型，它不能告诉你该改哪里" }, { t: " What should the team do?" }
];
const OPTS = [
  { en: "Run a few warm-up requests first.", ok: false }, { en: "Increase max_tokens.", ok: false },
  { en: "Move the request ID out of the cached prefix.", ok: true }, { en: "Add more cache breakpoints.", ok: false }
];

function CircleSlide() {
  const step = useStep("circle");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ hits: string[]; say: string } | null>(null);
  const order = ["cache", "idl"];
  const { hits, say } = own ?? { hits: isClassroom ? order.slice(0, Math.min(step, 2)) : [], say: "" };
  const done = hits.length === 2;
  const tap = (b: { id: string; hit?: boolean; note: string }) => {
    if (hits.includes(b.id)) return;
    setOwn({ hits: b.hit ? [...hits, b.id] : hits, say: b.note });
  };
  return (
    <Frame slideId="circle" eyebrow="先圈线索词，再看选项" title="哪两处，在替你选答案？" compact>
      <div className="split wide-l circle-grid">
        <div className="col">
          <p className="passage">{BITS.map((b, i) => "id" in b
            ? <button key={b.id} type="button" {...qa(Boolean(b.hit))} className={`chip ${hits.includes(b.id) ? "hit" : own?.say === b.note ? "miss" : ""}`} onClick={() => tap(b)}>{b.t}</button>
            : <span key={i}>{b.t}</span>)}</p>
          <Say>{done ? "两处圈到了，答案自己就出来了" : say || "点一下发亮的片段，看它算不算线索"}</Say>
        </div>
        <div className="ledger">
          <div className="slots">{[0, 1].map((i) => <i key={i} className={hits[i] ? "got" : ""}>{hits[i] ? "✓" : i + 1}</i>)}<span>圈到 {hits.length} / 2</span></div>
          <ol className={`optlist ${done ? "shown" : ""}`}>{OPTS.map((o, i) => <li key={o.en} className={done ? (o.ok ? "yes" : "no") : ""}><b>{"ABCD"[i]}</b>{o.en}</li>)}</ol>
        </div>
      </div>
    </Frame>
  );
}

/* 日期轴：模考 B 放在哪天，“记得答案”那段有多长 */
const DAYS = [28, 29, 30, 31, 32];
const REAL: Record<number, number> = { 29: 50, 30: 70, 31: 88 };

function GapSlide() {
  const step = useStep("gap");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const b = own ?? (isClassroom ? [29, 29, 30, 31, 31][Math.min(step, 4)] : 29);
  const between = b - 28 - 1;
  return (
    <Frame slideId="gap" eyebrow="点一天，把模考 B 放上去" title="模考 B，放哪天？" tone="night" compact>
      <div className="axis">{DAYS.map((d) => {
        const pick = d >= 29 && d <= 31;
        return (
          <button key={d} type="button" disabled={!pick} {...(pick ? qa(d === 31) : {})} className={`day ${d === 28 ? "a" : ""} ${d === b ? "b" : ""} ${d > 28 && d < b ? "gapday" : ""}`} onClick={() => setOwn(d)}>
            <small>第 {d} 天</small>
            <b>{d === 28 ? "模考 A" : d === b ? "模考 B" : d > 28 && d < b ? "补强" : pick ? "·" : "…"}</b>
          </button>
        );
      })}</div>
      <p className="gap-count">中间隔了 <b>{between}</b> 天</p>
      <div className="score" aria-label="模考 B 的分数里，真会的和记得答案的各占多少">
        <i className="real" style={{ width: `${REAL[b]}%` }}>真会的</i>
        <i className="memo" style={{ width: `${100 - REAL[b]}%` }}>{100 - REAL[b] >= 30 ? "记得答案的" : "记得的"}</i>
      </div>
      <Say>{b === 29 ? "隔得太近：黄色这一段，是脑子里还热着的答案" : b === 30 ? "隔了一天：黄色短了一点，还是不少" : "隔了两天：黄色只剩一小段，绿色才是真本事"}</Say>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="只有一个晚上" compact>
      <ExamQuestion practiceId="same-set"
        en="Domain 6 is your weakest area. Most of the questions you missed there are tagged “didn't know”, mostly on structured outputs and grounding. You have one evening before the next mock exam. What should you do with it?"
        zh="域 6 是你最弱的域。那里的错题大多归因“不知道”，集中在结构化输出和 grounding。离下一次模考只剩一个晚上，该怎么用？"
        options={[
          { en: "Take another full mock exam to see whether the score improves.", zh: "再做一整套模考，看分数有没有涨。", outcome: "wrong:mock" },
          { en: "Memorize the correct answers to the questions you missed.", zh: "把错题的正确答案背下来。", outcome: "wrong:reread" },
          { en: "Go back to the lessons on structured outputs and grounding and finish their hands-on exercises.", zh: "回到结构化输出和 grounding 的那几天，把动手练习做完。", outcome: "correct" },
          { en: "Review all eight domains evenly, since any of them can appear.", zh: "八个域平均看一遍，哪个都可能考。", outcome: "wrong:all" }
        ]} />
    </Frame>
  );
}

/* 排计划：一格一格放上去 */
const WEEK = [29, 30, 31, 32, 33, 34, 35];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const n = own ?? (isClassroom ? Math.min(step, 3) : 0);
  const cell = (d: number) => {
    const on = (k: number) => (n >= k ? "rise" : "pending");
    if (d === 29) return <div className={`plan g-coral ${on(1)}`}><b>补域 6</b><span>第 18、19 天，练习做完</span></div>;
    if (d === 30) return <div className={`plan g-sky ${on(2)}`}><b>域 2</b><span>错题圈线索词，再做一组</span></div>;
    if (d === 31) return <><div className={`plan g-plain ${on(3)}`}><b>歇半天</b><span>只看复盘表</span></div><div className={`plan g-sunshine ${on(3)}`}><b>模考 B</b><span>和 A 隔了两天</span></div></>;
    if (d === 35) return <div className="plan-exam"><b>考试</b><span>大约在这几天</span></div>;
    return <div className="plan-blank">{d === 33 ? "看模考 B 的结果，再排" : ""}</div>;
  };
  return (
    <Frame slideId="demo" eyebrow="丢分最多的是域 2 和域 6" title="一格一格，排上去" tone="night" compact>
      <div className="week">{WEEK.map((d) => <div key={d} className={`wday ${d === 35 ? "exam-day" : ""}`}><small>第 {d} 天</small>{cell(d)}</div>)}</div>
      <div className="row week-foot">
        <button type="button" className="big-btn run-btn" onClick={() => setOwn(n >= 3 ? 0 : n + 1)}>{n >= 3 ? "重新排" : "放一格"}</button>
        <Say>{n === 0 ? "一格都还空着" : n === 1 ? "先补不知道的域 6" : n === 2 ? "再处理判断错的域 2" : "休息半天，然后模考 B"}</Say>
      </div>
    </Frame>
  );
}

const DOMAIN_ASK = "丢分最多的两个域是哪两个？";
const practice = (
  <Steps key="practice" practiceId="two-domains" title="你的补强计划" file="CCDV-F Day 29 · 补强计划"
    teacher={["域 6 和域 2", "域 6 不知道：回那一天，把动手练习做完；域 2 照同样的办法", "第 31 天，和模考 A 隔了两天", "两次模考都不稳，域 2 还在一半上下", "重听第 18 天，把动手练习做完"]}
    foot="今晚就做第一件事"
    steps={[
      { kind: "write", label: "我的两个域", ask: DOMAIN_ASK, like: "比如：域 6 和域 2", hint: "写上域的编号，两个", min: 3 },
      { kind: "pick", label: "毛病和药", ask: "丢分最多的那个域，主要是哪种毛病？配哪瓶药？另一个域照同样的办法", hint: "看你复盘表上归因那一栏", options: [{ text: "不知道：回那一天，把练习做完" }, { text: "判断错：重读错题，圈线索词" }, { text: "读题失误：每题先读最后一句" }, { text: "时间不够：三分钟就标记，走" }] },
      { kind: "pick", label: "模考 B", ask: "模考 A 在第 28 天，模考 B 放哪天？", outcome: "wrong:gap", hint: "中间至少隔两天", options: [{ text: "第 29 天，趁热打铁", ok: false }, { text: "第 30 天，隔一天", ok: false }, { text: "第 31 天，中间隔两天", ok: true }] },
      { kind: "pick", label: "什么时候改期", ask: "什么情况下，该把考试往后改几天？", outcome: "wrong:date", hint: "想想哪个信号才算数", options: [{ text: "模考 A 考得不如想的好，模考 B 还没做", ok: false }, { text: "两次都不稳，域 2 还在一半上下", ok: true }, { text: "两次都稳，各个域都没有塌", ok: false }] },
      { kind: "write", label: "今晚第一件事", ask: "今晚要做的第一件事，写下来", like: "比如：重听第 18 天，把动手练习做完", hint: "写具体一点，做什么，做到哪", min: 6 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["按归因补", "圈线索词", "隔两天"]} links={[
    { name: "Quiz on tool use with Claude", from: "Claude Academy", note: "5 分钟", url: "https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-tool-use-with-claude" },
    { name: "Quiz on features of Claude", from: "Claude Academy", note: "5 分钟", url: "https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-features-of-claude" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <CureSlide key="cure" />, <ClueSlide key="clue" />, <CircleSlide key="circle" />, <GapSlide key="gap" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来判" title="行，还是不行？" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "所有域平均看一遍，最保险", ok: false, why: "时间要给丢分最多的两个域" },
      { say: "错题圈出线索词，再按域多做一组", ok: true, why: "判断错的题，缺的是读题，不是知识" },
      { say: "模考 A 做完，第二天就做模考 B", ok: false, why: "隔两天以上，不然你测的是记性" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
