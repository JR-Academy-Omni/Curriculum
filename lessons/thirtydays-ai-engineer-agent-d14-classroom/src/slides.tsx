import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_READ, COMMANDS, NOTE_4, NOTE_4_FIX, REFERENCE, RUN_100, RUN_4, RUN_4_FIX_FULL, STARTER, TRIM_FIXED, TRIM_ORIG, TURNS_100, TURNS_4, TURNS_4_FIX } from "./material";

const last = (s: string) => s.split("\n")[3];
const COVER = [
  "$ MAX_MESSAGES=100 node show-trim.js …",
  last(TURNS_100),
  "$ MAX_MESSAGES=4 node show-trim.js …",
  last(TURNS_4),
  "$ MAX_MESSAGES=4 node show-trim.js …",
  last(TURNS_4_FIX)
].join("\n");
const FIXED_BODY = TRIM_FIXED.split("\n").slice(8, 17).join("\n");

/* Day 14 · 对话太长时决定留什么 (qingyou-agent: trim.js, show-trim.js). */

const spec: LessonSpec = {
  welcome: {
    title: "对话太长时决定留什么",
    lead: "昨天的记忆有个代价：每多一轮，每句话的输入就更长。今天读 trim.js，看它省了多少，再改掉它的一个毛病。",
    orbit: [
      { text: "trim.js", code: true },
      { text: "MAX_MESSAGES", code: true },
      { text: "show-trim.js", code: true },
      { text: "裁剪" },
      { text: "备注" },
      { text: "QY-1045" }
    ],
    outcomeTitle: "裁剪前后的对比",
    outcome: [{ kind: "code", lang: "terminal", text: COVER, hot: [6] }]
  },
  idea: {
    title: "超过上限才动手，只在客户的话处切",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "trim.js", lang: "js", text: TRIM_ORIG, hot: [9, 12], hotAt: 1 }],
    right: [
      { kind: "note", text: "规矩（system prompt）单独传，不在这个对话数组里，裁剪碰不到它。" },
      {
        kind: "steps",
        items: [
          { text: "条数超过 MAX_MESSAGES 才裁剪", sub: "第 9 行，默认 12", at: 1 },
          { text: "从第 12 行的 cut 切，只在客户的话开头", sub: "工具调用和它的结果不会被拆开", at: 1 },
          { text: "被丢的话里的订单号，收进一条备注", sub: "第 14–15 行", at: 2, flag: true },
          { text: "再跟一条 assistant 的确认", sub: "第 16 行，消息角色交替", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "同样四句话，上限 100 和 4 各跑一次",
    left: [{ kind: "code", label: "MAX_MESSAGES=100：不裁剪", lang: "terminal", text: RUN_100, hot: [5], hotAt: 1 }],
    right: [
      { kind: "code", at: 1, label: "MAX_MESSAGES=4：裁剪", lang: "terminal", text: RUN_4, hot: [3, 5], hotAt: 2 },
      { kind: "note", at: 2, tone: "ask", text: "第 4 句输入 2503 降到 1367；可第 2 句反而从 1572 涨到 1662，备注白占了地方。" }
    ]
  },
  check: {
    id: "check-trim-bug",
    question: ["裁剪后，第 4 句“它能退回多少钱”查的是 QY-1042，不是 QY-1045。毛病在哪？", "After trimming, turn 4 looked up QY-1042 instead of QY-1045. What is the problem?"],
    options: [
      { label: ["上限 4 太小，多留几轮就行", "The limit of 4 is too small; keep more turns"], outcome: "wrong:limit" },
      { label: ["备注只列了订单号，没说哪张最近", "The note lists order numbers but not which one is the latest"], outcome: "correct" },
      { label: ["工具结果被裁掉了，所以查错", "The tool results were trimmed away"], outcome: "wrong:tool" }
    ],
    rightNote: "对：备注按出现的先后写，客户说的“它”是最近的那张",
    retryNote: "想一想：模型从备注里能看出哪张是最近谈的吗？",
    side: [{ kind: "code", label: "裁剪后发给模型的第一条", lang: "terminal", text: NOTE_4, hot: [1] }]
  },
  demo: {
    title: "改两处 trim.js，再跑一次",
    mode: "terminal",
    ask: `$ ${COMMANDS.split("\n")[1]}`,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: RUN_4_FIX_FULL, hot: [4, 6], hotAt: 1 },
      { kind: "note", at: 2, text: "备注变成 QY-1045 在前，第 4 句查回 QY-1045，输入 1378。" }
    ]
  },
  practice: {
    id: "trim-run",
    task: "把 trim.js 和 show-trim.js 放进 qingyou-agent 文件夹，先跑上限 100 和 4，找出第 4 句查错订单的毛病，改 trim.js 两处再跑，把作业表填完。",
    checks: [
      { id: "no-trim", text: "MAX_MESSAGES=100：第 4 句输入 2503，对话 18 条，查订单 QY-1045" },
      { id: "trimmed", text: "MAX_MESSAGES=4：第 4 句输入 1367，发出 10 条，但查成了 QY-1042" },
      { id: "fixed", text: "改完：备注里 QY-1045 在前，第 4 句查回 QY-1045，输入 1378" },
      { id: "sheet", text: "作业表写清保留了什么、丢了什么、改了哪两处" }
    ],
    copies: [
      { label: "① 请 AI 带你读 trim.js", text: `${ASK_READ}\n${TRIM_ORIG}`, preview: ASK_READ.split("\n")[0] },
      { label: "② 在终端运行", text: COMMANDS, code: true },
      { label: "③ 作业表", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "改的两处：reverse，加一句说明",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "trim.js 第 9–17 行（改后）", lang: "js", text: FIXED_BODY, from: 9, hot: [14, 15], hotAt: 1 }],
    right: [
      { kind: "code", at: 1, label: "改后发给模型的第一条", lang: "terminal", text: NOTE_4_FIX, hot: [1] },
      {
        kind: "steps",
        items: [
          { text: "不裁剪：第 4 句输入 2503，查 QY-1045", at: 2 },
          { text: "裁剪没改：输入 1367，查成 QY-1042", at: 2, flag: true },
          { text: "裁剪改后：输入 1378，查回 QY-1045", at: 2 }
        ]
      }
    ]
  },
  wrap: { transfer: "把上限改成默认值 12，用你改好的 trim.js 再跑同样四句话，看裁剪从第几句开始起作用、第 4 句的输入是多少。" }
};

export const slides = buildSlides(spec);
