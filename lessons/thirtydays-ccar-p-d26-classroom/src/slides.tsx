import { useState } from "react";

import { at, CheckPage, Cover, Icon, Pills, QuizPage, Slide, useFocus, WrapPage } from "./components/board";
import { Frame, inLang, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

// Day 26 · Claude Code 推给六十个人. One slide per narration section, same ids and order.

type IconName = Parameters<typeof Icon>[0]["name"];

const MESS26 = [["支付组", "用最新版"], ["前端组", "复制了一半"], ["数据组", "根本没装"], ["移动组", "用旧配置"], ["测试组", "自己改规则"], ["运维组", "最宽松模式"]];
function WelcomeSlide() {
  const s = at(useStep("welcome"), 2);
  return (
    <Cover title={<>五个人很顺，<br />六十个呢？</>} lead="老板说，推给全公司。第二周，六个组，六个样子。" chips={["最后一个 domain", "写一份配置"]}
      orbit={[{ text: "谁的版本新？" }, { text: "谁批准？" }, { text: "装了什么？" }, { text: "CI 卡住了" }, { text: "能锁吗？" }, { text: "谁负责？" }]}>
      <div className="hero26"><p key={String(s > 0)} className="pop"><Icon name="team" /><strong>{s > 0 ? "60" : "5"}</strong><span>{s > 0 ? "人，推给全公司" : "个人，用得很顺"}</span></p>
        <div className={s > 1 ? "" : "hid"}>{MESS26.map(([n, t], i) => <span key={n} className={i === 5 ? "bad" : ""}><small>{n}</small><b>{t}</b></span>)}</div></div></Cover>
  );
}

/* ───────────── pack ───────────── */

const PACK26: { icon: IconName; name: string; note: string; tone: string }[] = [{ icon: "bolt", name: "一组技能", note: "做某类事的指令和资料", tone: "sky" }, { icon: "eye", name: "审代码的子 agent", note: "专门干一类活", tone: "mint" }, { icon: "check", name: "提交前检查的 hook", note: "到时机自动跑", tone: "sunshine" }, { icon: "server", name: "连工单系统的 MCP", note: "接公司内部系统", tone: "coral" }];
const COPY26 = ["v1.0，旧的", "改了一半", "没装"];
function PackSlide() {
  const step = useStep("pack");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[] | null>(null);
  const [old, setOld] = useState(false);
  const all = !isClassroom || step >= 2;
  const inBox = all ? [0, 1, 2, 3] : mine ?? [];
  const full = inBox.length === 4;
  const last = inBox.length ? PACK26[inBox[inBox.length - 1]] : null;
  return (
    <Frame slideId="pack" eyebrow="讲解 · 打包和分发" title="装进一个盒子，放上货架">
      <div className="pack26">
        <div className="items26">{PACK26.map((p, i) => <button key={p.name} type="button" aria-pressed={inBox.includes(i)} disabled={inBox.includes(i)} className={`tone-${p.tone} ${inBox.includes(i) ? "in" : ""}`} onClick={() => setMine([...inBox, i])}><Icon name={p.icon} /><b>{p.name}</b></button>)}</div>
        <div className={`box26 ${full ? "full" : ""}`}><div>{PACK26.map((p, i) => <i key={p.name}>{inBox.includes(i) && <span className="pop"><Icon name={p.icon} /></span>}</i>)}</div><b>plugin{full ? " v1.2" : ""}</b><small>{full ? "贴好版本号了" : last ? `${last.note}，还差 ${4 - inBox.length} 样` : "点左边，装进来"}</small></div>
        <div className={`shelf26 ${full ? "" : "hid"}`}><small>{old ? "互相拷贝" : "marketplace"}</small>{["前端组", "数据组", "移动组"].map((t, i) => <p key={`${t}${old}`} className={`pop ${old ? "bad" : ""}`}><b>{t}</b><span>{old ? COPY26[i] : "v1.2，同一份"}</span></p>)}</div>
      </div>
      <div className="bar"><p aria-live="polite">{!full ? "四样东西，一样一样装" : old ? "三个组，三个样" : "货架上只摆审过的，拿到的都一样"}</p>{full && <button type="button" className="run-btn" onClick={() => setOld(!old)}>{old ? "回到货架" : "看看互相拷贝"}</button>}</div>
    </Frame>
  );
}

/* ───────────── manage ───────────── */

const TEAMS26: { icon: IconName; n: string; say: [string, string, string] }[] = [
  { icon: "money", n: "支付组", say: ["被捆住，想绕开", "开了最宽松模式", "用自己的技能"] }, { icon: "code", n: "前端组", say: ["偷偷换了配置", "各装各的", "自己定代码风格"] }, { icon: "db", n: "数据组", say: ["私下自己搭一套", "能读密钥文件", "有自己的 subagent"] },
  { icon: "chat", n: "移动组", say: ["干脆不用了", "不知道有规矩", "自己选常用命令"] }, { icon: "flag", n: "测试组", say: ["天天提例外申请", "随手改线上", "有自己的测试规则"] }, { icon: "server", n: "运维组", say: ["也在想办法绕", "没人拦得住", "放心睡觉"] }
];
function ManageSlide() {
  const step = useStep("manage");
  const [i, setI] = useFocus(step, [0, 1, 2][Math.min(at(step, 2), 2)]);
  return (
    <Frame slideId="manage" eyebrow="讲解 · managed settings" title="管多少才刚好">
      <Pills label="怎么管" value={i} onPick={setI} options={["全管死", "全不管", "只管底线"].map((text, id) => ({ id, text }))} />
      <div className={`teams26 m${i}`} key={i}>{TEAMS26.map((t, k) => <div key={t.n} className="rise" style={{ animationDelay: `${k * 60}ms` }}><Icon name={i === 0 ? "lock" : i === 1 ? "cross" : t.icon} /><small>{t.n}</small><b>{t.say[i]}</b></div>)}</div>
      <p className="foot-line" aria-live="polite">{["管得太多，底线也守不住", "没有底线，出事只是早晚", "没守住会伤到别的团队？会，就锁死"][i]}</p>
    </Frame>
  );
}

/* ───────────── modes ───────────── */

const MODES26: { scene: string; icon: IconName; mode: string; also?: string; why: string; tone: string }[] = [
  { scene: "碰敏感代码", icon: "lock", mode: "default", also: "界面里叫 Manual", why: "会改东西的，都停下来问", tone: "sky" }, { scene: "改熟悉的代码", icon: "code", mode: "acceptEdits", why: "改文件不问，别的照样把关", tone: "mint" }, { scene: "看不懂的老仓库", icon: "search", mode: "plan", why: "只出方案，等你点头", tone: "sunshine" },
  { scene: "想少点确认", icon: "bolt", mode: "auto", why: "分类器判断哪些放行", tone: "bubblegum" }, { scene: "夜里没人的流水线", icon: "clock", mode: "dontAsk", why: "没提前允许的，一律拒绝", tone: "mint" }, { scene: "一次性容器", icon: "box", mode: "bypassPermissions", why: "坏了就扔，所以敢放开", tone: "coral" }
];
function ModesSlide() {
  const step = useStep("modes");
  const [i, setI] = useFocus(step, [0, 4, 5, 3][Math.min(at(step, 0), 3)]);
  const m = MODES26[i];
  return (
    <Frame slideId="modes" eyebrow="讲解 · 权限模式" title="六种模式，各有各的场合">
      <div className="modes26"><div className="scenes26">{MODES26.map((x, k) => <button key={x.mode} type="button" aria-pressed={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}><Icon name={x.icon} /><b>{x.scene}</b></button>)}</div>
        <div className={`mode26 tone-${m.tone} rise`} key={m.mode}><Icon name={m.icon} /><strong className={m.mode.length > 12 ? "long" : ""}>{m.mode}</strong>{m.also && <small>{m.also}</small>}<p>{m.why}</p></div></div>
      <div className={`facts26 ${show(step, 3)}`}><p><Icon name="bolt" />新版终端，一打开就是 auto</p><p><Icon name="shield" />deny 规则，任何模式都有效</p></div>
    </Frame>
  );
}

/* ───────────── ci ───────────── */

const JOBS26: { icon: IconName; t: string; ok: boolean }[] = [{ icon: "code", t: "读代码", ok: true }, { icon: "chat", t: "在 PR 里留评论", ok: true }, { icon: "server", t: "推到主分支", ok: false }];
function CiSlide() {
  const step = useStep("ci");
  const [i, setI] = useFocus(step, at(step, 1) >= 1 ? 1 : 0);
  return (
    <Frame slideId="ci" eyebrow="讲解 · CI" title="夜里两点，没人点确认" tone="night">
      <Pills label="用哪种模式" value={i} onPick={setI} options={[{ id: 0, text: "default，等人点" }, { id: 1, text: "dontAsk 加名单" }]} />
      <div className="night26" key={i}><div className="clock26"><Icon name="clock" /><strong>{i ? "02:20" : "08:00"}</strong><b className={i ? "ok" : "bad"}>{i ? "跑完了" : "还卡着"}</b></div>
        {i ? <ul className="rise">{JOBS26.map((j) => <li key={j.t} className={j.ok ? "ok" : "bad"}><Icon name={j.ok ? "check" : "cross"} /><b>{j.t}</b><span>{j.ok ? "在名单里，跑了" : "不在名单，拒绝"}</span></li>)}</ul>
          : <div className="ask26 rise"><b>要不要允许？</b><p><span>允许</span><span>拒绝</span></p><small>从两点等到八点，没人来点</small></div>}</div>
      <div className={`two keep26 ${show(step, 2)}`}><p><Icon name="key" />凭证由 CI 注入，权限最小</p><p><Icon name="user" />改动走 PR，人来合并</p></div>
    </Frame>
  );
}

const CheckSlide = () => (
  <CheckPage title="周日凌晨，谁来点确认" practiceId="night-mode"
    question={inLang("这台机器上，用哪种模式？", "Which mode fits this machine?")}
    options={[
      { label: inLang("bypassPermissions，一路放行", "bypassPermissions, let it all through"), outcome: "wrong:bypass" },
      { label: inLang("default，等人来确认", "default, wait for a person"), outcome: "wrong:ask" },
      { label: inLang("dontAsk，加允许名单", "dontAsk with an allowlist"), outcome: "correct" }
    ]}
    rightNote="对，能做什么，提前写好" retryNote="凌晨没有人，机器上还有凭证">
    <div className="srv26"><p><Icon name="clock" /><b>每周日凌晨</b></p><p><Icon name="doc" /><b>自动整理文档</b></p><p><Icon name="server" /><b>一台共用的服务器</b></p><p className="bad"><Icon name="key" /><b>上面留着部署凭证</b></p></div>
  </CheckPage>
);

/* ───────────── review ───────────── */

const CUT26 = [{ n: 1, say: "看不过来，只会点同意" }, { n: 2, say: "勉强，后半段会走神" }, { n: 3, say: "还行，要花整个下午" }, { n: 6, say: "看得过来，也读得进去" }];
const CHANGE26: { t: string; icon: IconName; must: boolean }[] = [{ t: "登录鉴权", icon: "lock", must: true }, { t: "页面文案", icon: "doc", must: false }, { t: "支付回调", icon: "money", must: true }, { t: "日志格式", icon: "code", must: false }, { t: "数据迁移", icon: "db", must: true }, { t: "单元测试", icon: "check", must: false }];
function ReviewSlide() {
  const step = useStep("review");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const [marks, setMarks] = useState<number[]>([]);
  const k = mine ?? (isClassroom && step < 1 ? 1 : 4);
  const c = CUT26[k - 1];
  const picked = isClassroom && step >= 3 ? [0, 2, 4] : marks;
  const off = picked.some((m) => !CHANGE26[m].must);
  return (
    <Frame slideId="review" eyebrow="讲解 · 评审" title="1800 行，谁看得过来">
      <div className="cut26"><div className={`stack26 n${c.n}`}>{Array.from({ length: c.n }, (_, i) => <span key={`${c.n}-${i}`} className="pop"><b>{1800 / c.n}</b><small>行</small></span>)}</div><div className={`face26 ${c.n > 3 ? "ok" : c.n < 2 ? "bad" : ""}`}><Icon name="user" /><b key={c.n} className="pop" aria-live="polite">{c.say}</b></div></div>
      <Slide label={`拆成 ${c.n} 个 PR`} min={1} max={4} value={k} onChange={setMine} ends={["一整份", "六小份"]} />
      <div className={`must26 ${show(step, 2)}`}>{CHANGE26.map((x, i) => <button key={x.t} type="button" aria-pressed={picked.includes(i)} className={picked.includes(i) ? (x.must ? "on" : "off") : ""} onClick={() => setMarks(picked.includes(i) ? picked.filter((m) => m !== i) : [...picked, i])}><Icon name={x.icon} /><b>{x.t}</b></button>)}</div>
      <p className={`foot-line ${show(step, 2)}`} aria-live="polite">{off ? "这块出错代价小，把精力留给另外三块" : picked.length === 3 ? "提交的人要能解释，最后点同意的必须是人" : "点出三块，不管多小都要人细看"}</p>
    </Frame>
  );
}

/* ───────────── practice ───────────── */

type Opt26 = { t: string; r: string };
const JOB26: { name: string; icon: IconName; miss: "loose" | "tight" | "ci"; right: number; opts: Opt26[] }[] = [
  { name: "生产库密钥文件", icon: "key", miss: "loose", right: 1, opts: [{ t: "推荐大家别读", r: "周三，密钥进了对话记录" }, { t: "锁死，谁都不许读", r: "每次都被挡下，没出事" }, { t: "各队自己定", r: "有个组放开了，密钥进了日志" }] },
  { name: "从哪儿装 plugin", icon: "box", miss: "loose", right: 0, opts: [{ t: "锁死，只许公司货架", r: "装上的，都是审过的" }, { t: "推荐货架，别的也行", r: "没人审的 hook，自己跑了" }, { t: "各队自己定", r: "三批 plugin，来路不明" }] },
  { name: "代码风格", icon: "code", miss: "tight", right: 2, opts: [{ t: "锁死，全公司一套", r: "两个组开始偷偷换配置" }, { t: "锁死，改要批准", r: "没人改，也没人想用了" }, { t: "各队定，公司给参考", r: "各按习惯来，没人绕开" }] },
  { name: "夜里 CI 的模式", icon: "clock", miss: "ci", right: 1, opts: [{ t: "default，等人确认", r: "卡在第一个弹窗，到天亮" }, { t: "dontAsk 加允许名单", r: "跑完了，越权的被拒" }, { t: "bypassPermissions", r: "很快，也碰了不该碰的" }] },
  { name: "谁批准合并", icon: "user", miss: "loose", right: 2, opts: [{ t: "测试过了就自动合并", r: "测试过了，改错了地方" }, { t: "审查 subagent 说行就合", r: "没有人读过那份改动" }, { t: "走 PR，由人批准", r: "每个改动，都有人能解释" }] },
  { name: "常用 skill", icon: "bolt", miss: "tight", right: 0, opts: [{ t: "推荐，各队按需装", r: "用得上的都装了，自动更新" }, { t: "锁死，十个全装", r: "一半的人用不上，没人理" }, { t: "锁死，装之前先申请", r: "没人愿意等，又去互相拷贝" }] }
];
function PracticeSlide() {
  const { outcome, revealed, submit } = usePractice("rollout");
  const [pick, setPick] = useState<Record<number, number>>({});
  const [cur, setCur] = useState(0);
  const [ran, setRan] = useState(false);
  const done = outcome === "correct" || revealed;
  const val = (i: number) => (done ? JOB26[i].right : pick[i]);
  const j = JOB26[cur];
  const choose = (o: number) => { const p = { ...pick, [cur]: o }; setPick(p); setRan(false); const n = JOB26.findIndex((_, i) => p[i] === undefined); if (n >= 0) setCur(n); };
  const run = () => {
    if (JOB26.some((_, i) => pick[i] === undefined)) return submit("other");
    setRan(true);
    const bad = JOB26.findIndex((x, i) => pick[i] !== x.right);
    if (bad < 0) return submit("correct");
    setCur(bad); submit(`wrong:${JOB26[bad].miss}`);
  };
  const seen = ran || done;
  const bad = JOB26.filter((x, i) => pick[i] !== x.right).length;
  return (
    <Frame slideId="practice" eyebrow="你来做 · 60 人的数据平台团队" title="给六十个人写配置" compact>
      <div className="jobs26">{JOB26.map((x, i) => { const v = val(i); const ok = v === x.right; return <button key={x.name} type="button" aria-pressed={i === cur} className={`${i === cur && !done ? "on" : ""} ${seen && v !== undefined ? (ok ? "ok" : "bad") : v !== undefined ? "set" : ""}`} onClick={() => setCur(i)}><Icon name={seen ? (ok ? "check" : "cross") : x.icon} /><small>{x.name}</small><b>{v === undefined ? "还没定" : seen ? x.opts[v].r : x.opts[v].t}</b></button>; })}</div>
      {!done && <div className="opts26"><b>{j.name}</b>{j.opts.map((o, k) => <button key={`${cur}-${k}`} type="button" aria-pressed={pick[cur] === k} className={pick[cur] === k ? "on" : ""} onClick={() => choose(k)}>{o.t}</button>)}</div>}
      <div className="bar">{done ? <p className="done-line pop">一周过去，六件事都安安稳稳</p> : ran ? <p className="retry-line">{bad} 件事出了岔子，点开改一改</p> : <p>该锁死，还是该放手？</p>}{!done && <button type="button" className="run-btn" onClick={run}>跑一周</button>}</div>
    </Frame>
  );
}

/* ───────────── stage ───────────── */

const HEAPS26 = [{ tone: "sky", name: "不会的", fix: "回去补那一天" }, { tone: "sunshine", name: "读漏的", fix: "先找它问什么" }, { tone: "bubblegum", name: "被带跑的", fix: "认清它的老长相" }];
function StageSlide() {
  const step = useStep("stage");
  return (
    <Frame slideId="stage" eyebrow="讲解 · Domain 6–7 阶段测" title="它问的是底线，还是方式？">
      <div className="three pace26"><div><Icon name="lock" /><b>关掉资料</b></div><div><Icon name="clock" /><b>一题不到 1 分 45 秒</b></div><div><Icon name="doc" /><b>用你手头的练习题</b></div></div>
      <div className={`two kinds26 ${show(step, 1)}`}><div className="tone-coral"><Icon name="lock" /><b>问底线</b><span>多半集中管</span></div><div className="tone-mint"><Icon name="team" /><b>问方式</b><span>多半留给团队</span></div></div>
      <div className={`three heaps26 ${show(step, 1)}`}>{HEAPS26.map((h) => <div key={h.name} className={`tone-${h.tone}`}><b>{h.name}</b><span>{h.fix}</span></div>)}</div>
    </Frame>
  );
}

const WrapSlide = () => (
  <WrapPage title="底线锁死，别的放手" today="想一条你们团队的底线，写出它该锁在哪儿"
    cards={[{ tone: "sky", name: "分发", text: "装成 plugin，放上 marketplace", icon: "box" }, { tone: "coral", name: "底线", text: "用 managed settings 锁死", icon: "lock" }, { tone: "mint", name: "负责", text: "谁提交，谁读懂，谁负责", icon: "user" }]}
    links={[{ href: "https://code.claude.com/docs/en/admin-setup", title: "Set up Claude Code for your organization", note: "官方文档 · 约 10 分钟，看 “Decide what to enforce”" }, { href: "https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/plugin_example.py", title: "plugin_example.py", note: "官方代码 · 约 10 分钟，最小的 plugin 怎么加载" }, { href: "https://www.youtube.com/watch?v=IA5LWIGqnyM", title: "Running an AI-native engineering org", note: "视频 · 26 分 38 秒，不看也不耽误" }]} />
);

export const slides = [
  <WelcomeSlide key="welcome" />, <PackSlide key="pack" />, <ManageSlide key="manage" />, <ModesSlide key="modes" />, <CiSlide key="ci" />, <CheckSlide key="check" />,
  <ReviewSlide key="review" />, <PracticeSlide key="practice" />, <StageSlide key="stage" />, <QuizPage key="quiz" />, <WrapSlide key="wrap" />
];
