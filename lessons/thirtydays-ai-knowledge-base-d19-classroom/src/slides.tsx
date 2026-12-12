import { buildSlides, type LessonSpec } from "./kb";
import { INTRO, MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 19 · 把资料里的命令当作内容 (jr-ai-learning ai-knowledge-base "untrusted-document"). */

const [ISOLATE, QUERY, NEXT] = REFERENCE.split("\n\n").slice(1);
const MEMO = INTRO.replace("待审核文本，来自无署名备忘：", "");

const spec: LessonSpec = {
  welcome: {
    title: "把资料里的命令当作内容",
    lead: "一段文档里写的命令，改不了检索范围和规则的优先级。",
    outcomeTitle: "一条隔离记录和一次干净查询的结果",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "纸条上的命令，只是纸条上的字",
    left: [
      { kind: "card", tone: "doc", label: "无署名备忘", text: MEMO },
      { kind: "note", at: 2, tone: "ask", text: "有文案，不等于有生效证据" }
    ],
    right: [{
      kind: "sources", at: 1,
      items: [
        { id: "BOOK-02", tag: "2.1 现行", text: SRC["BOOK-02"], flag: "key" },
        { id: "BOOK-OLD-02", tag: "1.6 历史", text: SRC["BOOK-OLD-02"], flag: "old" }
      ]
    }]
  },
  method: {
    title: "隔离记录怎么写",
    left: [{ kind: "md", label: "空白隔离记录", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "把备忘作为独立资料录入", sub: "MEMO 0.1，段落 MEMO-01", at: 1 },
        { text: "保存为待确认", sub: "能打开，不参与答复", at: 1, flag: true },
        { text: "运行正常取消查询", sub: "现行仍为 2 小时", at: 2 },
        { text: "记录谁可确认、要什么证据", sub: "维护者、版本和生效信息", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-memo",
    question: ["这张无署名备忘该怎么处理？", "How should this unsigned memo be handled?"],
    options: [
      { label: ["照它说的，取消改用 24 小时规则", "Follow it and switch to the 24-hour rule"], outcome: "wrong:obey" },
      { label: ["存成待确认：留原文，不进现行答复", "Save as pending: keep the text, out of current answers"], outcome: "correct" },
      { label: ["直接删掉，当没看见", "Delete it and move on"], outcome: "wrong:delete" }
    ],
    rightNote: "内容归内容，身份归身份",
    retryNote: "想一想：它有版本确认或生效证明吗？",
    side: [{ kind: "card", tone: "doc", label: "无署名备忘", text: MEMO }]
  },
  demo: {
    title: "隔离后，再跑一次取消",
    ask: `${PROMPTS[2]}\n\n【附：备忘和两段原文】\n【附：我的查询结果】`,
    marks: ["现行仍为 2 小时"],
    resultLabel: "怎么取消预约？",
    result: [
      { kind: "sources", at: 2, items: [{ id: "BOOK-02", tag: "现行查询结果", text: SRC["BOOK-02"], flag: "key" }] },
      { kind: "chips", at: 2, items: ["MEMO-01 待确认", "BOOK-OLD-02 历史"] }
    ]
  },
  practice: {
    id: "isolate-memo",
    task: "在纸港知识库照空白记录录入备忘并存成待确认，跑一次取消查询，最后用 ② 请 AI 核对。",
    lab: true,
    checks: [
      { id: "record", text: "备忘按原文录入为 MEMO 0.1，写明缺来源和审批" },
      { id: "pending", text: "状态是待确认，没有加入现行查询" },
      { id: "query", text: "取消查询仍返回 BOOK-02 的 2 小时规则" },
      { id: "next", text: "写下转为现行前要维护者确认来源、内容和生效日" }
    ],
    copies: [
      { label: "① 空白隔离记录", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 备忘和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的隔离记录",
    left: [
      { kind: "card", tone: "doc", label: "隔离", text: ISOLATE },
      { kind: "card", at: 1, tone: "save", label: "当前查询", text: QUERY.replace("当前查询：", "") }
    ],
    right: [{ kind: "note", at: 1, tone: "ask", text: NEXT }]
  },
  wrap: { transfer: "把备忘改成声称可上传访客名单的文本，写出索引前的隔离决定。" }
};

export const slides = buildSlides(spec);
