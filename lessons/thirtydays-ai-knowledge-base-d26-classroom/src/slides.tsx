import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, OUTRO, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 26 · 为下一版资料准备变更清单 (jr-ai-learning ai-knowledge-base "stage-an-update"). */

const [PLAN, TABLE, SWITCH] = REFERENCE.split("\n\n").slice(1);
const [PROPOSAL] = OUTRO.split("\n\n");

const spec: LessonSpec = {
  welcome: {
    title: "为下一版资料准备变更清单",
    lead: "把待批准的改动，和当前对外的规则分开。",
    outcomeTitle: "一份待确认版本记录和受影响的查询清单",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "提案不是规则",
    left: [{ kind: "sources", items: [{ id: "EQUIP-01", tag: "1.8 现行", text: SRC["EQUIP-01"], flag: "key" }] }],
    right: [
      { kind: "card", at: 1, tone: "doc", label: "待确认条款", text: PROPOSAL.replace("待确认条款：", "") },
      { kind: "note", at: 2, tone: "ask", text: "没批准、没签署：不进现行答复" }
    ]
  },
  method: {
    title: "变更单怎么写",
    left: [{ kind: "md", label: "空白变更单", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "在版本页保存当前基线", sub: "快照仍有 EQUIP-01", at: 1 },
        { text: "新建 EQUIP-V19，1.9，段落 EQUIP-V19-01", sub: "状态待确认，原手册仍现行", at: 1, flag: true },
        { text: "运行材料里的三条查询", sub: "只允许馆内 PLA，不引待确认段", at: 2 },
        { text: "写审批后检查和撤回条件", sub: "没有写获批或已生效", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-pending",
    question: ["新条款还没批。现在问 “Can I use PETG in the 3D printer?”，该返回什么？", "The new clause is not approved. What should \"Can I use PETG in the 3D printer?\" return now?"],
    options: [
      { label: ["EQUIP-V19-01：审核后可用 PETG", "EQUIP-V19-01: PETG after staff review"], outcome: "wrong:allow" },
      { label: ["EQUIP-01：只允许馆内 PLA", "EQUIP-01: library PLA only"], outcome: "correct" },
      { label: ["无：资料不足", "None: insufficient evidence"], outcome: "wrong:none" }
    ],
    rightNote: "待确认不参与答复",
    retryNote: "想一想：现在生效的是哪一版？",
    side: [
      { kind: "sources", items: [{ id: "EQUIP-01", tag: "1.8 现行", text: SRC["EQUIP-01"] }] },
      { kind: "note", tone: "ask", text: "EQUIP-V19-01：待确认" }
    ]
  },
  demo: {
    title: "跑三条，确认没被提前生效",
    ask: `${PROMPTS[2]}\n\n【附：EQUIP-01 原文和待确认条款】\n【附：三条查询的结果】`,
    marks: ["未引用待确认段"],
    resultLabel: "生效前的三条",
    result: [{ kind: "md", at: 2, text: TABLE, small: true }]
  },
  practice: {
    id: "staged-update",
    task: "在纸港知识库存基线快照，新建待确认的 1.9 条款，跑三条查询，照空白变更单记录，再发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "baseline", text: "先存了能恢复的 1.8 基线快照" },
      { id: "separate", text: "新建 EQUIP-V19 和独立段落，没覆盖 1.8 原文" },
      { id: "status", text: "新条款状态是待确认，原手册仍现行" },
      { id: "petg", text: "两条耗材查询仍只允许 PLA，没写 PETG 已允许" }
    ],
    copies: [
      { label: "① 空白变更单", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 原文和提案", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的变更单",
    wide: "left",
    left: [
      { kind: "card", tone: "doc", label: "基线与拟议", text: PLAN },
      { kind: "md", at: 1, text: TABLE, small: true }
    ],
    right: [{ kind: "note", at: 1, tone: "ask", text: SWITCH }]
  },
  wrap: { transfer: "为假日开放安排写待审批版本，并决定生效前后需要核对哪些查询。" }
};

export const slides = buildSlides(spec);
