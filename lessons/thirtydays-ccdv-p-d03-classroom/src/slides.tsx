import { useState } from "react";

import { CopyButton, TeacherReply, useSaved } from "./components/cert";
import { Check, Cover, Sheet, Sorter, Traps, Wrap, toneAt, useFollow } from "./components/scenes";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const DOMAINS = [
  { w: 17, name: "agent 架构与编排", days: "第 4–7 天" }, { w: 20, name: "集成、可靠性、检索", days: "第 8–12 天" },
  { w: 12, name: "观测与监控", days: "第 13–15 天" }, { w: 10, name: "排查与事故", days: "第 16–17 天" },
  { w: 12, name: "评估与质量", days: "第 18–20 天" }, { w: 8, name: "成本与延迟", days: "第 21–22 天" },
  { w: 11, name: "护栏与安全", days: "第 23–25 天" }, { w: 10, name: "编码 agent 集群", days: "第 26–27 天" }
];
const asks = (w: number) => Math.round(w * 0.6);

function WelcomeSlide() {
  const step = useStep("welcome");
  return <Cover step={step} orbit={["停止原因", "缓存前缀", "MCP", "批处理", "无状态", "Agent SDK"]}
    title={<>后面 27 天<br />时间往哪儿花</>} lead="先画一张八个域的地图，再给 F 的底子做一次体检"
    pts={[["地图", "哪个域值多少分"], ["体检", "九条前提，你说得出几条"], ["鼻子", "闻出四种错误选项"]]}
    art={<Sheet tone="sky" head="我的体检单" tag="9 条" rows={[["停止原因", "★ 第 8 天前补"], ["提示缓存", "★ 第 10 天前补"], ["无状态 API", "三句话，说得出"]]} stamp="再查一遍" />} />;
}

function MapSlide() {
  const step = useStep("map");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const lit = tap !== null ? [tap] : !isClassroom ? [1] : step === 0 ? [1] : step === 1 ? [0, 1] : step === 2 ? [2, 3, 4, 5, 6, 7] : [0, 1, 2, 3, 4, 5, 6, 7];
  const sum = lit.reduce((n, i) => n + DOMAINS[i].w, 0);
  const one = lit.length === 1 ? DOMAINS[lit[0]] : null;
  return (
    <Frame slideId="map" eyebrow="八个域的地图" title="楼越宽，分越多">
      <div className="street" role="group" aria-label="八个域">
        {DOMAINS.map((d, i) => <button key={d.name} type="button" data-sweep className={`tower t-${toneAt(i)} ${lit.includes(i) ? "lit" : ""}`} style={{ flexGrow: d.w, height: `${90 + d.w * 11}px` }} aria-pressed={lit.includes(i)} onClick={() => setTap(tap === i ? null : i)}><b>{i + 1}</b><span>{d.w}%</span></button>)}
      </div>
      <div className="street-say" role="status"><strong>约 {lit.length === 8 ? 60 : one ? asks(one.w) : lit.reduce((n, i) => n + asks(DOMAINS[i].w), 0)} 题</strong>
        <p><b>{one ? `域 ${lit[0] + 1} · ${one.name}` : lit.length === 2 ? "域 1 加域 2" : lit.length === 8 ? "八个域加起来" : "其余六个域"}</b>{sum}%{one ? `，${one.days}学` : lit.length === 8 ? "，60 道计分题折算的估计" : lit.length === 2 ? "，将近四成" : "，别把它们放着"}</p></div>
    </Frame>
  );
}

function PlanSlide() {
  const step = useStep("plan");
  const { isClassroom } = useLesson();
  const [me, setMe] = useState<boolean | null>(null);
  const on = me ?? (isClassroom && step >= 2);
  const first = on ? 6 : 7;
  return (
    <Frame slideId="plan" eyebrow="只剩两天，先给谁" title="权重是起点，底子说了算" tone="night">
      <div className="duel">
        {[6, 7].map((d) => (
          <section key={d} className={`duel-side t-${d === 6 ? "sunshine" : "bubblegum"} ${first === d ? "win" : ""}`}>
            <span>域 {d} · {DOMAINS[d - 1].name}</span><strong>{DOMAINS[d - 1].w}%</strong>
            <p>{on ? (d === 6 ? "自评：没接触过" : "自评：线上天天做") : `约 ${asks(DOMAINS[d - 1].w)} 题`}</p>
            <em>{first === d ? "先给它" : "排后面"}</em>
          </section>
        ))}
      </div>
      <button type="button" data-sweep className={`self-switch ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setMe(!on)}><i /><span>{on ? "已经放上我的自评" : "把我的自评放上来"}</span></button>
    </Frame>
  );
}

const PREMISES = [
  { t: "无状态 API", big: "它不记得上一轮", say: ["每次请求都要带完整历史", "对话状态归你自己存", "我们的会话存在哪张表"], due: "第 5 天前" },
  { t: "工具循环", big: "tool_use 就去干活", say: ["停在 tool_use，就执行工具", "结果用 tool_result 送回去", "一直转到 end_turn 才算完"], due: "第 4 天前" },
  { t: "停止原因", big: "七种停法，各有下一步", say: ["end_turn、tool_use、max_tokens、stop_sequence", "pause_turn、refusal、上下文窗口满", "我的代码对每一种都有分支"], due: "第 8 天前" },
  { t: "结构化输出", big: "用 schema 管住格式", say: ["schema 约束输出长什么样", "工具参数可以开 strict", "我哪一步在靠正则抠字段"], due: "第 4 天前" },
  { t: "提示缓存", big: "从队头对前缀", say: ["顺序是工具、系统提示、消息", "前面变一点，后面全作废", "我的系统提示里有没有日期"], due: "第 10 天前" },
  { t: "批处理", big: "便宜一半，不保证顺序", say: ["异步跑，价格是一半", "靠 custom_id 对回请求", "夜里打标签最适合它"], due: "第 10 天前" },
  { t: "MCP", big: "把工具接进来的标准口", say: ["服务器给出工具、资源、提示词", "传输分本地和远程", "工具说明是写给模型看的"], due: "第 11 天前" },
  { t: "Claude Code", big: "规矩写在哪儿，谁来拦", say: ["CLAUDE.md 写项目规矩", "权限和 hooks 负责拦", "子 agent 有自己的上下文"], due: "第 26 天前" },
  { t: "三种搭法", big: "循环握在谁手里", say: ["Messages API：自己写循环", "Agent SDK：自己托管", "Managed Agents：平台托管循环"], due: "第 5 天前" }
];
const ROWS = ["API 基本功", "省钱和批量", "工具和搭法"];

function NineSlide() {
  const step = useStep("nine");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<{ at: number; step: number } | null>(null);
  const at = tap && tap.step === step ? tap.at : !isClassroom || step < 2 ? 0 : step === 2 ? 2 : 8;
  const now = PREMISES[at];
  const row = at < 4 ? 0 : at < 6 ? 1 : 2;
  return (
    <Frame slideId="nine" eyebrow="F 的范围，算你已经会" title="九条前提，题目踩着它出">
      <div className="nine">
        <div className="nine-wall">
          {[[0, 4], [4, 6], [6, 9]].map(([a, z], r) => <div key={r}><span>{ROWS[r]}</span><p>{PREMISES.slice(a, z).map((p, i) => <button key={p.t} type="button" data-sweep className={`t-${toneAt(r)} ${at === a + i ? "on" : ""}`} aria-pressed={at === a + i} onClick={() => setTap({ at: a + i, step })}>{p.t}</button>)}</p></div>)}
        </div>
        <section key={at} className={`nine-now t-${toneAt(row)}`} role="status"><em>{now.t}</em><strong>{now.big}</strong><ul>{now.say.map((s) => <li key={s}>{s}</li>)}</ul></section>
      </div>
    </Frame>
  );
}

function MemorySlide() {
  const step = useStep("memory");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<boolean | null>(null);
  const full = tap ?? (isClassroom && step >= 2);
  return (
    <Frame slideId="memory" eyebrow="老师演示" title="客户只回了一句：“那多久到账？”">
      <div className="wire">
        <div className="wire-box">
          <p className="wire-tag">这次请求里装了什么</p>
          <div className={`wire-old ${full ? "in" : ""}`}><p className="say me">这单能退吗？</p><p className="say ai">可以，200 元原路退回</p></div>
          <p className="say me now">那多久到账？</p>
        </div>
        <div className="wire-arrow"><i />发给 Claude</div>
        <div className={`wire-out ${full ? "good" : ""}`} role="status"><p>{full ? "退款一般按支付渠道的时间到账，我帮你查一下这笔 200 元的进度。" : "请问你说的“那”是指什么？"}</p><span>{full ? "它接住了" : "它只看见了这一句"}</span></div>
      </div>
      <div className="two-way" role="group" aria-label="这次请求带什么"><button type="button" data-sweep className={full ? "" : "on"} aria-pressed={!full} onClick={() => setTap(false)}>只发这一句</button><button type="button" data-sweep className={full ? "on" : ""} aria-pressed={full} onClick={() => setTap(true)}>把历史带上</button></div>
    </Frame>
  );
}

const QUEUE = [{ t: "工具定义", s: "20 个工具的说明" }, { t: "系统提示", s: "规矩和语气" }, { t: "历史消息", s: "前面聊过的" }, { t: "这一句", s: "客户刚发来的" }];
const COST = ["整条队重来，最贵", "工具还能用，后面重来", "工具和系统提示都还在", "前面全都还在，最便宜"];

function PrefixSlide() {
  const step = useStep("prefix");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const cut = tap ?? (isClassroom && step < 1 ? -1 : 1);
  return (
    <Frame slideId="prefix" eyebrow="老师演示" title="假装这里改了一个字节，点一段试试" tone="night">
      <div className="queue" role="group" aria-label="请求里的四段">
        {QUEUE.map((q, i) => <button key={q.t} type="button" data-sweep className={`${cut >= 0 && i >= cut ? "out" : ""} ${i === cut ? "cut" : ""}`} aria-pressed={i === cut} onClick={() => setTap(i)}><b>{q.t}</b><span>{q.s}</span><em>{cut < 0 ? "在缓存里" : i < cut ? "还能用" : i === cut ? "改了" : "作废"}</em></button>)}
      </div>
      <p className="queue-say" role="status">{cut < 0 ? "从队头开始，一段一段对" : COST[cut]}</p>
      <p className={`foot-line ${show(step, 3)}`}>批处理：<span className="marker">便宜一半</span>，回来不按顺序，靠 custom_id 对号</p>
    </Frame>
  );
}

function TagsSlide() {
  return (
    <Frame slideId="tags" eyebrow="高峰期老报 429，怎么办" title="闻一闻，这是哪种味道？" compact>
      <Sorter label="有人提议" bins={[{ id: "force", name: "加大力度" }, { id: "move", name: "换地方出问题" }, { id: "after", name: "事后补救" }, { id: "off", name: "答非所问", tone: "bubblegum" }, { id: "root", name: "对准了根子", tone: "mint" }]}
        items={[
          { text: "把重试次数从 3 次加到 10 次", to: "force", chip: "重试 10 次", why: "本来就限流了，再多敲几次门，门只会关得更紧。", no: { root: "重试多了，请求更多，429 只会更多。", after: "它不是记账，是更使劲地敲门。" } },
          { text: "一见 429，就全部切到另一个平台", to: "move", chip: "全部切走", why: "那边也有限额，流量一股脑过去，换个地方继续堵。", no: { root: "那边的额度够不够？缓存还在不在？想想麻烦去了哪儿。" } },
          { text: "在日志里加一个 429 计数器", to: "after", chip: "计数器", why: "计数器有用，可它只会告诉你今天挨了几次。", no: { root: "数清楚了，429 会变少吗？" } },
          { text: "把回复的语气改得更客气一点", to: "off", chip: "更客气", why: "客气是好事，可题目问的是限流。", no: "语气和限流有关系吗？" },
          { text: "分清是哪种限额，按 retry-after 等，低优先级的先排队", to: "root", chip: "分流加等待", why: "它先看清是谁在堵，再让该等的等。这才是对着根子去的。", no: "再读一遍，它有没有弄清楚堵在哪儿？" }
        ]} end={<>五个都认出来了。<br />以后读选项，先闻一下，常常能划掉两个。</>} />
    </Frame>
  );
}

type Mark = "ok" | "half" | "no";
const MARKS: { id: Mark; t: string }[] = [{ id: "ok", t: "三句都有" }, { id: "half", t: "差一点" }, { id: "no", t: "说不出来" }];

function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("premise-check");
  const [marks, setMarks] = useSaved<Record<number, Mark>>("ccdv-p:premises", {});
  const [at, pick] = useFollow(0, 8);
  const [open, setOpen] = useState(false);
  const done = outcome === "correct" || revealed;
  const result: Record<number, Mark> = revealed && outcome !== "correct" ? { 0: "ok", 1: "ok", 2: "no", 3: "ok", 4: "half", 5: "ok", 6: "ok", 7: "half", 8: "ok" } : marks;
  const stars = PREMISES.map((p, i) => ({ ...p, i })).filter((p) => result[p.i] && result[p.i] !== "ok");
  const go = (i: number) => { pick(i); setOpen(false); };
  const mark = (m: Mark) => { const next = { ...marks, [at]: m }; setMarks(next); const free = PREMISES.findIndex((_, i) => !next[i]); if (free >= 0) go(free); else submit("correct"); };
  if (done) {
    const copy = ["F 的九条前提 · 我的体检单", ...PREMISES.map((p, i) => `${result[i] === "ok" ? "[x]" : "[★]"} ${p.t}${result[i] === "ok" ? "" : `（${p.due}补）`}`)].join("\n");
    return (
      <Frame slideId="practice" eyebrow="你来做" title={stars.length ? `${stars.length} 个星号，${stars.length} 笔账` : "九条全过，底子很硬"} compact>
        <div className="exam-done">
          <ol>{PREMISES.map((p, i) => <li key={p.t} className={result[i] === "ok" ? "" : "star"}><b>{result[i] === "ok" ? "✓" : "★"}</b><span>{p.t}</span>{result[i] !== "ok" && <em>{p.due}补</em>}</li>)}</ol>
          <div><TeacherReply practiceId="premise-check" outcome={outcome} /><p className="mk-next">再翻出第 1 天的自评表，看看最弱的两个域排在哪几天。</p><CopyButton text={copy} label="复制我的体检单" /></div>
        </div>
      </Frame>
    );
  }
  const now = PREMISES[at];
  return (
    <Frame slideId="practice" eyebrow="你来做" title="合上文档，用自己的话说三句" compact>
      <div className="exam-room">
        <div className="exam-list" role="group" aria-label="九条前提">{PREMISES.map((p, i) => <button key={p.t} type="button" className={`${i === at ? "on" : ""} ${marks[i] ? "had" : ""}`} aria-current={i === at ? "step" : undefined} onClick={() => go(i)}><b>{marks[i] === "ok" ? "✓" : marks[i] ? "★" : i + 1}</b>{p.t}</button>)}</div>
        <section className={`exam-card ${open ? "open" : ""}`} key={at}>
          <strong>{now.t}</strong>
          {!open ? <><p>它是什么？有什么规矩？<br />在你自己的系统里长什么样？</p><button type="button" className="big-btn flip-btn" onClick={() => setOpen(true)}>说完了，翻开对一对</button></> : <>
            <ul>{now.say.map((s) => <li key={s}>{s}</li>)}</ul>
            <div className="marks" role="group" aria-label="你说得怎么样">{MARKS.map((m) => <button key={m.id} type="button" className={`mark-${m.id}`} onClick={() => mark(m.id)}>{m.t}</button>)}</div></>}
        </section>
        <div className="exam-foot"><TeacherReply practiceId="premise-check" outcome={outcome} /><button type="button" className="ghost-btn finish-btn" onClick={() => submit(PREMISES.every((_, i) => marks[i]) ? "correct" : "wrong:blank")}>交体检单</button></div>
      </div>
    </Frame>
  );
}

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="别踩这几个坑" title="这几句话，你说过没有？" tone="night">
      <Traps step={step} items={[
        { say: "域 2 肯定考 12 题", fix: "12 是估的", note: "官方只公布百分比，每个域都得有底" },
        { say: "看完域 1、域 2 就够了", fix: "还有 63% 呢", note: "六个小域合起来，快 38 道题" },
        { say: "F 的东西扫一眼就行", fix: "说三句我听听", note: "说不出第三句，就是只背了名词" },
        { say: "今晚把九条全补完", fix: "一笔一笔还", note: "先补停止原因和缓存，其余学到再补" }
      ]} />
    </Frame>
  );
}

function WrapSlide() { return <Wrap step={useStep("wrap")} />; }

export const slides = [
  <WelcomeSlide key="welcome" />, <MapSlide key="map" />, <PlanSlide key="plan" />, <NineSlide key="nine" />, <MemorySlide key="memory" />, <PrefixSlide key="prefix" />, <TagsSlide key="tags" />,
  <Check key="check" title="命中率怎么掉下去的？" />, <PracticeSlide key="practice" />, <VerifySlide key="verify" />, <WrapSlide key="wrap" />
];
