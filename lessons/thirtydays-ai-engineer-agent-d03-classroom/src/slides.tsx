import { buildSlides, type LessonSpec } from "./lesson";
import { CLAUSE_1, CLAUSE_4, CLAUSE_5, CLAUSE_7, CSV_1042, CUSTOMER, ONE_LINE, PASTE_ORDER, PASTE_WRONG, PASTE_WRONG_FULL, RULES_ALL, RULES_KEY, RUN_ONE, RUN_ONE_2, RUN_ONE_4, RUN_TWO, STARTER, TRANSFER } from "./material";

/* Day 3 · 当一回 Agent 的手 (agent-rules.md, qingyou-orders.csv, qingyou-returns-policy.md). */

const cut = (text: string, n: number) => (text.length > n ? `${text.slice(0, n)}…` : text);
/** "我贴错了什么：……" -> label and sentence */
const twoCards = RUN_TWO.split("\n").map((row) => {
  const [head, ...rest] = row.split("：");
  return { label: head, text: rest.join("：") };
});

const spec: LessonSpec = {
  welcome: {
    title: "当一回 Agent 的手",
    lead: "模型只负责想，查订单和查规则的手是程序。今天你来当这双手：AI 说要什么，你去查，再贴回去。",
    orbit: [
      { text: "agent-rules.md", code: true },
      { text: "lookup_order", code: true },
      { text: "search_policy", code: true },
      { text: "QY-1042" },
      { text: "A$76.55" },
      { text: "结束原因" }
    ],
    outcomeTitle: "一份完整的运行记录",
    outcome: [{ kind: "md", small: true, text: RUN_ONE.split("\n").map((row) => cut(row, 34)).join("\n\n") }]
  },
  idea: {
    title: "AI 想，你的手去查",
    left: [{ kind: "code", label: "agent-rules.md 里的规则（第一条消息）", lang: "md", text: RULES_KEY, hot: [1], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: CUSTOMER, sub: "客户 Tom Baker 说的话", at: 0 },
          { text: "AI 只输出一行 JSON：要查哪个工具", sub: "然后停下来等你", at: 1 },
          { text: "你去订单表和规则里找，把结果贴回去", sub: "你就是工具", at: 2, flag: true },
          { text: "信息够了，AI 才回答客户", sub: "最后一行写结束原因", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "你就是工具：照表贴，不凭记忆",
    wide: "left",
    left: [
      {
        kind: "md",
        small: true,
        hot: [0],
        text: ["| 来源 | 内容 |", "| --- | --- |", `| 订单表 | ${CSV_1042} |`, `| 退货规则 7 | ${CLAUSE_7} |`, `| 退货规则 1 | ${CLAUSE_1} |`, `| 退货规则 4 | ${CLAUSE_4} |`, `| 退货规则 5 | ${CLAUSE_5} |`].join("\n")
      }
    ],
    right: [
      {
        kind: "steps",
        items: [
          { text: "订单：逐字段照订单表贴", sub: "86.50，运输中，没有送达日期", at: 0 },
          { text: "规则：把相关条文原样贴回去", sub: "取消、退货、运费、退款，AI 才有依据", at: 1 },
          { text: "钱：自己再算一遍", sub: "86.50 减 9.95，等于 76.55", at: 2, flag: true }
        ]
      }
    ]
  },
  check: {
    id: "check-wrong-result",
    question: ["第二次运行，你故意贴回状态“备货中”，AI 回答：还没发货，可以直接取消。这个错答案的根源在哪？", "In the second run you pasted the status “preparing” on purpose, and the AI says the order can be cancelled. Where does the wrong answer come from?"],
    options: [
      { label: ["AI 的推理出了错", "The AI's reasoning is broken"], outcome: "wrong:model" },
      { label: ["工具给它的结果是错的，它照着错结果推理", "The tool result it was given is wrong, and it reasons from it"], outcome: "correct" },
      { label: ["退货规则写错了", "The returns policy is wrong"], outcome: "wrong:rule" }
    ],
    rightNote: "对：推理没问题，错的是你贴回去的状态，工具错了它也跟着错",
    retryNote: "想一想：订单表里 QY-1042 是什么状态？你贴回去的又是什么？",
    side: [
      { kind: "code", label: "订单表里的 QY-1042", lang: "terminal", text: CSV_1042, hot: [1] },
      { kind: "code", label: "你故意贴回去的", lang: "json", text: PASTE_WRONG, hot: [1] }
    ]
  },
  demo: {
    title: "第一轮：AI 先要订单，你贴回去",
    mode: "chat",
    ask: `客户 Tom Baker 说：\n${CUSTOMER}`,
    marks: ["我不想要了", "能取消吗"],
    resultLabel: "AI 回来的结果",
    result: [
      { kind: "code", at: 1, label: "AI 的第一步：只有一行 JSON", lang: "json", text: RUN_ONE_2, hot: [1], hotAt: 1 },
      { kind: "code", at: 2, label: "你贴回去的：订单表里的 QY-1042", lang: "json", text: PASTE_ORDER },
      { kind: "code", at: 2, label: "AI 接着要：查规则", lang: "json", text: RUN_ONE_4, hot: [1], hotAt: 2 }
    ]
  },
  practice: {
    id: "manual-loop",
    task: "新开对话，先贴规则，再发客户的话；AI 要什么你就查什么、逐字段贴回去，记满 7 条；再开第二个新对话，故意贴一个错状态，看它怎么答。",
    checks: [
      { id: "records", text: "第一次运行 7 条记录齐全，贴回的结果和订单表一致" },
      { id: "money", text: "最后回答有 A$76.55 和结束原因：86.50 减 9.95，自己算过" },
      { id: "wrong-run", text: "第二次用新对话，写明贴错了“备货中”，实际是“运输中”" },
      { id: "one-line", text: "写出一句话：它能答对，靠的不只是模型" }
    ],
    copies: [
      { label: "① 第一条消息：规则整份贴给 AI", text: RULES_ALL, preview: "agent-rules.md：你来当工具，AI 当模型" },
      { label: "② 第二条消息：客户的话", text: CUSTOMER },
      { label: "③ 第二次运行：故意贴错的结果", text: PASTE_WRONG_FULL, preview: PASTE_WRONG },
      { label: "④ 作业单", text: STARTER, preview: "第一次运行 · 第二次运行 · 一句话" }
    ],
    finished: [
      { kind: "md", small: true, text: RUN_ONE.split("\n").map((row) => cut(row, 60)).join("\n\n") },
      { kind: "md", small: true, text: ONE_LINE }
    ]
  },
  verify: {
    title: "第二次运行：错的是你贴回去的状态",
    compact: true,
    left: [
      {
        kind: "vs",
        goodAt: 1,
        bad: ["你贴回去的", "状态：备货中", "AI 据此回答：可以直接取消，全额退款 A$86.50"],
        good: ["订单表里的", "状态：运输中，没有送达日期", "第 7 条：运输中的订单不能取消，送达后按退货处理"]
      }
    ],
    right: twoCards.map((card, i) => ({ kind: "card" as const, at: i, label: card.label, text: card.text, tone: i === 2 ? ("case" as const) : ("doc" as const) }))
  },
  wrap: { transfer: TRANSFER }
};

export const slides = buildSlides(spec);
