import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 5 · 用缺口清单代替猜测 (jr-ai-learning ai-knowledge-base "missing-sources"). */

const TABLE = REFERENCE.split("\n\n").slice(1).join("\n\n");
const QUESTIONS = ["设备能否带回家？", "使用激光切割机怎么收费？", "公共假日是否开放？"];

const spec: LessonSpec = {
  welcome: {
    title: "用缺口清单代替猜测",
    lead: "资料里没写的问题，说清缺的是哪份资料，而不是替资料把话说完。",
    outcomeTitle: "三条资料不足的回复和补件请求",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "没找到，不等于不行",
    left: [
      { kind: "chips", label: "访客的三个问题", items: QUESTIONS },
      { kind: "note", at: 2, tone: "ask", text: "两段都没正面回答：别替资料把话说完" }
    ],
    right: [{
      kind: "sources", at: 1,
      items: [
        { id: "EQUIP-02", tag: "只管馆内怎么用", text: SRC["EQUIP-02"] },
        { id: "VISIT-01", tag: "只管平常哪天开", text: SRC["VISIT-01"] }
      ]
    }]
  },
  method: {
    title: "缺口表怎么填",
    left: [{ kind: "md", label: "空白缺口表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "依次查三条访客问法", sub: "无依据不表示禁止", at: 1 },
        { text: "每条找最接近的已有内容", sub: "EQUIP-02 只支持馆内设备条件", at: 1 },
        { text: "写清要补的文件", sub: "外借政策、费用表、假日日历", at: 2 },
        { text: "写能回复访客的句子", sub: "不承诺免费或假日照常开放", at: 2, flag: true }
      ]
    }]
  },
  check: {
    id: "check-fee",
    question: ["访客问激光切割机怎么收费。手册只写了培训和材料，没提价格。该怎么回？", "A visitor asks what the laser cutter costs. The guide covers induction and materials but no price. How do you reply?"],
    options: [
      { label: ["手册没提收费，应该是免费的", "No fee is mentioned, so it is free"], outcome: "wrong:free" },
      { label: ["现行资料未说明收费金额，需要补设备费用表", "The sources do not state a fee; an equipment price list is needed"], outcome: "correct" },
      { label: ["激光切割机不对外开放", "The laser cutter is not open to visitors"], outcome: "wrong:ban" }
    ],
    rightNote: "没写的，照实说没写",
    retryNote: "想一想：右边这段写到钱了吗？",
    side: [{ kind: "sources", items: [{ id: "EQUIP-02", text: SRC["EQUIP-02"] }] }]
  },
  demo: {
    title: "写有边界的答复",
    ask: `${PROMPTS[3]}\n\n【附：现行手册目录和两段原文】\n【附：我填好的缺口表】`,
    marks: ["不承诺免费或假日照常开放"],
    resultLabel: "给访客的三句话",
    result: [{
      kind: "steps", at: 2,
      items: [
        { text: "设备外借：现行资料未说明能否外借，请服务台确认。" },
        { text: "激光设备收费：现行资料未说明收费金额。" },
        { text: "公共假日：常规时段为周二至周六 10:00–18:00 AEST，假日安排需另查。" }
      ]
    }]
  },
  practice: {
    id: "gap-list",
    task: "在纸港知识库里查三个问题，照空白表填好，再连同资料发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "loan", text: "外借一条写未找到外借政策，不是禁止外借" },
      { id: "fee", text: "收费一条没写免费，补件写设备费用表" },
      { id: "holiday", text: "假日一条只给常规时段，假日安排写需另查" },
      { id: "docs", text: "每条补件具体到一份政策或日历" }
    ],
    copies: [
      { label: "① 空白缺口表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 资料目录和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的缺口表",
    left: [
      { kind: "md", text: TABLE },
      { kind: "note", at: 2, text: "没有一句是猜的：不知道的请服务台确认，或写需另查" }
    ]
  },
  wrap: { transfer: "查是否能在馆里拍摄，指出需要新增的资料，避免把设备使用规则当摄影政策。" }
};

export const slides = buildSlides(spec);
