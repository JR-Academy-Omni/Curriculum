import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_HOLE, ASK_STAND, COMMANDS, PROMPT_RULES, REFERENCE, RUNS, RUN_CANCEL, STARTER, TRY_FOUR, TRY_TWO } from "./material";

/* Day 12 · 政策里没写的，就说没写 (qingyou-agent: system-prompt.md rule 3, try-search.js, search_policy). */

const run0 = RUNS[0].split("\n"); // cmd, asks, returns, answers, stop
const COVER_RUN = [run0[0], run0[2], run0[3].slice(0, run0[3].indexOf("reply") + 8) + "这个问题我们的退货政策里没有写，…", run0[4]].join("\n");

const cancel = RUN_CANCEL.split("\n"); // cmd, [1] asks, [1] returns, [2] asks, [2] returns, [3] answers, stop
const CANCEL_SHOWN = [cancel[0], cancel[1], '[1] tool returns: {"order_id":"QY-1046",…,"item":"玻璃收纳罐 4 只","amount":48,"status":"preparing",…}', cancel[3], cancel[4], cancel[5], cancel[6]].join("\n");

const DEMO_ASK = [0, 1, 2].map((i) => RUNS[i].split("\n")[0]).join("\n");
const DEMO_OUT = [0, 1, 2].flatMap((i) => [RUNS[i].split("\n")[2], RUNS[i].split("\n")[4]]).join("\n");

const spec: LessonSpec = {
  welcome: {
    title: "政策里没写的，就说没写",
    lead: "客户问的事，政策里不一定有：周末发不发货、有没有优惠码。今天给 Agent 加规则 3：查不到就说没写，不猜。",
    orbit: [
      { text: "search_policy", code: true },
      { text: "no_source", code: true },
      { text: "matches", code: true },
      { text: "规则 3" },
      { text: "漏查" },
      { text: "cancel_ok", code: true }
    ],
    outcomeTitle: "三个政策外的问题，三个 no_source",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [4] }]
  },
  idea: {
    title: "“查不到”有两种，Agent 自己分不出来",
    left: [{ kind: "code", label: "try-search.js：只查政策，不经过模型", lang: "terminal", text: TRY_FOUR, hot: [3, 4], hotAt: 1 }],
    right: [
      { kind: "note", text: "第一句和第四句命中了第 1、4 条；第二句、第三句什么也没找到。" },
      {
        kind: "steps",
        items: [
          { text: "发货要几天：政策里本来就没写", sub: "真没写，说没写是对的", at: 1 },
          { text: "洗了一次就缩水了：政策写了", sub: "第 3 条管质量问题，但“缩水”不在它的关键词里", at: 1, flag: true },
          { text: "两种在模型眼里一模一样：matches 都是空的", sub: "所以它分不出来", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "规则 3 一句话，再加半句",
    wide: "left",
    left: [{ kind: "code", label: "system-prompt.md 的做事顺序", lang: "md", text: PROMPT_RULES, hot: [3], hotAt: 0 }],
    right: [
      { kind: "code", at: 2, label: "加半句的原因", lang: "terminal", text: TRY_TWO, hot: [3], hotAt: 2 },
      { kind: "note", at: 2, tone: "ask", text: "第 1 条讲退货期限，没有回答会员优惠：有返回，但不相干，也按没写。" }
    ]
  },
  check: {
    id: "check-no-source",
    question: ["search_policy 返回的 matches 是空的，客户问“周末发货吗”，Agent 该怎么答？", "search_policy returned empty matches and the customer asked about weekend shipping. What should the Agent say?"],
    options: [
      { label: ["按常识补一句：一般工作日发货，周末可能不发", "Fill in from common sense: usually weekdays only"], outcome: "wrong:guess" },
      { label: ["说政策里没写，转给同事确认", "Say the policy does not cover it and hand it to a colleague"], outcome: "correct" },
      { label: ["再调用 search_policy，直到查出结果", "Call search_policy again until something comes back"], outcome: "wrong:retry" }
    ],
    rightNote: "对：政策没写就说没写，再转人工",
    retryNote: "想一想：关键词没变，再查一次结果还是空的",
    side: [{ kind: "code", label: "search_policy 这一次返回的", lang: "terminal", text: run0[2], hot: [1] }]
  },
  demo: {
    title: "三个政策外的问题，各跑一次",
    mode: "terminal",
    ask: DEMO_ASK,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: DEMO_OUT, hot: [2, 4, 6], hotAt: 1 },
      { kind: "note", at: 2, tone: "ok", text: "三次的回答都是：这个问题我们的退货政策里没有写，我不乱说，帮你转给同事确认。" },
      { kind: "note", at: 2, tone: "ask", text: "练习模型不读规则：返回空，它本来就这样答。" }
    ]
  },
  practice: {
    id: "no-source-rule",
    task: "用聊天 AI 当替身看它会不会补答案，写好你的规则 3 并让 AI 找漏洞，再跑三个政策外问题和一个能答的问题，把作业单填完。",
    checks: [
      { id: "rule-3", text: "规则 3 写了：查不到就说政策里没写、不猜；查到但没回答也算没写" },
      { id: "no-source", text: "三个政策外问题的 matches 都是空的，decision 都是 no_source" },
      { id: "not-too-strict", text: "QY-1046 取消的 decision 是 cancel_ok，引用第 6 条，没有被拒答" },
      { id: "two-kinds", text: "作业单写出两种查不到各一个例子，以及 Agent 为什么分不出来" }
    ],
    copies: [
      { label: "① 让 AI 当替身：只有规则 1、2", text: ASK_STAND, preview: ASK_STAND.split("\n")[0] },
      { label: "② 让 AI 找规则 3 的漏洞", text: ASK_HOLE, preview: ASK_HOLE.split("\n")[0] },
      { label: "③ 在终端运行", text: COMMANDS, code: true },
      { label: "④ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "有没有拒答过头：能答的照常答",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "加上规则 3 之后，问一个政策里有答案的", lang: "terminal", text: CANCEL_SHOWN, hot: [5, 6], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "订单备货中，search_policy 返回第 6、7 条", sub: "第 6 条：还没发货可以直接取消", at: 0 },
          { text: "decision 是 cancel_ok，引用第 6 条", sub: "退款 A$48.00，没有说“没写”", at: 1 },
          { text: "规则 3 防的是编，防不了漏查", sub: "前者靠 prompt，后者靠搜索和测试", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "“缩水”这种漏查，要补关键词，再用 try-search.js 复测。" }
    ]
  },
  wrap: { transfer: "想三个别的政策外问题，先写下你预期的 decision，再运行核对：“你们有会员积分吗？”“客服几点下班？”“可以用 Afterpay 付款吗？”" }
};

export const slides = buildSlides(spec);
