import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 6 · 清理文本并保留原文 (jr-ai-learning ai-knowledge-base "clean-source"). */

const IMPORTED = MATERIAL.split("导入文本：")[1];
const TERMS = "主题词：取消预约、撤销预约、服务台。";
const BOUNDARY = "边界核对：恰好 2 小时可自行取消，剩 1 小时联系服务台。";

const spec: LessonSpec = {
  welcome: {
    title: "清理文本并保留原文",
    lead: "让资料更容易被检索，同时留下一份能逐字核对的原文。",
    outcomeTitle: "一份两栏的 BOOK-02 清理记录",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "清理排版，不改政策",
    left: [
      { kind: "card", tone: "case", label: "导入文本：多了空格，断了一行", text: IMPORTED, pre: true },
      { kind: "vs", at: 1, bad: ["改了政策", "访客可在预约开始前超过 2 小时自行取消。"], good: ["只改排版", "空格、换行统一；“至少”“不足”原样保留"] }
    ],
    right: [
      { kind: "sources", items: [{ id: "BOOK-02", tag: "正式原文 · 预约手册 2.1", text: SRC["BOOK-02"], flag: "key" }] },
      { kind: "card", at: 2, tone: "save", label: "分两栏", text: "原文一栏，逐字核对；检索正文一栏，只统一空格和换行。" }
    ]
  },
  method: {
    title: "清理记录怎么写",
    left: [{ kind: "md", label: "空白清理记录", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "抄录来源编号和现行版本", sub: "BOOK-02 · 2.1，出处可回查", at: 1 },
        { text: "正式原文和导入文本分列", sub: "原文两句话完整", at: 1 },
        { text: "统一检索文本的空格和换行", sub: "保留至少与不足", at: 2, flag: true },
        { text: "写 1 小时和恰好 2 小时的核对", sub: "两个明确操作", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-boundary",
    question: ["离预约开始还剩恰好 2 小时，访客能自己取消吗？", "Exactly 2 hours remain before the booking. Can the visitor cancel it themselves?"],
    options: [
      { label: ["不能，要超过 2 小时才行", "No, it must be more than 2 hours"], outcome: "wrong:over" },
      { label: ["能，恰好 2 小时满足“至少 2 小时”", "Yes, exactly 2 hours meets \"at least 2 hours\""], outcome: "correct" },
      { label: ["要联系服务台处理", "They must contact the service desk"], outcome: "wrong:desk" }
    ],
    rightNote: "“至少”包含正好等于",
    retryNote: "想一想：“至少 2 小时”包不包含 2 小时？",
    side: [{ kind: "sources", items: [{ id: "BOOK-02", text: SRC["BOOK-02"], flag: "key" }] }]
  },
  demo: {
    title: "用两个时间核对边界",
    ask: `${PROMPTS[3]}\n\n【附：BOOK-02 原文】\n【附：我的清理记录】`,
    marks: ["1 小时找服务台，2 小时可自行取消"],
    resultLabel: "边界核对",
    result: [
      { kind: "steps", at: 2, items: [{ text: "恰好 2 小时：可自行取消", sub: "满足“至少 2 小时”" }, { text: "剩 1 小时：联系服务台", sub: "距开始不足 2 小时" }] },
      { kind: "note", at: 2, text: "两个情况，两个明确操作，和原文一致" }
    ]
  },
  practice: {
    id: "clean-record",
    task: "在 CareerOS 里照空白记录清理 BOOK-02，再连同材料发到中间对话框，用 ② 请 AI 核对。",
    checks: [
      { id: "source", text: "写了编号和版本：BOOK-02，预约手册 2.1 现行" },
      { id: "original", text: "原文一栏两句话完整，没被检索正文覆盖" },
      { id: "clean", text: "检索正文只统一空格和换行，至少和不足都在" },
      { id: "terms", text: "主题词单独列出，没写进引文" }
    ],
    copies: [
      { label: "① 空白清理记录", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 材料", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的清理记录",
    left: [
      { kind: "card", label: "原文 · BOOK-02 · 预约手册 v2.1 现行", text: SRC["BOOK-02"] },
      { kind: "card", label: "检索正文", text: SRC["BOOK-02"] }
    ],
    right: [
      { kind: "chips", at: 1, label: "主题词", items: TERMS.replace("主题词：", "").replace("。", "").split("、") },
      { kind: "card", at: 2, tone: "save", label: "边界核对", text: BOUNDARY.replace("边界核对：", "") }
    ]
  },
  wrap: { transfer: "处理 FILES-01 的两句话，保留打印完成与闭馆两个不同触发点。" }
};

export const slides = buildSlides(spec);
