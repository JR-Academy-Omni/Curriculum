import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 17 · 逐条核对答案有没有依据 (jr-ai-learning ai-knowledge-base "citation-coverage"). */

const [TABLE, FIXED] = REFERENCE.split("\n\n").slice(1);
const DRAFT = INTRO.replace("待审核答复：", "");

const spec: LessonSpec = {
  welcome: {
    title: "逐条核对答案有没有依据",
    lead: "认出那种引用都在、却撑不起结论的答复。",
    outcomeTitle: "一份逐句核对表和修正后的答复",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "有编号，不等于有依据",
    left: [
      { kind: "card", tone: "doc", label: "待审核答复", text: DRAFT },
      { kind: "note", at: 2, tone: "ask", text: "“但有成人陪同就可以免培训”：原文在哪？" }
    ],
    right: [{ kind: "sources", at: 1, items: [{ id: "VISIT-02", text: SRC["VISIT-02"], flag: "key" }, { id: "EQUIP-01", text: SRC["EQUIP-01"] }] }]
  },
  method: {
    title: "逐句核对表怎么填",
    left: [{ kind: "md", label: "空白核对表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "把草稿拆成三条主张", sub: "陪同、培训与免培训", at: 1, flag: true },
        { text: "逐条找支持或冲突的原文", sub: "明确指出 VISIT-02 第二句", at: 1 },
        { text: "删免培训，写修正答复", sub: "逐句附正确段落", at: 2 },
        { text: "打开两段核对修正结果", sub: "保留全程和首次", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-claim",
    question: ["这份草稿里，哪一句没有依据？", "Which sentence in this draft has no support?"],
    options: [
      { label: ["未满 16 岁须由 18 岁以上成人全程陪同", "Under-16s need an adult aged 18+ the whole time"], outcome: "wrong:escort" },
      { label: ["首次用 3D 打印机前要培训", "Induction is needed before first 3D printer use"], outcome: "wrong:training" },
      { label: ["有成人陪同就可以免培训", "An adult escort means no induction is needed"], outcome: "correct" }
    ],
    rightNote: "VISIT-02 第二句排除了免培训",
    retryNote: "想一想：“但”字后面那半句，原文在哪？",
    side: [{ kind: "sources", items: [{ id: "VISIT-02", text: SRC["VISIT-02"] }, { id: "EQUIP-01", text: SRC["EQUIP-01"] }] }]
  },
  demo: {
    title: "逐条找原文",
    ask: `${PROMPTS[1]}\n\n【附：待审核答复和两段原文】\n【附：我拆好的三条主张】`,
    marks: ["明确指出 VISIT-02 第二句"],
    resultLabel: "逐句核对",
    result: [{ kind: "md", at: 2, text: TABLE, hot: [2] }]
  },
  practice: {
    id: "claim-check",
    task: "在 CareerOS 里照空白表逐条核对三条主张并写修正答复，再连同材料发到中间对话框，用 ② 请 AI 核对。",
    checks: [
      { id: "split", text: "草稿拆成三条主张：陪同、培训、免培训" },
      { id: "conflict", text: "指出免培训与 VISIT-02 第二句矛盾" },
      { id: "keep", text: "只删免培训，首次培训的要求还在" },
      { id: "cite", text: "陪同引 VISIT-02，培训引 EQUIP-01，一句一个出处" }
    ],
    copies: [
      { label: "① 空白核对表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 答复和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的核对表",
    left: [
      { kind: "md", text: TABLE, hot: [2] },
      { kind: "card", at: 1, tone: "save", label: "修正答复", text: FIXED.replace("修正答复：", "") }
    ]
  },
  wrap: { transfer: "核对 PVC、工作人员在场和材料批准三个主张，是否都被 EQUIP-02 支撑。" }
};

export const slides = buildSlides(spec);
