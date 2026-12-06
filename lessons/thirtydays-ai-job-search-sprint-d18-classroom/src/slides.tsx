import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 18: ajs-precheck). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-item",
    question: inLang("哪一项能放进自检单？", "Which item belongs on the checklist?"),
    options: [
      { label: inLang("检查拼写", "Check spelling"), outcome: "wrong:vague" },
      { label: inLang("简历和求职信里的公司名，与岗位原文一致吗？", "Does the company name in the résumé and letter match the posting?"), outcome: "correct" },
      { label: inLang("材料大概没问题吧", "The material is probably fine"), outcome: "wrong:maybe" }
    ],
    rightNote: "写清查哪里、和什么比",
    retryNote: "想一想：哪一项能用是或否回答？",
    side: [
      {
        "kind": "note",
        "text": "每一项都能用“是”或“否”回答，没有“大概”",
        "tone": "sky"
      }
    ]
  },
  "welcome": {
    "title": "写投递前自检单",
    "lead": "投出去的材料有一个错字，对方就会看到。每次投递前，把同样的十件事过一遍。",
    "outcome": "10 项自检单，加岗位 A 的检查结果",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "问题",
        "结果"
      ],
      "rows": [
        [
          "简历和求职信里的姓名拼写一致吗？",
          "是"
        ],
        [
          "公司名、岗位名与原文拼写一致吗？",
          "是"
        ],
        [
          "“有合法的工作权利”，我已按官方来源核对过吗？",
          "否"
        ]
      ],
      "focus": [
        2
      ],
      "focusAt": 0
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "每项都能答是或否",
      "left": [
        {
          "kind": "list",
          "items": [
            {
              "text": "姓名拼写一致",
              "at": 1
            },
            {
              "text": "联系方式已填",
              "at": 1
            },
            {
              "text": "简历版本对",
              "at": 1
            },
            {
              "text": "公司名、岗位名与原文一致",
              "at": 1
            },
            {
              "text": "日期一致、文件名清楚、页数不超过两页",
              "at": 1
            }
          ]
        }
      ],
      "right": [
        {
          "kind": "vs",
          "at": 2,
          "bad": {
            "label": "没法答",
            "text": "检查拼写",
            "why": "查哪里？和什么比？"
          },
          "good": {
            "label": "能答是 / 否",
            "text": "公司名与岗位原文一致吗？",
            "why": "对着文件就能核"
          }
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "加上岗位 A 才有的项",
      "left": [
        {
          "kind": "doc",
          "label": "岗位 A · 我们需要你",
          "lines": [
            "- 细心，会核对数据。",
            "- 有合法的工作权利。"
          ],
          "marks": [
            "有合法的工作权利。"
          ],
          "markAt": 0
        }
      ],
      "right": [
        {
          "kind": "table",
          "at": 1,
          "head": [
            "编号",
            "岗位 A 才有的项"
          ],
          "rows": [
            [
              "9",
              "“有合法的工作权利”，我已按官方来源核对过吗？"
            ],
            [
              "10",
              "改动记录里无依据的改动数是 0 吗？"
            ]
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "通用清单没有岗位具体项，等于没检查这个岗位",
          "tone": "coral"
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 抽查拼写和日期",
    "ask": "我在做这一步：请 AI 抽查：只贴简历和求职信里需要的部分（不含联系方式），问“有没有拼写错误、前后不一致的日期或名称”。\n请只用我贴出的材料帮我做。做完请告诉我：AI 指出的每一处你都亲自看过，并决定改不改。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "nowrap": true,
        "head": [
          "抽查项",
          "结果"
        ],
        "rows": [
          [
            "姓名",
            "一致"
          ],
          [
            "公司名、岗位名",
            "与原文一致"
          ],
          [
            "起止日期",
            "一致"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "AI 指出的每一处，你都亲自看过再决定",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "precheck-check",
    "task": "写 10 项问句，加上这个岗位才有的项，对着简历和求职信逐项检查。再把右边这段发给 AI，贴上需要的部分，不含联系方式。",
    "checks": [
      {
        "id": "ten",
        "text": "10 项，每项都能答“是”或“否”"
      },
      {
        "id": "own",
        "text": "至少 2 项是这个岗位才有的"
      },
      {
        "id": "looked",
        "text": "每项写了结果和你看到的东西"
      },
      {
        "id": "ai",
        "text": "AI 指出的每一处，你都亲自看过并决定了改不改"
      }
    ],
    "ask": "我在做这一步：请 AI 抽查：只贴简历和求职信里需要的部分（不含联系方式），问“有没有拼写错误、前后不一致的日期或名称”。\n请只用我贴出的材料帮我做。做完请告诉我：AI 指出的每一处你都亲自看过，并决定改不改。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "table",
      "size": "compact",
      "caption": "结论：2 项“否”要在投递前补上，其余通过。",
      "head": [
        "编号",
        "问题",
        "结果",
        "我看到的"
      ],
      "rows": [
        [
          "1",
          "简历和求职信里的姓名拼写一致吗？",
          "是",
          "两处都是“林舟”"
        ],
        [
          "2",
          "联系方式已经填好，并且两份材料一致吗？",
          "否",
          "联系方式留给本人填，投递前要填"
        ],
        [
          "3",
          "用的是 A 版（V-A1）吗？",
          "是",
          "文件名含 V-A1"
        ],
        [
          "4",
          "公司名、岗位名与原文拼写一致吗？",
          "是",
          "与岗位 A 存档逐字对过"
        ],
        [
          "5",
          "简历里的起止日期前后一致吗？",
          "是",
          "“2021.03 至今”只出现一次"
        ],
        [
          "6",
          "文件名写清了姓名、岗位和版本吗？",
          "是",
          "林舟-运营分析师-V-A1"
        ],
        [
          "7",
          "简历不超过两页吗？",
          "是",
          "一页半"
        ],
        [
          "8",
          "求职信不超过一页吗？",
          "是",
          "约 250 字"
        ],
        [
          "9",
          "“有合法的工作权利”，我已按官方来源核对过吗？",
          "否",
          "第 25 天才做，投递前要完成"
        ],
        [
          "10",
          "改动记录里无依据的改动数是 0 吗？",
          "是",
          "第 10 天记录为 0"
        ]
      ],
      "drop": [
        1,
        8
      ],
      "dropAt": 0
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "两项否，投递前补上",
    "left": [
      {
        "kind": "table",
        "head": [
          "编号",
          "问题",
          "结果",
          "我看到的"
        ],
        "rows": [
          [
            "2",
            "联系方式已经填好，并且两份材料一致吗？",
            "否",
            "联系方式留给本人填，投递前要填"
          ],
          [
            "9",
            "“有合法的工作权利”，我已按官方来源核对过吗？",
            "否",
            "第 25 天才做，投递前要完成"
          ]
        ],
        "focus": [
          0,
          1
        ],
        "focusAt": 0
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 1,
        "text": "补上之前，不投",
        "tone": "coral"
      },
      {
        "kind": "note",
        "at": 2,
        "text": "投不投由你决定；课程和 AI 都不会替你点“提交”",
        "tone": "sky"
      }
    ]
  },
  "wrap": {
    "transfer": "把这份单子用在你自己的一份投递材料上，每项记结果。"
  }
};

export const slides = buildSlides(DECK);
