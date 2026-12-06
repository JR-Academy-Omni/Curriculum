import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 28 · 把失败查询转成可处理的反馈 (jr-ai-learning ai-knowledge-base "feedback-triage"). */

const [TABLE, PRIVACY] = REFERENCE.split("\n\n").slice(1);
const RECORDS = INTRO.split(/记录[一二三]：/).filter(Boolean);

const spec: LessonSpec = {
  welcome: {
    title: "把失败查询转成可处理的反馈",
    lead: "让维护者一眼判断：该补材料、补别名，还是修版本。",
    outcomeTitle: "三条不含访客个人资料的维护工单",
    outcome: [{ kind: "md", text: TABLE, small: true }]
  },
  idea: {
    title: "三条失败，三种病",
    left: [
      { kind: "card", tone: "case", label: "记录一", text: RECORDS[0] },
      { kind: "card", tone: "case", label: "记录二", text: RECORDS[1] },
      { kind: "card", at: 1, tone: "case", label: "记录三", text: RECORDS[2] }
    ],
    right: [{
      kind: "sources", at: 1,
      items: [
        { id: "VISIT-01", text: SRC["VISIT-01"] },
        { id: "BOOK-02", text: SRC["BOOK-02"] },
        { id: "BOOK-OLD-02", text: SRC["BOOK-OLD-02"], flag: "old" }
      ]
    }]
  },
  method: {
    title: "维护工单怎么写",
    left: [{ kind: "md", label: "空白工单", text: STARTER, small: true }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "提取三个意图和版本", sub: "不保留身份信息", at: 1 },
        { text: "分别记录预期和实际", sub: "部分、漏检、错版本", at: 1 },
        { text: "分配给对应的维护角色", sub: "不拿新增别名修复材料缺口", at: 2, flag: true },
        { text: "写出每条的关单检查", sub: "可见的编号与状态", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-route",
    question: ["停车没依据这条工单，该怎么分类？", "How should the ticket for the unsupported parking question be classified?"],
    options: [
      { label: ["加一条停车别名", "Add a parking alias"], outcome: "wrong:alias" },
      { label: ["补资料：馆务负责人确认停车规则", "Add material: operations lead confirms a parking rule"], outcome: "correct" },
      { label: ["从验收清单删掉停车问题", "Delete the parking question from the checks"], outcome: "wrong:delete" }
    ],
    rightNote: "没有原文，别名修不了",
    retryNote: "先判断：资料里有停车原文吗？",
    side: [
      { kind: "card", tone: "case", label: "记录一", text: RECORDS[0] },
      { kind: "sources", items: [{ id: "VISIT-01", text: SRC["VISIT-01"] }] }
    ]
  },
  demo: {
    title: "三条工单，三个负责人",
    ask: `${PROMPTS[2]}\n\n【附：三条记录和原文】\n【附：我的工单】`,
    marks: ["不拿新增别名修复材料缺口"],
    resultLabel: "分类与负责角色",
    result: [{ kind: "chips", at: 2, items: ["停车 → 补资料 · 馆务负责人", "Drop my slot → 检索漏检 · 知识库维护者", "旧版误引 → 版本过滤 · 发布维护者"] }]
  },
  practice: {
    id: "tickets",
    task: "在 CareerOS 里照空白工单把三条记录各写一行，再连同材料发到中间对话框，用 ② 请 AI 核对。",
    checks: [
      { id: "privacy", text: "工单只有意图、版本、预期和实际，没有个人资料" },
      { id: "parking", text: "停车归补资料，没当成别名问题" },
      { id: "version", text: "旧版误引改回历史状态，没删掉旧资料" },
      { id: "close", text: "每条关闭条件都能用一条查询复核" }
    ],
    copies: [
      { label: "① 空白工单", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 记录和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的维护工单",
    left: [
      { kind: "md", text: TABLE, small: true },
      { kind: "note", at: 1, tone: "ask", text: PRIVACY }
    ]
  },
  wrap: { transfer: "把三条反馈改成产品说明书场景，并为缺少政策的工单指定确认人。" }
};

export const slides = buildSlides(spec);
