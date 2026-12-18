import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_FILES, ASK_RULE, COMMANDS_RUN, COMMANDS_TRY, POLICY_3, REFERENCE, RULES, RUNS, RUN_NOTOOL, SEARCH_FN, STARTER, TRY_FOUR } from "./material";

/* Day 11 · 让 Agent 先查退货政策再回答 (qingyou-agent: tools/search_policy.js, data/policy.json, system-prompt.md rule 2). */

const r45 = RUNS["1045"].split("\n"); // cmd, [1] asks, [1] returns, [2] asks, [2] returns, [3] answers, stop
const MATCHES_45 = '[2] tool returns: {"matches":[{"clause":1,…},{"clause":2,…},{"clause":4,…}]}';
const ANSWER_45 = r45[5].slice(0, r45[5].indexOf("reply") + 8) + "订单 QY-1045 是 2026-12-08 送达的，…（政策第 1 条）。…（政策第 4 条）。\"…}";
const COVER_RUN = [r45[0], r45[3], MATCHES_45, ANSWER_45, r45[6]].join("\n");

const DEMO_OUT = [r45[3], MATCHES_45, r45[5], r45[6]].join("\n");

const r47 = RUNS["1047"].split("\n");
const VERIFY_RUN = [r47[0], '[1] tool returns: {"order_id":"QY-1047",…,"item":"实木边桌",…,"delivered":"2026-11-14"}', r47[4].replace(/"text":"[^"]*"/g, '"text":…'), r47[5], r47[6]].join("\n");

const spec: LessonSpec = {
  welcome: {
    title: "让 Agent 先查退货政策再回答",
    lead: "客户说“我想退货”，Agent 不能凭印象答。今天给它接上第二个工具 search_policy，先查青柚的退货条款，回答里每个结论都写明第几条。",
    orbit: [
      { text: "search_policy", code: true },
      { text: "policy.json", code: true },
      { text: "keywords", code: true },
      { text: "clauses", code: true },
      { text: "第 1 条" },
      { text: "QY-1045" }
    ],
    outcomeTitle: "先查订单，再查政策，最后引用条号",
    outcome: [{ kind: "code", lang: "terminal", text: COVER_RUN, hot: [3, 4], hotAt: 1 }]
  },
  idea: {
    title: "它能找到哪几条，由关键词决定",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "tools/search_policy.js 的 run 函数", lang: "js", text: SEARCH_FN, hot: [5, 6, 7, 8], hotAt: 1 }],
    right: [
      { kind: "note", text: "没有向量，没有“懂不懂”：就是看客户的话里出现了几个关键词。" },
      {
        kind: "steps",
        items: [
          { text: "数每条政策的 keywords 有几个词出现在这句话里", sub: "includes，逐词匹配", at: 1 },
          { text: "命中数大于 0 的才留下", sub: "一个词都没对上就不返回", at: 1 },
          { text: "命中多的排前面，一样多时条款号小的在前", sub: "最多取 3 条", at: 2 },
          { text: "一条都没命中：matches 是空数组", sub: "空不等于政策里没写", at: 2, flag: true }
        ]
      }
    ]
  },
  method: {
    title: "放好两个文件，再写第 2 条规则",
    wide: "left",
    left: [
      { kind: "code", label: "system-prompt.md 的做事顺序", lang: "md", text: RULES, hot: [2], hotAt: 1 },
      { kind: "steps", items: [
        { text: "什么时候查", sub: "取消、退货、退款、运费、期限", at: 1 },
        { text: "只按查到的条款回答", sub: "返回里没有的，不说", at: 1 },
        { text: "回答里写条款编号", sub: "写条号，才对得上返回", at: 1 }
      ] }
    ],
    right: [
      { kind: "code", at: 2, label: "没有 search_policy 的时候", lang: "terminal", text: RUN_NOTOOL.split("\n").filter((_, i) => i !== 2).join("\n").replace(/\{"decision":"no_source","reply":"[^"]*"/, '{"decision":"no_source","reply":"这个问题我们的退货政策里没有写，…'), hot: [3], hotAt: 2 },
      { kind: "note", at: 2, tone: "ask", text: "工具不在，它就没法引用政策。" }
    ]
  },
  check: {
    id: "check-keyword-miss",
    question: ["客户说“洗了一次就缩水了”，政策第 3 条明明管质量问题，search_policy 却返回空，原因是什么？", "A customer says the item shrank after one wash. Clause 3 covers quality problems, yet search_policy returns nothing. Why?"],
    options: [
      { label: ["模型没听懂这句话", "The model did not understand the sentence"], outcome: "wrong:model" },
      { label: ["“缩水”不在任何一条的 keywords 里", "The word 缩水 is not in any clause's keywords"], outcome: "correct" },
      { label: ["政策里根本没有质量问题的条款", "The policy has no quality-problem clause at all"], outcome: "wrong:nopolicy" }
    ],
    rightNote: "对：关键词没对上，不等于政策没写",
    retryNote: "想一想：工具只数 keywords 里的词出现了几个",
    side: [{ kind: "code", label: "policy.json 第 3 条", lang: "json", text: POLICY_3, hot: [1] }]
  },
  demo: {
    title: "QY-1045 想退货：先查订单，再查政策",
    mode: "terminal",
    ask: r45[0],
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: DEMO_OUT, hot: [1, 2], hotAt: 1 },
      { kind: "note", at: 2, text: "返回第 1、2、4 条，回答引用第 1、4 条，decision 是 return_ok。" }
    ]
  },
  practice: {
    id: "policy-search",
    task: "把 search_policy.js 和 policy.json 放好，用 try-search.js 测四句话，写好第 2 条规则，再跑五个订单问题，把作业单填完。",
    checks: [
      { id: "rule-2", text: "第 2 条规则写了三样：什么时候查、只按查到的回答、写条款编号" },
      { id: "keywords", text: "try-search 的四句话：预测写在运行之前，“缩水”和“发货”都没有命中" },
      { id: "five-answers", text: "五个问题都填了 decision 和引用的政策第几条" },
      { id: "cite-real", text: "每个回答的条号都在 search_policy 返回的条款里，没有多出来的" }
    ],
    copies: [
      { label: "① 请 AI 讲这两个文件", text: ASK_FILES, preview: ASK_FILES.split("\n")[0] },
      { label: "② 请 AI 给你的规则挑漏洞", text: ASK_RULE, preview: ASK_RULE.split("\n")[0] },
      { label: "③ try-search.js 和运行命令", text: COMMANDS_TRY, preview: "node try-search.js “我想退货” “洗了一次就缩水了” …", code: true },
      { label: "④ 五个问题的命令", text: COMMANDS_RUN, preview: "node run.js “QY-1045 那套香薰蜡烛我没拆，想退” …", code: true }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "回答里的条号，都要在返回里找得到",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "QY-1047：11 月 14 日送达", lang: "terminal", text: VERIFY_RUN, hot: [3, 4], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "search_policy 返回第 1、4 条", sub: "回答引用第 1 条，在返回里", at: 0 },
          { text: "11 月 14 日到 12 月 15 日，31 天", sub: "比 30 天多 1 天，decision 是 return_expired", at: 1 },
          { text: "回答里有返回里没有的条号，就是编造", sub: "毛病在模型，记进常见错", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, text: "返回里漏了该有的条，毛病在关键词，不在模型。" }
    ]
  },
  wrap: { transfer: "换一张订单：李先生的 QY-1043（落地灯，12 月 5 日送达）说“落地灯我不喜欢了，想退”。先预测引用第几条、退款多少（A$159.00 减运费 A$9.95），再运行核对 decision。" }
};

export const slides = buildSlides(spec);
