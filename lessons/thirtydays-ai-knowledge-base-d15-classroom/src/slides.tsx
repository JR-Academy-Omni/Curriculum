import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 15 · 识别对象不明的提问 (jr-ai-learning ai-knowledge-base "ambiguous-query"). */

const [ASK, TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "识别对象不明的提问",
    lead: "知道什么时候该追问，而不是按最常见的意思去猜。",
    outcomeTitle: "一条澄清问法和两种回答分支",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "缺的是对象",
    left: [
      { kind: "card", tone: "case", label: "访客的原话", text: "可以用吗？" },
      { kind: "note", text: "可能指 3D 打印机，也可能指激光切割机" },
      { kind: "note", at: 2, tone: "ask", text: "默认是打印机？站在激光切割机前的人就答错了" }
    ],
    right: [{ kind: "sources", at: 1, items: [{ id: "EQUIP-01", tag: "3D 打印机", text: SRC["EQUIP-01"] }, { id: "EQUIP-02", tag: "激光切割机", text: SRC["EQUIP-02"] }] }]
  },
  method: {
    title: "澄清分支怎么写",
    left: [{ kind: "md", label: "空白分支表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "原样查“可以用吗”", sub: "资料不足，不推断设备", at: 1 },
        { text: "写一句只补关键对象的追问", sub: "不收集姓名或联系方式", at: 1, flag: true },
        { text: "带上设备名，分别查两种设备", sub: "EQUIP-01 与 EQUIP-02", at: 2 },
        { text: "把两条规则填入分支表", sub: "PLA 与 PVC 条件不串用", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-clarify",
    question: ["访客只问了一句“可以用吗？”，最好的追问是什么？", "A visitor only asks \"Can I use it?\" What is the best follow-up?"],
    options: [
      { label: ["请留下姓名和手机号，我们再回复", "Please leave your name and phone number"], outcome: "wrong:personal" },
      { label: ["请问你指的是 3D 打印机还是激光切割机？", "Do you mean the 3D printer or the laser cutter?"], outcome: "correct" },
      { label: ["不追问，按打印机回答", "Don't ask; answer for the printer"], outcome: "wrong:guess" }
    ],
    rightNote: "只问设备，一问两分支",
    retryNote: "想一想：答案取决于哪一个信息？",
    side: [{ kind: "sources", items: [{ id: "EQUIP-01", tag: "3D 打印机", text: SRC["EQUIP-01"] }, { id: "EQUIP-02", tag: "激光切割机", text: SRC["EQUIP-02"] }] }]
  },
  demo: {
    title: "两台设备各查一次",
    ask: `${PROMPTS[3]}\n\n【附：两段原文】\n【附：我的分支表】`,
    marks: ["PLA 与 PVC 条件不串用"],
    resultLabel: "两条分支",
    result: [{ kind: "md", at: 2, text: TABLE }]
  },
  practice: {
    id: "clarify-branches",
    task: "在纸港知识库原样查一次“可以用吗”，照空白表写追问和两条分支，再连同材料用 ② 请 AI 核对。",
    lab: true,
    checks: [
      { id: "insufficient", text: "原样查询得到资料不足，没有猜是哪台设备" },
      { id: "ask", text: "追问只问 3D 打印机还是激光切割机，不问个人信息" },
      { id: "branches", text: "两条分支分别引用 EQUIP-01 和 EQUIP-02" },
      { id: "mix", text: "PLA 只在打印分支，PVC 只在切割分支" }
    ],
    copies: [
      { label: "① 空白分支表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 原提问和两段原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的澄清分支",
    left: [
      { kind: "card", tone: "save", label: "最短澄清问法", text: ASK },
      { kind: "md", at: 1, text: TABLE },
      { kind: "note", at: 1, text: NOTE }
    ]
  },
  wrap: { transfer: "访客只问“多久”，设计一句追问，区分工位时长和迟到保留时长。" }
};

export const slides = buildSlides(spec);
