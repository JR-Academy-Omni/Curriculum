import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 5: ajs-jd-matrix). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-unique",
    question: inLang("“维护到货跟踪表”只有岗位 C 写到，它该放哪？", "Only posting C mentions “keep the delivery tracking sheet”. Where does it go?"),
    options: [
      { label: inLang("放进共同要求，反正挺重要", "In the shared list, since it seems important"), outcome: "wrong:one-only" },
      { label: inLang("放进独有要求，标明岗位 C", "In the unique list, marked posting C"), outcome: "correct" },
      { label: inLang("删掉，不管它", "Delete it"), outcome: "wrong:drop" }
    ],
    rightNote: "一个岗位写到的，是独有要求",
    retryNote: "想一想：A、B 的原文里能找到这一句吗？",
    side: [
      {
        "kind": "doc",
        "label": "岗位 C · 你会做什么",
        "lines": [
          "- 跟踪供应商到货和延迟情况，维护到货跟踪表。"
        ],
        "marks": [
          "维护到货跟踪表"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "三个岗位对照矩阵",
    "lead": "找出三个岗位共同要的东西，它们就是你简历的主线；各岗位独有的，只在对应那一版里加。",
    "outcome": "一张矩阵：共同要求和独有要求",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "要求",
        "A",
        "B",
        "C",
        "共同 / 独有"
      ],
      "rows": [
        [
          "熟练使用表格软件",
          "✓",
          "✓",
          "✓",
          "共同"
        ],
        [
          "定期交出整理好的数据报表（每周或每月）",
          "✓",
          "✓",
          "✓",
          "共同"
        ],
        [
          "细心，会核对数据",
          "✓",
          "✓",
          "✓",
          "共同"
        ],
        [
          "和不同部门的同事沟通需求或跟进",
          "✓",
          "✓",
          "✓",
          "共同"
        ],
        [
          "维护到货跟踪表、了解库存管理、用过看板工具",
          "",
          "",
          "✓",
          "独有：岗位 C"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "共同的是主线，独有的放对应那版",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "共同要求",
              "text": "三个岗位都要 → 简历的主线",
              "tone": "coral",
              "at": 0
            },
            {
              "title": "独有要求",
              "text": "只有一个岗位要 → 只在那一版里加",
              "tone": "sky",
              "at": 1
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "岗位 B、C 今天只列职责和“我们需要你”，每条抄原文整行，不分级、不写推断",
          "tone": "sunshine"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "建矩阵：写到了才打勾",
      "left": [
        {
          "kind": "table",
          "size": "compact",
          "head": [
            "要求",
            "A",
            "B",
            "C",
            "共同 / 独有"
          ],
          "rows": [
            [
              "熟练使用表格软件",
              "✓",
              "✓",
              "✓",
              "共同"
            ],
            [
              "定期交出整理好的数据报表（每周或每月）",
              "✓",
              "✓",
              "✓",
              "共同"
            ],
            [
              "细心，会核对数据",
              "✓",
              "✓",
              "✓",
              "共同"
            ],
            [
              "和不同部门的同事沟通需求或跟进",
              "✓",
              "✓",
              "✓",
              "共同"
            ],
            [
              "至少 1 年业务数据经验、书面表达清楚、合法的工作权利",
              "✓",
              "",
              "",
              "独有：岗位 A"
            ],
            [
              "会 SQL、做过报表自动化",
              "",
              "✓",
              "",
              "独有：岗位 B（优先）"
            ],
            [
              "维护到货跟踪表、了解库存管理、用过看板工具",
              "",
              "",
              "✓",
              "独有：岗位 C"
            ]
          ],
          "focus": [
            0,
            1,
            2,
            3
          ],
          "focusAt": 1,
          "rowAt": [
            0,
            0,
            0,
            0,
            2,
            2,
            2
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找对应句子",
    "ask": "这是三份岗位原文和我的矩阵。请为每条共同要求，在三个岗位里各找一句对应的原文。\n每一处都写出依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。",
    "marks": [
      "每一处都写出依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "doc",
        "at": 2,
        "label": "共同要求 1 · 熟练使用表格软件",
        "lines": [
          "A：熟练使用表格软件，会做数据透视表。",
          "B：熟练使用表格软件（数据透视表、查找函数）。",
          "C：熟练使用表格软件。"
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "有一个岗位找不到对应句子 → 移出共同要求",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "matrix-check",
    "task": "让匠人 AI 把三份岗位原文做成对照矩阵，分出共同和独有，每条共同要求从三份原文各抄一句。你挑一条共同要求，回三份原文各找一遍，写下结果。",
    "checks": [
      {
        "id": "quotes",
        "text": "每条共同要求下面，三个岗位各抄了一句原文"
      },
      {
        "id": "tick",
        "text": "打勾和原文对得上，你自己核对过一条并写了下来"
      },
      {
        "id": "common",
        "text": "共同要求至少 3 条，写的是原文里的具体说法"
      },
      {
        "id": "unique",
        "text": "每条独有要求都标了岗位"
      }
    ],
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "要求",
        "A",
        "B",
        "C",
        "共同 / 独有"
      ],
      "rows": [
        [
          "熟练使用表格软件",
          "✓",
          "✓",
          "✓",
          "共同"
        ],
        [
          "定期交出整理好的数据报表（每周或每月）",
          "✓",
          "✓",
          "✓",
          "共同"
        ],
        [
          "细心，会核对数据",
          "✓",
          "✓",
          "✓",
          "共同"
        ],
        [
          "和不同部门的同事沟通需求或跟进",
          "✓",
          "✓",
          "✓",
          "共同"
        ],
        [
          "至少 1 年业务数据经验、书面表达清楚、合法的工作权利",
          "✓",
          "",
          "",
          "独有：岗位 A"
        ],
        [
          "会 SQL、做过报表自动化",
          "",
          "✓",
          "",
          "独有：岗位 B（优先）"
        ],
        [
          "维护到货跟踪表、了解库存管理、用过看板工具",
          "",
          "",
          "✓",
          "独有：岗位 C"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "最容易确认的一条",
    "left": [
      {
        "kind": "doc",
        "label": "三份原文",
        "markAt": 0,
        "marks": [
          "细心，会核对数据。"
        ],
        "lines": [
          "A：细心，会核对数据。",
          "B：细心，会核对数据。",
          "C：细心，会核对数据。"
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "原文里找不到",
          "text": "数据能力",
          "why": "概括词，三份原文都没有"
        },
        "good": {
          "label": "三份原文都有",
          "text": "熟练使用表格软件",
          "why": "原文的具体说法"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "换成你自己的三个岗位，做同样的矩阵，看看共同要求有几条。"
  }
};

export const slides = buildSlides(DECK);
