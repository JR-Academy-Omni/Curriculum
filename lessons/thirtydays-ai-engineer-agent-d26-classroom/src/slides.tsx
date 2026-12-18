import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_EXPLAIN, BAD_ORDER, BAD_REFUND, CALL_RUN, COMMANDS, COVER_RUN, DELETE_LINES, HANDLE, RAW, REFERENCE, SERVER, STARTER } from "./material";

/* Day 26 · 把查订单工具做成 MCP 服务 (qingyou-agent: mcp-server.js, mcp-client.js). */

const spec: LessonSpec = {
  welcome: {
    title: "把查订单工具做成 MCP 服务",
    lead: "你的 lookup_order 只有自己的程序能用。今天把它包成 MCP 服务，任何 MCP 客户端都能列出它、调用它，而退款工具故意不放出去。",
    orbit: [
      { text: "mcp-server.js", code: true },
      { text: "tools/list", code: true },
      { text: "tools/call", code: true },
      { text: "isError", code: true },
      { text: "initialize", code: true },
      { text: "QY-1046" }
    ],
    outcomeTitle: "一个提供 lookup_order 的 MCP 服务",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [4] }]
  },
  idea: {
    title: "MCP 服务只听三种请求",
    compact: true,
    left: [{ kind: "code", label: "mcp-server.js 第 12–26 行", lang: "js", text: HANDLE, from: 12, hot: [14, 16, 18], hotAt: 1 }],
    right: [
      { kind: "note", text: "这个函数里没有模型，只有三种请求：握手、列工具、运行工具。" },
      {
        kind: "steps",
        items: [
          { text: "initialize：握手", sub: "返回服务名 qingyou-orders", at: 1 },
          { text: "tools/list：列出工具", sub: "名字、说明、参数", at: 1 },
          { text: "tools/call：真的运行工具", sub: "结果放进 content", at: 2, flag: true },
          { text: "没跑成：isError 设成 true", sub: "对方的模型能读懂", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "放哪些工具上去，先问最坏会怎样",
    wide: "left",
    left: [{ kind: "code", label: "mcp-server.js 第 7–9 行", lang: "js", text: DELETE_LINES, from: 7, hot: [9], hotAt: 1 }],
    right: [
      {
        kind: "vs",
        bad: ["放出去", "把 create_refund 也列在 MCP 里", "调用不经过 permissions.js，没人确认就办了退款"],
        good: ["不放出去", "delete tools.create_refund", "动钱的事留给人，留给自己的流程"],
        goodAt: 1
      },
      { kind: "note", at: 2, tone: "ask", text: "save_customer_note 也一样：MCP 传的是空 ctx，只会返回 no_customer。" }
    ]
  },
  check: {
    id: "check-refund-mcp",
    question: ["同事说退款也放到 MCP 上更方便。这一行删掉，最大的问题是什么？", "A colleague says refunds are more convenient over MCP. If this line is deleted, what is the biggest problem?"],
    options: [
      { label: ["会慢一点，要多走一步确认", "It is a bit slower because of one more confirmation step"], outcome: "wrong:slower" },
      { label: ["MCP 的调用不经过 permissions.js，确认和 A$300 的规矩都被绕过", "A call over MCP skips permissions.js, so the confirmation and the A$300 rule are bypassed"], outcome: "correct" },
      { label: ["MCP 不能传带金额的参数", "MCP cannot carry an amount in its arguments"], outcome: "wrong:format" }
    ],
    rightNote: "对：确认检查在 agent.js 的循环里，MCP 直接调用工具，绕过去了",
    retryNote: "想一想：确认词和 A$300 的上限写在哪个文件，MCP 的调用有没有经过它",
    side: [{ kind: "code", label: "mcp-server.js 第 7–9 行", lang: "js", text: DELETE_LINES, from: 7, hot: [9] }]
  },
  demo: {
    title: "用客户端调一次 lookup_order，查 QY-1046",
    mode: "terminal",
    ask: "$ node mcp-client.js lookup_order '{\"order_id\":\"QY-1046\"}'",
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: CALL_RUN.split("\n").slice(1).join("\n"), hot: [6, 9], hotAt: 2 },
      { kind: "note", at: 2, text: "isError 是 false，订单在 text 里。这就是调用记录。" }
    ]
  },
  practice: {
    id: "mcp-run",
    task: "把 mcp-server.js 和 mcp-client.js 放进 qingyou-agent 最外层，列出工具，调用 lookup_order 查 QY-1046，再试一次 create_refund，最后把作业单填完。",
    checks: [
      { id: "tools-listed", text: "node mcp-client.js 列出 4 个工具，名单里没有 create_refund" },
      { id: "call-1046", text: "查 QY-1046：isError 是 false，玻璃收纳罐 4 只，A$48，preparing" },
      { id: "refund-blocked", text: "调用 create_refund 得到 unknown tool create_refund，退款没有执行" },
      { id: "why-not", text: "作业单写清没放出去的是 create_refund，以及为什么" }
    ],
    copies: [
      { label: "① 请 AI 讲一遍 mcp-server.js", text: `${ASK_EXPLAIN}${SERVER}`, preview: ASK_EXPLAIN.split("\n")[0].slice(0, 60) + "…" },
      { label: "② 在终端运行", text: COMMANDS, preview: COMMANDS.split("\n").slice(0, 2).join("\n"), code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "三次出问题的调用，服务都接住了",
    compact: true,
    left: [
      { kind: "code", label: "只看 text 和 isError 两行", lang: "terminal", text: `${BAD_ORDER}\n${BAD_REFUND}`, hot: [2, 5], hotAt: 1 }
    ],
    right: [
      { kind: "code", at: 2, label: "手写一条原始请求", lang: "terminal", text: RAW },
      { kind: "note", at: 2, text: "一行 JSON 进去，一行 JSON 回来，MCP 客户端在背后做的就是这个。" }
    ]
  },
  wrap: { transfer: "同事只想用 MCP 查订单和查政策：改 mcp-server.js，只留 lookup_order 和 search_policy，再用 node mcp-client.js 确认列出来的正好是这两个。" }
};

export const slides = buildSlides(spec);
