import { useState } from "react";

// Day 11 · 这件活，用哪几样功能. One page per narration section, in the same order.

import { Ask, At, Cover, Series, Sorter, Switch, type Tint } from "./blocks";
import { withQuiz, Wrap } from "./cert";
import { Frame, show } from "./kit";
import { useLesson, useStep } from "./lessonContext";

type Tool = { name: string; tint: Tint; does: string; eg: string; without: string; group: number };

const TOOLS: Tool[] = [
  { name: "对话", tint: "coral", does: "问一次，答一次", eg: "这封邮件，怎么写更客气？", without: "小事也得先搭一套东西", group: 0 },
  { name: "Projects", tint: "sky", does: "一类活的工作间", eg: "读者、口径、资料，都放这儿", without: "每个月重新贴一遍，贴漏一句口径就变", group: 1 },
  { name: "记忆", tint: "mint", does: "记住你这个人", eg: "你做运营，喜欢先看结论", without: "每个对话都要再讲一遍你的习惯", group: 1 },
  { name: "连接器", tint: "sunshine", does: "去别处读最新的资料", eg: "Drive 里那张天天变的表", without: "下载再上传，传上去就已经旧了", group: 2 },
  { name: "Research", tint: "bubblegum", does: "查很多来源，写成报告", eg: "同行两年的定价调整，带引用", without: "自己搜，一个下午就没了", group: 2 },
  { name: "Artifacts", tint: "coral", does: "能反复改的成品", eg: "复盘报告，改三轮还是同一份", without: "改一处，就得重新整理一遍", group: 3 },
  { name: "代码执行", tint: "sky", does: "真的去算", eg: "两百条反馈，提到加班的占几成", without: "口算的数，可能是错的", group: 3 },
  { name: "Skills", tint: "mint", does: "打包好的一套做法", eg: "每月照同一套步骤出复盘", without: "每个月把步骤从头教一遍", group: 3 }
];
const GROUPS = [
  { name: "先问一句就够", map: "小事：解释个词，改句邮件" },
  { name: "装规矩和资料", map: "读者和口径" },
  { name: "拿资料", map: "当月的销售表" },
  { name: "出活", map: "报告和里面的数" }
];

const Box = () => <div className="box11" data-noclip>{TOOLS.map((t) => <span key={t.name} className={`tint-${t.tint}`}>{t.name}</span>)}</div>;

/* ───────────── 八样，三个格子 ───────────── */

function Eight() {
  const step = useStep("eight");
  const { isClassroom } = useLesson();
  const [picked, setPicked] = useState<number | null>(null);
  const lit = isClassroom ? (step === 0 ? [0] : step === 1 ? [1, 2, 3, 4, 5, 6, 7] : []) : [];
  const at = picked ?? (isClassroom ? (step === 0 ? 0 : step === 1 ? 1 : step === 2 ? 3 : 5) : 1);
  const t = TOOLS[at];
  const seeMap = step >= 2;
  const seeAsk = step >= 3;
  return (
    <Frame slideId="eight" eyebrow="工具箱" title="八样，三个格子" compact>
      <div className="eight11">
        <div className="grid11" role="group" aria-label="八样功能">
          {GROUPS.map((g, gi) => (
            <div key={g.name} className={`grp11${gi === 0 ? "" : ` ${show(step, 1)}`}`}>
              <h3>{g.name}</h3>
              <div>{TOOLS.map((x, i) => x.group === gi && <button key={x.name} type="button" aria-pressed={i === at} className={`keys11 tint-${x.tint}${i === at ? " on" : ""}${lit.includes(i) ? " lit" : ""}`} onClick={() => setPicked(i)}>{x.name}</button>)}</div>
              {seeMap && gi > 0 && <p className="map11">复盘里：{g.map}</p>}
            </div>
          ))}
        </div>
        <div className={`card11 tint-${t.tint}`} key={at} role="status">
          <strong>{t.does}</strong>
          <p>{t.eg}</p>
          {(seeAsk || picked !== null || !isClassroom) && <small>没有它：{t.without}</small>}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── Projects ───────────── */

const MONTHS = ["十月", "十一月", "十二月"];
const RULES = ["读者：管理层，先给结论", "增长看环比", "退款不算进销售额"];

function Hold() {
  const step = useStep("hold");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"none" | "proj" | null>(null);
  const [slip, setSlip] = useState(false);
  const mode = mine ?? (isClassroom && step >= 1 ? "proj" : "none");
  const slipped = slip || (isClassroom && step === 2);
  const sureMode = isClassroom && !mine && step === 2 ? "none" : mode;
  return (
    <Frame slideId="hold" eyebrow="装规矩" title="每个月，都重新交代一遍？" compact>
      <Switch label="有没有 Project" value={sureMode} onChange={(v) => { setMine(v); setSlip(false); }} options={[{ id: "none", text: "只用对话" }, { id: "proj", text: "用 Project" }]} />
      <div className={`months11 ${sureMode}`}>
        {sureMode === "none" ? MONTHS.map((m, i) => (
          <div key={m} className="mo11"><b>{m} 的新对话</b>{RULES.map((r, j) => <p key={r} className={slipped && i === 2 && j === 2 ? "lost11" : ""}>{slipped && i === 2 && j === 2 ? "（这一条忘了贴）" : r}</p>)}</div>
        )) : (
          <div className="room11 tint-sky"><b>复盘 Project</b><p>指令：{RULES.join("；")}</p><p>资料：口径文档</p>
            <div className="chats11">{MONTHS.map((m) => <span key={m}>{m} 的对话</span>)}</div></div>
        )}
      </div>
      <div className="b-row row11">
        {sureMode === "none" && <button type="button" className="run-btn" onClick={() => setSlip(true)}>十二月忘了一条</button>}
        <p className="b-mid" role="status">{sureMode === "none" ? (slipped ? "退款被算进了销售额，口径悄悄变了" : "每个月，都要把这一段再贴一回") : "规矩写一次，里面开的每个对话都带着"}</p>
      </div>
      <At slide="hold" at={3} className="sig11 b-three"><div className="tint-sunshine"><b>信号一</b>同一类活，做到第二、第三次</div><div className="tint-sky"><b>信号二</b>每次都要交代同样的背景</div><div className="tint-coral"><b>不用建</b>只问一句话怎么写</div></At>
    </Frame>
  );
}

/* ───────────── 记忆跟人，Project 跟活 ───────────── */

function Memory() {
  const step = useStep("memory");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"memory" | "project" | null>(null);
  const mode = mine ?? (isClassroom && step >= 3 ? "project" : "memory");
  const leak = mode === "memory" && (mine !== null || !isClassroom || step >= 2);
  return (
    <Frame slideId="memory" eyebrow="容易混的一对" title="记忆跟人，Project 跟活" compact>
      <div className="b-cols top mem11">
        <div className="who11">
          <div className="tint-mint"><b>记忆：你这个人</b><p>做运营</p><p>先看结论再看细节</p><p>爱用短句</p></div>
          <div className={`tint-sky ${show(step, 1)}`}><b>Project：这一类活</b><p>这类活的规矩</p><p>这类活的资料</p></div>
        </div>
        <div className={`pair11 ${show(step, 2)}`}>
          <Switch label="A 客户的价格口径放哪" value={mode} onChange={setMine} options={[{ id: "memory", text: "塞进记忆" }, { id: "project", text: "放 A 的 Project" }]} />
          <div className="props11"><div className="tint-coral"><b>A 客户方案</b><span>单价 120</span></div>
            <div className={leak ? "tint-coral bleed11" : "tint-sunshine"}><b>B 客户方案</b><span>{leak ? "单价 120？" : "B 自己的单价"}</span></div></div>
          <p className="b-mid" role="status">{leak ? "B 客户看到了不属于它的数" : "各放各的，互不串"}</p>
        </div>
      </div>
      <At slide="memory" at={4} className="b-moral memo11">记忆里的资料会旧，这个季度的资料别往里放</At>
    </Frame>
  );
}

/* ───────────── 连接器 ───────────── */

const CHIPS = [
  { t: "表格里的数字", ok: true, say: "文字内容，读得到" },
  { t: "你自己打不开的文件", ok: false, say: "你的账号打不开，它也读不到" },
  { t: "文档里嵌的图片", ok: false, say: "图片不会被读进去，只读文字" }
];

function Fetch() {
  const step = useStep("fetch");
  const { isClassroom } = useLesson();
  const [edited, setEdited] = useState(false);
  const [mine, setMine] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const ed = edited || (isClassroom && step >= 1);
  const showChip = (i: number) => mine.includes(i) || (isClassroom && step >= (i === 1 ? 2 : 3));
  const lastShown = last ?? (isClassroom ? (step >= 3 ? 2 : step === 2 ? 1 : null) : null);
  return (
    <Frame slideId="fetch" eyebrow="拿资料" title="Drive 里那张表，天天在变" compact>
      <div className="b-cols fetch11">
        <div className="lane11 tint-sunshine"><i>下载，再上传</i><b>销售表 · 上传那天的</b><span>{ed ? "旧数 3,420" : "3,420"}</span><em>{ed ? "已经过期了" : "此刻是新的"}</em></div>
        <div className="lane11 tint-sky"><i>连接器</i><b>销售表 · 提问那一刻的</b><span>{ed ? "新数 3,610" : "3,420"}</span><em>{ed ? "读的是最新的一份" : "此刻是新的"}</em></div>
      </div>
      <div className="b-row row11"><button type="button" className="run-btn" onClick={() => setEdited(true)}>同事改了一格</button><p className="b-mid" role="status">{ed ? "上传的那份，从点下载起就在变旧" : "点一下，看两份表怎么走"}</p></div>
      <div className="chips11" role="group" aria-label="它读得到什么">{CHIPS.map((c, i) => <button key={c.t} type="button" aria-pressed={showChip(i)} className={showChip(i) ? (c.ok ? "ok" : "no") : ""} onClick={() => { setMine([...new Set([...mine, i])]); setLast(i); }}>{c.t}</button>)}</div>
      <p className="b-text say11b" role="status">{lastShown !== null ? CHIPS[lastShown].say : "点一项，看它读不读得到"}</p>
    </Frame>
  );
}

/* ───────────── 连接器还是上传 ───────────── */

const Upload = () => (
  <Frame slideId="upload" eyebrow="拿资料" title="下个月，它还是这样吗？" compact>
    <Sorter className="up11" end="分好了。会变的接，定稿的传。"
      items={[
        { text: "每月更新的销售表", box: "con", why: "会变，每次读到的都是当时那一份。", hint: "下个月它还是这样吗？" },
        { text: "董事会已批准的定价方案", small: "一份定稿的文件", box: "up", why: "不会再变，上传就够。", hint: "它还会变吗？" },
        { text: "同事每周五放进共享文件夹的客户名单", box: "con", why: "天天在变，用连接器。", hint: "名单每周都有新的。" },
        { text: "去年的行业报告", small: "不会再改了", box: "up", why: "不变，上传。", hint: "它明年还会改吗？" }
      ]}
      boxes={[{ id: "con", name: "连接器", note: "会变的", tint: "sky" }, { id: "up", name: "上传", note: "定稿的", tint: "sunshine" }]} />
  </Frame>
);

/* ───────────── Research ───────────── */

const ASKS = [
  { id: "big", text: "同行怎么调定价？", rounds: ["搜：同行官网的价格页", "读完，再搜：媒体报道", "再搜：财报里的说法", "整理成带引用的报告"], end: "几十个来源，交给它", tint: "bubblegum" as Tint },
  { id: "small", text: "活动几号开始？", rounds: ["普通对话里搜一下", "几秒钟，答案出来了"], end: "开 Research 是杀鸡用牛刀", tint: "sunshine" as Tint }
];

function Research() {
  const step = useStep("research");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"big" | "small" | null>(null);
  const id = mine ?? (isClassroom && step >= 2 ? "small" : "big");
  const a = ASKS.find((x) => x.id === id)!;
  return (
    <Frame slideId="research" eyebrow="查很多来源" title="Research，什么时候开？" compact>
      <Switch label="两个问题" value={id} onChange={setMine} options={ASKS.map((x) => ({ id: x.id as "big" | "small", text: x.text }))} />
      <div className={`rounds11 tint-${a.tint}`} key={id}>{a.rounds.map((r, i) => <p key={r} style={{ animationDelay: `${i * 140}ms` }}><i>{i + 1}</i>{r}</p>)}<strong>{a.end}</strong></div>
      <div className="b-row row11">
        <At slide="research" at={3} className="note11 tint-sunshine">带引用，不等于每句都对：核对是你的事</At>
        <At slide="research" at={4} className="note11 tint-sky">月度复盘：数字在自己的表里，用不着</At>
      </div>
    </Frame>
  );
}

/* ───────────── Artifacts 和代码执行 ───────────── */

const PARAS = ["上个月销售额比前一个月有所增长，主要来自新客户。", "增长集中在两个产品线，其余基本持平。", "下个月的重点，是留住这批新客户。"];

function Make() {
  const step = useStep("make");
  const { isClassroom } = useLesson();
  const [short, setShort] = useState(false);
  const [way, setWay] = useState<"guess" | "run" | null>(null);
  const sh = short || (isClassroom && step >= 1);
  const w = way ?? (isClassroom && step >= 3 ? "run" : "guess");
  return (
    <Frame slideId="make" eyebrow="出活" title="成品放一块，算数交给代码" compact>
      <div className="b-cols top make11">
        <div className="doc11"><i>Artifacts · 复盘报告</i>{PARAS.map((p, i) => <p key={p} className={i === 1 && sh ? "tint-mint hit11" : ""}>{i === 1 && sh ? "增长集中在两个产品线。" : p}</p>)}
          <button type="button" className="run-btn" onClick={() => setShort(true)}>把第二段改短</button>
          <em role="status">{sh ? "就在这一份上改，其他段原封不动" : "老板说换个顺序，同事说加一张图"}</em></div>
        <div className="calc11">
          <Switch label="两百条反馈里提到加班的占几成" value={w} onChange={setWay} options={[{ id: "guess", text: "让它心算" }, { id: "run", text: "让它写代码算" }]} />
          <div className={`tint-${w === "run" ? "sky" : "coral"} out11`} role="status">{w === "run" ? <><code>数出提到“加班”的条数 ÷ 200</code><span>数出来的，还能让它写明用了哪几列</span></> : <><b>“大概三成多”</b><span>估出来的，也没法检查</span></>}</div>
          <At slide="make" at={5} className="b-small">只想问“环比”是什么意思？那是解释，普通对话就行</At>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 规则、做法、计算 ───────────── */

const KINDS = [
  { name: "规则", sub: "一直生效", put: "Project 指令", eg: "读者是管理层，先给结论", tint: "sky", at: 2 },
  { name: "做法", sub: "用到才叫", put: "Skill", eg: "复盘按这六步走，最后出这张表", tint: "mint", at: 3 },
  { name: "计算", sub: "要算准", put: "代码执行", eg: "加班的占百分之几", tint: "sunshine", at: 4 }
] as const;

function Three() {
  const step = useStep("three");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"inst" | "skill" | null>(null);
  const mode = mine ?? (isClassroom && step >= 5 ? "skill" : "inst");
  return (
    <Frame slideId="three" eyebrow="最容易混的三样" title="规则、做法，还是计算？" compact>
      <p className="b-big q11">这是规则，是做法，还是计算？</p>
      <div className="kinds11">{KINDS.map((k) => <div key={k.name} className={`tint-${k.tint} ${show(step, k.at)}`}><b>{k.name}</b><span>{k.sub}</span><strong>{k.put}</strong><p>{k.eg}</p></div>)}</div>
      <At slide="three" at={5} className="strip11">
        <Switch label="六步做法放哪" value={mode} onChange={setMine} options={[{ id: "inst", text: "写进指令" }, { id: "skill", text: "做成 Skill" }]} />
        <div className="ask11"><b>只问：邮件怎么写？</b><span className={mode === "inst" ? "carry11" : "free11"}>{mode === "inst" ? "还背着复盘的六步，占着地方" : "没人叫它，就不加载"}</span></div>
      </At>
    </Frame>
  );
}

/* ───────────── 你来分三句 ───────────── */

const GATES = [{ name: "规则", sub: "一直生效", put: "Project 指令", tint: "sky" }, { name: "做法", sub: "用到才叫", put: "Skill", tint: "mint" }, { name: "计算", sub: "要准", put: "代码执行", tint: "sunshine" }] as const;
const SAYS = [
  { t: "每份报告，先写结论，再写原因。", k: 0, no: "“每份”，是一直都要，还是偶尔？" },
  { t: "竞品分析，按这七步走，最后出一张对比表。", k: 1, no: "有步骤，做竞品的时候才用到。" },
  { t: "两百条反馈里，提到加班的占百分之几？", k: 2, no: "百分之几，这个数得准。" },
  { t: "每次出报告，数字保留一位小数，环比拿上个月当分母。", k: 0, no: "拿上个月当分母，是固定口径，算规矩。真去算的那一下才是计算。" }
];

function Gates() {
  const step = useStep("gates");
  const { isClassroom } = useLesson();
  const [touched, setTouched] = useState(false);
  const [at0, setAt] = useState(0);
  const [no, setNo] = useState(-1);
  const [open0, setOpen] = useState(-1);
  const auto = isClassroom && !touched;
  const at = auto ? (step >= 2 ? 3 : 0) : at0;
  const open = auto ? (at === 3 ? (step >= 3 ? 0 : -1) : (step >= 1 ? SAYS[0].k : -1)) : open0;
  const s = SAYS[at];
  const pick = (k: number) => { setTouched(true); if (open >= 0) return; if (k === s.k) { setOpen(k); setNo(-1); setAt(at); } else setNo(k); };
  const last = at === 3;
  return (
    <Frame slideId="gates" eyebrow="你来分" title="这一句，是哪一类？" compact>
      <p className="say11" key={at}>“{s.t}”</p>
      <div className="gates11" role="group" aria-label="三扇门">{GATES.map((k, i) => <button key={k.name} type="button" className={`tint-${k.tint}${open === i ? " open" : ""}${no === i ? " no" : ""}`} onClick={() => pick(i)}><b>{k.name}</b><span>{open === i ? `放进 ${k.put}` : k.sub}</span></button>)}</div>
      <div className="b-row end11"><p className="b-mid" role="status">{open >= 0 ? (last ? "口径写进指令，算的动作交给代码" : "对，门开了") : no >= 0 ? s.no : "点一扇门"}</p>
        {open >= 0 && !auto && <button type="button" className="run-btn" onClick={() => { setTouched(true); setAt(at === 3 ? 0 : at + 1); setOpen(-1); setNo(-1); }}>{last ? "再来一遍" : "下一句"}</button>}</div>
    </Frame>
  );
}

/* ───────────── 五样接力 ───────────── */

const RELAY: { name: string; job: string; tint: Tint; without: string }[] = [
  { name: "Project", job: "放读者和口径", tint: "sky", without: "每个月，口径靠你贴，贴漏一句报告就偏了" },
  { name: "连接器", job: "读当月的表", tint: "sunshine", without: "读的是上个月的旧表，报告写得照样漂亮" },
  { name: "代码执行", job: "算环比同比", tint: "coral", without: "环比是口算的，错了也没人知道" },
  { name: "Artifacts", job: "写成报告", tint: "bubblegum", without: "改一处，就得把整份重新整理" },
  { name: "Skill", job: "固定成做法", tint: "mint", without: "照样做得完，只是每个月多花点力气" }
];

function Combine() {
  const step = useStep("combine");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number | null>(null);
  const shown = isClassroom ? (step === 0 ? 4 : step <= 2 ? 4 : 5) : 5;
  const off = mine ?? (isClassroom ? (step === 4 ? 1 : step === 5 ? 2 : -1) : -1);
  return (
    <Frame slideId="combine" eyebrow="接力跑" title="月度复盘，五棒接力" tone="night">
      <div className="relay">{RELAY.map((r, i) => <button key={r.name} type="button" data-noclip aria-pressed={off !== i} className={`tint-${r.tint}${off === i ? " off" : ""}${i >= shown ? " later11" : ""}`} onClick={() => setMine(off === i ? -1 : i)}><i>{i + 1}</i><b>{r.name}</b><span>{r.job}</span></button>)}</div>
      <p className="b-big relay-say" role="status">{off < 0 ? "拔掉一样，看坏在哪" : RELAY[off].without}</p>
    </Frame>
  );
}

/* ───────────── 别全开 ───────────── */

const SCENES = [
  { id: "review", name: "月度复盘", tools: [["Project", "会坏：口径要靠你每月重贴"], ["连接器", "会坏：读的是上个月的旧表"], ["代码执行", "会坏：环比成了口算"], ["Artifacts", "会坏：改一处要整份重整理"], ["Research", "不会坏：它是多的"]] },
  { id: "formula", name: "VLOOKUP 报错", tools: [["Project", "不会坏：问一句话，不用工作间"], ["连接器", "不会坏：没有资料要读"], ["Research", "不会坏：不用查来源"], ["代码执行", "不会坏：这是解释，不是计算"]] }
] as const;

function TooMuch() {
  const step = useStep("toomuch");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<"review" | "formula" | null>(null);
  const [gone, setGone] = useState<string[]>([]);
  const id = mine ?? (isClassroom && step >= 2 ? "formula" : "review");
  const sc = SCENES.find((s) => s.id === id)!;
  const auto = (i: number) => isClassroom && !mine && ((id === "review" && step >= 1 && (i === 1 || i === 4)) || (id === "formula" && step >= 2));
  const isOut = (n: string, i: number) => gone.includes(id + n) || auto(i);
  const extra = sc.tools.filter(([n], i) => isOut(n, i) && sc.tools[i][1].startsWith("不会坏")).length;
  return (
    <Frame slideId="toomuch" eyebrow="别全开" title="拿掉它，会不会坏？" compact>
      <Switch label="哪件事" value={id} onChange={(v) => { setMine(v); setGone([]); }} options={SCENES.map((s) => ({ id: s.id as "review" | "formula", text: s.name }))} />
      <div className="take11" role="group" aria-label="拿掉一样">{sc.tools.map(([n, say], i) => {
        const out = isOut(n, i); const bad = say.startsWith("会坏");
        return <button key={n} type="button" aria-pressed={out} className={out ? (bad ? "bad" : "spare") : ""} onClick={() => setGone([...new Set([...gone, id + n])])}><b>{n}</b><span>{out ? say : "拿掉它"}</span></button>;
      })}</div>
      <At slide="toomuch" at={3} className="b-moral">先别因为“全”就选它：{extra > 0 ? `这件事里，多出来 ${extra} 样` : "一样一样问"}</At>
    </Frame>
  );
}

/* ───────────── 圈出限定词 ───────────── */

const WORDS = [
  { w: "每周都要", to: "Project / Skill", why: "重复的活", tint: "sky" as Tint },
  { w: "在 Drive 里更新", to: "连接器", why: "资料在变", tint: "sunshine" as Tint },
  { w: "精确的占比", to: "代码执行", why: "要算准", tint: "coral" as Tint },
  { w: "反复修改", to: "Artifacts", why: "成品要改", tint: "bubblegum" as Tint },
  { w: "交接给新同事", to: "Project / Skill", why: "要留得下来", tint: "mint" as Tint },
  { w: "每条要带引用", to: "Research", why: "很多来源", tint: "sky2" as Tint }
];

function Circle() {
  const step = useStep("circle");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  const on = (i: number) => mine.includes(i) || (isClassroom && step >= (i < 2 ? 1 : 2));
  const cur = last ?? (isClassroom ? (step >= 2 ? 3 : step === 1 ? 0 : null) : null);
  return (
    <Frame slideId="circle" eyebrow="做题的小办法" title="先把限定词圈出来" compact>
      <div className="stem11" role="group" aria-label="题干里的词">
        {WORDS.map((x, i) => <button key={x.w} type="button" aria-pressed={on(i)} className={on(i) ? `on tint-${x.tint}` : ""} onClick={() => { setMine([...new Set([...mine, i])]); setLast(i); }}>{x.w}</button>)}
      </div>
      <p className="b-big pt11" role="status">{cur !== null ? <>“{WORDS[cur].w}”：{WORDS[cur].why}，想到 <span className="marker">{WORDS[cur].to}</span></> : "点一个词，看它指向哪一样"}</p>
      <At slide="circle" at={3} className="b-wash tint-sunshine"><p className="b-mid">两样都行？看题干给的理由：随手一次的做法交接不了</p></At>
    </Frame>
  );
}

/* ───────────── 课堂提问 ───────────── */

const Check = () => (
  <Ask practiceId="exit-interviews" title="每个季度的离职访谈"
    scene={<div className="b-quote tint-sky words11"><span><mark>每个季度</mark>都有新文档，放在 <mark>Drive</mark> 里</span><span><mark>格式一样</mark>，占比要<mark>算准</mark></span><footer>几十份离职访谈</footer></div>}
    en="Which combination fits best?" zh="哪种组合最合适？"
    options={[
      { en: "Memory, so that Claude recalls each interview.", zh: "记忆，让 Claude 记住每份访谈。", outcome: "wrong:memory" },
      { en: "Project, connector, code execution and a Skill.", zh: "Project、连接器、代码执行，加一个 Skill。", outcome: "correct" },
      { en: "Research, so that each report cites many sources.", zh: "Research，让报告引用很多来源。", outcome: "wrong:research" },
      { en: "Upload the files and total the reasons by hand.", zh: "每次上传文件，占比自己手算。", outcome: "wrong:upload" }
    ]} />
);

/* ───────────── 演示 ───────────── */

const JOBS = [{ t: "算报名转化率", key: "要算准", use: "代码执行", tint: "sky" }, { t: "写一篇推送草稿", key: "反复改", use: "Artifacts", tint: "coral" }, { t: "列出要跟进的客户", key: "在邮箱里，天天变", use: "连接器", tint: "sunshine" }, { t: "打开记忆？", key: "拿掉，三件事都不坏", use: "划掉", tint: "bubblegum" }];

function Demo() {
  const step = useStep("demo");
  const { isClassroom } = useLesson();
  const [mine, setMine] = useState<number[]>([]);
  const open = (i: number) => mine.includes(i) || (isClassroom && step >= (i === 3 ? 2 : 1));
  return (
    <Frame slideId="demo" eyebrow="老师演示" title="周一的三件活，怎么配？" compact>
      <div className="jobs11">{JOBS.map((j, i) => <button key={j.t} type="button" aria-pressed={open(i)} className={`tint-${j.tint}${open(i) ? " open" : ""}${i === 3 ? " extra" : ""}`} onClick={() => setMine([...new Set([...mine, i])])}><p>{j.t}</p><span>{open(i) ? j.key : "圈关键词"}</span><b>{open(i) ? j.use : "？"}</b></button>)}</div>
      <At slide="demo" at={4} className="why11"><div className="no11"><b>只写“方便”</b><span>站不住</span></div><div className="yes11"><b>每周都要、格式固定、能交给同事</b><span>站得住</span></div></At>
    </Frame>
  );
}

/* ───────────── 配方卡 ───────────── */

const Practice = () => (
  <Series practiceId="five-recipes" title="五张配方卡" count={5} unit="第 # 张"
    fields={[{ id: "job", label: "这周要做的一件事", hint: "周五整理 120 份问卷" }, { id: "why", label: "为什么这样配", hint: "要算准占比，格式每次都一样" }]}
    picks={[{ id: "use", ask: "用哪几样（可以点亮好几样）", multi: true, options: TOOLS.map((t) => ({ name: t.name, tint: t.tint })) }]}
    check={(all) => {
      const n = all.map((e) => e.pick.use.split("、").length);
      if (n.some((x) => x >= 6)) return "wrong:all-in";
      if (n.filter((x) => x >= 3).length < 2) return "wrong:thin";
      if (all.some((e) => /^(因为)?(比较|很|更)?(方便|好用|快|简单)[。！]?$/.test(e.text.why.trim()))) return "wrong:lazy";
      return all.some((e) => e.text.job.trim().length < 4) ? "other" : "correct";
    }} />
);

const Close = () => (
  <Wrap also={{ title: "Research for deep dives（Claude 101）", href: "https://academy.claude.com/courses/claude-101/research-mode-for-deep-dives", length: "10 分钟" }} title="先圈词，再问拿掉会不会坏"
    keeps={[
      { big: "先归类", text: "规则、做法，还是计算", tint: "sky" },
      { big: "接力跑", text: "一样管一段，谁也不抢活", tint: "sunshine" },
      { big: "别贪全", text: "拿掉不会坏的，就不要", tint: "coral" }
    ]}
    next="背后跑的是哪一档模型？一律用最强的，对吗？"
    read={{ title: "Working with skills（Claude 101）", why: "重复的做法，怎么交给 Skill。不看也不影响今天的内容。", href: "https://academy.claude.com/courses/claude-101/working-with-skills", length: "15 分钟" }} />
);

export const slides = withQuiz([
  <Cover title={<>月底的复盘<br />拿哪几样？</>} lead="八样工具，这件活只用得上五样" orbit={["全打开？", "每周都要", "要算准", "天天在变"]} art={<Box />} />,
  <Eight />, <Hold />, <Memory />, <Fetch />, <Upload />, <Research />, <Make />, <Three />, <Gates />, <Combine />, <TooMuch />, <Circle />,
  <Check />, <Demo />, <Practice />, <Close />
]);
