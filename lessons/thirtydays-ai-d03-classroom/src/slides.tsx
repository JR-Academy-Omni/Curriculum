import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, asset, inLang, show, usePractice, useTypewriter } from "./kit";
import { useLesson, useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 3): the invitation draft, and the request sent with it. */

type PracticeSpec = { prompt: string; checks: { id: string; text: string }[] };
const { spec } = (narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: PracticeSpec } }).practice;
const ASK = spec.prompt;
const ASK_KEY_LINES = ["请只把四个人改成两个人：留下左边穿珊瑚色毛衣的女生和戴眼镜的男生。", "餐桌、食物、房间、颜色和画风都不变，左边三分之一继续空着。"];

const PICTURES = {
  draft: "初稿：圆木桌边四个朋友吃火锅，左边三分之一是空白",
  revised: "改后：只剩穿珊瑚色毛衣的女生和戴眼镜的男生，餐桌、食物和左边空白不变",
  vague: "只说“再好看一点”拿回来的图：还是四个人，画风、灯光和窗外天色都变了"
} as const;

function Cover({ name, caption }: { name: keyof typeof PICTURES; caption?: string }) {
  return (
    <figure className="cover">
      <img src={asset(`images/${name}.jpg`)} alt={PICTURES[name]} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">改一张聚餐邀请图</h1>
          <p className="lead">跟 AI 说一句话就能改图：说清改哪一处、保留什么，再对照两版检查有没有多改。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <div className="outcome-card">
          <span className="task-label">下课时你会有</span>
          <strong>两版邀请图，只改了人数</strong>
          <div className="cover-pair"><Cover name="draft" caption="初稿 · 四个人" /><Cover name="revised" caption="改后 · 两个人" /></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="改哪里，留什么，都要说">
      <div className="vague">
        <Cover name="vague" />
        <p><b>只说“再好看一点”，AI 回来的图</b>画风、灯光、窗外天色都换了，人还是四个。</p>
      </div>
      <div className="roles">
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">要改的</span>
          <p>只改一处：把四个人改成两个人。</p>
        </article>
        <article className={`role wash-mint ${show(step, 2)}`}>
          <span className="role-who">要留的</span>
          <p>餐桌、食物、颜色，还有左边那块空白。</p>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · look ───────────── */

function LookSlide() {
  const step = useStep("look");
  return (
    <Frame slideId="look" eyebrow="讲解 · 第一步" title="先看清图里有什么">
      <div className="split">
        <Cover name="draft" caption="初稿 · 桌边四个人，左边留白放标题" />
        <div className={show(step, 1)}><Cover name="revised" caption="改后 · 两个人，其余都没动" /></div>
      </div>
      <p className={`data-note ${show(step, 2)}`}>图里画两个人是构图；真来吃饭的，还是那六位。</p>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-request"
          question={inLang("你只想把四个人改成两个人，哪句要求最好？", "You only want two people instead of four. Which request works best?")}
          options={[
            { label: inLang("再好看一点。", "Make it look better."), outcome: "wrong:vague" },
            { label: inLang("把四个人改成两个人，餐桌、食物、颜色和左边留白都不变。", "Change the four people to two. Keep the table, food, colours and the empty left side."), outcome: "correct" },
            { label: inLang("整张图重画，画两个人。", "Redraw the whole picture with two people."), outcome: "other" }
          ]}
          rightNote="改哪里、留什么，都说清楚了"
          retryNote="想一想：这句话有没有说哪些不许动？"
        />
        <Cover name="draft" caption="初稿" />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="把初稿交给 AI">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已写好" : "老师正在写"}</span></div>
          <p className="chat-text">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
          <div className="attached"><img src={asset("images/draft.jpg")} alt={PICTURES.draft} /><span>初稿图片<small>点上传，从相册或文件里选</small></span></div>
        </div>
        <div className="stack">
          <div className="fixes">
            <p><b>改什么</b>四个人改成两个人，点名留下哪两位</p>
            <p><b>留什么</b>餐桌、食物、颜色、左边空白</p>
          </div>
          <p className="data-note">平时用的 AI 助手也一样：上传一张图，直接说怎么改。</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

function PracticeSlide() {
  const { revealed, outcome } = usePractice("cover-edit");
  const { phone } = useLesson();
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>{phone ? "保存初稿图片，发给能改图的 AI 助手，说清改哪里、留什么，再对照下面四条。" : "在动手区写一句话，说清改哪里、留什么，点「改图」。新图出来后，对照下面四条。"}</p>
          </div>
          <TaskChecklist practiceId="cover-edit" checks={spec.checks} />
          {showFinished && <p className="verdict right">右边是做好的两版，对照四条检查</p>}
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="cover-pair"><Cover name="draft" caption="初稿" /><Cover name="revised" caption="改后" /></div>
          ) : (
            <>
              <Cover name="draft" caption="初稿 · 就改这一张" />
              <CopyBox label="不知道怎么写？可以参考这一句" text={ASK} />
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
  const kept = ["餐桌", "食物", "颜色", "左边留白"];
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="对照两版，看有没有多改">
      <div className="split">
        <div className="cover-pair"><Cover name="draft" caption="初稿" /><Cover name="revised" caption="改后" /></div>
        <div className="stack">
          <div className="fixes"><p><b>变了</b>人数：四个 → 两个</p></div>
          <div className={`kept-list ${show(step, 1)}`}>
            {kept.map((item) => <span key={item}>✓ {item}</span>)}
          </div>
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">标题别画进图里</span>
            <p>让 AI 留白，标题以后用文字加，不然常会出现看不清的字。</p>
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
          <p className="transfer">再练一次：让 AI 把留白挪到右边，两个人、餐桌和食物都不动。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <LookSlide key="look" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
