import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 22 · 运行校验并按错误类型记录 (jr-ai-learning ai-knowledge-base "check-retrieval"). */

const [BASE, TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);
const SUMMARY = NOTE.split("。").slice(0, 2).join("。") + "。";
const NEXT = NOTE.split("。").slice(2).join("。");

const spec: LessonSpec = {
  welcome: {
    title: "运行校验并按错误类型记录",
    lead: "分清漏出处、多出处、错版本和应拒未拒。",
    outcomeTitle: "一份记下预期、实际和错误类型的校验表",
    outcome: [{ kind: "md", text: TABLE, small: true, hot: [2] }]
  },
  idea: {
    title: "四种错，分开叫名字",
    wide: "left",
    left: [
      { kind: "md", label: "第 21 天的验收清单", text: INTRO, small: true },
      { kind: "chips", at: 1, label: "失败类型", items: ["漏出处", "多出处", "错版本", "应拒未拒"] }
    ],
    right: [{
      kind: "sources", at: 1,
      items: [
        { id: "BOOK-02", text: SRC["BOOK-02"] },
        { id: "BOOK-OLD-02", text: SRC["BOOK-OLD-02"], flag: "old" },
        { id: "VISIT-01", text: SRC["VISIT-01"] }
      ]
    }]
  },
  method: {
    title: "校验报告怎么写",
    left: [{ kind: "md", label: "空白校验报告", text: STARTER, small: true }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "点运行校验，单独抄内置结果", sub: "内置与自定义分开", at: 1 },
        { text: "在查询校验添加五条问法", sub: "停车勾部分有依据，价格留空", at: 1 },
        { text: "运行自定义校验，逐条打开编号", sub: "不能只看第一条引用", at: 2, flag: true },
        { text: "给失败分类并记后续修正", sub: "没出现历史编号，不记错版本", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-type",
    question: ["第三条预期 BOOK-02，实际返回 BOOK-02 和 VISIT-01。算什么？", "Query 3 expects BOOK-02 but returns BOOK-02 and VISIT-01. What is it?"],
    options: [
      { label: ["通过：正确那段在", "Pass: the right paragraph is there"], outcome: "wrong:pass" },
      { label: ["错版本", "Wrong version"], outcome: "wrong:version" },
      { label: ["多出处：多返了 VISIT-01", "Extra source: VISIT-01 is extra"], outcome: "correct" }
    ],
    rightNote: "比的是编号集合",
    retryNote: "想一想：预期几段，实际几段？",
    side: [
      { kind: "card", tone: "case", label: "第三条", text: "Can I call off my reservation with three hours left?" },
      { kind: "chips", items: ["预期 BOOK-02", "实际 BOOK-02, VISIT-01"] }
    ]
  },
  demo: {
    title: "逐条比编号集合",
    ask: `${PROMPTS[2]}\n\n【附：五条问法和预期】\n【附：自定义校验的实际结果】`,
    marks: ["不能只看第一条引用是否正确"],
    resultLabel: "自定义 4/5",
    result: [{ kind: "md", at: 2, text: TABLE, small: true, hot: [2] }]
  },
  practice: {
    id: "check-report",
    task: "在纸港知识库先跑内置校验，再加五条问法跑自定义校验，照空白报告记录，最后发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "split", text: "内置和自定义通过数分开记" },
      { id: "extra", text: "第三条记为多出处：多返 VISIT-01" },
      { id: "partial", text: "停车合问保留 VISIT-01 和部分有依据标志" },
      { id: "keep", text: "失败先保留，没记成错版本，修法先另存版本" }
    ],
    copies: [
      { label: "① 空白校验报告", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 验收清单和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: TABLE, small: true }]
  },
  verify: {
    title: "做好的校验表",
    wide: "left",
    left: [{ kind: "md", text: TABLE, small: true, hot: [2] }],
    right: [
      { kind: "card", tone: "doc", label: "运行版本", text: BASE },
      { kind: "note", at: 1, text: SUMMARY },
      { kind: "card", at: 1, tone: "save", label: "下一步", text: NEXT }
    ]
  },
  wrap: { transfer: "分别用两种语言测试一条同义查询，确认评价依据是出处一致。" }
};

export const slides = buildSlides(spec);
