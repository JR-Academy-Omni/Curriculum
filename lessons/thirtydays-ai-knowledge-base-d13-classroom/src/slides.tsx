import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 13 · 先过滤不应参与答复的资料 (jr-ai-learning ai-knowledge-base "source-filter"). */

const [TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);
const STATUS = "| 资料 | 编号 | 版本 | 状态 | 用途 |\n| --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | 预约、取消、迟到 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | 仅核查旧规则 |";

const spec: LessonSpec = {
  welcome: {
    title: "先过滤不应参与答复的资料",
    lead: "在检索这一步就排除历史版本，不靠答案出来后再纠错。",
    outcomeTitle: "一份取消规则的检索过滤记录",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "先过滤，再答",
    left: [
      { kind: "vs", bad: ["第 9 天", "答案出来后，再判断用哪版"], good: ["今天", "检索时就只看现行段落"] },
      { kind: "sources", at: 1, items: [{ id: "BOOK-02", tag: "候选", text: SRC["BOOK-02"] }, { id: "BOOK-OLD-02", tag: "候选", text: SRC["BOOK-OLD-02"], flag: "old" }] }
    ],
    right: [{ kind: "md", at: 1, label: "资料登记表", text: STATUS, hot: [0], hotAt: 1 }]
  },
  method: {
    title: "过滤记录怎么写",
    left: [{ kind: "md", label: "空白过滤记录", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "从材料列出两条候选", sub: "两条都含取消规则", at: 1 },
        { text: "打开资料页核对版本状态", sub: "历史版仍可打开", at: 1 },
        { text: "输入取消问题并点出处", sub: "只返回 BOOK-02，正文来自 2.1", at: 2, flag: true },
        { text: "手动打开历史版，写两条用途", sub: "2.1 回答现行，1.6 用于追溯", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-filter",
    question: ["为了让取消查询只返回新版那段，下面哪种做法对？", "To make the cancellation query return only the current paragraph, which approach is right?"],
    options: [
      { label: ["删掉旧版那段", "Delete the old paragraph"], outcome: "wrong:delete" },
      { label: ["先照常检索，答案出来后再挑", "Retrieve as usual and pick after the answer"], outcome: "wrong:after" },
      { label: ["检索时按现行状态过滤，旧版留在资料库", "Filter by current status during retrieval; keep the old one in the library"], outcome: "correct" }
    ],
    rightNote: "过滤在前，旧版不删",
    retryNote: "想一想：删掉以后，还能追溯旧规则吗？",
    side: [{ kind: "md", text: STATUS }]
  },
  demo: {
    title: "查一次取消，再开历史版",
    ask: `${PROMPTS[3]}\n\n【附：资料登记表和两段原文】\n【附：我的过滤记录】`,
    marks: ["保留历史且不会误入当前结果"],
    resultLabel: "两条路径",
    result: [{
      kind: "sources", at: 2,
      items: [
        { id: "BOOK-02", tag: "现行查询 · 唯一结果", text: SRC["BOOK-02"], flag: "key" },
        { id: "BOOK-OLD-02", tag: "历史查阅 · 1.6 · 手动展开", text: SRC["BOOK-OLD-02"], flag: "old" }
      ]
    }]
  },
  practice: {
    id: "filter-record",
    task: "照空白记录写候选和理由，在纸港知识库查一次取消、再手动打开历史手册，最后用 ② 请 AI 核对。",
    lab: true,
    checks: [
      { id: "candidates", text: "两条含取消规则的候选都列出来了" },
      { id: "reason", text: "被排除的 BOOK-OLD-02 写了理由：1.6 历史" },
      { id: "current", text: "取消查询只返回 BOOK-02，正文来自 2.1" },
      { id: "history", text: "历史版没删，能从资料库展开，版本号还在" }
    ],
    copies: [
      { label: "① 空白过滤记录", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 资料", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的过滤记录",
    left: [
      { kind: "md", text: TABLE },
      { kind: "note", at: 1, text: NOTE }
    ]
  },
  wrap: { transfer: "给设备手册加入草稿状态，说明草稿和历史版本是否同样参加现行检索。" }
};

export const slides = buildSlides(spec);
