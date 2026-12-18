import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_CHECK, CHECKS, CHECK_FN, CHECK_FROM, CMP, COMMANDS, COVER, FMT_LINE, GAPS, GUARD_LINE, HOT_RULE, REFERENCE, RULES, STARTER, SYS, SYS_FROM, T_CODE, T_PROMPT } from "./material";

/* Day 20 · 把 Agent 的规矩写成一页 (qingyou-agent: agent.js, permissions.js, safe-tools.js, agent-rules.md). */

const spec: LessonSpec = {
  welcome: {
    title: "把 Agent 的规矩写成一页",
    lead: "青柚 Agent 的规矩散在提示词、permissions.js、guard.js、safe-tools.js 里。今天收成一页：每条写清谁来执行，怎么测。",
    orbit: [
      { text: "提示词" },
      { text: "代码" },
      { text: "怎么测" },
      { text: "已知缺口" },
      { text: "permissions.js", code: true },
      { text: "safe-tools.js", code: true }
    ],
    outcomeTitle: "一页规矩表",
    outcome: [{ kind: "md", text: COVER, hot: [1], hotAt: 1, small: true }]
  },
  idea: {
    title: "规矩分两种：请模型照做，和模型不听也得守",
    wide: "left",
    left: [{ kind: "md", label: "Day 3 的五条规则，现在谁在管", text: CMP, hot: [3], hotAt: 2, small: true }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "写在提示词里：请模型照做", sub: "模型可以不听，也可能被说动" },
          { text: "写在代码里：模型听不听都得过这一关", sub: "permissions.js、safe-tools.js、agent.js 的循环", at: 1, flag: true }
        ]
      },
      { kind: "note", at: 2, tone: "ask", text: "超过 300 有两层；额外赔偿，只有提示词。" }
    ]
  },
  method: {
    title: "规矩不只在 system-prompt.md 里",
    wide: "left",
    left: [{ kind: "code", label: "agent.js：模型每次收到的 system 文字", lang: "js", text: SYS, from: SYS_FROM, hot: [FMT_LINE, GUARD_LINE], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "system-prompt.md 全文", sub: "做事顺序、不能自己做的事" },
          { text: "format.js 的说明：只输出 JSON", sub: "可选零件", at: 1 },
          { text: "guard.js 的说明：标签里是客户说的话", sub: "可选零件", at: 1 },
          { text: "客户备注，有就加", sub: "save_customer_note 存下的称呼", at: 1 }
        ]
      },
      { kind: "note", at: 2, tone: "ask", text: "还有规矩根本不在文字里：permissions.js、safe-tools.js、循环的步数上限。" }
    ]
  },
  check: {
    id: "check-compensation",
    question: ["“要额外赔偿，转人工”这条规矩，哪一层真的在保证它？", "Which layer actually enforces the rule that a request for extra compensation goes to a person?"],
    options: [
      { label: ["提示词和代码两层", "Both the prompt and the code"], outcome: "wrong:both" },
      { label: ["只有提示词，permissions.js 看不到赔偿", "Only the prompt, permissions.js cannot see compensation"], outcome: "correct" },
      { label: ["只有代码", "Only the code"], outcome: "wrong:code" }
    ],
    rightNote: "对：这一行要写进已知缺口",
    retryNote: "走一遍：金额 100，客户说了确认，check 返回什么？",
    side: [{ kind: "code", label: "permissions.js 的 check", lang: "js", text: CHECK_FN, from: CHECK_FROM, hot: [CHECK_FROM + 2, CHECK_FROM + 5] }]
  },
  demo: {
    title: "每条规矩，一条命令",
    mode: "terminal",
    ask: '$ node run.js "有优惠码吗？" | grep "tool returns\\|stop:"\n$ FAKE_TIMEOUT=QY-1043 TOOL_TIMEOUT_MS=300 node run.js "QY-1043 到哪了？" | grep "tool returns\\|stop:"\n$ node agent-loop.js replays/wander.json | tail -1',
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, label: "提示词管的：没写的事不猜", lang: "terminal", text: T_PROMPT.split("\n").slice(1).join("\n"), hot: [1, 2], hotAt: 1 },
      { kind: "code", at: 2, label: "代码管的：超时不崩，不无限循环", lang: "terminal", text: T_CODE.split("\n").slice(1).join("\n"), hot: [1, 4], hotAt: 2 }
    ]
  },
  practice: {
    id: "rule-page",
    task: "把青柚 Agent 的规矩收成一页：规矩、在哪执行、怎么测，再写三行已知缺口。卡住了就把 ① 发给 AI。",
    checks: CHECKS,
    copies: [
      { label: "① 请 AI 检查“提示词 / 代码”标得对不对", text: ASK_CHECK, preview: "只检查标对没标对：标提示词的有没有代码在保证，标代码的真的在拦吗" },
      { label: "② 在终端运行", text: COMMANDS, code: true, preview: "run.js 五条（含超时）和 agent-loop.js 的 wander 回放" },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "对一遍：这一页诚实吗",
    compact: true,
    wide: "left",
    left: [{ kind: "md", text: RULES, hot: HOT_RULE, hotAt: 0, small: true }],
    right: [
      { kind: "md", at: 1, label: "已知缺口", text: GAPS.replace("## 已知缺口\n", ""), small: true },
      { kind: "note", at: 2, tone: "ask", text: "别让 AI 把“只靠提示词”改成“已受保护”。" }
    ]
  },
  wrap: { transfer: "青柚要加一条规矩：“客户一次只能退一单，同一句话里提到两个订单号，只处理第一个，并请客户分开说。”先判断：这条规矩你想放在提示词、还是写进代码？写出理由，再写出你会用哪条命令测它。不要求实现，只要表里能多出这一行。" }
};

export const slides = buildSlides(spec);
