import narration from "../narration/script.json";
import CoverScene from "./components/CoverScene";
import { ChoiceQuestion, CopyBox, DAY_LABEL, Frame, TaskChecklist, inLang, lift, show, usePractice } from "./kit";
import { useStep } from "./lessonContext";

/* ───────────── today's material (Day 11 lesson text: signup-raw.csv, the four lines, the test log) ───────────── */

/** The 12 raw signups of signup-raw.csv: no., name, people, meal, note. */
const ROWS: { no: number; name: string; n: number; meal: string; note: string }[] = [
  { no: 1, name: "陈国强会长", n: 2, meal: "普通", note: "" },
  { no: 2, name: "林美玲", n: 1, meal: "素食", note: "" },
  { no: 3, name: "黄建业", n: 3, meal: "普通", note: "带两位家属" },
  { no: 4, name: "张伟明", n: 2, meal: "普通", note: "" },
  { no: 5, name: "吴秀英", n: 1, meal: "普通", note: "" },
  { no: 6, name: "周家豪", n: 4, meal: "普通", note: "" },
  { no: 7, name: "郑雅婷", n: 2, meal: "素食", note: "" },
  { no: 8, name: "张伟明", n: 2, meal: "素食", note: "更正：改成素食" },
  { no: 9, name: "何文杰", n: 1, meal: "海鲜过敏", note: "不吃海鲜" },
  { no: 10, name: "梁淑芬", n: 2, meal: "普通", note: "" },
  { no: 11, name: "刘志远", n: 3, meal: "素食", note: "" },
  { no: 12, name: "冯嘉仪", n: 1, meal: "普通", note: "" }
];
const SEATS = 160;

/** What the tool does with the rows. `onceEach` keeps only the last row of a name (the rule of the lesson). */
function tally(onceEach: boolean) {
  const kept = onceEach ? [...new Map(ROWS.map((row) => [row.name, row])).values()] : ROWS;
  const count = (test: (row: (typeof ROWS)[number]) => boolean) => kept.filter(test).reduce((sum, row) => sum + row.n, 0);
  const people = (test: (row: (typeof ROWS)[number]) => boolean) => kept.filter(test);
  const regular = (row: (typeof ROWS)[number]) => row.meal === "普通";
  const veg = (row: (typeof ROWS)[number]) => row.meal === "素食";
  const care = (row: (typeof ROWS)[number]) => !regular(row) && !veg(row);
  const total = count(() => true);
  return { total, regular: count(regular), veg: count(veg), care: count(care), short: SEATS - total, regularList: people(regular), vegList: people(veg), careList: people(care) };
}
const FIRST = tally(false);
const FIXED = tally(true);

const FOUR_LINES: { label: string; text: string }[] = [
  { label: "谁用", text: "我和项目经理" },
  { label: "输入", text: "会员发来的报名行，整段粘贴：序号、姓名、人数、餐食、备注" },
  { label: "输出", text: "总人数、普通餐和素食份数、需要特别注意的人，离 160 座还差多少" },
  { label: "规则", text: "同一个人报两次，只算最后一次" }
];

const ASK_1 = "我想做一个年会报名统计的小工具。使用者是我和项目经理。输入：会员发来的报名行，整段粘贴，每行有序号、姓名、人数、餐食、备注。输出：总人数、普通餐和素食份数、需要特别注意的人，以及离 160 个座位还差多少人。规则：同一个人报两次只算最后一次。先别做，用你自己的话把输入、输出、规则复述一遍；有不清楚的地方先问我。";
const ASK_2 = "复述得对，开始做。做成一个 Artifact：页面上有一个大文本框用来粘贴报名数据，一个“统计”按钮，点了以后显示总人数、普通餐份数、素食份数、需要特别注意的人名单，以及目标人数（默认 160）和还差多少人。页面干净一点，字大一点。";
const ASK_3 = "再加一个功能：统计后，把名单按普通餐、素食、需特别注意三组列出来，每个人显示姓名和人数。其他功能别动。";

/** The tool as it looks at each point of the demo. */
type ToolState = "empty" | "first" | "fixed" | "full";

function Tile({ label, value, tone }: { label: string; value: number | string; tone: string }) {
  return <div className={`tile ${tone}`}><span>{label}</span><b>{value}</b></div>;
}

function Group({ title, list, unit }: { title: string; list: { name: string; n: number }[]; unit: string }) {
  return (
    <div className="group">
      <h4>{title}<span>{unit}</span></h4>
      <ul>{list.map((row) => <li key={row.name}>{row.name}<i>{row.n} 人</i></li>)}</ul>
    </div>
  );
}

function ToolCard({ state, compact }: { state: ToolState; compact?: boolean }) {
  const data = state === "first" ? FIRST : FIXED;
  const filled = state !== "empty";
  return (
    <div className={`tool ${compact ? "compact" : ""}`}>
      <div className="tool-head"><b>年会报名统计</b><span>目标 {SEATS} 人</span></div>
      <div className="tool-paste">{filled ? `已粘贴 ${ROWS.length} 行报名数据` : "把报名数据整段粘贴在这里"}<em>统计</em></div>
      {filled && (
        <>
          <div className="tiles">
            <Tile label="总人数" value={data.total} tone="sky" />
            <Tile label="普通餐" value={data.regular} tone="sun" />
            <Tile label="素食" value={data.veg} tone="mint" />
            <Tile label="需注意" value={data.care} tone="rose" />
          </div>
          {state !== "first" && <p className="tool-goal">还差 <b>{data.short}</b> 人坐满</p>}
        </>
      )}
      {state === "full" && (
        <div className="groups">
          <Group title="普通餐" list={data.regularList} unit={`${data.regular} 人`} />
          <Group title="素食" list={data.vegList} unit={`${data.veg} 人`} />
          <Group title="需特别注意" list={data.careList} unit="海鲜过敏" />
        </div>
      )}
    </div>
  );
}

/* ───────────── 1 · welcome ───────────── */

const ORBIT = [
  { text: "报名统计器" },
  { text: "一个人只算一次" },
  { text: "手算核对" },
  { text: "不写代码" },
  { text: "同事能用" },
  { text: "Artifacts", code: true }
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
          <div className={`cover-result tool-result float ${step >= 1 ? "lit" : ""}`}><ToolCard state="full" /></div>
        </CoverScene>
      }
    >
      <div className="cover-copy">
        <h1 className="hero-title cover-in">不写代码<br />做个小工具</h1>
        <p className="lead cover-in">粘贴报名数据，点一下，总人数、素食份数、过敏提醒都出来。</p>
        <ul className="meta-chips cover-in">
          <li>约 {narration.durationMin} 分钟</li>
          <li>1 次课堂提问</li>
          <li>动手做 1 次</li>
        </ul>
        <div className={`need-card ${lift(step, 2)}`}>
          <span className="task-label">今天要准备</span>
          <p><b>Claude</b>网页版或 App，已登录</p>
          <p><b>两份资料</b>三个工具点子、报名原始数据</p>
        </div>
        <div className="cover-result-phone"><ToolCard state="full" compact /></div>
      </div>
    </Frame>
  );
}

/* ───────────── 2 · idea：先写四句话，再做成 Artifact ───────────── */

function IdeaSlide() {
  const step = useStep("idea");
  return (
    <Frame slideId="idea" eyebrow="讲解" title="先写四句话，再让它做">
      <div className="four">
        {FOUR_LINES.map((line, i) => (
          <article key={line.label} className={`four-card ${i < 2 ? lift(step, 0, "flip") : lift(step, 1, "flip")}`}>
            <span className="four-no">{i + 1}</span>
            <h3>{line.label}</h3>
            <p>{line.text}</p>
          </article>
        ))}
      </div>
      <div className={`flow ${show(step, 2)}`}>
        <span className="flow-step">四句话，让它复述</span>
        <i aria-hidden>→</i>
        <span className="flow-step on">Artifact：对话旁边一个能点的小页面</span>
        <i aria-hidden>→</i>
        <span className="flow-step">同事打开就能用</span>
      </div>
      <p className={`idea-foot ${show(step, 2)}`}>
        <b>没有这个功能？</b>
        <span>让它写成单文件网页，存下来用浏览器打开，一样能点</span>
      </p>
    </Frame>
  );
}

/* ───────────── 3 · read：12 条报名，先自己手算（表格） ───────────── */

function ReadSlide() {
  const step = useStep("read");
  return (
    <Frame slideId="read" eyebrow="讲解" title="12 条报名，先自己手算" compact>
      <div className="calc-row">
        <table className="signup-table">
          <thead><tr><th>序号</th><th>姓名</th><th>人数</th><th>餐食</th><th>备注</th></tr></thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.no} className={row.name === "张伟明" && step >= 1 ? "dup" : ""}>
                <td>{row.no}</td><td>{row.name}</td><td>{row.n}</td><td>{row.meal}</td><td>{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="calc-col">
          <p className={`calc-rule ${show(step, 1)}`}><b>同一个人</b>只算最后一条：第 8 条是更正，张伟明算 2 人，素食</p>
          <div className={`answer ${lift(step, 2, "flip")}`}>
            <span className="task-label">你手算的标准答案</span>
            <ul>
              <li><span>总人数</span><b>{FIXED.total}</b></li>
              <li><span>普通餐</span><b>{FIXED.regular}</b></li>
              <li><span>素食</span><b>{FIXED.veg}</b></li>
              <li><span>海鲜过敏</span><b>{FIXED.care}</b></li>
              <li><span>离 {SEATS} 座还差</span><b>{FIXED.short}</b></li>
            </ul>
          </div>
          <p className={`where-ext ${show(step, 2)}`}><b>对不上</b>先怀疑工具，不是你</p>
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
          practiceId="which-wrong"
          question={inLang(
            "你手算是 22 人，工具显示 24 人。最先该怀疑什么？",
            "You counted 22 people by hand; the tool shows 24. What should you suspect first?"
          )}
          options={[
            { label: inLang("我手算错了，工具的 24 是对的", "My hand count; the tool's 24 is right"), outcome: "wrong:trust-tool" },
            { label: inLang("工具：它是不是把张伟明报的两次都算了", "The tool: did it count Zhang Weiming's two entries both"), outcome: "correct" },
            { label: inLang("报名数据：请会员重新报名", "The data: ask members to sign up again"), outcome: "wrong:redo" }
          ]}
          rightNote="对：多出来的 2 人，是张伟明被算了两次"
          retryNote="想一想：24 比 22 多出来的 2 人是谁？"
        />
        <div className="versus rise">
          <div className="vs-box you"><span>你手算</span><b>{FIXED.total}</b><i>人</i></div>
          <span className="vs-mark" aria-hidden>≠</span>
          <div className="vs-box tool"><span>工具显示</span><b>{FIRST.total}</b><i>人</i></div>
          <p className="art-caption">差了 {FIRST.total - FIXED.total} 人</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 5 · demo：做出报名统计器，用测试记录核对 ───────────── */

const LOG: { test: string; show: string; ok: boolean; note: string }[] = [
  { test: "12 条数据，重复没去掉", show: `${FIRST.total} 人，普通餐 ${FIRST.regular}，素食 ${FIRST.veg}`, ok: false, note: "张伟明被算了两次" },
  { test: "12 条数据（改后）", show: `${FIXED.total} 人，普通 ${FIXED.regular}，素食 ${FIXED.veg}，过敏 ${FIXED.care}，还差 ${FIXED.short}`, ok: true, note: "对" },
  { test: "空白框点按钮", show: "提示“请先粘贴报名数据”", ok: true, note: "对" },
  { test: "乱写一行“你好”", show: "跳过这行，提示 1 行读不出", ok: true, note: "对" }
];

function DemoSlide() {
  const step = useStep("demo");
  const stage = Number.isFinite(step) ? step : 3;
  const state: ToolState = stage <= 0 ? "empty" : stage === 1 ? "first" : stage === 2 ? "fixed" : "full";
  const rowAt = [1, 2, 3, 3];
  return (
    <Frame slideId="demo" eyebrow="老师做一遍" title="做出报名统计器，再用测试记录核对" compact>
      <div className="demo-row">
        <ToolCard state={state} />
        <div className="log-col">
          <table className="log">
            <thead><tr><th>测试</th><th>工具显示</th><th>对不对</th></tr></thead>
            <tbody>
              {LOG.map((row, i) => (
                <tr key={row.test} className={`${stage >= rowAt[i] ? "on" : "off"} ${row.ok ? "ok" : "bad"}`}>
                  <td>{row.test}</td><td>{row.show}</td><td><span>{row.ok ? "对" : "不对"}</span><em>{row.ok ? "" : row.note}</em></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={`fix-line ${show(stage, 2)}`}><b>改一句</b>同名以最后一条为准</p>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 6 · practice ───────────── */

const CHECKS = [
  { id: "four", text: "你用四句话写清了谁用、输入、输出、规则，Claude 复述对了" },
  { id: "total", text: "统计器显示的数字和标准答案一致；不一致，就让它改到一致" },
  { id: "three", text: "测了三种：正常的、有重复的、空白或乱写的，页面都没崩" },
  { id: "share", text: "给同事写了一句话说明；名单只在公司内部用" }
] as const;

function PracticeSlide() {
  const { revealed, outcome } = usePractice("tool-check");
  const showFinished = revealed && outcome !== "correct";
  return (
    <Frame slideId="practice" eyebrow="你来做" title="做一个报名统计器" compact>
      <div className="practice">
        <div className="stack">
          <ol className="try-steps">
            <li>在自己的 Claude 里发 ①②③ 做出统计器，粘 12 行，再测三种输入</li>
            <li>动手区：第一条消息已贴好四句话和 12 行，填上统计器显示的数字和测试结果再发</li>
            <li>它复述、出标准答案、逐项对一遍，再写一句给同事的说明</li>
          </ol>
          <TaskChecklist practiceId="tool-check" checks={CHECKS} />
          <p className="save-tip">12 行在 signup-raw.csv 里。练习只用练习数据，别放真实客人的名字。</p>
        </div>
        <div className="stack">
          {showFinished ? (
            <div className="finished">
              <p className="verdict right">这是手算的答案、测试记录和给同事的一句话</p>
              <div className="paper">
                <h3>手算的标准答案</h3>
                <p>总人数 {FIXED.total}；普通餐 {FIXED.regular}，素食 {FIXED.veg}，海鲜过敏 {FIXED.care}（何文杰）；张伟明算 2 人，素食；离 160 座还差 {FIXED.short}。</p>
              </div>
              <div className="paper">
                <h3>测试记录</h3>
                <ol className="mini-list">
                  {LOG.map((row) => <li key={row.test}>{row.test}：{row.show}，{row.ok ? "对" : `不对（${row.note}）`}</li>)}
                </ol>
              </div>
              <div className="paper">
                <h3>发给同事的一句话</h3>
                <p>把会员发来的报名整段粘进去，点“统计”就出总人数、素食份数和过敏提醒；同一个人报两次只算最后一次。名单里的人名先别发到外面，只在公司内部用。</p>
              </div>
            </div>
          ) : (
            <>
              <CopyBox label="① 先发这一段，让它复述" text={ASK_1} compact />
              <CopyBox label="② 复述对了，发这一段" text={ASK_2} compact />
              <CopyBox label="③ 12 行对了，再加分组名单" text={ASK_3} compact />
            </>
          )}
        </div>
      </div>
    </Frame>
  );
}

/* ───────────── 7 · verify：三种测试，两个坑 ───────────── */

const TESTS = [
  { tag: "正常的", what: "12 行整段粘贴", result: `总共 ${FIXED.total} 人` },
  { tag: "有重复的", what: "张伟明报了两次", result: "只算最后一次：2 人，素食" },
  { tag: "空白或乱写的", what: "清空点统计；粘一行“你好”", result: "有提示，页面不崩" }
];

function VerifySlide() {
  const step = useStep("verify");
  return (
    <Frame slideId="verify" eyebrow="讲解 · 核对" title="三种测试，两个坑" tone="night" compact>
      <div className="tests">
        {TESTS.map((test, i) => (
          <article key={test.tag} className={`test-card ${lift(step, 0, "flip")}`}>
            <span className="test-tag">测试 {i + 1} · {test.tag}</span>
            <p className="test-what">{test.what}</p>
            <span className="test-arrow" aria-hidden>↓</span>
            <p className="test-result">{test.result}</p>
          </article>
        ))}
      </div>
      <p className={`where-ext ${show(step, 1)}`}><b>坑 1</b>总数不手算就信了：先算出 {FIXED.total}，再看工具显示几个，对不上先怀疑工具</p>
      <p className={`where-ext ${show(step, 2)}`}><b>坑 2</b>公开链接任何人都能打开：真实客人的名单不放进去，只在公司内部用</p>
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
          <p className="carry"><b>下次直接用：</b>想想组里每周都在手工数的东西（报名、请假、领用），先写清输入、输出、规则，再让 Claude 做成小工具</p>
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
