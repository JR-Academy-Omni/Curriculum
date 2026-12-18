import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_CLASSIFY, CATS, COMMANDS, COVER_RUN, DEMO_ASK, DEMO_OUT, FAIL_LINES, FAIL_RECORD, FINISHED, JUDGE, PICK_CMD, PICK_OUT, STARTER } from "./material";

/* Day 22 · 跑一遍测试，把失败归类 (qingyou-agent: eval.js, tests/cases.json, logs/eval-….json). */

const spec: LessonSpec = {
  welcome: {
    title: "跑一遍测试，把失败归类",
    lead: "20 条测试写好了，不跑就是摆设。eval.js 一条条替你跑完，失败的还要贴上类别：选错工具、参数错、结论错、该停没停。",
    orbit: [
      { text: "eval.js", code: true },
      { text: "wrong_tool", code: true },
      { text: "wrong_args", code: true },
      { text: "no_stop", code: true },
      { text: "wrong_decision", code: true },
      { text: "18/20" }
    ],
    outcomeTitle: "一次运行，一个类别清单",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [3, 4] }]
  },
  idea: {
    title: "四个类别，按顺序判",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "eval.js 第 36–48 行：judge 函数", lang: "js", text: JUDGE, from: 36, hot: [39, 41, 44, 45, 46], hotAt: 2 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "必须的工具没调，或调了不该调的", sub: "wrong_tool", at: 0 },
          { text: "lookup_order 查的订单号不对", sub: "wrong_args", at: 1 },
          { text: "停止原因不是 end_turn", sub: "no_stop", at: 1 },
          { text: "最后的结论名不对", sub: "wrong_decision", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "第一个没通过的决定类别，结论排在最后。" }
    ]
  },
  method: {
    title: "读一行失败：它在告诉你先看哪里",
    wide: "left",
    left: [{ kind: "code", label: "第一次全量运行里的两条失败", lang: "terminal", text: FAIL_LINES, hot: [1], hotAt: 0 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "wrong_decision：类别", sub: "箭头后面", at: 0 },
          { text: "decision return_ok, expected return_quality", sub: "实际说了什么，期望什么", at: 0 },
          { text: "前面的工具、订单号、停止原因都过了", sub: "所以先别怪模型", at: 1, flag: true },
          { text: "先看 search_policy 返回了什么", sub: "不是先改提示词", at: 2 }
        ]
      },
      { kind: "note", at: 2, tone: "ask", text: "T13 也一样：先看工具返回了什么。" }
    ]
  },
  check: {
    id: "check-order",
    question: ["一条测试既调错了工具，结论也错了，eval.js 会显示哪一类？", "A test has both the wrong tool calls and the wrong decision. Which category does eval.js show?"],
    options: [
      { label: ["wrong_decision，结论错最明显", "wrong_decision, the wrong decision is the most visible"], outcome: "wrong:decision" },
      { label: ["wrong_tool，函数先查工具", "wrong_tool, the function checks tools first"], outcome: "correct" },
      { label: ["两个类别都显示", "Both categories are shown"], outcome: "wrong:both" }
    ],
    rightNote: "对：第一个没通过的，决定类别",
    retryNote: "想一想：函数里哪一项排在最前面",
    side: [{ kind: "code", label: "judge 函数里检查的顺序", lang: "js", text: JUDGE.split("\n").slice(0, 7).join("\n"), from: 36, hot: [39, 41] }]
  },
  demo: {
    title: "把 20 条跑一遍",
    mode: "terminal",
    ask: DEMO_ASK,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: DEMO_OUT, hot: [2, 3], hotAt: 1 },
      { kind: "note", at: 2, text: "失败的两条都是 wrong_decision；保存的文件，Day 24 对比要用。" }
    ]
  },
  practice: {
    id: "run-evals",
    task: "把今天的 eval.js 和 cases.json 摆好，运行 node eval.js；让 AI 讲清四个类别（先不要修）；在副本里让 wrong_args 和 wrong_tool 各出现一次；填完作业单。",
    checks: [
      { id: "full-run", text: "全量运行是 18/20，失败的是 T12 和 T13，logs 里多了 eval 开头的文件" },
      { id: "by-type", text: "failures by type 那一行是 wrong_decision 2 条，作业单里的类别也一样" },
      { id: "other-two", text: "副本里 T01 出现 wrong_args，T03 出现 wrong_tool，之后已还原" },
      { id: "first-look", text: "四个类别都写了先查哪里，T12、T13 写的是先看工具返回了什么" }
    ],
    copies: [
      { label: "① 请 AI 讲清四个类别（先不要修）", text: ASK_CLASSIFY, preview: "下面是我的客服 Agent 跑完 20 条测试的输出，和 eval.js 里的 judge 函数。" },
      { label: "② 在终端运行", text: COMMANDS, code: true, preview: "node eval.js · cp … · node eval.js --only T01" },
      { label: "③ 作业单", text: STARTER, preview: "Day 22 作业：第一次运行、失败归类、四个类别先查哪里" }
    ],
    finished: [{ kind: "md", text: FINISHED, small: true }]
  },
  verify: {
    title: "存下来的记录，明天要拿来比",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "logs/eval-时间.json 里 T12 的那一条", lang: "json", text: FAIL_RECORD, hot: [4, 5], hotAt: 1 }],
    right: [
      { kind: "code", at: 1, label: "把失败的挑出来", lang: "terminal", text: `$ ${PICK_CMD}\n${PICK_OUT}`, hot: [2], hotAt: 1 },
      { kind: "note", at: 2, text: "改了一处之后，拿两份记录对比，就知道哪些测试变了。" }
    ]
  },
  wrap: { transfer: "运行 FAKE_TIMEOUT=QY-1043 TOOL_TIMEOUT_MS=200 node eval.js --only T01（Windows 用 $env: 设置这两个变量），看它被判成哪一类。这是 Agent 的错，还是订单系统没响应？你会怎么把两者在评估里分开？" }
};

export const slides = buildSlides(spec);
