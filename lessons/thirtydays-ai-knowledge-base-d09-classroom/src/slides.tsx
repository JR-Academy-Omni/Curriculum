import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 9 · 处理互相冲突的新旧规则 (jr-ai-learning ai-knowledge-base "superseded-rules"). */

const [TABLE, CHECK] = REFERENCE.split("\n\n").slice(1);
const STATUS = "| 资料 | 编号 | 版本 | 状态 | 用途 |\n| --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | 预约、取消、迟到 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | 仅核查旧规则 |";

const spec: LessonSpec = {
  welcome: {
    title: "处理互相冲突的新旧规则",
    lead: "用版本状态判断当前答案，同时让历史规则还能查到。",
    outcomeTitle: "一份取消预约冲突记录",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "两个数字打架，先看状态",
    left: [{
      kind: "sources",
      items: [
        { id: "BOOK-02", tag: "2 小时", text: SRC["BOOK-02"] },
        { id: "BOOK-OLD-02", tag: "24 小时", text: SRC["BOOK-OLD-02"] }
      ]
    }],
    right: [
      { kind: "md", at: 1, label: "资料登记表", text: STATUS, hot: [0], hotAt: 1 },
      { kind: "note", at: 1, text: "BOOK-OLD-02 第二句：2.1 版生效后，以 2.1 版为准" }
    ]
  },
  method: {
    title: "冲突记录怎么写",
    left: [{ kind: "md", label: "空白冲突表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "对照两段的数字", sub: "记录各自段落编号", at: 1 },
        { text: "查登记表里的状态", sub: "旧版条款有替代说明", at: 1 },
        { text: "输入取消查询，再点引文", sub: "24 小时不进入当前结果", at: 2, flag: true },
        { text: "把判断写进冲突表", sub: "历史原文仍可查", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-conflict",
    question: ["访客问怎么取消预约，当前答复该怎么写？", "A visitor asks how to cancel a booking. What should the current answer say?"],
    options: [
      { label: ["两个都写：提前 2 小时或 24 小时", "Give both: 2 hours or 24 hours ahead"], outcome: "wrong:both" },
      { label: ["只写 2 小时：不足 2 小时联系服务台", "Only the 2-hour rule, with the service desk for less"], outcome: "correct" },
      { label: ["只写 2 小时；剩 1 小时就没办法了", "Only 2 hours; with one hour left nothing can be done"], outcome: "wrong:no-action" }
    ],
    rightNote: "只用现行，给出下一步",
    retryNote: "想一想：哪一版是现行？不足 2 小时怎么办？",
    side: [{ kind: "md", text: STATUS }]
  },
  demo: {
    title: "查一次取消，点开引文",
    ask: `${PROMPTS[2]}\n\n【附：资料登记表和两段原文】\n【附：我的查询结果】`,
    marks: ["BOOK-02 是唯一现行出处", "24 小时不进入当前结果"],
    resultLabel: "取消查询的出处",
    result: [{
      kind: "sources", at: 2,
      items: [
        { id: "BOOK-02", tag: "当前结果", text: SRC["BOOK-02"], flag: "key" },
        { id: "BOOK-OLD-02", tag: "历史资料 · 手动打开", text: SRC["BOOK-OLD-02"], flag: "old" }
      ]
    }]
  },
  practice: {
    id: "conflict-record",
    task: "在纸港知识库查一次取消预约，照空白表写冲突记录，再连同资料发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "numbers", text: "两段并排，2 小时和 24 小时各写了自己的编号" },
      { id: "status", text: "按登记表写状态：2.1 现行，1.6 历史" },
      { id: "current", text: "当前答复只用 2 小时，并保留不足时联系服务台" },
      { id: "history", text: "历史那行保留，用途限定为仅核查历史" }
    ],
    copies: [
      { label: "① 空白冲突表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 资料", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的冲突记录",
    left: [
      { kind: "md", text: TABLE },
      { kind: "note", at: 1, text: CHECK }
    ]
  },
  wrap: { transfer: "新增一份没有生效日期的备忘录，写明在确认前如何保持原规则。" }
};

export const slides = buildSlides(spec);
