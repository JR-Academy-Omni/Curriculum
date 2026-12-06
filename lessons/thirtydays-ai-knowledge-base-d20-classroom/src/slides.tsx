import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, OUTRO, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 20 · 让 Agent 只根据选定出处整理 (jr-ai-learning ai-knowledge-base "grounded-agent"). */

const after = (label: string) => REFERENCE.split(label)[1].split("\n\n")[0];
const QUESTION = after("问题：");
const RULES = after("要求：");
const ANSWER = after("核对后的答复：");
const LOG = after("核对记录：");
const CASE = INTRO.replace("情境：", "");

const spec: LessonSpec = {
  welcome: {
    title: "让 Agent 只根据选定出处整理",
    lead: "给 AI 讲清证据、输出规则和你怎么核对，再由你逐句把关。",
    outcomeTitle: "证据约束要求和核对后的答复",
    outcome: [
      { kind: "card", tone: "doc", label: "要求", text: RULES },
      { kind: "card", tone: "save", label: "核对后的答复", text: ANSWER }
    ]
  },
  idea: {
    title: "三块材料，分开放",
    left: [
      { kind: "card", tone: "case", label: "情境", text: CASE },
      { kind: "note", at: 1, tone: "ask", text: OUTRO }
    ],
    right: [{ kind: "sources", items: [{ id: "VISIT-02", text: SRC["VISIT-02"] }, { id: "EQUIP-01", text: SRC["EQUIP-01"] }] }]
  },
  method: {
    title: "证据约束要求怎么写",
    left: [{ kind: "md", label: "空白要求", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "复制两个选定段落", sub: "包含编号的证据块", at: 1 },
        { text: "写明问题和答案要求", sub: "逐句出处，未知停止推断", at: 1, flag: true },
        { text: "按要求起草答复", sub: "作品编辑器，或复制到 CareerOS 对话", at: 2 },
        { text: "逐句回到原文后保存", sub: "没有编培训预约流程", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-unknown",
    question: ["访客想知道怎么预约培训，可资料里没写。要求里该怎么交代？", "The visitor wants to know how to book induction, but the sources don't say. What should the rules say?"],
    options: [
      { label: ["让 AI 按常识补一个预约流程", "Let the AI fill in a likely booking process"], outcome: "wrong:invent" },
      { label: ["只给 AI 结论，不用贴原文", "Give the AI only the conclusion, no source text"], outcome: "wrong:skip" },
      { label: ["未知写要核对，不补预约流程", "Mark unknowns as to be checked; add no process"], outcome: "correct" }
    ],
    rightNote: "不知道就停，写进要求",
    retryNote: "想一想：资料里有培训预约流程吗？",
    side: [{ kind: "note", tone: "ask", text: OUTRO }]
  },
  demo: {
    title: "按要求起草，再回原文核对",
    ask: `${PROMPTS[3]}\n\n【附：问题、两段原文和答案要求】\n【附：起草的答复】`,
    marks: ["没有编培训预约流程"],
    resultLabel: "核对后的答复",
    result: [{ kind: "card", at: 2, tone: "save", label: "给访客", text: ANSWER }, { kind: "note", at: 2, text: LOG }]
  },
  practice: {
    id: "evidence-prompt",
    task: "照空白要求写好问题、原文和要求，在作品编辑器起草；也可复制到 CareerOS 中间对话框请 AI 起草，再用 ② 核对，最后自己逐句回原文。",
    checks: [
      { id: "evidence", text: "放进两段原文和编号，不只贴结论" },
      { id: "rules", text: "要求写明逐句附出处、资料不足停止推断" },
      { id: "review", text: "AI 起草后逐句对照原文，人和工具分开记录" },
      { id: "invent", text: "没有编培训预约流程，写成向服务台查证" }
    ],
    copies: [
      { label: "① 空白要求", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[1] },
      { label: "③ 情境和原文", text: MATERIAL }
    ],
    finished: [{ kind: "card", tone: "doc", label: "要求", text: RULES }, { kind: "card", tone: "save", label: "核对后的答复", text: ANSWER }]
  },
  verify: {
    title: "做好的要求和答复",
    left: [
      { kind: "card", tone: "doc", label: "问题", text: QUESTION },
      { kind: "card", tone: "doc", label: "要求", text: RULES }
    ],
    right: [
      { kind: "card", at: 1, tone: "save", label: "核对后的答复", text: ANSWER },
      { kind: "note", at: 1, text: LOG }
    ]
  },
  wrap: { transfer: "换成打印队列与隐私规则，用同一份要求，检查每句话能否回到不同原文。" }
};

export const slides = buildSlides(spec);
