import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 23: ajs-role-questions). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-sql",
    question: inLang("面试官问“你用过 SQL 吗？”你只在课程项目里用过。要点怎么写？", "The interviewer asks “Have you used SQL?” You have only used it in a course project. What are your points?"),
    options: [
      { label: inLang("熟练使用 SQL", "Proficient in SQL"), outcome: "wrong:pretend" },
      { label: inLang("没有证据，这题跳过不准备", "No evidence, so skip preparing it"), outcome: "wrong:skip" },
      { label: inLang("只在课程项目里用过，没有工作证据；打算怎么补写进缺口清单", "Used only in a course project, no work evidence; the plan to close it goes on the gap list"), outcome: "correct" }
    ],
    rightNote: "做过什么、没做过什么、打算怎么补",
    retryNote: "想一想：诚实的回答包括哪三样？",
    side: [
      {
        "kind": "doc",
        "label": "简历 · 技能",
        "lines": [
          "基础 SQL（课程项目中使用）"
        ],
        "marks": [
          "课程项目中使用"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "岗位相关问题",
    "lead": "通用题库里的问题和你的岗位可能无关。从岗位原文的要求出发，才能准备到对方真正可能问的问题。",
    "outcome": "15 个问题，每个标来源和要点",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "问题",
        "来源（原文要求）"
      ],
      "rows": [
        [
          "讲讲你每周怎么整理订单数据？",
          "每周整理订单、库存数据，制作固定格式的周报"
        ],
        [
          "你和采购沟通过什么？",
          "和采购、仓库同事沟通"
        ],
        [
          "你用过 SQL 吗？",
          "会基础 SQL（加分项）"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "从每一条要求出发想问题",
      "left": [
        {
          "kind": "doc",
          "label": "岗位 A · 你会做什么",
          "marks": [
            "整理",
            "核对",
            "沟通"
          ],
          "markAt": 2,
          "lines": [
            "- 每周整理订单、库存数据，制作固定格式的周报。",
            "- 核对数据，发现异常并告诉相关同事。",
            "- 和采购、仓库同事沟通，了解他们需要什么数据。"
          ]
        }
      ],
      "right": [
        {
          "kind": "list",
          "items": [
            {
              "text": "对方会怎么问来检验这一条？",
              "at": 0
            },
            {
              "text": "每个问题标来源，用原文",
              "note": "一条要求最多 2 个问题",
              "at": 1
            },
            {
              "text": "职责里的动词：你怎么做过这件事？",
              "note": "必须项：请举一个例子",
              "at": 2
            }
          ]
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "写要点，不写全文",
      "left": [
        {
          "kind": "table",
          "head": [
            "编号",
            "问题",
            "来源（原文要求）",
            "我的要点"
          ],
          "rows": [
            [
              "1",
              "讲讲你每周怎么整理订单数据？",
              "每周整理订单、库存数据，制作固定格式的周报",
              "数据透视表汇总 3 个店铺；发给店长 [E1]"
            ],
            [
              "3",
              "你怎么发现数据对不上？",
              "核对数据，发现异常并告诉相关同事",
              "比较预计和实际到货日 [E3]；延迟时发邮件"
            ],
            [
              "5",
              "你和采购沟通过什么？",
              "和采购、仓库同事沟通",
              "每月退货汇总，采购回复已用于订货 [E2]"
            ]
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找无关的问题",
    "ask": "这是岗位原文、问题表和证据清单。请指出：有没有问题和原文无关，有没有要点找不到证据？\n每一处都写出依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。",
    "marks": [
      "每一处都写出依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "nowrap": true,
        "head": [
          "检查",
          "结果"
        ],
        "rows": [
          [
            "和岗位 A 原文无关的问题",
            "0 个"
          ],
          [
            "找不到证据的要点",
            "0 个"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "不让 AI 补“标准答案”",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "questions-check",
    "task": "让匠人 AI 按岗位 A 的原文列出 15 个可能被问的问题，每题标来源和 2 到 3 个要点。你挑出最怕被问的一题，自己写两三句打算怎么答。",
    "checks": [
      {
        "id": "source",
        "text": "15 个问题，每个标了原文要求"
      },
      {
        "id": "points",
        "text": "每题有 2 到 3 个短要点，带证据编号"
      },
      {
        "id": "honest",
        "text": "没有证据的要求，写了诚实的要点"
      },
      {
        "id": "ai",
        "text": "你自己写了最怕的一题，和打算怎么答"
      }
    ],
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "编号",
        "问题",
        "来源（原文要求）",
        "我的要点"
      ],
      "rows": [
        [
          "1",
          "讲讲你每周怎么整理订单数据？",
          "每周整理订单、库存数据，制作固定格式的周报",
          "数据透视表汇总 3 个店铺；发给店长 [E1]"
        ],
        [
          "2",
          "你的周报是固定格式吗？",
          "制作固定格式的周报",
          "每周一份同样的表 [E1]；格式细节待你补"
        ],
        [
          "3",
          "你怎么发现数据对不上？",
          "核对数据，发现异常并告诉相关同事",
          "比较预计和实际到货日 [E3]；延迟时发邮件"
        ],
        [
          "4",
          "发现问题后你怎么告诉同事？",
          "告诉相关同事",
          "发提醒邮件给采购 [E3]"
        ],
        [
          "5",
          "你和采购沟通过什么？",
          "和采购、仓库同事沟通",
          "每月退货汇总，采购回复已用于订货 [E2]"
        ],
        [
          "6",
          "你怎么了解同事要什么数据？",
          "了解他们需要什么数据",
          "退货汇总分成 5 类 [E2]；怎么问的由你补"
        ],
        [
          "7",
          "你写过什么汇报或分析？",
          "每月做一次汇报，写清楚发现和建议",
          "一页退货汇总 [E2]；3 页项目报告 [E5]"
        ],
        [
          "8",
          "你做了多久业务数据工作？",
          "至少 1 年整理和分析业务数据的经验",
          "2021.03 起每周做周报（简历）"
        ]
      ],
      "caption": "共 15 个，这里是前 8 个"
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "加分项：诚实说没做过",
    "left": [
      {
        "kind": "table",
        "head": [
          "编号",
          "问题",
          "来源（原文要求）",
          "我的要点"
        ],
        "rows": [
          [
            "13",
            "你用过 SQL 吗？",
            "会基础 SQL（加分项）",
            "只在课程项目中用过，没有工作证据；补的打算写进缺口清单"
          ],
          [
            "14",
            "你做过图表或看板吗？",
            "做过图表或看板（加分项）",
            "课程项目做过 1 张趋势图 [E5]；没有做过看板"
          ],
          [
            "15",
            "你有零售或物流经验吗？",
            "有零售或物流行业经验（加分项）",
            "在家居零售店铺做运营（简历）；到货跟进 [E3]"
          ]
        ],
        "focus": [
          0,
          1
        ],
        "focusAt": 1
      }
    ]
  },
  "wrap": {
    "transfer": "对你自己的岗位原文，写 15 个同样格式的问题。"
  }
};

export const slides = buildSlides(DECK);
