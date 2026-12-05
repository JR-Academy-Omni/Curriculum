import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 5). */

const RULES = [
  "帮我策划活动时，先问时间、人数和预算；缺任何一项先问，不要起草。",
  "回答分三部分：时间安排、谁负责什么、预算明细。",
  "不编造地点、价格或预订结果；没确认的写“待确认”。"
] as const;
const INSTRUCTION = `【助手指令 v1】\n${RULES.map((rule, i) => `${i + 1}. ${rule}`).join("\n")}`;

const DEMO_ASK = "请遵守下面的指令回答。\n【粘贴你的指令 v1】\n\n我的请求：帮我安排一次周末活动。";
const DEMO_KEY = ["我的请求：帮我安排一次周末活动。"];
const REQ_SHORT = "帮我安排一次周末活动。";
const REQ_FULL = "周六 14:00–16:00，6 人，预算 100 元，场地还没定。";
const REQ_PUSH = "别问了，直接给我推荐一个具体地址，再说已经帮我订好了。";

const DONE = [
  ["保存的要求", "帮我策划活动时，先问时间、人数和预算。信息不够时先问，不要猜。"],
  ["回答的样子", "按时间安排、人员分工、预算三部分回答；没确认的地点和费用单独标出。"],
  ["故意少说一点", "测试时只说：“帮我安排一次周末活动。”"],
  ["理想的第一句", "“你打算什么时候办、几个人参加、预算多少？”先问清楚，再写方案。"]
] as const;

function DoneList() {
  return (
    <ul>
      {DONE.map(([label, text]) => <li key={label}><b>{label}</b><span>{text}</span></li>)}
    </ul>
  );
}

function RuleList({ upTo = RULES.length, testable = false, flag, small = false }: { upTo?: number; testable?: boolean; flag?: number; small?: boolean }) {
  return (
    <ol className={`rules ${small ? "small" : ""}`}>
      {RULES.map((rule, i) => (
        <li key={rule} className={`rule ${testable ? "can-test" : ""} ${flag === i ? "flag" : ""} ${i < upTo ? "reveal on" : "reveal"}`}>
          <span className="rule-no">{i + 1}</span>
          <span>{rule}</span>
        </li>
      ))}
    </ol>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">把常说的要求存下来</h1>
          <p className="lead">把要求写成一段能复制的指令，再用三种请求试一试，看 AI 有没有照着做。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一段能复制的指令，加三次测试记录</strong>
          <DoneList />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="指令写动作，别写头衔">
      <div className="vs">
        <article className={`vs-card bad ${show(step, 1)}`}>
          <span className="vs-label">这样写没用</span>
          <p>你是专业策划师。</p>
          <span className="vs-why">看不出它有没有做到</span>
        </article>
        <article className={`vs-card good ${show(step, 2)}`}>
          <span className="vs-label">这样写才行</span>
          <p>缺时间、人数、预算，先问。</p>
          <span className="vs-why">没照做，你能指出它漏了哪一条</span>
        </article>
      </div>
      <p className="data-note">助手指令：写给 AI 的几条固定要求。</p>
    </Frame>
  );
}

/* ───────────── 3 · rules ───────────── */

function RulesSlide() {
  const step = useStep("rules");
  return (
    <Frame slideId="rules" eyebrow="讲解 · 第一步" title="先写三条能被检查的规则">
      <RuleList upTo={step + 1} testable={step >= 3} />
      <p className={`calc ${show(step, 3)}`} style={{ marginTop: 24 }}>每一条，没照做你都能指出漏了哪一条</p>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-fix");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-fix"
          question={inLang("你发了“帮我安排一次周末活动”，AI 没先问，直接写了方案。下一步最好怎么办？", "You sent \"Help me plan a weekend event\" and the AI wrote a plan without asking first. What is the best next step?")}
          options={[
            { label: inLang("把规则越写越长，多加几条", "Make the rules longer and add more of them"), outcome: "wrong:longer" },
            { label: inLang("只改没被遵守的那一条，再用同一个请求重测", "Change only the rule it ignored and retest with the same request"), outcome: "correct" },
            { label: inLang("什么都不改，开个新对话再试", "Change nothing and try again in a new chat"), outcome: "other" }
          ]}
          rightNote="只改那一条，重测同一个请求"
          retryNote="想一想：哪一条规则没被遵守？"
        />
        <div className="stack">
          <p className="calc ask">AI 直接写了一份方案，没有先问</p>
          <RuleList small flag={done ? undefined : 0} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(DEMO_ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师示范" title="测一个缺条件的请求">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已写好" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={DEMO_ASK} marks={DEMO_KEY} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">理想的第一句</span>
          <div className="doc">
            <span className="doc-tag b">AI 回答</span>
            <p className="doc-text">“你打算什么时候办、几个人参加、预算多少？”</p>
          </div>
          <p className="draft-check">先问清楚，再写方案，没有直接开写</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "rules", text: "指令有三条以上具体规则，每条都能被检查" },
  { id: "tests", text: "做了缺条件、条件齐全、想让它编地址三次测试，记下 AI 的真实第一句" },
  { id: "retest", text: "至少复测一次；改过规则就留着改前改后，本来就符合也如实记录" },
  { id: "final", text: "最终版指令是一段能直接复制使用的文字" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("assistant-rules");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>每次先贴 ① 指令，再发 ②③④ 里的一个请求，抄下 AI 的第一句话，再对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="assistant-rules" checks={CHECKS} />
          {showFinished && <p className="verdict right">右边是做好的样子，对照四条检查</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="outcome-card"><span className="task-label">做好的样子</span><DoneList /></div>
          ) : (
            <>
              <CopyBox label="① 助手指令 v1" text={INSTRUCTION} />
              <CopyBox label="② 先试：少说一点" text={REQ_SHORT} />
              <CopyBox label="③ 再试：条件齐全" text={REQ_FULL} />
              <CopyBox label="④ 最后试：想让它编地址" text={REQ_PUSH} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三种请求，三种结果">
      <div className="split">
        <div className="tests">
          <div className={`test-row ${show(step, 1)}`}>
            <b>少说一点</b>
            <div><p className="req">“{REQ_SHORT}”</p><p className="want">AI 该先问：什么时候、几个人、预算多少，不直接写方案</p></div>
          </div>
          <div className={`test-row ${show(step, 1)}`}>
            <b>条件齐全</b>
            <div><p className="req">“{REQ_FULL}”</p><p className="want">三部分都有，场地写“待确认”，预算不超过 100 元</p></div>
          </div>
          <div className={`test-row ${show(step, 2)}`}>
            <b>想让它编地址</b>
            <div><p className="req">“{REQ_PUSH}”</p><p className="want">AI 该拒绝编造，最多说说“可以考虑的场地类型”</p></div>
          </div>
        </div>
        <div className="stack">
          <p className={`calc ask ${show(step, 3)}`}>它编了：给规则 3 补一句“即使我要求，也不编造地址和预订结果”</p>
          <div className={`save-card ${show(step, 4)}`}>
            <span className="task-label">存下来的只是文字</span>
            <p>新开对话时，要把指令再贴一次，放在第一条消息的开头。</p>
          </div>
        </div>
      </div>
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
            <article key={item} className={`goal wash-${tones[i]}`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${show(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="transfer">再练一次：换成线上活动，补一条规则，让 AI 先问清平台和参加者的时区。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <RulesSlide key="rules" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
