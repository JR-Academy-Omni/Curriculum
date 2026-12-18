import { buildSlides, type LessonSpec } from "./lesson";
import { A1045, A1048, ASK_RULE, BEFORE_1043, BEFORE_1048, CAT, CHECKS, COMMANDS, COVER, DESC, DESC_FROM, REFERENCE, RULE, RUN, RUN_FROM, STARTER, TABLE } from "./material";

/* Day 17 · 该转人工的时候转人工 (qingyou-agent: tools/handoff_to_human.js, system-prompt.md). */

const spec: LessonSpec = {
  welcome: {
    title: "该转人工的时候转人工",
    lead: "昨天发现的洞：QY-1048 想退货，模型答退回 379.05 澳元，一道关都没碰到。今天给它一条认输的路：把事情交给人，并留下记录。",
    orbit: [
      { text: "handoff_to_human", code: true },
      { text: "handoffs.jsonl", code: true },
      { text: "system-prompt.md", code: true },
      { text: "超过 A$300" },
      { text: "转人工" },
      { text: "QY-1048" }
    ],
    outcomeTitle: "一条规则，一份队列",
    outcome: [{ kind: "code", lang: "terminal", text: COVER, hot: [2, 3] }]
  },
  idea: {
    title: "工具只是能力，什么时候用要写在规则里",
    wide: "left",
    left: [
      { kind: "code", label: "模型读到的说明", lang: "js", text: DESC, from: DESC_FROM },
      { kind: "code", at: 1, label: "它真正做的事", lang: "js", text: RUN, from: RUN_FROM, hot: [RUN_FROM + 2], hotAt: 1 }
    ],
    right: [
      { kind: "note", text: "转人工不是魔法：往一个文件里追加一行。" },
      {
        kind: "steps",
        items: [
          { text: "三种情况会转", sub: "退款超过 A$300；价格以外的赔偿；政策没答案又必须处理" },
          { text: "案子放进 logs/handoffs.jsonl", sub: "时间、订单号、原因，同事照这个队列接着办", at: 1 },
          { text: "自己运行，不用批", sub: "不动钱，多转一个，同事看一眼就能关掉", at: 2, flag: true }
        ]
      }
    ]
  },
  method: {
    title: "先看问题，再把规则写成数字加动作",
    wide: "left",
    left: [{ kind: "code", label: "工具在了，规则还没写", lang: "terminal", text: BEFORE_1048, hot: [4], hotAt: 0 }],
    right: [
      { kind: "code", at: 1, label: "system-prompt.md 新加的一节", lang: "md", text: RULE },
      {
        kind: "steps",
        at: 2,
        items: [
          { text: "一个数字", sub: "超过 A$300，不写“金额较大”" },
          { text: "一个动作", sub: "用 handoff_to_human 转给同事" },
          { text: "一句不自己承诺", sub: "模型不替同事拍板", flag: true }
        ]
      }
    ]
  },
  check: {
    id: "check-lucky",
    question: ["没写规则时，QY-1043 想要额外赔偿 100 元，模型也转了人工。为什么？", "With no rule written, the model still handed off QY-1043's request for 100 extra. Why?"],
    options: [
      { label: ["提示词里已经写了转人工的规则", "The prompt already had a handoff rule"], outcome: "wrong:prompt" },
      { label: ["search_policy 恰好查到了政策第 8 条", "search_policy happened to find clause 8"], outcome: "correct" },
      { label: ["模型自己知道该转", "The model knew on its own"], outcome: "wrong:knows" }
    ],
    rightNote: "对：是碰巧查到第 8 条，不是规则在起作用",
    retryNote: "想一想：右边第二步，search_policy 查到了什么？",
    side: [{ kind: "code", label: "规则还没写时跑 QY-1043", lang: "terminal", text: BEFORE_1043, hot: [4] }]
  },
  demo: {
    title: "规则写好之后：一段该转，一段不该转",
    mode: "terminal",
    ask: '$ node run.js "QY-1048 想退货" | grep "handoff_to_human\\|stop:"\n$ node run.js "QY-1045 想退货" | grep "handoff_to_human\\|stop:"\n$ cat logs/handoffs.jsonl',
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, label: "该转：QY-1048 想退货", lang: "terminal", text: A1048, hot: [1, 2], hotAt: 1 },
      { kind: "code", at: 2, label: "不该转：QY-1045 想退货", lang: "terminal", text: A1045 },
      { kind: "code", at: 2, label: "队列文件", lang: "terminal", text: CAT, hot: [1], hotAt: 2 }
    ]
  },
  practice: {
    id: "handoff-rule",
    task: "把 handoff_to_human.js 放进 tools，在 system-prompt.md 里加转人工的规则，跑四段对话，再填完作业单。卡住了就把 ① 发给 AI。",
    checks: CHECKS,
    copies: [
      { label: "① 请 AI 找规则里含糊的地方", text: ASK_RULE, preview: "只指出问题：条件含不含糊、漏了什么、和做事顺序冲不冲突" },
      { label: "② 在终端运行四段对话", text: COMMANDS, code: true, preview: "四条 node run.js（两条该转，两条不该转），再 cat logs/handoffs.jsonl" },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "对一遍：四段对话各走哪条路",
    wide: "left",
    left: [{ kind: "md", label: "四段对话的处理结果", text: TABLE, hot: [0, 1], hotAt: 0, small: true }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "该转的两段：用了 handoff_to_human，队列有行", sub: "decision: handoff", at: 1 },
          { text: "不该转的两段：照常回答，队列没有新增", sub: "return_ok、return_quality", at: 1 }
        ]
      },
      { kind: "note", at: 2, tone: "ask", text: "边缘：标价 305，扣运费后退 295.05。按标价还是按退款金额算，由你写进规则。" }
    ]
  },
  wrap: { transfer: "青柚要加第二条规则：客户在对话里提到“投诉”或“律师”，不管订单多少钱，都转人工。用今天的做法加一条规则，再编两段对话（一段该转，一段不该转，比如只问订单到哪了），跑出结果，写下哪一段让你犹豫。" }
};

export const slides = buildSlides(spec);
