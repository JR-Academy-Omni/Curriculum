import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 8 · 用稳定编号定位一句原文 (jr-ai-learning ai-knowledge-base "stable-citations"). */

const CONCLUSION = REFERENCE.split("\n\n").at(-1) ?? "";
const ORIGINAL = [
  { id: "EQUIP-01", tag: "打印", text: SRC["EQUIP-01"] },
  { id: "EQUIP-02", tag: "激光切割", text: SRC["EQUIP-02"] },
  { id: "EQUIP-03", tag: "故障", text: SRC["EQUIP-03"] }
];
const REORDERED = [ORIGINAL[2], ORIGINAL[0], ORIGINAL[1]];

const spec: LessonSpec = {
  welcome: {
    title: "用稳定编号定位一句原文",
    lead: "文档的排序怎么变，引用都落在同一段。",
    outcomeTitle: "三条带版本、编号和完整引文的引用记录",
    outcome: [
      { kind: "chips", label: "设备使用手册 1.8 · 按故障、打印、切割排列", items: ["EQUIP-03 故障", "EQUIP-01 打印", "EQUIP-02 激光切割"] },
      { kind: "sources", items: [REORDERED[2]] },
      { kind: "note", text: "排序变了，编号和原文都没变" }
    ]
  },
  idea: {
    title: "编号是地址，不是座位号",
    left: [{ kind: "sources", items: ORIGINAL.map((item) => ({ ...item, tag: `${item.tag} · 设备使用手册 1.8` })) }],
    right: [
      { kind: "chips", at: 1, label: "重排：故障、打印、切割", items: ["EQUIP-03 故障", "EQUIP-01 打印", "EQUIP-02 激光切割"] },
      { kind: "note", at: 2, text: "编号跟着原文走，不跟着位置走" }
    ]
  },
  method: {
    title: "引用记录怎么写",
    left: [{ kind: "md", label: "空白引用记录", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "写资料名、版本和三个编号", sub: "同属设备手册 1.8", at: 1 },
        { text: "每段完整抄入", sub: "包含激光材料批准和 PVC 条件", at: 1 },
        { text: "调整三段展示次序", sub: "整行一起挪，EQUIP-03 仍指故障", at: 2, flag: true },
        { text: "在纸港知识库点击激光引用", sub: "EQUIP-02 高亮原文", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-renumber",
    question: ["三条记录改成按故障、打印、切割排列，激光切割那条现在排第三。它的编号该写什么？", "The records are reordered as fault, printing, laser. The laser record is now third. Which ID does it carry?"],
    options: [
      { label: ["EQUIP-03，因为排第三", "EQUIP-03, because it is third"], outcome: "wrong:renumber" },
      { label: ["EQUIP-02，编号跟着原文走", "EQUIP-02, the ID stays with the text"], outcome: "correct" },
      { label: ["写“第三条”", "Write \"record 3\""], outcome: "wrong:position" }
    ],
    rightNote: "排第几都一样，编号不变",
    retryNote: "想一想：重排前后，激光那段的原文变了吗？",
    side: [{ kind: "chips", label: "重排后", items: ["EQUIP-03 故障", "EQUIP-01 打印", "？ 激光切割"] }, { kind: "sources", items: [ORIGINAL[1]] }]
  },
  demo: {
    title: "重排后再核对原文",
    ask: `${PROMPTS[1]}\n\n【附：设备使用手册 1.8 原文】\n【附：我重排后的引用记录】`,
    marks: ["包含激光材料批准和 PVC 条件"],
    resultLabel: "重排后的三条引用",
    result: [{ kind: "sources", at: 2, items: [REORDERED[0], REORDERED[1], { ...REORDERED[2], flag: "key" }] }]
  },
  practice: {
    id: "citation-record",
    task: "照空白表写三条引用并重排，连同材料发给 AI 用 ② 核对，再在纸港知识库里点一次激光引用。",
    lab: true,
    checks: [
      { id: "meta", text: "每条写了设备使用手册、1.8 版和段落编号" },
      { id: "full", text: "三段原文完整，EQUIP-02 保留材料确认和 PVC 禁用" },
      { id: "order", text: "按故障、打印、切割重排后，编号一个没改" },
      { id: "click", text: "点激光引用，打开的是 EQUIP-02 的原文" }
    ],
    copies: [
      { label: "① 空白引用记录", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[1] },
      { label: "③ 设备手册原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的引用记录",
    left: [{ kind: "sources", items: REORDERED }],
    right: [{ kind: "card", tone: "save", label: "结论", text: CONCLUSION, at: 1 }]
  },
  wrap: { transfer: "把编号方法用于一本十页的手册，比较段落编号和页码在换版时的作用。" }
};

export const slides = buildSlides(spec);
