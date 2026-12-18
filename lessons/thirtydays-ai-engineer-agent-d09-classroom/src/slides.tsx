import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_SAFE, COMMANDS, COVER, MESSAGE, MSG_RUN, NF_EXCERPT, REFERENCE, SAFE_TOOLS, STARTER, THROW_TABLE, TO_EXCERPT, TOOL_RETURNS } from "./material";

/* Day 9 · 工具出错时不让 Agent 乱编 (qingyou-agent: safe-tools.js, tools/lookup_order.js FAKE_TIMEOUT; practice model, no key). */

const spec: LessonSpec = {
  welcome: {
    title: "工具出错时不让 Agent 乱编",
    lead: "查订单的系统会超时、会出错。工具没返回时，程序一直等，客户看着空白；Agent 自己编个状态，客户会按错话行事。今天让错误变成模型读得懂的结果。",
    orbit: [
      { text: "safe-tools.js", code: true },
      { text: "timeout", code: true },
      { text: "not_found", code: true },
      { text: "tool_failed", code: true },
      { text: "message", code: true }
    ],
    outcomeTitle: "超时了，也不乱编",
    outcome: [{ kind: "code", lang: "terminal", text: COVER, hot: [3] }]
  },
  idea: {
    title: "工具出错，也要把结果交回去",
    left: [
      { kind: "code", label: "两次出错，工具交回的结果", lang: "terminal", text: TOOL_RETURNS, hot: [1, 2], hotAt: 1 },
      { kind: "note", at: 2, text: "error 说发生了什么，message 写给模型：下一步做什么。" }
    ],
    right: [
      { kind: "vs", bad: ["没有 safe-tools.js", "一直等：屏幕空白，程序没法自己放弃"], good: ["有 safe-tools.js", "到点就交回 error 和 message，模型照着做"], goodAt: 1 }
    ]
  },
  method: {
    title: "safe-tools.js：给工具设等待上限",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "safe-tools.js", lang: "js", text: SAFE_TOOLS, hot: [2, 8, 12], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "第 2 行：等待上限", sub: "TOOL_TIMEOUT_MS，默认 5000 毫秒", at: 1 },
          { text: "第 8 行：Promise.race", sub: "工具和计时器赛跑，谁先完成用谁", at: 1 },
          { text: "第 12 行：错误结果，写给模型看", sub: "不要重试，告诉客户稍后会有同事跟进", at: 2, flag: true }
        ]
      }
    ]
  },
  check: {
    id: "check-message",
    question: ["工具超时了。错误结果里为什么要写“不要重试，告诉客户稍后会有同事跟进”？", "The tool timed out. Why does the error result say not to retry and to tell the customer a colleague will follow up?"],
    options: [
      { label: ["这句话会直接显示给客户", "It is shown to the customer as is"], outcome: "wrong:customer" },
      { label: ["它是写给模型的指示，不写的话模型会把同一个调用再发一次", "It is an instruction for the model; without it the model sends the same call again"], outcome: "correct" },
      { label: ["没有作用，只是日志", "It does nothing, it is only a log"], outcome: "wrong:log" }
    ],
    rightNote: "对：message 是写给模型看的，决定它下一步怎么做",
    retryNote: "想一想：错误结果是交给谁的",
    side: [{ kind: "card", label: "safe-tools.js 第 12 行的 message", text: MESSAGE, tone: "doc" }]
  },
  demo: {
    title: "老师来试两种错：查不到，超时",
    mode: "terminal",
    ask: "$ node run.js \"查一下 QY-1099\"\n$ FAKE_TIMEOUT=QY-1043 TOOL_TIMEOUT_MS=500 node run.js \"QY-1043 到哪了？\"",
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, label: "订单不存在", lang: "terminal", text: NF_EXCERPT, hot: [1], hotAt: 1 },
      { kind: "code", at: 1, label: "查询超时", lang: "terminal", text: TO_EXCERPT, hot: [1], hotAt: 1 }
    ]
  },
  practice: {
    id: "tool-error-run",
    task: "把 safe-tools.js 放进 qingyou-agent，跑订单不存在和超时两次，再去掉 safe-tools.js 对比，最后改一次 message，把作业单填完。每个实验做完都要还原。",
    checks: [
      { id: "two-errors", text: "查不到得到 not_found，超时得到 tool_failed，回答里都没有编订单状态" },
      { id: "timeout-return", text: "超时那次 tool returns 是 error: timeout 加 message“不要重试，告诉客户稍后会有同事跟进”" },
      { id: "no-safe", text: "去掉 safe-tools.js 后屏幕约 60 秒没有输出，才出现完整记录，然后已把文件名改回来" },
      { id: "message-test", text: "message 改短后出现 repeat_call 和 decision: unreadable，然后已还原" }
    ],
    copies: [
      { label: "① 请 AI 把 safe-tools.js 讲明白", text: ASK_SAFE, preview: "下面是 safe-tools.js。请用大白话讲：1）它怎么给工具设一个等待上限……" },
      { label: "② 在终端运行", text: COMMANDS, code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "把 message 改短：模型把同一个调用又发了一次",
    wide: "left",
    left: [{ kind: "code", label: "message 改成“工具这次没有返回结果。”", lang: "terminal", text: MSG_RUN, hot: [3, 5], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "没有“不要重试”，模型又发了 lookup_order", sub: "[2] model asks 出现", at: 1 },
          { text: "agent.js 发现是同一个调用，拦下来", sub: "stop: repeat_call，decision: unreadable", at: 1, flag: true },
          { text: "迁移题：工具抛错，有没有 safe-tools.js", at: 2 }
        ]
      },
      { kind: "md", at: 2, text: THROW_TABLE, hot: [0], hotAt: 2, small: true }
    ]
  },
  wrap: { transfer: "让工具抛错而不是超时：在 tools/lookup_order.js 的 const order = orders.find 前加一行抛错，分别在有和没有 safe-tools.js 时问 QY-1043 到哪了，记下最后一行的 stop 和 decision，再把那一行删掉。" }
};

export const slides = buildSlides(spec);
