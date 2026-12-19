import { useState } from "react";

// Day 5 · 三条路. One page per narration section, in the same order.

import { Ask, Cover, Sorter, Swaps } from "./blocks";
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

const ROUNDS = ["正式一点", "不对，亲切一点", "太长了，短一点", "加上公司介绍", "口气别太软", "还是第一版的感觉"];

function Knot() {
  const step = useStep("knot");
  const { isClassroom } = useLesson();
  const [rounds, setRounds] = useState(isClassroom ? 1 : 3);
  const [fresh, setFresh] = useState(false);
  const n = isClassroom && step >= 2 ? Math.max(rounds, 6) : rounds;
  const clean = fresh || (isClassroom && step >= 3);
  return (
    <Frame slideId="knot" eyebrow="越改越乱" title="你说过的话，一句都没走" tone="night">
      <div className="knot">
        <div className={`pile${clean ? " clean" : ""}`} role="status">
          {clean
            ? <div className="one tint-mint"><b>新对话，第一句</b><p>写一封面试邀请，给产品岗候选人。语气亲切、120 字以内、不放公司介绍，最后一行写清时间和地址。</p></div>
            : ROUNDS.slice(0, n).map((r, i) => <p key={r} className="b-me" style={{ rotate: `${[0, -3, 4, -5, 3, -4][i]}deg`, marginRight: [0, 90, 10, 150, 40, 100][i] }}>{r}</p>)}
        </div>
        <div className="b-stack knot-side">
          <p className="b-num">{clean ? 1 : n}</p>
          <p className="b-mid">{clean ? "条要求，清清楚楚" : n < 3 ? "条要求，还顾得过来" : "条要求，它每次都得一起看"}</p>
          <div className="b-row">
            {!clean && <button type="button" className="b-pill" disabled={n >= 6} onClick={() => setRounds(n + 1)}>{n >= 6 ? "已经打结了" : "再改一轮"}</button>}
            <button type="button" className="run-btn" onClick={() => { setFresh(!clean); if (clean) setRounds(1); }} disabled={!clean && n < 3 || (isClassroom && step === 3 && !fresh)}>{clean ? "再看一遍" : "重开"}</button>
          </div>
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
      <p className={`b-moral ${show(step, 3)}`}>一句话说得完吗？<span className="marker">跟前面打不打架？</span></p>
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
  const taught = isClassroom ? (step >= 2 ? [0, 1, 2] : step === 1 ? [0, 1] : []) : [];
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

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [sent, setSent] = useState(false);
  const good = sent || (isClassroom && step >= 3);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="货款要晚十天，怎么开口？" compact>
      <div className="b-cols fill pay">
        <div className={`mail5${good ? " good" : ""}`} key={String(good)}>
          {good
            ? <><p>王会计，您好。跟您说声抱歉，本月这笔货款要晚十天，会在 25 日付出。</p><p>给您添麻烦了，有什么需要我配合的，直接找我就行。</p><p><b>付款日期：本月 25 日</b></p></>
            : <><p className="low">万分抱歉，实在不好意思，恳请您一定多多谅解……</p><p className="high">我司将于 25 日付款，请知悉，勿再催促。</p><em className={show(step, 1)}>上一句在鞠躬，下一句在拍桌子</em></>}
        </div>
        <div className={`slip ${show(step, 2)}`}><b>我想明白的四条</b><ul>{NOTE.map((x) => <li key={x}>{x}</li>)}</ul><button type="button" className="run-btn" onClick={() => setSent(!good)} disabled={isClassroom && step >= 3 && !sent}>{good ? "一轮就对了" : "新对话，一次发过去"}</button></div>
      </div>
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

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个绊脚的念头" tone="night">
    <Swaps items={[
      { say: "聊了这么久，重开多可惜", title: "值钱的在你脑子里", fix: "你想明白的那几条，抄走就行。剩下的，正是拖累它的。", tint: "coral" },
      { say: "这周再把那段 prompt 优化一下", title: "别修句子，修流程", fix: "每周都重复的事，固定进 Project，下周就不用再贴了。", tint: "sky" },
      { say: "重开！这次一句话就够了", title: "把教训全装进去", fix: "背景、任务、读者、约束、材料、格式，一样别落下。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="三块路牌，带走"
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
  <Knot />, <Roads />, <Change />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
