import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 23 · 修一次漏检并保护相邻规则 (jr-ai-learning ai-knowledge-base "fix-a-miss"). */

const [RULE, TABLE, UNDO] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "修一次漏检并保护相邻规则",
    lead: "用一条有针对性的别名补回漏检，不让匹配变宽。",
    outcomeTitle: "一份规则调整记录和三条改动前后对照",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "一个目标，两个邻居",
    left: [
      { kind: "card", tone: "case", label: "目标漏检 · 撤掉我的工位", text: "Drop my slot" },
      { kind: "card", at: 1, label: "邻居一 · 迟到保留", text: "How long do you hold a late workstation booking?" },
      { kind: "card", at: 1, label: "邻居二 · 工位费用", text: "How much is a workstation fee?" }
    ],
    right: [
      { kind: "sources", items: [{ id: "BOOK-02", tag: "取消", text: SRC["BOOK-02"] }, { id: "BOOK-03", tag: "迟到", text: SRC["BOOK-03"] }] },
      { kind: "note", at: 2, tone: "ask", text: "只登记 slot：迟到问题也会被拉向取消" }
    ]
  },
  method: {
    title: "窄匹配变更怎么记",
    left: [{ kind: "md", label: "空白变更记录", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "在原基线跑三个问法", sub: "记录无、BOOK-03、无", at: 1 },
        { text: "查询规则填完整问法，选 BOOK-02", sub: "不要只填 slot", at: 1, flag: true },
        { text: "重新跑三条问法", sub: "迟到和费用结果保持", at: 2 },
        { text: "保存前后结果和撤回方式", sub: "撤回只移除新增别名", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-narrow",
    question: ["要修 “Drop my slot” 这条漏检，规则该怎么登记？", "To fix the miss for \"Drop my slot\", how should the rule be registered?"],
    options: [
      { label: ["只登记 slot 一个词，指向 BOOK-02", "Register just \"slot\" → BOOK-02"], outcome: "wrong:slot" },
      { label: ["登记完整问法 Drop my slot → BOOK-02", "Register the full phrase Drop my slot → BOOK-02"], outcome: "correct" },
      { label: ["顺手把费用问题也指向 BOOK-02", "Also point the fee question to BOOK-02"], outcome: "wrong:fee" }
    ],
    rightNote: "只改这一条的结果",
    retryNote: "想一想：迟到那条也含 workstation 和 booking",
    side: [{ kind: "sources", items: [{ id: "BOOK-02", tag: "取消", text: SRC["BOOK-02"] }, { id: "BOOK-03", tag: "迟到", text: SRC["BOOK-03"] }] }]
  },
  demo: {
    title: "改一条，跑三条",
    ask: `${PROMPTS[2]}\n\n【附：两段原文】\n【附：三条查询改动前后的结果】`,
    marks: ["迟到和费用结果保持"],
    resultLabel: "改动前后",
    result: [{ kind: "md", at: 2, text: TABLE, hot: [0] }]
  },
  practice: {
    id: "narrow-fix",
    task: "在纸港知识库原基线跑三条，加一条完整问法的规则后再跑，照空白记录写前后和撤回方法，再发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "before", text: "改动前在原基线跑过：无、BOOK-03、无" },
      { id: "phrase", text: "登记的是完整问法 Drop my slot，不是 slot" },
      { id: "neighbors", text: "迟到和费用两条重跑，结果没变" },
      { id: "undo", text: "写了撤回方法：只移除这条别名再重跑" }
    ],
    copies: [
      { label: "① 空白变更记录", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 问法和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的变更记录",
    left: [
      { kind: "card", tone: "doc", label: "规则", text: RULE },
      { kind: "md", at: 1, text: TABLE, hot: [0] }
    ],
    right: [{ kind: "note", at: 1, tone: "ask", text: UNDO }]
  },
  wrap: { transfer: "对 laser induction 和 3D printer induction 的近似问法，做一次互不误命中的检查。" }
};

export const slides = buildSlides(spec);
