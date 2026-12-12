import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 7 · 按一条完整规则切段 (jr-ai-learning ai-knowledge-base "chunk-boundaries"). */

const NOTE = REFERENCE.split("\n\n").at(-1) ?? "";

const spec: LessonSpec = {
  welcome: {
    title: "按一条完整规则切段",
    lead: "给检索留出足够上下文，又不让无关条款混进来。",
    outcomeTitle: "三个可单独检索的预约文本块",
    outcome: [
      { kind: "sources", items: [{ id: "BOOK-01", tag: "额度", text: SRC["BOOK-01"] }, { id: "BOOK-02", tag: "取消", text: SRC["BOOK-02"] }, { id: "BOOK-03", tag: "迟到", text: SRC["BOOK-03"] }] }
    ]
  },
  idea: {
    title: "一块，回答一件事",
    left: [{ kind: "sources", items: [{ id: "BOOK-01", tag: "额度", text: SRC["BOOK-01"] }, { id: "BOOK-02", tag: "取消", text: SRC["BOOK-02"] }, { id: "BOOK-03", tag: "迟到", text: SRC["BOOK-03"] }] }],
    right: [
      { kind: "vs", at: 1, goodAt: 2, bad: ["按句子或字数切", "取消被切成两半：后一句“不足 2 小时找服务台”单独漂着"], good: ["按规则切", "边界和例外留在同一块"] },
      { kind: "note", at: 3, tone: "ask", text: "整本手册一块：答案在里面，自己翻" }
    ]
  },
  method: {
    title: "切段记录怎么写",
    left: [{ kind: "md", label: "空白切段记录", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "标出额度、取消和迟到三条规则", sub: "不按固定字数截断", at: 1 },
        { text: "把整条取消规则放同一块", sub: "联系服务台条件在块里", at: 1, flag: true },
        { text: "每块保留编号与版本", sub: "预约手册 2.1 作为共同来源", at: 2 },
        { text: "用取消查询核对块", sub: "不会顺带引用候补规则", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-chunk",
    question: ["取消那段有两句：能自行取消的时限，和不足时找服务台。切段时这两句该怎么放？", "The cancellation paragraph has two sentences: the self-service threshold and the service-desk exception. How should they be chunked?"],
    options: [
      { label: ["一句一块，切成两块", "One sentence per chunk"], outcome: "wrong:split" },
      { label: ["和迟到那段合成一块，都讲预约", "Merge with the late-arrival paragraph, since both mention bookings"], outcome: "wrong:merge" },
      { label: ["两句放在同一块", "Keep both sentences in one chunk"], outcome: "correct" }
    ],
    rightNote: "规则和例外一起出现",
    retryNote: "想一想：只拿到前一句，访客会漏掉什么？",
    side: [{ kind: "sources", items: [{ id: "BOOK-02", text: SRC["BOOK-02"], flag: "key" }, { id: "BOOK-03", text: SRC["BOOK-03"] }] }]
  },
  demo: {
    title: "用取消问题试块",
    ask: `${PROMPTS[3]}\n\n【附：预约手册 2.1 原文】\n【附：我切好的三块】`,
    marks: ["只需读 BOOK-02 就能判断两种情况", "不会顺带引用候补规则"],
    resultLabel: "取消问题拿到的块",
    result: [
      { kind: "sources", at: 2, items: [{ id: "BOOK-02", tag: "命中", text: SRC["BOOK-02"], flag: "key" }, { id: "BOOK-03", tag: "没有带出", text: SRC["BOOK-03"], flag: "dim" }] }
    ]
  },
  practice: {
    id: "chunk-record",
    task: "照空白记录切三块，在纸港知识库查一次取消预约，再连同材料发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "topics", text: "按额度、取消、迟到切成三块，没按字数截断" },
      { id: "whole", text: "取消两句在同一块，联系服务台的条件也在" },
      { id: "ids", text: "每块保留原编号和预约手册 2.1 来源" },
      { id: "query", text: "用取消问题核对，只读取消块就能判断，没带出候补规则" }
    ],
    copies: [
      { label: "① 空白切段记录", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[1] },
      { label: "③ 预约手册原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "切好的三块",
    left: [{ kind: "sources", items: [{ id: "BOOK-01", tag: "额度", text: SRC["BOOK-01"] }, { id: "BOOK-02", tag: "取消", text: SRC["BOOK-02"] }, { id: "BOOK-03", tag: "迟到", text: SRC["BOOK-03"], at: 2 }] }],
    right: [{ kind: "card", at: 1, tone: "save", label: "切段说明", text: NOTE }]
  },
  wrap: { transfer: "用设备手册验证规则与例外是否也适合留在同一段。" }
};

export const slides = buildSlides(spec);
