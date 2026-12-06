import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 29: ajs-next-30). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-standard",
    question: inLang("哪个完成标准能用“有”或“没有”来回答？", "Which completion standard can be answered with yes or no?"),
    options: [
      { label: inLang("多学习 SQL", "Study more SQL"), outcome: "wrong:vague" },
      { label: inLang("有一份文件，写出 3 个问题和用 SQL 得到的答案", "There is a file with 3 questions and their SQL answers"), outcome: "correct" },
      { label: inLang("理解了 SQL", "Understand SQL"), outcome: "wrong:feeling" }
    ],
    rightNote: "一看就知道完成没有",
    retryNote: "想一想：哪一个别人一看就知道你完成没有？",
    side: [
      {
        "kind": "note",
        "text": "不写“多学习”“多练习”这种无法检查的话",
        "tone": "coral"
      }
    ]
  },
  "welcome": {
    "title": "下一个 30 天补强计划",
    "lead": "30 天不会把所有缺口补完。选最多 3 个，写成能检查的计划，每个都有要产出的东西和时间。",
    "outcome": "最多 3 个缺口的补强计划",
    "visual": {
      "kind": "doc",
      "label": "缺口 1：基础 SQL（技能）",
      "marks": [
        "有一份文件"
      ],
      "markAt": 0,
      "lines": [
        "练习：每周练习 2 次，用公开的零售数据集回答问题。",
        "每周时间：2 次，每次 45 分钟。",
        "完成标准：有一份文件，写出 3 个问题和用 SQL 得到的答案。",
        "要产出的证据：这份文件，写进证据清单作为新的一张卡。"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "最多三个",
      "left": [
        {
          "kind": "list",
          "items": [
            {
              "text": "基础 SQL",
              "note": "A 加分、B 优先：两个岗位都提到",
              "at": 0,
              "flag": "good"
            },
            {
              "text": "简单看板",
              "note": "A 加分、C 优先",
              "at": 0,
              "flag": "good"
            },
            {
              "text": "E5 补发现和建议",
              "note": "对上必须项“书面表达清楚”",
              "at": 0,
              "flag": "good"
            }
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 1,
          "text": "每个都说得出：为什么先补它",
          "tone": "sky"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "超过 3 个就砍，其余留到下一轮",
          "tone": "coral"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "完成标准能答有或没有",
      "left": [
        {
          "kind": "doc",
          "label": "缺口 1：基础 SQL（技能）",
          "marks": [
            "有一份文件"
          ],
          "markAt": 0,
          "lines": [
            "练习：每周练习 2 次，用公开的零售数据集回答问题。",
            "每周时间：2 次，每次 45 分钟。",
            "完成标准：有一份文件，写出 3 个问题和用 SQL 得到的答案。",
            "要产出的证据：这份文件，写进证据清单作为新的一张卡。"
          ]
        }
      ],
      "right": [
        {
          "kind": "vs",
          "at": 2,
          "bad": {
            "label": "没法检查",
            "text": "多学习 SQL",
            "why": "学到哪天算多？"
          },
          "good": {
            "label": "能检查",
            "text": "有一份文件",
            "why": "先写产出，再倒推每周做什么"
          }
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找没法检查的标准",
    "ask": "我在做这一步：请 AI 检查：“哪一项的完成标准没法用有或没有来回答？”只贴计划。\n请只用我贴出的材料帮我做。做完请告诉我：你改写这些项，直到都能回答“有 / 没有”。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "head": [
          "缺口",
          "完成标准",
          "能答有 / 没有"
        ],
        "rows": [
          [
            "基础 SQL（技能）",
            "有一份文件，写出 3 个问题和用 SQL 得到的答案",
            "能"
          ],
          [
            "简单看板（经历）",
            "有截图加一段说明，说明每张图回答什么问题",
            "能"
          ],
          [
            "E5 补发现和建议（表达）",
            "报告里有一段“发现”和“建议”，每句能在图或数据里找到依据",
            "能"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "计划只是计划，真正去做的是你",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "plan-check",
    "task": "从缺口清单里挑最多 3 个，每个写练习、每周时间、完成标准和要产出的证据。然后把右边这段发给 AI，贴上计划。",
    "checks": [
      {
        "id": "three",
        "text": "不超过 3 个，每个说得出为什么先补"
      },
      {
        "id": "three-parts",
        "text": "每个都有练习、每周时间、完成标准"
      },
      {
        "id": "check",
        "text": "完成标准都能答“有”或“没有”"
      },
      {
        "id": "output",
        "text": "每个都有能写进证据清单的产出"
      }
    ],
    "ask": "我在做这一步：请 AI 检查：“哪一项的完成标准没法用有或没有来回答？”只贴计划。\n请只用我贴出的材料帮我做。做完请告诉我：你改写这些项，直到都能回答“有 / 没有”。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "缺口",
        "练习和时间",
        "完成标准",
        "要产出的证据"
      ],
      "rows": [
        [
          "基础 SQL（技能）",
          "每周 2 次，每次 45 分钟，用公开的零售数据集回答问题",
          "有一份文件，写出 3 个问题和用 SQL 得到的答案",
          "这份文件，写进证据清单作新卡"
        ],
        [
          "简单看板（经历）",
          "每周 1 次，每次 1 小时，做一个有 3 张图的看板",
          "有截图加一段说明，说明每张图回答什么问题",
          "截图和说明"
        ],
        [
          "E5 补发现和建议（表达）",
          "一次，约 1 小时，重读 3 页报告",
          "报告里有一段“发现”和“建议”，每句能在图或数据里找到依据",
          "补写后的报告文件"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "产出变成新的证据卡",
    "left": [
      {
        "kind": "table",
        "head": [
          "缺口",
          "要产出的证据"
        ],
        "rows": [
          [
            "基础 SQL（技能）",
            "这份文件，写进证据清单作新卡"
          ],
          [
            "简单看板（经历）",
            "截图和说明"
          ],
          [
            "E5 补发现和建议（表达）",
            "补写后的报告文件"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 1,
        "text": "补完一个缺口，就更新证据清单",
        "tone": "mint"
      },
      {
        "kind": "note",
        "at": 2,
        "text": "时间估计留余量，一般比你想的更久",
        "tone": "sunshine"
      }
    ]
  },
  "wrap": {
    "transfer": "对你自己的缺口清单，写一份下一个 30 天的补强计划。"
  }
};

export const slides = buildSlides(DECK);
