import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_READ, CHAT_BODY, CMD_TWO, COMMANDS, COVER, REFERENCE, RUN_NOMEM, RUN_SECOND, RUN_TWO, STARTER } from "./material";

/* Day 13 · 记住这次对话前面说过的 (qingyou-agent: chat.js, runTurn in agent.js). */

const spec: LessonSpec = {
  welcome: {
    title: "记住这次对话前面说过的",
    lead: "客户第二句多半不会再报订单号。今天你看清：模型没有记忆，“记得”是你的程序每次把前面的对话再发一遍。",
    orbit: [
      { text: "conversation", code: true },
      { text: "runTurn", code: true },
      { text: "chat.js", code: true },
      { text: "ask_order", code: true },
      { text: "QY-1042" }
    ],
    outcomeTitle: "三轮对话，订单号只说一次",
    outcome: [{ kind: "code", lang: "terminal", text: COVER, hot: [4], hotAt: 1 }]
  },
  idea: {
    title: "模型没有记忆，是程序每次把前面的再发一遍",
    left: [{ kind: "code", label: "单独运行 run.js", lang: "terminal", text: RUN_SECOND, hot: [3, 4], hotAt: 1 }],
    right: [
      { kind: "note", text: "run.js 每次都从空对话开始：这一轮里没有 QY-1042，“那”指哪张单它不知道。" },
      {
        kind: "steps",
        items: [
          { text: "接口每次收到一份完整的对话记录", sub: "它自己什么都不保存", at: 1 },
          { text: "“记得”：程序把前面的对话原样再发一遍", sub: "记忆在你的程序里", at: 2, flag: true }
        ]
      }
    ]
  },
  method: {
    title: "记忆就是循环外面的一个数组",
    wide: "left",
    compact: true,
    left: [{ kind: "code", label: "chat.js 第 8–17 行", lang: "js", text: CHAT_BODY, from: 8, hot: [8], hotAt: 0 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "conversation 只建一次，在循环外面", sub: "第 8 行", at: 0 },
          { text: "每一句话都把它传给 runTurn", sub: "第 16 行", at: 1 },
          { text: "客户的话和模型的回复都记进去，下一句整个再发", sub: "agent.js 的 runTurn", at: 2, flag: true }
        ]
      }
    ]
  },
  check: {
    id: "check-memory",
    question: ["第三句“那它现在到哪了”也没带订单号，Agent 怎么知道是 QY-1042？", "The third message has no order number either. How does the agent know it is QY-1042?"],
    options: [
      { label: ["模型接口自己存着上一次的对话", "The model API keeps the previous conversation"], outcome: "wrong:api" },
      { label: ["程序每次把前面的对话整个再发一遍", "The program resends the whole earlier conversation each time"], outcome: "correct" },
      { label: ["模型猜的，碰巧猜对了", "The model guessed and got lucky"], outcome: "wrong:guess" }
    ],
    rightNote: "对：记忆在你的程序里，就是那个数组",
    retryNote: "想一想：接口两次请求之间保存了什么？",
    side: [{ kind: "code", label: "chat.js 第 8–17 行", lang: "js", text: CHAT_BODY, from: 8, hot: [8, 16] }]
  },
  demo: {
    title: "同样两句话，放进同一段对话",
    mode: "terminal",
    ask: CMD_TWO,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: RUN_TWO, hot: [5, 7], hotAt: 1 },
      { kind: "note", at: 2, text: "第二句没有订单号，仍然是 QY-1042，引用政策第 7 条。" }
    ]
  },
  practice: {
    id: "memory-run",
    task: "先让 AI 带你读 chat.js，再分两次跑 run.js、跑三轮 chat.js，临时把 conversation 换成空数组看记忆消失，改回去，填完作业单。",
    checks: [
      { id: "no-memory", text: "单独运行 run.js，第 2 句 decision 是 ask_order，没调任何工具" },
      { id: "three-turns", text: "chat.js 三轮里，第 2、3 轮客户话里没有订单号，查的仍是 QY-1042" },
      { id: "which-line", text: "作业单写出记忆在 chat.js 的 const conversation 那一行，只建一次" },
      { id: "lost-memory", text: "把 conversation 换成空数组后，第 2 句变回 ask_order，并且已经改回去" }
    ],
    copies: [
      { label: "① 请 AI 指出记忆在哪一行", text: `${ASK_READ}${CHAT_BODY}`, preview: ASK_READ.split("\n")[0] },
      { label: "② 在终端运行", text: COMMANDS, code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "把 conversation 换成空数组，记忆就没了",
    wide: "left",
    left: [{ kind: "code", label: "两处 runTurn 都换成空数组之后", lang: "terminal", text: RUN_NOMEM, hot: [6, 7], hotAt: 1 }],
    right: [
      { kind: "code", label: "chat.js 第 16 行（临时改，看完改回去）", lang: "js", text: "    show(await runTurn([], text, { customer }));", from: 16 },
      {
        kind: "steps",
        items: [
          { text: "批量和交互两个分支都要改", sub: "第 16 行和第 23 行", at: 0 },
          { text: "第 2 句变回 ask_order", sub: "和分两次跑 run.js 一样", at: 1, flag: true },
          { text: "记住的是哪张订单，状态每轮重新查", sub: "状态会变", at: 2 }
        ]
      }
    ]
  },
  wrap: { transfer: "换成 Priya 的 QY-1045 再做三轮：先问“QY-1045 到了吗？”，再只说“我没拆，想退货”，最后只问“那能退回多少钱？”。先预测第三句查哪张订单，再运行核对：应该还是 QY-1045，退回 A$29.95。" }
};

export const slides = buildSlides(spec);
