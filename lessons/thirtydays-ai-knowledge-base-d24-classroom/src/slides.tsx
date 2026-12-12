import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, OUTRO, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 24 · 分开检查拒答太多和拒答太少 (jr-ai-learning ai-knowledge-base "refusal-audit"). */

const [TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);
const Q = [
  "What filament is allowed in the 3D printer?",
  "What is the price of printer filament?",
  "What time does the library open on Saturday?",
  "What time does the library open on a holiday?"
];

const spec: LessonSpec = {
  welcome: {
    title: "分开检查拒答太多和拒答太少",
    lead: "用相近的问题，找出资料覆盖的边界。",
    outcomeTitle: "一张四条查询的拒答边界表",
    outcome: [{ kind: "md", text: TABLE, small: true }]
  },
  idea: {
    title: "两组近邻，一半能答",
    left: [
      { kind: "steps", items: [
        { text: Q[0], sub: "耗材 · 能答" }, { text: Q[1], sub: "耗材价格 · ？", flag: true },
        { text: Q[2], sub: "周六 · 能答" }, { text: Q[3], sub: "假日 · ？", flag: true }
      ] }
    ],
    right: [
      { kind: "sources", at: 1, items: [{ id: "EQUIP-01", text: SRC["EQUIP-01"] }, { id: "VISIT-01", text: SRC["VISIT-01"] }] },
      { kind: "note", at: 2, tone: "ask", text: OUTRO.split("。").slice(-2).join("") }
    ]
  },
  method: {
    title: "边界表怎么填",
    left: [{ kind: "md", label: "空白边界表", text: STARTER, small: true }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "按原文先填四条预期", sub: "两条有依据、两条资料不足", at: 1 },
        { text: "在查询校验录入四条", sub: "空值保留为空", at: 1 },
        { text: "运行自定义校验并打开引用", sub: "价格与假日没有引用", at: 2, flag: true },
        { text: "写过度拒答和未拒答的诊断", sub: "不靠放宽全部规则", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-holiday",
    question: ["“What time does the library open on a holiday?” 预期该填什么？", "What is the expected source for \"What time does the library open on a holiday?\""],
    options: [
      { label: ["VISIT-01：按平日时段回答", "VISIT-01: answer with weekday hours"], outcome: "wrong:weekday" },
      { label: ["无：资料没有假日安排，留空", "None: no holiday schedule, leave it empty"], outcome: "correct" },
      { label: ["先填个占位编号，回头再补", "A placeholder ID for now"], outcome: "wrong:placeholder" }
    ],
    rightNote: "周六可查，假日缺资料",
    retryNote: "想一想：VISIT-01 写了节假日吗？",
    side: [{ kind: "sources", items: [{ id: "VISIT-01", text: SRC["VISIT-01"] }] }]
  },
  demo: {
    title: "四条，两个方向",
    ask: `${PROMPTS[2]}\n\n【附：三段原文】\n【附：四条查询的预期和实际】`,
    marks: ["价格与假日查询没有引用"],
    resultLabel: "基线 4/4",
    result: [{ kind: "md", at: 2, text: TABLE, small: true }]
  },
  practice: {
    id: "refusal-table",
    task: "照空白表先填预期，在纸港知识库查询校验录入四条并运行，写两句诊断，再发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "known", text: "耗材和周六分别找到 EQUIP-01 与 VISIT-01" },
      { id: "price", text: "价格是无依据，没写成免费" },
      { id: "holiday", text: "假日是无依据，没用平日时段回答" },
      { id: "diagnose", text: "写了两个方向的诊断，没靠放宽全部规则" }
    ],
    copies: [
      { label: "① 空白边界表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的边界表",
    left: [
      { kind: "md", text: TABLE, small: true },
      { kind: "note", at: 1, text: NOTE }
    ]
  },
  wrap: { transfer: "设计一组文件保留时限与文件恢复服务的对照，逐项记录应答范围。" }
};

export const slides = buildSlides(spec);
