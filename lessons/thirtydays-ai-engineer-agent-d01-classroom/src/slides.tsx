import { buildSlides, type LessonSpec } from "./lesson";
import { DAYS, LOG_1, LOG_2_CALL, LOG_3_RESULT, LOG_4, LOG_5, LOG_6, LOG_2, LOG_3, ASK_CHECK, ASK_CHECK_SHOWN, ASK_KINDS, REFERENCE, STARTER, STEP4_FULL, TABLE, THREE, TRANSFER } from "./material";

/* Day 1 · 读懂一次 Agent 运行记录 (qingyou-run-log.md, qingyou-returns-policy.md). */

/** "1. 它为什么要查订单：……" -> label and sentence. */
const threeCards = THREE.split("\n").map((row) => {
  const [head, ...rest] = row.replace(/^\d\.\s*/, "").split("：");
  return { label: head, text: rest.join("：") };
});

const spec: LessonSpec = {
  welcome: {
    title: "读懂一次 Agent 运行记录",
    lead: "Agent 听起来很玄，其实就是一段能看清每一步的记录。今天不写代码，把青柚家居客服的一次真实运行逐步标出来。",
    orbit: [
      { text: "收到问题" },
      { text: "模型决定调工具" },
      { text: "工具返回" },
      { text: "模型回答" },
      { text: "end_turn", code: true },
      { text: "lookup_order", code: true }
    ],
    outcomeTitle: "一份标好每一步的运行记录",
    outcome: [{ kind: "md", text: TABLE, small: true }]
  },
  idea: {
    title: "一次运行，只有四种东西轮着出现",
    left: [
      { kind: "note", at: 0, text: "陈小姐问：床品洗一次就起球，能退吗？订单号 QY-1041" },
      { kind: "code", at: 1, label: "第 2 步：模型写的", lang: "json", text: LOG_2_CALL, hot: [1], hotAt: 1 },
      { kind: "code", at: 2, label: "第 3 步：程序交回来的", lang: "json", text: LOG_3_RESULT, hot: [1], hotAt: 2 }
    ],
    right: [
      {
        kind: "steps",
        items: [
          { text: "客户来信", sub: "标成：收到问题", at: 0 },
          { text: "模型写出一行带 name 和 input 的 JSON", sub: "标成：模型决定调工具", at: 1 },
          { text: "程序运行工具，把结果交回来", sub: "标成：工具返回", at: 2 },
          { text: "模型这一轮没有再要工具，直接说话", sub: "标成：模型回答，停止原因 end_turn", at: 2, flag: true }
        ]
      }
    ]
  },
  method: {
    title: "六步逐个标名字，再自己数一遍天数",
    wide: "left",
    left: [
      { kind: "md", small: true, hot: [3], text: ["| 步骤 | 这一步写的是（开头） |", "| --- | --- |", ...[LOG_1, LOG_2, LOG_3, LOG_4, LOG_5, LOG_6].map((text, i) => `| ${i + 1} | ${text} |`)].join("\n") }
    ],
    right: [
      {
        kind: "vs",
        at: 1,
        goodAt: 2,
        bad: ["常见错法", "把下单日期 11 月 28 日当成起点", "规则写的是从送达日期算起"],
        good: ["对的算法", "12 月 2 日送达，到 12 月 15 日，13 天", "第 1 条：送达后 30 天内，13 天在期限内"]
      }
    ]
  },
  check: {
    id: "check-step-4",
    question: ["第 4 步，模型说“订单已送达，我再看一下规则”，后面还带着一段 JSON。这一步该标成什么？", "In step 4 the model says it will check the rules, then writes a JSON object with name and input. What is this step?"],
    options: [
      { label: ["模型回答", "Model answer"], outcome: "wrong:answer" },
      { label: ["模型决定调工具", "Model decides to call a tool"], outcome: "correct" },
      { label: ["工具返回", "Tool result"], outcome: "wrong:tool" }
    ],
    rightNote: "对：这一步带着工具调用，模型是在要信息，还没回答客户",
    retryNote: "想一想：这一步里写 JSON 的是谁？它是在回答，还是在要什么？",
    side: [{ kind: "code", label: "运行记录第 4 步", lang: "md", text: STEP4_FULL, hot: [4] }]
  },
  demo: {
    title: "把你的标注发给 AI，请它当检查员",
    mode: "chat",
    ask: ASK_CHECK_SHOWN,
    marks: ["只指出标错的", "并说明理由", "不要重写整份记录"],
    resultLabel: "AI 回来后，对照这张标准表看",
    result: [
      { kind: "md", at: 1, label: "标准标注（作业参考）", text: TABLE, hot: [1, 3], hotAt: 1, small: true },
      { kind: "note", at: 2, tone: "ask", text: "AI 和你标得不一样：回运行记录找原文，别直接照它改。" }
    ]
  },
  practice: {
    id: "run-log",
    task: "先自己给 6 步标名字，再把运行记录连同你的标注发给 AI 检查；自己数天数；最后写三句话，每句都要指到具体哪一步。",
    checks: [
      { id: "labels", text: "表里 6 行都标了：模型决定调工具 2 次，工具返回 2 次" },
      { id: "stop", text: "指出第 6 步没有再要工具，停止原因是 end_turn" },
      { id: "days", text: "自己算出 13 天，对上第 1 条的 30 天内" },
      { id: "three", text: "三句话各答一个问题，都能指到记录里的某一步" }
    ],
    copies: [
      { label: "① 请 AI 检查你的标注（连运行记录一起）", text: ASK_CHECK, preview: ASK_CHECK_SHOWN.split("\n")[0] },
      { label: "② 请 AI 讲三种东西的区别", text: ASK_KINDS, preview: ASK_KINDS.split("\n")[0] },
      { label: "③ 作业单", text: STARTER, preview: "逐步标注 · 我核对的天数 · 三句话" }
    ],
    finished: [{ kind: "md", text: TABLE, small: true }, { kind: "md", text: DAYS, small: true }]
  },
  verify: {
    title: "核对：13 天、第 1 条、三句话",
    compact: true,
    wide: "left",
    left: [
      { kind: "md", label: "我核对的天数", text: DAYS },
      { kind: "note", at: 0, text: "期限从送达日期算，不从下单日期算。" }
    ],
    right: threeCards.map((card, i) => ({ kind: "card" as const, at: i, label: card.label, text: card.text, tone: i === 2 ? ("case" as const) : ("doc" as const) }))
  },
  wrap: { transfer: TRANSFER }
};

export const slides = buildSlides(spec);
