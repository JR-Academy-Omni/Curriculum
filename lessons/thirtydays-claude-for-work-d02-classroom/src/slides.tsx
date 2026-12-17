import { useEffect, useState } from "react";

import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { useTurn } from "./components/kit";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, asset, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";
import { Chat, Claude, Me, NotesPaper, Whiteboard, WhiteboardPhoto, type WhiteboardMark } from "./materials";

/* ───────────── today's prompts (Day 2 lesson text) ───────────── */

const PROMPTS = [
  { tab: "先读", text: "这是今天筹备会的白板照片。请先不要整理，只把你看到的内容一行一行照原样写出来；划掉的字写成“（划掉）某某”，看不清的写“（看不清）”。" },
  { tab: "标拿不准", text: "上面这些里，哪几处你读得没把握，或者可能有两种理解？逐条说，并说明为什么。" },
  { tab: "改错", text: "我核对了一下，第（几）行读错了，正确的是：（写正确的）。请按这个更正。" },
  { tab: "出纪要", text: "请按三块整理成会议纪要：已定的事、待办（表格：事、谁、什么时候）、待确认。白板上没写负责人或时间的，就写“白板没写”，不要替我安排人。" },
  { tab: "记问题", text: "请在纪要最后加一块“读图时出过的问题”，写上刚才哪些地方读错了、哪些地方拿不准，以及最后怎么处理的。" }
];

type Spec = { checks: { id: string; text: string }[] };
const PRACTICE_CHECKS = (narration.sections.find((section) => section.id === "practice") as unknown as { practice: { spec: Spec } }).practice.spec.checks;

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "划掉的字" },
  { text: "问号" },
  { text: "箭头" },
  { text: "先读" },
  { text: "标拿不准" },
  { text: "待确认" }
];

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
            <WhiteboardPhoto />
          </div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">一张白板照片<br />变成会议纪要</h1>
        <p className="lead cover-in">让 Claude 读图，再把它没把握的地方逼出来。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>一张白板照片</b>照 Day 页抄在纸上拍一张，或者用现成的那张</p>
          <p><b>你自己的 Claude</b>网页版或 App 都行</p>
        </div>
        <div className="cover-result-phone"><WhiteboardPhoto /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：三样最容易读错的东西 ───────────── */

const TRAPS: { tag: string; tone: string; on: string; risk: string }[] = [
  { tag: "划掉的字", tone: "coral", on: "桌数：15 16 桌（15 被划掉）", risk: "可能被当成正常的一行，读成“15 桌”" },
  { tag: "问号", tone: "sunshine", on: "餐：素食 12 份 ？？", risk: "问号就是没定，可能被写进“已定”" },
  { tag: "箭头", tone: "sky", on: "声海 下午 4 点进场 ——→ 阿凯确认", risk: "已经确认了，还是等他确认？有两种读法" }
];
const TRAP_MARKS: WhiteboardMark[] = ["crossed", "question", "arrow"];

function IdeaSlide() {
  const step = useStep("idea");
  const marks = Number.isFinite(step) ? TRAP_MARKS : TRAP_MARKS.slice(0, Math.max(0, step));
  return (
    <Frame slideId="idea" eyebrow="讲解 · 先看白板" title="白板照片里，三样东西最容易读错">
      <div className="idea">
        <div className="idea-board rise"><Whiteboard marks={marks} /></div>
        <div className="traps">
          {TRAPS.map((trap, i) => (
            <article key={trap.tag} className={`trap tone-${trap.tone} ${lift(step, i + 1, "flip")}`}>
              <span className="trap-tag">{trap.tag}</span>
              <p className="trap-on">白板上：<b>{trap.on}</b></p>
              <p className="trap-risk">{trap.risk}</p>
            </article>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · read：三句话，按顺序问 ───────────── */

const ORDER = [
  { no: "01", title: "先读", prompt: PROMPTS[0].text, why: "划掉的、看不清的，先摆出来" },
  { no: "02", title: "再标拿不准", prompt: PROMPTS[1].text, why: "把它没把握的地方逼出来" },
  { no: "03", title: "最后出纪要", prompt: PROMPTS[3].text, why: "没写的就写“白板没写”" }
];

function ReadSlide() {
  const step = useStep("read");
  const turn = useTurn(step, ORDER.length);
  return (
    <Frame slideId="read" eyebrow="讲解" title="三句话，按顺序问">
      <div className="order">
        {ORDER.map((item, i) => (
          <article key={item.no} className={`order-card ${turn === i ? "up" : ""}`}>
            <span className="order-no">{item.no}</span>
            <h2>{item.title}</h2>
            <p className="order-prompt">{item.prompt}</p>
            <p className="order-why">{item.why}</p>
          </article>
        ))}
      </div>
      <p className={`between ${show(step, 3)}`}>第二句之后，你对着纸核对一遍，读错的让它更正，再问第三句</p>
    </Frame>
  );
}

/* ───────────── 4 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="decided"
          question={inLang(
            "“音响下午 4 点进场”被 Claude 放进了“已定”，可待办里还写着“阿凯确认”。你最该怎么做？",
            "Claude put \"Sound arrives at 4 pm\" under Decided, but the action items still say Kai has to confirm it. What should you do?"
          )}
          options={[
            { label: inLang("白板上写了时间，放在已定没问题", "It has a time on the board, so Decided is fine"), outcome: "wrong:decided" },
            { label: inLang("两处都删掉，纪要更干净", "Delete both lines to keep the notes clean"), outcome: "wrong:delete" },
            { label: inLang("从已定里拿掉，留在待办，等阿凯确认", "Take it out of Decided, keep it as an action item until Kai confirms"), outcome: "correct" }
          ]}
          rightNote="对：还等人确认的，不算定"
          retryNote="想一想：阿凯确认过了吗？"
        />
        <div className="check-art rise">
          <NotesPaper draft compact />
          <p className="art-caption">Claude 给你的第一版纪要</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：先读，再标拿不准，最后出纪要 ───────────── */

/** What Claude read out from the photo (real run, 2026-12-15). */
const READOUT = [
  "12/22 筹备会 · 海湾华人商会年会（12/23 周三）",
  "签到：（划掉）纸质名单 → 扫码！",
  "音响：声海 下午4点进场 ——→ 阿凯确认",
  "桌数：（划掉）15 16桌",
  "餐：素食12份 ??",
  "摄影：Mia 已联系 ✓",
  "预算上限 $19,000（这个金额被圈起来了）",
  "入口：侧门（B厅那边）"
];
const DEMO_LABEL = ["第一句：先读", "第二句：标出拿不准的", "核对：对着白板一行一行看", "第三句：出纪要，放错的挪回来"];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? Math.max(0, Math.min(3, step)) : 3;
  const marks: WhiteboardMark[][] = [[], ["question", "arrow"], ["crossed"], ["arrow"]];
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="先读，再标拿不准，最后出纪要" compact>
      <div className="demo">
        <div className="demo-board">
          <Whiteboard size="small" marks={marks[stage]} />
          <span className="task-label">{DEMO_LABEL[stage]}</span>
        </div>
        <div className="demo-right">
          {(stage === 0 || stage === 2) && (
            <Chat>
              <Me photo>{PROMPTS[0].text}</Me>
              <Claude>
                <ul className="readout">
                  {READOUT.map((row) => <li key={row}>{stage === 2 && <b className="ok">✓ </b>}{row}</li>)}
                </ul>
              </Claude>
              {stage === 2 && <p className="verified">八行都对上了，更正那句不用发</p>}
            </Chat>
          )}
          {stage === 1 && (
            <Chat>
              <Me>{PROMPTS[1].text}</Me>
              <Claude>
                <p>它列了九条，先看这三条：</p>
                <ol className="unsure">
                  <li><b>“素食 12 份 ？？”</b>可能是 12 份没定，也可能是要不要素食都没定</li>
                  <li><b>“——→ 阿凯确认”</b>可能已由阿凯确认，也可能等阿凯去确认</li>
                  <li><b>划掉的“15”</b>划线正好穿过 1，也可以看成“+5”</li>
                </ol>
              </Claude>
            </Chat>
          )}
          {stage === 3 && <NotesPaper compact />}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── walk：真实界面，第一次带着做 ───────────── */

type Ring = { no: string; x: number; y: number; w: number; h: number };
type Shot = { src: string; title: string; text: string; alt: string; width: number; rings: Ring[] };

/** Real Claude screenshots (claude.ai, taken 2026-12-15). Rings are percentages of the picture. */
const SHOTS: Shot[] = [
  {
    "src": "images/claude-01-plus.jpg",
    "title": "点加号，选上传文件",
    "text": "① 点加号，② 选 Upload or add files",
    "alt": "点开加号后的菜单，第一行是 Upload or add files",
    "width": 700,
    "rings": [
      { "no": "①", "x": 3.1, "y": 77.2, "w": 9.8, "h": 15.5 },
      { "no": "②", "x": 6.2, "y": 5.3, "w": 91.1, "h": 16.0 }
    ]
  },
  {
    "src": "images/claude-02-photo.jpg",
    "title": "看到小图，再写话",
    "text": "① 出现小图，② 写第一句话，③ 发送",
    "alt": "输入框里已经有白板照片的小图",
    "width": 1400,
    "rings": [
      { "no": "①", "x": 2.7, "y": 6.0, "w": 15.5, "h": 37.0 },
      { "no": "②", "x": 2.7, "y": 49.0, "w": 29.6, "h": 16.0 },
      { "no": "③", "x": 92.3, "y": 77.0, "w": 5.5, "h": 18.0 }
    ]
  },
  {
    "src": "images/claude-03-sent.jpg",
    "title": "照片在上，读出来的在下",
    "text": "① 你的照片，② 它读的；一行一行对",
    "alt": "发出去的白板照片和 Claude 逐行读出来的内容",
    "width": 680,
    "rings": [
      { "no": "①", "x": 35.1, "y": 3.2, "w": 62.9, "h": 61.4 },
      { "no": "②", "x": 1.8, "y": 91.4, "w": 42.0, "h": 8.4 }
    ]
  }
];

function WalkSlide() {
  const step = useStep("walk");
  const [picked, setPicked] = useState<number | null>(null);
  const spoken = Number.isFinite(step) ? Math.min(step, SHOTS.length - 1) : 0;
  useEffect(() => setPicked(null), [step]);
  const now = picked ?? spoken;
  const shot = SHOTS[now];
  return (
    <Frame slideId="walk" eyebrow="老师操作 · 真实界面" title="第一次给 Claude 传照片：三步" compact>
      <div className="walk">
        <figure className="walk-shot">
          <div className="walk-pic" style={{ maxWidth: shot.width }}>
            <img src={asset(shot.src)} alt={shot.alt} />
            {shot.rings.map((r) => (
              <span key={r.no} className={`walk-ring${r.w < 6 && r.x < 10 ? " tight" : ""}`} style={{ left: `${r.x}%`, top: `${r.y}%`, width: `${r.w}%`, height: `${r.h}%` }}><b>{r.no}</b></span>
            ))}
          </div>
        </figure>
        <ol className="walk-steps">
          {SHOTS.map((item, i) => (
            <li key={item.src}>
              <button type="button" className={`walk-step ${i === now ? "on" : ""}`} aria-current={i === now ? "step" : undefined} onClick={() => setPicked(i)}>
                <span className="walk-no">{i + 1}</span>
                <span><b>{item.title}</b>{item.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice：在自己的 Claude 里做，回来对照检查项 ───────────── */

const DO_STEPS = ["上传照片（发不了就贴白板文字），先让它照原样读，不整理", "问它哪几处没把握", "你对着白板核对，有读错的让它更正", "整理成已定、待办、待确认三块", "最后加一块“读图时出过的问题”"];

function PracticeSlide() {
  const { revealed } = usePractice("whiteboard-notes");
  const [which, setWhich] = useState(0);
  return (
    <Frame slideId="practice" eyebrow="你来做" title="把你的白板照片变成纪要" compact>
      <div className="practice">
        <div className="stack">
          {revealed ? (
            <NotesPaper compact />
          ) : (
            <>
              <div className="copy-pair">
                <span className="task-label">在右边动手区点「用今天的照片」，或照这个抄在纸上拍一张；发不了照片，就从今天的资料复制白板文字贴进去，划掉的用 ~~ 包起来</span>
                <Whiteboard size="small" />
              </div>
              <div className="tabs" role="tablist" aria-label="要发给 Claude 的话">
                {PROMPTS.map((item, i) => (
                  <button key={item.tab} type="button" role="tab" aria-selected={which === i} className={`tab ${which === i ? "on" : ""}`} onClick={() => setWhich(i)}>
                    {i + 1} {item.tab}
                  </button>
                ))}
              </div>
              <CopyBox label={`第 ${which + 1} 句：${PROMPTS[which].tab}`} text={PROMPTS[which].text} compact />
            </>
          )}
        </div>
        <div className="stack">
          <ol className="steps">
            {DO_STEPS.map((item) => <li key={item}>{item}</li>)}
          </ol>
          <TaskChecklist practiceId="whiteboard-notes" checks={PRACTICE_CHECKS} />
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种常见错 ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="纪要不对劲？看是哪一种" tone="night">
      <div className="verify">
        <article className={`fix-card bad ${lift(step, 0, "flip")}`}>
          <span className="fix-tag">一上来就整理</span>
          <div className="fix-art">
            <p className="said">“把这张照片整理成纪要”</p>
            <p className="said-sub">一步到位，读错的地方被整理得很顺</p>
          </div>
          <p><b>先读，再整理</b>先让它照原样读出来，你才看得出哪里读错</p>
        </article>
        <article className={`fix-card bad ${lift(step, 1, "flip")}`}>
          <span className="fix-tag">没定的写成已定</span>
          <div className="fix-art pairs">
            <p><i>音响 4 点进场</i><span className="from">它放在 已定</span></p>
            <p><i>→ 阿凯确认</i><span className="to">应该留在 待办</span></p>
          </div>
          <p><b>等人确认，就是没定</b>带问号的、箭头指着人的，都别放进已定</p>
        </article>
        <article className={`fix-card again ${lift(step, 2, "flip")}`}>
          <span className="fix-tag">替你安排人</span>
          <div className="fix-art pairs">
            <p><i>谁：</i><span className="from">它可能挑一个人</span></p>
            <p><i>谁：</i><span className="to">白板没写</span></p>
          </div>
          <p><b>没写负责人，就写白板没写</b>在要求里说明，不要替我安排人</p>
        </article>
      </div>
      <p className={`where-ext ${show(step, 3)}`}>
        <b>顺序</b>先读，再标拿不准的，最后出纪要；纪要最后记下你亲手改过的那一条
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
  <WalkSlide key="walk" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
