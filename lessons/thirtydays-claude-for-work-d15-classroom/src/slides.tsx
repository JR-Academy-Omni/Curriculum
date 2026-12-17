import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 15 lesson text: model-tasks.md, jr-models.md and the finished cheat sheet) ───────────── */

/** The finished cheat sheet (reference work): the job, which model, why. */
const CARD_ROWS: { job: string; kind: string; pick: string; models: string; why: string; tone: "mint" | "sky" | "coral" | "sunshine" }[] = [
  { job: "简单的", kind: "分类、改写", pick: "轻的", models: "Haiku · 匠人里 Luna", why: "三个模型分得一样，用便宜的就够", tone: "mint" },
  { job: "中等的", kind: "算账、总结", pick: "中间的", models: "Sonnet · 匠人里 Terra", why: "数都算对了，Sonnet 还看出日期对不上", tone: "sky" },
  { job: "难的", kind: "多条件排班、方案推敲", pick: "强的", models: "Opus · 匠人里 Sol 或 Astra", why: "出错代价大；Opus 多提醒了没有备用人手", tone: "coral" },
  { job: "要调用工具的", kind: "搜索、读文件", pick: "能调用工具的", models: "匠人里 Luna 或 Terra", why: "Astra 和 GPT-6.1 Sol 不支持调用工具，再强也做不了", tone: "sunshine" }
];
/** jr-models.md: the four models in Jiangren AI. */
const JR_MODELS: { name: string; role: string; tool: "yes" | "no" | "depends"; toolText: string; use: string }[] = [
  { name: "Luna", role: "最轻、最便宜", tool: "yes", toolText: "能", use: "分类、改写、格式整理" },
  { name: "Terra", role: "标准款", tool: "yes", toolText: "能", use: "写作、总结、要用工具的任务" },
  { name: "Sol", role: "更强，Plus 档起", tool: "depends", toolText: "看版本；GPT-6.1 Sol 不能", use: "分析、较难的写作" },
  { name: "Astra", role: "最强，Pro 档，最贵", tool: "no", toolText: "不能", use: "复杂推理、反复推敲的方案" }
];
const THREE_ASKS = ["这活有多难？", "出错的代价有多大？", "要不要调用工具？"];
/** The arena record: each model answered the same three tasks once (run on 16 December 2026; yours may differ). */
const ARENA: { q: string; model: string; ok: boolean; result: string }[] = [
  { q: "A", model: "三个都对", ok: true, result: "6 条客户原话，分得一模一样" },
  { q: "B", model: "三个都对", ok: true, result: "75,500，比 10 月多 14,300，约 23.4%" },
  { q: "B", model: "Haiku", ok: false, result: "总结写“断音之后才换供应商”，先后反了" },
  { q: "B", model: "Sonnet", ok: true, result: "看出日期对不上，提醒去问阿凯" },
  { q: "C", model: "三个都对", ok: true, result: "2 个临时工，A$560，没算小周" },
  { q: "C", model: "Opus", ok: true, result: "多提醒一句：没有备用的人手" }
];
const TASKS = [
  { id: "A", level: "简单", text: "把 6 条客户原话分成签到、音响、餐饮、好评四类", file: "client-feedback-nov.md" },
  { id: "B", level: "中等", text: "11 月完成的合同额（含 GST）合计多少，比 10 月多多少、多百分之几；已取消的不算", file: "sales-nov.csv、project-log-nov.md" },
  { id: "C", level: "难", text: "12 月 20 日两场活动撞期，要几个临时工、花多少钱，给出排班", file: "model-tasks.md" }
];
const ASK_CARD = "这是我的擂台记录，请帮我整理成一张速查卡，每个结论都要有我记录里的依据，不要加我没测过的结论。";

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "Haiku" },
  { text: "Sonnet" },
  { text: "Opus" },
  { text: "手机秒表" },
  { text: "调用工具" },
  { text: "四个模型" }
];

function CardPreview() {
  return (
    <div className="cheat-card">
      <p className="cheat-title">我的选模型速查卡</p>
      <ul>
        {CARD_ROWS.map((row) => (
          <li key={row.job} className={row.tone}>
            <span className="job">{row.job}<small>{row.kind}</small></span>
            <b>{row.pick}</b>
          </li>
        ))}
      </ul>
      <p className="cheat-foot">先用便宜的试，有疑点再往上换</p>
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
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}>
            <CardPreview />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">让模型<br />上擂台</h1>
        <p className="lead cover-in">同样三道题，几个模型各做一遍，你用秒表和标准答案，自己决定什么活用哪个。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>模型选择</b>看看你的账号里能选几个</p>
          <p><b>只能选一个</b>用“简短回答”和“一步步想清楚”做对比</p>
          <p><b>手机秒表</b>和三道题、四个模型的简介</p>
        </div>
        <div className="cover-result-phone"><CardPreview /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三个 Claude 模型 ───────────── */

const TIERS = [
  { tone: "mint", name: "Haiku", tag: "小而快，成本低", use: "简单、量大的活" },
  { tone: "sky", name: "Sonnet", tag: "快慢和能力比较均衡", use: "日常大部分工作的默认选择" },
  { tone: "coral", name: "Opus", tag: "能力最强", use: "最难、最复杂的活" }
] as const;

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="最强的，不一定最合适">
      <div className="stages">
        {TIERS.map((tier, i) => (
          <article key={tier.name} className={`stage-card ${tier.tone} ${lift(step, i, "flip")}`}>
            <h3>{tier.name}</h3>
            <p className="tier-tag">{tier.tag}</p>
            <p>{tier.use}</p>
          </article>
        ))}
      </div>
      <p className={`idea-foot ${show(step, 3)}`}>
        <b>先用便宜的试</b>
        <span>答案有疑点，或者出错的代价大，再往上换</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：匠人 AI 的四个模型 ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="匠人 AI 的四个模型" tone="night">
      <div className="brief-row">
        <article className="paper rise">
          <table className="model-table">
            <thead><tr><th>模型</th><th>定位</th><th>调用工具</th><th>用在哪里</th></tr></thead>
            <tbody>
              {JR_MODELS.map((m, i) => (
                <tr key={m.name} className={`${show(step, i < 2 ? 0 : 1)} ${m.tool}`}>
                  <td><b>{m.name}</b></td><td>{m.role}</td><td><span className={`tool-chip ${m.tool}`}>{m.toolText}</span></td><td>{m.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
        <div className="stack">
          <div className={`msg-card ${lift(step, 1, "flip")}`}>
            <span className="task-label">调用工具是什么</span>
            <p>模型自己去搜索、读文件、查表或连接别的软件。需要这些的活，要选标着支持工具的，哪怕它不是最强的。</p>
          </div>
          <div className={`msg-card ${lift(step, 2, "flip")}`}>
            <span className="task-label">接新任务，先问自己三句</span>
            <ul className="asks">
              {THREE_ASKS.map((ask, i) => <li key={ask}><i>{i + 1}</i>{ask}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="tool-task"
          question={inLang(
            "这个活要让模型自己去搜资料、读文件。在匠人 AI 里选哪个？",
            "This job needs the model to search and read files by itself. Which one do you pick in Jiangren AI?"
          )}
          options={[
            { label: inLang("Astra，它最强", "Astra, the strongest"), outcome: "wrong:strongest" },
            { label: inLang("Luna 或 Terra，它们能调用工具", "Luna or Terra, which can call tools"), outcome: "correct" },
            { label: inLang("Sol，所有版本都能调用工具", "Sol, every version can call tools"), outcome: "wrong:sol" }
          ]}
          rightNote="对：要搜索、读文件，就选能调用工具的 Luna 或 Terra"
          retryNote="想一想：哪个模型才做得了搜索和读文件？"
        />
        <div className="chat-art rise">
          <span className="art-label">要交给模型的活</span>
          <div className="task-sheet">
            <dl>
              <div><dt>要做什么</dt><dd>搜索资料、读文件，整理成一张表</dd></div>
              <div><dt>难度</dt><dd>中等</dd></div>
              <div><dt>要不要调用工具</dt><dd>要</dd></div>
            </dl>
          </div>
          <p className="art-caption">看清这活的三个要求</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：三道题上擂台 ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="三道题上擂台" compact>
      <div className="demo-grid">
        <div className="stack">
          <article className={`std-card ${lift(stage, 0)}`}>
            <span className="task-label">先自己算的标准答案</span>
            <p><b>题 B</b>75,500，比 10 月多 14,300，约 23.4%</p>
            <p><b>题 C</b>5 个内部人，需要 2 个临时工，2 × 280 = A$560</p>
          </article>
          <ul className="levels">
            {TASKS.map((t) => <li key={t.id}><i>{t.id}</i><b>{t.level}</b><span>{t.text}</span></li>)}
          </ul>
        </div>
        <article className="arena rise">
          <span className="task-label">每个模型各答一次（你的可能不一样）</span>
          <ol>
            {ARENA.map((row, i) => (
              <li key={`${row.q}${row.model}`} className={`${row.ok ? "ok" : "bad"} ${show(stage, i < 1 ? 1 : i < 4 ? 2 : 3)}`}>
                <i>{row.q}</i><b>{row.model}</b><span className="note">{row.result}</span>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice：自己做，对照四条 ───────────── */

const CHECKS = [
  { id: "models", text: "你写下了要对比的三个模型，也说得出 Astra 不能调用工具" },
  { id: "answer", text: "你先自己算了标准答案：题 B 是 75,500，题 C 要 2 个临时工、A$560" },
  { id: "tested", text: "三道题都交给了三个模型，每次开新对话，用时是你用秒表真测的" },
  { id: "card", text: "速查卡四行，理由来自你的记录；要调用工具那一行写明 Astra 和 GPT-6.1 Sol 不支持" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("model-card");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="写出你自己的选模型速查卡" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>写下对比的三个模型：轻的、中间的、强的</li>
            <li>先自己算标准答案，再把三道题依次交给三个模型</li>
            <li>每次开新对话，发一样的话，用秒表测</li>
            <li>换模型在自己的 Claude 里测；测完把擂台记录贴进动手区，让它整理成速查卡</li>
          </ol>
          <TaskChecklist practiceId="model-card" checks={CHECKS} />
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的速查卡，每一行的理由都来自擂台记录</p>
              <div className="paper">
                <ul className="card-lines">
                  {CARD_ROWS.map((row) => <li key={row.job}><b>{row.job}</b><span>{row.models}</span><em>{row.why}</em></li>)}
                </ul>
              </div>
            </div>
          ) : (
            <>
              <ul className="levels">
                {TASKS.map((t) => <li key={t.id}><i>{t.id}</i><b>{t.level}</b><span>{t.text}<small>{t.file}</small></span></li>)}
              </ul>
              <div className="rule-note"><b>每道题</b>开一个新对话，每个模型发的话一样，秒表记下用了几秒</div>
              <CopyBox label="想让它帮你整理速查卡，最后发这一段" text={ASK_CARD} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：答案都对，差在哪里 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="答案都对，差在哪里" tone="night" compact>
      <div className="src-row">
        <article className={`sentence-card ${lift(step, 0)}`}>
          <h3>做好的速查卡</h3>
          <ul className="card-lines">
            {CARD_ROWS.map((row) => <li key={row.job}><b>{row.job}</b><span>{row.pick}：{row.models}</span><em>{row.why}</em></li>)}
          </ul>
        </article>
        <div className="cut-col">
          <article className={`cut-card keep ${lift(step, 1, "flip")}`}>
            <span className="cut-tag">题 A · 便宜的一样对</span>
            <span className="cut-was">三个模型，6 条分得一样</span>
            <p className="cut-fix"><b>简单的活，不用最强的</b></p>
          </article>
          <article className={`cut-card ${lift(step, 1, "flip")}`}>
            <span className="cut-tag">题 B · 数对了，话错了</span>
            <span className="cut-was"><s>断音之后才换供应商</s></span>
            <p className="cut-fix">供应商 11 月 6 日就换了，<b>断音是 15 日</b></p>
          </article>
          <article className={`cut-card keep ${lift(step, 1, "flip")}`}>
            <span className="cut-tag">题 C · Opus 多想一步</span>
            <span className="cut-was">三个都是 2 个临时工，A$560</span>
            <p className="cut-fix">它还提醒：5 个同事全排上了，<b>没有备用的人</b></p>
          </article>
        </div>
      </div>
      <p className={`where-ext wrap-tip ${show(step, 2)}`}>
        <b>一次不算数</b>再跑一次可能不同，一次结果只是线索；关键的活，换模型之后每次都要自己核对
      </p>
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
          <p className="carry"><b>下次直接用：</b>接到新任务，先问三句：这活有多难？出错的代价有多大？要不要调用工具？</p>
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
