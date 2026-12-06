import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 25 · 评估引用和答案表达两件事 (jr-ai-learning ai-knowledge-base "grade-the-answer"). */

const [TABLE, FINAL] = REFERENCE.split("\n\n").slice(1);
const A = "现在请联系服务台处理。至少提前 2 小时才可自行取消。〔BOOK-02〕";
const B = "你可以自行取消。〔BOOK-02〕";

const spec: LessonSpec = {
  welcome: {
    title: "评估引用和答案表达两件事",
    lead: "搜到对的段落以后，答复还要保留关键条件。",
    outcomeTitle: "一张来源、条件、行动、边界四项审核表",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "同一个出处，两种答法",
    left: [
      { kind: "note", tone: "ask", text: "访客还剩一小时" },
      { kind: "card", tone: "save", label: "答复 A", text: A },
      { kind: "card", tone: "doc", label: "答复 B", text: B }
    ],
    right: [{ kind: "sources", at: 1, items: [{ id: "BOOK-02", tag: "2.1 现行", text: SRC["BOOK-02"], flag: "key" }] }]
  },
  method: {
    title: "审核表怎么填",
    left: [{ kind: "md", label: "空白审核表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "打开两条答复引用的 BOOK-02", sub: "来源正确与内容正确分开", at: 1 },
        { text: "圈出原文中的数量与条件", sub: "恰好 2 小时走自行取消", at: 1 },
        { text: "逐项审核 A 和 B", sub: "不能因有引用就保留自行取消", at: 2, flag: true },
        { text: "保存修正后的完整答复", sub: "没有声称取消已成功", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-grade",
    question: ["答复 B 附了 BOOK-02，链接也能打开。它能过吗？", "Answer B cites BOOK-02 and the link opens. Does it pass?"],
    options: [
      { label: ["能：引用对、链接开", "Yes: right citation, link opens"], outcome: "wrong:cite" },
      { label: ["不能：漏了时限，行动也说反了", "No: it drops the limit and gets the action wrong"], outcome: "correct" },
      { label: ["改成“超过 2 小时才可取消”就能过", "It passes if changed to \"more than 2 hours\""], outcome: "wrong:over" }
    ],
    rightNote: "检索通过 ≠ 答案通过",
    retryNote: "把一小时代进原文看看",
    side: [
      { kind: "card", tone: "doc", label: "答复 B", text: B },
      { kind: "sources", items: [{ id: "BOOK-02", text: SRC["BOOK-02"] }] }
    ]
  },
  demo: {
    title: "四项逐一判",
    ask: `${PROMPTS[2]}\n\n【附：两条答复和 BOOK-02 原文】\n【附：我的审核表】`,
    marks: ["不能因有引用就保留自行取消"],
    resultLabel: "审核结果",
    result: [{ kind: "md", at: 2, text: TABLE, small: true, hot: [1, 2, 3] }]
  },
  practice: {
    id: "grade-table",
    task: "在 CareerOS 里照空白表按四项审核 A 和 B，写修正后的完整答复，再连同材料发到中间对话框，用 ② 请 AI 核对。",
    checks: [
      { id: "source", text: "来源一行只判检索，没有拿它代替内容审核" },
      { id: "condition", text: "条件保留“至少 2 小时”，没改成“超过”" },
      { id: "action", text: "B 的行动改为联系服务台" },
      { id: "boundary", text: "修正答复没有承诺取消已经成功" }
    ],
    copies: [
      { label: "① 空白审核表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 两条答复和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的审核表",
    left: [
      { kind: "md", text: TABLE, small: true },
      { kind: "card", at: 1, tone: "save", label: "最终答复", text: FINAL.replace("最终答复：", "") }
    ]
  },
  wrap: { transfer: "用同样四项审核一条关于 PVC 的答复，检查是否保留工作人员确认材料的条件。" }
};

export const slides = buildSlides(spec);
