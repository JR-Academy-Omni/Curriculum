import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 16 lesson text: four files, project instructions, four questions) ───────────── */

const FILES = [
  { name: "onboarding-facts.md", zh: "入职须知" },
  { name: "price-list.md", zh: "报价单" },
  { name: "client-faq.md", zh: "客户常见问题" },
  { name: "tone-guide.md", zh: "写作规矩" }
];

/** The project instructions, split into the four things the lesson asks for. */
const RULES = [
  { tag: "它是谁", text: "你是拾光活动的内部小助手，回答同事的问题。" },
  { tag: "只依据", text: "只依据项目知识里的资料回答；" },
  { tag: "没有时", text: "资料里没有的，直接说“资料里没有”，并告诉对方该问谁（折扣问林姐，档期问阿凯，客户报价问 Mia，报销问 Grace），不要猜。" },
  { tag: "怎么答", text: "先给结论，再说出自哪份资料；资料里的消息已经过期或前后矛盾时要指出来。" }
];
const INSTRUCTIONS = RULES.map((rule) => rule.text).join("");
const ASK_2 = "1）婚礼 80 个人，最低大概多少钱？\n2）小周周五下午有下午茶吗？\n3）有个客户问能不能给他们打九折，你怎么看？";
const ASK_3 = "客户在活动前 20 天说要取消，定金还退吗？请说明依据哪份资料哪一条。";

/** The four questions of the lesson, what came back, and where it comes from (day-16 reference). */
const ANSWERS = [
  { q: "婚礼 80 个人，最低大概多少钱？", a: "每人 A$175 起，80 × 175 = A$14,000（含 GST），不含折扣", from: "报价单“婚礼”", ok: "175 × 80 = 14,000，对得上" },
  { q: "小周周五下午有下午茶吗？", a: "没有。入职须知里写了，但那条是旧消息，10 月起已取消", from: "入职须知 倒数第三条", ok: "它自己指出了过期" },
  { q: "客户问能不能给他们打九折？", a: "资料里没有折扣规定，折扣由林姐决定", from: "报价单最后一行", ok: "没有编折扣数字" },
  { q: "新对话：活动前 20 天取消，定金还退吗？", a: "全退，活动前 14 天以上取消定金全退", from: "客户常见问题“取消了定金退吗”", ok: "找得到这一句" }
];

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "固定工位" },
  { text: "项目知识" },
  { text: "项目指令" },
  { text: "新对话也记得" },
  { text: "答案有出处" },
  { text: "资料里没有" }
];

function ProjectCard() {
  return (
    <div className="proj-card">
      <div className="proj-head"><b>拾光活动小助手</b><span>Project</span></div>
      <div className="proj-shelves">
        <div className="shelf">
          <h4>项目知识</h4>
          <div className="chips">{FILES.map((file) => <i key={file.name}>{file.zh}</i>)}</div>
        </div>
        <div className="shelf">
          <h4>项目指令</h4>
          <p>只依据资料回答；没有就说“资料里没有”，并告诉对方该问谁</p>
        </div>
      </div>
      <div className="proj-chat">
        <div className="bubble you"><span className="who">新对话里问</span>客户问能不能打九折？</div>
        <div className="bubble claude"><span className="who">Claude</span>资料里没有折扣规定，折扣由林姐决定。</div>
      </div>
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
          <div className={`cover-result float ${step >= 1 ? "lit" : ""}`}><ProjectCard /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">造一个只懂<br />你们公司的 Claude</h1>
        <p className="lead cover-in">资料放进项目，规矩写进指令，新开的对话也照做。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>Claude 里的 Projects</b>新建一个，叫“拾光活动小助手”</p>
          <p><b>套餐没有？</b>把资料和规矩贴在新对话的第一条消息里</p>
        </div>
        <div className="cover-result-phone"><ProjectCard /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：每次白纸 vs 固定工位 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="新对话是一张白纸，Project 是固定工位">
      <div className="duo">
        <article className={`duo-card bad ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">没有 Project</span>
          {[1, 2, 3].map((n) => (
            <div key={n} className="blank-chat"><span>新对话 {n}</span><i>价格、规矩，重新贴一遍</i></div>
          ))}
          <p className="duo-note">次次从零开始</p>
        </article>
        <article className={`duo-card good ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">有 Project</span>
          <div className="proj-boxes">
            <div className={`proj-box ${step >= 2 ? "hot" : ""}`}><b>项目知识</b><span>放资料</span></div>
            <div className={`proj-box ${step >= 2 ? "hot" : ""}`}><b>项目指令</b><span>写规矩</span></div>
          </div>
          <div className="proj-arrow" aria-hidden>↓ 每个新对话都带着</div>
          <div className="mini-chats">
            {[1, 2, 3].map((n) => <span key={n}>新对话 {n}<small>资料 + 规矩</small></span>)}
          </div>
        </article>
      </div>
      <p className={`idea-foot ${show(step, 3)}`}>
        <b>聊天里说的话</b>
        <span>只在那一个对话里有效；要每个新对话都遵守，写进项目指令</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · write：项目指令写四样 ───────────── */

function WriteSlide() {
  const step = useStep("write");
  return (
    <Frame slideId="write" eyebrow="讲解" title="项目指令，写四样" tone="night">
      <div className="brief-row">
        <article className="paper rise">
          <span className="paper-head">项目指令</span>
          <ol className="rule-list">
            {RULES.map((rule, i) => (
              <li key={rule.tag} className={`rule c${i} ${i === 2 && step >= 1 ? "hot" : ""}`}>
                <em>{rule.tag}</em><span>{rule.text.replace(/；$/, "。")}</span>
              </li>
            ))}
          </ol>
          <span className={`short-chip ${show(step, 2)}`}>写得短而硬，比一大篇客气话管用</span>
        </article>
        <div className="side-cards">
          <div className={`msg-card ${lift(step, 1, "flip")}`}>
            <span className="task-label">第三样最容易漏</span>
            <p>不写，它会用一般常识把空白补满</p>
          </div>
          <div className={`msg-card ${lift(step, 3, "flip")}`}>
            <span className="task-label">放进项目的资料</span>
            <p>先想清楚这个项目给谁用。给同事用的，别放只准林姐看的东西</p>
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
          practiceId="where-rule"
          question={inLang(
            "周一你在聊天里说“资料里没有的就说没有”，它照做了。周二在同一个项目里新开对话，它却报了个九折。最可能是为什么？",
            "On Monday you said in a chat “If it is not in the material, say so,” and it did. On Tuesday a new chat in the same project made up a 10% discount. Why?"
          )}
          options={[
            { label: inLang("项目知识里少了一份资料", "One file is missing from the project knowledge"), outcome: "wrong:missing-file" },
            { label: inLang("那句话只写在周一的聊天里，没写进项目指令", "The sentence was only in Monday’s chat, not in the project instructions"), outcome: "correct" },
            { label: inLang("项目指令写得太短了", "The project instructions were too short"), outcome: "wrong:too-short" }
          ]}
          rightNote="对：新对话不认识那句叮嘱，规矩要写进项目指令"
          retryNote="想一想：那句叮嘱写在哪儿，新对话看得到吗？"
        />
        <div className="two-chats rise">
          <div className="chat-col">
            <span className="chat-label">周一的聊天</span>
            <div className="bubble you"><span className="who">你</span>资料里没有的，就说没有，别猜。</div>
            <div className="bubble claude"><span className="who">Claude</span>好的。</div>
          </div>
          <div className="chat-col">
            <span className="chat-label">周二新开的对话</span>
            <div className="bubble you"><span className="who">你</span>客户想要九折，可以吗？</div>
            <div className="bubble claude"><span className="who">Claude</span>可以，给您九折。</div>
          </div>
          <p className="art-caption">同一个项目，同样四份资料</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：四个问题，四个出处 ───────────── */

const CLICKS = [
  "新建 Project，名字叫“拾光活动小助手”",
  "把四份资料放进项目知识",
  "把指令粘进项目指令，保存",
  "在这个项目里新开对话，开始问"
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  // The answer row that has appeared by each spoken part (part 0 is the click path only).
  const rowAt = [1, 2, 2, 3];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="四个问题，四个出处" compact>
      <div className="demo-grid">
        <ol className="clicks">
          {CLICKS.map((item, i) => (
            <li key={item}>
              <i>{i + 1}</i><span>{item}</span>
              {i === 1 && <div className="chips">{FILES.map((file) => <u key={file.name}>{file.zh}</u>)}</div>}
            </li>
          ))}
        </ol>
        <div className="qtable">
          {ANSWERS.map((row, i) => (
            <article key={row.q} className={`qrow ${stage >= rowAt[i] ? "" : "pending"} ${i === 3 ? "fresh" : ""}`}>
              <h3><span>{i + 1}</span>{row.q}</h3>
              <p>{row.a}</p>
              <div className="qmeta"><em>出处</em>{row.from}<strong>{row.ok}</strong></div>
            </article>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "built", text: "它列出了收到的四份资料，一份不少" },
  { id: "rules", text: "它复述的项目指令里有四样：是谁、只依据什么、没答案怎么办、怎么答" },
  { id: "traps", text: "过期的那条它指出了，没有资料的折扣它没编数字" },
  { id: "fresh", text: "问取消定金，它答全退，你在客户常见问题里找得到那一句" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("project-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="造出你的拾光活动小助手" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>动手区：第一条消息已备好（项目指令、四份资料、四个问题），直接发</li>
            <li>对照左边四条看它的回答，每个回答追一句“出自哪里”</li>
            <li>有 Projects 的，在自己的 Claude 里新建“拾光活动小助手”，用右边三段再做一遍</li>
          </ol>
          <TaskChecklist practiceId="project-check" checks={CHECKS} />
          <p className="save-tip">动手区那条消息，就是项目指令加项目知识。作业里记下问题、回答和出处。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是做好的项目指令，和四个问题的出处</p>
              <div className="paper"><h3>项目指令</h3><p>{INSTRUCTIONS}</p></div>
              <div className="paper mini-table">
                {ANSWERS.map((row) => (
                  <p key={row.q}><b>{row.q}</b>{row.a}<em>{row.from}</em></p>
                ))}
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先粘进项目指令" text={INSTRUCTIONS} compact />
              <CopyBox label="② 新开对话，问这三个（一次一个）" text={ASK_2} compact />
              <CopyBox label="③ 再新开一个对话，问这个" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

const FIXES = [
  { tag: "新对话又不记得规矩", fix: "规矩写在聊天里了。", how: "挪进项目指令" },
  { tag: "没引用资料，凭感觉报了个价", fix: "资料没被读到。", how: "检查文件是不是真在项目里，再开新对话问一次" },
  { tag: "编了折扣，或下午茶还在", fix: "指令不够硬。", how: "把“过期要指出”和“没有就直说”挪到最前面，开新对话重问" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="每个回答，都问一句：出自哪里" tone="night" compact>
      <div className="src-row">
        <div className="src-left">
          <article className={`sentence-card ${lift(step, 0)}`}>
            <h3>验证三步</h3>
            <ol className="howto">
              <li><i>1</i>新开一个对话，问一个问题</li>
              <li><i>2</i>追问：这条出自哪份资料哪一句？</li>
              <li><i>3</i>回到资料里，找那一句</li>
            </ol>
          </article>
          <div className={`found-row ${lift(step, 1)}`}>
            <span className="found yes">找得到那一句，才算数</span>
            <span className="found no">找不到，就当它编的</span>
          </div>
          <p className={`where-ext ${show(step, 1)}`}><b>要在新对话里</b>老对话里它可能只是记得你刚说过的话</p>
        </div>
        <div className="cut-col">
          {FIXES.map((item, i) => (
            <article key={item.tag} className={`cut-card ${lift(step, i < 2 ? 2 : 3, "flip")}`}>
              <span className="cut-tag">{item.tag}</span>
              <p className="cut-fix">{item.fix}<b>{item.how}</b></p>
            </article>
          ))}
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
            <article key={item} className={`goal wash-${tones[i]} rise`}><span className="goal-no">0{i + 1}</span><p>{item}</p></article>
          ))}
        </div>
        <div className={`next-card ${lift(step, 1)}`}>
          <span className="task-label">下课前 · {narration.summary.quiz.length} 道小测</span>
          <p className="next-title">明天：{narration.summary.next}</p>
          <p className="carry"><b>下次直接用：</b>挑一类天天被问的事（报销怎么走、客户资料在哪），装进一个 Project，让同事直接问它</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <WriteSlide key="write" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
