import narration from "../narration/script.json";
import { ChoiceQuestion, Frame, TaskChecklist, inLang, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* The lesson's own material (jr-ai-learning Day 14): the 12-second script and its three pictures. */

const SHOTS = [
  ["0–4 秒", "海报", "第 11 天的海报", "带上一个问题，一起试试 AI · 10 月 17 日 · 14:00–16:00 · 社区活动室 · 最多 12 人 · 10 月 15 日报名截止 · 请自带手机"],
  ["4–8 秒", "活动流程", "第 13 天的流程", "两小时怎么安排：开场与介绍 10 分钟 → 动手试用 AI 60 分钟 → 小组讨论 40 分钟 → 总结与下一步 10 分钟 · 合计 120 分钟；建议安排，不是已办记录"],
  ["8–12 秒", "参加准备", "第 12 天的参加提醒", "怎样准备参加：10 月 15 日报名截止 → 先向组织者确认报名方式和费用 → 准备自己的手机 → 核对时间地点 · 最多 12 人"]
] as const;

const PEEK = ["10 月 17 日 14:00–16:00 · 社区活动室 · 最多 12 人", "10 → 60 → 40 → 10 · 合计 120 分钟（建议安排）", "10 月 15 日报名截止 · 先向组织者确认 · 自带手机"];

function ShotCards({ sources = true, text = true, focus = -1 }: { sources?: boolean; text?: boolean; focus?: number }) {
  return (
    <div className="shots">
      {SHOTS.map(([time, name, source, body], i) => (
        <article key={time} className={`shot ${focus === i ? "focus" : ""}`}>
          <span className="shot-time">{time}</span>
          <b>{name}</b>
          {sources && <span className="shot-src">来自：{source}</span>}
          {text && <p>{body}</p>}
        </article>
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
          <h1 className="hero-title">按同一脚本制作图解短片</h1>
          <p className="lead">把写好的脚本和三张有信息的图，做成一段能播放的短片。</p>
          <ul className="meta-chips">
            <li>约 {narration.durationMin} 分钟</li>
            <li>1 次课堂提问</li>
            <li>动手做 1 次</li>
          </ul>
        </div>
        <figure className="outcome-card" aria-label="下课时你会有的成果">
          <span className="task-label">下课时你会有</span>
          <strong>一段 12 秒的竖屏短片</strong>
          <ul>
            <li><b>0–4 秒</b><span>活动海报</span></li>
            <li><b>4–8 秒</b><span>活动流程图</span></li>
            <li><b>8–12 秒</b><span>参加准备</span></li>
          </ul>
        </figure>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="脚本、时间轴、成片">
      <div className="stack" style={{ gap: 32 }}>
        <div className="flow">
          <div className="flow-step"><b>脚本</b><span>写下来的镜头安排</span></div>
          <span className="flow-arrow" aria-hidden>→</span>
          <div className="flow-step"><b>时间轴</b><span>排好的计划</span></div>
          <span className="flow-arrow" aria-hidden>→</span>
          <div className={`flow-step ${step >= 1 ? "hot" : ""}`}><b>成片</b><span>导出来、能播放的文件</span></div>
        </div>
        <p className={`pill-note ${show(step, 1)}`}>只有时间轴，不算成片</p>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · shots ───────────── */

function ShotsSlide() {
  const step = useStep("shots");
  return (
    <Frame slideId="shots" eyebrow="讲解" title="三个镜头从哪来">
      <div className="stack" style={{ gap: 28 }}>
        <ShotCards sources={step >= 1} text />
        <p className={`pill-note mint ${show(step, 2)}`}>背景照片不是必需素材，有信息的图就够了</p>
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
          practiceId="check-final-video"
          question={inLang("时间轴排好了，三张图也放上去了。它算做好的短片吗？", "The timeline is arranged and all three pictures are on it. Is that a finished video?")}
          options={[
            { label: inLang("算，三张图都在了", "Yes, all three pictures are there"), outcome: "wrong:timeline" },
            { label: inLang("还不算，导出来能播放才算", "Not yet, it counts once exported and played"), outcome: "correct" },
            { label: inLang("它其实就是脚本", "It is really just the script"), outcome: "other" }
          ]}
          rightNote="时间轴是计划，导出来播放过才算成片"
          retryNote="再想想：它导出成文件、播放过了吗？"
        />
        <div className="stack">
          <span className="result-label">现在手里有的</span>
          <div className="fact-list">
            <div className="fact"><span className="k">脚本</span><span>写好了</span></div>
            <div className="fact"><span className="k">三张图</span><span>放好了</span></div>
            <div className="fact open on"><span className="k">导出文件</span><span>还没有</span></div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo ───────────── */

function DemoSlide() {
  const step = useStep("demo");
  const lines = [
    ["每个镜头选 4 秒", 0],
    ["第二个镜头选“原位”", 0],
    ["点“制作短片”，窗口保持打开", 1],
    ["做完先播放，再保存到下载文件夹", 1]
  ] as const;
  return (
    <Frame slideId="demo" eyebrow="老师做给你看" title="做出一段能播放的短片">
      <div className="split">
        <div className="chat">
          <div className="editor-bar"><span>制作我的短片</span><span className={`run-pill ${step >= 2 ? "on" : ""}`}>{step >= 2 ? "已保存" : step >= 1 ? "制作中" : "老师在设置"}</span></div>
          <ol className="steps-list" style={{ padding: "26px 26px 26px 56px" }}>
            {lines.map(([text, at]) => <li key={text} className={show(step, at)}>{text}</li>)}
          </ol>
        </div>
        <div className="stack">
          <div className="strip" aria-label="三个镜头">
            {SHOTS.map(([time, name], i) => (
              <div key={time} className="frame">
                <span className="shot-time">{time}</span>
                <b>{name}</b>
                <span className="peek">{PEEK[i]}</span>
                <span className="bar"><i style={{ width: step >= 2 ? "100%" : step >= 1 ? "55%" : "0%" }} /></span>
              </div>
            ))}
          </div>
          <p className={`pill-note mint ${show(step, 2)}`}>12 秒 · 竖屏 · 无声音 · 已播放核对</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "order", text: "三个镜头依次是海报、活动流程、参加准备，各 4 秒，共 12 秒" },
  { id: "clipped", text: "图上的文字、箭头和数字没有被裁掉" },
  { id: "played", text: "你把导出的文件从头播到尾，不是只看了时间轴" },
  { id: "change", text: "调整第二个镜头后，事实、顺序和时长没变，两版都能播" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("make-video");
  const showAnswer = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做">
      <div className="practice">
        <div className="stack">
          <div className="task">
            <span className="task-label">做法（用你的视频编辑工具，CareerOS 这节课里也能做）</span>
            <p>做出短片，播放，再对照下面四条。</p>
          </div>
          <TaskChecklist practiceId="make-video" checks={CHECKS} />
          {showAnswer && <p className="verdict right">右边是三个镜头的参照，对照脚本核对</p>}
        </div>
        <div className="stack">
          <span className="result-label">这节课准备的脚本</span>
          <div className="script-list">
            {SHOTS.map(([time, name, , body]) => (
              <div key={time} className="script-row"><b>{time} · {name}</b><span>{body}</span></div>
            ))}
          </div>
          <ol className="steps-list">
            <li>每个镜头选 4 秒，第二个镜头选“原位”</li>
            <li>点“制作短片”，窗口保持打开</li>
            <li>完成后播放，再保存到下载文件夹</li>
          </ol>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify ───────────── */

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="改一处，再留记录">
      <div className="compare">
        <article className="tile wash-sky">
          <span className="tag">第一版</span><b>第二个镜头：原位</b>
          <p>12 秒，事实、顺序都和脚本一致。</p>
        </article>
        <article className={`tile wash-sunshine ${show(step, 1)}`}>
          <span className="tag">第二版</span><b>流程图上移</b>
          <p>只改这一处。两版都播一遍，记下实际时长。</p>
        </article>
      </div>
      <div className={`save-card ${show(step, 2)}`} style={{ marginTop: 28 }}>
        <span className="task-label">记录怎么写</span>
        <p>写上文件名，写明你真的播放过。只写“已完成”不算数，记录也不能代替文件。</p>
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
          <p className="transfer">再练一条：做一个 9 秒的版本，三个镜头各 3 秒，保持无声。</p>
          <p className="next-title">明天：{narration.summary.next}</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <ShotsSlide key="shots" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
