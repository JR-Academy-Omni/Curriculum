import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 11 · 用主题和意图一起检索 (jr-ai-learning ai-knowledge-base "topic-and-intent"). */

const [TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);
const QUESTIONS = ["工位可以预约多久？", "怎么取消预约？", "工位什么时候放位？"];

const spec: LessonSpec = {
  welcome: {
    title: "用主题和意图一起检索",
    lead: "只靠关键词，三段都谈预约；加上访客要做的动作，才能缩小到一段。",
    outcomeTitle: "一张按对象和动作选段落的查询规则表",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "只靠关键词，三段全中",
    left: [
      { kind: "chips", label: "三个问题", items: QUESTIONS },
      { kind: "note", at: 1, tone: "ask", text: "只拿“预约”去找：三段全是候选" },
      { kind: "card", at: 2, tone: "save", label: "再看动作", text: "能约多久｜自己取消｜什么时候放位" }
    ],
    right: [{ kind: "sources", items: [{ id: "BOOK-01", text: SRC["BOOK-01"] }, { id: "BOOK-02", text: SRC["BOOK-02"] }, { id: "BOOK-03", text: SRC["BOOK-03"] }] }]
  },
  method: {
    title: "查询规则表怎么填",
    left: [{ kind: "md", label: "空白规则表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "读三段，把预约相关候选列出来", sub: "候选清单保留三种意图", at: 1 },
        { text: "给三个问题各写一个动作词", sub: "时长、取消和放位", at: 1, flag: true },
        { text: "运行三个问法并记录编号", sub: "每条只有正确编号", at: 2 },
        { text: "为取消补一个口语问法", sub: "原三条仍命中原段落", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-keyword",
    question: ["只拿“预约”当关键词去查，会找到几段？", "If you search with only the keyword \"booking\", how many paragraphs come back?"],
    options: [
      { label: ["一段", "One"], outcome: "wrong:one" },
      { label: ["三段全中", "All three"], outcome: "correct" },
      { label: ["一段都找不到", "None"], outcome: "wrong:none" }
    ],
    rightNote: "同主题，不同任务",
    retryNote: "想一想：三段里都有“预约”吗？",
    side: [{ kind: "sources", items: [{ id: "BOOK-01", text: SRC["BOOK-01"] }, { id: "BOOK-02", text: SRC["BOOK-02"] }, { id: "BOOK-03", text: SRC["BOOK-03"] }] }]
  },
  demo: {
    title: "三个问法各找一段",
    ask: `${PROMPTS[2]}\n\n【附：三段原文】\n【附：我的查询规则表和运行结果】`,
    marks: ["每条只有正确编号"],
    resultLabel: "三个问法的结果",
    result: [{ kind: "md", at: 2, text: TABLE }]
  },
  practice: {
    id: "query-rules",
    task: "照空白表写对象和动作，在纸港知识库逐条查，再补一条取消的口语问法并重跑，最后用 ② 请 AI 核对。",
    lab: true,
    checks: [
      { id: "action", text: "三个问题的动作词各不相同：时长、取消、放位" },
      { id: "map", text: "取消对应 BOOK-02，放位对应 BOOK-03，没有全连到 BOOK-01" },
      { id: "once", text: "三个问法运行后，每条只有正确编号" },
      { id: "rerun", text: "补了取消口语问法后，原来三条重跑仍命中原段落" }
    ],
    copies: [
      { label: "① 空白规则表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 问题和三段原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的查询规则表",
    left: [
      { kind: "md", text: TABLE },
      { kind: "note", at: 1, text: NOTE }
    ]
  },
  wrap: { transfer: "为设备手册加上设备类型和动作两个检索维度，区分打印与切割。" }
};

export const slides = buildSlides(spec);
