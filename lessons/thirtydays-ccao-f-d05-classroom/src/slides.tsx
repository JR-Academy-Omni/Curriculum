import { useState } from "react";

// Day 5 · 三条路. One page per narration section, in the same order.

import { Ask, At, Cover, Sorter, Swaps, Switch } from "./blocks";
import { TeacherReply, withQuiz, Wrap } from "./cert";
import { Frame, show, usePractice } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const ROADS = [
  { id: "go", name: "接着改", when: "方向对，只差一点", sign: "一句话说得完", eg: "“第二段压到两句。”", tint: "mint" },
  { id: "new", name: "重开", when: "要求前后打架", sign: "自己都说不清要哪版了", eg: "把最后确定的，一次写全", tint: "coral" },
  { id: "way", name: "换办法", when: "怎么问都不行，或者老在重复", sign: "问题不在那句话上", eg: "跑代码、拆步骤、建 Project", tint: "sky" }
] as const;

const Signpost = () => <div className="signpost"><i aria-hidden />{ROADS.map((r) => <span key={r.id} className={`tint-${r.tint}`}>{r.name}</span>)}</div>;

/* ───────────── 2 · 越改越乱 ───────────── */

const ROUNDS = ["语气缓和一点", "加一段现金流", "去掉现金流，歉意保留", "别太卑微", "补上付款日期"];

function Knot() {
  const step = useStep("knot");
  const { isClassroom } = useLesson();
  const [rounds, setRounds] = useState(isClassroom ? 1 : 3);
  const [fresh, setFresh] = useState(false);
  const n = isClassroom && step >= 2 ? Math.max(rounds, 5) : rounds;
  const clean = fresh || (isClassroom && step >= 5);
  const clash = n >= 3 && (!isClassroom || step >= 3);
  return (
    <Frame slideId="knot" eyebrow="越改越乱" title="你说过的话，一句都没走" tone="night">
      <div className="knot">
        <div className={`pile${clean ? " clean" : ""}`} role="status">
          {clean
            ? <div className="one tint-mint"><b>新对话，第一句</b><p>通知合作两年的供应商会计：货款延期十天，二十五日付。诚恳不卑微，道歉一次，不提现金流，两段以内。</p></div>
            : ROUNDS.slice(0, n).map((r, i) => <p key={r} className={`b-me${clash && i === 1 ? " gone05" : ""}`} style={{ rotate: `${[0, -3, 4, -5, 3][i]}deg`, marginRight: [0, 90, 10, 150, 40][i] }}>{r}{clash && i === 1 && <small>划掉了，可还在这儿</small>}</p>)}
        </div>
        <div className="b-stack knot-side">
          <p className="b-num">{clean ? 1 : n}</p>
          <p className="b-mid">{clean ? "条要求，清清楚楚" : n < 3 ? "条要求，还顾得过来" : "条要求，它每次都得一起看"}</p>
          <div className="b-row">
            {!clean && <button type="button" className="b-pill" disabled={n >= 5} onClick={() => setRounds(n + 1)}>{n >= 5 ? "已经打结了" : "再改一轮"}</button>}
            <button type="button" className="run-btn" onClick={() => { setFresh(!clean); if (clean) setRounds(1); }} disabled={!clean && n < 3 || (isClassroom && step === 5 && !fresh)}>{clean ? "再看一遍" : "重开"}</button>
          </div>
          <At slide="knot" at={4} className="b-moral">话和话<span className="marker">不兼容</span>，才叫乱</At>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 三块路牌 ───────────── */

function Roads() {
  const step = useStep("roads");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? Math.min(step, 2) : 0);
  return (
    <Frame slideId="roads" eyebrow="选路" title="站在路口，先看牌子">
      <div className="cross">
        {ROADS.map((r, i) => (
          <button key={r.id} type="button" aria-pressed={i === at} className={`lane tint-${r.tint}${i === at ? " on" : ""}`} onClick={() => setPicked(i)}>
            <strong>{r.name}</strong><p>{r.when}</p>{i === at && <span><b>怎么认</b>{r.sign}<b>走一步</b>{r.eg}</span>}
          </button>
        ))}
      </div>
      <p className={`b-moral ${show(step, 2)}`}>一句话说得完吗？<span className="marker">跟前面打不打架？</span></p>
    </Frame>
  );
}

/* ───────────── 接着改 ───────────── */

const GOOD = { say: "第二段压成两句，别的不动", ticks: [["指到一处", true], ["只说一件事", true], ["不推翻前面的话", true]] } as const;
const BAD = { say: "再诚恳点，但别太卑微，日期也改成二十五号，还想短一点", ticks: [["指到一处", false], ["只说一件事", false], ["不推翻前面的话", false]] } as const;

function Iterate() {
  const step = useStep("iterate");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"good" | "bad" | null>(null);
  const v = mine ?? (isClassroom && step >= 2 ? "bad" : "good");
  const t = v === "good" ? GOOD : BAD;
  return (
    <Frame slideId="iterate" eyebrow="接着改" title="什么时候，接着改最划算" compact>
      <div className="b-cols fill it05">
        <div className="draft05" aria-label="邮件稿">
          <p>王会计，您好。跟您说声抱歉，本月这笔货款要晚十天，会在二十五日付出。</p>
          <p className={v === "good" ? "long05" : ""}>这次延期给您的对账和安排添了不少麻烦，我们也一直在跟进内部流程，会尽快把后续的付款节奏理顺，有任何需要配合的地方，都可以随时找我。</p>
        </div>
        <div className="b-stack">
          <Switch label="追问的两种样子" value={v} onChange={setMine} options={[{ id: "good", text: "好追问" }, { id: "bad", text: "坏追问" }]} />
          <p className="b-me say05" key={v}>{t.say}</p>
          <ul className="ticks05">{t.ticks.map(([k, ok]) => <li key={k} className={ok ? "yes" : "no"}><b aria-hidden>{ok ? "✓" : "✗"}</b>{k}</li>)}</ul>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 重开前那张纸 ───────────── */

const PAPER = [
  { k: "背景", v: "小设计公司的财务", from: "你自己清楚", at: 2, tint: "sky" },
  { k: "读者", v: "合作两年的会计，关系不错", from: "第一稿太冷，捞出来的", at: 2, tint: "mint" },
  { k: "任务", v: "通知货款延期十天", from: "从头到尾没变", at: 2, tint: "coral" },
  { k: "约束", v: "道歉一次，诚恳不卑微，不解释现金流", from: "第二到第四轮留下的", at: 3, tint: "sunshine" },
  { k: "材料", v: "本月二十五号付款", from: "最后一轮补的", at: 3, tint: "bubblegum" },
  { k: "格式", v: "两段以内", from: "那几轮没人提过，自己补", at: 3, tint: "sky" }
] as const;

function Restart() {
  const step = useStep("restart");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= PAPER[i].at);
  return (
    <Frame slideId="restart" eyebrow="重开之前" title="先在纸上写六格" compact>
      <div className="paper05" role="group" aria-label="六格">
        {PAPER.map((p, i) => (
          <button key={p.k} type="button" aria-pressed={on(i)} className={`tint-${p.tint}${on(i) ? " on" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}>
            <b>{p.k}</b><strong>{on(i) ? p.v : "点开，看这一格写什么"}</strong>{on(i) && <em>{p.from}</em>}
          </button>
        ))}
      </div>
      <At slide="restart" at={4} className="req05">我是一家小型设计公司的财务负责人，要给合作两年的供应商会计写邮件。通知他们本月货款延期十天，到本月二十五日支付。关系不错，语气诚恳但不卑微，道歉一次即可，不解释现金流。两段以内，最后一句写明具体付款日期。</At>
    </Frame>
  );
}

/* ───────────── 4 · 换办法的三个出口 ───────────── */

const PAIRS = [{ pain: "每次算出来都不一样", exit: "跑代码", more: "算完再抽查" }, { pain: "每周一都要重贴格式", exit: "建 Project", more: "格式和说明固定住" }, { pain: "一个对话装不下", exit: "拆步骤", more: "用小结往下带" }];
const EXITS = [1, 2, 0];

function Change() {
  const step = useStep("change");
  const { isClassroom } = useLesson();
  const [hold, setHold] = useState<number | null>(null);
  const [linked, setLinked] = useState<number[]>([]);
  const [wrong, setWrong] = useState(false);
  const taught = isClassroom ? (step >= 4 ? [0, 1, 2] : step === 3 ? [0, 1] : step >= 1 ? [0] : []) : [];
  const ok = (i: number) => linked.includes(i) || taught.includes(i);
  const all = PAIRS.every((_, i) => ok(i));
  return (
    <Frame slideId="change" eyebrow="换办法" title="左边的麻烦，接到右边去">
      <div className="plugs">
        <div className="b-stack" role="group" aria-label="麻烦">{PAIRS.map((p, i) => <button key={p.pain} type="button" disabled={ok(i)} aria-pressed={hold === i} className={`plug c${i}${hold === i ? " held" : ""}${ok(i) ? " ok" : ""}`} onClick={() => { setHold(i); setWrong(false); }}>{p.pain}</button>)}</div>
        <p className="plug-say" role="status">{all ? "都通了" : wrong ? "接错了，换一个口" : hold === null ? "先点左边，再点右边" : "接到哪儿？"}</p>
        <div className="b-stack" role="group" aria-label="出口">{EXITS.map((i) => <button key={i} type="button" disabled={ok(i)} className={`socket c${i}${ok(i) ? " ok" : ""}`} onClick={() => { if (hold === null) return; if (hold === i) { setLinked([...linked, i]); setHold(null); setWrong(false); } else setWrong(true); }}><strong>{PAIRS[i].exit}</strong>{ok(i) && <span>{PAIRS[i].more}</span>}</button>)}</div>
      </div>
    </Frame>
  );
}

/* ───────────── 路牌边上 ───────────── */

function Edge() {
  const step = useStep("edge");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [many, setMany] = useState(false);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= i + 2);
  const cases = [
    { q: "邮件只差最后一句，可想加的话，和前面“不解释现金流”冲突了", a: many ? "重开" : "接着改", why: many ? "这样的冲突已经堆了好几处，写那张纸，开新对话。" : "只有这一处，就明说“那条取消，改成一句话带过”。" },
    { q: "第一轮邮件就彻底跑题，写成了催款通知", a: "接着改", why: "对话里还没有旧账。先诊断缺了什么，补一句追问。" },
    { q: "改了三轮，每一轮都比上一轮好，只是还没到位", a: "接着改", why: "没有打架。轮数不是判据，打架才是。" }
  ];
  return (
    <Frame slideId="edge" eyebrow="边上的情况" title="三种情况，你先判" compact>
      <div className="b-three edge05">
        {cases.map((c, i) => (
          <div key={c.q} className={`card05 tint-${["sunshine", "sky", "mint"][i]}`}>
            <p>{c.q}</p>
            {i === 0 && <Switch label="冲突有几处" value={many ? "many" : "one"} onChange={(v) => setMany(v === "many")} options={[{ id: "one", text: "只有这一处" }, { id: "many", text: "好几处" }]} />}
            {open(i) ? <div className="verdict05" key={String(many)}><strong>{c.a}</strong><span>{c.why}</span></div> : <button type="button" className="run-btn" onClick={() => setMine([...mine, i])}>我的判断，对一下</button>}
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="interview-mail" title="改了八轮的面试邀请"
    scene={<div className="b-quote tint-coral mixed"><span>兹诚邀阁下莅临我司参加面试。</span><span className="tilt">来聊聊呗，咱们不见不散哦！</span><footer>同一封信，两种口气</footer></div>}
    en="What should the HR specialist do now?" zh="这位 HR 现在最好怎么做？"
    options={[
      { en: "Send one more message: \"Please go back to the first version.\"", zh: "再发一句：“请按第一版来。”", outcome: "wrong:round" },
      { en: "Switch to a stronger model and carry on in the same chat.", zh: "换更强的模型，在这个对话里接着改。", outcome: "wrong:model" },
      { en: "Ask Claude to summarize what it thinks she wants.", zh: "让 Claude 总结一下它觉得她想要什么。", outcome: "wrong:guess" },
      { en: "Open a new chat and state every final requirement once.", zh: "开新对话，把最后的要求一次写清。", outcome: "correct" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const NOTE = ["合作两年，关系不错", "道歉一次就够", "不解释现金流", "写清付款日期：25 日"];
const DIFF = ["道歉，只有一次", "口气，从头到尾一个", "现金流，没有了", "日期，放在最醒目处"];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [sent, setSent] = useState(false);
  const good = sent || (isClassroom && step >= 3);
  return (
    <Frame slideId="demo" eyebrow="对着看" title="同一封信，两种结果" compact>
      <div className="pay3">
        <div className="mail5">
          <b className="who05">改完那几轮的信</b>
          <p className="low">万分抱歉，实在不好意思，恳请您一定多多谅解……</p>
          <p className={`high ${show(step, 1)}`}>我司将于 25 日付款，请知悉，勿再催促。</p>
          <em className={show(step, 1)}>上一句在鞠躬，下一句在拍桌子</em>
        </div>
        <div className={`slip ${show(step, 2)}`}><b>我想明白的四条</b><ul>{NOTE.map((x) => <li key={x}>{x}</li>)}</ul><button type="button" className="run-btn" onClick={() => setSent(!good)} disabled={isClassroom && step >= 3 && !sent}>{good ? "一轮就对了" : "新对话，一次发过去"}</button></div>
        <div className={`mail5 good${good ? "" : " wait05"}`} key={String(good)}>
          <b className="who05">重开后的信</b>
          {good
            ? <><p>王会计，您好。跟您说声抱歉，本月这笔货款要晚十天，会在 25 日付出。</p><p>给您添麻烦了，有什么需要我配合的，直接找我就行。</p><p><b>付款日期：本月 25 日</b></p></>
            : <p className="low">点一下“新对话，一次发过去”</p>}
        </div>
      </div>
      {good && <At slide="demo" at={4} className="diff05">{DIFF.map((d) => <span key={d}>{d}</span>)}</At>}
      <At slide="demo" at={5} className="forget05">原对话里补一句“忘掉前面的”：那几轮还在，它只是多读到一条要它假装没看见的话。</At>
    </Frame>
  );
}

/* ───────────── 7 · 六个对话 ───────────── */

function Practice() {
  const { outcome, revealed, submit } = usePractice("three-roads");
  return (
    <Frame slideId="practice" eyebrow="你来做" title="六个卡住的对话，送它上路" compact>
      <Sorter className="lanes" done={revealed} onDone={() => submit("correct")} end="六个都上路了"
        boxes={ROADS.map((r) => ({ id: r.id, name: r.name, note: r.when, tint: r.tint }))}
        items={[
          { text: "会议开场白写得挺好，就是结尾有点像广告。", box: "go", why: "对，“结尾自然一点”，一句话的事。", hint: "方向是对的，只差一个结尾，用得着大动干戈吗？" },
          { text: "招聘启事改到第十轮，薪资一会儿写、一会儿删，你也记不清要哪版了。", box: "new", why: "先在纸上写清最后的要求，再开新的。", hint: "薪资写了又删，这些话全在对话里打架呢。" },
          { text: "每周一整理五份客户反馈，每次都要重贴一遍格式和注意事项。", box: "way", why: "每周都一样的东西，放进 Project 固定住。", hint: "这次改好了，下周一呢？还得再来一遍。" },
          { text: "产品介绍写对了，只是把“三年质保”写成了“两年”。", box: "go", why: "指出来，改一个数就好。", hint: "就一个数写错了，一句话能说完。" },
          { text: "让它报两百行的准确占比，换了四种问法，四个答案。", box: "way", why: "换成跑代码算，再抽查。", hint: "问法已经换了四种了，问题不在那句话上。" },
          { text: "活动文案先要高级，再要接地气，又要高级。现在一段话里两种味道。", box: "new", why: "想好要哪一种，开新对话一次说清。", hint: "高级和接地气，在对话里吵起来了。" }
        ]} />
      {outcome && <TeacherReply practiceId="three-roads" outcome={outcome} />}
    </Frame>
  );
}

/* ───────────── 对答案 ───────────── */

const SIX = [
  { road: 0, card: "会议开场白，结尾像广告", why: "方向对，一句话说得完", hard: false },
  { road: 0, card: "产品介绍里，三年质保写成了两年", why: "只错一个数，重开会把好稿子也丢掉", hard: true },
  { road: 1, card: "招聘启事改到第十轮，薪资写了又删", why: "要求在打架，写那张纸再开", hard: false },
  { road: 1, card: "活动文案：高级，接地气，又高级", why: "两种味道在对话里吵架", hard: false },
  { road: 2, card: "每周一重贴格式整理周报", why: "放进 Project，格式固定住", hard: false },
  { road: 2, card: "占比换了四种问法，四个答案", why: "它在写数字不是算，让它去跑代码", hard: true }
] as const;

function Review() {
  const step = useStep("review");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const lane = (r: number) => !isClassroom || step >= r + 1;
  return (
    <Frame slideId="review" eyebrow="对答案" title="六张卡，各走哪条路" compact>
      <div className="b-three rev05">
        {ROADS.map((r, ri) => (
          <div key={r.id} className={`lane05 tint-${r.tint} ${lane(ri) ? "" : "dim05"}`}>
            <strong>{r.name}</strong>
            {SIX.map((c, ci) => c.road === ri && (
              <button key={c.card} type="button" aria-pressed={mine.includes(ci)} className={`${c.hard && (!isClassroom || step >= 4) ? "hard05" : ""}`} onClick={() => setMine(mine.includes(ci) ? mine.filter((x) => x !== ci) : [...mine, ci])}>
                {c.card}
                {(mine.includes(ci) || (isClassroom && lane(ri))) && <em>{c.why}</em>}
                {c.hard && (!isClassroom || step >= 4) && <small>最容易送错</small>}
              </button>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 域一串讲 ───────────── */

const SKILLS = [
  { en: "Prompt Construction", zh: "写完整", mail: "第一稿冷，是请求里没有读者、关系和日期", exam: "给一份放哪都行的输出，问补什么", tint: "coral", at: 1 },
  { en: "Task Decomposition and Sequencing", zh: "拆步骤", mail: "大评估先定大纲，逐节写，每节看一眼", exam: "给一个大交付物，问怎么安排", tint: "sky", at: 2 },
  { en: "Prompt Diagnosis and Iteration", zh: "会诊断", mail: "接着改、重开、换办法，看症状开药方", exam: "给一段卡住的对话，问下一步", tint: "mint", at: 3 }
] as const;

function Domain() {
  const step = useStep("domain");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const seen = (i: number) => !isClassroom || step >= SKILLS[i].at;
  return (
    <Frame slideId="domain" eyebrow="域一收尾 · 15%" title="Task Definition and Prompting" compact>
      <div className="b-three dom05">
        {SKILLS.map((k, i) => (
          <button key={k.en} type="button" aria-pressed={mine.includes(i)} className={`tint-${k.tint} ${seen(i) ? "" : "dim05"}`} onClick={() => setMine(mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i])}>
            <strong>{k.zh}</strong><b>{k.en}</b><p>{k.mail}</p>
            {(mine.includes(i) || (isClassroom && step >= 5)) && <em><i>题目里</i>{k.exam}</em>}
          </button>
        ))}
      </div>
      <At slide="domain" at={4} className="b-moral">第一轮就偏：先补产出，<span className="marker">用不着重开</span></At>
    </Frame>
  );
}

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="考试里的几个陷阱" title="看着像答案的错项" tone="night">
    <Swaps items={[
      { say: "再改一轮，或者换更强的模型", title: "旧要求还在", fix: "再改一轮，是往冲突里添话。换模型，那些话照样躺在对话里。", tint: "coral" },
      { say: "让它总结它觉得我要什么", title: "绕了一圈", fix: "你已经想清楚的事，又交回去让它猜。直接写清楚就好。", tint: "sky" },
      { say: "改了好几轮，那就重开", title: "看打架，不看轮数", fix: "只差一句，接着改。矛盾打架才重开，每周重贴换办法。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap also={{ title: "Working Memory", href: "https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory", length: "25 分钟" }} title="三块路牌，带走"
    keeps={[
      { big: "接着改", text: "方向对，只差一点，一句话说得完", tint: "mint" },
      { big: "重开", text: "要求打架了，把想明白的一次写清", tint: "coral" },
      { big: "换办法", text: "怎么问都不行，或者老在重复", tint: "sky" }
    ]}
    next="进域二，占分最高的一块：它交给你的东西，能不能用？"
    watch={{ title: "Projects are now a conversation with Claude", why: "看看 Project 在画面上长什么样。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=5qt_aGyAsKk", length: "1 分 23 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>三条路<br />选对一条</>} lead="接着改、重开，还是换办法？" orbit={["第十轮了", "再改一次？", "打架了", "又贴一遍"]} art={<Signpost />} />,
  <Knot />, <Roads />, <Iterate />, <Restart />, <Change />, <Edge />, <Check />, <Demo />, <Practice />, <Review />, <Domain />, <Pitfalls />, <Close />
]);
