import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_EXPLAIN, COMMANDS, COVER_RUN, DIST, EVAL_RESULT, LOG_AND_STATS, LOG_JS, RECORD, REFERENCE, STARTER, STATS_COUNT, TABLE, TIMEOUT_TAIL } from "./material";

/* Day 28 · 上线以后每天看什么 (qingyou-agent: log.js, stats.js, logs/runs.jsonl). */
const FAILED_LINE = DIST.split("\n").findIndex((l) => l.startsWith("tool_failed")) + 1;

const spec: LessonSpec = {
  welcome: {
    title: "上线以后每天看什么",
    lead: "Agent 坏的时候往往照样回答，只是答错了，或者每次多花了钱。今天给每次运行留一行记录，学会每天看 4 个数。",
    orbit: [
      { text: "runs.jsonl", code: true },
      { text: "stats.js", code: true },
      { text: "stopReason", code: true },
      { text: "decision", code: true },
      { text: "handedOff", code: true },
      { text: "25 次运行" }
    ],
    outcomeTitle: "每天要看的 4 个数",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [4] }]
  },
  idea: {
    title: "每次运行留一行，不留 trace",
    compact: true,
    left: [{ kind: "code", label: "log.js", lang: "js", text: LOG_JS, hot: [6], hotAt: 1 }],
    right: [
      { kind: "note", text: "每次运行结束，往 logs/runs.jsonl 追加一行。写之前去掉 trace，完整过程用 node run.js 重跑。" },
      { kind: "code", at: 2, label: "logs/runs.jsonl 里真实的一行", lang: "json", text: RECORD, hot: [7, 8], hotAt: 2 }
    ]
  },
  method: {
    title: "4 个数是怎么数出来的",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "stats.js 第 14–22 行", lang: "js", text: STATS_COUNT, from: 14, hot: [14, 15, 16], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "completed：stopReason 是 end_turn", sub: "走到了结尾", at: 0 },
          { text: "handed to a person：handedOff 为 true", sub: "调用了 handoff_to_human", at: 1 },
          { text: "stopped early：stopReason 不是 end_turn", sub: "出错、重复调用或步数上限", at: 1, flag: true },
          { text: "average cost：只算填了价格的运行", sub: "练习模型的价格是 0", at: 2 }
        ]
      }
    ]
  },
  check: {
    id: "check-timeout",
    question: ["工具超时一次，Agent 回答“暂时查不到”。4 个数里 completed 会怎么变？", "A tool times out once and the agent answers “cannot check right now”. What happens to completed?"],
    options: [
      { label: ["算出错，completed 变低", "It counts as an error, so completed goes down"], outcome: "wrong:error" },
      { label: ["仍算 completed，因为这次运行照样走到了结尾", "It still counts as completed, because the run reached the end"], outcome: "correct" },
      { label: ["stopped early 加 1", "stopped early goes up by one"], outcome: "wrong:early" }
    ],
    rightNote: "对：Agent 老实回答了，stopReason 还是 end_turn，4 个数里看不出来",
    retryNote: "想一想：completed 数的是哪个字段？这次运行最后的 stopReason 是什么？",
    side: [{ kind: "code", label: "FAKE_TIMEOUT=QY-1043 的那次运行", lang: "terminal", text: TIMEOUT_TAIL, hot: [3] }]
  },
  demo: {
    title: "跑一天的测试，再看数字",
    mode: "terminal",
    ask: "$ node eval.js\n$ node stats.js",
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: EVAL_RESULT, hot: [1, 3], hotAt: 1 },
      { kind: "note", at: 2, text: "20 条测试，22 次运行：T18、T19 各两轮。转人工 2 次：T14、T15。" }
    ]
  },
  practice: {
    id: "stats-run",
    task: "把 log.js 和 stats.js 放好，跑全部测试，再造几种运行看 node stats.js，最后写出一行记录的含义和每个数动了先查什么。",
    checks: [
      { id: "stats-runs", text: "跑完测试再手动跑 3 次：node stats.js 是 runs: 25，转人工 3" },
      { id: "blind-spot", text: "工具超时那次仍算 completed，作业单写明 100% 不等于答对" },
      { id: "read-table", text: "读数表里每个数都对应一个具体文件或字段" },
      { id: "log-fields", text: "作业单写出一行记录每个字段的含义，并说明为什么没有 trace" }
    ],
    copies: [
      { label: "① 请 AI 讲一遍 log.js 和 stats.js", text: `${ASK_EXPLAIN}${LOG_AND_STATS}`, preview: ASK_EXPLAIN.split("\n")[0].slice(0, 60) + "…" },
      { label: "② 在终端运行", text: COMMANDS, preview: COMMANDS.split("\n").slice(0, 3).join("\n"), code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "补上盲区：看 decision 的分布",
    compact: true,
    left: [{ kind: "code", label: "25 次运行的 decision 分布", lang: "terminal", text: DIST, hot: [FAILED_LINE], hotAt: 1 }],
    right: [
      { kind: "md", at: 1, label: "读数表（每个数动了先查什么）", text: TABLE, small: true, hot: [1], hotAt: 1 },
      { kind: "note", at: 2, text: "查没有运行的一天，会看到 NaN%：0 除以 0，不是出错。日期按 UTC。" }
    ]
  },
  wrap: { transfer: "明天 10 次运行里转人工从 1 次变成 3 次，其他数字没变：写出你先查哪个文件、哪个字段、对照哪几条测试，以及什么情况下算正常。" }
};

export const slides = buildSlides(spec);
