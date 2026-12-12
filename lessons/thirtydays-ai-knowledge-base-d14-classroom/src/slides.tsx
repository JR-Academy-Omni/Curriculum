import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 14 · 给复合问题分配独立证据 (jr-ai-learning ai-knowledge-base "separate-evidence"). */

const [TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);
const CASE = INTRO.replace("情境：", "");

const spec: LessonSpec = {
  welcome: {
    title: "给复合问题分配独立证据",
    lead: "把一次查询拆成两个能单独核对的判断。",
    outcomeTitle: "一个含两段出处的双条件证据包",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "一句话，两件事",
    wide: "left",
    left: [{ kind: "sources", at: 1, items: [{ id: "VISIT-02", tag: "能不能进门", text: SRC["VISIT-02"] }, { id: "EQUIP-01", tag: "能不能开机", text: SRC["EQUIP-01"] }] }],
    right: [
      { kind: "card", tone: "case", label: "情境", text: CASE },
      { kind: "note", at: 2, tone: "ask", text: "两项未知：陪同者情况、培训状态" }
    ]
  },
  method: {
    title: "证据包怎么写",
    left: [{ kind: "md", label: "空白证据包", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "把合问拆成入场与设备两条", sub: "不把两件事混成一个许可", at: 1 },
        { text: "每个子问题抄完整原文", sub: "保留全程和首次两个条件", at: 1 },
        { text: "先单独查，再合起来查", sub: "两个编号都出现在合问结果", at: 2, flag: true },
        { text: "写下资料推不出的事", sub: "陪同情况、培训状态待核对", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-age",
    question: ["入场手册那段里的“年满 18 岁”，说的是谁的年龄？", "In the visitor handbook paragraph, whose age does \"aged 18 or over\" describe?"],
    options: [
      { label: ["所有访客：18 岁以下都不能来", "Every visitor: under-18s cannot come"], outcome: "wrong:visitor" },
      { label: ["陪同的成人", "The accompanying adult"], outcome: "correct" },
      { label: ["必须是工作人员", "It must be a staff member"], outcome: "wrong:staff" }
    ],
    rightNote: "16 岁管访客，18 岁管陪同者",
    retryNote: "想一想：谁未满 16 岁，谁年满 18 岁？",
    side: [{ kind: "sources", items: [{ id: "VISIT-02", text: SRC["VISIT-02"], flag: "key" }] }]
  },
  demo: {
    title: "先单独查，再合起来查",
    ask: `${PROMPTS[2]}\n\n【附：情境和两段原文】\n【附：两次单独查询和一次合问的结果】`,
    marks: ["若少一个，查漏的是哪个条件"],
    resultLabel: "合问：15 岁第一次用 3D 打印机，需要成人陪同和培训吗？",
    result: [{ kind: "chips", at: 2, label: "合问返回", items: ["VISIT-02 入场陪同", "EQUIP-01 首次打印"] }, { kind: "note", at: 2, text: "两个编号都在，一个没少" }]
  },
  practice: {
    id: "evidence-pack",
    task: "照空白证据包填两行，在纸港知识库先单独查、再合起来查，最后用 ② 请 AI 核对。",
    lab: true,
    checks: [
      { id: "split", text: "合问拆成两行：入场陪同、首次打印" },
      { id: "quote", text: "两段原文完整，保留“全程”和“首次”" },
      { id: "both", text: "合问结果里 VISIT-02 和 EQUIP-01 都在" },
      { id: "unknown", text: "陪同者情况和培训状态写成未知，没默认完成" }
    ],
    copies: [
      { label: "① 空白证据包", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 情境和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的证据包",
    left: [
      { kind: "md", text: TABLE },
      { kind: "note", at: 1, text: NOTE }
    ]
  },
  wrap: { transfer: "同时查询预约取消和打印文件保留规则，核对两个来源分别支持哪句话。" }
};

export const slides = buildSlides(spec);
