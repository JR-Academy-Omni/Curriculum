import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 12 · 让不同问法找到同一条规则 (jr-ai-learning ai-knowledge-base "query-paraphrases"). */

const [RULE, TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "让不同问法找到同一条规则",
    lead: "用别名补回漏检，同时确认它没有把无关问题拉进来。",
    outcomeTitle: "一份别名表和改写前后的命中对照",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "一个漏检，两条对照",
    left: [
      { kind: "card", tone: "case", label: "要修的问法 · 预期 BOOK-02", text: "撤掉工位 → 加规则前：无" },
      { kind: "sources", items: [{ id: "BOOK-02", tag: "取消", text: SRC["BOOK-02"] }] }
    ],
    right: [
      { kind: "card", at: 1, label: "对照一 · 预期 BOOK-03", text: "工位什么时候放位？" },
      { kind: "card", at: 1, label: "对照二 · 预期 无", text: "工位预约费可以退款吗？" },
      { kind: "note", at: 2, tone: "ask", text: "新钥匙只能开这一扇门" }
    ]
  },
  method: {
    title: "别名回归表怎么填",
    left: [{ kind: "md", label: "空白回归表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "运行三条查询并记下结果", sub: "撤掉工位缺 BOOK-02", at: 1 },
        { text: "在查询规则选 BOOK-02，加新问法", sub: "选取消段而非迟到段", at: 1, flag: true },
        { text: "保存规则并再次查询", sub: "可点击核对 2 小时规则", at: 2 },
        { text: "重跑放位和退款", sub: "两个对照没有新误匹配", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-alias",
    question: ["“撤掉工位”这个新问法，应该指向哪一段？", "Which paragraph should the new phrasing \"drop my slot\" point to?"],
    options: [
      { label: ["BOOK-03：迟到放位", "BOOK-03: late release"], outcome: "wrong:release" },
      { label: ["BOOK-02：访客自行取消", "BOOK-02: visitor self-cancellation"], outcome: "correct" },
      { label: ["不选段落，登记“工位”两个字就行", "No paragraph; register the word \"slot\""], outcome: "wrong:word" }
    ],
    rightNote: "撤掉 = 访客自己取消",
    retryNote: "想一想：哪段写的是访客自己取消？",
    side: [{ kind: "sources", items: [{ id: "BOOK-02", text: SRC["BOOK-02"] }, { id: "BOOK-03", text: SRC["BOOK-03"] }] }]
  },
  demo: {
    title: "加别名，再跑对照",
    ask: `${PROMPTS[3]}\n\n【附：两段原文】\n【附：我加规则前后的结果】`,
    marks: ["两个对照没有新误匹配"],
    resultLabel: "加规则前后",
    result: [{ kind: "md", at: 2, text: TABLE, hot: [0] }, { kind: "note", at: 2, text: RULE }]
  },
  practice: {
    id: "alias-fix",
    task: "在纸港知识库里先跑三条查询，加别名后再跑一遍，把前后结果填进表，发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "gap", text: "确认了漏检：撤掉工位加规则前是无" },
      { id: "target", text: "新问法只加到 BOOK-02，没有当成放位" },
      { id: "phrase", text: "登记的是能表达取消的整句，不是“工位”一个词" },
      { id: "controls", text: "重跑放位和退款：BOOK-03 和资料不足都没变" }
    ],
    copies: [
      { label: "① 空白回归表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[3] },
      { label: "③ 问法和原文", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的别名对照",
    left: [{ kind: "md", text: TABLE, hot: [0] }],
    right: [{ kind: "card", at: 1, tone: "save", label: "结论", text: NOTE }]
  },
  wrap: { transfer: "把 first use 和 induction 加到设备问法对照中，验证中英文能落在同一编号。" }
};

export const slides = buildSlides(spec);
