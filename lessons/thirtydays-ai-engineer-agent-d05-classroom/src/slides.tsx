import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_EDGE, ASK_EDGE_SHOWN, ASK_LIMIT, ASK_LIMIT_SHOWN, COMMANDS, LOOP_RULES, OLD_REPEAT, OLD_WANDER, OLD_FOR, R_MAX, R_SEEN, R_UNKNOWN, RUN_BROKEN_TOOL, RUN_REPEAT, RUN_WANDER, RUN_WANDER_SHORT, STARTER, SWAP, TABLE, TRANSFER } from "./material";

/* Day 5 · 给循环加上步数上限和停下的规矩 (qingyou-agent: agent-loop.js, replays/repeat.json, wander.json, broken-tool.json). */

const lastLine = (run: string) => run.split("\n").at(-1) ?? "";
const command = (run: string) => run.split("\n")[0];
/** The command and its last line, as the learner sees at the bottom of the terminal. */
const tail = (run: string) => `${command(run)}\n${lastLine(run)}`;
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
    title: "给循环装上刹车",
    lead: "Day 4 的循环只有一个出口：模型不再要工具就停。今天加三条规矩：最多 5 步，同一个调用不问第二次，工具出错就停。",
    orbit: [
      { text: "max_steps", code: true },
      { text: "repeat_call", code: true },
      { text: "tool_error", code: true },
      { text: "end_turn", code: true },
      { text: "MAX_STEPS", code: true },
      { text: "5 个回放" }
    ],
    outcomeTitle: "五个回放，各停在该停的地方",
    outcome: [{ kind: "md", text: TABLE, small: true }]
  },
  idea: {
    title: "没有规矩时，循环会怎样",
    compact: true,
    left: [{ kind: "code", label: "Day 4 的循环：运行工具这一段", lang: "js", text: OLD_FOR, from: 29, hot: [32], hotAt: 2 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "repeat：同一个调用问了 3 次", sub: lastLine(OLD_REPEAT), at: 0 },
          { text: "wander：从 QY-1041 一路查到 QY-1047", sub: lastLine(OLD_WANDER), at: 1 },
          { text: "broken-tool：要了没有的工具 track_parcel，程序崩了", sub: "TypeError: Cannot read properties of undefined (reading 'run')", at: 2, flag: true }
        ]
      }
    ]
  },
  method: {
    title: "三条规矩，加一条，跑一次",
    wide: "left",
    left: [
      {
        kind: "steps",
        items: [
          { text: "步数上限：最多 5 步", sub: R_MAX, at: 0 },
          { text: "重复调用：同一个调用不问第二次", sub: R_SEEN, at: 1 },
          { text: "工具出错就停：先看工具在不在", sub: R_UNKNOWN, at: 2, flag: true }
        ]
      }
    ],
    right: [
      { kind: "code", at: 0, label: "跑 wander", lang: "terminal", text: tail(RUN_WANDER), hot: [2], hotAt: 0 },
      { kind: "code", at: 1, label: "跑 repeat", lang: "terminal", text: tail(RUN_REPEAT), hot: [2], hotAt: 1 },
      { kind: "code", at: 2, label: "跑 broken-tool", lang: "terminal", text: tail(RUN_BROKEN_TOOL), hot: [2], hotAt: 2 }
    ]
  },
  check: {
    id: "check-repeat",
    question: ["repeat 里模型第二次问了同样的 lookup_order QY-1043。三条规矩里哪一条会拦下它？", "In repeat, the model asks for the same lookup_order QY-1043 a second time. Which rule stops it?"],
    options: [
      { label: ["步数上限", "The step limit"], outcome: "wrong:max" },
      { label: ["重复调用：同一个调用不许问第二次", "The repeat rule: the same call may not be asked twice"], outcome: "correct" },
      { label: ["工具出错就停", "Stop when a tool fails"], outcome: "wrong:error" }
    ],
    rightNote: "对：工具名加参数一样，就是同一个调用，第 2 步就被拦下",
    retryNote: "想一想：lookup_order 是好的，问题是它被问了第二次",
    side: [{ kind: "code", label: "没有规矩时的 repeat", lang: "terminal", text: shortReturns(OLD_REPEAT), hot: [4, 6, 8] }]
  },
  demo: {
    title: "跑 wander：5 步到顶，自己停",
    mode: "terminal",
    ask: command(RUN_WANDER),
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: RUN_WANDER_SHORT.split("\n").filter((l) => l.includes("model asks") || l.startsWith("stop:")).join("\n"), hot: [6], hotAt: 1 },
      { kind: "note", at: 2, text: `没有规矩时是 ${lastLine(OLD_WANDER)}。现在 messages = 1 + 5 × 2 = 11。` }
    ]
  },
  practice: {
    id: "stop-rules",
    task: "先用旧循环跑 repeat、wander、broken-tool，再一条一条加规矩，每加一条跑对应的回放；最后五个回放都跑一遍，填作业单。",
    checks: [
      { id: "three", text: "repeat 是 repeat_call，wander 是 max_steps，broken-tool 是 tool_error" },
      { id: "unaffected", text: "where-1043 和 two-orders 仍是 stop: end_turn · steps: 2 · messages: 4" },
      { id: "who", text: "作业单“谁决定停的”：只有 end_turn 是模型，其余三个是程序" },
      { id: "predict", text: "MAX_STEPS 改成 3：先预测 wander，再运行，最后改回 5" }
    ],
    copies: [
      { label: "① 请 AI 看步数上限的位置", text: ASK_LIMIT, preview: ASK_LIMIT_SHOWN.split("\n")[0] },
      { label: "② 五个回放的命令", text: COMMANDS, code: true },
      { label: "③ 请 AI 找你没想到的情况", text: ASK_EDGE, preview: ASK_EDGE_SHOWN.split("\n")[0] },
      { label: "④ 作业单", text: STARTER, preview: "没有规矩时 · 我加的三条规矩 · 跑五个回放 · 换个条件" }
    ],
    finished: [
      { kind: "md", small: true, text: TABLE },
      { kind: "md", small: true, text: `## 换个条件\n${SWAP}` }
    ]
  },
  verify: {
    title: "完成后的循环：三条规矩落在哪几行",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "agent-loop.js 第 31–51 行", lang: "js", text: LOOP_RULES, from: 31, hot: [35, 39, 43, 51], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "第 33–36 行：同一个调用不许问第二次", sub: "seen 记下 key，见过就 repeat_call", at: 0 },
          { text: "第 37–45 行：运行工具包进 try / catch", sub: "工具不在或出错，就 tool_error", at: 1 },
          { text: "第 49–51 行：先看 stop，再数步数", sub: "step 到了 MAX_STEPS，就 max_steps", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "谁决定停的：只有 end_turn 是模型，其余三个都是程序。" }
    ]
  },
  wrap: { transfer: TRANSFER }
};

export const slides = buildSlides(spec);
