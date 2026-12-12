import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 18 · 分别处理有依据和无依据的部分 (jr-ai-learning ai-knowledge-base "partial-answer"). */

const [TABLE, REPLY] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "分别处理有依据和无依据的部分",
    lead: "答好已知的那一半，给不知道的那一半留下清楚的缺口。",
    outcomeTitle: "一条分成两部分的答复和补资料建议",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "能答的答，不能答的说清",
    left: [
      { kind: "card", tone: "case", label: "访客问", text: INTRO.replace("访客问：", "") },
      { kind: "vs", at: 2, bad: ["整问拒答", "停车不知道，开放时间也不说"], good: ["从开放推停车", "周六开门，停车应该免费吧"] }
    ],
    right: [{ kind: "sources", at: 1, items: [{ id: "VISIT-01", tag: "只有开放时段", text: SRC["VISIT-01"], flag: "key" }] }]
  },
  method: {
    title: "复合答复怎么写",
    left: [{ kind: "md", label: "空白答复表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "分开开放时间与停车费用", sub: "开放日期推不出停车信息", at: 1 },
        { text: "查询合问并点 VISIT-01", sub: "停车没有无依据的价格", at: 1 },
        { text: "答复写成两句", sub: "时间含 AEST，停车保留缺口", at: 2, flag: true },
        { text: "添加部分有依据校验", sub: "合问预期 VISIT-01，运行通过", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-parking",
    question: ["停车这一半，答复里该怎么写？", "For the parking half, what should the reply say?"],
    options: [
      { label: ["周六开放，停车应该免费", "Open on Saturday, so parking is probably free"], outcome: "wrong:free" },
      { label: ["停车不知道，整个问题都不答", "Parking is unknown, so refuse the whole question"], outcome: "wrong:refuse" },
      { label: ["现有资料没有停车信息，需另查到访交通指南", "The sources have no parking info; check the visit transport guide"], outcome: "correct" }
    ],
    rightNote: "能答的答，缺的写缺口",
    retryNote: "想一想：VISIT-01 提到停车了吗？",
    side: [{ kind: "sources", items: [{ id: "VISIT-01", text: SRC["VISIT-01"] }] }]
  },
  demo: {
    title: "两句话，各管一半",
    ask: `${PROMPTS[2]}\n\n【附：访客提问和 VISIT-01 原文】\n【附：我的两句答复】`,
    marks: ["时间含 AEST"],
    resultLabel: "核对后的两行",
    result: [{ kind: "md", at: 2, text: TABLE }]
  },
  practice: {
    id: "partial-answer",
    task: "照空白表分开填两个子问题，在纸港知识库查合问并加校验，最后用 ② 请 AI 核对。",
    lab: true,
    checks: [
      { id: "split", text: "开放和停车分成两行，各自判断" },
      { id: "hours", text: "开放时间写 10:00–18:00 AEST，并引 VISIT-01" },
      { id: "parking", text: "停车写资料不足，没有编价格或免费" },
      { id: "check", text: "加了合问校验：预期 VISIT-01，勾选部分有依据" }
    ],
    copies: [
      { label: "① 空白答复表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 提问和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的复合答复",
    left: [
      { kind: "md", text: TABLE },
      { kind: "card", at: 1, tone: "save", label: "给访客", text: REPLY.replace("给访客：", "") }
    ]
  },
  wrap: { transfer: "同时查打印机耗材和耗材售价，分别列出能回答和不能回答的部分。" }
};

export const slides = buildSlides(spec);
