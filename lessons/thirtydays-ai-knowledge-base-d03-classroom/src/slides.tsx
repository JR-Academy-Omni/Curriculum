import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 3 · 从访客任务写查询清单 (jr-ai-learning ai-knowledge-base "question-bank"). */

const [TABLE, RULE] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "从访客任务写查询清单",
    lead: "分清要查的主题、访客的具体意图和预期出处，再去运行查询。",
    outcomeTitle: "六条调试查询和预期段落编号",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "一段规则，一种访客任务",
    wide: "left",
    left: [{
      kind: "sources",
      items: [
        { id: "BOOK-01", tag: "额度", text: SRC["BOOK-01"], at: 1 },
        { id: "BOOK-02", tag: "取消", text: SRC["BOOK-02"], at: 1 },
        { id: "BOOK-03", tag: "迟到和放位", text: SRC["BOOK-03"], at: 1 }
      ]
    }],
    right: [
      { kind: "card", tone: "case", label: "先去掉共同的“预约”二字", text: "剩下的差别：几天、几次、多久｜自行取消｜保留 10 分钟、释放给候补" },
      { kind: "vs", at: 2, bad: ["手册的说法", "工位释放给候补"], good: ["访客的问法", "工位什么时候放位？"] }
    ]
  },
  method: {
    title: "查询清单怎么写",
    left: [{ kind: "md", label: "空白清单", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "每段写一个访客任务", sub: "额度、取消和迟到各自独立", at: 1 },
        { text: "每条再写一个换说法的版本", sub: "改写保持原来的意图", at: 1 },
        { text: "先读原文，填预期编号", sub: "不依赖当前检索结果", at: 2, flag: true },
        { text: "运行查询，填实际那一列", sub: "多出处和无出处都保留", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-release",
    question: ["访客问：工位什么时候放位？这条问法的预期出处该填哪段？", "A visitor asks: when is my slot released? Which paragraph is the expected source?"],
    options: [
      { label: ["BOOK-01：能约几天、约多久", "BOOK-01: how far ahead and how long"], outcome: "wrong:quota" },
      { label: ["先运行查询，找到哪段填哪段", "Run the query first and copy whatever it finds"], outcome: "wrong:copy-actual" },
      { label: ["BOOK-03：迟到和释放给候补", "BOOK-03: lateness and release to the waitlist"], outcome: "correct" }
    ],
    rightNote: "放位归迟到那段管",
    retryNote: "想一想：哪一段写了释放给候补？",
    side: [{ kind: "sources", items: [{ id: "BOOK-01", text: SRC["BOOK-01"] }, { id: "BOOK-02", text: SRC["BOOK-02"] }, { id: "BOOK-03", text: SRC["BOOK-03"] }] }]
  },
  demo: {
    title: "先写预期，再核对",
    ask: `${PROMPTS[2]}\n\n【附：三段原文】\n【附：我的六条问法和预期编号】`,
    marks: ["BOOK-03 只回答迟到和放位"],
    resultLabel: "核对后的清单",
    result: [{ kind: "md", at: 2, text: TABLE, hot: [2, 3], small: true }]
  },
  practice: {
    id: "query-list",
    task: "先写六条问法和预期编号，再在纸港知识库里逐条查、填实际列，最后连同原文发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "intents", text: "六条问法分成预约额度、取消、迟到三种意图" },
      { id: "rephrase", text: "每条都有一个换说法、意思不变的版本" },
      { id: "expected", text: "预期编号是读原文先写的，没有照检索结果倒填" },
      { id: "actual", text: "运行后填了实际列，多出处、无出处都保留" }
    ],
    copies: [
      { label: "① 空白清单", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 三段原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的查询清单",
    wide: "left",
    left: [{ kind: "md", text: TABLE, hot: [2, 3], hotAt: 1 }],
    right: [{ kind: "card", at: 2, tone: "save", label: "先固定预期，再运行", text: RULE }]
  },
  wrap: { transfer: "对设备手册的培训和材料规则，各写一组直白问法和口语问法。" }
};

export const slides = buildSlides(spec);
