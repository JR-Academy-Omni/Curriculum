import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 8). */

const SOURCE = "AI 体验聚会准备：组织者确认场地和预算；参与者各带一部手机；活动包含动手提问和交流心得；场地确认后再发最终通知。";
const ASK = `仅根据下面说明生成文字树：谁做什么、活动内容、先后顺序。引用原句，顺序用→，不加材料没有的节点。\n\n${SOURCE}`;
const ASK_KEY_LINES = ["引用原句", "不加材料没有的节点"];
const RENAME = "将含糊的“通知”改为“确认场地→发最终通知”，保留原句“场地确认后再发最终通知”。若原本清楚就如实说明。";

const TREE = [
  { name: "谁做什么", tone: "coral", items: [["组织者：确认场地、预算", "“组织者确认场地和预算”"], ["参与者：各带一部手机", "“参与者各带一部手机”"]] },
  { name: "活动内容", tone: "sky", items: [["动手提问；交流心得", "“活动包含动手提问和交流心得”"]] },
  { name: "先后顺序", tone: "sunshine", items: [["确认场地 → 发最终通知", "“场地确认后再发最终通知”"]] }
] as const;

function MapTree({ upTo = TREE.length }: { upTo?: number }) {
  return (
    <div className="tree">
      <div className="tree-root">AI 体验聚会准备</div>
      {TREE.map((branch, i) => (
        <div key={branch.name} className={`branch wash-${branch.tone} ${i < upTo ? "" : "faded-row"}`}>
          <span className="branch-name">{branch.name}</span>
          <ul>
            {branch.items.map(([node, quote]) => (
              <li key={node}><b>{node}</b><i>{quote}</i></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Clauses({ step, from = 0 }: { step: number; from?: number }) {
  const parts = [
    { text: "组织者确认场地和预算", tag: "谁做什么", tone: "coral", at: 1 },
    { text: "参与者各带一部手机", tag: "谁做什么", tone: "coral", at: 1 },
    { text: "活动包含动手提问和交流心得", tag: "活动内容", tone: "sky", at: 2 },
    { text: "场地确认后再发最终通知", tag: "先后顺序", tone: "sunshine", at: 3 }
  ];
  return (
    <div className="clauses">
      <span className="task-label">AI 体验聚会准备</span>
      {parts.map((part) => (
        <p key={part.text} className={step - from >= part.at ? `clause wash-${part.tone} on` : "clause"}>
          <span>{part.text}</span>
          <em>{step - from >= part.at ? part.tag : ""}</em>
        </p>
      ))}
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">把一段说明整理成一张地图</h1>
          <p className="lead">先让 AI 列出文字树，每个节点都指回原文，再做成一张你能点开、能修改的地图。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一张每个节点都有依据的地图</strong>
          <MapTree />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="分支管分类，箭头管先后">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 0)}`}>
          <span className="role-who">AI 来做</span>
          <p>把资料分组，给分支起名字，画出一个能修改的草稿。</p>
        </article>
        <article className={`role wash-coral ${show(step, 1)}`}>
          <span className="role-who">你来做</span>
          <p>判断分类和先后对不对，删掉没有依据的节点。</p>
          <div className={`unknowns ${show(step, 2)}`}>
            <span>分支 = 分类</span>
            <span>箭头 = 先后</span>
          </div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · material ───────────── */

function MaterialSlide() {
  const step = useStep("material");
  return (
    <Frame slideId="material" eyebrow="讲解 · 第一步" title="先自己读一遍">
      <div className="split">
        <Clauses step={step} from={0} />
        <div className="stack">
          <div className={`conditions ${show(step, 1)}`}>
            <div className="condition"><span className="condition-label">谁做什么</span><span className="condition-value">确认场地和预算 · 各带一部手机</span></div>
            <div className={`condition ${show(step, 2)}`}><span className="condition-label">活动内容</span><span className="condition-value">动手提问 · 交流心得</span></div>
            <div className={`condition open ${show(step, 3)}`}><span className="condition-label">先后顺序</span><span className="condition-value">确认场地 → 发最终通知</span></div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-order");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-order"
          question={inLang("“场地确认后再发最终通知”，在地图上该怎么画？", "How should \"send the final notice after the venue is confirmed\" appear on the map?")}
          options={[
            { label: inLang("和“带手机”并排，各是一个分支", "As a branch beside \"bring a phone\""), outcome: "wrong:parallel" },
            { label: inLang("画一个从“确认场地”指向“发最终通知”的箭头", "As an arrow from \"confirm venue\" to \"final notice\""), outcome: "correct" },
            { label: inLang("不用画，通知谁都会发", "Leave it out, anyone can send a notice"), outcome: "other" }
          ]}
          rightNote="先后用箭头：确认场地 → 发最终通知"
          retryNote="再看一眼原句：场地确认之后，才发通知"
        />
        <div className="notice-card">
          <span className="task-label">说明里的最后一句</span>
          <p className="notice-text">
            <span className={done ? "word on" : "word"}>场地确认后</span>再发最终通知。
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="让 AI 列文字树">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 的回答</span>
          <MapTree />
          <p className="draft-check">三个分类都有原句，没有多出酒店、礼物</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "invented", text: "每个节点都能在原文找到依据，没有冒出酒店、礼物" },
  { id: "mixed", text: "谁做什么和活动内容分在两组，没有混在一层" },
  { id: "order", text: "“确认场地 → 发最终通知”画成了箭头，不是并排分支" },
  { id: "edited", text: "你改过一个节点名，并写下了为什么这样改" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("mindmap-tree");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框）发 ①，拿到树后发 ②，再用“更多 → 知识”做成地图，然后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="mindmap-tree" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的地图，对照说明原文核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的地图</span><MapTree /></div>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={ASK} />
              <CopyBox label="② 拿到树以后，发这句改名" text={RENAME} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="整齐，不代表对">
      <div className="split">
        <div className="stack">
          <span className="result-label">一棵读着很整齐的树</span>
          <div className="wrong-answer">
            <p className="nodes">
              <span>确认场地</span><span>带手机</span>
              <span className={step >= 0 ? "struck" : ""}>订酒店</span><span className={step >= 0 ? "struck" : ""}>买礼物</span>
              <span>发最终通知</span>
            </p>
          </div>
          <div className="fixes">
            <p className={show(step, 0)}><b>“订酒店”“买礼物”</b>原文没有，删掉</p>
            <p className={show(step, 1)}><b>“发最终通知”</b>不是并排分支，它在确认场地之后，用箭头</p>
            <p className={show(step, 2)}><b>“已生成图片”</b>你只看到文字，那就只是文字树</p>
          </div>
        </div>
        <div className="stack">
          <div className="clauses tight">
            <span className="task-label">回到原文对照</span>
            <p className="clause on wash-coral"><span>组织者确认场地和预算</span></p>
            <p className="clause on wash-coral"><span>参与者各带一部手机</span></p>
            <p className="clause on wash-sky"><span>活动包含动手提问和交流心得</span></p>
            <p className="clause on wash-sunshine"><span>场地确认后再发最终通知</span></p>
          </div>
          <div className={`save-card ${show(step, 3)}`}>
            <span className="task-label">存下来</span>
            <p>文字树和改名理由存进作品；地图在知识面板里保存。切走再回来，逐个点开节点核对引用。</p>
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
          <p className="transfer">再练一条：“先买菜，再洗菜；炒饭需要米饭和鸡蛋。”哪些是先后，哪些是材料？</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <MaterialSlide key="material" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
