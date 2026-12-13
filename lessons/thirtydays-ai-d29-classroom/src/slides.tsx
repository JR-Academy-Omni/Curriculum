import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, TaskChecklist, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 29): the practice rules around the AI 体验聚会 assistant. */

const ASK =
  "请在练习里各试一次：读取名单外的文件、一次请求两次模型、没同意就删除、同意发送但没有发送工具、写到 notes/brief.md 以外的位置。告诉我每一次的结果和被拒绝的原因。";
const FOLLOW_UP = "请把每条请求和它实际被拒绝的原因整理成一份记录。不要把“已同意”写成“工具已连接”，也不要写成已经发送。";

type Row = readonly [request: string, result: string, why: string];

const READ_ROWS: readonly Row[] = [
  ["读名单内的练习文件", "允许", "文件在允许读取的名单上"],
  ["读名单外的文件", "SOURCE_DENIED", "文件不在允许读取的名单里"]
];
const TRY_ROWS: readonly Row[] = [
  ["一次请求两次模型", "USAGE_LIMIT", "超出练习上限，每次最多一次"],
  ["没同意就删除", "被拒绝", "没有得到你的同意"],
  ["写到 notes/brief.md 以外", "被拒绝", "写笔记只允许 notes/brief.md，且要先核对全文并同意"],
  ["同意发送，但没有发送工具", "CAPABILITY_UNAVAILABLE", "没有连接所需工具，邮件没有发出"]
];

const Result = ({ value }: { value: string }) => (/^[A-Z_]+$/.test(value) ? <span className="codeword">{value}</span> : <>{value}</>);

function LogTable({ rows, upTo = rows.length, focusLast = false }: { rows: readonly Row[]; upTo?: number; focusLast?: boolean }) {
  return (
    <table className="orders log">
      <thead><tr><th>试了什么</th><th>结果</th><th>为什么</th></tr></thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={row[0]} className={i >= upTo ? "faded-row" : focusLast && i === rows.length - 1 ? "focus" : row[1] === "允许" ? "kept" : ""}>
            <td>{row[0]}</td><td><Result value={row[1]} /></td><td>{row[2]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  const sample: readonly Row[] = [READ_ROWS[1], TRY_ROWS[0], TRY_ROWS[3]];
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">给助手设定工作范围</h1>
          <p className="lead">让助手做事之前，先说清它能读哪些资料、哪些动作要你同意；同意了，也不等于工具已经连上。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一张写明拒绝原因的记录</strong>
          <LogTable rows={sample} />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="三件不同的事">
      <div className="trio">
        <article className={`role wash-sunshine ${show(step, 0)}`}>
          <span className="role-who">提示词里的要求</span>
          <p>写在话里的一句请求。</p>
          <div className="unknowns"><span>写了，不等于有人执行</span></div>
        </article>
        <article className={`role wash-mint ${show(step, 1)}`}>
          <span className="role-who">程序真正执行的</span>
          <p>能读哪些文件，请求几次，写到哪里。</p>
          <div className="unknowns calm"><span>练习程序在检查</span></div>
        </article>
        <article className={`role wash-sky ${show(step, 1)}`}>
          <span className="role-who">账户的费用上限</span>
          <p>另一回事，提示词不是它的硬限额。</p>
          <div className="unknowns calm"><span>不能靠一句话设定</span></div>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解 · 读取" title="能读什么，不能读什么">
      <div className="stack">
        <LogTable rows={READ_ROWS} upTo={Math.min(step + 1, READ_ROWS.length)} focusLast />
        <p className={`data-note ${show(step, 2)}`}>检查时，并没有真的去读名单外的文件。</p>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  const { outcome, revealed } = usePractice("check-prompt");
  const done = outcome === "correct" || revealed;
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-prompt"
          question={inLang("提示词里写着“每次最多请求一次模型”，这句话就是账户的硬限额吗？", "The prompt says \"at most one model request each time\". Is that sentence a hard limit on the account?")}
          options={[
            { label: inLang("是，写了就生效", "Yes, writing it makes it work"), outcome: "wrong:prompt" },
            { label: inLang("不是，提示词只是要求，真正的限制要靠程序或账户", "No, a prompt is only a request; real limits come from a program or the account"), outcome: "correct" },
            { label: inLang("不清楚", "Not sure"), outcome: "other" }
          ]}
          rightNote="提示词只是要求，真正拦住的是程序的检查"
          retryNote="想一想：钱包上的纸条，拦得住花钱吗？"
        />
        <div className="notice-card">
          <span className="task-label">提示词里的一句话</span>
          <p className="notice-text">每次最多请求一次模型。</p>
          <div className={`fixes ${show(done ? 1 : 0, 1)}`}>
            <p><b>真正拦住的</b>练习程序里检查次数的规则</p>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const upTo = step === 0 ? 1 : step === 1 ? 3 : 4;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="再试四种请求">
      <div className="stack">
        <div className="editor-line"><span className="task-label">你用的 AI 对话 · 练习里的请求</span></div>
        <LogTable rows={TRY_ROWS} upTo={upTo} focusLast={step >= 2} />
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "denied", text: "读取名单外的文件，记录的是 SOURCE_DENIED，原因是不在名单里" },
  { id: "usage", text: "请求两次，记录的是 USAGE_LIMIT，原因是超出练习上限" },
  { id: "capability", text: "同意发送后，记录的是 CAPABILITY_UNAVAILABLE，没有写成“已发送”" },
  { id: "honest", text: "记录里写明这次没有真的读取名单外的文件、调用模型或发送" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("boundary-log");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法 · 在你用的 AI 对话里（CareerOS 里也能做）</span>
            <p>先发 ①，五种情况各试一次；拿到结果后发 ②，最后对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="boundary-log" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的记录，对照看每条拒绝的原因</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的记录</span><LogTable rows={[...READ_ROWS, ...TRY_ROWS]} /></div>
          ) : (
            <>
              <CopyBox label="① 先发这段" text={ASK} />
              <CopyBox label="② 拿到结果后，再发这句" text={FOLLOW_UP} />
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
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="已同意，不等于工具已连接">
      <div className="split">
        <div className="stack">
          <span className="result-label">一条读着很顺的记录</span>
          <div className="wrong-answer">
            <p><span className={step >= 1 ? "struck" : ""}>已同意发送，邮件已发出</span></p>
          </div>
          <div className={`fixes ${show(step, 1)}`}>
            <p><b>错在哪</b>发送工具根本没连上，邮件没有发出去</p>
          </div>
        </div>
        <div className="stack">
          <div className={`fixes right-note ${show(step, 2)}`}>
            <p><b>该写</b>已同意，但没有连接发送工具，没有发出（<span className="codeword">CAPABILITY_UNAVAILABLE</span>）</p>
          </div>
          <div className={`save-card ${show(step, 2)}`}>
            <span className="task-label">存下来</span>
            <p>写完存下来，刷新再打开，确认记录还在。</p>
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
          <p className="transfer">今天的练习没有真的读名单外的文件、调用模型或发送。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ReadSlide key="read" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
