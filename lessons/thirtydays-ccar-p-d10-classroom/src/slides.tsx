import { type CSSProperties, useEffect, useState } from "react";

import { CheckPage, Cover, Icon, Pills, QuizPage, Slide, WrapPage, useFocus } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 10 · 长时间运行的 agent. One slide per narration section, same ids and order.

const SPOT = [[58, 60, -8], [70, 48, 6], [46, 70, 12], [80, 64, -14], [34, 54, 4], [62, 34, -5], [24, 66, 9], [50, 46, -11], [76, 78, 7], [14, 50, -6], [40, 30, 14], [22, 34, 2], [30, 78, -10], [66, 72, 3], [18, 22, -3], [10, 70, 8]];
/** The desk: the rule you gave at the start, test logs piling up, and what has been tidied. */
const Desk = ({ logs, rule = "desk", book = false, sum = false }: { logs: number; rule?: "desk" | "wall"; book?: boolean; sum?: boolean }) => (
  <div className="desk10">
    <span className={`sticky ${rule}`}>别动配置目录</span>
    {SPOT.slice(0, logs).map(([x, y, r], i) => <i key={i} className="log10" style={{ left: `${x}%`, top: `${y}%`, rotate: `${r}deg` } as CSSProperties}>测试日志</i>)}
    {sum && <span className="sum10 pop">摘要：已迁登录、支付，正在做库存</span>}
    {book && <span className="book10 pop"><b>进度本</b>登录、支付已迁完<br />下一步：物流</span>}
  </div>
);

const WelcomeSlide = () => (
  <Cover title={<>第三小时，<br />它忘了</>} lead="下课的时候，你能给一个要跑几小时的 agent，写出一页管上下文的策略。" chips={["失忆的三层原因", "清、记、压"]}
    orbit={[{ text: "清" }, { text: "记" }, { text: "压" }, { text: "effort" }, { text: "黄条" }, { text: "进度本" }]}>
    <Desk logs={9} />
  </Cover>
);

/* ───────────── desk ───────────── */

function DeskSlide() {
  const step = useStep("desk");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const h = mine ?? (isClassroom ? [0, 3, 3][Math.min(step, 2)] : 0);
  return (
    <Frame slideId="desk" eyebrow="讲解 · 第一层、第二层" title="你交代的那张黄条呢？">
      <div className="two deskrow"><Desk logs={[0, 4, 10, 16][h]} /><div className="clock10"><p><b>{h}</b>小时</p><Slide label="让它一直干下去" min={0} max={3} value={h} onChange={setMine} ends={["开工", "3 小时"]} /><p className="clock-say" aria-live="polite">{["桌面很干净，规矩看得见", "日志开始往上放了", "黄条快看不见了", "规矩埋住了，它当没这回事"][h]}</p></div></div>
      <p className={`foot-line ${show(step, 2)}`}>token 越多越不准，换大窗口只是晚一点</p>
    </Frame>
  );
}

/* ───────────── stale ───────────── */

function StaleSlide() {
  const step = useStep("stale");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ edited: boolean; cleared: boolean } | null>(null);
  const st = mine ?? { edited: isClassroom && step >= 1, cleared: false };
  const say = !st.edited ? "桌上只有一份订单文件，内容是对的" : st.cleared ? "旧的读取清走了，只剩最新的，它不会再改一遍" : "两个版本同时在桌上，它信了旧的，又改了一遍";
  return (
    <Frame slideId="stale" eyebrow="讲解 · 第三层" title="桌上的文件，已经不是现在的样子">
      <div className="two stale10">
        <div className="pile10">
          {st.cleared ? <div className="file10 gone"><small>第 1 小时的读取</small><p>这里原来有一份结果，已清走</p></div>
            : <div className={`file10 ${st.edited ? "old" : ""}`}><small>第 1 小时读到的{st.edited && <em>过时了</em>}</small><b>订单文件</b><p>还在调用旧接口</p></div>}
          {st.edited && <div className="file10 fresh pop"><small>第 2 小时改完的</small><b>订单文件</b><p>已换成新接口</p></div>}
        </div>
        <div className="stale-side"><p className="say10 stale-say" aria-live="polite">{say}</p>
          <button type="button" className="run-btn" onClick={() => setMine(st.edited ? { edited: true, cleared: !st.cleared } : { edited: true, cleared: false })}>{!st.edited ? "第 2 小时：改完这个文件" : st.cleared ? "放回旧的读取" : "把旧的读取清掉"}</button></div>
      </div>
    </Frame>
  );
}

/* ───────────── case ───────────── */

const CAUSES = [
  { tone: "sky", when: "每改一批", name: "测试输出用完没清", text: "二十多份几千行的日志，压在桌上", fix: "对着：清旧结果" },
  { tone: "mint", when: "每做完一批", name: "进度只在对话里", text: "做完哪些，散在几百轮对话中间", fix: "对着：记进本子" },
  { tone: "coral", when: "开工那一刻", name: "规矩只说过一遍", text: "不要动配置目录，只在第一条消息里", fix: "对着：规矩放对地方" }
];
function CaseSlide() {
  const step = useStep("case");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="case" eyebrow="复盘 · 同一次翻车" title="三小时后，它为什么重复改？">
      <div className="trail10"><span>开工</span><i /><span>第 1 小时 · 顺利</span><i /><span className="bad">第 3 小时 · 重复改，动了配置目录</span></div>
      <div className="three cause10">{CAUSES.map((c, i) => { const on = open(i); return <button key={c.name} type="button" aria-pressed={on} className={`tone-${c.tone} ${on ? "on" : ""}`} onClick={() => setMine((m) => [...m, i])}><small>{c.when}</small>{on ? <><b>{c.name}</b><p className="pop">{c.text}</p><span className="pop">{c.fix}</span></> : <p>原因 {i + 1}，点开看看</p>}</button>; })}</div>
    </Frame>
  );
}

/* ───────────── clear ───────────── */

const RESULTS = [["读订单文件", "文件全文"], ["第 1 批测试", "几千行输出"], ["读支付文件", "文件全文"], ["第 2 批测试", "几千行输出"], ["读登录文件", "文件全文"], ["第 3 批测试", "几千行输出"], ["读库存文件", "文件全文"], ["第 4 批测试", "几千行输出"]];
function ClearSlide() {
  const step = useStep("clear");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const keep = mine ?? (isClassroom ? [8, 3, 3, 3][Math.min(step, 3)] : 8);
  const cleared = RESULTS.length - keep;
  return (
    <Frame slideId="clear" eyebrow="讲解 · 第一种办法" title="用完的旧结果，收走">
      <div className="two clear10">
        <ol className="results10">{RESULTS.map(([name, size], i) => <li key={name} className={i < cleared ? "cleared" : ""}><b>{i < cleared ? "已清走" : name}</b><span>{i < cleared ? "这里原来有一份结果" : size}</span></li>)}</ol>
        <div className="clear-side">
          <Slide label="保留最近几个结果" min={0} max={8} value={keep} onChange={setMine} ends={["全清", "全留"]} />
          <div className="meter10"><span>桌面占用</span><i><em style={{ width: `${100 - cleared * 9}%` }} /></i></div>
          <p className="say10" aria-live="polite">清走 {cleared} 个，换成占位说明</p>
          <p className={`chip10 ${cleared ? "warn" : ""}`}>{cleared ? "已缓存的前缀失效，下次要重写缓存" : "缓存原样，没有重写"}</p>
          <p className={`chip10 ${show(step, 1)}`}>默认：超过约 10 万 token 触发，留最近 3 次</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── memory ───────────── */

const BOOK = ["登录、支付已迁完", "订单测试要联网，先跳过", "正在做库存，下一步物流"];
function MemorySlide() {
  const step = useStep("memory");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean | null>(null);
  const closed = mine ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="memory" eyebrow="讲解 · 第二种办法" title="记进本子，会话关了也在">
      <div className="flow10"><span className="tone-sky">Claude 提出读写请求</span><i /><span className="tone-mint">你的程序去执行</span><i /><span className="tone-sunshine">你的存储，你来管</span></div>
      <div className="two sess10">
        <div className={`panel10 ${closed ? "empty" : ""}`}><small>{closed ? "明天的新会话" : "今天这段对话里"}</small>
          {closed ? <><b>对话是空的</b><p>上一段对话里的摘要，跟着一起没了</p></> : <><p className="mark">摘要：已迁登录、支付</p><p>正在做库存模块</p></>}</div>
        <div className="panel10 book"><small>你存储里的进度本</small>{BOOK.map((b) => <p key={b} className="mark">{b}</p>)}{closed && <b className="pop">新会话先读一眼，接着做</b>}</div>
      </div>
      <div className="bar"><button type="button" className="run-btn" onClick={() => setMine(!closed)}>{closed ? "回到今天" : "关掉今天的会话，开明天的"}</button></div>
    </Frame>
  );
}

/* ───────────── compact ───────────── */

const LOG = ["开工：不许动配置目录", "读订单文件全文", "第 1 批测试：全通过，几千行输出", "登录、支付迁完", "订单测试要联网，先跳过", "第 6 批测试：两处失败，几千行输出", "修好两处，测试通过", "正在做库存，下一步物流"];
function CompactSlide() {
  const step = useStep("compact");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ done: boolean; custom: boolean; keep: boolean } | null>(null);
  const st = mine ?? { done: isClassroom && step >= 1, custom: isClassroom && step >= 2, keep: isClassroom && step >= 2 };
  const cut = st.keep ? LOG.length - 2 : LOG.length;
  const set = (p: Partial<typeof st>) => setMine({ ...st, ...p });
  return (
    <Frame slideId="compact" eyebrow="讲解 · 第三种办法" title="较早的对话，换成一段摘要">
      <div className="two compact10">
        <ol className="turns10">{LOG.map((t, i) => <li key={t} className={st.done && i < cut ? "sumd" : ""}><b>{t}</b>{st.done && <em>{i < cut ? "换成摘要" : "原文保留"}</em>}</li>)}</ol>
        <div className="compact-side">
          {st.done ? <div className="sum-card10 pop"><small>摘要里写了</small><p>已迁登录、支付</p><p>订单测试要联网，先跳过</p><p>正在做库存</p>{st.custom ? <p className="got">不许碰配置目录</p> : <p className="lost">没写进摘要：不许碰配置目录</p>}</div> : <div className="sum-card10 idle"><small>还没压缩</small><p>点一下压缩，看摘要里留下什么</p></div>}
          <div className="opts10"><button type="button" className="opt10" aria-pressed={st.custom} onClick={() => set({ custom: !st.custom })}>自己写总结要求</button><button type="button" className="opt10" aria-pressed={st.keep} onClick={() => set({ keep: !st.keep })}>保留最近两轮原文</button></div>
          <button type="button" className="run-btn" onClick={() => set({ done: !st.done })}>{st.done ? "还原" : "压缩一次"}</button>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── replay ───────────── */

const WAYS = [
  { id: "cut", name: "直接砍前一半", say: "前四行没了，规矩和已完成的事都不知道了", tomorrow: "什么都没有" },
  { id: "clear", name: "清旧结果", say: "三份旧结果换成占位说明，规矩和结论都在", tomorrow: "什么都没有，会话关了就清零" },
  { id: "note", name: "记进本子", say: "当天的对话不动，三条写进了本子", tomorrow: "本子里的三条" },
  { id: "sum", name: "压成摘要", say: "前六行换成摘要，后两行原文保留", tomorrow: "什么都没有，摘要只活在这段对话里" }
] as const;
const TOOL_ROWS = [1, 2, 5], NOTE_ROWS = [3, 4, 7];
function ReplaySlide() {
  const step = useStep("replay");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const sel = mine ?? (isClassroom && step >= 1 ? [0, 0, 1, 2, 3, 3][Math.min(step, 5)] : null);
  const way = sel === null ? null : WAYS[sel];
  const look = (i: number) => (way?.id === "cut" && i < 4 ? "gone" : way?.id === "clear" && TOOL_ROWS.includes(i) ? "hold" : way?.id === "note" && NOTE_ROWS.includes(i) ? "noted" : "");
  const tag = (i: number) => ({ gone: "没了", hold: "已清走", noted: "已记进本子", "": "" })[look(i) as "gone"];
  const rows = way?.id === "sum" ? LOG.map((t, i) => [t, i] as const).slice(6) : LOG.map((t, i) => [t, i] as const);
  return (
    <Frame slideId="replay" eyebrow="讲解 · 同一段记录" title="同一段记录，四种下场">
      <div className="two replay10">
        <ol className="log-list10">
          {way?.id === "sum" && <li className="sumcard"><b>摘要</b><span>已迁登录、支付；订单测试要联网；正在做库存</span><em className="lost">没有：不许碰配置目录</em></li>}
          {rows.map(([t, i]) => <li key={t} className={look(i)}><b>{t}</b>{tag(i) && <em>{tag(i)}</em>}</li>)}
        </ol>
        <div className="replay-side">
          <Pills label="选一种办法" value={sel} onPick={setMine} options={WAYS.map((w, i) => ({ id: i, text: w.name }))} />
          <p className="say10" aria-live="polite">{way ? way.say : "选一种办法，看这八行的下场"}</p>
          <div className="tomorrow10"><small>明天开新会话，带着什么</small><b>{way ? way.tomorrow : "……"}</b></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── check · cut ───────────── */

const CheckSlide = () => (
  <CheckPage title="前半段，直接截掉" practiceId="cut-history"
    question={inLang("它把干完的活又干了一遍，为什么？", "It repeated finished work. Why?")}
    options={[
      { label: inLang("截断时没留任何记录，它不知道干过什么", "Nothing was kept when the history was cut"), outcome: "correct" },
      { label: inLang("截得太少，桌子还是太满", "Too little was cut"), outcome: "wrong:small" },
      { label: inLang("effort 太低，它没用心想", "The effort level was too low"), outcome: "wrong:effort" }
    ]}
    rightNote="对，先留下进度，再清旧的" retryNote="被截掉的那半段里，有什么？">
    <div className="cut10"><span className="gone">迁完了登录</span><span className="gone">迁完了支付</span><i aria-hidden /><span>正在迁库存……</span></div><p className="quote">“先把登录迁了吧！”</p>
  </CheckPage>
);

/* ───────────── pick ───────────── */

const SYMS = [
  { t: "旧日志、旧文件越攒越多", on: [0], why: "用完就没用的旧结果，直接清走" },
  { t: "要跨几天、几个会话接着做", on: [1], why: "进度写在对话之外，新会话开头先读" },
  { t: "一场对话太长，还要连贯", on: [2], why: "较早的对话换成摘要，接着聊" },
  { t: "跑几个小时的迁移 agent", on: [0, 1, 2], why: "清旧结果，进度记本子，快满了再压一次" }
];
const KINDS = [{ n: "清", en: "context editing", t: "旧结果用完就收", tone: "sky" }, { n: "记", en: "memory tool", t: "进度存在你这边", tone: "mint" }, { n: "压", en: "compaction", t: "较早的对话换成摘要", tone: "coral" }];
function PickSlide() {
  const step = useStep("pick");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const sel = mine ?? (isClassroom ? [0, 3, 3][Math.min(step, 2)] : 0);
  return (
    <Frame slideId="pick" eyebrow="讲解 · 怎么选" title="看症状，选办法">
      <div className="two pick10">
        <div className="syms10"><Pills label="症状" value={sel} onPick={setMine} options={SYMS.map((s, i) => ({ id: i, text: s.t }))} /><p className="say10" aria-live="polite">{SYMS[sel].why}</p></div>
        <div className="kinds10">{KINDS.map((k, i) => <div key={k.n} className={`tone-${k.tone} ${SYMS[sel].on.includes(i) ? "on" : ""}`}><b>{k.n}</b><span>{k.t}<small>{k.en}</small></span></div>)}</div>
      </div>
      <p className={`foot-line ${show(step, 2)}`}>选项里有换更大的窗口、所有步骤开最高 effort，多半是陷阱</p>
    </Frame>
  );
}

/* ───────────── wall ───────────── */

const PLACES = [
  { t: "第一条消息", after: ["bad", "可能被摘要丢掉，或者埋在底下"], edit: ["bad", "只是一句话，拦不住"] },
  { t: "system prompt", after: ["good", "每次请求都带着，压缩碰不到"], edit: ["warn", "是提醒，不是锁，不能保证"] },
  { t: "权限或 hook", after: ["good", "和对话无关，压缩影响不到"], edit: ["good", "写入直接被挡住，想改也改不了"] }
] as const;
const MARK = { good: "check", warn: "flag", bad: "cross" } as const;
function WallSlide() {
  const step = useStep("wall");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const sel = mine ?? (isClassroom ? [0, 1, 1, 2][Math.min(step, 3)] : 1);
  const p = PLACES[sel];
  return (
    <Frame slideId="wall" eyebrow="讲解 · 约束放哪里" title="“别动配置目录”，该放哪儿？">
      <Pills label="放在哪" value={sel} onPick={setMine} options={PLACES.map((x, i) => ({ id: i, text: x.t }))} />
      <div className="two wall10">{([["压缩之后", p.after], ["它真想改配置目录时", p.edit]] as const).map(([name, [k, t]]) => <div key={name} className={`res10 ${k}`}><small>{name}</small><Icon name={MARK[k]} /><p>{t}</p></div>)}</div>
    </Frame>
  );
}

/* ───────────── lock ───────────── */

const LockSlide = () => (
  <CheckPage slideId="lock" title="审计要求：一点差错都不行" practiceId="lock-dir"
    question={inLang("system prompt 里已经写了不许改支付目录，还要加什么？", "The system prompt already forbids edits to the payments directory. What else?")}
    options={[
      { label: inLang("把这句话多写几遍", "Repeat the sentence several times"), outcome: "wrong:repeat" },
      { label: inLang("再写进记忆文件，每次开工先读", "Also write it in a memory file read at every start"), outcome: "wrong:memory" },
      { label: inLang("用权限或 hook，让这个目录写不进去", "Use permissions or a hook so writes fail"), outcome: "correct" }
    ]}
    rightNote="提醒让它知道，权限让它做不到" retryNote="想想什么能拦住不听话的写入？">
    <div className="dir10"><Icon name="lock" /><b>支付目录</b><p>审计：一点差错都不行</p></div><p className="quote">“system prompt 里写了，应该没事吧？”</p>
  </CheckPage>
);

/* ───────────── notes ───────────── */

const JOT = [
  { t: "登录、支付已迁完", keep: true, sec: "已完成" }, { t: "第 37 次测试的完整输出", keep: false, sec: "" },
  { t: "订单测试要联网，先跳过", keep: true, sec: "踩过的坑" }, { t: "读过的订单文件全文", keep: false, sec: "" },
  { t: "下一步：做库存，再做物流", keep: true, sec: "下一步" }, { t: "每一步是怎么想的", keep: false, sec: "" }
];
function NotesSlide() {
  const step = useStep("notes");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const [fixed, setFixed] = useState(false);
  const inBook = mine ?? (isClassroom ? (step === 0 ? [0, 1, 2, 3, 4, 5] : [0, 2, 4]) : [0, 1, 2, 3, 4, 5]);
  const fat = inBook.filter((i) => !JOT[i].keep).length;
  const lost = [0, 2, 4].some((i) => !inBook.includes(i));
  const text = (i: number) => (i === 2 && fixed ? "订单测试改用本地数据，不用联网了" : JOT[i].t);
  return (
    <Frame slideId="notes" eyebrow="讲解 · 进度本" title="记得越全，越安全？">
      <div className="two notes10"><div className="jot10">{JOT.map((j, i) => <button key={j.t} type="button" aria-pressed={inBook.includes(i)} className={inBook.includes(i) ? "in" : ""} onClick={() => setMine(inBook.includes(i) ? inBook.filter((x) => x !== i) : [...inBook, i])}><Icon name={inBook.includes(i) ? "check" : "cross"} />{text(i)}</button>)}</div>
        <div className="file10 book" data-fat={fat}><small>进度本里现在是这样</small>
          {inBook.length ? [...inBook].sort((a, b) => a - b).map((i) => <p key={i} className={JOT[i].keep ? "row" : "row bulky"}>{JOT[i].sec && <em>{JOT[i].sec}</em>}{JOT[i].keep ? text(i) : `${JOT[i].t}……整段都在`}{i === 2 && !fixed && <button type="button" className="ghost-btn" onClick={() => setFixed(true)}>这条后来不对了，改掉</button>}</p>) : <p className="row">空的</p>}
          <b className="say10" aria-live="polite">{fat ? "太厚了，明天光读它就累" : lost ? "薄是薄了，可要紧的没记上" : fixed ? "改的是原来那一行，不是再加一行" : "三样，一条一句话，刚刚好"}</b></div></div>
    </Frame>
  );
}

/* ───────────── effort ───────────── */

const LEVELS = [
  { n: "low", say: "最省。能力略降，适合简单、要速度的活，比如子 agent", bars: [18, 20, 15] },
  { n: "medium", say: "折中。速度、成本、效果都要顾的 agent 任务", bars: [38, 40, 38] },
  { n: "high", say: "要多少花多少。复杂推理、难的编码、agent 任务", bars: [60, 62, 62] },
  { n: "xhigh", say: "长跑任务。三十分钟以上，预算以百万 token 计", bars: [82, 80, 84] },
  { n: "max", say: "不计成本。常常只多换一点点，留给要探上限的任务", bars: [100, 100, 100] }
];
function EffortSlide() {
  const step = useStep("effort");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const v = mine ?? (isClassroom ? [2, 3, 2][Math.min(step, 2)] : 2);
  const L = LEVELS[v];
  return (
    <Frame slideId="effort" eyebrow="讲解 · effort" title="力气分五档">
      <div className="two lvl10">
        <div className="lvl-card"><b>{L.n}</b><p className="say10" aria-live="polite">{L.say}</p><Slide label="拖一拖，换一档" min={0} max={4} value={v} onChange={setMine} ends={["low", "max"]} /></div>
        <div className="lvl-bars">{["工具调用", "说明的详细程度", "花掉的 token"].map((name, k) => <div key={name}><span>{name}</span><i><em style={{ width: `${L.bars[k]}%` }} /></i></div>)}
          <p className={`chip10 ${show(step, 1)}`}>默认：多数模型 high，个别模型 medium，要显式设置</p>
          <p className={`chip10 warn ${show(step, 2)}`}>中途改整体 effort，可能让缓存失效</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── steps ───────────── */

const STEPS10 = [{ t: "拆迁移方案", hard: true }, { t: "改变量名", hard: false }, { t: "跑格式化", hard: false }, { t: "查测试为什么挂", hard: true }, { t: "改下一批文件", hard: false }, { t: "更新进度本", hard: false }];
function StepsSlide() {
  const step = useStep("steps");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<boolean[] | null>(null);
  const high = mine ?? STEPS10.map((s) => (isClassroom && step === 1 ? true : isClassroom && step >= 2 ? false : s.hard));
  const cost = high.reduce((s, h) => s + (h ? 16 : 4), 0);
  const risky = STEPS10.some((s, i) => s.hard && !high[i]);
  const waste = STEPS10.some((s, i) => !s.hard && high[i]);
  const allLow = high.every((h) => !h);
  return (
    <Frame slideId="steps" eyebrow="讲解 · 按步骤分档" title="哪几步，值得多想想？">
      <div className="steps10">{STEPS10.map((s, i) => <button key={s.t} type="button" aria-pressed={high[i]} className={high[i] ? "high" : ""} onClick={() => setMine(high.map((h, k) => (k === i ? !h : h)))}><span aria-hidden><i /></span><b>{s.t}</b><small>{high[i] ? "多想想" : "轻一点"}</small></button>)}</div>
      <div className="bill10"><span>花掉的</span><i><em style={{ width: `${cost}%` }} /></i></div>
      <div className="bar"><p aria-live="polite">{allLow ? "全用最低，方案和找原因都没细想" : risky ? "方案或找原因没细想，容易白干" : waste ? "改个变量名也要沉思，太贵了" : "力气都花在刀刃上"}</p>
        <button type="button" className="ghost-btn" onClick={() => setMine(STEPS10.map(() => false))}>每一步都用最低</button>
        <button type="button" className="run-btn" onClick={() => setMine(STEPS10.map((s) => (waste ? s.hard : true)))}>{waste ? "只在难的地方多想" : "每一步都开到最高"}</button></div>
    </Frame>
  );
}

/* ───────────── demo ───────────── */

const PAGE = [
  { t: "规矩", text: "写进 system prompt，目录再用权限锁住", cause: "原因三 · 规矩被埋", icon: "lock" },
  { t: "进度", text: "每做完一批，本子记一行，错了就改", cause: "原因二 · 进度只在对话里", icon: "doc" },
  { t: "草稿", text: "测试输出用完就清，要用再重读", cause: "原因一 · 日志占满，旧内容过时", icon: "box" },
  { t: "快满了", text: "压一次，总结要求写明下一步", cause: "原因一的后备，保持连贯", icon: "clock" },
  { t: "力气", text: "方案和诊断多想，改动轻一点", cause: "不是失忆，是又慢又贵", icon: "bolt" }
];
function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [now, pick] = useFocus(step, isClassroom ? [0, 2, 3, 4][Math.min(step, 3)] : 4);
  const has = (i: number) => i <= now;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一页纸，管三个小时" compact>
      <div className="demo10"><div className="page10">{PAGE.map((p, i) => <button key={p.t} type="button" aria-pressed={has(i)} className={has(i) ? "on" : ""} onClick={() => pick(i)}><Icon name={p.icon} /><b>{p.t}</b><span>{has(i) ? p.text : "……"}{has(i) && <small>{p.cause}</small>}</span></button>)}</div>
        <div><Desk logs={has(2) ? 2 : 13} rule={has(0) ? "wall" : "desk"} book={has(1)} sum={has(3)} /><p className="demo10-say" aria-live="polite">{now < 2 ? "规矩看得见了，桌面还乱" : now < 4 ? "桌面清爽，随时知道做到哪儿" : "三小时，和第一分钟一样清醒"}</p></div></div>
    </Frame>
  );
}

/* ───────────── tune ───────────── */

function TuneSlide() {
  const step = useStep("tune");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ a: number; b: number } | null>(null);
  const { a, b } = mine ?? (isClassroom ? [{ a: 3, b: 2 }, { a: 5, b: 2 }, { a: 3, b: 5 }][Math.min(step, 2)] : { a: 3, b: 2 });
  const reads = a <= 3 ? 1 : a === 4 ? 3 : 5;
  return (
    <Frame slideId="tune" eyebrow="讲解 · 上线以后" title="照 trace 调，不凭感觉">
      <div className="two tune10">
        <div className="trace10"><Slide label="每次清得多狠" min={1} max={5} value={a} onChange={(v) => setMine({ a: v, b })} ends={["很少清", "清很多"]} />
          <div className="reads10">{Array.from({ length: reads }, (_, i) => <span key={i}>读订单文件</span>)}</div>
          <p className={`say10 ${a > 3 ? "bad" : ""}`} aria-live="polite">{a <= 3 ? "每个文件读一次，正常" : "同一个文件读了又读，白清还多重写缓存"}</p></div>
        <div className="trace10"><Slide label="压得多勤" min={1} max={5} value={b} onChange={(v) => setMine({ a, b: v })} ends={["很少压", "很频繁"]} />
          <div className="detail10"><span>摘要里的细节</span><i><em style={{ width: `${100 - (b - 1) * 20}%` }} /></i></div>
          <p className={`say10 ${b > 3 ? "bad" : ""}`} aria-live="polite">{b <= 3 ? "摘要还带着该留的细节" : "摘要越来越薄，agent 开始问起交代过的事"}</p></div>
      </div>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

const PLAN = [
  { id: "rule", ask: "写作要求放哪儿？", options: ["开场说一遍就行", "写进 system prompt", "等写的时候再说"], ok: 1, fail: ["写作要求被压没了", "", "它按自己的意思开写了"], when: 2 },
  { id: "clear", ask: "读过的报告原文？", options: ["摘完要点就清掉", "全留着，万一用得上", "换个大窗口"], ok: 0, fail: ["", "第 22 份，桌子满了", "第 40 份，还是满了"], when: 1 },
  { id: "note", ask: "每份的要点存哪儿？", options: ["留在对话里", "整份抄进记忆", "记进本子，一份几行"], ok: 2, fail: ["要写了，要点找不着", "本子比报告还厚", ""], when: 3 },
  { id: "effort", ask: "哪一步多想想？", options: ["每一步都多想", "最后综合的时候", "每一步都少想"], ok: 1, fail: ["账单翻了几倍，还没写完", "", "分析写得像目录"], when: 4 }
];
const HOURS = ["开工", "读到 22 份", "压缩一次", "读完 60 份", "写出分析"];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("run-afternoon");
  const [pick, setPick] = useState<Record<string, number>>({});
  const [pos, setPos] = useState(-1);
  const [stop, setStop] = useState<(typeof PLAN)[number] | null>(null);
  const done = outcome === "correct" || revealed;
  const running = pos >= 0 && !stop && !done;
  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => {
      const hurt = PLAN.find((p) => p.when === pos && pick[p.id] !== p.ok);
      if (hurt) { setStop(hurt); submit(`wrong:${hurt.id}`); } else if (pos >= 4) submit("correct"); else setPos(pos + 1);
    }, 650);
    return () => clearTimeout(id);
  }, [running, pos, pick, submit]);
  const run = () => { if (PLAN.some((p) => pick[p.id] === undefined)) return submit("other"); setStop(null); setPos(0); };
  const here = done ? 4 : pos;
  return (
    <Frame slideId="practice" eyebrow="你来做" title="一个下午，读 60 份报告" compact>
      <div className="run10">
        <div className="plan10">{PLAN.map((p) => <div key={p.id} className={stop?.id === p.id ? "hurt" : ""}><p>{p.ask}</p><Pills label={p.ask} value={done ? p.ok : pick[p.id]} disabled={done || running} onPick={(v) => { setPick((x) => ({ ...x, [p.id]: v })); setStop(null); setPos(-1); }} options={p.options.map((o, i) => ({ id: i, text: o, state: done && i === p.ok ? "yes" : stop?.id === p.id && pick[p.id] === i ? "no" : "" }))} /></div>)}</div>
        <div className="trip10"><ol>{HOURS.map((h, i) => <li key={h} className={stop && i === here ? "crash" : i < here || done ? "past" : i === here ? "now" : ""}><i /><b>{h}</b></li>)}</ol>
          <p className={`trip-say ${stop ? "bad" : done ? "good" : ""}`} aria-live="polite">{done ? "分析写完了，60 份都用上了" : stop ? `翻车：${stop.fail[pick[stop.id]]}` : running ? "正在跑……" : "四个都定好，就让它跑"}</p>
          {!done && <button type="button" className="run-btn" disabled={running} onClick={run}>{stop ? "改好了，再跑一次" : "跑起来"}</button>}</div>
      </div>
    </Frame>
  );
}

/* ───────────── stage ───────────── */

const HEAPS = [{ tone: "sky", name: "不会", fix: "回到那一天重学" }, { tone: "sunshine", name: "读漏了", fix: "练圈条件" }, { tone: "coral", name: "被带跑了", fix: "练着说出它错在哪" }];
function StageSlide() {
  const step = useStep("stage");
  return (
    <Frame slideId="stage" eyebrow="讲解 · Domain 1–2 阶段检查" title="给自己做次体检">
      <div className="two stage10"><div className="test10"><p>真考一共</p><p><b>70</b> 题</p><p><b>120</b> 分钟</p><small>平均一题不到 1 分 45 秒</small><ul><li>关掉资料</li><li>按这个速度计时</li><li>先写“我为什么选它”</li></ul></div>
        <div className={`heaps10 ${show(step, 1)}`}>{HEAPS.map((h) => <div key={h.name} className={`tone-${h.tone}`}><b>{h.name}</b><span className={show(step, 2)}>{h.fix}</span></div>)}</div></div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="桌子收拾好了" today="计时做一组这一阶段的题，错题分成三堆"
    cards={[{ tone: "sky", name: "清", text: "旧的工具结果，用完就收", icon: "box" }, { tone: "mint", name: "记", text: "进度写进本子，错了要改", icon: "doc" }, { tone: "coral", name: "压", text: "长对话换成摘要，会丢细节", icon: "clock" }]}
    links={[{ href: "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/automatic-context-compaction.ipynb", title: "Automatic Context Compaction", note: "官方笔记 · 看 “When NOT to Use Compaction”" }, { href: "https://www.youtube.com/watch?v=T7KqH7kYnE4", title: "The thinking lever", note: "视频 · 21 分钟，专讲 effort 怎么调" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <DeskSlide key="desk" />, <StaleSlide key="stale" />, <CaseSlide key="case" />, <ClearSlide key="clear" />, <MemorySlide key="memory" />,
  <CompactSlide key="compact" />, <ReplaySlide key="replay" />, <CheckSlide key="check" />, <PickSlide key="pick" />, <WallSlide key="wall" />, <LockSlide key="lock" />,
  <NotesSlide key="notes" />, <EffortSlide key="effort" />, <StepsSlide key="steps" />, <DemoSlide key="demo" />, <TuneSlide key="tune" />, <PracticeSlide key="practice" />,
  <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
