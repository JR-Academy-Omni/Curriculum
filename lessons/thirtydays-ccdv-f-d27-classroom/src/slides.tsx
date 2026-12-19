import { type CSSProperties, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Say, Steps, Verdicts } from "./play";

const qa = (ok: boolean) => (import.meta.env.DEV ? { "data-a": ok ? "1" : "0" } : {});

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 27 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["请求", "工具", "响应处理", "模型"].map((text) => ({ text }))}><CoverSlab big={<>合同<br />呢？</>} stamp="请求里是空的" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">模型：<br />这锅我不背</h1>
        <p className="lead cover-in">先看请求，再怪模型</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一份<b>排查顺序</b></p>
      </div>
    </Frame>
  );
}

/* ───────────── 六种毛病：聊天气泡配病名 ───────────── */

type Chat = { name: string; why: string; miss: string; old?: string; user: string; bot: string; bot2?: string; note: string };
const SIX: Chat[] = [
  { name: "幻觉", why: "说了资料里没有的东西", miss: "这句话，资料里有吗？", user: "这份合同有违约金条款吗？", bot: "有，第 9 条，违约金为合同金额的 30%。", note: "合同里没有第 9 条" },
  { name: "拒答", why: "该答的，不答", miss: "它做了什么，又没做什么？", user: "帮我把这张发票的金额加一下。", bot: "抱歉，我无法协助这个请求。", note: "只是一道加法" },
  { name: "该做不做", why: "该调工具的时候没调", miss: "订单系统，被问过吗？", user: "订单 A1024 到哪了？", bot: "应该这两天就到了哦。", note: "订单系统一次都没被问过" },
  { name: "上下文丢失", why: "前面的要求，掉了", miss: "对比一下，前面说过什么？", old: "三轮前：请一直用英文回答", user: "退货怎么办？", bot: "您好，退货请先在订单页提交申请……", note: "英文的要求不见了" },
  { name: "格式漂移", why: "内容在，样子歪了", miss: "程序拿到这一句，读得了吗？", user: "把结果用 JSON 给我。", bot: "好的，结果如下：{ … }", note: "JSON 外面多了一句话" },
  { name: "不一致", why: "同样的输入，结果差得大", miss: "两次的输入，一样吗？", user: "这件商品能退吗？", bot: "周一：可以退。", bot2: "周二：不可以退。", note: "输入一个字没改" }
];
const SIX_AT = [0, 1, 2, 2, 3, 4, 5, 5];
const SIX_DONE = [0, 1, 2, 3, 3, 4, 5, 6];

function SixSlide() {
  const step = useStep("six");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ at: number; done: number[] } | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  useEffect(() => { setOwn(null); setWrong(null); }, [step]);
  const i = Math.min(Number.isFinite(step) ? step : 0, SIX_AT.length - 1);
  const taught = isClassroom && Number.isFinite(step) ? { at: SIX_AT[i], done: Array.from({ length: SIX_DONE[i] }, (_, k) => k) } : { at: 0, done: [] as number[] };
  const { at, done } = own ?? taught;
  const c = SIX[at];
  const solved = done.includes(at);
  const press = (k: number) => {
    if (solved) return;
    if (k === at) { setOwn({ at, done: [...done, at] }); setWrong(null); } else setWrong(k);
  };
  return (
    <Frame slideId="six" eyebrow="六种毛病" title="它属于哪一种？" compact>
      <div className="split sx-split">
        <div className="sx-left">
          <div className="sx-dots" aria-label={`第 ${at + 1} 段，共 6 段`}>{SIX.map((x, k) => <i key={x.name} className={`${done.includes(k) ? "ok" : ""} ${k === at ? "now" : ""}`} />)}</div>
          <div className="sx-chat" key={at}>
            {c.old && <p className="sx-old">{c.old}</p>}
            <p className="sx-bub me">{c.user}</p>
            <p className={`sx-bub bot ${solved ? "flag" : ""}`}>{c.bot}</p>
            {c.bot2 && <p className={`sx-bub bot ${solved ? "flag" : ""}`}>{c.bot2}</p>}
            {solved && <p className="sx-note">{c.note}</p>}
          </div>
          <Say>{solved ? `${c.name}：${c.why}` : wrong !== null ? c.miss : "点右边，它是哪一种？"}</Say>
          {!isClassroom && solved && at < SIX.length - 1 && <button type="button" className="big-btn step-btn" onClick={() => setOwn({ at: at + 1, done })}>下一段</button>}
        </div>
        <div className="sx-pills">
          {SIX.map((x, k) => (
            <button key={x.name} type="button" {...qa(k === at)} disabled={solved && k !== at}
              className={`sx-pill g-${["coral", "sky", "mint", "sunshine", "bubblegum", "plain"][k]} ${solved && k === at ? "hit" : ""} ${wrong === k && !solved ? "miss" : ""}`} onClick={() => press(k)}>{x.name}</button>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── X 光片：打印完整请求 ───────────── */

const XRAY = [
  { tag: "system", body: "你是合同问答助手。只根据合同回答。", hint: "这一块没毛病，还叮嘱了“只根据合同”。可它要根据的合同呢？" },
  { tag: "合同原文", body: "（空）", hint: "" },
  { tag: "用户问题", body: "违约金是多少？", hint: "问题没毛病，客户问的就是违约金。" },
  { tag: "工具", body: "create_ticket(summary)", hint: "工具好好地列在这儿，不是这一块。" }
];

function XraySlide() {
  const step = useStep("xray");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ printed: boolean; pick: number | null } | null>(null);
  useEffect(() => setOwn(null), [step]);
  const i = Math.min(Number.isFinite(step) ? step : 0, 4);
  const taught = isClassroom && Number.isFinite(step) ? { printed: i >= 1, pick: i >= 3 ? 1 : null } : { printed: false, pick: null };
  const { printed, pick } = own ?? taught;
  const found = pick === 1;
  return (
    <Frame slideId="xray" eyebrow="合同机器人编了一条条款" title="打印出来，看一眼" tone="night" compact>
      <div className="split xr-split">
        <div className="xr-left">
          <div className="xr-chat">
            <p className="xr-user">违约金是多少？</p>
            <p className={`xr-bot ${found ? "caught" : ""}`}>按第 12 条，合同金额的 30%。</p>
            {found && <p className="xr-why">没有资料，只好补</p>}
          </div>
          <button type="button" className="big-btn run-btn xr-print" disabled={printed} onClick={() => setOwn({ printed: true, pick })}>{printed ? "已打印" : "打印完整请求"}</button>
        </div>
        <div className={`xr-film ${printed ? "on" : ""}`} key={printed ? "on" : "off"}>
          {printed && <i className="xr-scan" aria-hidden />}
          {XRAY.map((b, k) => (
            <button key={b.tag} type="button" {...qa(k === 1)} disabled={!printed} style={{ "--k": k } as CSSProperties}
              className={`xr-block ${k === 1 ? "void" : ""} ${found && k === 1 ? "hit" : ""} ${pick === k && k !== 1 ? "miss" : ""}`} onClick={() => setOwn({ printed, pick: k })}>
              <b>{b.tag}</b><span>{printed ? b.body : "？"}</span>
            </button>
          ))}
        </div>
      </div>
      <Say>{!printed ? "换模型之前，先问：它到底收到了什么？" : found ? "合同原文是空的：模型手边没有合同" : pick !== null ? XRAY[pick].hint : "四块里，哪一块不对？点它"}</Say>
    </Frame>
  );
}

/* ───────────── 四层楼 ───────────── */

const FLOORS = [
  { n: "请求", s: "发出去的东西对不对", g: "coral" },
  { n: "工具", s: "结果带回来没有", g: "sky" },
  { n: "响应处理", s: "代码读对了没有", g: "mint" },
  { n: "模型", s: "最后才轮到它", g: "sunshine" }
];
const CASES = [
  { ask: "查库存的工具抛了异常，代码把它吞了，回了个空列表。机器人对客户说：“这件没货。”", log: ["inventory() -> TimeoutError", "except: return []"], floor: 1, tag: "报错被吞", why: "工具层：错误被吞成空列表，模型只看到一个“空”", miss: "看日志，异常是在哪一步被吞的？" },
  { ask: "回答里先有一句话，后面跟着一次工具调用。客户却只看到了半句话。", log: ["text = resp.content[0].text"], floor: 2, tag: "只读第一块", why: "响应处理层：内容块不止一个，只拿了第一个", miss: "看这一行代码，它在读什么？" },
  { ask: "聊到第五轮，机器人忘了客户叫什么。", log: ["messages = [new_user_msg]", "# history not sent"], floor: 0, tag: "历史没带", why: "请求层：历史没带，模型根本没收到", miss: "看发出去的 messages，里面有什么？" },
  { ask: "请求、工具、响应处理都查过，没毛病。可 JSON 外面，有时会多一句话。", log: ["request ok", "tools ok", "parsing ok"], floor: 3, tag: "格式时好时坏", why: "模型层：到这儿才改 prompt，加范例或用结构化输出", miss: "前三层都查过了，还剩哪一层？" }
];
const LY_AT = [0, 1, 2, 3, 3];

function LayersSlide() {
  const step = useStep("layers");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ at: number; done: number[] } | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  useEffect(() => { setOwn(null); setWrong(null); }, [step]);
  const i = Math.min(Number.isFinite(step) ? step : 0, LY_AT.length - 1);
  const taught = isClassroom && Number.isFinite(step) ? { at: LY_AT[i], done: Array.from({ length: i }, (_, k) => k) } : { at: 0, done: [] as number[] };
  const { at, done } = own ?? taught;
  const c = CASES[at];
  const solved = done.includes(at);
  const press = (f: number) => {
    if (solved) return;
    if (f === c.floor) { setOwn({ at, done: [...done, at] }); setWrong(null); } else setWrong(f);
  };
  const tagOf = (f: number) => { const k = CASES.findIndex((x, n) => x.floor === f && done.includes(n)); return k < 0 ? null : CASES[k].tag; };
  return (
    <Frame slideId="layers" eyebrow="从上往下查" title="它出在哪一层？" compact>
      <div className="split ly-split">
        <div className="ly-tower">
          {FLOORS.map((f, k) => (
            <button key={f.n} type="button" {...qa(k === c.floor)} disabled={solved} className={`ly-floor g-${f.g} ${tagOf(k) ? "lit" : ""} ${wrong === k && !solved ? "miss" : ""}`} onClick={() => press(k)}>
              <i>{k + 1}</i><span><b>{f.n}</b><small>{tagOf(k) ?? f.s}</small></span>
            </button>
          ))}
        </div>
        <div className="ly-case" key={at}>
          <p className="ly-count">案例 {at + 1} / {CASES.length}</p>
          <p className="ly-ask">{c.ask}</p>
          <div className="ly-log">{c.log.map((l) => <code key={l}>{l}</code>)}</div>
          <Say>{solved ? c.why : wrong !== null ? c.miss : "点左边：它出在哪一层？"}</Say>
          {!isClassroom && solved && at < CASES.length - 1 && <button type="button" className="big-btn step-btn" onClick={() => setOwn({ at: at + 1, done })}>下一个案例</button>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 把零件装起来 ───────────── */

const PARTS = [
  { n: "工具", m: "去查制度原文，不靠记忆", g: "sky" },
  { n: "结构化输出", m: "答案固定成：答案、出处、有没有找到", g: "mint" },
  { n: "缓存", m: "原文每次都一样，第二次起更快更便宜", g: "sunshine" },
  { n: "护栏", m: "超过金额上限，代码直接拦下", g: "coral" },
  { n: "评估", m: "20 条标准问答，每次改动都跑", g: "bubblegum" }
];

function PartsSlide() {
  const step = useStep("parts");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[] | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = isClassroom && Number.isFinite(step) ? PARTS.map((_, k) => k).slice(0, Math.min(step, PARTS.length)) : [];
  const on = own ?? taught;
  const full = on.length === PARTS.length;
  return (
    <Frame slideId="parts" eyebrow="报销问答助手" title="一块一块装上去" compact>
      <div className="split pt-split">
        <div className="pt-rack">
          {PARTS.map((p, k) => (
            <button key={p.n} type="button" disabled={on.includes(k)} className={`pt-slot ${on.includes(k) ? `on g-${p.g}` : ""}`} onClick={() => setOwn(on.includes(k) ? on : [...on, k])}>
              <i>{k + 1}</i>
              {on.includes(k) ? <span className="pt-fill"><b>{p.n}</b><small>{p.m}</small></span> : <span className="pt-empty">点一下，装上第 {k + 1} 块</span>}
            </button>
          ))}
        </div>
        <div className="pt-side">
          <p className="pt-count"><b>{on.length}</b> / {PARTS.length}</p>
          <p className={`pt-done ${full ? "show" : ""}`}>五块都在了。自己搭一个，就是这五样</p>
        </div>
      </div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="查无此单" compact>
      <ExamQuestion practiceId="blame"
        en={"A support agent keeps replying \"order not found\". The logs show the order tool actually timed out, but the code swallowed the exception and returned an empty list. What is the best fix?"}
        zh="客服 agent 总回复“查无此单”。日志显示订单工具其实超时了，代码把异常吞了，返回了空列表。最好的修法是？"
        options={[
          { en: "Switch to a larger model.", zh: "换一个更大的模型。", outcome: "wrong:model" },
          { en: "Let the tool return the real error with is_error set and the reason.", zh: "让工具带回真实的错误，设置 is_error 并写明原因。", outcome: "correct" },
          { en: "Add \"please search carefully\" to the system prompt.", zh: "在 system prompt 里加一句“请仔细查找”。", outcome: "wrong:prompt" },
          { en: "Let the model call the tool up to three times.", zh: "让模型最多调三次工具。", outcome: "wrong:retry" }
        ]} />
    </Frame>
  );
}

/* ───────────── 老师故意弄坏一次 ───────────── */

const RED_OK = [6, 13];
const RED_BAD = [1, 3, 4, 6, 8, 10, 13, 15, 17];
const CODE_OK = ["policy_text = load(\"policy.md\")", "RULES = \"Answer from the policy only.\"", "system = RULES + policy_text", "request = build(system, question)", "reply = call_claude(request)"];
const CODE_BAD = ["policy_text = load(\"policy.md\")", "RULES = \"Answer from the policy only.\"", "# system = RULES + policy_text", "system = RULES", "request = build(system, question)", "reply = call_claude(request)"];
const DEMO = [
  { bad: false, red: RED_OK, stale: false, say: "二十条里，过了十八条", log: ["$ run_evals", "passed 18 / 20"] },
  { bad: true, red: RED_OK, stale: true, say: "只加了一个井号，还没重跑", log: ["# edited: 1 line", "evals not rerun yet"] },
  { bad: true, red: RED_BAD, stale: false, say: "过了十一条，而且开始编数字了", log: ["Q: hotel limit for a trip?", "A: The limit is 5000.  <- not in the policy"] },
  { bad: true, red: RED_BAD, stale: false, say: "system 后面，是空的", log: ["system: \"Answer from the policy only.\"", "         (nothing after this)", "user: \"hotel limit for a trip?\""] },
  { bad: false, red: RED_OK, stale: false, say: "恢复那一行，又回到十八条", log: ["$ run_evals", "passed 18 / 20"] }
];

function DemoSlide() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const at = own ?? (isClassroom && Number.isFinite(step) ? Math.min(step, DEMO.length - 1) : 0);
  const f = DEMO[at];
  const code = f.bad ? CODE_BAD : CODE_OK;
  const pass = 20 - f.red.length;
  return (
    <Frame slideId="demo" eyebrow="评估二十条，改一行" title="故意弄坏一次" tone="night" compact>
      <div className="dm-top">
        <div className="dm-code" key={`${f.bad}`}>
          {code.map((l, k) => <code key={l} className={l.startsWith("#") ? "off" : l === "system = RULES" ? "new" : ""}><i>{k + 1}</i>{l}</code>)}
        </div>
        <div className="dm-eval">
          <div className={`dm-grid ${f.stale ? "stale" : ""}`}>{Array.from({ length: 20 }, (_, k) => <i key={`${at}-${k}`} className={f.red.includes(k) ? "bad" : "ok"} />)}</div>
          <p className="dm-pass"><b>{pass}</b> / 20</p>
        </div>
      </div>
      <div className="dm-log" key={at}>{f.log.map((l) => <code key={l}>{l}</code>)}</div>
      <div className="row">
        <button type="button" className="big-btn step-btn" onClick={() => setOwn(at === DEMO.length - 1 ? 0 : at + 1)}>{at === DEMO.length - 1 ? "再看一遍" : "下一步"}</button>
        <Say>{f.say}</Say>
      </div>
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="find-it" title="你的排查单" file="CCDV-F Day 27 · 排查单"
    teacher={["幻觉", "先查请求", "请求、工具、响应处理、模型", "把放制度原文的那一行注释掉", "system 后面有没有合同原文"]}
    foot="今晚找一处，故意弄坏，再顺着四层找回来"
    steps={[
      { kind: "pick", label: "哪种失败", ask: "机器人说了一条合同里根本没有的条款。这是哪种？", outcome: "wrong:kind", hint: "说了资料里没有的东西", options: [{ text: "拒答", ok: false }, { text: "幻觉", ok: true }, { text: "上下文丢失", ok: false }] },
      { kind: "pick", label: "先查哪层", ask: "你先查哪一层？", outcome: "wrong:layer", hint: "最便宜、最先能看的那层", options: [{ text: "模型", ok: false }, { text: "请求", ok: true }, { text: "响应处理", ok: false }] },
      { kind: "order", label: "排查顺序", ask: "把四层排成查的顺序", outcome: "wrong:order", hint: "便宜的先查，模型最后", options: ["请求", "工具", "响应处理", "模型"], mix: [3, 1, 0, 2] },
      { kind: "pick", label: "故意弄坏", ask: "你想故意弄坏哪一处，练习找它？", options: [{ text: "把放制度原文的那一行注释掉" }, { text: "让工具把异常吞成空列表" }, { text: "只读第一个内容块" }, { text: "不带历史消息" }] },
      { kind: "write", label: "第一眼看", ask: "打印出请求以后，你第一眼看什么？", like: "比如：system 后面有没有合同原文，用户问题是不是完整", hint: "写出具体的位置", min: 8 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["先看请求", "分四层", "拼起来"]} links={[
    { name: "Claude API errors", from: "Claude 平台文档", note: "看 Common validation errors", url: "https://platform.claude.com/docs/en/api/errors" },
    { name: "Building more effective AI agents", from: "Anthropic YouTube", note: "从 14:15 看起", url: "https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <SixSlide key="six" />, <XraySlide key="xray" />, <LayersSlide key="layers" />, <PartsSlide key="parts" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来判" title="行，还是不行？" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "机器人胡编，先换个更强的模型", ok: false, why: "前三层都没看，就像没拍片子先换医生" },
      { say: "先把实际发出去的请求打印出来看", ok: true, why: "第一步，永远是第一步" },
      { say: "加一句“不许编造”，资料放没放进去不要紧", ok: false, why: "没有资料，它再听话也只能补" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
