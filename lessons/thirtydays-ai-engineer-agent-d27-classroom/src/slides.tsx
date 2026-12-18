import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_EXPLAIN, COMMANDS, COVER_RUN, CURL_ASK, DEMO_RESULT, DOORS, REFERENCE, SERVER, SRV_BODY, SRV_LISTEN, SRV_POST, SRV_STATE, STARTER, TAB_B, TURNS } from "./material";

/* Day 27 · 给 Agent 一个网页聊天界面 (qingyou-agent: server.js, public/chat.html). */

const spec: LessonSpec = {
  welcome: {
    title: "给 Agent 一个网页聊天界面",
    lead: "命令行只有你自己会用。今天把 Agent 放到一个本机网页后面，每个标签页一段独立对话，再亲手数一数：离给真客户用还差哪几样。",
    orbit: [
      { text: "server.js", code: true },
      { text: "chat.html", code: true },
      { text: "session", code: true },
      { text: "POST /chat", code: true },
      { text: "127.0.0.1", code: true },
      { text: "QY-1042" }
    ],
    outcomeTitle: "一个能打开的聊天页面",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [2] }]
  },
  idea: {
    title: "每个标签页一个 session",
    compact: true,
    left: [{ kind: "code", label: "server.js 第 24–31 行", lang: "js", text: SRV_POST, from: 24, hot: [26, 29], hotAt: 1 }],
    right: [
      { kind: "note", text: "页面每发一句话，就是一次 POST /chat。服务器要先认出：这句话是谁的。" },
      {
        kind: "steps",
        items: [
          { text: "第一次发送没有 session", sub: "服务器新建一段对话，给它一个编号", at: 1 },
          { text: "回答里带着 session 回到页面", sub: "页面把它存起来", at: 1 },
          { text: "下一句带着编号回来", sub: "服务器认得，就接上同一段记录", at: 2, flag: true },
          { text: "runTurn 让 Agent 接着答", sub: "回答、decision、tools 一起返回", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "能打开，不等于能给真客户用",
    wide: "left",
    left: [
      { kind: "code", label: "server.js 第 9–10 行", lang: "js", text: SRV_STATE, from: 9, hot: [10], hotAt: 1 },
      { kind: "code", label: "server.js 第 24 行", lang: "js", text: SRV_BODY, from: 24, hot: [24], hotAt: 2 },
      { kind: "code", label: "server.js 第 40 行", lang: "js", text: SRV_LISTEN, from: 40 }
    ],
    right: [
      {
        kind: "steps",
        items: [
          { text: "没有登录：谁都能输入订单号", sub: "要先确认对方是这个订单的客户", at: 1 },
          { text: "没有限流：每条消息调用一次模型", sub: "用自己的 key，就是自己的账单", at: 1 },
          { text: "对话存在内存的 Map 里", sub: "重启就没了，也越攒越多", at: 2 },
          { text: "customer 是请求里自己填的", sub: "谁都能冒充别人；还缺 HTTPS", at: 2, flag: true }
        ]
      }
    ]
  },
  check: {
    id: "check-two-tabs",
    question: ["再开一个新标签页，只输入“那我能取消吗？”，它会怎么答？", "You open a new tab and type only “can I cancel it?”. What does it answer?"],
    options: [
      { label: ["接着标签页 A 的话，说 QY-1042 在运输中不能取消", "It continues tab A and says QY-1042 is in transit and cannot be cancelled"], outcome: "wrong:shared" },
      { label: ["请你把订单号发过来，因为这个标签页没有前面的记录", "It asks you for the order number, because this tab has no earlier record"], outcome: "correct" },
      { label: ["返回 400，因为这句话不合格", "It returns 400 because the message is not valid"], outcome: "wrong:error" }
    ],
    rightNote: "对：新标签页没有 session，服务器给它新开一段对话",
    retryNote: "想一想：第二个标签页有没有 session 编号？服务器靠什么找回记录？",
    side: [
      { kind: "card", label: "标签页 A", text: "QY-1042 到哪了？ → 那我能取消吗？", tone: "doc" },
      { kind: "card", label: "标签页 B（新开的）", text: "那我能取消吗？ → ？", tone: "case" }
    ]
  },
  demo: {
    title: "起服务，发一条 QY-1043",
    mode: "terminal",
    ask: CURL_ASK,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: DEMO_RESULT, hot: [1], hotAt: 1 },
      { kind: "note", at: 2, text: "decision 是 where_is，tools 只有 lookup_order，页面灰字显示的就是它。" }
    ]
  },
  practice: {
    id: "web-run",
    task: "把 server.js 和 chat.html 放好，起服务，在页面里聊三轮并截图，再开一个新标签页，最后列出放到网上前还缺什么。",
    checks: [
      { id: "page-opens", text: "终端打印 http://localhost:3000 · mode: mock，浏览器看到“青柚家居 · 在线客服”" },
      { id: "three-turns", text: "三轮对话：第二轮没再问订单号，灰字是 lookup_order → search_policy" },
      { id: "two-tabs", text: "新标签页问“那我能取消吗？”，它请你发订单号" },
      { id: "gaps", text: "作业单列出至少 4 条上线前还缺的，每条对应 server.js 的一个事实" }
    ],
    copies: [
      { label: "① 请 AI 讲一遍 server.js", text: `${ASK_EXPLAIN}${SERVER}`, preview: ASK_EXPLAIN.split("\n")[0].slice(0, 60) + "…" },
      { label: "② 在终端运行", text: COMMANDS, preview: COMMANDS.split("\n").slice(0, 2).join("\n"), code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "三轮对话和三道门",
    compact: true,
    left: [
      { kind: "code", label: "三轮：用了哪些工具，decision 是什么", lang: "terminal", text: TURNS, hot: [4], hotAt: 1 },
      { kind: "code", at: 1, label: "新标签页的回答", lang: "terminal", text: TAB_B }
    ],
    right: [
      { kind: "code", at: 2, label: "三道门", lang: "terminal", text: DOORS, hot: [2, 4, 6], hotAt: 2 },
      { kind: "note", at: 2, text: "空消息 400，超过 2000 字 400，不存在的地址 404。" }
    ]
  },
  wrap: { transfer: "同事的电脑上 3000 端口被占了：不改代码，只改启动命令，让页面在 3100 端口打开，并确认它能回答 QY-1043。" }
};

export const slides = buildSlides(spec);
