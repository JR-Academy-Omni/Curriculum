import { buildSlides, type LessonSpec } from "./lesson";
import { AGENT_NOTES, ASK_READ, COMMANDS, GATE_LINE, NOTES_FILE, REFERENCE, RUN_FN, RUN_FN_GATED, RUN_NOCUSTOMER, RUN_RECALL, RUN_SAVE, RUN_TRY, STARTER, TRY_CMD, TRY_NOTE } from "./material";

/* Day 15 · 跨会话记住客户的偏好 (qingyou-agent: tools/save_customer_note.js, data/customer-notes.json, agent.js readNotes). */

const SAVE_OUT = RUN_SAVE.split("\n").slice(1).join("\n");
const RECALL = RUN_RECALL.split("\n");
const COVER = [SAVE_OUT, RECALL[0], RECALL[1]].join("\n");
const DEMO_FILE = [SAVE_OUT, NOTES_FILE].join("\n");

const spec: LessonSpec = {
  welcome: {
    title: "跨会话记住客户的偏好",
    lead: "昨天的记忆关掉 chat.js 就没了。今天把客户要求记住的事写进文件，下次开口前先读出来，再亲手加一道不许记的门。",
    orbit: [
      { text: "customer-notes.json", code: true },
      { text: "save_customer_note", code: true },
      { text: "ctx.customer", code: true },
      { text: "CUSTOMER", code: true },
      { text: "not_allowed", code: true },
      { text: "Tom" }
    ],
    outcomeTitle: "新开一次运行，它叫 Tom",
    outcome: [{ kind: "code", lang: "terminal", text: COVER, hot: [5] }]
  },
  idea: {
    title: "备注记在谁名下，由程序定，不由模型定",
    compact: true,
    left: [{ kind: "code", label: "tools/save_customer_note.js 第 21–29 行", lang: "js", text: RUN_FN, from: 21, hot: [21, 22], hotAt: 1 }],
    right: [
      { kind: "note", text: "工具的参数里只有 note：一条简短的偏好。没有“这是谁的”这一项。" },
      {
        kind: "steps",
        items: [
          { text: "客户是谁，来自 ctx.customer", sub: "chat.js 从命令里的 CUSTOMER 读出", at: 1 },
          { text: "没有 customer，工具拒绝写入", sub: "返回 no_customer", at: 1 },
          { text: "写进 data/customer-notes.json", sub: "每位客户最多 5 条，同样的话不重复存", at: 2, flag: true }
        ]
      }
    ]
  },
  method: {
    title: "写进文件，下次开口前先读出来",
    wide: "left",
    left: [{ kind: "code", label: "agent.js 第 48–51 行", lang: "js", text: AGENT_NOTES, from: 48, hot: [49, 50], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "写：客户说“叫我 Tom”，模型调用 save_customer_note", sub: "工具把这句偏好存进 Tom 名下", at: 0 },
          { text: "读：下次先 readNotes(customer)", sub: "有备注，就逐行接在 system prompt 末尾", at: 1 },
          { text: "所以这次运行是全新的，称呼还在", sub: "它是从文件里读回来的", at: 1 }
        ]
      },
      { kind: "note", at: 2, tone: "ask", text: "工具描述里写的“不存订单号、地址、付款信息”，只是写给模型看的话，程序并不拦。" }
    ]
  },
  check: {
    id: "check-recorded",
    question: ["没带 CUSTOMER 直接运行，工具返回了 no_customer，回答却说“好的，我记下了”。怎么判断它到底记没记？", "Run without CUSTOMER: the tool returns no_customer but the reply says it saved the note. How do you tell whether it really did?"],
    options: [
      { label: ["回答说记下了，就是记下了", "The reply says it saved it, so it did"], outcome: "wrong:answer" },
      { label: ["看工具那一行和备注文件，不看回答", "Read the tool line and the notes file, not the reply"], outcome: "correct" },
      { label: ["decision 是 noted，就是记下了", "decision is noted, so it was saved"], outcome: "wrong:decision" }
    ],
    rightNote: "对：回答是模型说的话，工具那一行才是真正发生的事",
    retryNote: "想一想：工具那一行写着什么？备注文件里有 Tom 吗？",
    side: [{ kind: "code", label: "node run.js，不带 CUSTOMER", lang: "terminal", text: RUN_NOCUSTOMER, hot: [4] }]
  },
  demo: {
    title: "说一次“叫我 Tom”，再开一次新运行",
    mode: "terminal",
    ask: "$ CUSTOMER=Tom node chat.js \"以后叫我 Tom 就好，记住哦\"\n$ cat data/customer-notes.json\n$ CUSTOMER=Tom node chat.js \"QY-1042 到哪了？\"",
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: DEMO_FILE, hot: [3, 6], hotAt: 1 },
      { kind: "code", at: 2, lang: "terminal", text: RECALL[1], hot: [1], hotAt: 2 },
      { kind: "note", at: 2, text: "不带 CUSTOMER 或换成 Priya 再问，回答里就没有 Tom。" }
    ]
  },
  practice: {
    id: "notes-run",
    task: "把 save_customer_note.js 放进 tools/，用 CUSTOMER=Tom 让它记住称呼，新开一次运行核对；再给工具加那道不许存的门，用 try-note.js 试一遍，最后填完作业单。",
    checks: [
      { id: "saved", text: "备注文件里 Tom 名下只有一条：称呼：Tom" },
      { id: "recalled", text: "只有 CUSTOMER=Tom 那次回答以 “Tom，” 开头，不带 CUSTOMER 和 Priya 都没有" },
      { id: "gate", text: "加了那道门：带订单号、长数字的被拒绝，称呼和联系时间照常存" },
      { id: "doc", text: "作业单写清存什么、不存什么，以及备注记在谁名下是程序定的" }
    ],
    copies: [
      { label: "① 请 AI 带你读这个工具", text: `${ASK_READ}${RUN_FN}`, preview: ASK_READ.split("\n")[0] },
      { label: "② 在终端运行", text: COMMANDS, preview: COMMANDS.split("\n").slice(0, 2).join("\n"), code: true },
      { label: "③ 那道门，和 try-note.js", text: `在 if (!ctx.customer) 那一行后面加：\n${GATE_LINE}\n\ntry-note.js：\n${TRY_NOTE}\n\n运行：\n${TRY_CMD}`, preview: GATE_LINE, code: true },
      { label: "④ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "加了门之后：该存的存，不该存的挡",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "tools/save_customer_note.js 第 21–30 行", lang: "js", text: RUN_FN_GATED, from: 21, hot: [23], hotAt: 1 }],
    right: [
      { kind: "code", at: 1, label: "node try-note.js …", lang: "terminal", text: RUN_TRY, hot: [2, 3], hotAt: 1 },
      { kind: "note", at: 2, tone: "ask", text: "“地址：乔治街”存进去了：地址没有数字，正则看不出来。这道门只是最后一层。" }
    ]
  },
  wrap: { transfer: "换一位客户：CUSTOMER=Priya 说“以后叫我 Pri 就好，记住哦”，再问 QY-1045 到哪了。先预测称呼出现在哪些回答里，再用 CUSTOMER=Tom 问同一单，确认 Tom 的回答里没有 Pri。" }
};

export const slides = buildSlides(spec);
