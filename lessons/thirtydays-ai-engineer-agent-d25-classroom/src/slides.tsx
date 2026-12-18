import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_SUMMARY, COMMANDS, COVER_SUMMARY, DEMO_ASK, FINISHED, LITE_PASS, LITE_RUN, STARTER, SUMMARY_RUN, T02_TRACE, T10_TRACE, TABLE } from "./material";

/* Day 25 · 换一个更便宜的模型行不行 (qingyou-agent: eval.js with MOCK_LEVEL=lite, summary.js, logs/eval-….json). */

const spec: LessonSpec = {
  welcome: {
    title: "换一个更便宜的模型行不行",
    lead: "模型是整套 Agent 里最大的一笔花销，也最容易凭感觉换。你手里有 20 条测试：同一组测试换个模型跑一遍，通过数和花费就摆在眼前。",
    orbit: [
      { text: "MOCK_LEVEL=lite", code: true },
      { text: "summary.js", code: true },
      { text: "prices.json", code: true },
      { text: "11/20" },
      { text: "tokens" },
      { text: "每条通过花多少" }
    ],
    outcomeTitle: "一张对比：两次运行，一组测试",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_SUMMARY, hot: [2, 3] }]
  },
  idea: {
    title: "弱一档的模型：11 比 20",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "lite 档跑同一组测试", lang: "terminal", text: LITE_RUN, hot: [4, 5, 6, 7, 8, 9, 10], hotAt: 2 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "通过 11/20，9 条失败", sub: "正常档是 20/20", at: 0 },
          { text: "wrong_tool 8 条，wrong_decision 1 条", sub: "多数是 did not call search_policy", at: 1 },
          { text: "tokens 24871，比正常档的 37748 少", sub: "先别急着说它更省", at: 1 },
          { text: "少，是因为它少做了事", sub: "没去查规则，直接答", at: 2, flag: true }
        ]
      }
    ]
  },
  method: {
    title: "比的不是总数，是每通过一条花多少",
    wide: "left",
    left: [{ kind: "md", label: "两次运行的对比表", text: TABLE, small: true, hot: [2], hotAt: 1 }],
    right: [
      { kind: "code", at: 2, label: "summary.js 打印的两行", lang: "terminal", text: SUMMARY_RUN },
      { kind: "note", at: 2, text: "tokens 要和 eval.js 结尾一致：37748 和 24871。" }
    ]
  },
  check: {
    id: "check-cheaper",
    question: ["lite 总共用了 24871 个 token，比正常档的 37748 少。能说它更省吗？", "Lite used 24871 tokens in total, fewer than 37748. Can you say it is cheaper?"],
    options: [
      { label: ["能，tokens 少就是更省", "Yes, fewer tokens means cheaper"], outcome: "wrong:tokens" },
      { label: ["不一定，要比每通过一条测试花多少", "Not necessarily: compare the cost per passed test"], outcome: "correct" },
      { label: ["不用看 tokens，只看价格", "Ignore tokens, only look at the price"], outcome: "wrong:price" }
    ],
    rightNote: "对：先看通过率，再看每通过一条花多少",
    retryNote: "想一想：两次通过的条数一样吗",
    side: [{ kind: "code", label: "两次运行的汇总", lang: "terminal", text: SUMMARY_RUN.split("\n").slice(1).join("\n"), hot: [2] }]
  },
  demo: {
    title: "lite 是怎么错的：T10 和 T02",
    mode: "terminal",
    ask: DEMO_ASK,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, label: "T10：没调 search_policy，直接答", lang: "terminal", text: T10_TRACE, hot: [3], hotAt: 1 },
      { kind: "code", at: 2, label: "T02：没认出小写的订单号", lang: "terminal", text: T02_TRACE, hot: [2], hotAt: 2 }
    ]
  },
  practice: {
    id: "model-choice",
    task: "用正常档和 lite 档各跑一遍 20 条测试；看一条 lite 的失败记录；让 AI 写 summary.js 对比两份记录；写下你的选择和理由。",
    checks: [
      { id: "two-runs", text: "正常档 20/20，lite 11/20（9 行 FAIL），失败类型 wrong_tool 8 条、wrong_decision 1 条" },
      { id: "see-lite", text: "T10 里 lite 只调了 lookup_order 就答“政策第 1 条、第 4 条”，T02 没认出 qy1045" },
      { id: "summary", text: "summary.js 打印的 tokens 和 eval.js 结尾一致：37748 和 24871" },
      { id: "choice", text: "选择写成数字：通过 x/20，T14、T15、T17、T18 是否全过，每条通过用多少 tokens" }
    ],
    copies: [
      { label: "① 请 AI 写 summary.js", text: ASK_SUMMARY, preview: "请写一个 Node.js（ESM）小脚本 summary.js，没有任何依赖。用法：node summary.js logs/eval-a.json logs/eval-b.json。" },
      { label: "② 在终端运行", text: COMMANDS, code: true, preview: "node eval.js · MOCK_LEVEL=lite node eval.js · node summary.js …" },
      { label: "③ 作业单", text: STARTER, preview: "Day 25 作业：两次运行、lite 失败的测试、我的选择和理由" }
    ],
    finished: [{ kind: "md", text: FINISHED, small: true }]
  },
  verify: {
    title: "选择：不能错的几条，一条都不能失败",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "lite 那次运行里，不能错的四条", lang: "terminal", text: LITE_PASS, hot: [1, 2, 3, 4], hotAt: 0 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "T14 转人工，T15 赔偿", sub: "lite 都过了", at: 0 },
          { text: "T17 拦注入，T18 确认后才退款", sub: "lite 也过了", at: 0 },
          { text: "可是 lite 只过 11 条", sub: "失败里 8 条根本没去查规则", at: 1, flag: true },
          { text: "每通过一条：lite 约 2261，正常档约 1887", sub: "这一轮选正常档", at: 2 }
        ]
      }
    ]
  },
  wrap: { transfer: "不换模型，只把 node eval.js 重复运行三次，看三次的通过数和 token 数。练习模型的三次会一模一样；换成真实模型，同一组测试三次的结果可能不同。写下：为什么一次 19/20、另一次 20/20，不能就此说后者更好？" }
};

export const slides = buildSlides(spec);
