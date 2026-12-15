import narration from "../narration/script.json";
import { ChoiceQuestion, CopyBox, Frame, Highlighted, TaskChecklist, inLang, show, usePractice, useTypewriter } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 9). */

const ASK =
  "为 notes-final.txt、notes-final2.txt、poster.png、meeting-10-08.txt、notice-card.png 做五行整理预览。两份 notes 都保留，不凭文件名删文件，不声称已读内容。";
const ASK_KEY_LINES = ["两份 notes 都保留，不凭文件名删文件"];
const READ_NOTES = "根据我贴的两份笔记和会议记录，说明时间、人数的差异与未确认事项，不把 final2 当最终版。";
const CONFLICT = "另一个冲突场景：images/poster.png 已经存在。请先停止确认；若提议另名，也先检查名称是否占用，不删除或覆盖。";
const RECOVER = "按最终预览列新位置→原位置的五项恢复清单。恢复遇到同名也停止确认。只写计划，不移动文件。";

const FILES = [
  { name: "notes-final.txt", what: "笔记 · 周二修改", place: "待核对笔记", note: "保留，内容未读" },
  { name: "notes-final2.txt", what: "笔记 · 周三修改", place: "待核对笔记", note: "保留，内容未读" },
  { name: "poster.png", what: "活动海报图 · 版本未知", place: "活动图片", note: "原名保留" },
  { name: "meeting-10-08.txt", what: "会议记录", place: "待核对笔记", note: "原名保留" },
  { name: "notice-card.png", what: "通知图", place: "活动图片", note: "原名保留" }
] as const;

function FileTable({ focusNotes = false }: { focusNotes?: boolean }) {
  return (
    <table className="orders compact">
      <thead><tr><th>文件</th><th>是什么</th></tr></thead>
      <tbody>
        {FILES.map((file, i) => (
          <tr key={file.name} className={focusNotes && i < 2 ? "focus" : ""}><td>{file.name}</td><td>{file.what}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

function PreviewTable() {
  return (
    <table className="orders compact">
      <thead><tr><th>文件</th><th>建议放去</th><th>备注</th></tr></thead>
      <tbody>
        {FILES.map((file, i) => (
          <tr key={file.name} className={i < 2 ? "kept" : ""}><td>{file.name}</td><td>{file.place}</td><td>{file.note}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

const DONE_ROWS = [
  ["笔记", "两份 notes 放入“待核对笔记”，先保留原文件名；内容未读，不能判定重复或最终版。"],
  ["图片", "poster.png 建议放入“活动图片”，仍保留原名。"],
  ["待确认", "比较笔记内容后决定版本；若目标目录已有同名文件，先停止并询问。"],
  ["真实操作", "只做预览。真实整理应先在副本上试一份，核对结果与恢复方式，再扩大范围。"]
] as const;

function DoneRows() {
  return (
    <table className="orders compact">
      <thead><tr><th>项目</th><th>方案</th></tr></thead>
      <tbody>{DONE_ROWS.map(([label, text]) => <tr key={label}><td>{label}</td><td>{text}</td></tr>)}</tbody>
    </table>
  );
}

/* ───────────── 1 · welcome ───────────── */

function WelcomeSlide() {
  return (
    <Frame slideId="welcome" eyebrow="开场">
      <div className="welcome">
        <div className="welcome-copy">
          <h1 className="hero-title">让 AI 整理文件前，先看它准备怎么动</h1>
          <p className="lead">先预览，再确认，同名先停下，整理完要能撤回。这节课一个文件都不会动。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一份不丢文件、能恢复的整理方案</strong>
          <PreviewTable />
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先看它准备怎么动">
      <div className="roles">
        <article className={`role wash-sky ${show(step, 0)}`}>
          <span className="role-who">AI 来做</span>
          <p>提出分类和命名建议，把可能出错的地方列出来。</p>
        </article>
        <article className={`role wash-coral ${show(step, 1)}`}>
          <span className="role-who">你来做</span>
          <p>看清原名、新位置和冲突，再决定要不要授权。</p>
        </article>
      </div>
      <ol className={`three-steps ${show(step, 2)}`}>
        <li><b>1</b>预览</li>
        <li><b>2</b>确认</li>
        <li><b>3</b>核对</li>
      </ol>
    </Frame>
  );
}

/* ───────────── 3 · files ───────────── */

function FilesSlide() {
  const step = useStep("files");
  return (
    <Frame slideId="files" eyebrow="讲解 · 第一步" title="先认清这五份文件">
      <div className="split">
        <FileTable focusNotes={step >= 1} />
        <div className="stack">
          <div className={`wrong-answer ${show(step, 2)}`}>
            <p>周三改的更新 <span className="struck">= 更完整</span></p>
          </div>
          <div className={`compare ${show(step, 3)}`}>
            <article><span className="task-label">notes-final.txt</span><b>周六 14:00</b><b>预计 6 人</b></article>
            <article><span className="task-label">notes-final2.txt</span><b>周日 15:00</b><b>预计 8 人</b></article>
          </div>
          <p className={`draft-check warn ${show(step, 3)}`}>两版都还没有确认</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="check-final"
          question={inLang("notes-final2.txt 比 notes-final.txt 新，能直接把 notes-final.txt 删掉吗？", "notes-final2.txt is newer than notes-final.txt. Can you simply delete notes-final.txt?")}
          options={[
            { label: inLang("能，更新的就是最终版", "Yes, the newer one is the final version"), outcome: "wrong:newer" },
            { label: inLang("不能，新不代表完整，两份都先留着", "No, newer does not mean complete; keep both"), outcome: "correct" },
            { label: inLang("把 final2 改名叫 notes-final，直接覆盖旧的", "Rename final2 to notes-final and overwrite the old one"), outcome: "wrong:overwrite" }
          ]}
          rightNote="修改时间不能证明内容完整：两份都留着"
          retryNote="想想看：新的，就一定写全了吗？"
        />
        <table className="orders compact">
          <thead><tr><th>文件</th><th>修改时间</th></tr></thead>
          <tbody>
            <tr><td>notes-final.txt</td><td>周二</td></tr>
            <tr><td>notes-final2.txt</td><td>周三</td></tr>
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const typed = useTypewriter(ASK, step === 0, step >= 1);
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="先要预览，别动文件">
      <div className="split">
        <div className="stack">
        <div className="chat">
          <div className="editor-bar"><span>发给 AI</span><span className={`run-pill ${step >= 1 ? "on" : ""}`}>{step >= 1 ? "已发送" : "老师正在写"}</span></div>
          <p className="chat-text pre">
            {step >= 1 ? <Highlighted text={ASK} marks={ASK_KEY_LINES} on /> : typed}
            <i className={step === 0 ? "caret" : "caret off"} />
          </p>
        </div>
          <div className={`save-card ${show(step, 3)}`}>
            <span className="task-label">要真的动手</span>
            <p>只在另建的练习副本里试，不碰自己的下载文件夹。</p>
          </div>
        </div>
        <div className={`stack ${show(step, 2)}`}>
          <span className="result-label">AI 的回答</span>
          <PreviewTable />
          <p className="draft-check">只是预览：没有移动任何文件</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "preview", text: "五份文件都在预览里，两份笔记都保留" },
  { id: "notes", text: "时间、人数的差异写出来了，没有把 final2 当最终版" },
  { id: "conflict", text: "同名文件先停下来确认，不删除、不覆盖" },
  { id: "recover", text: "五条恢复都对应回原位置，没移动就叫“整理方案”" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("tidy-plan");
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法</span>
            <p>在你用的 AI 对话里（用 CareerOS 的话，就是中间对话框）依次发 ① 到 ④（三份正文在本课素材区），再对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="tidy-plan" checks={CHECKS} />
          {revealed && outcome !== "correct" && <p className="verdict right">右边是做好的整理方案，对照五份文件核对</p>}
        </div>
        <div className="stack">
          {revealed && outcome !== "correct" ? (
            <div className="result-wrap"><span className="result-label">做好的整理方案</span><DoneRows /></div>
          ) : (
            <>
              <CopyBox label="① 先要五行预览" text={ASK} />
              <CopyBox label="② 读两份笔记，找差异" text={READ_NOTES} />
              <CopyBox label="③ 再问同名冲突" text={CONFLICT} />
              <CopyBox label="④ 最后要恢复清单" text={RECOVER} />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · safety ───────────── */

function SafetySlide() {
  const step = useStep("safety");
  return (
    <Frame slideId="safety" eyebrow="讲解 · 同名与恢复" title="出了岔子，要能退回来">
      <div className="split">
        <div className="stack">
          <div className="conflict">
            <div className="folder"><span className="task-label">images 文件夹里已有</span><b>poster.png</b></div>
            <span className="plus">+</span>
            <div className="incoming"><span className="task-label">又要放进来一个</span><b>poster.png</b></div>
          </div>
          <p className={`verdict wrong ${show(step, 1)}`}>先停下来问你：不覆盖，不删除</p>
          <div className={`save-card ${show(step, 3)}`}>
            <span className="task-label">整理完</span>
            <p>让 AI 列出文件树，你自己数一遍：原来五份，现在也是五份。</p>
          </div>
        </div>
        <div className={`restore ${show(step, 2)}`}>
          <span className="task-label">恢复清单：新位置 → 原位置</span>
          <ul>
            {FILES.map((file) => (
              <li key={file.name}><span>{file.place} / {file.name}</span><i>→</i><span>回到下载文件夹</span></li>
            ))}
          </ul>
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
          <p className="transfer">再练一条：多了 poster.png 和 poster-old.png，内容都不知道，怎么写一个不删除、不覆盖的方案？</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <FilesSlide key="files" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <SafetySlide key="safety" />,
  <WrapSlide key="wrap" />
];
