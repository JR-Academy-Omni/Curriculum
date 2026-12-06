import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 16 · 把段落改写成直接答复 (jr-ai-learning ai-knowledge-base "answer-from-source"). */

const [FIRST, SECOND, EDGE] = REFERENCE.split("\n\n").slice(1);
const CASE = INTRO.replace("访客：", "");

const spec: LessonSpec = {
  welcome: {
    title: "把段落改写成直接答复",
    lead: "答复变短以后，规则里的数量和条件一个都不能丢。",
    outcomeTitle: "一条附出处的客服答复",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "变短，但数字和条件不能丢",
    left: [
      { kind: "card", tone: "case", label: "访客", text: CASE },
      { kind: "note", at: 2, tone: "ask", text: "14:00 是开始时间，不是剩余时长" }
    ],
    right: [
      { kind: "sources", at: 1, items: [{ id: "BOOK-02", text: SRC["BOOK-02"], flag: "key" }] },
      { kind: "steps", at: 1, items: [{ text: "至少 2 小时：自行取消" }, { text: "不足 2 小时：联系服务台" }] }
    ]
  },
  method: {
    title: "客服答复怎么写",
    left: [{ kind: "md", label: "空白答复", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "从材料算距离开始的时间", sub: "14:00 减 13:00 = 1 小时", at: 1 },
        { text: "用 BOOK-02 划分两种情形", sub: "恰好 2 小时属自助", at: 1, flag: true },
        { text: "写先给下一步的短答复", sub: "不承诺服务台处理结果", at: 2 },
        { text: "打开 BOOK-02 核对并加边界", sub: "附出处和恰好 2 小时对照", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-next",
    question: ["预约 14:00 开始，现在 13:00。这位访客该怎么办？", "The booking starts at 14:00 and it is 13:00 now. What should the visitor do?"],
    options: [
      { label: ["自己在线取消", "Cancel it themselves"], outcome: "wrong:self" },
      { label: ["联系服务台处理", "Contact the service desk"], outcome: "correct" },
      { label: ["告诉他：已经帮你取消了", "Tell them it has been cancelled"], outcome: "wrong:done" }
    ],
    rightNote: "剩 1 小时，不足 2 小时",
    retryNote: "先算：14:00 开始，现在 13:00，还剩多久？",
    side: [{ kind: "sources", items: [{ id: "BOOK-02", text: SRC["BOOK-02"] }] }]
  },
  demo: {
    title: "先说下一步",
    ask: `${PROMPTS[2]}\n\n【附：访客情境和 BOOK-02 原文】\n【附：我的答复】`,
    marks: ["不承诺服务台处理结果"],
    resultLabel: "核对后的答复",
    result: [{ kind: "card", at: 2, tone: "save", label: "给访客", text: `${FIRST}\n\n${SECOND}` }]
  },
  practice: {
    id: "direct-answer",
    task: "在 CareerOS 里照空白答复填四行，再连同材料发到中间对话框，用 ② 请 AI 核对。",
    checks: [
      { id: "time", text: "算对时间差：还剩 1 小时" },
      { id: "next", text: "下一步写的是联系服务台，不是自行取消" },
      { id: "promise", text: "没有说预约已经取消" },
      { id: "source", text: "末尾附 BOOK-02，并写了恰好 2 小时的对照" }
    ],
    copies: [
      { label: "① 空白答复", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 情境和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的答复",
    left: [
      { kind: "card", tone: "save", label: "下一步", text: FIRST },
      { kind: "card", at: 1, tone: "doc", label: "边界与出处", text: SECOND }
    ],
    right: [{ kind: "note", at: 1, tone: "ask", text: EDGE }]
  },
  wrap: { transfer: "把时间改成恰好 2 小时，重新写一条符合边界条件的答复。" }
};

export const slides = buildSlides(spec);
