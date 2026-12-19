import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import { ExamQuestion, WrapSlide } from "./cert";
import CoverScene from "./components/CoverScene";
import { Frame, lift } from "./kit";
import { useLesson, useStep } from "./lessonContext";
import { CoverSlab, Runner, Say, Sorter, Steps, Switch, Tabs, Verdicts } from "./play";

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
      backdrop={<CoverScene orbit={["前端", "仓库", "Admin key", "轮换"].map((text) => ({ text }))}><CoverSlab big={<>sk-ant-<br />api03-…</>} stamp="挂在门口了" tone="coral" /></CoverScene>}>
      <div className="cover-copy">
        <h1 className="hero-title cover-in">钥匙，<br />别挂在大门口</h1>
        <p className="lead cover-in">两种 key，<br />各放各的地方</p>
        <p className={`cover-take ${lift(step, 2)}`}>今天带走：一张 <b>key 体检单</b></p>
      </div>
    </Frame>
  );
}

/* 浏览器里的 key：同一个聊天框，三种做法，打开开发者工具看看 */
const WAYS = ["写在前端", "混淆一下", "走自己的服务端"];
type Look = { tab: number; level: number };

function LeakSlide() {
  const [{ tab, level }, setOwn] = useTaught<Look>("leak", [{ tab: 0, level: 0 }, { tab: 0, level: 1 }, { tab: 1, level: 2 }, { tab: 2, level: 1 }], { tab: 0, level: 0 });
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
          {level > 0 && tab === 0 && <><code className="lk-line">POST api.anthropic.com/v1/messages</code><code className="lk-line hot">x-api-key: sk-ant-api03-7Hq…</code></>}
          {level > 0 && tab === 1 && <>
            <code className="lk-line">const k = atob(&quot;c2stYW50LWFwaTAz…&quot;)</code>
            {level > 1 && <><code className="lk-line">POST api.anthropic.com/v1/messages</code><code className="lk-line hot">x-api-key: sk-ant-api03-7Hq…</code></>}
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
  { n: "Claude", note: "只认钥匙，不替你收着", tone: "warn", say: "Claude 那一站只负责认钥匙。钥匙得有人带过去，这个人要靠得住" },
  { n: "你的服务端", note: "只有你能进", tone: "good", say: "绿灯：钥匙只在服务端，用户碰不到" }
];
type Place = { at: number; limit: boolean };

function PathSlide() {
  const [{ at, limit }, setOwn] = useTaught<Place>("path", [{ at: -1, limit: false }, { at: 0, limit: false }, { at: 1, limit: false }, { at: 2, limit: false }, { at: 2, limit: true }], { at: -1, limit: false });
  const order = [0, 2, 1];
  return (
    <Frame slideId="path" eyebrow="一条调用路径，三个站" title="钥匙放在哪一站？" compact>
      <div className="pt-hand">{at < 0 ? <span className="pt-key">sk-ant-api03-…</span> : <span className="pt-gone">钥匙放进「{STATIONS[at].n}」了</span>}</div>
      <div className="pt-row">
        {order.map((i, k) => (
          <div key={i} className="pt-slot">
            {k > 0 && <span className="pt-arrow" aria-hidden>→</span>}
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
        <Say>{at < 0 ? "钥匙在你手里。点一站，把它放进去" : at === 2 && limit ? "每个请求都先过这里，谁问了多少次，一清二楚" : STATIONS[at].say}</Say>
      </div>
    </Frame>
  );
}

/* 提交了，又删了：翻历史、翻克隆、换新的 */
type Hunt = { h: boolean; c: boolean; r: boolean };

function GitSlide() {
  const [{ h, c, r }, setOwn] = useTaught<Hunt>("git", [{ h: false, c: false, r: false }, { h: true, c: false, r: false }, { h: true, c: true, r: false }, { h: true, c: true, r: true }, { h: true, c: true, r: true }], { h: false, c: false, r: false });
  return (
    <Frame slideId="git" eyebrow="key 提交了，一小时后删掉" title="它安全了吗？" tone="night" compact>
      <div className="gt-time"><div className="hot">10:02　提交了 key</div><div>10:30　同事拉过代码</div><div>11:05　发现，删掉</div></div>
      <div className="gt-grid">
        <div className={`gt-card ${h ? (r ? "dead" : "found") : ""}`}><h2>仓库历史</h2>{h ? <><code>+ ANTHROPIC_API_KEY=sk-ant-api03-7Hq…</code><span>{r ? "拿到也用不了" : "还在，git log 一翻就有"}</span></> : <span className="gt-ask">？</span>}</div>
        <div className={`gt-card ${c ? (r ? "dead" : "found") : ""}`}><h2>同事的克隆</h2>{c ? <><code>+ ANTHROPIC_API_KEY=sk-ant-api03-7Hq…</code><span>{r ? "拿到也用不了" : "在他电脑上，你删不到"}</span></> : <span className="gt-ask">？</span>}</div>
        <div className={`gt-card gt-key ${r ? "off" : "live"}`}><h2>老钥匙</h2><b>{r ? "已停用" : "有效"}</b><span>{r ? "新的那把，只放在环境变量里" : "谁拿到，谁就能用"}</span></div>
      </div>
      <div className="gt-btns">
        <button type="button" className="big-btn ghost run-btn" onClick={() => setOwn({ h: true, c, r })}>去翻历史</button>
        <button type="button" className="big-btn ghost run-btn" onClick={() => setOwn({ h, c: true, r })}>去翻同事的克隆</button>
        <button type="button" data-a={import.meta.env.DEV ? "1" : undefined} className="big-btn run-btn" onClick={() => setOwn({ h, c, r: true })}>换一把新的</button>
      </div>
    </Frame>
  );
}

function TwoSlide() {
  return (
    <Frame slideId="two" eyebrow="两种 key，名字像，活不一样" title="这件事，用哪一种？" compact>
      <Sorter slideId="two" at={3} bins={[{ id: "dev", name: "Developer key", note: "调模型" }, { id: "adm", name: "Admin key", note: "管组织" }, { id: "con", name: "只能去 Console", note: "Admin 也做不到" }]} items={[
        { text: "回答客户的问题", bin: "dev", why: "调模型，用 Developer key" },
        { text: "把离职同事移出组织", bin: "adm", why: "管成员，是 Admin key 的活" },
        { text: "每晚批量总结当天的工单", bin: "dev", why: "还是调模型，Messages 这类" },
        { text: "列出组织里所有 workspace", bin: "adm", why: "看组织的结构，Admin key" },
        { text: "新建一把 key", bin: "con", why: "Admin API 建不了，只能去 Console 点" },
        { text: "停用一把旧 key", bin: "adm", why: "改名、停用，Admin API 都行" }
      ]} done="调模型的用 Developer，管组织的用 Admin，新建要去 Console" />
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

function DemoSlide() {
  return (
    <Frame slideId="demo" eyebrow="老师给一个项目体检" title="搜到三处，一处一处过" tone="night" compact>
      <Runner slideId="demo" nodes={["搜一遍", "后端", "测试脚本", "前端产物", "workspace"]} follow={[[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7]]} tracks={[{ name: "体检", frames: [
        { on: 0, say: "全局搜 sk-ant，搜到三处", log: "$ grep -rn sk-ant- ." },
        { on: 1, say: "后端读环境变量，只有变量名，没事", log: "server.ts: process.env.ANTHROPIC_API_KEY", tone: "good" },
        { on: 2, say: "测试脚本里，写死了完整的 key", log: "load-test.js: apiKey: sk-ant-api03-…", tone: "bad" },
        { on: 2, say: "已泄露：先停用，换新的，改成读环境变量", log: "Console: 停用旧的，新建一把", tone: "good" },
        { on: 3, say: "前端构建产物里，也有一把", log: "dist/app.js: sk-ant-api03-…", tone: "bad" },
        { on: 3, say: "调用挪到服务端，这一把也停用", log: "浏览器 → /api/chat → 服务端加 key", tone: "good" },
        { on: 4, say: "开发和生产，共用一个 workspace", log: "workspace: shared", tone: "bad" },
        { on: 4, say: "拆开：各一个 workspace，各一把 key", log: "dev 和 prod，限额各设各的", tone: "good" }
      ] }]} />
    </Frame>
  );
}

const practice = (
  <Steps key="practice" practiceId="key-audit" title="你的 key 体检单" file="CCDV-F Day 23 · key 体检单"
    teacher={["源码和历史、构建产物、脚本和配置", "先在 Console 停用，换新的，放进环境变量", "开发和生产各用各的 workspace 和 key", "浏览器 → 带登录态到你的服务端 → 服务端加上 key → Claude", "测试脚本里写死的 key"]}
    foot="回去搜一遍 sk-ant，十分钟的事"
    steps={[
      { kind: "multi", label: "搜哪里", ask: "体检要搜哪些地方？", outcome: "wrong:where", hint: "key 不只藏在源码里", keep: "源码和历史、构建产物、脚本和配置", options: [{ text: "源码和 git 历史", ok: true }, { text: "前端构建产物", ok: true }, { text: "测试脚本和 CI 配置", ok: true }, { text: "只搜 src 目录", ok: false }, { text: "只搜今天的改动", ok: false }] },
      { kind: "pick", label: "找到一把以后", ask: "在测试脚本里找到一把完整的 key，怎么办？", outcome: "wrong:delete", hint: "删掉的东西，历史里还在", options: [{ text: "把那一行删掉，再提交一次", ok: false }, { text: "先在 Console 停用，换新的，放进环境变量", ok: true }, { text: "改成注释，先留着备用", ok: false }] },
      { kind: "pick", label: "环境怎么分", ask: "开发和生产，怎么分？", outcome: "wrong:env", hint: "测试脚本跑疯了，不该碰到生产", options: [{ text: "共用一个 workspace，靠名字区分", ok: false }, { text: "各用各的 workspace 和 key，限额分开设", ok: true }, { text: "开发直接用生产的 key，省一把", ok: false }] },
      { kind: "order", label: "调用路径", ask: "把调用路径排好顺序，点的先后就是顺序", outcome: "wrong:path", hint: "钥匙最后才出现", options: ["浏览器", "带登录态到你的服务端", "服务端加上 key", "Claude"], mix: [2, 0, 3, 1] },
      { kind: "write", label: "我最可能漏的地方", ask: "你的项目里，最可能漏 key 的地方是哪儿？", outcome: "wrong:mine", like: "比如：前端的 .env 文件，被一起打包进了构建产物", hint: "写具体：哪个文件，哪个环节", min: 8 }
    ]} />
);

const wrap = (
  <WrapSlide key="wrap" big={["不外露", "分两种", "就换新"]} links={[
    { name: "API keys", from: "Claude 文档", note: "看 Key types", url: "https://platform.claude.com/docs/en/manage-claude/api-keys" },
    { name: "安全部署 AI agent", from: "Claude 文档", note: "看 The proxy pattern", url: "https://code.claude.com/docs/en/agent-sdk/secure-deployment" },
    { name: "Admin API", from: "Claude 文档", note: "看 API keys 一节", url: "https://platform.claude.com/docs/en/manage-claude/admin-api" }
  ]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <LeakSlide key="leak" />, <PathSlide key="path" />, <GitSlide key="git" />, <TwoSlide key="two" />, <CheckSlide key="check" />, <DemoSlide key="demo" />, practice,
  <Frame key="pitfalls" slideId="pitfalls" eyebrow="你来判" title="行，还是不行？" compact>
    <Verdicts slideId="pitfalls" items={[
      { say: "混淆一下，就安全了", ok: false, why: "只是难找，钥匙还在那儿" },
      { say: "用量半夜突然涨，先查是哪把 key", ok: true, why: "不认识的，当场停用" },
      { say: "应用里放 Admin key，省事", ok: false, why: "漏了，别人能管你整个组织" }
    ]} />
  </Frame>,
  wrap
];

if (slides.length !== narration.sections.length) throw new Error("slides and narration sections do not match");
