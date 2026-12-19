import { useState } from "react";

// Day 9 · 核多深，该交给谁. One page per narration section, in the same order.

import { Ask, Cover, Series } from "./blocks";
import { FlipCards, withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const DEPTHS = [{ name: "扫一眼", tint: "mint" }, { name: "抽查", tint: "sky" }, { name: "逐条核", tint: "sunshine" }, { name: "升级", tint: "coral" }] as const;
const Water = ({ at = -1 }: { at?: number }) => (
  <div className="water" data-noclip>{DEPTHS.map((d, i) => <span key={d.name} className={i === at ? "on" : ""}>{d.name}</span>)}<i className="diver" aria-hidden style={{ top: `${Math.max(0, at) * 25 + 12.5}%` }} /></div>
);

/* ───────────── 2 · 两个旋钮 ───────────── */

const HARM = ["错了也没事", "错了能更正", "影响信誉", "钱、合同、法规、健康"];
const WHO = ["自己", "团队", "客户"];
const SAY9 = ["水面上扫一眼，不离谱就行", "挑几个数字、名字、日期", "每个数字、每句承诺，都对", "换一个有资格的人来定"];

function Dive() {
  const step = useStep("dive");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<{ h: number; w: number } | null>(null);
  const taught = isClassroom ? [{ h: 0, w: 0 }, { h: 0, w: 0 }, { h: 1, w: 1 }, { h: 2, w: 2 }, { h: 3, w: 2 }][Math.min(step, 4)] : { h: 1, w: 1 };
  const v = mine ?? taught;
  const depth = v.h === 3 ? 3 : Math.max(v.h, v.w);
  return (
    <Frame slideId="dive" eyebrow="两个旋钮" title="错了会怎样？给谁看？" tone="night">
      <div className="b-cols dive">
        <Water at={depth} />
        <div className="b-stack">
          <div className="dialrow" role="group" aria-label="错了会怎样">{HARM.map((t, i) => <button key={t} type="button" aria-pressed={v.h === i} className={v.h === i ? "on" : ""} onClick={() => setMine({ ...v, h: i })}>{t}</button>)}</div>
          <div className="dialrow" role="group" aria-label="给谁看">{WHO.map((t, i) => <button key={t} type="button" aria-pressed={v.w === i} className={v.w === i ? "on" : ""} onClick={() => setMine({ ...v, w: i })}>给{t}看</button>)}</div>
          <div className="dive-say" key={depth} role="status"><b>{DEPTHS[depth].name}</b><p>{SAY9[depth]}</p></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 3 · 最危险的一句 ───────────── */

const MAIL = ["李女士您好，非常抱歉给您带来不便。", "您反映的问题，我们已经记录。", "我们将在五个工作日内为您全额退款。", "感谢您的理解与支持。"];

function Danger() {
  const step = useStep("danger");
  const { isClassroom } = useLesson();
  const [tap, setTap] = useState<number | null>(null);
  const found = tap === 2 || (isClassroom && step >= 1);
  return (
    <Frame slideId="danger" eyebrow="一句话定深度" title="哪一句，最危险？">
      <div className="b-cols l hook">
        <div className={`mail9${found ? " sunk" : ""}`}>{MAIL.map((m, i) => <button key={m} type="button" className={found && i === 2 ? "bad" : tap === i ? "fine" : ""} onClick={() => setTap(i)}>{m}</button>)}</div>
        <div className="b-stack"><p className="b-big" role="status">{found ? "这是一句承诺" : tap === null ? "点出来" : "这句错了，补一句就好"}</p>{found && <p className="b-mid">发出去，公司就得兑现。谁有权答应？</p>}</div>
      </div>
      <p className={`b-moral ${show(step, 2)}`}>不看长短，<span className="marker">看最危险的那一句</span></p>
    </Frame>
  );
}

/* ───────────── 4 · 找谁 ───────────── */

const PEOPLE = [{ name: "财务", tint: "sunshine" }, { name: "法务", tint: "sky" }, { name: "人事", tint: "mint" }, { name: "有权限的主管", tint: "coral" }] as const;
const CALLS = [{ t: "这笔费用，能不能报？", who: 0 }, { t: "合同里这条，能签吗？", who: 1 }, { t: "年假怎么折算工资？", who: 2 }, { t: "能答应客户全额退款吗？", who: 3 }];

function Who() {
  const step = useStep("who");
  const { isClassroom } = useLesson();
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState(-1);
  const done = at >= CALLS.length;
  return (
    <Frame slideId="who" eyebrow="升级" title="换一个，有资格定的人">
      <div className="b-cols phone9">
        <div className={`ring9${done ? " done" : ""}`} key={at}><small>{done ? "都接通了" : `来电 ${at + 1} / 4`}</small><p>{done ? "不知道归谁管？先问直属主管" : CALLS[at].t}</p></div>
        <div className="dir9" role="group" aria-label="找谁">{PEOPLE.map((p, i) => <button key={p.name} type="button" disabled={done} className={`tint-${p.tint}${wrong === i ? " no" : ""}`} onClick={() => { if (done) return; if (CALLS[at].who === i) { setAt(at + 1); setWrong(-1); } else setWrong(i); }}><b>{p.name}</b><span>{["钱的事", "合同和法规", "劳动关系", "对外承诺"][i]}</span></button>)}</div>
      </div>
      <p className={`b-moral ${show(step, 3)}`} role="status">{wrong >= 0 ? "这事不归我管，您再看看？" : <>带上草稿，<span className="marker">说清哪些你核过了</span></>}</p>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="standup-numbers" title="周一晨会，口头讲一下"
    scene={<div className="b-quote tint-sky bars9"><div aria-hidden><i /><i /><i /><i /></div><footer>上周销售小结<br />数字来自你上传的报表</footer></div>}
    en="How much checking does this summary need?" zh="这份小结要核到什么程度？"
    options={[
      { en: "None, because it stays within the team.", zh: "不用核，反正是团队内部。", outcome: "wrong:skip" },
      { en: "A spot-check of key figures against the report.", zh: "抽查几个关键数字，和报表对。", outcome: "correct" },
      { en: "A line-by-line check, as for a client report.", zh: "逐条核，和给客户的报告一样。", outcome: "wrong:all" },
      { en: "Escalation to finance before the meeting.", zh: "开会前升级给财务。", outcome: "wrong:up" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const PARTS9 = [
  { t: "欢迎加入！很高兴和你成为同事。", d: 0, why: "错了也没事" },
  { t: "第一周：周一领设备，周二见导师，周五部门午餐。", d: 1, why: "对着日程表看一遍" },
  { t: "试用期按月发放 80% 薪资，转正后补发差额。", d: 3, why: "钱，加上劳动法规" }
];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const seen = (i: number) => mine.includes(i) || (isClassroom && step >= (i === 2 ? 2 : 1));
  const sent = isClassroom ? step >= 4 : PARTS9.every((_, i) => seen(i));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="一封邮件，三种深度" compact>
      <div className="layers">{PARTS9.map((p, i) => (
        <button key={p.t} type="button" className={`${seen(i) ? `open tint-${DEPTHS[p.d].tint}` : ""}`} aria-pressed={seen(i)} onClick={() => setMine([...new Set([...mine, i])])}>
          <p>{p.t}</p><span>{seen(i) ? <><b>{DEPTHS[p.d].name}</b>{p.why}</> : <b>多深？</b>}</span></button>))}</div>
      <p className="layer-end" role="status">{sent ? <>前两段照发。工资这段，<span className="marker">等人事负责人确认</span></> : "一段一段，标深度"}</p>
    </Frame>
  );
}

/* ───────────── 7 · 六份 ───────────── */

const Practice = () => (
  <Series practiceId="six-depths" title="六份东西，各潜多深" count={6} unit="第 # 份"
    fields={[{ id: "what", label: "这是什么，给谁看", hint: "给客户的报价邮件" }, { id: "harm", label: "错了会怎样", hint: "报低了，得按错的价格做" }]}
    picks={[{ id: "boss", ask: "最后谁说了算", options: [{ name: "我自己", tint: "mint" }, { name: "主管", tint: "coral" }, { name: "财务", tint: "sunshine" }, { name: "法务", tint: "sky" }, { name: "人事", tint: "bubblegum" }] }, { id: "depth", ask: "潜多深", options: DEPTHS.map((d) => ({ name: d.name, tint: d.tint })) }]}
    check={(all) => !all.some((e) => e.pick.depth === "升级") ? "wrong:none" : all.some((e) => e.pick.depth === "升级" && e.pick.boss === "我自己") ? "wrong:self" : all.every((e) => ["逐条核", "升级"].includes(e.pick.depth)) ? "wrong:all-deep" : "correct"} />
);

const Pitfalls = () => (
  <Frame slideId="pitfalls" eyebrow="这里很多人会卡住" title="三个潜水误区，翻开看" tone="night" compact>
    <FlipCards slideId="pitfalls" cards={[
      { say: "全都逐条核，最保险", title: "力气会撒光", fix: "读书笔记核三遍，合同反而来不及看。按后果分。", tint: "coral" },
      { say: "我大概知道，不用麻烦别人", title: "大概，不够", fix: "钱、合同、法规、健康，判断不了就交出去。", tint: "sky" },
      { say: "先让它评评有没有风险", title: "找不找人，你来定", fix: "它可以帮你列问题清单。该专业的人看的，直接送过去。", tint: "sunshine" }
    ]} />
  </Frame>
);

const Close = () => (
  <Wrap title="潜多深，心里有数了"
    keeps={[
      { big: "两个旋钮", text: "错了会怎样，给谁看", tint: "sky" },
      { big: "最险一句", text: "不看长短，看它把整份拉到多深", tint: "sunshine" },
      { big: "换人来定", text: "钱、合同、法规、健康，交给有资格的人", tint: "coral" }
    ]}
    next="内容都对了，长得不对，读的人照样头疼。"
    watch={{ title: "Lesson 10: A closer look at Diligence", why: "最后署名的是你。对结果负责，具体要做哪几件事。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=QbLf2zb3oPc", length: "6 分 51 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>今天<br />潜多深？</>} lead="力气，花在会出事的地方" orbit={["都核一遍？", "扫一眼", "该问谁？", "来不及了"]} art={<Water at={1} />} />,
  <Dive />, <Danger />, <Who />, <Check />, <Demo />, <Practice />, <Pitfalls />, <Close />
]);
