import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_FIND, COMMANDS, COVER_TRACE, DEMO_ASK, DEMO_OUT, FINISHED, POLICY_3_5_AFTER, POLICY_3_BEFORE, SCORE, STARTER, TOOL1_T13_AFTER, TOOL2_BROKEN, TOOL2_T12_AFTER, TRACE_T12 } from "./material";

/* Day 23 · 从运行记录里找出一次失败的原因 (qingyou-agent: eval.js --trace, tools/search_policy.js, data/policy.json). */

const spec: LessonSpec = {
  welcome: {
    title: "从运行记录里找出一次失败的原因",
    lead: "T12 失败了，第一反应往往是“模型太笨”，然后去改提示词。今天先看运行记录，找到它在哪一步被带偏，改一处数据，两条测试一起变绿。",
    orbit: [
      { text: "--trace", code: true },
      { text: "search_policy", code: true },
      { text: "keywords", code: true },
      { text: "第 3 条" },
      { text: "T12" },
      { text: "T13" }
    ],
    outcomeTitle: "一份逐步分析，一处修改",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_TRACE, hot: [4] }]
  },
  idea: {
    title: "第 2 步工具返回什么，模型就答什么",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "node eval.js --only T12 --trace 的六步（修改之前）", lang: "terminal", text: TRACE_T12, hot: [5], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "第 1 步：模型查订单", sub: "lookup_order QY-1043，工具返回落地灯", at: 0 },
          { text: "第 2 步：用整句客户的话查规则", sub: "query 就是客户那句话", at: 1 },
          { text: "工具只返回第 1 条和第 4 条", sub: "应该有的第 3 条（质量问题）不在里面", at: 1, flag: true },
          { text: "第 3 步：模型照这两条回答", sub: "return_ok，运费 A$9.95 从退款里扣", at: 2 }
        ]
      },
      { kind: "note", at: 2, text: "出问题的是第 2 步的工具返回，模型的回答没有错。" }
    ]
  },
  method: {
    title: "为什么没查到：数关键词",
    wide: "left",
    left: [{ kind: "code", label: "tools/search_policy.js 第 15–25 行", lang: "js", text: SCORE, from: 15, hot: [19], hotAt: 1 }],
    right: [
      { kind: "code", at: 1, label: "policy.json 第 4 行：第 3 条（修改之前）", lang: "json", text: POLICY_3_BEFORE, from: 4 },
      { kind: "note", at: 2, tone: "ask", text: "客户写的是“裂了”，第 3 条的关键词一个都对不上。" }
    ]
  },
  check: {
    id: "check-missing",
    question: ["T12 的客户写“灯罩裂了”，第 3 条（质量问题）为什么没被查到？", "The customer wrote that the lampshade cracked. Why was clause 3 (quality problem) not returned?"],
    options: [
      { label: ["模型没理解“裂了”是质量问题", "The model did not understand that cracked means a quality problem"], outcome: "wrong:model" },
      { label: ["第 3 条的关键词里没有“裂”，一个都对不上", "Clause 3 has no keyword that matches 裂, so it scores zero"], outcome: "correct" },
      { label: ["系统提示词写得不够清楚", "The system prompt is not clear enough"], outcome: "wrong:prompt" }
    ],
    rightNote: "对：关键词一个个对，没对上就得不了分",
    retryNote: "想一想：挑规则的是工具，还是模型",
    side: [{ kind: "code", label: "第 2 步，工具返回的内容", lang: "json", text: TOOL2_BROKEN, hot: [1] }]
  },
  demo: {
    title: "改两处关键词，重跑",
    mode: "terminal",
    ask: DEMO_ASK,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: DEMO_OUT, hot: [1, 3, 5], hotAt: 1 },
      { kind: "note", at: 2, text: "T12 返回第 1、3、4 条，结论 return_quality；T13 返回第 5 条，结论 refund_time。" }
    ]
  },
  practice: {
    id: "trace-debug",
    task: "用 --trace 找出 T12 和 T13 失败的真正原因，改 data/policy.json 的第 3 条和第 5 条关键词，重跑全部，把作业单填完。",
    checks: [
      { id: "find-step", text: "作业单写出出问题的是第 2 步工具返回：缺了第 3 条，模型的回答没有错" },
      { id: "why-missing", text: "写出第 3 条关键词里没有“裂”，第 5 条里没有“到账”“多久”" },
      { id: "fix-two", text: "policy.json 第 3 条结尾是 \"换货\", \"裂\", \"碎\"]，第 5 条结尾是 \"原路\", \"到账\", \"多久\"]" },
      { id: "green", text: "全量重跑 20/20，logs 里多了新的 eval 文件" }
    ],
    copies: [
      { label: "① 请 AI 先说哪一步出了问题", text: ASK_FIND, preview: "下面是客服 Agent 一次失败测试的运行记录（--trace 输出）。请你逐步说明、指出哪一步走偏。" },
      { label: "② 在终端运行", text: COMMANDS, code: true, preview: "node eval.js --only T12 --trace · … · node eval.js" },
      { label: "③ 作业单", text: STARTER, preview: "Day 23 作业：T12、T13 逐步分析，我改了什么，改完重跑" }
    ],
    finished: [{ kind: "md", text: FINISHED, small: true }]
  },
  verify: {
    title: "改完之后：第 3 条和第 5 条被钓上来了",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "policy.json 第 4–6 行（修改之后）", lang: "json", text: POLICY_3_5_AFTER, from: 4, hot: [4, 6], hotAt: 1 }],
    right: [
      { kind: "code", at: 1, label: "T12 第 2 步工具返回（修改之后）", lang: "json", text: TOOL2_T12_AFTER },
      { kind: "code", at: 1, label: "T13 第 1 步工具返回（修改之后）", lang: "json", text: TOOL1_T13_AFTER },
      { kind: "note", at: 2, tone: "ask", text: "单字可能误命中，新说法还是会漏。" }
    ]
  },
  wrap: { transfer: "把 T12 的客户话改成“QY-1043 的灯罩缺了一角，想退”，写成测试 T21（tools 是 lookup_order 和 search_policy，orders 是 QY-1043，decision 是 return_quality），只跑这一条。它会失败：照今天的方法找出原因，再决定是加“缺”，还是想更稳的办法。" }
};

export const slides = buildSlides(spec);
