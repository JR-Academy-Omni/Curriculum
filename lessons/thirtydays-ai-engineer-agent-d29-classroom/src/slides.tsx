import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_DRAFT, COMMANDS, COVER_MD, DEMO_CMDS, DEMO_OUT, GZH, LS_TOOLS, PERM_LINE, PROMPT_LINE, RULES_SHOWN, SCRIPTS_BLOCK, STARTER } from "./material";

/* Day 29 · 写一份别人能接手的说明 (qingyou-agent: README.md, system-prompt.md, permissions.js, tests/cases.json). */
const OUT = DEMO_OUT.split("\n");

const spec: LessonSpec = {
  welcome: {
    title: "写一份别人能接手的说明",
    lead: "三个月后的你，也是“别人”。今天写一份 README：怎么跑、规矩写在哪、哪些事它做不了。AI 帮你起草，每一句你对着文件核实。",
    orbit: [
      { text: "README.md", code: true },
      { text: "system-prompt.md", code: true },
      { text: "permissions.js", code: true },
      { text: "cases.json", code: true },
      { text: "grep", code: true },
      { text: "已知的限制" }
    ],
    outcomeTitle: "一份别人能接手的 README",
    outcome: [{ kind: "md", text: COVER_MD, small: true }]
  },
  idea: {
    title: "先收集事实，再让 AI 起草",
    compact: true,
    left: [
      { kind: "code", label: "package.json 里的 scripts", lang: "json", text: SCRIPTS_BLOCK },
      { kind: "code", at: 1, label: "tools 文件夹", lang: "terminal", text: LS_TOOLS }
    ],
    right: [
      { kind: "note", text: "别让 AI 凭空写。事实就在这两处，先抄下来。" },
      {
        kind: "steps",
        items: [
          { text: "把文件列表和 scripts 交给 AI", sub: "材料里没有的事实，写“?”，不许猜", at: 1 },
          { text: "问号留到你自己核实", sub: "核实以后才换成事实", at: 2, flag: true },
          { text: "每条命令亲手跑一遍", sub: "没跑过的写“未验证”", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "规矩写在哪：提示词还是代码",
    compact: true,
    left: [
      { kind: "code", label: "system-prompt.md 第 9 行", lang: "md", text: PROMPT_LINE, from: 9, hot: [9], hotAt: 1 },
      { kind: "code", label: "permissions.js 第 9 行", lang: "js", text: PERM_LINE, from: 9, hot: [9], hotAt: 1 }
    ],
    right: [
      {
        kind: "vs",
        bad: ["提示词", "让模型去转人工", "模型多数时候遵守，没有保证"],
        good: ["代码", "permissions.js 直接拦下", "不管模型说什么都执行"],
        goodAt: 1
      },
      { kind: "note", at: 2, text: "A$300 这条两处都有：规矩表写“两者都有”，并写清代码是兜底。" }
    ]
  },
  check: {
    id: "check-rule-source",
    question: ["“用中文回答”这条规矩，grep 只在提示词里找到。规矩表里怎么标？", "grep finds the rule “answer in Chinese” only in the prompt. How do you mark it in the rules table?"],
    options: [
      { label: ["标成代码，显得严谨", "Mark it as code, it looks more rigorous"], outcome: "wrong:code" },
      { label: ["老实标提示词", "Mark it honestly as the prompt"], outcome: "correct" },
      { label: ["标成两者都有", "Mark it as both"], outcome: "wrong:both" }
    ],
    rightNote: "对：只在提示词里找得到，就标提示词，不为显得严谨改成代码",
    retryNote: "想一想：这句话在 permissions.js 和 agent.js 里搜得到吗？",
    side: [{ kind: "code", label: "grep 的结果", lang: "terminal", text: GZH, hot: [2] }]
  },
  demo: {
    title: "用 grep 核对：规矩真的在那里吗",
    mode: "terminal",
    ask: DEMO_CMDS,
    marks: [],
    resultLabel: "终端打印出来的",
    result: [
      { kind: "code", at: 1, lang: "terminal", text: OUT.slice(0, 3).join("\n"), hot: [1, 3], hotAt: 1 },
      { kind: "code", at: 2, lang: "terminal", text: OUT.slice(3).join("\n"), hot: [1, 2, 3, 4], hotAt: 2 }
    ]
  },
  practice: {
    id: "readme-run",
    task: "收集事实，让 AI 只用你给的材料起草 README，把每条命令亲手跑通，用 grep 核对规矩，再开新聊天只给 README 做新同事测试。",
    checks: [
      { id: "commands-run", text: "README 里每条命令都亲手跑通过，node eval.js 最后是 20/20 passed" },
      { id: "rules-table", text: "规矩表每条都标清提示词还是代码，A$300 那条写两者都有" },
      { id: "limits", text: "已知的限制至少 5 条，每条能指到文件里的证据" },
      { id: "new-colleague", text: "新同事测试：只给 README，AI 答对改退款规矩要改两处" }
    ],
    copies: [
      { label: "① 请 AI 起草 README（问号留着）", text: ASK_DRAFT, preview: ASK_DRAFT.split("\n")[0].slice(0, 70) + "…" },
      { label: "② 在终端逐条运行", text: COMMANDS, preview: COMMANDS.split("\n").slice(0, 3).join("\n"), code: true },
      { label: "③ 作业单（README 骨架）", text: STARTER }
    ],
    finished: [{ kind: "md", text: `## 规矩写在哪，谁来执行\n${RULES_SHOWN}`, small: true }]
  },
  verify: {
    title: "新同事测试：只给 README",
    compact: true,
    wide: "left",
    left: [{ kind: "md", label: "README 里的规矩表（节选）", text: RULES_SHOWN, small: true, hot: [0], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "第一条命令运行什么，期望看到什么", sub: "node run.js 或 node eval.js", at: 0 },
          { text: "改“退款超过多少转人工”改哪两处", sub: "system-prompt.md 和 permissions.js", at: 1, flag: true },
          { text: "哪里看不懂，哪里缺信息", sub: "至少改一条，说漏的挪到显眼处", at: 2 }
        ]
      },
      { kind: "note", at: 2, text: "AI 说没问题就追问：请找出 3 处新同事最可能卡住的地方。" }
    ]
  },
  wrap: { transfer: "给只会 Python 的同事，在 README 里加一节“不懂 JavaScript 也能做的三件事”：只用终端命令，不读代码，比如跑测试、看每天的数字、改提示词里的一条规矩。" }
};

export const slides = buildSlides(spec);
