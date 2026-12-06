import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 4 · 把能答的边界写清楚 (jr-ai-learning ai-knowledge-base "admission-boundary"). */

const [TABLE, PLA] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "把能答的边界写清楚",
    lead: "入场年龄和设备培训是两项条件，分开核对，各引各的出处。",
    outcomeTitle: "一张两行的 15 岁访客决策表",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "一位访客，两道门槛",
    wide: "left",
    left: [{
      kind: "sources",
      items: [
        { id: "VISIT-02", tag: "入场", text: SRC["VISIT-02"], at: 1 },
        { id: "EQUIP-01", tag: "打印", text: SRC["EQUIP-01"], at: 2 }
      ]
    }],
    right: [
      { kind: "card", tone: "case", label: "情境", text: INTRO },
      { kind: "note", at: 3, tone: "ask", text: "成人陪同条件不能替代设备培训要求" }
    ]
  },
  method: {
    title: "决策表怎么填",
    left: [{ kind: "md", label: "空白决策表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "先标访客年龄和同行事实", sub: "15 岁，19 岁成人全程陪同", at: 1 },
        { text: "填入场陪同行", sub: "19 岁达到 18 岁门槛 · VISIT-02", at: 1 },
        { text: "另起一行填打印机培训", sub: "培训尚未完成 · EQUIP-01", at: 2, flag: true },
        { text: "点两段编号核对", sub: "未承诺能立即操作", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-escort",
    question: ["这位 15 岁访客有 19 岁成人全程陪同，还没上打印机培训。他能直接用 3D 打印机吗？", "This 15-year-old is accompanied throughout by a 19-year-old and has no printer induction. Can they use the 3D printer straight away?"],
    options: [
      { label: ["能，有成人陪着就行", "Yes, an adult is with them"], outcome: "wrong:escort" },
      { label: ["不能入场，未满 16 岁", "No, under-16s cannot enter"], outcome: "wrong:no-entry" },
      { label: ["能入场，但用打印机前要先完成培训", "They can enter, but must complete induction before printing"], outcome: "correct" }
    ],
    rightNote: "陪同管入场，培训管打印",
    retryNote: "想一想：陪同那段最后一句写了什么？",
    side: [
      { kind: "card", tone: "case", label: "情境", text: INTRO },
      { kind: "sources", items: [{ id: "VISIT-02", text: SRC["VISIT-02"] }, { id: "EQUIP-01", text: SRC["EQUIP-01"] }] }
    ]
  },
  demo: {
    title: "两条条件各找出处",
    ask: `${PROMPTS[3]}\n\n【附：情境和两段原文】\n【附：我填好的决策表】`,
    marks: ["未承诺能立即操作"],
    resultLabel: "核对后的决策表",
    result: [
      { kind: "md", at: 2, text: TABLE, small: true },
      { kind: "note", at: 2, text: "入场满足；打印先完成培训，没有承诺马上能用" }
    ]
  },
  practice: {
    id: "decision-table",
    task: "在 CareerOS 里照空白表填两行，再连同情境和原文发到中间对话框，用 ② 请 AI 核对。",
    checks: [
      { id: "facts", text: "写清情境事实：15 岁，19 岁成人全程陪同" },
      { id: "entry", text: "入场陪同一行：19 岁达到 18 岁门槛，引用 VISIT-02" },
      { id: "train", text: "首次打印一行：尚未培训，先完成培训再用，引用 EQUIP-01" },
      { id: "pla", text: "没承诺能立即操作，耗材写明只限馆内提供的 PLA" }
    ],
    copies: [
      { label: "① 空白决策表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 情境和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的决策表",
    left: [
      { kind: "md", text: TABLE, hot: [0], hotAt: 0 },
      { kind: "note", at: 2, text: PLA }
    ]
  },
  wrap: { transfer: "把访客改成 16 岁，重新判断陪同规则与培训条件。" }
};

export const slides = buildSlides(spec);
