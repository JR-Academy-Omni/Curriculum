import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_TEST, CHECKS, CHECK_FN, CHECK_FROM, COMMANDS, CONFIRM, CONFIRM_FROM, COVER, HOLE, REFERENCE, RULE, STARTER, TEST, TEST_OUT, TURN1, TURN2 } from "./material";

/* Day 18 · 退款前先跟客户确认 (qingyou-agent: permissions.js final, system-prompt.md, chat.js). */

const spec: LessonSpec = {
  welcome: {
    title: "退款前先跟客户确认",
    lead: "昨天的门把所有退款都拦下，连 A$48 的取消也要人批。今天分两层：小额又确认过的自己办，大额永远交给人。",
    orbit: [
      { text: "permissions.js", code: true },
      { text: "CONFIRM", code: true },
      { text: "refund_done", code: true },
      { text: "A$300" },
      { text: "确认" },
      { text: "QY-1046" }
    ],
    outcomeTitle: "先问，再办，留记录",
    outcome: [{ kind: "code", lang: "terminal", text: COVER, hot: [3, 4] }]
  },
  idea: {
    title: "三层判断，顺序别反",
    wide: "left",
    left: [
      { kind: "code", label: "permissions.js 的 check", lang: "js", text: CHECK_FN, from: CHECK_FROM, hot: [CHECK_FROM + 1, CHECK_FROM + 2], hotAt: 0 },
      { kind: "code", at: 2, label: "确认词只有三个", lang: "js", text: CONFIRM, from: CONFIRM_FROM }
    ],
    right: [
      {
        kind: "steps",
        items: [
          { text: "不是退款的工具：直接放行", sub: "查订单、查政策不用等" },
          { text: "超过 A$300：拦下，客户说什么都一样", sub: "大额永远交给人", flag: true },
          { text: "其余：客户最新一句里要有确认词", sub: "上一轮说过的不算", at: 1 }
        ]
      },
      { kind: "note", at: 2, tone: "ask", text: "“好的”不是确认词，想放宽就明确加词。" }
    ]
  },
  method: {
    title: "不经过模型，直接测这道关",
    wide: "left",
    left: [{ kind: "code", label: "test-permissions.mjs", lang: "js", text: TEST }],
    right: [
      { kind: "code", at: 1, label: "四种情况的结果", lang: "terminal", text: TEST_OUT, hot: [4], hotAt: 2 },
      { kind: "note", at: 2, text: "客户说了确认，A$389 仍然被拦：大额不靠一句话放行。" }
    ]
  },
  check: {
    id: "check-two-layers",
    question: ["提示词里已经写了“先报金额，等客户确认再退款”。permissions.js 还需要检查确认词吗？", "The prompt already says to ask for confirmation first. Does permissions.js still need to check for a confirmation word?"],
    options: [
      { label: ["不需要，提示词已经要求了", "No, the prompt already asks for it"], outcome: "wrong:skip" },
      { label: ["需要，提示词是请求，代码才是最后的保证", "Yes, the prompt is a request and the code is the final guarantee"], outcome: "correct" },
      { label: ["需要，因为练习模型读不懂提示词", "Yes, because the practice model cannot read prompts"], outcome: "wrong:mock" }
    ],
    rightNote: "对：提示词管体验，代码管保证",
    retryNote: "想一想：模型要是漏问了，直接调了 create_refund，谁来拦？",
    side: [{ kind: "code", label: "system-prompt.md 里的这一行", lang: "md", text: RULE }]
  },
  demo: {
    title: "完整的一次取消：先问，再办",
    mode: "terminal",
    ask: '$ node chat.js "QY-1046 我不想要了，帮我取消" "确认"\n$ cat logs/refunds.jsonl',
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, label: "第一轮：先报金额，问客户", lang: "terminal", text: TURN1, hot: [2, 3], hotAt: 1 },
      { kind: "code", at: 2, label: "第二轮：客户说确认，退款办成", lang: "terminal", text: TURN2, hot: [3, 5], hotAt: 2 }
    ]
  },
  practice: {
    id: "confirm-gate",
    task: "换上最终版 permissions.js，写小测试，加确认规则，跑完整的一次取消，再证明没有确认就办不成。卡住了就把 ① 发给 AI。",
    checks: CHECKS,
    copies: [
      { label: "① 请 AI 写 test-permissions.mjs", text: ASK_TEST, preview: "对 4 种情况各调用一次 check，打印名称和返回值" },
      { label: "② 在终端运行", text: COMMANDS, code: true, preview: "测试 → 完整流程 → 三个“没有确认就办不成”的证明 → ls logs" },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "找这道关的破绽",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "我还不确认，再想想", lang: "terminal", text: HOLE, hot: [3, 6], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        at: 2,
        items: [
          { text: "includes 只找“确认”两个字", sub: "“不确认”里正好含有它", flag: true },
          { text: "练习模型也只按这个词判断", sub: "真模型懂否定，但这道关不懂，它是最后一道" }
        ]
      },
      { kind: "note", at: 2, tone: "ask", text: "收紧思路：整句话等于确认词才放行，或排除“不确认”“不要”。" }
    ]
  },
  wrap: { transfer: "今天的 permissions.js 只看客户最新一句话里有没有“确认”。想一想：客户说“我还不确认，再想想”会怎样？再编两句话，也会被它当成确认。把这三句写下来，各跑一次，看哪一句真的让退款办成了，然后写出你会怎么把规则收紧（只写思路，不要求改代码）。" }
};

export const slides = buildSlides(spec);
