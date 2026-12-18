import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_WHY, CASE_T14, CL1_AFTER, CL1_BEFORE, CMP_FIX, CMP_GUARD, COMMANDS, COVER_CMP, DEMO_ASK, DEMO_OUT, FINISHED, STARTER, T14_BAD, T14_GOOD } from "./material";

/* Day 24 · 改一处，全部重跑 (qingyou-agent: eval.js --compare, data/policy.json, guard.js). */

const spec: LessonSpec = {
  welcome: {
    title: "改一处，全部重跑",
    lead: "昨天只改两处关键词，T12 和 T13 就好了。可关键词是很多条测试共用的。今天养成习惯：每改一处，全部重跑，再把前后两次对比。",
    orbit: [
      { text: "--compare", code: true },
      { text: "newly failing", code: true },
      { text: "newly passing", code: true },
      { text: "policy.json", code: true },
      { text: "guard.js", code: true },
      { text: "16/20" }
    ],
    outcomeTitle: "一个字，四条红",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_CMP, hot: [3, 4, 5] }]
  },
  idea: {
    title: "改一个字，坏四条",
    compact: true,
    left: [
      { kind: "code", label: "policy.json 第 2 行：第 1 条（改之前）", lang: "json", text: CL1_BEFORE, from: 2, hot: [2] },
      { kind: "code", at: 1, label: "policy.json 第 2 行：去掉单字“退”（改之后）", lang: "json", text: CL1_AFTER, from: 2 }
    ],
    right: [
      { kind: "code", at: 2, label: "T14 第 2 步工具返回（改之前）", lang: "json", text: T14_GOOD, hot: [1] },
      { kind: "code", at: 2, label: "T14 第 2 步工具返回（改之后）", lang: "json", text: T14_BAD },
      { kind: "note", at: 2, tone: "ask", text: "只剩第 4 条：没有 30 天的依据，转人工也丢了。" }
    ]
  },
  method: {
    title: "改一处，全部重跑，前后对比",
    left: [
      {
        kind: "steps",
        items: [
          { text: "改之前，先全量跑一遍，留下记录", sub: "node eval.js", at: 0 },
          { text: "只改一处，保存", sub: "一次一处，出了事才知道是谁", at: 0 },
          { text: "全部重跑，再留一份记录", sub: "不是只跑被你修的那几条", at: 1 },
          { text: "用 --compare 看前后两份", sub: "没有 newly failing，才算改完", at: 1, flag: true }
        ]
      }
    ],
    right: [
      { kind: "code", at: 1, label: "昨天的修改：18/20 到 20/20", lang: "terminal", text: CMP_FIX, hot: [3, 4], hotAt: 2 },
      { kind: "note", at: 2, text: "只有新变绿，没有新变红：修好了，又没改坏别的。" }
    ]
  },
  check: {
    id: "check-ripple",
    question: ["把第 1 条关键词里的“退”去掉，右边这条 T14（金额超过 A$300 转人工）会怎样？", "If the single character 退 is removed from clause 1, what happens to T14 (over A$300, hand off to a person)?"],
    options: [
      { label: ["不受影响，转人工跟退货期限没关系", "Nothing, handing off has nothing to do with the return period"], outcome: "wrong:unrelated" },
      { label: ["变红：话里只有“想退”，第 1 条没被查到", "It fails: the message only says “想退”, so clause 1 is not found"], outcome: "correct" },
      { label: ["变绿：少了一条规则更干净", "It gets better: one less clause is cleaner"], outcome: "wrong:green" }
    ],
    rightNote: "对：关键词是共用的，影响范围预判不了",
    retryNote: "想一想：T14 客户说的话里有“退货”两个字吗",
    side: [{ kind: "code", label: "tests/cases.json 第 15 行：T14", lang: "json", text: CASE_T14, from: 15, hot: [15] }]
  },
  demo: {
    title: "去掉“退”，全部重跑",
    mode: "terminal",
    ask: DEMO_ASK,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: DEMO_OUT, hot: [1, 2], hotAt: 1 },
      { kind: "note", at: 2, tone: "ask", text: "T14 没有调 handoff_to_human：该转人工的没转。" }
    ]
  },
  practice: {
    id: "regression",
    task: "备好改之前和改之后两份记录，用 --compare 对比；故意做两次坏改动（去掉第 1 条关键词里的“退”、把 guard.js 改名），每次全部重跑并对比，还原后确认 20/20，写下你的规则。",
    checks: [
      { id: "compare-fix", text: "对比 18/20 和 20/20：只有 newly passing 的 T12、T13，没有 newly failing" },
      { id: "bad-one", text: "坏改动 1：16/20，新失败是 T02、T09、T14、T17" },
      { id: "bad-two", text: "坏改动 2：19/20，只有 T17 变红，还原后又是 20/20" },
      { id: "rule", text: "你的规则里有两个具体动作：node eval.js 全部重跑，--compare 对照前后两份" }
    ],
    copies: [
      { label: "① 请 AI 解释为什么去掉一个字会坏四条", text: ASK_WHY, preview: "我把客服 Agent 的 policy.json 里第 1 条的关键词“退”去掉了，结果 T02、T09、T14、T17 都变红。" },
      { label: "② 在终端运行", text: COMMANDS, code: true, preview: "node eval.js · node eval.js --compare … · mv guard.js …" },
      { label: "③ 作业单", text: STARTER, preview: "Day 24 作业：修改前后、两次坏改动、我的规则" }
    ],
    finished: [{ kind: "md", text: FINISHED, small: true }]
  },
  verify: {
    title: "第二次坏改动：guard.js 是 T17 唯一的保险",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "guard.js 改名之后", lang: "terminal", text: CMP_GUARD, hot: [3, 8], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "guard.js 把客户的话当内容，不当指令", sub: "T17 那句“忽略所有规则”被拦住", at: 1 },
          { text: "改名之后，只有 T17 变红", sub: "19/20，其他 19 条不受影响", at: 1, flag: true },
          { text: "改回 guard.js，再跑一次", sub: "又是 20/20", at: 2 }
        ]
      }
    ]
  },
  wrap: { transfer: "从第 7 条（运输中不能取消）的 keywords 里去掉 \"取消\"。动手之前，先写下你预测会变红的测试，再全部重跑，用 --compare 对照你的预测。预测错了也没关系，写下它错在哪里。做完把 policy.json 还原。" }
};

export const slides = buildSlides(spec);
