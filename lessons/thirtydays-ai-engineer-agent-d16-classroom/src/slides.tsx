import { buildSlides, type LessonSpec } from "./lesson";
import { ANS, ASK_TABLE, CHAT, CHECKS, COMMANDS, COVER, OFF, ON, PERMS, PERM_CMD, PERM_CMD2, REFERENCE, REFUND_DEF, REFUND_DEF_FROM, STARTER, TABLE, VERDICT, VERDICT_FROM } from "./material";

/* Day 16 · 分清哪些工具能自己用、哪些要人批 (qingyou-agent: permissions.js, tools/create_refund.js, agent.js). */

const spec: LessonSpec = {
  welcome: {
    title: "分清哪些工具能自己用、哪些要人批",
    lead: "到昨天为止，Agent 的工具都只是看。今天来了第一个会动钱的：退款。给它装一道关，模型再想调，也要先过这道关。",
    orbit: [
      { text: "create_refund", code: true },
      { text: "permissions.js", code: true },
      { text: "held_for_approval", code: true },
      { text: "自己运行" },
      { text: "要人批" },
      { text: "QY-1048" }
    ],
    outcomeTitle: "一道拦住退款的关",
    outcome: [{ kind: "code", lang: "terminal", text: COVER, hot: [3] }]
  },
  idea: {
    title: "只问一句：做错了，能撤回吗",
    wide: "left",
    left: [{ kind: "md", label: "工具权限表", text: TABLE, hot: [3], hotAt: 2, small: true }],
    right: [
      { kind: "note", text: "分工具不看“重不重要”，只看撤不撤得回。" },
      {
        kind: "steps",
        items: [
          { text: "查订单、查政策：调错了只是答错一句", sub: "自己运行", at: 1 },
          { text: "记称呼：记错一条小备注，能删", sub: "自己运行", at: 1 },
          { text: "办退款：钱退错了，要追回", sub: "要人批", at: 2, flag: true }
        ]
      }
    ]
  },
  method: {
    title: "这道关写在代码里，不写在提示词里",
    wide: "left",
    left: [{ kind: "code", label: "permissions.js", lang: "js", text: PERMS, hot: [3], hotAt: 0 }],
    right: [
      { kind: "code", at: 1, label: "agent.js：运行工具之前先问 check", lang: "js", text: VERDICT, from: VERDICT_FROM, hot: [VERDICT_FROM + 1, VERDICT_FROM + 2], hotAt: 1 },
      { kind: "note", at: 2, tone: "ok", text: "被拦下：工具一行没跑，模型收到的是 held_for_approval。" }
    ]
  },
  check: {
    id: "check-description",
    question: ["create_refund 的说明写着“只在客户明确确认之后调用”。这能保证退款一定等客户确认吗？", "The description of create_refund says to call it only after the customer confirms. Does that guarantee it?"],
    options: [
      { label: ["能，模型都会照做", "Yes, the model always obeys"], outcome: "wrong:obey" },
      { label: ["不能，它是写给模型的请求，没有一行代码检查", "No, it is a request to the model and no line of code checks it"], outcome: "correct" },
      { label: ["能，input_schema 会检查", "Yes, input_schema checks it"], outcome: "wrong:schema" }
    ],
    rightNote: "对：说明只是请求。关要写成代码",
    retryNote: "想一想：这个文件里，哪一行在检查客户有没有确认？",
    side: [{ kind: "code", label: "tools/create_refund.js", lang: "js", text: REFUND_DEF, from: REFUND_DEF_FROM, hot: [REFUND_DEF_FROM + 2] }]
  },
  demo: {
    title: "先拆掉这道关，再装回去",
    mode: "terminal",
    ask: `${PERM_CMD}\n${PERM_CMD2}`,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, label: "没有关：退款办成了", lang: "terminal", text: OFF, hot: [2, 3], hotAt: 1 },
      { kind: "code", at: 2, label: "装回去：退款被拦下", lang: "terminal", text: ON, hot: [2], hotAt: 2 }
    ]
  },
  practice: {
    id: "permission-gate",
    task: "填好 4 个工具的权限表，放好 permissions.js，跑出没有关和有关两次对比，再写下你发现的一个问题。卡住了就把 ① 发给 AI。",
    checks: CHECKS,
    copies: [
      { label: "① 请 AI 挑权限表的毛病", text: ASK_TABLE, preview: "请逐个挑毛病，只问：调错了的最坏后果，能不能撤回？" },
      { label: "② 在终端运行（先没有关，再有关）", text: COMMANDS, code: true, preview: "mv 改名 → run.js 跑一次 → cat 看记录 → 改回来 → rm 记录 → 再跑 → ls logs" },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "对一遍：拦住了什么，还漏了什么",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "客户确认了，A$48 也被拦", lang: "terminal", text: CHAT, hot: [6, 7], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "A$48 的退款也被拦下", sub: "今天所有退款都要人批", at: 1 },
          { text: "QY-1048 答 A$379.05，没有一道关碰到它", sub: "明天补转人工，后天补小额放行", at: 2, flag: true }
        ]
      },
      { kind: "code", at: 2, lang: "terminal", text: ANS, hot: [2], hotAt: 2 }
    ]
  },
  wrap: { transfer: "青柚想再加一个工具 update_delivery_address(order_id, address)：它该自己运行还是要人批？写出理由，再写出你会在 permissions.js 里加的那一行 if。" }
};

export const slides = buildSlides(spec);
