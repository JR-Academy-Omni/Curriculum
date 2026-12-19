import { type CSSProperties, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CodeLens, type CodeLine, CoverStack, Runner, Say, Sorter, Stage, Steps } from "./play";

const qa = (ok: boolean) => (import.meta.env.DEV ? { "data-a": ok ? "1" : "0" } : {});

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 27 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["请求", "工具", "响应处理", "模型"].map((text) => ({ text }))}><CoverStack items={["换更强的模型", "prompt 写长点", "加一句不许编", "试试别家模型", "多重试几次"]} /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">五条猜测，<br />都怪模型</h1>
        <p className="lead cover-in">合同机器人编了一条合同里没有的条款</p>
        <p className={`cover-take ${lift(step, 4)}`}>今天带走：一份<b>排查顺序</b></p>
      </div>
    </Frame>
  );
}

/* ───────────── 六种毛病：聊天气泡配病名，答对后看最常见的两个原因 ───────────── */

type Chat = { name: string; why: string; miss: string; old?: string; user: string; bot: string; bot2?: string; log?: string; note: string; causes: [string, string] };
const SIX: Chat[] = [
  { name: "幻觉", why: "说了资料里没有的东西", miss: "这句话，制度里有吗？", user: "出差住酒店，每晚最多能报多少？", bot: "每晚最多 500 元，见第三条。", note: "制度里是 220 元，在第四条", causes: ["制度根本没放进请求", "prompt 没留“找不到”的退路"] },
  { name: "拒答", why: "该答的，不答", miss: "它做了什么，又没做什么？", user: "把这两张发票的金额加一下。", bot: "抱歉，我无法协助这个请求。", log: "stop_reason: end_turn", note: "只是一道加法", causes: ["refusal：分类器拦下，换模型重试", "end_turn 的谨慎回答：改 prompt"] },
  { name: "该做不做", why: "该调工具的时候没调", miss: "查报销单的工具，被问过吗？", user: "报销单 A1024 批到哪一步了？", bot: "应该这两天就批了哦。", note: "日志里，查单的工具一次也没被叫过", causes: ["工具描述含糊，没写何时该用", "工具名重复，或参数太笼统"] },
  { name: "上下文丢失", why: "前面的要求，掉了", miss: "对比一下，前面说过什么？", old: "三轮前：请一直用英文回答", user: "机票改签怎么报？", bot: "您好，改签费请先在报销页提交……", note: "英文的要求不见了", causes: ["历史没带，只发了最新一句", "对话太长，那句要求被淹没"] },
  { name: "格式漂移", why: "内容在，样子歪了", miss: "程序拿到这一句，读得了吗？", user: "把结果用 JSON 给我。", bot: "好的，结果如下：{ … }", note: "JSON 外面多了一句话", causes: ["只在 prompt 里要，没开结构化输出", "被 max_tokens 截断，JSON 断了"] },
  { name: "不一致", why: "同样的输入，结果差得大", miss: "两次的输入，一样吗？", user: "这张车票能报吗？", bot: "周一：可以报。", bot2: "周二：不可以报。", note: "输入一个字没改", causes: ["请求其实变了：检索片段、日期", "输出本身有随机：靠范例和校验钉住"] }
];
const SIX_TONE = ["coral", "sky", "mint", "sunshine", "bubblegum", "plain"];

function SixPage({ id, first, at: AT, done: DONE, title }: { id: string; first: number; at: number[]; done: number[]; title: string }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ at: number; done: number[] } | null>(null);
  const [wrong, setWrong] = useState<number | null>(null);
  useEffect(() => { setOwn(null); setWrong(null); }, [step]);
  const i = Math.min(Number.isFinite(step) ? step : 0, AT.length - 1);
  const taught = isClassroom && Number.isFinite(step) ? { at: first + AT[i], done: Array.from({ length: DONE[i] }, (_, k) => first + k) } : { at: first, done: [] as number[] };
  const { at, done } = own ?? taught;
  const c = SIX[at];
  const solved = done.includes(at);
  const press = (k: number) => {
    if (solved) return;
    if (k === at) { setOwn({ at, done: [...done, at] }); setWrong(null); } else setWrong(k);
  };
  return (
    <Frame slideId={id} eyebrow={title} title="它属于哪一种？" compact>
      <div className="split sx-split">
        <div className="sx-left">
          <div className="sx-dots" aria-label={`第 ${at - first + 1} 段，共 3 段`}>{[0, 1, 2].map((k) => <i key={k} className={`${done.includes(first + k) ? "ok" : ""} ${first + k === at ? "now" : ""}`} />)}</div>
          <div className="sx-chat" key={at}>
            {c.old && <p className="sx-old">{c.old}</p>}
            <p className="sx-bub me">{c.user}</p>
            <p className={`sx-bub bot ${solved ? "flag" : ""}`}>{c.bot}</p>
            {c.bot2 && <p className={`sx-bub bot ${solved ? "flag" : ""}`}>{c.bot2}</p>}
            {c.log && <code className="sx-log">{c.log}</code>}
            {solved && <p className="sx-note">{c.note}</p>}
          </div>
          {solved
            ? <div className="sx-causes" key={`c${at}`}><b>{c.name}：{c.why}</b>{c.causes.map((x, k) => <p key={x}><i>{k + 1}</i>{x}</p>)}</div>
            : <Say>{wrong !== null ? c.miss : "点右边，它是哪一种？"}</Say>}
          {!isClassroom && solved && at < first + 2 && <button type="button" className="big-btn step-btn" onClick={() => setOwn({ at: at + 1, done })}>下一段</button>}
        </div>
        <div className="sx-pills">
          {SIX.map((x, k) => (
            <button key={x.name} type="button" {...qa(k === at)} disabled={solved && k !== at}
              className={`sx-pill g-${SIX_TONE[k]} ${solved && k === at ? "hit" : ""} ${wrong === k && !solved ? "miss" : ""}`} onClick={() => press(k)}>{x.name}</button>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 症状和原因不是一对一：一棵小树 ───────────── */

const BRANCHES = [
  { n: "制度没进请求", look: "system 的长度，messages", fix: "把制度放回请求里", g: "coral" },
  { n: "检索没找到", look: "检索那一步返回了什么", fix: "改检索，或让它如实说找不到", g: "sky" },
  { n: "prompt 没留出口", look: "prompt 里有没有“找不到就说”", fix: "补上那一句", g: "mint" },
  { n: "对话太长被淹没", look: "input_tokens，制度出现的位置", fix: "裁掉用不着的历史", g: "sunshine" }
];
const SYM_AT = [-1, 0, 1, 2, 3, -1];

function SymSlide() {
  const step = useStep("sym");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? SYM_AT[Math.min(step, SYM_AT.length - 1)] : -1);
  const b = sel >= 0 ? BRANCHES[sel] : null;
  return (
    <Frame slideId="sym" eyebrow="同一个症状，不同的原因" title="一句胡编，四种可能" compact>
      <div className="split sy-split">
        <div className="sy-left">
          <div className="sy-root"><i>症状</i><b>每晚最多 500 元</b><span>制度里根本没这个数</span></div>
          <div className={`sy-detail ${b ? "on" : ""}`} key={sel}>
            {b ? <><p><i>看</i>{b.look}</p><p><i>修</i>{b.fix}</p></> : <p className="sy-hint">点右边的一个原因，看它怎么认、怎么修</p>}
          </div>
        </div>
        <div className="sy-tree">
          {BRANCHES.map((x, k) => (
            <button key={x.n} type="button" className={`sy-branch g-${x.g} ${sel === k ? "on" : ""}`} onClick={() => setOwn(sel === k ? -1 : k)}><i>{k + 1}</i>{x.n}</button>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── X 光片：打印完整请求 ───────────── */

const XRAY = [
  { tag: "system", body: "你是报销问答助手。只根据制度回答。", hint: "这一块没毛病，还叮嘱了“只根据制度”。可它要根据的制度呢？" },
  { tag: "制度原文", body: "（空）", hint: "" },
  { tag: "员工的问题", body: "每晚最多能报多少？", hint: "问题没毛病，员工问的就是住宿上限。" },
  { tag: "工具", body: "lookup_claim(claim_id)", hint: "工具好好地列在这儿，不是这一块。" }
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
    <Frame slideId="xray" eyebrow="员工照着订了酒店，报销被退回" title="打印出来，看一眼" tone="night" compact>
      <div className="split xr-split">
        <div className="xr-left">
          <div className="xr-chat">
            <p className="xr-user">出差住酒店，每晚最多能报多少？</p>
            <p className={`xr-bot ${found ? "caught" : ""}`}>每晚最多 500 元。</p>
            {found && <p className="xr-why">没有制度，只好补</p>}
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
      <Say>{!printed ? "换模型之前，先问：它到底收到了什么？" : found ? "制度原文是空的：助手手边没有制度" : pick !== null ? XRAY[pick].hint : "四块里，哪一块不对？点它"}</Say>
    </Frame>
  );
}

/* ───────────── 怎么打印：一个记录函数，逐行看 ───────────── */

const PRINT_LINES: CodeLine[] = [
  { t: "def log_call(req, resp):" },
  { t: "    safe = mask(req)", k: 0 },
  { t: "    print(\"model\", safe[\"model\"])", k: 1 },
  { t: "    print(\"max_tokens\", safe[\"max_tokens\"])", k: 1 },
  { t: "    print(\"system\", len(safe[\"system\"]))", k: 2 },
  { t: "    print(\"messages\", len(safe[\"messages\"]))", k: 2 },
  { t: "    print(\"tools\", [t[\"name\"] for t in safe[\"tools\"]])", k: 1 },
  { t: "    print(\"stop\", resp.stop_reason)", k: 3 },
  { t: "    u = resp.usage", k: 4 },
  { t: "    print(\"in/out\", u.input_tokens, u.output_tokens)", k: 4 },
  { t: "    print(\"cache\", u.cache_read_input_tokens)", k: 4 },
  { t: "    print(\"id\", resp._request_id)", k: 5 }
];

/* ───────────── 四层楼 ───────────── */

const FLOORS = [
  { n: "请求", s: "发出去的东西对不对", g: "coral" },
  { n: "工具", s: "结果带回来没有", g: "sky" },
  { n: "响应处理", s: "代码读对了没有", g: "mint" },
  { n: "模型", s: "最后才轮到它", g: "sunshine" }
];
const CASES = [
  { ask: "聊到第五轮，助手忘了员工说的是机票。", log: ["messages = [new_user_msg]", "# history not sent"], floor: 0, tag: "历史没带", why: "请求层：历史没带，模型根本没收到", miss: "看发出去的 messages，里面有什么？" },
  { ask: "助手说“我去查一下”，然后没了下文，屏幕上只有半句话。", log: ["text = resp.content[0].text"], floor: 2, tag: "只读第一块", why: "响应处理层：内容块不止一个，只拿了第一个", miss: "看这一行代码，它在读什么？" },
  { ask: "单号末尾多了个空格，工具回了个空状态，助手说：“这张单还没提交。”", log: ["lookup_claim(\"A1024 \")", "-> {\"status\": null}"], floor: 1, tag: "结果不对", why: "工具层：工具交回了不对的结果，模型只能照着答", miss: "看工具收到的参数，和它交回的东西。" },
  { ask: "请求、工具、响应处理都查过，没毛病。可输出的格式时好时坏。", log: ["request ok", "tools ok", "parsing ok"], floor: 3, tag: "格式时好时坏", why: "模型层：到这儿才改 prompt，加范例或用结构化输出", miss: "前三层都查过了，还剩哪一层？" }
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

/* ───────────── 每一层的三种坏法：看哪个字段，修哪里 ───────────── */

type Bad = { label: string; title: string; log: string[]; look: string; fix: string };

function BadWays({ id, eyebrow, title, items, taught }: { id: string; eyebrow: string; title: string; items: Bad[]; taught: number[] }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : 0);
  const b = items[now];
  return (
    <Frame slideId={id} eyebrow={eyebrow} title={title} compact>
      <div className="split lb-split">
        <div className="lb-list">
          {items.map((x, k) => <button key={x.label} type="button" className={`lb-pick g-${["coral", "sky", "mint"][k]} ${now === k ? "on" : ""}`} aria-pressed={now === k} onClick={() => setOwn(k)}><i>{k + 1}</i>{x.label}</button>)}
        </div>
        <Stage tone="bad" className="lb-stage">
          <div key={now} className="pop-in lb-body">
            <b>{b.title}</b>
            <div className="lb-log">{b.log.map((l) => <code key={l}>{l}</code>)}</div>
            <p><i>看</i>{b.look}</p>
            <p><i>修</i>{b.fix}</p>
          </div>
        </Stage>
      </div>
    </Frame>
  );
}

const REQ_ITEMS: Bad[] = [
  { label: "资料没进去", title: "制度那一块是空的", log: ["system: 87 chars", "input_tokens: 41"], look: "system 的长度，input_tokens", fix: "拼请求的代码里，把制度放回去" },
  { label: "历史没带全", title: "聊了六轮，只发了一条", log: ["turns so far: 6", "messages: 1"], look: "messages 有几条", fix: "每轮带上完整历史，助手回复原样放回" },
  { label: "system 被覆盖", title: "发出去的，不是你写的那份", log: ["system = RULES + policy", "system = RULES  # assigned twice"], look: "打印出来的 system，和你写的对一对", fix: "system 只在一个地方拼" }
];
const TOOL_ITEMS: Bad[] = [
  { label: "错误被吞", title: "超时，变成了空列表", log: ["tool_result: []", "is_error: (absent)"], look: "tool_result 的内容，有没有 is_error", fix: "带回真实的错误，标上 is_error" },
  { label: "对不上号", title: "tool_use 没等到它的结果", log: ["tool_use id: toolu_01", "tool_result id: toolu_02"], look: "tool_use 的 id，和 tool_use_id", fix: "每个 tool_use 配一个结果，放在最前面" },
  { label: "描述含糊", title: "该调的工具，没被调", log: ["stop_reason: end_turn", "no tool_use block"], look: "tool_use 的 name 和 input，有没有、对不对", fix: "写清何时该用，名字别重复，补 input_examples" }
];
const RESP_ITEMS: Bad[] = [
  { label: "只读第一块", title: "后面的块，被丢了", log: ["content: [text, tool_use]", "resp.content[0].text"], look: "content 有几块，各是什么 type", fix: "按 type，把每一块都处理" },
  { label: "不看 stop_reason", title: "被截断的 JSON，照样解析", log: ["stop_reason: max_tokens", "{\"answer\": \"220"], look: "stop_reason 是什么", fix: "先读 stop_reason，再用内容" },
  { label: "空回复", title: "什么都没说，就结束了", log: ["content: []", "output_tokens: 3, end_turn"], look: "content 是否为空，output_tokens", fix: "tool_result 单独发；别原样重试" }
];

/* ───────────── 最后才轮到模型：原样重发十次 ───────────── */

const modelFrames = (a: string, b: string) => [
  { on: 0, say: a, log: "replay x10, same request" },
  { on: 1, say: b, tone: "warn" as const },
  { on: 2, say: "把评估集整套跑一遍，看通过率有没有升", log: "run_evals" },
  { on: 3, say: "还不行，才换模型：新旧各跑一遍同一套评估", tone: "good" as const, log: "old vs new, same evals" }
];

/* ───────────── 缩成最小用例 ───────────── */

const PARTS_IN = [
  { n: "十二条历史消息", need: false },
  { n: "三个工具定义", need: false },
  { n: "一大段语气要求", need: false },
  { n: "员工的问题", need: true }
];

function ShrinkSlide() {
  const step = useStep("repro");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<{ gone: number[]; pinned: boolean; saved: boolean } | null>(null);
  const [shake, setShake] = useState<number | null>(null);
  useEffect(() => { setOwn(null); setShake(null); }, [step]);
  const s = isClassroom && Number.isFinite(step) ? step : 0;
  const taught = { gone: s >= 2 ? [0, 1, 2] : [], pinned: s >= 3, saved: s >= 4 };
  const { gone, pinned, saved } = own ?? taught;
  const minimal = gone.length === 3;
  const poke = (k: number) => {
    if (gone.includes(k)) return;
    if (PARTS_IN[k].need) { setShake(k); return; }
    setOwn({ gone: [...gone, k], pinned, saved });
  };
  return (
    <Frame slideId="repro" eyebrow="失败的请求，一块一块去掉" title="缩到刚好还会错" compact>
      <div className="split sh-split">
        <div className="sh-list">
          {PARTS_IN.map((x, k) => (
            <button key={x.n} type="button" {...qa(!x.need)} className={`sh-part ${gone.includes(k) ? "gone" : ""} ${shake === k ? "miss" : ""}`} onClick={() => poke(k)}><i>{gone.includes(k) ? "×" : k + 1}</i>{x.n}</button>
          ))}
          <p className="sh-say" role="status">{shake !== null ? "去掉它，就没东西可答了，要留" : minimal ? "还是编出 500 元，剩下的就是最小请求" : "点一块，看去掉以后还错不错"}</p>
        </div>
        <div className="sh-case">
          <p className="sh-title">最小请求</p>
          <div className="sh-box">
            <code>system: answer from the policy</code>
            {PARTS_IN.filter((_, k) => !gone.includes(k)).map((x) => <code key={x.n} className={x.need ? "need" : ""}>+ {x.n}</code>)}
            <code className="out">answer: 500 per night</code>
          </div>
          <div className="row sh-acts">
            <button type="button" className={`big-btn ${pinned ? "ghost" : ""}`} disabled={!minimal} onClick={() => setOwn({ gone, pinned: true, saved })}>{pinned ? "已钉住模型 ID" : "钉住模型 ID"}</button>
            <button type="button" className={`big-btn ${saved ? "ghost" : ""}`} disabled={!pinned} onClick={() => setOwn({ gone, pinned, saved: true })}>{saved ? "已进评估集" : "放进评估集"}</button>
          </div>
          <p className={`sh-expect ${saved ? "on" : ""}`}>期望：不出现制度里没有的数字，找不到就说找不到</p>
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

/* ───────────── 把零件拼起来：每一块在请求里的位置 ───────────── */

const NODES = ["请求", "Claude", "工具调用之前", "答案", "每次改动之后"];
const PARTS = [
  { n: "工具", m: "制度和单据靠查，不靠记忆", where: "tools 数组", node: 0, g: "sky" },
  { n: "缓存", m: "制度放前面，问题放断点后", where: "system 末尾的断点", node: 0, g: "sunshine" },
  { n: "hook", m: "金额超限，代码直接拦下", where: "PreToolUse", node: 2, g: "coral" },
  { n: "结构化输出", m: "sources 填条款号，代码核对", where: "answer / sources / found", node: 3, g: "mint" },
  { n: "评估", m: "二十条，每次改动都跑", where: "20 条标准问答", node: 4, g: "bubblegum" }
];
const BUILD_AT = [0, 1, 2, 3, 4, 5, 5];

function BuildSlide() {
  const step = useStep("build");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number[] | null>(null);
  useEffect(() => setOwn(null), [step]);
  const taught = isClassroom && Number.isFinite(step) ? PARTS.map((_, k) => k).slice(0, BUILD_AT[Math.min(step, BUILD_AT.length - 1)]) : [];
  const on = own ?? taught;
  const full = on.length === PARTS.length;
  return (
    <Frame slideId="build" eyebrow="报销问答助手" title="零件装在哪儿" compact>
      <div className="split bd-split">
        <div className="bd-rack">
          {PARTS.map((p, k) => (
            <button key={p.n} type="button" disabled={on.includes(k)} className={`bd-slot ${on.includes(k) ? `on g-${p.g}` : ""}`} onClick={() => setOwn(on.includes(k) ? on : [...on, k])}>
              <i>{k + 1}</i>
              {on.includes(k) ? <span className="bd-fill"><b>{p.n}</b><small>{p.m}</small></span> : <span className="bd-empty">点一下，装上第 {k + 1} 块</span>}
            </button>
          ))}
        </div>
        <div className="bd-flow">
          {NODES.map((n, k) => (
            <div key={n} className={`bd-node ${k === 1 ? "model" : ""}`}>
              <b>{n}</b>
              <div>{PARTS.map((p, j) => (p.node === k && on.includes(j) ? <span key={p.n} className={`g-${p.g}`}>{p.where}</span> : null))}</div>
            </div>
          ))}
          <p className={`bd-done ${full ? "show" : ""}`}>五块都在了，出了毛病，就有地图可查</p>
        </div>
      </div>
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
  { bad: true, red: RED_BAD, stale: false, say: "过了十一条，而且开始编数字了", log: ["Q: hotel limit per night?", "A: 500 per night.  <- not in the policy"] },
  { bad: true, red: RED_BAD, stale: false, say: "system 后面，是空的", log: ["system: \"Answer from the policy only.\"", "         (nothing after this)", "user: \"hotel limit per night?\""] },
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

/* ───────────── 考试材料和选项（英文）：两道 ───────────── */

type XLine = { code: string; tag: string; at: number };

function ExamMaterial({ id, eyebrow, title, lines, ask }: { id: string; eyebrow: string; title: string; lines: XLine[]; ask: string }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<boolean | null>(null);
  useEffect(() => setOwn(null), [step]);
  const s = isClassroom && Number.isFinite(step) ? step : 0;
  const tags = own ?? s >= 1;
  return (
    <Frame slideId={id} eyebrow={eyebrow} title={title} compact>
      <div className="xm-trace">{lines.map((l) => <div key={l.code} className={tags && l.at > 0 ? "hot" : ""}><code>{l.code}</code><span className={tags && l.at > 0 ? "on" : ""}>{tags && l.at > 0 ? l.tag : ""}</span></div>)}</div>
      <p className="xm-ask">{ask}</p>
      <div className="row"><button type="button" className="big-btn step-btn" onClick={() => setOwn(!tags)}>{tags ? "收起标注" : "标出关键行"}</button><Say>{tags ? "关键的数字，都在这几行里" : "先读，再选"}</Say></div>
    </Frame>
  );
}

type XOpt = { t: string; ok: boolean; why: string };

function ExamOptions({ id, eyebrow, ask, opts, taught }: { id: string; eyebrow: string; ask: string; opts: XOpt[]; taught: number[] }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : -1);
  return (
    <Frame slideId={id} eyebrow={eyebrow} title="一个个点开看" compact>
      <p className="xm-ask">{ask}</p>
      <div className="xm-opts">{opts.map((o, i) => <button key={o.t} type="button" {...qa(o.ok)} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}><b>{"ABCD"[i]}</b><span>{o.t}</span></button>)}</div>
      <p className="xm-why" role="status">{sel >= 0 ? opts[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const EX1_LINES: XLine[] = [
  { code: "model: claude-sonnet-5-5, max_tokens: 1024", tag: "", at: 0 },
  { code: "system: \"Answer only from the expense policy.\"", tag: "只根据制度", at: 1 },
  { code: "messages: [ user: \"What is the hotel limit?\" ]", tag: "只有一条", at: 1 },
  { code: "tools: (none)", tag: "", at: 0 },
  { code: "answer: \"The limit is 500 per night.\"", tag: "编的数", at: 1 },
  { code: "stop_reason: end_turn, usage: input_tokens 41, output_tokens 9", tag: "小得离谱", at: 1 }
];
const EX1_OPTS: XOpt[] = [
  { t: "max_tokens is too low, so Claude had to guess.", ok: false, why: "看着有道理，因为 max_tokens 就印在请求里。可 stop_reason 是 end_turn，回答是完整说完的，没被截断。" },
  { t: "The system prompt needs a stricter instruction such as \"never invent numbers\".", ok: false, why: "要求再狠，没有资料也没有依据。就像叮嘱一个没看过卷子的人：别答错。" },
  { t: "The request contains no policy text for Claude to answer from.", ok: true, why: "对。input_tokens 只有四十一，说明制度没进请求。该依据的东西不在，别的都不用看。" },
  { t: "The request needs a tool_choice that forces a tool call.", ok: false, why: "这份请求里根本没有定义任何工具，这个设置没有地方落脚。" }
];
const EX2_LINES: XLine[] = [
  { code: "turn 6, user: \"And the taxi receipt?\"", tag: "第六轮", at: 0 },
  { code: "request: messages 1 entry, input_tokens 41", tag: "只有一条", at: 1 },
  { code: "response: \"Which trip do you mean?\"", tag: "又在问", at: 1 },
  { code: "stop_reason: end_turn", tag: "", at: 0 }
];
const EX2_OPTS: XOpt[] = [
  { t: "Add an instruction telling Claude to remember earlier turns.", ok: false, why: "看着对症，可它根本没收到前面的话。叮嘱它记住，等于叮嘱它记住一件没见过的事。" },
  { t: "Send the earlier turns along with each new request.", ok: true, why: "对。改的是请求层，也就是 messages 本身：聊了六轮，就该带上前面几轮。" },
  { t: "Move to a model with a larger context window.", ok: false, why: "窗口根本没满，四十一个 token 离上限差得太远，大窗口帮不上忙。" },
  { t: "Read every content block in the response.", ok: false, why: "回答完整地读到了，就是一句话。毛病不在读，在发出去的东西里。" }
];

const practice = (
  <Steps key="practice" practiceId="find-it" title="拿一条新的失败" file="CCDV-F Day 27 · 排查单"
    teacher={["该做不做", "tools 里有没有 lookup_claim，描述写清了没有", "请求、工具、响应处理、模型", "把放制度原文的那一行注释掉", "先数 messages 条数，再看 tool_result 的 is_error，再看 stop_reason，最后重发十次"]}
    foot="今晚找一处，故意弄坏，再顺着四层找回来"
    steps={[
      { kind: "pick", label: "起名字", ask: "助手答“已经批了”，可审批系统里那张单还是待审，日志里没有查单的调用。这是哪一种？", outcome: "wrong:kind", hint: "它没去查，凭印象答了", options: [{ text: "幻觉", ok: false }, { text: "该做不做", ok: true }, { text: "格式漂移", ok: false }] },
      { kind: "pick", label: "先看哪里", ask: "请求这一层，你先看哪个字段？", outcome: "wrong:look", hint: "它手里有哪些工具？", options: [{ text: "usage 里的 output_tokens", ok: false }, { text: "tools 里的 name 和 description", ok: true }, { text: "stop_reason 是不是 max_tokens", ok: false }] },
      { kind: "order", label: "排查顺序", ask: "把四层排成查的顺序", outcome: "wrong:order", hint: "便宜的先查，模型最后", options: ["请求", "工具", "响应处理", "模型"], mix: [3, 1, 0, 2] },
      { kind: "pick", label: "故意弄坏", ask: "你想故意弄坏哪一处，练习找它？", options: [{ text: "把放制度原文的那一行注释掉" }, { text: "让工具把异常吞成空列表" }, { text: "只读第一个内容块" }, { text: "不带历史消息" }] },
      { kind: "write", label: "你的顺序", ask: "拿你碰到的一条新失败，写下按什么顺序查、每一步看哪个字段", like: "比如：先数 messages 条数，再看 is_error，再看 stop_reason", hint: "每一步写出具体的字段名", min: 12 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["先看请求", "分四层", "拼起来"]} links={[
    { name: "Claude API errors", from: "Claude 平台文档", note: "看 Common validation errors", url: "https://platform.claude.com/docs/en/api/errors" },
    { name: "Building more effective AI agents", from: "Anthropic YouTube", note: "从 14:15 看起", url: "https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />,
  <SixPage key="six" id="six" first={0} at={[0, 0, 1, 1, 1, 2, 2]} done={[0, 1, 1, 2, 2, 2, 3]} title="六种毛病（上）" />,
  <SixPage key="six2" id="six2" first={3} at={[0, 0, 1, 1, 2, 2, 2]} done={[0, 1, 1, 2, 2, 3, 3]} title="六种毛病（下）" />,
  <SymSlide key="sym" />,
  <XraySlide key="xray" />,
  <Frame key="print" slideId="print" eyebrow="记什么，先打码" title="一个记录函数，逐行看" compact>
    <CodeLens slideId="print" file="log_call.py" lines={PRINT_LINES} notes={[
      { title: "先打码", text: "姓名、卡号、API key 不进日志" },
      { title: "对账用的几项", text: "model、max_tokens、tools 的名字，和你以为的是不是同一份" },
      { title: "先数条数", text: "system 的长度，messages 有几条" },
      { title: "为什么停", text: "stop_reason：答完、截断，还是被拒绝" },
      { title: "usage", text: "input_tokens 小得离谱？开了缓存，要连 cache_read_input_tokens 一起看" },
      { title: "request id", text: "请官方帮忙查某一次请求时，要用它" }
    ]} />
  </Frame>,
  <LayersSlide key="layers" />,
  <BadWays key="req" id="req" eyebrow="请求层" title="三种坏法，都在你的代码里" items={REQ_ITEMS} taught={[0, 1, 2, 2]} />,
  <BadWays key="tool" id="tool" eyebrow="工具层" title="三种坏法，看结果和 id" items={TOOL_ITEMS} taught={[0, 1, 1, 2]} />,
  <BadWays key="resp" id="resp" eyebrow="响应处理层" title="三种坏法，看 content 和 stop_reason" items={RESP_ITEMS} taught={[0, 1, 2, 2]} />,
  <Frame key="model" slideId="model" eyebrow="前三层都没毛病" title="最后才轮到模型" compact>
    <Runner slideId="model" nodes={["重发十次", "改 prompt", "跑评估", "换模型"]} follow={[[0, 0], [0, 1], [1, 1], [1, 2], [1, 3]]} tracks={[
      { name: "十次都错", frames: modelFrames("同一个请求，原样重发十次：十次都是同一种错", "稳定地错：请求在引着它错，补规则和范例") },
      { name: "错了三次", frames: modelFrames("同一个请求，原样重发十次：错了三次", "时对时错：输出不稳，加范例、结构化输出和代码校验") }
    ]} />
  </Frame>,
  <ShrinkSlide key="repro" />,
  <CheckSlide key="check" />,
  <BuildSlide key="build" />,
  <DemoSlide key="demo" />,
  <ExamMaterial key="exam1" id="exam1" eyebrow="一次完整的请求" title="先读材料，再读题" lines={EX1_LINES} ask="Based only on this request, what is missing?" />,
  <ExamOptions key="exam1o" id="exam1o" eyebrow="同一份材料，四个选项" ask="Based only on this request, what is missing?" opts={EX1_OPTS} taught={[0, 1, 2, 3, 2]} />,
  <ExamMaterial key="exam2" id="exam2" eyebrow="一段 trace" title="读一读，哪一行不对" lines={EX2_LINES} ask="Which layer should be fixed first?" />,
  <ExamOptions key="exam2o" id="exam2o" eyebrow="同一段 trace，四个选项" ask="Which layer should be fixed first?" opts={EX2_OPTS} taught={[0, 1, 2, 3, 1]} />,
  practice,
  <Frame key="traps" slideId="traps" eyebrow="分拣" title="这行日志，出在哪一层？" compact>
    <Sorter slideId="traps" at={3} bins={[{ id: "req", name: "请求", note: "发出去的" }, { id: "tool", name: "工具", note: "带回来的" }, { id: "resp", name: "响应处理", note: "代码读的" }, { id: "model", name: "模型", note: "最后才轮到" }]} items={[
      { text: "messages 只有 1 条，可对话已经聊了 6 轮", bin: "req", why: "历史没带，是请求的毛病" },
      { text: "tool_result 的内容是空的，也没有 is_error", bin: "tool", why: "工具的错误被吞了" },
      { text: "没看 stop_reason，就去解析被截断的 JSON", bin: "resp", why: "是代码读响应的毛病，不是模型的" },
      { text: "同一个请求重发十次，有三次格式不对", bin: "model", why: "请求和工具都稳定，只有输出不稳，才算模型" },
      { text: "system 的长度是 0，制度没放进去", bin: "req", why: "资料没进请求" },
      { text: "工具描述没写 claim_id 的格式，模型填了个错的", bin: "tool", why: "描述含糊，要在工具定义里写清" },
      { text: "content 有两块，代码只显示了第一块", bin: "resp", why: "按 type 处理每一块" },
      { text: "前三层都查过，换个说法就答错", bin: "model", why: "前三层排除了，才轮到 prompt 和模型" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
