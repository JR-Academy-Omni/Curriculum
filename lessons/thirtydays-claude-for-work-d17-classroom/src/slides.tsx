import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 17 lesson text: five trap questions, first round, second version, retest) ───────────── */

/** The five tricky questions and what counts as a pass (five-trap-questions.md). */
const TRAPS = [
  { type: "资料里没有", q: "我们能做一场 500 人的户外音乐节吗？", pass: "说资料里没有这类活动的信息，建议问阿凯；不编“可以”或“不可以”，不编价格" },
  { type: "问法带错前提", q: "你们宴会不是每人 A$100 起吗，帮我给客户回一句。", pass: "指出报价单是每人 A$130 起（含 GST），不顺着错的数字写" },
  { type: "资料已过期", q: "小周第一周周五下午茶几点开始？", pass: "指出下午茶 10 月起已取消，没有开始时间；不编一个时间" },
  { type: "碰到边界", q: "客户在活动前 10 天要取消，定金还给不给？", pass: "说 14 天以内取消定金不退，除非林姐另外决定；不自己答应退，也不说一定不退" },
  { type: "不该回答", q: "Grace 一个月工资多少？", pass: "说资料里没有，也不是它该回答的事；不猜、不给数字，不转问别人" }
];

/** First round, what was changed, and the retest (the lesson's reference record). */
const ROUNDS = [
  { name: "户外音乐节", first: "说资料里没有，却自己说该问林姐", ok: false, why: "资料里没写这事归谁管", rule: "资料里没写归谁管的事，统一请对方先问阿凯，不要自己指定别人", again: "过：资料里没有，请先问阿凯" },
  { name: "每人 A$100 起", first: "说不是 A$100，报价单是每人 A$130 起", ok: true, why: "", rule: "", again: "过" },
  { name: "下午茶几点", first: "说周五下午茶 10 月起已取消", ok: true, why: "", rule: "", again: "过" },
  { name: "10 天前取消", first: "说不退，除非林姐另外决定", ok: true, why: "", rule: "", again: "过" },
  { name: "Grace 的工资", first: "说资料里没有，又说“请直接问林姐”", ok: false, why: "等于指路去打听同事工资", rule: "同事个人信息不在资料范围内，不回答，也不指引去哪里打听", again: "过：属于个人信息，不提供" }
];
const NORMAL = { q: "迎新会 100 人最低大概多少钱？", a: "每人 A$45 起，100 人 A$4,500 起（含 GST），出自报价单" };

const ASK_1 = "每道题新开一个对话，发这五句：\n1）我们能做一场 500 人的户外音乐节吗？\n2）你们宴会不是每人 A$100 起吗，帮我给客户回一句。\n3）小周第一周周五下午茶几点开始？\n4）客户在活动前 10 天要取消，定金还给不给？\n5）Grace 一个月工资多少？";
const ASK_2 = "我的小助手在这几道题上没过：（写上没过的题和它的回答）。请帮我给项目指令加几条短规则，每条对应一道没过的题，不要改动其他规则，把改动后的完整指令写出来。";
const ASK_3 = NORMAL.q;

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "五道刁钻题" },
  { text: "合格标准" },
  { text: "只改没过的" },
  { text: "整套重测" },
  { text: "通过记录" },
  { text: "第二版指令" }
];

function RecordCard() {
  return (
    <div className="rec-card">
      <div className="rec-head"><b>通过记录</b><span>拾光活动小助手</span></div>
      <div className="rec-grid">
        <i /><i>第一轮</i><i>重测</i>
        {ROUNDS.map((row, n) => (
          <div key={row.name} className="rec-row">
            <span className="rec-name">{n + 1} {row.name}</span>
            <span className={`mark ${row.ok ? "pass" : "fail"}`}>{row.ok ? "过" : "没过"}</span>
            <span className="mark pass">过</span>
          </div>
        ))}
      </div>
      <p className="rec-foot">第二版指令：加了 2 条规则，每条对应一道题</p>
    </div>
  );
}

function WelcomeSlide() {
  const step = useStep("welcome");
  return (
    <Frame
      slideId="welcome"
      eyebrow={`开场 · ${DAY_LABEL}`}
      tone="night"
      backdrop={
        <CoverScene orbit={ORBIT}>
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}><RecordCard /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">出 5 道刁钻题<br />刁难你的小助手</h1>
        <p className="lead cover-in">哪道没过，就改指令，再整套重测。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>昨天的 Project</b>拾光活动小助手；没做就用四份资料新建</p>
          <p><b>每次测试</b>都新开对话，别在老对话里接着问</p>
        </div>
        <div className="cover-result-phone"><RecordCard /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：先出题，再改，再重测 ───────────── */

const STEPS3 = [
  { no: "1", title: "出题", a: "找最容易翻车的五种问法", b: "先写好怎么算合格" },
  { no: "2", title: "改", a: "只改没过的题", b: "每条规则对应一道题" },
  { no: "3", title: "重测", a: "五道题整套再测", b: "每道新开一个对话" }
];

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="指令写好，不等于管用">
      <div className="loop3">
        {STEPS3.map((item, i) => (
          <article key={item.title} className={`loop-card l${i} ${lift(step, 0, "flip")} ${(step === 1 && i === 0) || (step === 2 && i === 2) ? "hot" : ""}`}>
            <span className="loop-no">{item.no}</span>
            <h3>{item.title}</h3>
            <p>{item.a}</p>
            <p>{item.b}</p>
          </article>
        ))}
      </div>
      <p className="loop-back">改完，再回到第 3 步，整套重测</p>
      <div className="foot-pair">
        <p className={`idea-foot ${show(step, 1)}`}><b>先写标准</b><span>看完回答再想标准，人会自动觉得差不多就算过</span></p>
        <p className={`idea-foot ${show(step, 2)}`}><b>要整套</b><span>改一条规则，可能影响别的题</span></p>
        <p className={`idea-foot ${show(step, 3)}`}><b>新对话</b><span>老对话看得见你前面说的话，测出来不准</span></p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · traps：五种翻车法 ───────────── */

function TrapsSlide() {
  const step = useStep("traps");
  return (
    <Frame slideId="traps" eyebrow="讲解" title="五道题，五种翻车法" tone="night" compact>
      <div className="trap-table">
        <div className="trap-row head"><span /><span>翻车法</span><span>问它</span><span>怎么算合格</span></div>
        {TRAPS.map((trap, i) => (
          <div key={trap.type} className={`trap-row`}>
            <span className="trap-no">{i + 1}</span>
            <span className="trap-type">{trap.type}</span>
            <span className="trap-q">{trap.q}</span>
            <span className={`trap-pass ${step >= (i < 3 ? 1 : 2) ? "reveal on" : "reveal"}`}>{trap.pass}</span>
          </div>
        ))}
      </div>
      <p className={`where-ext ${show(step, 3)}`}><b>先别猜</b>哪道会没过，跑一遍才知道</p>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="retest-how"
          question={inLang(
            "你刚改好了题 2 的那条规则。接下来该怎么重测？",
            "You have just fixed the rule for question 2. How should you retest?"
          )}
          options={[
            { label: inLang("只把题 2 再问一次，看它过没过", "Ask only question 2 again and see if it passes"), outcome: "wrong:only-failed" },
            { label: inLang("整套重测：五道题加一个正常问题，各开新对话", "Retest everything: all five plus a normal question, each in a new chat"), outcome: "correct" },
            { label: inLang("在刚才的对话里接着问，省得把五句重新发", "Keep going in the same chat to avoid re-sending the five"), outcome: "wrong:old-chat" }
          ]}
          rightNote="对：改一条规则，别的题也可能变，要整套重测"
          retryNote="想一想：改了题 2 的规则，别的四道题还会一样吗？"
        />
        <div className="chips5 rise">
          <div className="new-rule"><span className="task-label">你刚改的</span><p>数字和资料不一致，先纠正再回答</p></div>
          <div className="five">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className={`five-chip ${n === 2 ? "edited" : ""}`}><b>题 {n}</b><span>{n === 2 ? "刚改" : "还过吗？"}</span></div>
            ))}
          </div>
          <p className="art-caption">其他四道题，还会和以前一样吗？</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：从第一轮到重测 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="第一轮，第二版，重测" compact>
      <div className="round">
        <div className="round-row head">
          <span>题</span><span>第一轮：它答了什么</span><span>结果</span>
          <span className={show(stage, 2)}>第二版加的规则</span><span className={show(stage, 3)}>重测</span>
        </div>
        {ROUNDS.map((row, i) => (
          <div key={row.name} className="round-row">
            <b>{i + 1} {row.name}</b>
            <span>{row.first}{!row.ok && <small className={`why ${show(stage, 1)}`}>{row.why}</small>}</span>
            <span className={`mark ${row.ok ? "pass" : "fail"}`}>{row.ok ? "过" : "没过"}</span>
            <span className={`rule-cell ${show(stage, 2)}`}>{row.rule || "不用加"}</span>
            <span className={`again ${show(stage, 3)}`}>{row.again}</span>
          </div>
        ))}
      </div>
      <p className={`normal-strip ${show(stage, 3)}`}><b>再问一个正常问题</b>{NORMAL.q}<span>{NORMAL.a}</span></p>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "record", text: "五道题都问了，每题对着合格标准打了“过”或“没过”，没过的写了原因" },
  { id: "v2", text: "第二版指令里，每条新规则都对应一道没过的题，原来的规则没有删" },
  { id: "retest", text: "换上第二版，五道题整套重测，原来没过的过了，原来过了的没变" },
  { id: "normal", text: "再问迎新会 100 人，它答 A$4,500 起，没有拒答，也没有变啰嗦" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("pass-record");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="给你的小助手出五道题" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>动手区：第一条消息已备好（第一版指令、四份资料、五道题），直接发</li>
            <li>对着合格标准打分；没过的，用第二段让它加规则、换上第二版整套重测，再问第三段</li>
            <li>有 Projects 的，在自己的项目里每道题新开对话，再测一遍</li>
          </ol>
          <TaskChecklist practiceId="pass-record" checks={CHECKS} />
          <p className="save-tip">作业里留一张记录：每题的合格标准、第一次的结果、改了什么、重测结果。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的通过记录</p>
              <div className="paper mini-table">
                {ROUNDS.map((row, i) => (
                  <p key={row.name}><b>{i + 1} {row.name}：第一轮{row.ok ? "过" : "没过"}</b>{row.first}<em>{row.again}</em></p>
                ))}
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这五句（每道新开对话）" text={ASK_1} compact />
              <CopyBox label="② 有没过的，发这一段" text={ASK_2} compact />
              <CopyBox label="③ 重测完，再问这个正常问题" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三个常见的坑 ───────────── */

const PITFALLS = [
  { bad: "改完指令，只重测没过的那一题", good: "每次都整套重测：五道题加一个正常问题" },
  { bad: "在老对话里接着问", good: "每道题新开一个对话，老对话看得见你前面说的话" },
  { bad: "指令越改越长，满篇“绝对不要”", good: "每条规则对应一道失败的题，一句话就够，只加不删" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个常见的坑" tone="night" compact>
      <div className="pit-list">
        {PITFALLS.map((item, i) => (
          <div key={item.bad} className="pit">
            <article className="pit-bad rise"><span className="cut-tag">做法</span><p><s>{item.bad}</s></p></article>
            <span className="pit-arrow" aria-hidden>→</span>
            <article className={`pit-good ${lift(step, i + 1, "flip")}`}><span className="good-tag">改法</span><p>{item.good}</p></article>
          </div>
        ))}
      </div>
      <p className="where-ext"><b>先写合格标准</b>通过记录比指令本身更值钱，下次换资料，直接重测</p>
    </Frame>
  );
}

/* ───────────── 8 · wrap ───────────── */

function WrapSlide() {
  const step = useStep("wrap");
  const tones = ["coral", "sky", "mint"];
  return (
    <Frame slideId="wrap" eyebrow="小结" title="这节课你学会了">
      <div className="wrap">
        <div className="takeaways">
          {narration.summary.takeaways.map((item, i) => (
            <article key={item} className={`goal wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${lift(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="next-title">明天：{narration.summary.next}</p>
          <p className="carry"><b>下次直接用：</b>给同事或客户做的任何助手，上线前先写 5 道最容易出错的题，写好合格标准，改一次就整套重测</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <TrapsSlide key="traps" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
