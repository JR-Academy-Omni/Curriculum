import { buildSlides, type LessonSpec } from "./lesson";
import { ANSWER_JSON, ASK_FORMAT, BROKEN_INSTRUCTION, BROKEN_RUN, COMMANDS, COVER_RUN, DECISIONS, FORMAT_JS, INSTRUCTION, PARSE_TESTS, REFERENCE, RUN_1043, STARTER } from "./material";

/* Day 8 · 让回答按固定格式出来 (qingyou-agent: format.js, run.js; practice model, no key). */

const spec: LessonSpec = {
  welcome: {
    title: "让回答按固定格式出来",
    lead: "程序没法拿一句“订单已经送达”去判断：是该转人工，还是已经答完？让模型每次都回一个固定的 JSON，程序才读得出这次的决定。",
    orbit: [
      { text: "decision", code: true },
      { text: "reply", code: true },
      { text: "clauses", code: true },
      { text: "parseReply", code: true },
      { text: "unreadable", code: true }
    ],
    outcomeTitle: "每次都读得出的决定",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [3] }]
  },
  idea: {
    title: "一份回答三个字段：给程序、给客户、给规则",
    left: [{ kind: "code", label: "模型这次的回答（QY-1043）", lang: "json", text: ANSWER_JSON, hot: [2], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "decision：这次的决定名", sub: "程序读它，判断下一步", at: 1 },
          { text: "reply：给客户看的话", sub: "客户只看到这一句", at: 1 },
          { text: "clauses：引用的政策条款编号", sub: "今天还没查规则，所以是空的", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "要结构就要多花一点 token：Day 7 是 414/39，今天是 483/54。" }
    ]
  },
  method: {
    title: "format.js 做两件事：要求格式，读回格式",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "format.js", lang: "js", text: FORMAT_JS, hot: [2, 8, 11], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "第 2 行：instruction 接在 system 后面", sub: "要求只输出一个 JSON 对象", at: 1 },
          { text: "第 7 行：JSON.parse 去读", sub: "读得出来，就拿到三个字段", at: 1 },
          { text: "第 8、11 行：读不出来，如实报 unreadable", sub: "不是 JSON、缺 decision、缺 reply 都算", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "读不出来就报 unreadable，不去猜。" }
    ]
  },
  check: {
    id: "check-broken",
    question: ["把 instruction 改成“用一句话回答客户，不要用列表。”，回答的内容还是对的。最后一行的 decision 会是什么？", "You change the instruction to ask for one plain sentence. The answer text is still correct. What is the decision on the last line?"],
    options: [
      { label: ["where_is，因为回答是对的", "where_is, because the answer is correct"], outcome: "wrong:content" },
      { label: ["unreadable，因为回答不是 JSON", "unreadable, because the answer is not JSON"], outcome: "correct" },
      { label: ["general，程序自己猜一个", "general, the program guesses one"], outcome: "wrong:guess" }
    ],
    rightNote: "对：内容再对，不是 JSON 程序就读不出决定",
    retryNote: "想一想：parseReply 读的是格式，不是回答对不对",
    side: [{ kind: "card", label: "instruction 改成了这一句", text: BROKEN_INSTRUCTION, tone: "case" }]

  },
  demo: {
    title: "老师来问一句：看最后一行的 decision",
    mode: "terminal",
    ask: "$ node run.js \"QY-1043 到哪了？\"",
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: RUN_1043, hot: [4, 5], hotAt: 1 },
      { kind: "note", at: 2, text: "最后一行多了 decision: where_is，tokens 变成 483/54。" }
    ]
  },
  practice: {
    id: "format-run",
    task: "把 format.js 放进 qingyou-agent，问 5 句话看 decision，再亲手弄坏一次，最后测 parseReply 的三种输入，把作业单填完。",
    checks: [
      { id: "five-runs", text: "5 句话最后一行都有 decision，没有一次是 unreadable" },
      { id: "decisions", text: "decision 依次是 where_is、no_source、ask_order、general、bad_order_id" },
      { id: "break-once", text: "弄坏一次：decision 是 unreadable，回答内容没变，tokens 是 424/39，然后还原" },
      { id: "parse-test", text: "parseReply 的三个测试是自己运行出来的，不是猜的" }
    ],
    copies: [
      { label: "① 请 AI 把 format.js 讲明白", text: ASK_FORMAT, preview: "下面是 format.js。请用大白话讲：1）instruction 放在哪里……" },
      { label: "② 在终端问 5 句", text: COMMANDS, code: true },
      { label: "③ 作业单", text: STARTER }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "弄坏一次：内容没错，也读不出来",
    wide: "left",
    left: [
      { kind: "code", label: "instruction 改成一句话之后", lang: "terminal", text: BROKEN_RUN, hot: [3], hotAt: 1 },
      { kind: "code", at: 2, label: "parseReply 的三个测试：输入  →  decision", lang: "terminal", text: PARSE_TESTS, hot: [1, 2], hotAt: 2 }
    ],
    right: [
      {
        kind: "steps",
        items: [
          { text: "回答是一句话，JSON.parse 读不了", at: 0 },
          { text: "最后一行 decision: unreadable", sub: "回答文字没变，程序读不出决定", at: 1, flag: true },
          { text: "缺 reply 的 JSON 也读不出来", sub: "problem 里写 missing decision or reply", at: 2 }
        ]
      },
      { kind: "note", at: 2, text: "三个测试：unreadable、unreadable、where_is。" }
    ]
  },
  wrap: { transfer: "不运行整个 Agent，只测 parseReply：读三段文字，纯文字、缺 reply 的 JSON、完整的 JSON，写出三次的 decision，并说明哪种会让程序读不出来。" }
};

export const slides = buildSlides(spec);
