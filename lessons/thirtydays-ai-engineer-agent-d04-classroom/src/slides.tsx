import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_CHECK, ASK_EXPLAIN, ASK_EXPLAIN_SHOWN, COMMANDS, EXPLAIN, FIRST_REPLY, LOOP_BODY, REPLAY, RESULTS, RUN_1043, RUN_START, RUN_STAGED, RUN_TWO, START_LOOP, STARTER, TRANSFER } from "./material";

/* Day 4 · 把循环写成 30 行代码 (qingyou-agent: agent-loop.js, replays/where-1043.json, replays/two-orders.json). */

/** The cover shows the run with the long tool line shortened (… marks the cut). */
const [CMD, CUSTOMER, ASKS, , ANSWER, STOP] = RUN_1043.split("\n");
const COVER_RUN = [CMD, CUSTOMER, ASKS, '[1] tool returns: {"order_id":"QY-1043",…,"item":"落地灯",…,"delivered":"2026-12-05"}', ANSWER, STOP].join("\n");

/** Tool-return lines cut to order_id and item (… marks the cut); everything else is the real output. */
const shortReturns = (run: string) =>
  run
    .split("\n")
    .map((row) => {
      const m = row.match(/^(\[\d+\] tool returns: )(\{.*\})$/);
      if (!m) return row;
      const o = JSON.parse(m[2]) as { order_id: string; item: string };
      return `${m[1]}{"order_id":"${o.order_id}","item":"${o.item}",…}`;
    })
    .join("\n");

const spec: LessonSpec = {
  welcome: {
    title: "把循环写成 30 行代码",
    lead: "昨天你当 Agent 的手，查订单、贴结果。今天这双手交给 agent-loop.js：它读录好的模型回复，真的去查，再把结果贴回去。",
    orbit: [
      { text: "agent-loop.js", code: true },
      { text: "tool_use", code: true },
      { text: "tool_result", code: true },
      { text: "end_turn", code: true },
      { text: "messages", code: true },
      { text: "QY-1043" }
    ],
    outcomeTitle: "一个能跑的 agent-loop.js",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [6] }]
  },
  idea: {
    title: "模型每次回复都说一句：接着干，还是说完了",
    compact: true,
    left: [{ kind: "code", label: "replays/where-1043.json", lang: "json", text: REPLAY, hot: [15, 24], hotAt: 1 }],
    right: [
      { kind: "note", text: "这个文件就是模型的两条回复，按顺序录好。程序一条一条读，工具是真的在跑。" },
      {
        kind: "steps",
        items: [
          { text: "读模型这一次的回复", sub: "replay.replies[step]", at: 1 },
          { text: "stop_reason 是 tool_use：它要用工具", sub: "运行 lookup_order，查 QY-1043", at: 1 },
          { text: "把结果作为 tool_result 贴回去", sub: "昨天你手动贴的那一步", at: 2, flag: true },
          { text: "stop_reason 是 end_turn：它说完了", sub: "打印回答，循环停下", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "五个空，就是昨天你手上的五个动作",
    wide: "left",
    left: [{ kind: "code", label: "agent-loop.js 第 17–26 行（填之前）", lang: "js", text: START_LOOP, from: 17, hot: [19, 20, 21, 22, 23], hotAt: 1 }],
    right: [
      { kind: "code", at: 1, label: "一个空都没填，先跑一次", lang: "terminal", text: RUN_START, hot: [3], hotAt: 1 },
      { kind: "code", at: 2, label: "写完前三件，再跑一次", lang: "terminal", text: RUN_STAGED, hot: [3], hotAt: 2 },
      { kind: "note", at: 2, tone: "ask", text: "steps: 1，messages: 2：回复记进去了，工具还没跑，所以停在这里。" }
    ]
  },
  check: {
    id: "check-tool-use",
    question: ["模型这条回复的 stop_reason 是 tool_use，程序下一步做什么？", "This reply's stop_reason is tool_use. What does the program do next?"],
    options: [
      { label: ["把这条回复直接发给客户", "Send this reply to the customer"], outcome: "wrong:answer" },
      { label: ["运行它要的工具，把结果作为 tool_result 加回 messages", "Run the tool it asked for and add the result to messages as a tool_result"], outcome: "correct" },
      { label: ["停下循环，打印 stop", "Stop the loop and print stop"], outcome: "wrong:stop" }
    ],
    rightNote: "对：先跑工具，再把结果贴回去，循环接着转",
    retryNote: "想一想：tool_use 是模型在说“我还没说完，帮我查一下”",
    side: [{ kind: "code", label: "where-1043.json 的第一条回复", lang: "json", text: FIRST_REPLY, hot: [12] }]
  },
  demo: {
    title: "跑 two-orders：一条回复要了两次工具",
    mode: "terminal",
    ask: "$ node agent-loop.js replays/two-orders.json",
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: shortReturns(RUN_TWO).split("\n").slice(1).join("\n"), hot: [2, 4], hotAt: 1 },
      { kind: "note", at: 2, text: "messages: 4：客户的问题 1 条，模型的回复 2 条，工具结果 1 条。" }
    ]
  },
  practice: {
    id: "loop-run",
    task: "在 qingyou-agent 文件夹里先写前三件，跑出 steps: 1 · messages: 2；再写后两件，两个回放都跑到 end_turn；最后把作业单填完。",
    checks: [
      { id: "stage", text: "只写前三件时，两个回放都是 steps: 1 · messages: 2" },
      { id: "runs", text: "where-1043 和 two-orders 最后一行都是 stop: end_turn · steps: 2 · messages: 4" },
      { id: "real-tool", text: "tool returns 是 data/orders.json 里的真数据：落地灯，2026-12-05 送达" },
      { id: "why-four", text: "作业单写清 two-orders 为什么 messages 还是 4，不是 6" }
    ],
    copies: [
      { label: "① 请 AI 讲 while 之前的部分", text: ASK_EXPLAIN, preview: ASK_EXPLAIN_SHOWN.split("\n")[0] },
      { label: "② 在终端运行", text: COMMANDS, code: true },
      { label: "③ 请 AI 核对你写的循环体", text: ASK_CHECK, preview: "请只检查四点：id 对上、两个结果在同一条消息里、没再要工具会停、replay 用完会停" },
      { label: "④ 作业单", text: STARTER, preview: "我的环境 · 五件事的代码 · 运行结果 · 我的解释" }
    ],
    finished: [
      { kind: "md", small: true, text: `## 运行结果\n${RESULTS}` },
      { kind: "md", small: true, text: `## 我的解释\n${EXPLAIN.replace(/第 1 条回复/g, "第一条回复").replace(/第 2 条回复/g, "第二条回复")}` }
    ]
  },
  verify: {
    title: "填好的循环：20 行，五个动作",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "agent-loop.js 第 18–37 行", lang: "js", text: LOOP_BODY, from: 18, hot: [22, 36], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "第 19–21 行：取回复，取不到就停", sub: "replay_ended", at: 0 },
          { text: "第 22 行：回复记进 messages", sub: "assistant 消息", at: 1 },
          { text: "第 23–28 行：没有 tool_use 就打印回答", sub: "end_turn", at: 1 },
          { text: "第 29–35 行：逐个运行工具", sub: "包成 tool_result，id 对上", at: 2 },
          { text: "第 36 行：结果作为一条消息贴回", sub: "user 消息", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "where-1043 和 two-orders 都是：stop: end_turn · steps: 2 · messages: 4。" }
    ]
  },
  wrap: { transfer: TRANSFER }
};

export const slides = buildSlides(spec);
