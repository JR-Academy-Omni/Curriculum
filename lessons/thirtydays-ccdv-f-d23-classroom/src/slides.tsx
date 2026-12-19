import { type ReactNode, useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide, useOpened } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Runner, Say, Sorter, SpotLine, Steps, Switch, Tabs } from "./play";

/** Follows the teacher in class (one value per spoken part); the learner's own click wins until the next part. */
function useTaught<T>(slideId: string, taught: T[], initial: T) {
  const step = useStep(slideId);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<T | null>(null);
  useEffect(() => setOwn(null), [step]);
  const now = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : initial);
  return [now, setOwn] as const;
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame slideId="welcome" eyebrow="开场 · 第 23 天，共 30 天" tone="night"
      backdrop={<CoverScene orbit={["挂件", "报表", "key", "账单"].map((text) => ({ text }))}><CoverSlab big={<>周六<br />周日</>} stamp="没人跑过" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">账单跳了，<br />谁在花钱</h1>
        <p className="lead cover-in">钥匙放哪儿，<br />谁拿得到</p>
        <p className={`cover-take ${lift(step, 4)}`}>今天带走：一张 <b>key 体检单</b></p>
      </div>
    </Frame>
  );
}

/* 浏览器里的 key：同一个聊天框，三种做法，打开开发者工具看看 */
const WAYS = ["写在前端", "混淆一下", "走自己的服务端"];
type Look = { tab: number; level: number };

function LeakSlide() {
  const [{ tab, level }, setOwn] = useTaught<Look>("leak", [{ tab: 0, level: 0 }, { tab: 0, level: 1 }, { tab: 0, level: 1 }, { tab: 1, level: 1 }, { tab: 1, level: 2 }, { tab: 2, level: 1 }, { tab: 2, level: 1 }], { tab: 0, level: 0 });
  const second = tab === 1 && level === 1;
  const done = tab === 2 ? level >= 1 : tab === 1 ? level >= 2 : level >= 1;
  const say = level === 0 ? "页面看着一切正常。打开开发者工具看看" : tab === 0 ? "key 就在请求头里，一个字不少" : tab === 1 ? (level === 1 ? "一串乱码。再点一下，看它发出去的请求" : "解开以后，key 还是原样") : "只有用户那句话，没有 key";
  return (
    <Frame slideId="leak" eyebrow="同一个聊天框，三种做法" title="打开开发者工具看看" compact>
      <Tabs names={WAYS} now={tab} pick={(i) => setOwn({ tab: i, level: 0 })} />
      <div className="lk-wrap">
        <div className="lk-page" aria-hidden>
          <i className="lk-bar" />
          <i className="lk-bubble" />
          <i className="lk-bubble me" />
          <span className="lk-input">问点什么…</span>
        </div>
        <div className={`lk-tools ${level ? "open" : ""}`} key={`${tab}-${level}`}>
          {level === 0 && <p className="lk-closed">开发者工具，还没打开</p>}
          {level > 0 && tab === 0 && <><code className="lk-line">POST api.anthropic.com/v1/messages</code><code className="lk-line hot">x-api-key: sk-ant-…7Hq</code></>}
          {level > 0 && tab === 1 && <>
            <code className="lk-line">const k = atob(&quot;c2stYW50LQ…&quot;)</code>
            {level > 1 && <><code className="lk-line">POST api.anthropic.com/v1/messages</code><code className="lk-line hot">x-api-key: sk-ant-…7Hq</code></>}
          </>}
          {level > 0 && tab === 2 && <><code className="lk-line">POST /api/chat</code><code className="lk-line ok">{`{ "message": "你好" }`}</code><span className="lk-tag">没有 key</span></>}
        </div>
      </div>
      <div className="row lk-ctl">
        {level === 0 || second
          ? <button type="button" className="big-btn run-btn" onClick={() => setOwn({ tab, level: level + 1 })}>{level === 0 ? "打开开发者工具" : "再点一下：看发出去的请求"}</button>
          : <button type="button" className="big-btn ghost run-btn" onClick={() => setOwn({ tab, level: 0 })}>合上，再来一次</button>}
        <Say className={done ? (tab === 2 ? "lk-good" : "lk-bad") : ""}>{say}</Say>
      </div>
    </Frame>
  );
}

/* 三个站，一把钥匙：点哪一站，就把钥匙放进哪一站 */
const STATIONS = [
  { n: "浏览器", note: "用户的电脑", tone: "bad", say: "红灯：用户按一下 F12，钥匙就被拿走了" },
  { n: "Claude", note: "只认钥匙，不替你收着", tone: "warn", say: "Claude 这一站只认钥匙。钥匙得有人带过去，这个人要靠得住" },
  { n: "你的服务端", note: "只有你能进", tone: "good", say: "绿灯：钥匙只在服务端，用户碰不到" }
];
type Place = { at: number; limit: boolean };

function PathSlide() {
  const [{ at, limit }, setOwn] = useTaught<Place>("path", [{ at: -1, limit: false }, { at: 0, limit: false }, { at: 1, limit: false }, { at: 2, limit: false }, { at: 2, limit: true }], { at: -1, limit: false });
  const order = [0, 2, 1];
  const legs = at === 2 && limit;
  return (
    <Frame slideId="path" eyebrow="一条调用路径，三个站" title="钥匙放在哪一站？" compact>
      <div className="pt-hand">{at < 0 ? <span className="pt-key">sk-ant-…</span> : <span className="pt-gone">钥匙放进「{STATIONS[at].n}」了</span>}</div>
      <div className="pt-row">
        {order.map((i, k) => (
          <div key={i} className="pt-slot">
            {k > 0 && <span className="pt-arrow" aria-hidden>→</span>}
            {k > 0 && legs && <em className="pt-leg">{k === 1 ? "带登录态" : "带 key"}</em>}
            <button type="button" data-a={import.meta.env.DEV ? (i === 2 ? "1" : "0") : undefined} className={`pt-node ${at === i ? STATIONS[i].tone : ""}`} aria-pressed={at === i} onClick={() => setOwn({ at: i, limit: false })}>
              {at === i && <span className="pt-key in">sk-ant-…</span>}
              <b>{STATIONS[i].n}</b><span>{STATIONS[i].note}</span>
              {i === 2 && at === 2 && limit && <em className="pt-limit">每人每天 20 条</em>}
            </button>
          </div>
        ))}
      </div>
      <div className="row pt-ctl">
        {at === 2 ? <Switch on={limit} onChange={(v) => setOwn({ at: 2, limit: v })}>按登录的用户限额</Switch> : null}
        <Say>{at < 0 ? "钥匙在你手里。点一站，把它放进去" : legs ? "浏览器到服务端带登录态，服务端到 Claude 才带 key" : STATIONS[at].say}</Say>
      </div>
    </Frame>
  );
}

const proxy = (
  <Frame key="proxy" slideId="proxy" eyebrow="钥匙在服务端，服务端当中间人" title="一个请求怎么走" tone="night" compact>
    <Runner slideId="proxy" nodes={["浏览器", "你的服务端", "Claude"]} follow={[[0, 0], [0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0], [1, 3]]} tracks={[
      { name: "完整的代理", frames: [
        { on: 0, say: "访客在挂件里敲了一句话", log: "POST /api/chat  Cookie: session=…" },
        { on: 1, say: "服务端认人：这个登录态是谁的？", log: "user = 这位已登录的访客", tone: "good" },
        { on: 1, say: "查今天问了几次，没超限，记一笔", log: "第 7 次，上限 50；已写日志", tone: "good" },
        { on: 2, say: "服务端取出 key，自己发起新请求", log: "POST /v1/messages  key 由服务端加上", tone: "good" },
        { on: 0, say: "回答一段一段转给浏览器", log: "stream: 你好，有什么可以帮你…", tone: "good" }
      ] },
      { name: "只转发的代理", frames: [
        { on: 0, say: "谁都能发：一个脚本，没有登录", log: "POST /api/chat  (没有登录态)", tone: "warn" },
        { on: 1, say: "代理不认人，也不限额", log: "no login check · no limit", tone: "bad" },
        { on: 2, say: "照样替它加上 key，去调 Claude", log: "key 由代理加上", tone: "bad" },
        { on: 0, say: "账单上多一笔，钱是你的", log: "用量一路涨，没人知道是谁", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

/* 提交了，又删了：翻历史、翻克隆、换新的 */
type Hunt = { h: boolean; c: boolean; r: boolean };
const NONE: Hunt = { h: false, c: false, r: false };
const SEEN: Hunt = { h: true, c: false, r: false };
const BOTH: Hunt = { h: true, c: true, r: false };
const DONE: Hunt = { h: true, c: true, r: true };

function GitSlide() {
  const [{ h, c, r }, setOwn] = useTaught<Hunt>("git", [NONE, SEEN, BOTH, BOTH, DONE, DONE, DONE], NONE);
  return (
    <Frame slideId="git" eyebrow="key 提交了，一小时后删掉" title="它安全了吗？" tone="night" compact>
      <div className="gt-time"><div className="hot">10:02　提交了 key</div><div>10:30　同事拉过代码</div><div>11:05　发现，删掉</div></div>
      <div className="gt-grid">
        <div className={`gt-card ${h ? (r ? "dead" : "found") : ""}`}><h2>仓库历史</h2>{h ? <><code>+ ANTHROPIC_API_KEY=sk-ant-…7Hq</code><span>{r ? "拿到也用不了" : "还在，git log 一翻就有"}</span></> : <span className="gt-ask">？</span>}</div>
        <div className={`gt-card ${c ? (r ? "dead" : "found") : ""}`}><h2>同事的克隆</h2>{c ? <><code>+ ANTHROPIC_API_KEY=sk-ant-…7Hq</code><span>{r ? "拿到也用不了" : "在他电脑上，你删不到"}</span></> : <span className="gt-ask">？</span>}</div>
        <div className={`gt-card gt-key ${r ? "off" : "live"}`}><h2>老钥匙</h2><b>{r ? "已作废" : "有效"}</b><span>{r ? "新的那把，只放在环境变量里" : "谁拿到，谁就能用"}</span></div>
      </div>
      <div className="gt-btns">
        <button type="button" className="big-btn ghost run-btn" onClick={() => setOwn({ h: true, c, r })}>去翻历史</button>
        <button type="button" className="big-btn ghost run-btn" onClick={() => setOwn({ h, c: true, r })}>去翻同事的克隆</button>
        <button type="button" data-a={import.meta.env.DEV ? "1" : undefined} className="big-btn run-btn" onClick={() => setOwn({ h, c, r: true })}>作废，换一把新的</button>
      </div>
    </Frame>
  );
}

/* 八个地方，哪些能放 key：先猜，再点开 */
const PLACES = [
  { name: "运行时的环境变量", ok: true, why: "key 在机器上注入，仓库里只有变量名", at: 1 },
  { name: "云上的密钥管理服务", ok: true, why: "集中保管，有权限，有读取记录", at: 2 },
  { name: "CI 里的加密 secret", ok: true, why: "跑流水线时才解开给任务", at: 3 },
  { name: "提交进仓库的 .env", ok: false, why: "进了仓库就当泄露，要写进忽略清单", at: 4 },
  { name: "Dockerfile 里的 ENV", ok: false, why: "key 写进镜像的层，镜像到哪 key 到哪", at: 5 },
  { name: "日志和错误上报", ok: false, why: "整个请求头一打印，key 就进了日志平台", at: 6 },
  { name: "群里的截图和聊天", ok: false, why: "发出去就不归你管了", at: 7 },
  { name: "system prompt 里", ok: false, why: "官方点了名：key 不进 prompt", at: 7 }
];

function StoreSlide() {
  const { isOpen, open } = useOpened("store");
  return (
    <Frame slideId="store" eyebrow="哪些地方能放 key" title="先猜，再点开" compact>
      <div className="st-grid">
        {PLACES.map((p, i) => {
          const on = isOpen(String(i), p.at);
          return (
            <button key={p.name} type="button" data-a={import.meta.env.DEV ? (p.ok ? "1" : "0") : undefined} className={`st-card ${on ? (p.ok ? "ok" : "no") : ""}`} aria-pressed={on} onClick={() => open(String(i))}>
              <b>{p.name}</b>
              <span className={on ? "" : "st-ask"}>{on ? `${p.ok ? "能放" : "别放"}：${p.why}` : "点开，看看能不能放"}</span>
            </button>
          );
        })}
      </div>
    </Frame>
  );
}

/* 三种 key，各给谁用：点一件事，看哪把会停 */
type KEv = "leave" | "svc" | "exp" | null;
type KState = { ev: KEv; focus: number };
const KINDS = [
  { name: "personal key", sub: "以你的身份干活，带你的角色", who: "给自己用的小工具" },
  { name: "service account key", sub: "属于一个不是真人的服务账号", who: "给没人盯着的共用程序" },
  { name: "workspace key（旧）", sub: "不属于任何人，只属于一个 workspace", who: "旧项目留着，慢慢换掉" }
];
const EVENTS: { id: Exclude<KEv, null>; name: string }[] = [{ id: "leave", name: "创建者离职" }, { id: "svc", name: "服务账号被归档" }, { id: "exp", name: "到了有效期" }];
const OUT: Record<Exclude<KEv, null>, [string, string][]> = {
  leave: [["stop", "跟着人走，停了"], ["keep", "照常工作"], ["warn", "照常工作，可没人认领"]],
  svc: [["keep", "不受影响"], ["stop", "跟着停了"], ["keep", "不受影响"]],
  exp: [["stop", "过期了，返回 401"], ["stop", "过期了，返回 401"], ["stop", "过期了，返回 401"]]
};
const KSAY = { none: "点上面的一件事，看哪把 key 会停", leave: "人走了，只有 personal key 跟着停", svc: "服务账号归档，只有它自己的 key 停", exp: "有效期一到就是 401，只能建新的" };

function KindsSlide() {
  const [{ ev, focus }, setOwn] = useTaught<KState>("kinds", [
    { ev: null, focus: -1 }, { ev: null, focus: 0 }, { ev: null, focus: 1 }, { ev: null, focus: 2 }, { ev: "leave", focus: -1 },
    { ev: "leave", focus: 2 }, { ev: "svc", focus: -1 }, { ev: "exp", focus: -1 }, { ev: "exp", focus: -1 }, { ev: "exp", focus: -1 }
  ], { ev: null, focus: -1 });
  return (
    <Frame slideId="kinds" eyebrow="三种 key，各给谁用" title="发生一件事，哪把会停？" compact>
      <div className="kd-events">
        {EVENTS.map((e) => <button key={e.id} type="button" className={ev === e.id ? "on" : ""} aria-pressed={ev === e.id} onClick={() => setOwn({ ev: ev === e.id ? null : e.id, focus: -1 })}>{e.name}</button>)}
      </div>
      <div className="kd-cards">
        {KINDS.map((k, i) => {
          const out = ev ? OUT[ev][i] : null;
          return (
            <button key={k.name} type="button" className={`kd-card ${out ? out[0] : ""} ${focus === i ? "focus" : ""}`} aria-pressed={focus === i} onClick={() => setOwn({ ev, focus: i })}>
              <h2>{k.name}</h2>
              <p>{k.sub}</p>
              <p className="kd-who">{k.who}</p>
              <span className="kd-state">{out ? out[1] : "有效"}</span>
            </button>
          );
        })}
      </div>
      <Say>{KSAY[ev ?? "none"]}</Say>
    </Frame>
  );
}

function TwoSlide() {
  return (
    <Frame slideId="two" eyebrow="两种 key，名字像，活不一样" title="这件事，用哪一种？" compact>
      <Sorter slideId="two" at={5} bins={[{ id: "dev", name: "Developer key", note: "调模型" }, { id: "adm", name: "Admin key", note: "管组织" }, { id: "con", name: "只能去 Console", note: "Admin 也做不到" }]} items={[
        { text: "回答客户的问题", bin: "dev", why: "调模型，用 Developer key" },
        { text: "把离职同事移出组织", bin: "adm", why: "管成员，是 Admin key 的活" },
        { text: "每晚批量总结当天的工单", bin: "dev", why: "还是调模型，Messages 这类" },
        { text: "列出组织里所有 workspace", bin: "adm", why: "看组织的结构，Admin key" },
        { text: "新建一把 key", bin: "con", why: "Admin API 建不了，只能去 Console 点" },
        { text: "停用一把旧 key", bin: "adm", why: "改名、停用，Admin API 都行" },
        { text: "查看上个月的用量和费用", bin: "adm", why: "报表归 Admin key 管" }
      ]} done="调模型的用 Developer，管组织的用 Admin，新建要去 Console" />
    </Frame>
  );
}

const wif = (
  <Frame key="wif" slideId="wif" eyebrow="不存长期的 key" title="拿身份证明，换短期令牌" tone="night" compact>
    <Runner slideId="wif" nodes={["CI 任务", "平台", "Claude"]} follow={[[0, 0], [0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 2], [1, 2]]} tracks={[
      { name: "WIF：不存 key", frames: [
        { on: 0, say: "任务启动，手里没有 key", log: "secrets: (空)" },
        { on: 1, say: "平台给任务签一张身份证明", log: "OIDC token：我是这个仓库的这个任务", tone: "good" },
        { on: 2, say: "Claude 按管理员写好的规则核对", log: "规则：这个仓库的任务 → 某个服务账号", tone: "good" },
        { on: 0, say: "拿到短期令牌，开始调用", log: "access token（很快失效）", tone: "good" }
      ] },
      { name: "存一把长期 key", frames: [
        { on: 0, say: "key 存在 CI 的 secrets 里", log: "ANTHROPIC_API_KEY（长期有效）", tone: "warn" },
        { on: 1, say: "每次运行，都从设置里读出来", log: "谁能看 CI 设置，谁就碰得到", tone: "warn" },
        { on: 2, say: "一直有效，直到有人记得去轮换", tone: "bad" }
      ] }
    ]} />
  </Frame>
);

/* 同一个 workspace，还是各用各的：压测脚本失控时，线上还剩多少 */
type Split = [boolean, boolean];

function WspSlide() {
  const [[sep, cap], setOwn] = useTaught<Split>("wsp", [[false, false], [false, false], [true, false], [true, false], [true, true], [true, true], [true, true]], [false, false]);
  const safe = sep && cap;
  return (
    <Frame slideId="wsp" eyebrow="压测脚本的循环写错了" title={safe ? "线上不受影响" : "线上被挤掉了"} compact>
      <div className="ws-sw">
        <Switch on={sep} onChange={(v) => setOwn([v, cap])}>各用各的 workspace 和 key</Switch>
        <Switch on={cap} onChange={(v) => setOwn([sep, v])}>给测试设上限</Switch>
      </div>
      <div className="ws-bar" aria-label="组织的限额">
        <div className={`ws-prod ${safe ? "" : "squeezed"}`}><span>线上</span></div>
        <div className={`ws-test ${cap && sep ? "capped" : "run"}`}><span>测试脚本</span></div>
        {safe && <div className="ws-free"><span>余量</span></div>}
      </div>
      <div className="ws-note">
        <span className="ws-chip">{sep ? "两个 workspace，两把 key" : "同一个 workspace，同一把 key"}</span>
        <span className="ws-chip">{cap && sep ? "测试有自己的上限" : "测试没有上限，能吃满组织的额度"}</span>
        <span className={`ws-chip ${safe ? "good" : "bad"}`}>{safe ? "线上请求照常" : "线上请求失败"}</span>
      </div>
      <Say>{!sep ? "共用一个格子，脚本一失控，线上跟着遭殃" : !cap ? "分开了，可没有上限，还是能吃光组织的额度" : "脚本只撞自己那堵墙，线上照常"}</Say>
    </Frame>
  );
}

/* 轮换：两种情形，先后顺序相反 */
type Rot = { tr: number; at: number };
const ROT_STEPS = [
  ["新建一把", "部署新的", "确认没人用旧的", "停用旧的"],
  ["停用旧的", "新建一把", "部署新的", "查用量和日志"]
];
const ROT_STATE = [
  [["照常", "有效", "没有外人"], ["照常", "有效", "没有外人"], ["照常", "有效", "没有外人"], ["照常", "有效", "没有外人"], ["照常", "已停用，可撤销", "没有外人"]],
  [["照常", "有效", "正在用你的钱"], ["中断", "已停用", "拿不动了"], ["中断", "已停用", "拿不动了"], ["恢复", "已停用", "拿不动了"], ["恢复", "已停用", "拿不动了"]]
];
const ROT_SAY = [["正常轮换：先备好新的，旧的先不动", "新旧两把有一小段重叠，服务不断", "漏了的老脚本，这时发现最便宜", "旧的停用，能撤销；没人报错，再删除"], ["怀疑泄露：每多一分钟，别人多花一分钟", "先堵上：服务断一会儿，也值得", "新的部署出去，服务恢复", "最后回头查，对方调用了什么"]];

function RotateSlide() {
  const [{ tr, at }, setOwn] = useTaught<Rot>("rotate", [{ tr: 0, at: -1 }, { tr: 0, at: 0 }, { tr: 0, at: 1 }, { tr: 0, at: 2 }, { tr: 0, at: 3 }, { tr: 1, at: -1 }, { tr: 1, at: 3 }, { tr: 1, at: 3 }], { tr: 0, at: -1 });
  const [svc, old, out] = ROT_STATE[tr][at + 1];
  const end = at === 3;
  return (
    <Frame slideId="rotate" eyebrow="换 key 的两种情形" title="顺序不一样" compact>
      <Tabs names={["正常轮换", "怀疑泄露"]} now={tr} pick={(i) => setOwn({ tr: i, at: -1 })} />
      <div className="rt-steps">
        {ROT_STEPS[tr].map((name, i) => <div key={name} className={`rt-step ${i < at ? "done" : i === at ? "now" : ""}`}><i>第 {i + 1} 步</i><b>{name}</b></div>)}
      </div>
      <div className="rt-status">
        <div className={`rt-pill ${svc === "中断" ? "bad" : ""}`}><i>服务</i><b>{svc}</b></div>
        <div className="rt-pill"><i>旧 key</i><b>{old}</b></div>
        <div className={`rt-pill ${out === "正在用你的钱" ? "bad" : ""}`}><i>外人</i><b>{out}</b></div>
      </div>
      <div className="row rt-ctl">
        <button type="button" className="big-btn step-btn" onClick={() => setOwn({ tr, at: end ? -1 : at + 1 })}>{end ? "再看一遍" : at < 0 ? "开始" : "下一步"}</button>
        <Say>{at < 0 ? (tr === 0 ? "没出事，只是到了该换的时候" : "账单说，这把 key 已经在别人手里") : ROT_SAY[tr][at]}</Say>
      </div>
    </Frame>
  );
}

/* 周末两晚的用量：按时间、按 workspace、按 key 缩小范围，再用花费上限压住 */
const DAYS = ["五·白", "五·夜", "六·白", "六·夜", "日·白", "日·夜", "一·晨"];
const USE = [26, 8, 30, 92, 28, 100, 24];
const SPIKE = [3, 5];
const CAP_AT = 40;
type Watch = { tab: number; cap: boolean };
const WATCH_ROWS = [
  [["周六夜", "高峰"], ["周日夜", "高峰"], ["白天", "跟着上班走"]],
  [["线上 workspace", "涨"], ["开发 workspace", "平"]],
  [["chat-widget（挂件）", "涨"], ["nightly-report", "平"], ["key1、test……", "认不出来"]]
];

function WatchSlide() {
  const [{ tab, cap }, setOwn] = useTaught<Watch>("watch", [{ tab: 0, cap: false }, { tab: 0, cap: false }, { tab: 1, cap: false }, { tab: 2, cap: false }, { tab: 2, cap: false }, { tab: 2, cap: true }, { tab: 2, cap: true }], { tab: 0, cap: false });
  return (
    <Frame slideId="watch" eyebrow="账单为什么涨" title={cap ? "高峰被压在线下" : "一层层缩小范围"} tone="night" compact>
      <Tabs names={["按时间", "按 workspace", "按 key"]} now={tab} pick={(i) => setOwn({ tab: i, cap })} />
      <div className="wc-wrap">
        <div className="wc-chart">
          <div className="wc-bars">
            {USE.map((v, i) => <div key={DAYS[i]} className={`wc-bar ${tab > 0 && SPIKE.includes(i) ? "hot" : ""}`} style={{ height: `${cap ? Math.min(v, CAP_AT) : v}%` }} />)}
            {cap && <div className="wc-line" style={{ bottom: `${CAP_AT}%` }}><span>月度花费上限</span></div>}
          </div>
          <div className="wc-labels">{DAYS.map((d) => <span key={d}>{d}</span>)}</div>
        </div>
        <div className="wc-side">
          {WATCH_ROWS[tab].map(([name, state]) => <div key={name} className={`wc-row ${state === "涨" || state === "高峰" ? "hot" : ""}`}><b>{name}</b><span>{state}</span></div>)}
          <Switch on={cap} onChange={(v) => setOwn({ tab, cap: v })}>设月度花费上限</Switch>
        </div>
      </div>
    </Frame>
  );
}

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="小李下周离职" compact>
      <ExamQuestion practiceId="night-job"
        en="A nightly reporting job runs on one engineer's personal API key, and that engineer leaves the company next week. What is the best fix?"
        zh="一个每晚跑的报表程序，用的是某位工程师的 personal API key，这位工程师下周离职。最好怎么办？"
        options={[
          { en: "Ask the engineer to leave the key behind so that the team can keep using it.", zh: "请他把 key 留下，大家接着用。", outcome: "wrong:share" },
          { en: "Switch to a service account key kept in a secret manager, confirm the job runs, then disable the old key.", zh: "换成 service account key，放进密钥管理，确认跑通，再停掉旧的。", outcome: "correct" },
          { en: "Switch the job to an Admin key, because it does not expire.", zh: "换成 Admin key，反正它不会过期。", outcome: "wrong:admin" },
          { en: "Hard-code a new key into the script so that nobody forgets where it is.", zh: "把新 key 写死在脚本里，免得谁忘了放哪儿。", outcome: "wrong:hard" }
        ]} />
    </Frame>
  );
}

const demo = (
  <Frame key="demo" slideId="demo" eyebrow="老师给这家公司体检" title="搜到三处，一处一处过" tone="night" compact>
    <Runner slideId="demo" nodes={["搜一遍", "后端", "压测脚本", "前端产物", "workspace"]} follow={[[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7]]} tracks={[{ name: "体检", frames: [
      { on: 0, say: "全局搜 sk-ant-，搜到三处", log: "$ grep -rn sk-ant- ." },
      { on: 1, say: "后端读环境变量，只有变量名，没事", log: "server.js: process.env.ANTHROPIC_API_KEY", tone: "good" },
      { on: 2, say: "压测脚本里写死了完整的 key，还进过仓库", log: "load-test.js: apiKey: \"sk-ant-…\"", tone: "bad" },
      { on: 2, say: "按泄露处理：先停用，再换新的，改读环境变量", log: "Console：停用旧的，新建一把", tone: "good" },
      { on: 3, say: "前端构建产物里，也有一把", log: "dist/chat-widget.js: sk-ant-…", tone: "bad" },
      { on: 3, say: "调用挪到 /api/chat，这一把也停用", log: "浏览器 → /api/chat（登录、限额）→ 服务端加 key", tone: "good" },
      { on: 4, say: "开发和线上，共用一个 workspace", log: "workspace: shared", tone: "bad" },
      { on: 4, say: "拆开：各一个 workspace，各一把 key，限额各设", log: "dev 和 prod，上限各自设", tone: "good" }
    ] }]} />
  </Frame>
);

/* 考试材料：前端代码 + 这把 key 的用量曲线；两问共用 */
const EXAM_BARS = [26, 8, 30, 94, 28, 100];
const EXAM_DAYS = ["Fri", "Sat", "Sun"];
const CODE_FULL = ["// chat-widget.js (sent to every visitor)", "const client = new Anthropic({", "  apiKey: \"sk-ant-…\",", "  dangerouslyAllowBrowser: true,", "});"];
const CODE_MINI = ["  apiKey: \"sk-ant-…\",", "  dangerouslyAllowBrowser: true,"];

function ExamMaterial({ mini }: { mini?: boolean }) {
  return (
    <div className={`xm-mat ${mini ? "mini" : ""}`}>
      <div className="xm-code">{(mini ? CODE_MINI : CODE_FULL).map((l) => <code key={l}>{l}</code>)}</div>
      <div className="xm-chart" aria-label="Usage of this key">
        <div className="xm-bars">{EXAM_BARS.map((v, i) => <i key={i} className={i === 3 || i === 5 ? "hot" : ""} style={{ height: `${v}%` }} />)}</div>
        <div className="xm-days">{EXAM_DAYS.map((d) => <span key={d}>{d}</span>)}</div>
        <p>Usage of this key, day and night</p>
      </div>
    </div>
  );
}

type XOpt = { t: string; ok: boolean; why: string };

function ExamBoard({ id, eyebrow, title, mini, ask, opts, taught }: { id: string; eyebrow: string; title: string; mini?: boolean; ask: string; opts: XOpt[]; taught: number[] }) {
  const step = useStep(id);
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const sel = own ?? (isClassroom && Number.isFinite(step) ? taught[Math.min(step, taught.length - 1)] : -1);
  return (
    <Frame slideId={id} eyebrow={eyebrow} title={title} compact>
      <ExamMaterial mini={mini} />
      <p className="xm-ask">{ask}</p>
      <div className="xm-opts">{opts.map((o, i) => (
        <button key={o.t} type="button" data-a={import.meta.env.DEV ? (o.ok ? "1" : "0") : undefined} className={sel === i ? (o.ok ? "yes" : "no") : ""} aria-pressed={sel === i} onClick={() => setOwn(i)}><i>{"ABCD"[i]}</i>{o.t}</button>
      ))}</div>
      <p className="xm-why" role="status">{sel >= 0 ? opts[sel].why : "点一个选项，看它为什么对或不对"}</p>
    </Frame>
  );
}

const exam1 = (
  <ExamBoard key="exam1" id="exam1" eyebrow="同一份材料，第一问" title="最先做什么？"
    ask="Nobody ran anything over the weekend. What should you do FIRST?" taught={[-1, -1, 0, 1, 3, 2]}
    opts={[
      { t: "Add a per-visitor limit to the chat widget", ok: false, why: "限额写在前端，拿着 key 的人直接对 Claude 发请求，一点也拦不住。" },
      { t: "Rewrite the widget to call your own server", ok: false, why: "方向对，是根本的改法，可要写代码、上线。这段时间 key 还在被人用，first 问的不是它。" },
      { t: "Disable the key in the Console and create a new one", ok: true, why: "对。一分钟，别人手里那把立刻作废。先止血，再治本。" },
      { t: "Ask everyone to check their laptops for scripts", ok: false, why: "材料说了没人跑过东西，key 在访客都能下载的文件里，查电脑查错了地方。" }
    ]} />
);

const exam2 = (
  <ExamBoard key="exam2" id="exam2" eyebrow="同一份材料，第二问" title="根本的改法" mini
    ask="The key has been replaced. Which change fixes the underlying problem?" taught={[-1, -1, 0, 2, 3, 1, 1]}
    opts={[
      { t: "Rotate the key every week", ok: false, why: "被偷的 key 活得短了，新 key 照样写在前端。窗口缩小了，洞还在。" },
      { t: "Call your own server, which checks the user and adds the key", ok: true, why: "对。key 挪到服务端，访客只剩登录态，认人、限额、日志都在你手里。" },
      { t: "Put the new key in a .env file that the build bundles into the page", ok: false, why: "打进构建，就是写进浏览器下载的文件，和写死没有区别。" },
      { t: "Obfuscate chat-widget.js and rename the variable", ok: false, why: "多花攻击者几分钟，请求头里的 key 还是原样。" }
    ]} />
);

const practice = (
  <Steps key="practice" practiceId="key-audit" title="你的 key 体检单" file="CCDV-F Day 23 · key 体检单"
    teacher={["源码和历史、构建产物、脚本和配置", "先在 Console 停用，换新的，放进环境变量", "开发和线上各用各的 workspace 和 key，上限分开设", "浏览器 → 带登录态到你的服务端 → 服务端加上 key → Claude", "测试脚本里写死的 key"]}
    foot="回去搜一遍 sk-ant，十分钟的事"
    steps={[
      { kind: "multi", label: "搜哪里", ask: "体检要搜哪些地方？", outcome: "wrong:where", hint: "key 不只藏在源码里", keep: "源码和历史、构建产物、脚本和配置", options: [{ text: "源码和 git 历史", ok: true }, { text: "前端构建产物", ok: true }, { text: "测试脚本和 CI 配置", ok: true }, { text: "只搜 src 目录", ok: false }, { text: "只搜今天的改动", ok: false }] },
      { kind: "pick", label: "找到一把以后", ask: "在测试脚本里找到一把完整的 key，怎么办？", outcome: "wrong:delete", hint: "删掉的东西，历史里还在", options: [{ text: "把那一行删掉，再提交一次", ok: false }, { text: "先在 Console 停用，换新的，放进环境变量", ok: true }, { text: "改成注释，先留着备用", ok: false }] },
      { kind: "pick", label: "环境怎么分", ask: "开发和线上，怎么分？", outcome: "wrong:env", hint: "测试脚本跑疯了，不该碰到线上", options: [{ text: "共用一个 workspace，靠名字区分", ok: false }, { text: "各用各的 workspace 和 key，上限分开设", ok: true }, { text: "开发直接用线上的 key，省一把", ok: false }] },
      { kind: "order", label: "调用路径", ask: "把调用路径排好顺序，点的先后就是顺序", outcome: "wrong:path", hint: "钥匙最后才出现", options: ["浏览器", "带登录态到你的服务端", "服务端加上 key", "Claude"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "我最可能漏的地方", ask: "你的项目里，最可能漏 key 的地方是哪儿？", outcome: "wrong:mine", like: "比如：前端的 .env 文件，被一起打包进了构建产物", hint: "写具体：哪个文件，哪个环节", min: 8 }
    ]} />
);

/* 找茬：三段常见的写法，各有一行有问题 */
const TRAPS: { name: string; lines: string[]; bad: number; hit: string; at: number }[] = [
  { name: "Dockerfile", lines: ["FROM node:22-slim", "WORKDIR /app", "COPY . .", "ENV ANTHROPIC_API_KEY=sk-ant-…", "CMD [\"node\", \"server.js\"]"], bad: 3, hit: "ENV 会写进镜像，key 跟着镜像走", at: 1 },
  { name: "出错日志", lines: ["const headers = {", "  \"x-api-key\": process.env.KEY,", "};", "try { return await post(URL, headers); }", "catch (e) { logger.error({ headers, e }); }"], bad: 4, hit: "整个 headers 进了日志，key 也在里面", at: 3 },
  { name: "服务端代理", lines: ["app.post(\"/api/chat\", async (req, res) => {", "  const u = await requireLogin(req);", "  await checkLimit(u.id);", "  const h = {...req.headers, \"x-api-key\": k};", "  const out = await post(URL, h, req.body);"], bad: 3, hit: "展开 req.headers，浏览器的头原样转给了 Claude", at: 5 }
];
const TRAP_TAUGHT = [0, 0, 1, 1, 2, 2];

function TrapsSlide() {
  const step = useStep("traps");
  const { isClassroom } = useLesson();
  const [own, setOwn] = useState<number | null>(null);
  useEffect(() => setOwn(null), [step]);
  const tab = own ?? (isClassroom && Number.isFinite(step) ? TRAP_TAUGHT[Math.min(step, TRAP_TAUGHT.length - 1)] : 0);
  const t = TRAPS[tab];
  return (
    <Frame slideId="traps" eyebrow="找茬：每段有一行有问题" title="点出那一行" tone="night" compact>
      <Tabs names={TRAPS.map((x) => x.name)} now={tab} pick={setOwn} />
      <SpotLine key={tab} slideId="traps" at={t.at} lines={t.lines} bad={t.bad} hit={t.hit} />
    </Frame>
  );
}

const wrap = (
  <WrapSlide key="wrap" big={["登录态", "在服务端", "分先后"]} links={[
    { name: "API keys", from: "Claude 文档", note: "看 Key types", url: "https://platform.claude.com/docs/en/manage-claude/api-keys" },
    { name: "安全部署 AI agent", from: "Claude 文档", note: "看 The proxy pattern", url: "https://code.claude.com/docs/en/agent-sdk/secure-deployment" },
    { name: "Admin API", from: "Claude 文档", note: "看 API keys 一节", url: "https://platform.claude.com/docs/en/manage-claude/admin-api" }
  ]} />
);

export const slides: ReactNode[] = [
  <WelcomeSlide key="welcome" />, <LeakSlide key="leak" />, <PathSlide key="path" />, proxy, <GitSlide key="git" />, <StoreSlide key="store" />, <KindsSlide key="kinds" />,
  <TwoSlide key="two" />, wif, <WspSlide key="wsp" />, <RotateSlide key="rotate" />, <WatchSlide key="watch" />, <CheckSlide key="check" />, demo, exam1, exam2, practice,
  <TrapsSlide key="traps" />, wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
