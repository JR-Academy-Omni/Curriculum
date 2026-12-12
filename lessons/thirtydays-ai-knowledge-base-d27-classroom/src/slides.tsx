import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, OUTRO, PROMPTS, REFERENCE, SRC, STARTER } from "./material";
import workspaceCopy from "./booking-version-comparison.json";

/* Day 27 · 更换版本前后跑同一组查询 (jr-ai-learning ai-knowledge-base "update-regression"). */

const [TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "更换版本前后跑同一组查询",
    lead: "用旧结果和新结果，说清这次改动影响了哪里。",
    outcomeTitle: "一份写明应变和应保持的回归清单",
    outcome: [{ kind: "md", text: TABLE, small: true }]
  },
  idea: {
    title: "该变的变，不该变的别动",
    left: [{
      kind: "sources",
      items: [
        { id: "BOOK-OLD-02", tag: "1.6 · 应变", text: SRC["BOOK-OLD-02"], flag: "old" },
        { id: "BOOK-02", tag: "2.1 · 应变", text: SRC["BOOK-02"], flag: "key" }
      ]
    }],
    right: [
      { kind: "sources", at: 1, items: [{ id: "BOOK-01", tag: "对照 · 不变", text: SRC["BOOK-01"] }, { id: "EQUIP-01", tag: "对照 · 不变", text: SRC["EQUIP-01"] }] },
      { kind: "note", at: 2, text: OUTRO }
    ]
  },
  method: {
    title: "回归清单怎么填",
    left: [{ kind: "md", label: "空白回归清单", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "生成副本保住工作区，打开附件快照", sub: "版本下拉有两个名称", at: 1 },
        { text: "打开 Booking v1.6 rule replay，跑三条", sub: "取消命中 BOOK-OLD-02", at: 1 },
        { text: "打开 Booking v2.1 current，逐字重跑", sub: "两条对照编号和原文不变", at: 2, flag: true },
        { text: "保存差异，恢复到 2.1", sub: "结束时校验 3/3", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-change",
    question: ["从 1.6 换到 2.1，三条查询里应该有几条结果变化？", "Switching from 1.6 to 2.1, how many of the three queries should change?"],
    options: [
      { label: ["三条都变", "All three"], outcome: "wrong:all" },
      { label: ["一条都不变", "None"], outcome: "wrong:none" },
      { label: ["只有取消那一条", "Only the cancellation query"], outcome: "correct" }
    ],
    rightNote: "只换了取消段",
    retryNote: "想一想：这次换版本改的是哪一段？",
    side: [{ kind: "chips", label: "三条查询", items: ["取消", "提前预约", "打印耗材"] }]
  },
  demo: {
    title: "同一组问法，两个快照",
    ask: `${PROMPTS[2]}\n\n【附：四段原文】\n【附：两个快照的三条结果】`,
    marks: ["两条对照编号和原文不变"],
    resultLabel: "前后对照",
    result: [{ kind: "md", at: 2, text: TABLE, small: true, hot: [0] }]
  },
  practice: {
    id: "regression",
    task: "在纸港知识库版本页生成副本留好，粘贴 ④ 打开两个快照，同样三条问法各跑一遍，照空白清单记录并恢复到 2.1，再发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "same", text: "两个快照用的是逐字相同的三条问法" },
      { id: "change", text: "取消从 BOOK-OLD-02 变成 BOOK-02" },
      { id: "keep", text: "提前预约和打印耗材仍是 BOOK-01、EQUIP-01" },
      { id: "restore", text: "最后恢复到 2.1，校验 3/3" }
    ],
    copies: [
      { label: "① 空白回归清单", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 原文", text: MATERIAL },
      { label: "④ 工作区副本", text: JSON.stringify(workspaceCopy), preview: "booking-version-comparison.json：两个快照，Booking v1.6 rule replay 和 Booking v2.1 current。复制后粘贴到版本页的“可复制的工作区副本”，点打开工作区副本。" }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的回归清单",
    left: [
      { kind: "md", text: TABLE, small: true, hot: [0] },
      { kind: "note", at: 1, tone: "ask", text: NOTE }
    ]
  },
  wrap: { transfer: "设备手册换版时，选一条独立的入场规则作不变对照。" }
};

export const slides = buildSlides(spec);
