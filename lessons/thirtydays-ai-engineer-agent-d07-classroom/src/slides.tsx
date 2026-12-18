import { buildSlides, type LessonSpec } from "./lesson";
import { AGENT_ASK, AGENT_ASK_FROM, AGENT_BACK, AGENT_BACK_FROM, ASK_AGENT, COMMANDS, COVER_RUN, DEFINITION, REFERENCE, RUN_1043, RUN_CARPET, RUN_TWO, SHORT_NOTOOL, SP_RULE, STARTER } from "./material";

/* Day 7 · 让真模型调用你的工具 (qingyou-agent: agent.js, run.js, system-prompt.md, tools/lookup_order.js; practice model, no key). */

const spec: LessonSpec = {
  welcome: {
    title: "让真模型调用你的工具",
    lead: "Day 4 的循环是你写的，模型的回答是录好的。今天模型自己看工具说明，自己决定查不查、订单号填什么，你来看它选对没有。",
    orbit: [
      { text: "lookup_order", code: true },
      { text: "tool_use", code: true },
      { text: "tool_result", code: true },
      { text: "description", code: true },
      { text: "system-prompt.md", code: true },
      { text: "QY-1043" }
    ],
    outcomeTitle: "一份能读懂的运行记录",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [3] }]
  },
  idea: {
    title: "模型只看三样：工具名、说明、参数说明",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "tools/lookup_order.js 的 definition", lang: "js", text: DEFINITION, from: 5, hot: [6, 7, 11], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "name：lookup_order", sub: "模型要用它，就喊这个名字", at: 1 },
          { text: "description：什么时候用它", sub: "“客户问到订单状态……先用它”", at: 1 },
          { text: "参数说明：订单号怎么写", sub: "QY- 加 4 位数字，例如 QY-1043", at: 1 }
        ]
      },
      { kind: "card", at: 2, label: "还有 system-prompt.md 的第一条", text: SP_RULE, tone: "doc" },
      { kind: "note", at: 2, text: "模型看不到你的代码，只看这些文字。" }
    ]
  },
  method: {
    title: "读运行记录：[1] 要工具，[2] 回答",
    wide: "left",
    left: [{ kind: "code", label: "node run.js 的输出", lang: "terminal", text: RUN_1043, hot: [4, 5], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "[1] model asks：模型要工具", sub: "tool_use，工具名和订单号都在这一行", at: 1 },
          { text: "[1] tool returns：程序跑完交回去", sub: "作为 tool_result，昨天你手动贴的那一步", at: 1, flag: true },
          { text: "[2] model answers：看到结果，直接回答", sub: "回答里的订单信息来自上一行", at: 2 },
          { text: "最后一行：steps 是 2", sub: "模型一共被问了两次", at: 2 }
        ]
      }
    ]
  },
  check: {
    id: "check-no-tool",
    question: ["客户说“我上周买的地毯还没到”，没给订单号。模型这一步该调 lookup_order 吗？", "The customer says the carpet has not arrived and gives no order number. Should the model call lookup_order now?"],
    options: [
      { label: ["调，随便填一个订单号试试", "Call it with a made-up order number"], outcome: "wrong:guess" },
      { label: ["不调，先问客户要订单号", "No, ask the customer for the order number first"], outcome: "correct" },
      { label: ["不调，直接回一句“已经送达了”", "No, just answer that it was delivered"], outcome: "wrong:invent" }
    ],
    rightNote: "对：没有订单号就先问，不去猜，也不凭记忆答",
    retryNote: "想一想：查订单要订单号，客户这句话里有吗",
    side: [{ kind: "card", label: "system-prompt.md 的第一条", text: SP_RULE, tone: "doc" }]
  },
  demo: {
    title: "老师来问一句：两个订单号会怎样",
    mode: "terminal",
    ask: "$ node run.js \"帮我查一下 QY-1042 和 QY-1046\"",
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: RUN_TWO, hot: [2, 4], hotAt: 1 },
      { kind: "note", at: 2, text: "2 次工具，3 步：每要一次工具，就多问一次模型。" }
    ]
  },
  practice: {
    id: "real-call-run",
    task: "把 agent.js、run.js、system-prompt.md 放进 qingyou-agent，问四句话，再改一次工具说明、拿掉一次工具，把作业单填完。看不懂记录就把代码和输出发给 AI。",
    checks: [
      { id: "first-run", text: "QY-1043 那句：model asks 是 lookup_order 和 QY-1043，最后一行 steps 是 2" },
      { id: "four-table", text: "四句话的表和屏幕一致：调工具的次数是 1、0、0、2" },
      { id: "desc-test", text: "说明改成“查订单”后调用不变，tokens 变成 350/39；拿掉工具后只剩 1 步" },
      { id: "fix-place", text: "没调对时的改法落在工具说明或 system-prompt.md，不是去改回答" }
    ],
    copies: [
      { label: "① 请 AI 把代码和记录对起来讲", text: ASK_AGENT, preview: "我在学 AI Agent。下面是 agent.js 里的循环和一次运行输出，请回答……" },
      { label: "② 在终端运行", text: COMMANDS, code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "对着 agent.js：要工具在这里，交回去在这里",
    compact: true,
    wide: "left",
    left: [
      { kind: "code", label: "agent.js · 问模型、取出 tool_use", lang: "js", text: AGENT_ASK, from: AGENT_ASK_FROM, hot: [66, 71], hotAt: 0 },
      { kind: "code", at: 1, label: "agent.js · 把 tool_result 交回去", lang: "js", text: AGENT_BACK, from: AGENT_BACK_FROM, hot: [112, 114], hotAt: 1 }
    ],
    right: [
      {
        kind: "steps",
        items: [
          { text: "第 66 行：callModel，问模型", at: 0 },
          { text: "第 71 行：挑出 type 是 tool_use 的块", at: 0 },
          { text: "第 112 行：结果包成 tool_result", at: 1 },
          { text: "第 114 行：作为 user 消息交回去", at: 1, flag: true }
        ]
      },
      { kind: "code", at: 2, label: "改说明、拿掉工具之后", lang: "terminal", text: SHORT_NOTOOL, hot: [1, 2], hotAt: 2 }
    ]
  },
  wrap: { transfer: "不改任何文件，依次问“QY-1044 到哪了？”“qy1045 到了吗”“QY-9999 到哪了？”，记下 model asks 的订单号，说出 qy1045 在哪一步变成 QY-1045，以及 QY-9999 为什么是 not_found。" }
};

export const slides = buildSlides(spec);
