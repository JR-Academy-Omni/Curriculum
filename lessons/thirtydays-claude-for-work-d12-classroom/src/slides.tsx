import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 12 lesson text: event-cost-lines.csv, 17 lines) ───────────── */

type Line = { no: number; name: string; cat: string; qty: number; price: number; off: number };
const LINES: Line[] = [
  { no: 1, name: "B 厅场地租金（全天）", cat: "场地", qty: 1, price: 2400, off: 0 },
  { no: 2, name: "桌椅布置（每桌）", cat: "场地", qty: 16, price: 45, off: 0 },
  { no: 3, name: "晚宴餐（每位）", cat: "餐饮", qty: 160, price: 52, off: 10 },
  { no: 4, name: "素食加价（每份）", cat: "餐饮", qty: 12, price: 8, off: 0 },
  { no: 5, name: "饮品套餐（每位）", cat: "餐饮", qty: 160, price: 9, off: 0 },
  { no: 6, name: "音响灯光", cat: "设备", qty: 1, price: 1200, off: 5 },
  { no: 7, name: "舞台背景板", cat: "布置", qty: 1, price: 480, off: 0 },
  { no: 8, name: "桌花（每桌）", cat: "布置", qty: 16, price: 28, off: 0 },
  { no: 9, name: "摄影师（4 小时）", cat: "人员", qty: 1, price: 520, off: 0 },
  { no: 10, name: "司仪", cat: "人员", qty: 1, price: 400, off: 0 },
  { no: 11, name: "现场工作人员（每人）", cat: "人员", qty: 3, price: 120, off: 0 },
  { no: 12, name: "迎宾牌与入口指示牌", cat: "布置", qty: 1, price: 180, off: 0 },
  { no: 13, name: "抽奖礼品", cat: "其他", qty: 1, price: 400, off: 0 },
  { no: 14, name: "节目演出费", cat: "人员", qty: 1, price: 700, off: 0 },
  { no: 15, name: "节目单印刷", cat: "其他", qty: 1, price: 190, off: 0 },
  { no: 16, name: "交通与搬运", cat: "其他", qty: 1, price: 260, off: 0 },
  { no: 17, name: "应急备用金", cat: "其他", qty: 1, price: 300, off: 0 }
];
const CATS = ["场地", "餐饮", "设备", "布置", "人员", "其他"];
const CAP = 19000;
const sub = (l: Line) => l.qty * l.price * (1 - l.off / 100);
const money = (n: number) => n.toLocaleString("en-AU", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

/** Everything on the sheet, computed from the lines like the formulas would. `cut` applies the two price cuts of the lesson. */
function sheet(cut: boolean) {
  const lines = cut ? LINES.map((l) => (l.no === 13 ? { ...l, price: 200 } : l.no === 16 ? { ...l, price: 200 } : l)) : LINES;
  const total = Math.round(lines.reduce((s, l) => s + sub(l), 0) * 100) / 100;
  const gst = Math.round(total * 10) / 100;
  const gross = Math.round((total + gst) * 100) / 100;
  const diff = Math.round((gross - CAP) * 100) / 100;
  const cats = CATS.map((c) => ({ cat: c, sum: lines.filter((l) => l.cat === c).reduce((s, l) => s + sub(l), 0) }));
  return { total, gst, gross, diff, cats };
}
const BASE = sheet(false);
const CUT = sheet(true);
const DINNER = LINES[2];

const ASK_2 = "在 G 列加“折后小计（不含 GST）”：数量乘单价再乘（1 减折扣除以 100），每一行都用公式，不要写死数字。表格下面加一行“合计”，用 SUM。";
const ASK_3 = "在合计下面加三行：GST（10%）、含 GST 总额、预算上限。上限 19000 单独放在一个格子里，公式引用它。再加一行“超出或剩余”，用含 GST 总额和上限比，超了显示正数并写明“超出”。";

const ASK_4 = "在表格右边做一个按类别汇总的小表：场地、餐饮、设备、布置、人员、其他，每类用 SUMIF 对折后小计求和，下面再加一行“六类合计”，并和上面的合计比较，一样就显示“对得上”。";

/** The finished budget as one card: category totals, then the numbers. */
function BudgetCard({ data, compact, changed }: { data: ReturnType<typeof sheet>; compact?: boolean; changed?: boolean }) {
  const over = data.diff > 0;
  return (
    <div className={`budget ${compact ? "compact" : ""}`}>
      <div className="budget-head"><b>年会费用预算</b><span>上限 {money(CAP)}，含 GST</span></div>
      <div className="budget-cats">
        {data.cats.map((c) => <div key={c.cat} className="cat"><span>{c.cat}</span><b>{money(c.sum)}</b></div>)}
      </div>
      <p className="budget-match"><span>六类合计 = 合计</span><span>对得上</span></p>
      <ul className="budget-sums">
        <li><span>合计（不含 GST）</span><b>{money(data.total)}</b></li>
        <li><span>GST 10%</span><b>{money(data.gst)}</b></li>
        <li className={`grand ${changed ? "changed" : ""}`}><span>含 GST 总额</span><b>{money(data.gross)}</b></li>
        <li className={over ? "over" : "left"}><span>{over ? "超出" : "低于上限"}</span><b>{money(Math.abs(data.diff))}</b></li>
      </ul>
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "折后小计" },
  { text: "合计" },
  { text: "GST" },
  { text: "按类别汇总" },
  { text: "和上限比" },
  { text: "SUMIF", code: true }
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
          <div className={`cover-result budget-result float ${step >= 1 ? "lit" : ""}`}><BudgetCard data={BASE} /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">在 Excel 里<br />建出预算表</h1>
        <p className="lead cover-in">折后小计、GST、按类别汇总，全是公式，总数你自己核对过。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>Excel</b>装好加载项；没有也能学</p>
          <p><b>一份资料</b>年会费用明细，17 行</p>
        </div>
        <div className="cover-result-phone"><BudgetCard data={BASE} compact /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：公式，不是写死的数 ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="公式，不是写死的数">
      <div className="duo">
        <article className={`duo-card bad ${lift(step, 0, "flip")}`}>
          <span className="duo-tag">手打的数</span>
          <div className="num-card"><span className="label">合计</span><b>{money(BASE.total)}</b></div>
          <p>改了单价，它纹丝不动</p>
        </article>
        <article className={`duo-card good ${lift(step, 1, "flip")}`}>
          <span className="duo-tag">公式</span>
          <div className="num-card"><span className="label">公式栏</span><code>=SUM(G2:G18)</code></div>
          <p>等号开头，改了单价，总数自己跟着变</p>
        </article>
      </div>
      <p className={`idea-foot ${show(step, 1)}`}><b>怎么查</b><span>点开格子，看公式栏</span></p>
      <p className={`idea-foot ${show(step, 2)}`}><b>先问</b><span>这个数含不含税？上限 {money(CAP)} 含 GST，要拿含 GST 的总额去比</span></p>
    </Frame>
  );
}

/* ───────────── 3 · ways：三种做法 ───────────── */

function WaysSlide() {
  const step = useStep("ways");
  return (
    <Frame slideId="ways" eyebrow="讲解" title="三种做法，结果一样">
      <div className="ways">
        <article className={`way ${lift(step, 0, "flip")}`}>
          <span className="way-no">1</span>
          <h3>Excel 加载项</h3>
          <p>装好后，在表格里直接让它动手</p>
          <span className="way-tag">部分套餐、部分地区才有</span>
        </article>
        <article className={`way ${lift(step, 0, "flip")}`}>
          <span className="way-no">2</span>
          <h3>粘到网页版</h3>
          <p>它告诉你每格写什么公式，你自己在 Excel 里输入</p>
          <span className="way-tag ok">没有加载项就用这个</span>
        </article>
        <article className={`way ${lift(step, 1, "flip")}`}>
          <span className="way-no">3</span>
          <h3>创建文件 + 上传 CSV</h3>
          <p>在设置里打开创建文件，让它生成带公式的 Excel 文件</p>
          <span className="way-tag ok">下载后照样点开检查</span>
        </article>
      </div>
      <p className={`idea-foot ${show(step, 1)}`}><b>哪种都一样</b><span>先让它看懂表，不改格子；检查是你的事</span></p>
    </Frame>
  );
}

/* ───────────── 4 · read：表的样子，和公式怎么排 ───────────── */

const SAMPLE = [LINES[2], LINES[5], LINES[6], LINES[16]];
const CHAIN: { name: string; formula: string; warn?: boolean }[] = [
  { name: "折后小计", formula: "=D2*E2*(1-F2/100)" },
  { name: "合计", formula: "=SUM(G2:G18)" },
  { name: "GST 10%", formula: "=合计*10%" },
  { name: "含 GST 总额", formula: "=合计+GST" },
  { name: "和上限比", formula: "=含 GST 总额-上限格", warn: true }
];

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="表的样子，和公式怎么排" compact>
      <div className="read-row">
        <div>
          <table className="sheet-table">
            <thead><tr><th>项目</th><th className="n">数量</th><th className="n">单价</th><th className="n">折扣 %</th><th className="n">折后小计</th></tr></thead>
            <tbody>
              {SAMPLE.map((l) => (
                <tr key={l.no} className={l.off > 0 ? "disc" : ""}>
                  <td>{l.name}</td><td className="n">{l.qty}</td><td className="n">{money(l.price)}</td><td className="n">{l.off}</td>
                  <td className={`n ${l.no === DINNER.no && step >= 1 ? "calc" : ""}`}>{l.no === DINNER.no && step < 1 ? "" : money(sub(l))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="sheet-note">整张表 17 行费用、6 列。黄色是有折扣的行，其余折扣为 0。</p>
          <p className={`where-ext ${show(step, 1)}`}><b>手算一行</b>{DINNER.qty} 乘 {DINNER.price} 是 {money(DINNER.qty * DINNER.price)}，打九折，{money(sub(DINNER))}</p>
        </div>
        <ol className="chain">
          {CHAIN.map((c, i) => (
            <li key={c.name} className={`${c.warn ? "warn" : ""} ${i === 0 ? "" : show(step, 2)}`}>
              <i>{i + 1}</i><div><b>{c.name}</b><code>{c.formula}</code></div>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · check：课堂提问 ───────────── */

function CheckSlide() {
  return (
    <Frame slideId="check" eyebrow="课堂提问" title="考考你">
      <div className="split">
        <ChoiceQuestion
          practiceId="tax-compare"
          question={inLang(
            `合计是 ${money(BASE.total)}（不含 GST），预算上限 ${money(CAP)} 含 GST。比对的结果是什么？`,
            `The total is ${money(BASE.total)} before GST and the cap of ${money(CAP)} includes GST. What does the comparison show?`
          )}
          options={[
            { label: inLang(`直接比：${money(BASE.total)} 低于上限，还剩 ${money(CAP - BASE.total)}`, `Compare directly: under the cap, ${money(CAP - BASE.total)} left`), outcome: "wrong:no-tax" },
            { label: inLang(`合计 ${money(BASE.total)} 加 10% GST 是 ${money(BASE.gross)}，超出上限 ${money(BASE.diff)}`, `${money(BASE.total)} plus 10% GST is ${money(BASE.gross)}, over the cap by ${money(BASE.diff)}`), outcome: "correct" },
            { label: inLang("上限是含税的，所以不用再算税，直接比就行", "The cap includes tax, so no tax calculation is needed"), outcome: "wrong:limit-tax" }
          ]}
          rightNote="对：拿含 GST 的总额去比，才是同一种数"
          retryNote="想一想：上限含 GST，合计含 GST 吗？"
        />
        <div className="cmp rise">
          <div className="cmp-card a"><div><span>只看合计</span><em>不含 GST</em></div><b>{money(BASE.total)}</b></div>
          <div className="cmp-card b"><div><span>预算上限</span><em>含 GST</em></div><b>{money(CAP)}</b></div>
          <p className="cmp-q">这两个数能直接比吗？</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · demo：建出预算表，再改两个单价 ───────────── */

const STEPS: { title: string; code: string; note?: string }[] = [
  { title: "先让它看懂表", code: "17 行、6 列，折扣只在两行", note: "不让它改任何格子" },
  { title: "折后小计和合计", code: `G2 =D2*E2*(1-F2/100)\n合计 =SUM(G2:G18) → ${money(BASE.total)}` },
  { title: "加 GST 和上限", code: `GST ${money(BASE.gst)}　含 GST ${money(BASE.gross)}\n超出 ${money(BASE.diff)}` },
  { title: "按类别汇总", code: "=SUMIF(C2:C18,\"场地\",G2:G18)\n六类合计 对得上" },
  { title: "改两个单价", code: `抽奖礼品 400→200，交通与搬运 260→200\n含 GST 总额 ${money(CUT.gross)}，低于上限 ${money(Math.abs(CUT.diff))}` }
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  const shown = stage >= 3 ? CUT : BASE;
  return (
    <Frame slideId="demo" eyebrow="老师做一遍" title="建出预算表，再改两个单价" compact>
      <div className="demo-row">
        <BudgetCard data={shown} compact changed={stage >= 3} />
        <div className="formulas">
          {STEPS.map((s, i) => {
            const at = Math.max(0, i - 1);
            return (
              <div key={s.title} className={`fcard ${show(stage, at)}`}>
                <h4>{i + 1} · {s.title}</h4>
                <code>{s.code.split("\n").map((t) => <span key={t}>{t}<br /></span>)}</code>
                {s.note && <p>{s.note}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · practice ───────────── */

const CHECKS = [
  { id: "formula", text: "G 列和合计都是公式：点开格子，公式栏里是等号开头" },
  { id: "tax", text: "用含 GST 总额和上限比，比之前问清了“含不含税”" },
  { id: "match", text: "六个类别加起来等于合计，显示“对得上”" },
  { id: "change", text: "自己改了单价，总数跟着变，没有手改合计" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("budget-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="建出自己的预算表" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>先问：这张表几行几列，每列什么意思；先别让它改格子</li>
            <li>按顺序发右边三段，每一步都点开格子看公式栏</li>
            <li>最后让它给两个压价办法，你自己改格子</li>
          </ol>
          <TaskChecklist practiceId="budget-check" checks={CHECKS} />
          <p className="save-tip">没有加载项：把表粘到网页版，让它说每格写什么，你自己输入；或上传 CSV，让它生成带公式的文件。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是对照的答案</p>
              <div className="paper">
                <h3>手算和核对</h3>
                <p>晚宴餐 {DINNER.qty} × {DINNER.price} = {money(DINNER.qty * DINNER.price)}，九折后 {money(sub(DINNER))}。合计 {money(BASE.total)}；GST {money(BASE.gst)}；含 GST 总额 {money(BASE.gross)}，超出上限 {money(BASE.diff)}。</p>
              </div>
              <div className="paper">
                <h3>六类加起来</h3>
                <p>{BASE.cats.map((c) => `${c.cat} ${money(c.sum)}`).join(" + ")} = {money(BASE.total)}，等于合计。</p>
              </div>
              <div className="paper">
                <h3>压价之后</h3>
                <p>抽奖礼品 400 改 200，交通与搬运 260 改 200，共减 260。含 GST 总额 {money(CUT.gross)}，低于上限 {money(Math.abs(CUT.diff))}。</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 折后小计和合计" text={ASK_2} compact />
              <CopyBox label="② 加税并比上限" text={ASK_3} compact />
              <CopyBox label="③ 按类别汇总" text={ASK_4} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 8 · verify：三个坑 ───────────── */

const PITS = [
  { was: `用不含税的 ${money(BASE.total)} 比 ${money(CAP)}，以为还剩 ${money(CAP - BASE.total)}`, fix: "上限含 GST，先算含 GST 总额再比；比之前问清含不含税" },
  { was: "结果直接写成数字，没有公式，看起来对", fix: "点开格子看公式栏；改一个单价，总数不动的就是写死的" },
  { was: "把应急备用金当花销直接砍掉凑数", fix: "备用金是预留，先找可有可无的项目，并向阿凯确认" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三个坑，怎么躲" tone="night" compact>
      <div className="pits">
        {PITS.map((p, i) => (
          <article key={p.was} className={`pit-line ${lift(step, i, "flip")}`}>
            <span className="pit-tag">坑 {i + 1}</span>
            <p className="was"><s>{p.was}</s></p>
            <span className="arrow" aria-hidden>→</span>
            <p className="fix">{p.fix}</p>
          </article>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── 9 · wrap ───────────── */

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
          <p className="carry"><b>下次直接用：</b>找一张你自己的表（费用、排班、库存都行），让 Claude 先说清结构，再加一列公式，点开格子检查是不是真公式</p>
        </div>
      </div>
    </Frame>
  );
}

export const slides = [
  <WelcomeSlide key="welcome" />,
  <IdeaSlide key="idea" />,
  <WaysSlide key="ways" />,
  <ReadSlide key="read" />,
  <CheckSlide key="check" />,
  <DemoSlide key="demo" />,
  <PracticeSlide key="practice" />,
  <VerifySlide key="verify" />,
  <WrapSlide key="wrap" />
];
