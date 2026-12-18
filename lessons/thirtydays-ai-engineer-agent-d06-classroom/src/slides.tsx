import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_SPLIT, COMMANDS, COVER_RUN, FIRST_CALL, FIRST_TEXT_USAGE, MODE_FN, MODE_FROM, MOCK_LINE, MOCK_LINE_NO, REFERENCE, RUN_FIRST_OUT, SENT, STARTER, WEEKEND_TAIL } from "./material";

/* Day 6 · 发出第一次模型 API 调用 (qingyou-agent: first-call.js, model.js; practice model, no key). */

const spec: LessonSpec = {
  welcome: {
    title: "发出第一次模型 API 调用",
    lead: "前五天模型的回答都是录好的。今天程序自己去问模型：发出去什么、回来什么、用了多少 token，一次看清。",
    orbit: [
      { text: "system", code: true },
      { text: "messages", code: true },
      { text: "stop_reason", code: true },
      { text: "usage", code: true },
      { text: "练习模型" }
    ],
    outcomeTitle: "第一次调用的记录",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [5] }]
  },
  idea: {
    title: "一次调用：发出去两样，回来三样",
    left: [{ kind: "code", label: "first-call.js 发出去的请求", lang: "json", text: SENT, hot: [2, 6], hotAt: 1 }],
    right: [
      { kind: "chips", label: "发出去", items: ["system", "messages"] },
      { kind: "chips", at: 1, label: "回来", items: ["content", "stop_reason", "usage"] },
      { kind: "card", at: 2, label: "messages 为什么是数组", text: "对话是一条一条记下来的，后面工具的结果也要接在后面，所以它是数组，不是一句话。", tone: "doc" }
    ]
  },
  method: {
    title: "同一个 callModel：没有 key，走练习模型",
    wide: "left",
    left: [
      { kind: "code", label: "model.js · modelMode", lang: "js", text: MODE_FN, from: MODE_FROM, hot: [MODE_FROM + 1, MODE_FROM + 2], hotAt: 1 },
      { kind: "code", at: 1, label: "model.js · callModel 的第一行", lang: "js", text: MOCK_LINE, from: MOCK_LINE_NO }
    ],
    right: [
      {
        kind: "steps",
        items: [
          { text: "没有 ANTHROPIC_API_KEY", sub: "练习模型来答：免费，不联网", at: 1 },
          { text: "设了 MODEL_MODE=mock", sub: "哪怕有 key，也走练习模型", at: 1 },
          { text: "有自己的 key", sub: "同一条命令去问真模型，费用记在你自己的 Anthropic 账户上", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "两边回来的形状一样：content、stop_reason、usage。" }
    ]
  },
  check: {
    id: "check-same",
    question: ["换一句“你们周末发货吗？”再调一次，哪一样一个字都不会变？", "You ask a different question and call again. Which part stays exactly the same?"],
    options: [
      { label: ["回来的 text", "The text that comes back"], outcome: "wrong:text" },
      { label: ["发出去的 system", "The system that is sent"], outcome: "correct" },
      { label: ["usage 里的两个数", "The two numbers in usage"], outcome: "wrong:usage" }
    ],
    rightNote: "对：system 没变，变的是 messages，所以 text 和 usage 跟着变",
    retryNote: "想一想：你只换了客户那一句话，它放在请求的哪一样里",
    side: [{ kind: "code", label: "两次调用回来的 text 和 usage", lang: "terminal", text: FIRST_TEXT_USAGE, hot: [3, 6] }]
  },
  demo: {
    title: "老师来调一次：看发出去的、回来的",
    mode: "terminal",
    ask: "$ node first-call.js",
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: RUN_FIRST_OUT, hot: [11, 13], hotAt: 1 },
      { kind: "note", at: 2, text: "usage 是 28 和 18：练习模型按字符数除以 4 估的，是估算值。" }
    ]
  },
  practice: {
    id: "first-call-run",
    task: "在 qingyou-agent 文件夹里运行 first-call.js，再换一句话调一次，把作业单填完。看不懂就把代码和输出发给 AI，让它拆开讲。",
    checks: [
      { id: "mock-mode", text: "第一次运行第一行是 mode: mock，stop_reason 是 end_turn" },
      { id: "usage-first", text: "usage 写成 28 / 18，并写明这是估算值" },
      { id: "second-call", text: "换一句话后 text 和 usage 都变了（23 / 15），system 一字没变" },
      { id: "fee-zero", text: "费用一格写 0，因为练习模型不收费，没有自己写价格" }
    ],
    copies: [
      { label: "① 请 AI 把这次调用拆开讲", text: ASK_SPLIT, preview: "我在学 AI Agent。下面是 first-call.js 和它的运行输出，请用大白话回答……" },
      { label: "② 在终端运行", text: COMMANDS, code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "回到代码：五样东西都在这 11 行里",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "first-call.js", lang: "js", text: FIRST_CALL, hot: [5, 8], hotAt: 0 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "第 5 行：发出去的 system 和 messages", at: 0 },
          { text: "第 8 行：callModel 发出去，等回复", at: 1 },
          { text: "第 9–11 行：stop_reason、text、usage 打印出来", at: 1, flag: true }
        ]
      },
      { kind: "code", at: 2, label: "换一句话之后", lang: "terminal", text: WEEKEND_TAIL, hot: [2] },
      { kind: "note", at: 2, text: "system 一字没变，text 变了，usage 变成 23 / 15。" }
    ]
  },
  wrap: { transfer: "换一封更长的客户来信再调一次，比较 input_tokens 和 output_tokens：哪个数变了，哪个没变，为什么。命令在作业里。" }
};

export const slides = buildSlides(spec);
