import { type CSSProperties, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverFan, Say, Steps } from "./play";

/** Lets the local click-through check find right and wrong answers; nothing is added to a build. */
const qa = (ok: boolean) => (import.meta.env.DEV ? { "data-a": ok ? "1" : "0" } : {});

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 29 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["归因", "线索词", "隔两天", "改期"].map((text) => ({ text }))}><CoverFan items={["重听三十天", "补两件事"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">同样的分数<br />两种补法</h1>
        <p className="lead cover-in">谁进步得更多？<br />先选，再想为什么</p>
        <p className={`cover-take ${lift(step, 3)}`}>今天带走：一份<b>补强计划</b></p>
      </div>
    </Frame>
  );
}

/* 药方：四种毛病，四瓶药，配对了才亮；每种毛病讲两段，第二段讲“怎么知道补好了” */
const SYM = [
  { n: "不知道", sign: "题里的东西，没学过，或者没动手做过", rx: "回那一天，把动手练习做完", why: "光看不做，下次还是不知道", done: "合上笔记，同一批错题再做一遍，每个选项错在哪都说得出", c: "coral" },
  { n: "知道但判断错", sign: "概念都懂，选的时候偏了", rx: "重读错题，圈出线索词", why: "“只在本机”“没有例外”，这些词就是答案", done: "换一组新题，漏圈的词变少了", c: "sky" },
  { n: "读题失误", sign: "漏看了一句，或者看反了", rx: "每题先读最后一句", why: "先知道它在问什么，再读场景", done: "做题时成了习惯，“看反了”的错题少了", c: "mint" },
  { n: "时间不够", sign: "最后十几题，是蒙的", rx: "三分钟就标记，走", why: "想不通的先放着，回头还有时间", done: "做到最后还剩时间，回头看标记的题", c: "sunshine" }
];
const BOTTLES = [2, 0, 3, 1];

function CureSlide() {
  const step = useStep("cure");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  const [got, setGot] = useState<number[]>([]);
  const [miss, setMiss] = useState<{ b: number; n: number } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const solved = (i: number) => got.includes(i) || (isClassroom && step >= 2 * i + 1);
  const firstOpen = SYM.findIndex((_, i) => !solved(i));
  const at = own ?? (isClassroom ? Math.max(0, Math.min(Math.floor((step - 1) / 2), 3)) : Math.max(0, firstOpen));
  const all = SYM.every((_, i) => solved(i));
  const okOn = solved(at) && (!isClassroom || own !== null || got.includes(at) || step >= 2 * at + 2);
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
        {solved(at)
          ? <div className="rx-txt"><b>{SYM[at].rx}</b><span>{SYM[at].why}</span><em className={okOn ? "on" : ""}>补好的标志：{SYM[at].done}</em></div>
          : <b className="rx-wait">给“{SYM[at].n}”选一瓶药</b>}
      </div>
      <div className="bottles">{BOTTLES.map((k) => (
        <button key={`${k}-${miss?.b === k ? miss.n : 0}`} type="button" {...qa(k === at)} className={`bottle ${solved(k) ? "lit" : ""} ${miss?.b === k ? "no" : ""}`} onClick={() => brew(k)}>{SYM[k].rx}</button>
      ))}</div>
      <Say>{all ? "四种毛病，四瓶药，一瓶不乱" : solved(at) ? "配对了。点上面别的毛病，接着配" : miss ? "这瓶不对症，再看看这种毛病的样子" : "点一瓶药，放到这张药方上"}</Say>
    </Frame>
  );
}

/* 线索词抢答：三组，每句一个英文线索，三选一；老师讲到第几句，页面就停在第几句 */
type Round = { q: string; opts: string[]; ok: number; tag: string; note: string };

function Rounds({ slideId, eyebrow, title, rounds, light, zh, endWord }: {
  slideId: string; eyebrow: string; title: string; rounds: Round[]; light?: boolean; zh?: boolean; endWord: (score: number, n: number) => string;
}) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const n = rounds.length;
  const [own, setOwn] = useState<{ at: number; res: number[] } | null>(null);
  const k = Math.min(step, n);
  const taught = k <= 0 ? { at: 0, res: [] as number[] } : { at: k - 1, res: rounds.slice(0, k).map((r) => r.ok) };
  const { at, res } = own ?? (isClassroom && Number.isFinite(step) ? taught : { at: 0, res: [] as number[] });
  const right = res.map((p, i) => p === rounds[i].ok);
  const streak = (() => { let c = 0; for (let i = right.length - 1; i >= 0 && right[i]; i--) c++; return c; })();
  const best = right.reduce((m, ok, i) => { let c = 0; for (let j = i; j >= 0 && right[j]; j--) c++; return ok ? Math.max(m, c) : m; }, 0);
  const done = at >= n;
  const c = rounds[Math.min(at, n - 1)];
  const answered = res.length > at;
  const score = right.filter(Boolean).length;
  const slipped = rounds.filter((_, i) => res[i] !== undefined && !right[i]);
  return (
    <Frame slideId={slideId} eyebrow={eyebrow} title={title} tone={light ? "canvas" : "night"} compact>
      <div className={`rounds-wrap ${light ? "lt" : ""}`}>
        <div className="rounds">
          {rounds.map((x, i) => <i key={x.q} className={i < res.length ? (right[i] ? "ok" : "miss") : i === at ? "now" : ""} />)}
          <span className={`combo ${streak >= 2 ? "hot" : ""}`} style={{ "--s": Math.min(streak, 6) } as CSSProperties}>连击 ×{streak}</span>
        </div>
        {done ? (
          <div className="clue-end">
            <p className="clue-score"><b>{score}</b> / {n}<small>最长连击 ×{best}</small></p>
            <p className="clue-word">{endWord(score, n)}</p>
            {slipped.length > 0 && <p className="clue-days">{slipped.map((x) => <span key={x.q}>{x.tag}</span>)}</p>}
            <button type="button" className="big-btn run-btn" onClick={() => setOwn({ at: 0, res: [] })}>再抢一遍</button>
          </div>
        ) : (
          <>
            <div className={`clue-card ${zh ? "zh" : ""}`} key={at}><b>{c.q}</b></div>
            <div className="picks3">{c.opts.map((o, i) => (
              <button key={o} type="button" {...qa(i === c.ok)} disabled={answered}
                className={answered ? (i === c.ok ? "right" : i === res[at] ? "wrong" : "dim") : ""}
                onClick={() => setOwn({ at, res: [...res, i] })}>{o}</button>
            ))}</div>
            <div className="row clue-foot">
              <Say>{answered ? `${c.note}（${c.tag}）` : at === 0 ? "抢一个，答错不扣分" : "下一句来了"}</Say>
              {answered && <button type="button" className="big-btn run-btn" onClick={() => setOwn({ at: at + 1, res })}>{at === n - 1 ? "看结果" : "下一句"}</button>}
            </div>
          </>
        )}
      </div>
    </Frame>
  );
}

const clueEnd = (score: number, n: number) => (score >= n - 1 ? "线索词，你已经看得很准了。" : score >= n / 2 ? "不错。漏掉的几句，今晚翻翻对应的那几天。" : "没关系，这正好告诉你今晚该翻哪几天。");

const CLUES_REQ: Round[] = [
  { q: "HTTP 200, but the answer is cut off.", opts: ["看 stop_reason", "把请求重发一遍", "换成流式输出"], ok: 0, tag: "第 4 天", note: "200 不等于说完了，终止原因看 stop_reason" },
  { q: "The UI says done, but the text is cut.", opts: ["以第一个内容块结束为准", "等到 message_stop 才算完", "用 HTTP 200 判断"], ok: 1, tag: "第 9 天", note: "真正的结尾是 message_stop，stop_reason 在 message_delta 里" },
  { q: "Nobody waits, and 429 keeps coming.", opts: ["把超时调得更长", "换成最大的模型", "用 Batch API，批处理"], ok: 2, tag: "第 10 天", note: "没人等结果，又在限流：批处理" },
  { q: "Every retry returns 400 again.", opts: ["别重试，改请求", "换个更长的退避", "多重试几次"], ok: 0, tag: "第 10 天", note: "400 是请求本身有问题，重发没用" }
];
const CLUES_CFG: Round[] = [
  { q: "Works on my laptop, fails in CI.", opts: ["升级模型版本", "查哪一层配置没带上", "加大上下文窗口"], ok: 1, tag: "第 12 天", note: "本机好、CI 不行，查是哪一层的配置没生效" },
  { q: "Same code, but behavior changed.", opts: ["把 temperature 调到 0", "把 prompt 推倒重写", "锁定具体模型 ID"], ok: 2, tag: "第 12、14 天", note: "代码没动、行为变了，先查模型是怎么指定的" },
  { q: "cache_read_input_tokens is always 0.", opts: ["把 max_tokens 调大", "前缀里有会变的东西", "多发几个预热请求"], ok: 1, tag: "第 15 天", note: "每次都变的内容在前缀里，缓存永远对不上" },
  { q: "After 20 turns, it ignores early rules.", opts: ["先裁旧内容，再压缩", "把所有规则再写一遍", "换一个更小的模型"], ok: 0, tag: "第 16 天", note: "对话太长：先裁旧的工具结果，不够再压缩" }
];
const CLUES_CTL: Round[] = [
  { q: "Schema passes, but the total is wrong.", opts: ["换一个更严的 schema", "代码里加业务校验", "把 temperature 调到 0"], ok: 1, tag: "第 18 天", note: "schema 只管形状，金额对不对靠业务校验" },
  { q: "It cites a clause the document lacks.", opts: ["把 temperature 调高", "多给它一些范例", "先查文档进没进请求"], ok: 2, tag: "第 19、27 天", note: "编造先查文档，再让它引原文、允许说“没有”" },
  { q: "Two similar tools, the wrong one wins.", opts: ["改写工具描述", "只留其中一个参数", "把工具顺序调一下"], ok: 0, tag: "第 20 天", note: "选错工具，多半是描述太像，写清什么时候用" },
  { q: "Many teams share one tool server.", opts: ["每人本机跑 stdio", "MCP over HTTP", "把代码复制给各团队"], ok: 1, tag: "第 21 天", note: "多团队共用，要远程服务，走 HTTP" },
  { q: "It must happen every time, no exceptions.", opts: ["在 prompt 里再强调一遍", "多给它一个范例", "写成 hook，由程序执行"], ok: 2, tag: "第 8、25 天", note: "必须每次都做的事，不靠 prompt，交给 hook" },
  { q: "The API key sits in the browser bundle.", opts: ["把 key 混淆一下", "走服务端代理，key 放服务端", "限制每分钟请求数"], ok: 1, tag: "第 23 天", note: "key 不进浏览器，前端走你自己的服务端" },
  { q: "In CI, nobody is there to approve.", opts: ["最小允许清单，其余拒绝", "放开全部权限", "让它每次都询问"], ok: 0, tag: "第 24 天", note: "CI 没人确认：只允许要用的几条，其余拒绝" },
  { q: "The judge score rose; people say worse.", opts: ["再多跑几遍取平均", "拿人工标签校准评审", "换一个更大的评审模型"], ok: 1, tag: "第 26 天", note: "分数涨、人觉得差：评审没对上人，要校准" }
];

const ClueReqSlide = () => <Rounds slideId="clue1" eyebrow="线索词 · 第一组" title="请求和响应" rounds={CLUES_REQ} endWord={clueEnd} />;
const ClueCfgSlide = () => <Rounds slideId="clue2" eyebrow="线索词 · 第二组" title="配置和版本" light rounds={CLUES_CFG} endWord={clueEnd} />;
const ClueCtlSlide = () => <Rounds slideId="clue3" eyebrow="线索词 · 第三组" title="设计和控制" rounds={CLUES_CTL} endWord={clueEnd} />;

/* 圈线索：一道英文长题，只有两处真线索；讲到哪个选项，就划掉或点亮哪个 */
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
  const marked = (i: number) => (own ? done : isClassroom && step >= 4 + i);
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
          <ol className={`optlist ${done ? "shown" : ""}`}>{OPTS.map((o, i) => <li key={o.en} className={marked(i) ? (o.ok ? "yes" : "no") : ""}><b>{"ABCD"[i]}</b>{o.en}</li>)}</ol>
        </div>
      </div>
    </Frame>
  );
}

/* 两个都像对的：三问，一问划掉一个 */
const PAIR_EN = "Support replies sometimes quote a refund window that is not in the policy file, even though the file is in every request. The fix must ship today, on the same model, with one model call per reply. What should the team do first?";
const PAIR_OPTS = [
  { en: "Tell Claude it may answer that the policy does not say, and ask it to quote the matching sentence first.", out: -1, tag: "" },
  { en: "Add a second model call that checks every reply against the policy file before it is sent.", out: 0, tag: "症状" },
  { en: "Switch to a larger model and keep the prompt as it is.", out: 1, tag: "违反限制" },
  { en: "Build a 200-question test set from past tickets and track the invention rate every week.", out: 2, tag: "不是第一步" }
];
const TESTS = ["修的是原因，还是症状？", "有没有违反题干的限制？", "问的是第一步，还是长期？"];

function PairSlide() {
  const step = useStep("pair");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[] | null>(null);
  const taught = isClassroom && Number.isFinite(step) ? [0, 1, 2].slice(0, Math.max(0, Math.min(step - 1, 3))) : [];
  const used = own ?? taught;
  const left = PAIR_OPTS.filter((o) => o.out < 0 || !used.includes(o.out)).length;
  return (
    <Frame slideId="pair" eyebrow="两个选项都说得通的时候" title="三问，划掉三个" compact>
      <p className="pair-stem">{PAIR_EN}</p>
      <div className="pair-tests">{TESTS.map((t, i) => (
        <button key={t} type="button" aria-pressed={used.includes(i)} className={`step-btn ${used.includes(i) ? "on" : ""}`} onClick={() => setOwn(used.includes(i) ? used : [...used, i])}><i>{i + 1}</i>{t}</button>
      ))}</div>
      <div className="pair-opts">{PAIR_OPTS.map((o, i) => {
        const out = o.out >= 0 && used.includes(o.out);
        return <div key={o.en} className={`pair-opt ${out ? "out" : ""} ${left === 1 && !out ? "win" : ""}`}><b>{"ABCD"[i]}</b><span>{o.en}</span>{out && <em>{o.tag}</em>}</div>;
      })}</div>
      <Say>{left === 1 ? "三问问完，只剩一个，它修原因、守限制、能今天做" : used.length ? "点下一问，看哪个选项被划掉" : "每个选项都说得出理由，点一问试试"}</Say>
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
    if (d === 35) return <div className="plan-exam"><b>考试</b><span>等模考 B 之后再定</span></div>;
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

/* 什么时候该改期：四种情况，点开看结论 */
const CASES = [
  { sit: "模考 A 没有想象中好，模考 B 还没做", tag: "先别改", why: "一次分数说明不了什么，先做完模考 B", c: "mint" },
  { sit: "两次模考，域 2 和域 1 都还在一半上下", tag: "改期", why: "两个大权重域都不稳，往后挪几天补", c: "coral" },
  { sit: "两次都稳，没有域塌掉，时间有富余", tag: "照原定去考", why: "再拖下去，多半只是越学越慌", c: "sky" },
  { sit: "线上监考，考前半小时才想改期", tag: "来不及", why: "线上最晚考前 1 小时，考场 48 小时", c: "sunshine" }
];

function PostponeSlide() {
  const step = useStep("postpone");
  const { isClassroom } = useLesson();
  const taught = isClassroom && Number.isFinite(step) ? CASES.map((_, i) => i).filter((i) => step >= i + 1) : [];
  const [own, setOwn] = useState<number[] | null>(null);
  const open = own ?? taught;
  const clock = open.includes(3) || (isClassroom && step >= 4);
  return (
    <Frame slideId="postpone" eyebrow="点开每一种，看该不该改期" title="什么时候该改期" compact>
      <div className="cases">{CASES.map((x, i) => {
        const on = open.includes(i);
        return (
          <button key={x.sit} type="button" className={`pcase ${on ? `on g-${x.c}` : ""}`} onClick={() => setOwn(on ? open : [...open, i])}>
            <span className="pcase-sit">{x.sit}</span>
            {on ? <><b>{x.tag}</b><span className="pcase-why">{x.why}</span></> : <i>点开看</i>}
          </button>
        );
      })}</div>
      <div className={`clocks ${clock ? "lit" : ""}`}>
        <p><small>线上监考</small><b>最晚考前 1 小时</b></p>
        <p><small>去考场</small><b>最晚考前 48 小时</b></p>
      </div>
      <Say>{open.length >= 4 ? "改不改，看两次模考稳不稳，不看某一次的分数" : "点一种情况，看它该怎么办"}</Say>
    </Frame>
  );
}

/* 现象配错误：看到的现象，是哪个错误做法造成的 */
const MISTAKES = ["所有域平均复习", "模考 A 后隔天就做 B", "判断错的域又去重学"];
const TRAPS: Round[] = [
  { q: "复习一周，每个域都翻了一遍，域 2 的错题几乎原样又错了一次", opts: MISTAKES, ok: 0, tag: "时间要给丢分最多的两个域", note: "时间摊给了八个域，丢分最多的那个没分到力气" },
  { q: "模考 B 分数涨了不少，换一套没见过的题，又掉回去了", opts: MISTAKES, ok: 1, tag: "隔两天以上", note: "题目还热着，测到的是记性，不是水平" },
  { q: "把判断错的域重听了三天课，归因那一栏还是“知道但判断错”", opts: MISTAKES, ok: 2, tag: "圈线索词，换组新题练", note: "缺的是读题，不是知识，药配错了" }
];
const trapsEnd = (score: number, n: number) => (score === n ? "三个现象，你都认得出来。" : "再看一遍，错的那一个，对应的是哪种药？");

const DOMAIN_ASK = "丢分最多的两个域是哪两个？";
const practice = (
  <Steps key="practice" practiceId="two-domains" title="你的补强计划" file="CCDV-F Day 29 · 补强计划"
    teacher={["域 6 和域 2", "域 6 不知道：回那一天，把动手练习做完；域 2 照同样的办法", "第 31 天，和模考 A 隔了两天", "两次模考都不稳，域 2 还在一半上下", "今天重听第 18、19 天；明天域 2 圈线索词；后天做模考 B"]}
    foot="念给自己听一遍"
    steps={[
      { kind: "write", label: "我的两个域", ask: DOMAIN_ASK, like: "比如：域 6 和域 2", hint: "写上域的编号，两个", min: 3 },
      { kind: "pick", label: "毛病和药", ask: "丢分最多的那个域，主要是哪种毛病？配哪瓶药？另一个域照同样的办法", hint: "看你复盘表上归因那一栏", options: [{ text: "不知道：回那一天，把练习做完" }, { text: "判断错：重读错题，圈线索词" }, { text: "读题失误：每题先读最后一句" }, { text: "时间不够：三分钟就标记，走" }] },
      { kind: "pick", label: "模考 B", ask: "模考 A 在第 28 天，模考 B 放哪天？", outcome: "wrong:gap", hint: "中间至少隔两天", options: [{ text: "第 29 天，趁热打铁", ok: false }, { text: "第 30 天，隔一天", ok: false }, { text: "第 31 天，中间隔两天", ok: true }] },
      { kind: "pick", label: "什么时候改期", ask: "什么情况下，该把考试往后改几天？", outcome: "wrong:date", hint: "想想哪个信号才算数", options: [{ text: "模考 A 考得不如想的好，模考 B 还没做", ok: false }, { text: "两次都不稳，域 2 还在一半上下", ok: true }, { text: "两次都稳，各个域都没有塌", ok: false }] },
      { kind: "write", label: "接下来三天", ask: "日历上，今天、明天、后天，每天做什么？", like: "比如：今天重听第 18、19 天；明天域 2 圈线索词；后天模考 B", hint: "每天写一件事，做什么，做到哪", min: 12 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["按归因补", "圈线索词", "隔两天"]} links={[
    { name: "Quiz on tool use with Claude", from: "Claude Academy", note: "5 分钟", url: "https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-tool-use-with-claude" },
    { name: "Quiz on features of Claude", from: "Claude Academy", note: "5 分钟", url: "https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-features-of-claude" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <CureSlide key="cure" />, <ClueReqSlide key="clue1" />, <ClueCfgSlide key="clue2" />, <ClueCtlSlide key="clue3" />, <CircleSlide key="circle" />, <PairSlide key="pair" />,
  <GapSlide key="gap" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, <PostponeSlide key="postpone" />, practice,
  <Rounds key="traps" slideId="traps" eyebrow="认一认，错在哪" title="现象配错误" zh rounds={TRAPS} endWord={trapsEnd} />,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
