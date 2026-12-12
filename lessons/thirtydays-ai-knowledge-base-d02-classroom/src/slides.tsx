import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 2 · 登记资料和版本 (jr-ai-learning ai-knowledge-base "source-inventory"). */

const [TABLE, RULE] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "登记资料和版本",
    lead: "让每份文件都有稳定的编号、版本和引用范围，同名手册也不会混在一起。",
    outcomeTitle: "一张五行的资料登记表",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "同名手册，两条记录",
    wide: "left",
    left: [{
      kind: "sources",
      items: [
        { id: "BOOK-02", tag: "预约手册 2.1 · 现行", text: SRC["BOOK-02"], flag: "key" },
        { id: "BOOK-OLD-02", tag: "预约手册 1.6 · 历史", text: SRC["BOOK-OLD-02"], flag: "old", at: 1 }
      ]
    }],
    right: [
      { kind: "note", at: 1, tone: "ask", text: "2 小时还是 24 小时？两段都拿来回答，访客会收到两个答案" },
      { kind: "card", at: 3, tone: "save", label: "登记表要分清", text: "名字一样，编号不一样：BOOK 和 BOOK-OLD；状态也不一样：现行和历史。" }
    ]
  },
  method: {
    title: "登记表怎么填",
    left: [{ kind: "md", label: "空白登记表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "材料里的五条记录各抄一行", sub: "两版预约手册占两行", at: 1 },
        { text: "补版本和状态", sub: "四份现行，一份历史", at: 1 },
        { text: "填段落范围和用途", sub: "历史行只写仅核查旧规则", at: 2 },
        { text: "在资料库把两个取消段并排", sub: "当前答案使用 BOOK-02", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-key",
    question: ["两份资料都叫预约手册，登记表靠什么把它们分开？", "Two documents are both called the booking guide. What keeps them apart in the inventory?"],
    options: [
      { label: ["靠文件名", "The file name"], outcome: "wrong:name" },
      { label: ["只留新版一行，旧版删掉", "Keep only the new one and delete the old row"], outcome: "wrong:drop" },
      { label: ["靠编号：BOOK 和 BOOK-OLD", "The ID: BOOK and BOOK-OLD"], outcome: "correct" }
    ],
    rightNote: "名字可以一样，编号不能一样",
    retryNote: "想一想：哪一列每行都不一样？",
    side: [{ kind: "md", text: "| 资料 | 编号 | 版本 | 状态 |\n| --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 |" }]
  },
  demo: {
    title: "两个取消段并排核对",
    ask: `${PROMPTS[3]}\n\n【附：资料登记表和两段原文】`,
    marks: ["当前答案使用 BOOK-02"],
    resultLabel: "并排的两段",
    result: [
      {
        kind: "sources", at: 2,
        items: [
          { id: "BOOK-02", tag: "现行 · 用于当前答案", text: SRC["BOOK-02"], flag: "key" },
          { id: "BOOK-OLD-02", tag: "历史 · 只供追溯", text: SRC["BOOK-OLD-02"], flag: "old" }
        ]
      }
    ]
  },
  practice: {
    id: "source-inventory",
    task: "打开纸港知识库，照空白表登记五份资料，再连同资料发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "rows", text: "五份资料各占一行，两版预约手册分成 BOOK 和 BOOK-OLD" },
      { id: "status", text: "写了版本和状态：四份现行，BOOK-OLD 标历史" },
      { id: "range", text: "每行有段落范围和用途，历史行只用于核查旧规则" },
      { id: "compare", text: "在资料库把 2 小时和 24 小时并排核对，当前答案用 BOOK-02" }
    ],
    copies: [
      { label: "① 空白登记表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[0] },
      { label: "③ 资料", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的登记表",
    left: [
      { kind: "md", text: TABLE, hot: [4], hotAt: 1 },
      { kind: "note", at: 2, text: RULE }
    ]
  },
  wrap: { transfer: "把两版设备说明放进同一登记表，用新的一列记录替代关系。" }
};

export const slides = buildSlides(spec);
