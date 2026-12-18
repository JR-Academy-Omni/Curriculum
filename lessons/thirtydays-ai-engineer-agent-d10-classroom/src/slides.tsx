import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_COST, AWK_OUT, COST_JS, COVER, COVER_CSV, CSV_A, CSV_TEN, LAST_A, NULL_RUN, PRICES_JSON, REFERENCE, STARTER, TEN_COMMANDS, TEST_RUN } from "./material";

/* Day 10 · 记下每次运行花了多少 (qingyou-agent: cost.js, prices.json, logs/costs.csv; practice model, no key, no prices). */

const spec: LessonSpec = {
  welcome: {
    title: "记下每次运行花了多少",
    lead: "Agent 一次回答可能调好几次模型，每次都要把 system、工具和整段对话重发一遍。不记下步数和 token，你说不出一次回答值多少钱。",
    orbit: [
      { text: "costs.csv", code: true },
      { text: "steps", code: true },
      { text: "input_tokens", code: true },
      { text: "output_tokens", code: true },
      { text: "prices.json", code: true }
    ],
    outcomeTitle: "每次运行记一行",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_CSV, hot: [2] }]
  },
  idea: {
    title: "每次运行记一行：步数、token、费用、时间",
    wide: "left",
    left: [{ kind: "code", label: "logs/costs.csv（10 次运行之后）", lang: "terminal", text: CSV_TEN, hot: [7], hotAt: 2 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "steps：这次问了几次模型", sub: "每要一次工具，就多问一次", at: 1 },
          { text: "input_tokens、output_tokens", sub: "几次调用加起来的总数", at: 1 },
          { text: "usd：费用", sub: "价格没填，这一列就空着", at: 2 },
          { text: "stop：为什么停", sub: "end_turn 是正常说完", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "cost.js：价格自己填，公式它来算",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "cost.js", lang: "js", text: COST_JS, from: 8, hot: [10, 11, 18], hotAt: 1 }],
    right: [
      { kind: "code", at: 1, label: "prices.json", lang: "json", text: PRICES_JSON, from: 3, hot: [5], hotAt: 1 },
      { kind: "note", at: 2, text: "价格是 null 就不算，写 price not filled in。真模型的价格去 Anthropic 官网定价页抄，别凭印象填。" }
    ]
  },
  check: {
    id: "check-cost",
    question: ["把 mock 的两个价格都临时改成 1000000（只是验算用的测试数），再跑 QY-1043，输入 483、输出 54，cost 是多少？", "You temporarily set both mock prices to 1000000, a test number only. The run has 483 input and 54 output tokens. What is the cost?"],
    options: [
      { label: ["US$537.000000", "US$537.000000"], outcome: "correct" },
      { label: ["US$0.000000，mock 永远不收费", "US$0.000000, mock is always free"], outcome: "wrong:zero" },
      { label: ["US$483.000000，只算输入", "US$483.000000, input only"], outcome: "wrong:input" }
    ],
    rightNote: "对：(483 × 一百万 + 54 × 一百万) ÷ 一百万 = 537",
    retryNote: "想一想：输入和输出都要乘价格，再除以一百万",
    side: [{ kind: "card", label: "cost.js 第 11 行的公式", text: "费用 = (输入 token × 输入价 + 输出 token × 输出价) ÷ 一百万", tone: "doc" }]
  },
  demo: {
    title: "老师来跑一次：看最后一行和 costs.csv",
    mode: "terminal",
    ask: "$ node run.js \"QY-1043 到哪了？\"",
    marks: [],
    resultLabel: "屏幕上看到的",
    result: [
      { kind: "code", at: 1, label: "最后一行", lang: "terminal", text: LAST_A, hot: [1], hotAt: 1 },
      { kind: "code", at: 1, label: "logs/costs.csv", lang: "terminal", text: CSV_A, hot: [2], hotAt: 1 },
      { kind: "note", at: 2, text: "usd 是 0：练习模型不收费。时间和耗时每次不同。" }
    ]
  },
  practice: {
    id: "cost-log-run",
    task: "把 cost.js 和 prices.json 放进 qingyou-agent，跑一次看 costs.csv，再改价格验算，然后连问 10 句话做汇总，把作业单填完。真模型的价格不要自己写数字。",
    checks: [
      { id: "one-run", text: "跑一次：最后一行是 cost: US$0.000000，csv 里 model 是 mock、steps 是 2、token 是 483 和 54" },
      { id: "null-price", text: "价格改成 null 后 cost 是 price not filled in，csv 的 usd 一列空着，然后已改回 0" },
      { id: "check-math", text: "两个价格临时改成 1000000，cost 是 US$537.000000，等于 483 加 54，验完改回 0" },
      { id: "ten-summary", text: "10 次汇总是 10 次、总步数 18、总输入 4362、总输出 498，用 awk 核对过，没有写任何价格数字" }
    ],
    copies: [
      { label: "① 请 AI 把 cost.js 讲明白", text: ASK_COST, preview: "下面是 cost.js 和 prices.json。请用大白话讲：1）每次运行后 cost.js 往哪个文件写什么……" },
      { label: "② 10 句话和汇总命令", text: TEN_COMMANDS, code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "10 次汇总：哪一句最费 token",
    compact: true,
    wide: "left",
    left: [
      { kind: "code", label: "logs/costs.csv", lang: "terminal", text: CSV_TEN, hot: [7], hotAt: 1 },
      { kind: "code", at: 2, label: "自己核对一次", lang: "terminal", text: AWK_OUT, hot: [2], hotAt: 2 }
    ],
    right: [
      {
        kind: "steps",
        items: [
          { text: "10 次运行，总步数 18", sub: "平均 1.8 步", at: 0 },
          { text: "总输入 4362，总输出 498", at: 0 },
          { text: "最费的是两个订单那一句", sub: "3 步，输入 876、输出 83", at: 1, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "2 步的是 483/54，3 步涨到 876/83：多一步，就把前面的结果再重发一遍。" }
    ]
  },
  wrap: { transfer: "对比“QY-1043 到哪了？”和“帮我查一下 QY-1042 和 QY-1046”：从 costs.csv 读出各自的步数和 token，解释为什么第二句的输入 token 不是第一句的 1.5 倍，而是多得多。" }
};

export const slides = buildSlides(spec);
