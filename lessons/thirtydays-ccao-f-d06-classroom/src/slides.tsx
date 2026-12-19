import { useState } from "react";

// Day 6 · 这份输出，能直接用吗. One page per narration section, in the same order.

import { Ask, Cover, Judge, Series, Sorter, Switch } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

const VERDICTS = [{ name: "直接用", tint: "mint" }, { name: "改了用", tint: "sunshine" }, { name: "找懂行的人", tint: "coral" }] as const;
const Gates = () => <div className="gates" data-noclip>{VERDICTS.map((v) => <span key={v.name} className={`tint-${v.tint}`}><b>{v.name}</b></span>)}<i aria-hidden>输出</i></div>;

/* ───────────── 2 · 群里还是门口 ───────────── */

function Use() {
  const step = useStep("use");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<"chat" | "poster" | null>(null);
  const where = picked ?? (isClassroom && step < 1 ? "chat" : "poster");
  const [found, setFound] = useState<string[]>([]);
  const hit = (c: string) => found.includes(c) || (isClassroom && step >= 3);
  const typo = (c: string) => <button type="button" className={`typo${hit(c) ? " hit" : ""}`} disabled={where === "chat"} onClick={() => setFound([...new Set([...found, c])])}>{c}</button>;
  const n = ["培", "明"].filter(hit).length;
  return (
    <Frame slideId="use" eyebrow="先问用途" title="同一张纸，两种下场">
      <div className="b-cols l use">
        <div className={`notice ${where}`} key={where}><h2>周末烘{typo("培")}班</h2><p>周六上午十点开课<br />到前台报{typo("明")}</p></div>
        <div className="b-stack">
          <Switch label="用在哪里" value={where} onChange={setPicked} options={[{ id: "chat", text: "发部门群" }, { id: "poster", text: "门口海报" }]} />
          <p className="b-big use-say" role="status">{where === "chat" ? "没人在意" : n === 0 ? "有两个错字，找找" : n === 1 ? "还有一个" : "你的事故"}</p>
          <p className="b-mid">{where === "chat" ? "同事顺手就帮你挑了" : n < 2 ? "看到哪个不对，就点哪个" : "烘焙、报名，印之前改"}</p>
        </div>
      </div>
      <p className={`b-moral ${show(step, 3)}`}>先问：<span className="marker">这东西拿去干什么？</span></p>
    </Frame>
  );
}

/* ───────────── 3 · 三把尺子 ───────────── */

const RULERS = [{ id: "need", name: "对需求", tint: "coral" }, { id: "source", name: "对源材料", tint: "sky" }, { id: "rule", name: "对专业标准", tint: "mint" }] as const;
const PIECES = [
  { id: "need", was: "你要：欢迎新同事的邮件", got: "“感谢您一直以来选择我们的服务。”", found: "跑题了。这是写给客户的。", miss: "量不出来，字句都没毛病。你再想想，你要的是什么？" },
  { id: "source", was: "你给了：周会纪要", got: "“小李，周五前联系印刷厂。”", found: "纪要里没有小李，也没有周五。", miss: "量不出来。你手里有份纪要呢，拿它来比。" },
  { id: "rule", was: "你要：一份招聘启事", got: "“客户经理，限男性。”", found: "用工的规矩不答应。", miss: "量不出来，要求和材料都没说不行。那谁说不行？" }
];

const ASKS = { need: "你要的是不是这个", source: "每一句有没有出处", rule: "行业和法规答不答应" } as const;

function Rulers() {
  const step = useStep("rulers");
  const [picked, setPicked] = useState<number | null>(null);
  const [used, setUsed] = useState<Record<number, string>>({});
  const at = picked ?? 0;
  const p = PIECES[at];
  const ruler = used[at] ?? "";
  return (
    <Frame slideId="rulers" eyebrow="三把尺子" title="得有个东西，拿来比">
      <div className="b-row">{PIECES.map((x, i) => <button key={x.id} type="button" aria-pressed={i === at} className={`b-pill${i === at ? " on" : ""}`} onClick={() => setPicked(i)}>第 {i + 1} 份</button>)}</div>
      <div className="measure">
        <div className="sheet6"><small>{p.was}</small><p>{p.got}</p></div>
        <div className="rack" role="group" aria-label="挑一把尺子">{RULERS.map((r) => <button key={r.id} type="button" className={`ruler tint-${r.tint}${ruler === r.id ? (r.id === p.id ? " fits" : " off") : ""}`} onClick={() => { setPicked(at); setUsed({ ...used, [at]: r.id }); }}><b>{r.name}</b><small className={show(step, 2)}>{ASKS[r.id]}</small></button>)}</div>
      </div>
      <p className="b-big measure-say" role="status">{!ruler ? "该用哪一把？" : ruler === p.id ? <span className="marker">{p.found}</span> : <span className="miss6">{p.miss}</span>}</p>
    </Frame>
  );
}

/* ───────────── 需求 ───────────── */

const WANTS = [
  { k: "给谁看", want: "报名的学员", got: "合作商家", ok: false },
  { k: "拿去干什么", want: "通知周六开课", got: "介绍烘焙班", ok: false },
  { k: "语气", want: "亲切、简短", got: "亲切、简短", ok: true }
];

function Need() {
  const step = useStep("need");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  const seen = (i: number) => open.includes(i) || (isClassroom && step >= 1);
  return (
    <Frame slideId="need" eyebrow="第一把尺子" title="对需求：当初要的是什么？" compact>
      <div className="b-cols need06">
        <div className="b-stack" role="group" aria-label="需求单">
          <p className="b-small">小周的需求单，点一行，看 Claude 交回来的</p>
          {WANTS.map((w, i) => (
            <button key={w.k} type="button" aria-pressed={seen(i)} className={`want06${seen(i) ? (w.ok ? " ok" : " bad") : ""}`} onClick={() => setOpen([...new Set([...open, i])])}>
              <small>{w.k}</small><b>要：{w.want}</b><span>{seen(i) ? `交回来：${w.got}` : "交回来的是什么？"}</span>
            </button>
          ))}
        </div>
        <div className="b-stack">
          <div className="b-sheet3d notice06"><small>Claude 交回来的</small><p>各位合作商家，我们的周末烘焙班，欢迎了解……</p></div>
          <div className={`b-wash tint-sunshine fact06 ${show(step, 2)}`}><b>开课时间对不对？</b><span>需求量不出来，要另找一把</span></div>
          <div className={`b-row ${show(step, 3)}`}><span className="chip06">题干里没有上传文件</span><span className="chip06">也没提规定</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 源材料 ───────────── */

const PLAN = ["周六 10:00 开课", "三楼 302 教室", "到前台报名"];
const SAYS = [{ t: "周六上午十点开课", from: 0 }, { t: "地点：三楼 302 教室", from: 1 }, { t: "报名即送围裙", from: -1 }];

function Source() {
  const step = useStep("source");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? (step < 1 ? -1 : step < 4 ? 0 : 2) : -1);
  const from = at >= 0 ? SAYS[at].from : -2;
  return (
    <Frame slideId="source" eyebrow="第二把尺子" title="对源材料：每一句，出处在哪？" compact>
      <div className="b-cols src06">
        <div className="b-sheet3d plan06"><small>你给它的：排期表</small>{PLAN.map((x, i) => <p key={x} className={i === from ? "lit" : ""}>{x}</p>)}</div>
        <div className="b-stack">
          <p className="b-small">它写的通知，点一句，回排期表找出处</p>
          {SAYS.map((x, i) => <button key={x.t} type="button" aria-pressed={i === at} className={`say06${i === at ? (x.from < 0 ? " bad" : " ok") : ""}`} onClick={() => setPicked(i)}>{x.t}</button>)}
          <p className="b-mid say-end06" role="status">{at < 0 ? "找得到，是搬运" : SAYS[at].from < 0 ? "找不到，是它自己添的" : "找到了，是搬运"}</p>
          <p className={`b-small ${show(step, 2)}`}>排期表要是自己写错了，对着它也查不出来。</p>
          <div className={`b-row ${show(step, 3)}`}><span className="chip06">“上传的文件”</span><span className="chip06">“附上的合同”</span><span className="chip06">“按这份资料”</span></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 专业标准 ───────────── */

function Standard() {
  const step = useStep("standard");
  return (
    <Frame slideId="standard" eyebrow="第三把尺子" title="对专业标准：谁说了算？" compact>
      <div className="b-row band06"><div className="b-sheet3d ad06"><small>招聘助教启事</small><p>助教一名，<span className="marker">限男性</span></p></div>
        <p className={`b-mid ${show(step, 3)}`}>让 Claude 给自己的合规打分，不算数</p></div>
      <div className={`${show(step, 1)}`}>
        <Sorter className="lv06" end="分好了。读到这些字眼，先想该找谁来看。"
          items={[
            { text: "“符合公司的退费规定”", box: "rule", why: "点名了规定，对专业标准。", hint: "这句话在说谁说了算？" },
            { text: "“按我上传的这份合同”", box: "source", why: "有上传的文件，对源材料。", hint: "手里有份文件呢。" },
            { text: "“给新同事写封欢迎邮件”", box: "need", why: "只说你要什么，对需求。", hint: "没文件，也没提规定。" },
            { text: "“按行业标准检查”", box: "rule", why: "行业标准，对专业标准。", hint: "标准是谁定的？" },
            { text: "“根据附上的会议纪要”", box: "source", why: "附上的纪要，对源材料。", hint: "它给了你什么？" }
          ]}
          boxes={[{ id: "need", name: "对需求", tint: "coral" }, { id: "source", name: "对源材料", tint: "sky" }, { id: "rule", name: "对专业标准", tint: "mint" }]} />
      </div>
    </Frame>
  );
}

/* ───────────── 叠着用 ───────────── */

type Mode = "none" | "need" | "source" | "both";
const BAD_NEED = 8, BAD_SRC = 3;

function Stack() {
  const step = useStep("stack");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<Mode | null>(null);
  const mode: Mode = picked ?? (isClassroom ? (["none", "both", "need", "both"] as Mode[])[Math.min(step, 3)] : "both");
  const flag = (i: number) => (i === BAD_NEED && (mode === "need" || mode === "both")) || (i === BAD_SRC && (mode === "source" || mode === "both"));
  const slip = (i: number) => (i === BAD_NEED && mode === "source") || (i === BAD_SRC && mode === "need");
  const say = mode === "none" ? "十道题，先别量" : mode === "both" ? "两处都抓到了" : mode === "need" ? "漏了第 4 题：答案书里根本没写" : "漏了第 9 题：题目太难";
  return (
    <Frame slideId="stack" eyebrow="两把一起用" title="十道题，一把尺子够吗？" compact>
      <Switch label="用哪把尺子" value={mode === "none" ? "both" : mode} onChange={setPicked} options={[{ id: "need", text: "只量需求" }, { id: "source", text: "只量材料" }, { id: "both", text: "两把都量" }]} />
      <div className="dots06" role="img" aria-label="十道练习题">{Array.from({ length: 10 }, (_, i) => <i key={i} className={`${flag(i) ? "flag" : ""}${slip(i) ? " slip" : ""}`}>{i + 1}</i>)}</div>
      <p className="b-big" role="status">{say}</p>
      <p className={`b-mid ${show(step, 3)}`}>先挑最主要的一把，过完再看要不要补第二把</p>
    </Frame>
  );
}

/* ───────────── 三档 ───────────── */

const TIERS = [
  { name: "直接用", en: "use as is", tint: "mint", eg: "群里签到接龙的玩法点子，扫一眼，删掉不合适的", rule: "对得上需求，没有要核的事实，错了也伤不到谁" },
  { name: "改了用", en: "revise", tint: "sunshine", eg: "开课通知：改掉错字，再对一遍时间", rule: "方向对，几处要你动手" },
  { name: "要懂行的人更正", en: "human correction", tint: "coral", eg: "“限男性”的启事，交给懂用工规定的人", rule: "你判断不了对错，或者错了后果太大" }
] as const;

function Three() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [open, setOpen] = useState<number[]>([]);
  const seen = (i: number) => open.includes(i) || (isClassroom && step >= i + 1);
  return (
    <Frame slideId="three" eyebrow="三档结论" title="量完，落在哪一档？" compact>
      <div className="b-three tiers06">{TIERS.map((t, i) => (
        <button key={t.name} type="button" aria-pressed={seen(i)} className={`tier06 tint-${t.tint}${seen(i) ? " on" : ""}`} onClick={() => setOpen([...new Set([...open, i])])}>
          <strong>{t.name}</strong><em>{t.en}</em>
          {seen(i) ? <><p>{t.rule}</p><span>{t.eg}</span></> : <span>点开看</span>}
        </button>
      ))}</div>
      <p className={`b-moral ${show(step, 4)}`}>看的是：出错<span className="marker">伤谁</span>，你判不判断得了</p>
    </Frame>
  );
}

/* ───────────── 二和三的边界 ───────────── */

const Border = () => {
  const step = useStep("border");
  return (
    <Frame slideId="border" eyebrow="最容易混的两档" title="休假政策里的两句话" compact>
      <div className="b-cols r">
        <div className={`b-wash tint-sky ask06 ${show(step, 4)}`}><b>只问一句</b><p>我自己动手，能不能改对？</p><span>能：改了用</span><span>改完还是没底：找懂行的人</span></div>
        <Judge yes="改了用" no="找懂行的人" items={[
          { say: "休假政策里，“申请”写成了“申清”", truth: true, why: "错别字，你看得出对错，也改得对。" },
          { say: "“年假按日工资折算成现金”，合不合当地劳动法", truth: false, why: "你看不出来，改了也没把握，改错了还可能惹麻烦，交给人事或法务。" }
        ]} />
      </div>
    </Frame>
  );
};

/* ───────────── 4 · 一分钟 ───────────── */

const PARTS = [
  { sec: "10 秒", big: "拿去干什么？", small: "海报挂门口，逐字都要查", from: 0, to: 60, tint: "sky" },
  { sec: "20 秒", big: "拿什么来比？", small: "给过开课信息，就对着它看", from: 60, to: 180, tint: "mint" },
  { sec: "30 秒", big: "最危险的一句？", small: "开课时间、报名方式", from: 180, to: 360, tint: "coral" },
  { sec: "时间到", big: "三选一", small: "改了用：时间对过，错字改了", from: 360, to: 360, tint: "sunshine" }
];

function Minute() {
  const step = useStep("minute");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? Math.min(step, 3) : 0);
  const p = PARTS[at];
  return (
    <Frame slideId="minute" eyebrow="一分钟" title="一分钟，下一个结论" tone="night">
      <div className="minute">
        <div className="clock" style={{ ["--to" as string]: `${p.to}deg` }}><i aria-hidden style={{ rotate: `${p.to}deg` }} /><b>{p.sec}</b></div>
        <div className="b-stack">
          <div className="minute-now" key={at}><p className="b-big">{p.big}</p><p className="b-mid">{p.small}</p></div>
          {at === 3 ? <div className="b-row three-v">{VERDICTS.map((v) => <span key={v.name} className={`b-wash tint-${v.tint}`}>{v.name}</span>)}</div> : null}
          <div className="b-row">{PARTS.map((x, i) => <button key={x.big} type="button" aria-pressed={i === at} aria-label={x.big} className={`tick6 tint-${x.tint}${i <= at ? " on" : ""}`} onClick={() => setPicked(i)}>{i + 1}</button>)}
            <button type="button" className="run-btn" disabled={at === 3} onClick={() => setPicked(at + 1)}>往下走</button></div>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · 提问 ───────────── */

const Check = () => (
  <Ask practiceId="quote-table" title="二十页报价单，变成一张表"
    scene={<div className="b-quote tint-sky vendor"><table><tbody>{[["甲", "8,600", "30 天"], ["乙", "7,900", "45 天"], ["丙", "9,200", "15 天"]].map((r) => <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>)}</tbody></table><footer>每家一行，干干净净<br />原来的报价单，有 20 页</footer></div>}
    en="What should you do next?" zh="你下一步最该做什么？"
    options={[
      { en: "Ask Claude to double-check its own table for errors.", zh: "让 Claude 自己再检查一遍表格。", outcome: "wrong:self" },
      { en: "Compare the key figures with the original quotes.", zh: "拿关键数字和原始报价单对一对。", outcome: "correct" },
      { en: "Have a more capable model build the table again.", zh: "换一个更强的模型，重做这张表。", outcome: "wrong:model" },
      { en: "Forward it now, since every vendor has a tidy row.", zh: "直接转发，每家都整整齐齐的。", outcome: "wrong:neat" }
    ]} />
);

/* ───────────── 6 · 演示 ───────────── */

const ITEMS = ["王芳：周三前发场地合同", "李强：周四前统计报名人数", "陈晨：周五交海报初稿", "赵敏：下周一确认讲师时间", "王芳：月底付场地尾款", "小李：周五前联系印刷厂", "团队将继续高效协作"];
const MINUTES = ["场地合同，王芳说周三能发。", "报名人数，李强周四前给。", "海报初稿陈晨周五交。", "讲师时间，赵敏下周一确认。", "尾款月底付，王芳跟。", "要联系印刷厂。"];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const at = picked ?? (isClassroom ? (step >= 3 ? 5 : step >= 2 ? 0 : -1) : -1);
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="七条行动项，条条有出处吗？" compact>
      <div className="b-cols trace">
        <div className="b-stack items6" role="group" aria-label="行动项">{ITEMS.map((x, i) => <button key={x} type="button" aria-pressed={i === at} className={`${i === at ? "on" : ""}${i === 5 && at === 5 ? " fake" : ""}`} onClick={() => setPicked(i)}><i>{i + 1}</i>{x}</button>)}</div>
        <div className="b-stack">
          <div className="minutes6"><b>周会纪要</b>{MINUTES.map((m, i) => <p key={m} className={i === at ? (i === 5 ? "lit half" : "lit") : ""}>{m}</p>)}</div>
          <p className={`trace-say${at >= 5 ? " bad" : ""}`} role="status">{at < 0 ? "点一条，找它的原话" : at < 5 ? "找到了，有原话" : at === 5 ? "没人认领，也没说周五" : "没有人负责，也没有要做的事"}</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · 五份结论 ───────────── */

const FEEL = /读着|读起来|感觉|觉得|挺好|不错|还行|通顺|流畅|专业|漂亮/;
const SEEN = /对|核|查|没有|材料|原|数字|日期|人名|合同|名单|法|同事|表/;

const Practice = () => (
  <Series practiceId="five-verdicts" title="五份输出，五个结论" count={5} unit="第 # 份"
    fields={[{ id: "what", label: "这是什么，拿去干什么", hint: "周会总结，发给老板" }, { id: "why", label: "一句理由", hint: "对着纪要看过，有一条日期是它补的" }]}
    picks={[{ id: "ruler", ask: "用哪把尺子", options: RULERS.map((r) => ({ name: r.name, tint: r.tint })) }, { id: "verdict", ask: "结论", options: VERDICTS.map((v) => ({ name: v.name, tint: v.tint })) }]}
    check={(all) => all.some((e) => FEEL.test(e.text.why) && !SEEN.test(e.text.why)) ? "wrong:feel" : all.some((e) => e.text.why.trim().length < 5) ? "other" : all.every((e) => e.pick.verdict === "直接用") ? "wrong:all-ok" : "correct"} />
);

const REASONS = [
  { say: "“我觉得还行”", truth: false, why: "这是感觉，里面没有任何动作。" },
  { say: "“读着挺专业”", truth: false, why: "读着顺说明的是文笔，事实它管不着。" },
  { say: "“提示词写得很细，内容肯定没错”", truth: false, why: "提示词细，只说明它更可能切题，日期对不对还得核。" },
  { say: "“对着纪要看过，前五条对得上，第六条是它补的”", truth: true, why: "有动作，有看到的结果。" }
];
const Reason = () => (
  <Frame slideId="reason" eyebrow="结论后面那句" title="哪句理由，站得住？" compact>
    <Judge yes="站得住" no="站不住" items={REASONS} />
  </Frame>
);

/* ───────────── 三千字 ───────────── */

const HOT = ["开课日期", "人数上限", "场地要求", "对场地方的承诺"];

function Long() {
  const step = useStep("long");
  const { isClassroom } = useLesson();
  const [done, setDone] = useState<number[]>([]);
  const on = (i: number) => done.includes(i) || (isClassroom && step >= 3);
  const n = HOT.filter((_, i) => on(i)).length;
  const bars = (k: number) => Array.from({ length: k }, (_, i) => <i key={i} className="bar06" style={{ width: `${88 - ((i * 17) % 40)}%` }} />);
  return (
    <Frame slideId="long" eyebrow="三千字，半小时" title="先核哪几处？" compact>
      <div className="b-cols long06">
        <div className="b-sheet3d doc06" role="group" aria-label="三千字课程方案">
          <small>课程方案 · 三千字</small>{bars(2)}
          {HOT.map((h, i) => <span key={h} className="doc-row06">{bars(1)}<button type="button" aria-pressed={on(i)} className={on(i) ? "ok" : ""} onClick={() => setDone([...new Set([...done, i])])}>{on(i) ? "✓ " : ""}{h}</button></span>)}
        </div>
        <div className="b-stack">
          <p className="b-num">{n} / 4</p>
          <p className="b-big" role="status">{n < 4 ? "点一处，核一处" : "关键事实核完，再定档"}</p>
          <p className={`b-mid ${show(step, 3)}`}>核出了错，或者要做重大决定，就逐条来</p>
          <p className={`b-mid ${show(step, 4)}`}>时间有限，选“先核关键事实”</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 第六、第七条 ───────────── */

function Fix() {
  const step = useStep("fix");
  const { isClassroom } = useLesson();
  const [p6, setP6] = useState(false);
  const [p7, setP7] = useState(false);
  const f6 = p6 || (isClassroom && step >= 1);
  const f7 = p7 || (isClassroom && step >= 3);
  return (
    <Frame slideId="fix" eyebrow="改了用，怎么改" title="第六条、第七条" compact>
      <div className="b-cols fix06">
        <div className="b-stack items6 list06" role="group" aria-label="行动项">
          {ITEMS.slice(0, 5).map((x, i) => <p key={x} className="item06"><i>{i + 1}</i>{x}</p>)}
          <button type="button" aria-pressed={f6} className={`item06 six${f6 ? " tbc" : ""}`} onClick={() => setP6(true)}><i>6</i>{f6 ? "联系印刷厂：负责人和日期，待确认" : ITEMS[5]}</button>
          <button type="button" aria-pressed={f7} className={`item06${f7 ? " gone" : ""}`} onClick={() => setP7(true)}><i>7</i>{ITEMS[6]}</button>
        </div>
        <div className="b-stack">
          <div className={`b-wash tint-sunshine verdict06 ${show(step, 0)}`}><b>整份：改了用</b></div>
          <p className={`b-mid ${show(step, 2)}`}>补一个小李，是替会议做了决定。标出来，大家一眼看到还差一个人。</p>
          <p className={`b-mid ${show(step, 4)}`}>用的是对源材料那把尺子。</p>
        </div>
      </div>
    </Frame>
  );
}

const Close = () => (
  <Wrap also={{ title: "How people check Claude's work", href: "https://academy.claude.com/tutorials/discernment-toolkit", length: "10 分钟" }} title="流畅，不等于正确"
    keeps={[
      { big: "先问用途", text: "发群里和挂门口，标准不一样", tint: "coral" },
      { big: "再挑尺子", text: "对需求、对源材料、对专业标准", tint: "sky" },
      { big: "三选一", text: "直接用、改了用、找懂行的人，说出理由", tint: "mint" }
    ]}
    next="它编出来的东西，长什么样？我们练练眼力。"
    watch={{ title: "Lesson 8: A closer look at Discernment", why: "从结果、过程、表现三个角度看一份输出。不看也不影响今天的内容。", href: "https://www.youtube.com/watch?v=Y0KidGr9Z2Y", length: "5 分 23 秒" }} />
);

export const slides = withQuiz([
  <Cover title={<>这份输出<br />你敢用吗？</>} lead="一分钟，给它一个结论" orbit={["读着挺顺", "应该行吧", "发了再说", "排版真好"]} art={<Gates />} />,
  <Use />, <Rulers />, <Need />, <Source />, <Standard />, <Stack />, <Three />, <Border />, <Minute />, <Reason />, <Check />, <Demo />, <Fix />, <Long />, <Practice />, <Close />
]);
