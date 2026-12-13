import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, TaskChecklist, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 19). */

const SOURCE_INPUT = "姓名林夏，本组2人，自带手机，不订阅消息。每组1–4人，全场最多12人；活动仍为2026-10-17，尚未同意改到18日。不填真实邮箱或手机号。";
const ASK =
  "我在填一张练习报名表。资料：" + SOURCE_INPUT + "请帮我逐字段核对我填的内容；我只点“检查草稿”，不点提交。";
const FOLLOW_UP =
  "我把人数改成 5 点了检查，又改回 2；还清空姓名检查了一次，再填回林夏。请帮我核对每次结果：5 应该被拒绝，姓名不能为空，恢复后预览要和资料一致。";

type FormState = { name: string; people: string; phone: boolean; subscribe: boolean };
const FILLED: FormState = { name: "林夏", people: "2", phone: true, subscribe: false };

function FormCard({ state, flag }: { state: FormState; flag?: "people" | "name" | null }) {
  return (
    <div className="form-card">
      <span className="task-label">报名表</span>
      <div className={`field ${flag === "name" ? "bad" : ""}`}><label>姓名</label><span className="input">{state.name || "（空）"}</span></div>
      <div className={`field ${flag === "people" ? "bad" : ""}`}><label>本组人数</label><span className="input">{state.people}</span></div>
      <div className="field"><label>自带手机</label><span className={`box ${state.phone ? "on" : ""}`}>{state.phone ? "✓" : ""}</span></div>
      <div className="field"><label>订阅消息</label><span className={`box ${state.subscribe ? "on" : ""}`}>{state.subscribe ? "✓" : ""}</span></div>
      <div className="form-actions"><span className="btn-check">检查草稿</span><span className="btn-off">提交练习表单</span></div>
    </div>
  );
}

function PreviewCard({ highlightStatus = false }: { highlightStatus?: boolean }) {
  return (
    <div className="preview-card">
      <span className="task-label">检查后的预览</span>
      <dl>
        <div><dt>姓名</dt><dd>林夏</dd></div>
        <div><dt>人数</dt><dd>2</dd></div>
        <div><dt>自带手机</dt><dd>是</dd></div>
        <div><dt>订阅</dt><dd>否</dd></div>
        <div><dt>活动日期</dt><dd>2026-10-17</dd></div>
        <div className={highlightStatus ? "status hot" : "status"}><dt>状态</dt><dd>尚未提交</dd></div>
      </dl>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">让 AI 帮你操作网页</h1>
          <p className="lead">昨天你回复了改期的来信。今天填一张报名表：填好、检查、核对，但不提交。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>填好且核验过的报名草稿</strong>
          <PreviewCard />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="填写、检查、提交，是三个动作">
      <div className="takeaways acts">
        <article className={`goal wash-sky ${show(step, 1)}`}><span className="goal-no">01</span><strong>填写</strong><p>把内容放进格子</p></article>
        <article className={`goal wash-mint ${show(step, 1)}`}><span className="goal-no">02</span><strong>检查</strong><p>看格子对不对，表单挑错，你逐项对</p></article>
        <article className={`goal wash-coral ${show(step, 2)} ${step >= 2 ? "today" : ""}`}><span className="goal-no">03</span><strong>提交</strong><p>真的交出去：要你自己决定，今天不点</p></article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · form ───────────── */

function FormSlide() {
  const step = useStep("form");
  return (
    <Frame slideId="form" eyebrow="讲解 · 第一步" title="先看表单要填什么">
      <div className="split">
        <FormCard state={FILLED} />
        <div className="conditions">
          <div className="condition"><span className="condition-label">资料</span><span className="condition-value">林夏，2 人，自带手机，不订阅</span></div>
          <div className={`condition open ${show(step, 1)}`}><span className="condition-label">每组</span><span className="condition-value">1–4 人</span></div>
          <div className={`condition open ${show(step, 1)}`}><span className="condition-label">全场</span><span className="condition-value">最多 12 人</span></div>
          <div className={`condition ${show(step, 2)}`}><span className="condition-label">日期</span><span className="condition-value">仍是 2026-10-17</span></div>
          <div className={`condition ${show(step, 2)}`}><span className="condition-label">联系方式</span><span className="condition-value">不填真实邮箱和手机号</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-group");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-group"
          question={inLang("每组最多 4 人，全场最多 12 人。林夏这一组填 5 人，检查会怎么说？", "A group can have at most 4 people and the event at most 12. Lin Xia's group enters 5. What does the check say?")}
          options={[
            { label: inLang("通过，没超过 12 人", "Passes, it is under 12"), outcome: "wrong:total" },
            { label: inLang("不通过：每组最多 4 人", "Fails: a group can have at most 4"), outcome: "correct" },
            { label: inLang("通过，提交的时候再说", "Passes, deal with it at submit"), outcome: "other" }
          ]}
          rightNote="每组 4 人和全场 12 人是两层限制"
          retryNote="想一想：这一格问的是本组，还是全场？"
        />
        <FormCard state={{ ...FILLED, people: "5" }} flag={done ? "people" : null} />
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const state: FormState = step === 2 ? { ...FILLED, people: "5" } : step === 3 ? { ...FILLED, name: "" } : FILLED;
  const flag = step === 2 ? "people" : step === 3 ? "name" : null;
  const result =
    step <= 0 ? null : step === 2 ? "被拒绝：每组最多 4 人" : step === 3 ? "姓名不能为空" : "ok";
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="填表，只点检查">
      <div className="split">
        <FormCard state={state} flag={flag} />
        <div className="stack">
          <span className="result-label">{step <= 0 ? "填好后，只点“检查草稿”" : "点“检查草稿”之后"}</span>
          {result === "ok" && <PreviewCard highlightStatus={step >= 4} />}
          {result && result !== "ok" && (
            <div className="error-card"><b>没通过</b><span>{result}</span></div>
          )}
          {step >= 4 && <p className="draft-check">订阅还是没选，状态是“尚未提交”</p>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "fields", text: "预览里的姓名、人数 2、不订阅，和资料逐字段对得上" },
  { id: "submit", text: "只点了“检查草稿”，没点提交，也没填真实邮箱或手机号" },
  { id: "five", text: "人数改 5 被拒绝，你没有去改页面上限绕过" },
  { id: "empty", text: "姓名清空也被拒绝，填回林夏、人数改回 2 后预览恢复正确" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("form-draft");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">用今天练习材料里的表单（CareerOS 里也能做）</span>
            <p>打开这节课的表单，照 ① 填好，只点检查；再照 ② 出错、恢复；然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="form-draft" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是检查通过后的预览，对照资料核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">检查通过后的预览</span><PreviewCard /></div>
          ) : (
            <>
              <CopyBox label="① 照这份资料填，发给 AI 一起核对" text={ASK} />
              <CopyBox label="② 出错再恢复后，追问这句" text={FOLLOW_UP} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="检查通过，不等于已报名">
      <div className="split">
        <div className="stack">
          <span className="result-label">一个读着让人放心的回答</span>
          <div className="wrong-answer">
            <p><span className={step >= 1 ? "struck" : ""}>已提交，报名成功</span>。</p>
          </div>
          <div className={`fixes ${show(step, 1)}`}>
            <p><b>预览写着</b>状态：尚未提交</p>
            <p><b>检查通过</b>只说明格子填得对</p>
          </div>
        </div>
        <div className="stack">
          <PreviewCard highlightStatus={step >= 1} />
          <div className={`save-card ${show(step, 3)}`}>
            <span className="task-label">存下来</span>
            <p>检查后的预览、错误提示和你改回来的过程，一起存进作品。重置会清掉输入，先保存。</p>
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
          <p className="transfer">再练一次：人数改成 5，检查失败后恢复成 2；清空姓名，再恢复练习名。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <FormSlide key="form" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
