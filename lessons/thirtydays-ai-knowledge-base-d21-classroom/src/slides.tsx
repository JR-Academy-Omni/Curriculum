import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, STARTER } from "./material";

/* Day 21 · 把调试题和验收题分开 (jr-ai-learning ai-knowledge-base "held-out-set"). */

const [TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);
const DEBUG = [
  "Can I cancel a booking myself with one hour left?",
  "When is my slot released to the waitlist?",
  "How far in advance can I book a workstation?"
];

const spec: LessonSpec = {
  welcome: {
    title: "把调试题和验收题分开",
    lead: "不只测那些已经拿来调整检索规则的问法。",
    outcomeTitle: "一组单独保存的验收查询和预期出处",
    outcome: [{ kind: "md", text: TABLE, small: true }]
  },
  idea: {
    title: "用过的题，不能再拿来验收",
    left: [
      { kind: "steps", items: DEBUG.map((text) => ({ text, sub: "调试清单 · 已用来改规则" })) }
    ],
    right: [
      { kind: "chips", at: 2, label: "验收至少覆盖", items: ["口语改写", "规则组合", "历史版本冲突", "资料不足"] },
      { kind: "note", at: 2, tone: "ask", text: "题目保持英文，界面可切换语言" }
    ]
  },
  method: {
    title: "验收清单怎么填",
    left: [{ kind: "md", label: "空白验收清单", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "打开资料，划清写了什么", sub: "资料未包含耗材价格或停车", at: 1 },
        { text: "按覆盖类型写不同的问法", sub: "不重复调试清单", at: 1, flag: true },
        { text: "先定预期编号，再加进查询校验", sub: "只有停车合问勾部分有依据", at: 2 },
        { text: "保存清单，先不运行", sub: "实际结果栏留空", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-heldout",
    question: ["调试时用过 “When is my slot released to the waitlist?”，验收清单里的放位题该怎么写？", "Debugging used \"When is my slot released to the waitlist?\". How should the acceptance query for release be written?"],
    options: [
      { label: ["原句照抄", "Copy the same sentence"], outcome: "wrong:copy" },
      { label: ["先跑一次，返回什么就把什么写成预期", "Run it first and write whatever comes back as expected"], outcome: "wrong:run" },
      { label: ["换完整措辞：When do late workstation bookings go to the waitlist?", "Rephrase fully: When do late workstation bookings go to the waitlist?"], outcome: "correct" }
    ],
    rightNote: "意图不变，整句换掉",
    retryNote: "想一想：哪句已经拿来调过规则？",
    side: [{ kind: "steps", items: DEBUG.map((text) => ({ text })) }]
  },
  demo: {
    title: "五条验收题",
    ask: `${PROMPTS[1]}\n\n【附：调试清单和原文】\n【附：我写的验收问法】`,
    marks: ["不重复调试清单"],
    resultLabel: "验收查询与预期",
    result: [{ kind: "md", at: 2, text: TABLE, hot: [4] }]
  },
  practice: {
    id: "heldout-list",
    task: "先读原文，照空白清单写至少四条新验收题和预期，在纸港知识库加进查询校验但先不运行，再用 ② 请 AI 核对。",
    lab: true,
    checks: [
      { id: "copy", text: "验收题没有照抄调试清单的句子" },
      { id: "cover", text: "覆盖口语改写、规则组合、历史版本冲突、资料不足" },
      { id: "version", text: "取消题预期 BOOK-02，BOOK-OLD-02 只做历史核对" },
      { id: "parking", text: "停车合问只填 VISIT-01 并勾部分有依据，没写成不许停车" }
    ],
    copies: [
      { label: "① 空白验收清单", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 调试清单和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: TABLE, small: true }]
  },
  verify: {
    title: "做好的验收清单",
    left: [
      { kind: "md", text: TABLE },
      { kind: "note", at: 1, text: NOTE }
    ]
  },
  wrap: { transfer: "把知识库换成新员工手册，准备四条和调试问法不同的验收查询。" }
};

export const slides = buildSlides(spec);
