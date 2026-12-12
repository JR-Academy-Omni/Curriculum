import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 4: ajs-must-nice). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-work-rights",
    question: inLang("“有合法的工作权利”该放哪一级？", "Which level does “the legal right to work” belong to?"),
    options: [
      { label: inLang("加分，反正简历上写不了", "Nice to have, since the résumé cannot show it anyway"), outcome: "wrong:downgrade" },
      { label: inLang("必须，第 25 天再专门查", "Must, to be checked properly on Day 25"), outcome: "correct" },
      { label: inLang("删掉这一行", "Delete the row"), outcome: "wrong:delete" }
    ],
    rightNote: "按原文留在必须",
    retryNote: "想一想：它写在原文哪个栏目下面？",
    side: [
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
    ]
  },
  "welcome": {
    "title": "必须项与加分项分级",
    "lead": "招聘文案常把所有要求都写得很重要。先分轻重，简历的篇幅才花在最要紧的地方。",
    "outcome": "岗位 A 每条要求都有级别和依据",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "要求",
        "级别",
        "分级依据"
      ],
      "rows": [
        [
          "至少 1 年业务数据经验",
          "必须",
          "原文“至少 1 年”，写在“我们需要你”下"
        ],
        [
          "书面表达清楚",
          "重要",
          "写在“我们需要你”下，没有“至少”“熟练”"
        ],
        [
          "基础 SQL",
          "加分",
          "写在“加分项”下"
        ],
        [
          "报表按时、格式固定（推断）",
          "未分级",
          "推断项，原文没有措辞可依据"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "分级只看原文措辞",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "必须",
              "text": "带“至少”“熟练”的行",
              "tone": "coral",
              "at": 1
            },
            {
              "title": "重要",
              "text": "其余写在“我们需要你”下面的",
              "tone": "sky",
              "at": 1
            },
            {
              "title": "加分",
              "text": "写在“加分项”下面的",
              "tone": "mint",
              "at": 1
            },
            {
              "title": "未分级",
              "text": "找不到措辞可依据的",
              "tone": "sunshine",
              "at": 2
            }
          ]
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "四个数加起来等于总行数",
      "split": "wide-right",
      "left": [
        {
          "kind": "note",
          "at": 0,
          "text": "加两列：级别、分级依据；原来的每一行都还在",
          "tone": "sky"
        },
        {
          "kind": "table",
          "at": 1,
          "size": "compact",
          "nowrap": true,
          "head": [
            "级别",
            "条数"
          ],
          "rows": [
            [
              "必须",
              "3"
            ],
            [
              "重要",
              "2"
            ],
            [
              "加分",
              "3"
            ],
            [
              "未分级",
              "1"
            ],
            [
              "合计",
              "9"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "table",
          "size": "compact",
          "head": [
            "要求",
            "级别",
            "分级依据"
          ],
          "rows": [
            [
              "至少 1 年业务数据经验",
              "必须",
              "原文“至少 1 年”，写在“我们需要你”下"
            ],
            [
              "熟练使用表格软件，会做数据透视表",
              "必须",
              "原文“熟练使用”，写在“我们需要你”下"
            ],
            [
              "书面表达清楚",
              "重要",
              "写在“我们需要你”下，没有“至少”“熟练”"
            ],
            [
              "细心，会核对数据",
              "重要",
              "同上；职责里也有“核对数据”"
            ],
            [
              "有合法的工作权利",
              "必须",
              "写在“我们需要你”下的条件，原文没写“优先”"
            ],
            [
              "基础 SQL",
              "加分",
              "写在“加分项”下"
            ],
            [
              "零售或物流行业经验",
              "加分",
              "写在“加分项”下"
            ],
            [
              "做过图表或看板",
              "加分",
              "写在“加分项”下"
            ],
            [
              "报表按时、格式固定（推断）",
              "未分级",
              "推断项，原文没有措辞可依据"
            ]
          ],
          "rowAt": [
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1,
            1
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 挑依据的毛病",
    "ask": "这是岗位 A 的原文和我的分级表。请指出：哪几行的分级依据，不是原文里的措辞？\n每一处都写出依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。",
    "marks": [
      "每一处都写出依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "size": "compact",
        "head": [
          "行",
          "AI 的意见",
          "我的决定"
        ],
        "rows": [
          [
            "报表按时、格式固定（推断）",
            "没有原文措辞",
            "标未分级"
          ],
          [
            "其余 8 行",
            "依据是原文措辞或栏目",
            "保留"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "有原文依据，就保留你的分级，写清理由",
        "tone": "mint"
      }
    ]
  },
  "practice": {
    "practiceId": "grade-check",
    "task": "让匠人 AI 给岗位 A 的 9 条要求分级，依据只写原文措辞或栏目。你数一遍四个数，再挑一行自己判断：改它，还是保留它，写出理由。",
    "checks": [
      {
        "id": "cols",
        "text": "9 条要求每条都在，都有级别和分级依据"
      },
      {
        "id": "basis",
        "text": "依据写的是原文措辞或栏目，不是“我觉得”"
      },
      {
        "id": "count",
        "text": "四个数加起来等于总行数，加分至少 1 条"
      },
      {
        "id": "reviewed",
        "text": "你自己判断过一行：改了或保留，并写出理由"
      }
    ],
    "answer": {
      "kind": "table",
      "size": "compact",
      "caption": "合计：必须 3 条，重要 2 条，加分 3 条，未分级 1 条",
      "head": [
        "要求",
        "级别",
        "分级依据"
      ],
      "rows": [
        [
          "至少 1 年业务数据经验",
          "必须",
          "原文“至少 1 年”，写在“我们需要你”下"
        ],
        [
          "熟练使用表格软件，会做数据透视表",
          "必须",
          "原文“熟练使用”，写在“我们需要你”下"
        ],
        [
          "书面表达清楚",
          "重要",
          "写在“我们需要你”下，没有“至少”“熟练”"
        ],
        [
          "细心，会核对数据",
          "重要",
          "同上；职责里也有“核对数据”"
        ],
        [
          "有合法的工作权利",
          "必须",
          "写在“我们需要你”下的条件，原文没写“优先”"
        ],
        [
          "基础 SQL",
          "加分",
          "写在“加分项”下"
        ],
        [
          "零售或物流行业经验",
          "加分",
          "写在“加分项”下"
        ],
        [
          "做过图表或看板",
          "加分",
          "写在“加分项”下"
        ],
        [
          "报表按时、格式固定（推断）",
          "未分级",
          "推断项，原文没有措辞可依据"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "先找“至少”和“熟练”",
    "left": [
      {
        "kind": "doc",
        "label": "岗位 A · 我们需要你",
        "markAt": 0,
        "marks": [
          "至少",
          "熟练"
        ],
        "lines": [
          "- 至少 1 年整理和分析业务数据的经验。",
          "- 熟练使用表格软件，会做数据透视表。",
          "- 书面表达清楚，能把发现写成别人看得懂的短文。",
          "- 细心，会核对数据。",
          "- 有合法的工作权利。"
        ]
      }
    ],
    "right": [
      {
        "kind": "cards",
        "at": 1,
        "items": [
          {
            "title": "必须 3 · 重要 2",
            "text": "加分 3 · 未分级 1",
            "tone": "sky"
          },
          {
            "title": "合计 9",
            "text": "等于总行数",
            "tone": "mint"
          }
        ]
      },
      {
        "kind": "note",
        "at": 2,
        "text": "分不清就留“未分级”",
        "tone": "sunshine"
      }
    ]
  },
  "wrap": {
    "transfer": "把岗位 B 的要求也分一次级，看看哪些必须项和岗位 A 相同。"
  }
};

export const slides = buildSlides(DECK);
