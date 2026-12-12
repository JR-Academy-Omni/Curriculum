import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, STARTER } from "./material";

/* Day 29 · 写一份新维护者能照做的交接 (jr-ai-learning ai-knowledge-base "handover-guide"). */

const plain = (text: string) => text.split("**").join("");
const [SHIFT, ROLES, ROLLBACK] = REFERENCE.split("\n\n").slice(1).map(plain);
const [INVENTORY, CHECKS, PENDING] = INTRO.split("\n\n");
const GUIDE = plain(REFERENCE);

const spec: LessonSpec = {
  welcome: {
    title: "写一份新维护者能照做的交接",
    lead: "把资料更新、审核和撤回的顺序，写成别人能照着执行的流程。",
    outcomeTitle: "一页维护手册和一条撤回条件",
    outcome: [{ kind: "md", text: ROLES, small: true }, { kind: "note", text: "撤回触发：获批前出现 PETG 可用，或现行取消命中 BOOK-OLD-02" }]
  },
  idea: {
    title: "接班第一眼看什么",
    left: [
      { kind: "md", label: "资料登记表", text: INVENTORY, small: true },
      { kind: "note", tone: "ask", text: PENDING }
    ],
    right: [{ kind: "md", at: 1, label: "校验清单", text: CHECKS, small: true }]
  },
  method: {
    title: "交接页怎么写",
    left: [{ kind: "md", label: "空白交接页", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "从资料登记确认现行、历史和待确认", sub: "历史可读，未进入当前答复", at: 1 },
        { text: "为登记、批准、校验和发布各定角色", sub: "生效前先留可恢复快照", at: 1, flag: true },
        { text: "写可观察的撤回触发和回退目标", sub: "恢复到最后确认过的工作区", at: 2 },
        { text: "让另一位读者按手册走一遍", sub: "三条都能回到原文", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-rollback",
    question: ["下面哪条撤回条件写得好？", "Which rollback condition is written well?"],
    options: [
      { label: ["出现错误就撤回", "Roll back if anything goes wrong"], outcome: "wrong:vague" },
      { label: ["获批前出现 PETG 可用，或现行取消命中 BOOK-OLD-02", "PETG shows as allowed before approval, or current cancellation hits BOOK-OLD-02"], outcome: "correct" },
      { label: ["撤回到上一版就行，不用再测", "Restore the previous version; no need to retest"], outcome: "wrong:norerun" }
    ],
    rightNote: "看得见，对得上编号",
    retryNote: "想一想：新同事知道什么算错误吗？",
    side: [{ kind: "note", tone: "ask", text: PENDING }]
  },
  demo: {
    title: "四个角色，各留证据",
    ask: `${PROMPTS[1]}\n\n【附：资料登记表和校验清单】\n【附：我的交接页】`,
    marks: ["生效前先留可恢复快照"],
    resultLabel: "角色与证据",
    result: [{ kind: "md", at: 2, text: ROLES, small: true }]
  },
  practice: {
    id: "handover",
    task: "照空白交接页写版本、角色和撤回条件，连同材料发给 AI，用 ② 请它核对；有机会请另一位学习者打开纸港知识库照着走一遍。",
    lab: true,
    checks: [
      { id: "versions", text: "写清四份现行、BOOK-OLD 只供追溯、EQUIP-V19 待确认" },
      { id: "roles", text: "登记、批准、校验、发布各有角色和证据" },
      { id: "trigger", text: "撤回触发写的是 PETG 未批准或错版本编号" },
      { id: "rerun", text: "写了恢复后要重跑的查询和要核对的编号" }
    ],
    copies: [
      { label: "① 空白交接页", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 登记表和清单", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: GUIDE, small: true }]
  },
  verify: {
    title: "做好的维护手册",
    wide: "left",
    left: [{ kind: "md", at: 1, text: ROLES, small: true }],
    right: [
      { kind: "card", tone: "doc", label: "接班时", text: SHIFT.replace("接班时，", "") },
      { kind: "card", at: 1, tone: "save", label: "撤回触发", text: ROLLBACK.replace("撤回触发：", "") }
    ]
  },
  wrap: { transfer: "请另一位学习者只按交接页找到一份历史规则，再用一条查询核对现行规则。" }
};

export const slides = buildSlides(spec);
