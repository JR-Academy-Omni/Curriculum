import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, STARTER } from "./material";
import workspaceCopy from "./paper-harbor-workspace.json";

/* Day 30 · 交付可查询的知识库 (jr-ai-learning ai-knowledge-base "knowledge-base-handover"). */

const [OPEN, , QUERIES, CHECKS, HANDOFF] = REFERENCE.split("\n\n").slice(1);
const [INVENTORY, LIST] = INTRO.split("\n\n");

const spec: LessonSpec = {
  welcome: {
    title: "交付可查询的知识库",
    lead: "让另一位读者能自己提问、点回原文，也看懂资料缺口。",
    outcomeTitle: "一个可操作的知识库和一份交付记录",
    outcome: [{ kind: "md", text: QUERIES, small: true }]
  },
  idea: {
    title: "交出去的，是能操作的东西",
    left: [{ kind: "md", label: "资料登记表", text: INVENTORY, small: true }],
    right: [
      { kind: "md", at: 1, label: "校验清单", text: LIST, small: true },
      { kind: "note", at: 2, tone: "ask", text: "交完整工作区副本，不只交问答截图" }
    ]
  },
  method: {
    title: "交付记录怎么写",
    left: [{ kind: "md", label: "空白交付记录", text: STARTER, small: true }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "保留自己的副本，在版本页打开附件", sub: "四份现行、一份历史、八条校验", at: 1 },
        { text: "按交付表查询并打开编号", sub: "取消始终只得现行 BOOK-02", at: 1, flag: true },
        { text: "运行内置与自定义校验", sub: "两组各 8/8，范围分开", at: 2 },
        { text: "生成副本，重新打开，试两次恢复", sub: "baseline 无别名，reviewed 返回 BOOK-02", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-claim",
    question: ["两组校验都是 8/8 全过，交付记录里该怎么写？", "Both check groups pass 8/8. What should the delivery record say?"],
    options: [
      { label: ["所有问题都能回答", "Every question can be answered"], outcome: "wrong:all" },
      { label: ["删掉第 22 天那条失败，记录更干净", "Remove the Day 22 failure for a cleaner record"], outcome: "wrong:hide" },
      { label: ["写明两组范围，保留停车缺口和第 22 天的失败", "State both scopes; keep the parking gap and the Day 22 failure"], outcome: "correct" }
    ],
    rightNote: "没测到的，不写成通过",
    retryNote: "想一想：停车价格现在能答吗？",
    side: [{ kind: "card", tone: "doc", label: "校验", text: CHECKS }]
  },
  demo: {
    title: "五条查询，逐条点回原文",
    ask: `${PROMPTS[1]}\n\n【附：交付表】\n【附：每条的实际编号和原文】`,
    marks: ["取消始终只得现行 BOOK-02"],
    resultLabel: "独立查询",
    result: [{ kind: "md", at: 2, text: QUERIES, small: true }]
  },
  practice: {
    id: "delivery",
    task: "在纸港知识库版本页粘贴 ④ 打开完整副本，逐条查询并点开原文，跑两组校验，生成副本并试两次恢复，再发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "workspace", text: "交的是能打开的完整工作区副本，不只是截图" },
      { id: "old", text: "取消答复只有 BOOK-02，没有 24 小时旧规则" },
      { id: "scope", text: "写明两组校验范围，保留停车价格和第 22 天失败" },
      { id: "restore", text: "试过两次恢复：baseline 无出处，reviewed 得 BOOK-02" }
    ],
    copies: [
      { label: "① 空白交付记录", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 登记表和清单", text: MATERIAL },
      { label: "④ 工作区副本", text: JSON.stringify(workspaceCopy), preview: "paper-harbor-workspace.json：五份资料、八条校验和两个版本。复制后粘贴到版本页的“可复制的工作区副本”，点打开工作区副本。" }
    ],
    finished: [{ kind: "card", tone: "doc", label: "打开方式", text: OPEN }, { kind: "md", text: QUERIES, small: true }]
  },
  verify: {
    title: "做好的交付记录",
    wide: "left",
    left: [{ kind: "md", text: QUERIES, small: true }],
    right: [
      { kind: "card", at: 1, tone: "save", label: "校验与下一步", text: CHECKS },
      { kind: "note", at: 1, text: HANDOFF }
    ]
  },
  wrap: { transfer: "用同一流程为一份三到五段的团队手册建第二个资料库，先写一个可答和一个拒答的验收条件。" }
};

export const slides = buildSlides(spec);
