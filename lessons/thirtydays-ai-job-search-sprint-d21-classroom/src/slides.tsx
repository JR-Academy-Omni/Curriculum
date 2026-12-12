import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 21: ajs-story-bank). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-we",
    question: inLang("故事的行动部分写着“我们完成了价格核对”。怎么改？", "The action part says “we completed the price check”. How do you change it?"),
    options: [
      { label: inLang("不改，团队合作听起来更好", "Leave it; teamwork sounds better"), outcome: "wrong:keep-we" },
      { label: inLang("改成“我按核对清单逐项核对上架商品的价格”", "Change it to “I checked each listed price against the checklist”"), outcome: "correct" },
      { label: inLang("改成“我一个人负责了整场促销”", "Change it to “I ran the whole promotion on my own”"), outcome: "wrong:all-mine" }
    ],
    rightNote: "写出你自己做的那一步",
    retryNote: "想一想：哪一步是你自己做的？",
    side: [
      {
        "kind": "doc",
        "label": "E4 促销价格核对",
        "lines": [
          "我的角色：协助核对。",
          "证据：核对清单。"
        ],
        "marks": [
          "协助核对。"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "建故事库",
    "lead": "面试常问“讲一次你……的经历”。提前用你自己的证据备好 6 个故事，现场就不用现编。",
    "outcome": "6 个故事，每个四部分，标出问题类型",
    "visual": {
      "kind": "doc",
      "label": "故事 2 · E2 · 解决问题、分析",
      "marks": [
        "我把退货原因分成 5 类"
      ],
      "markAt": 2,
      "lines": [
        "情况：每月有退货，采购订货前需要知道原因。",
        "任务：每月给采购一页汇总。",
        "行动（我做的）：我把退货原因分成 5 类（尺寸不合、与描述不符、运输损坏、质量问题、不想要了）。",
        "结果：采购回复邮件说这份汇总已用于下月订货。"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "四部分：情况、任务、行动、结果",
      "left": [
        {
          "kind": "doc",
          "label": "故事 2 · E2 · 解决问题、分析",
          "marks": [
            "我把退货原因分成 5 类"
          ],
          "markAt": 2,
          "lines": [
            "情况：每月有退货，采购订货前需要知道原因。",
            "任务：每月给采购一页汇总。",
            "行动（我做的）：我把退货原因分成 5 类（尺寸不合、与描述不符、运输损坏、质量问题、不想要了）。",
            "结果：采购回复邮件说这份汇总已用于下月订货。"
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 1,
          "text": "按顺序讲，不要先说结果",
          "tone": "sky"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "卡里结果写“无”：写交出的东西，不写数字",
          "tone": "coral"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "六个故事，至少四类问题",
      "left": [
        {
          "kind": "table",
          "size": "compact",
          "head": [
            "故事",
            "证据卡",
            "可回答的问题类型"
          ],
          "rows": [
            [
              "1",
              "E1",
              "主动、坚持"
            ],
            [
              "2",
              "E2",
              "解决问题、分析"
            ],
            [
              "3",
              "E3",
              "主动、跟进"
            ],
            [
              "4",
              "E4",
              "细节与质量"
            ],
            [
              "5",
              "E5",
              "学习、独立完成"
            ],
            [
              "6",
              "E1、E2",
              "沟通"
            ]
          ],
          "focus": [
            5
          ],
          "focusAt": 2,
          "caption": "覆盖：主动、解决问题、细节、学习、沟通，共 5 类"
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找证据清单里没有的句子",
    "ask": "这是六个故事和证据清单。请指出：有没有哪句在证据清单里找不到？\n每一处都写出依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。",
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
            "证据清单里找不到的句子",
            "0 句"
          ],
          [
            "四部分齐全的故事",
            "6 个"
          ],
          [
            "覆盖的问题类型",
            "5 类"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "AI 建议的补充：确认是真的并补进证据卡，才用",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "story-check",
    "task": "让匠人 AI 用证据清单排出 6 个故事，情况、任务、行动、结果都写上，标出能回答哪类问题。你逐个看“行动”，是不是你自己做的那一步，再写下想补的一个细节。",
    "checks": [
      {
        "id": "types",
        "text": "6 个故事至少覆盖 4 类问题"
      },
      {
        "id": "four",
        "text": "每个故事四部分齐全，信息只来自证据卡"
      },
      {
        "id": "me",
        "text": "行动一栏写的都是“我”做的那一步，你还写了一个想补的细节"
      },
      {
        "id": "found",
        "text": "没有证据清单里找不到的数字或结果"
      }
    ],
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "故事",
        "证据卡",
        "问题类型",
        "行动（我做的）",
        "结果"
      ],
      "rows": [
        [
          "1",
          "E1",
          "主动、坚持",
          "我用数据透视表汇总 3 个店铺的订单，做成周报，发给店长",
          "每周一份周报，发给店长的邮件可查"
        ],
        [
          "2",
          "E2",
          "解决问题、分析",
          "我把退货原因分成 5 类",
          "采购回复说汇总已用于下月订货"
        ],
        [
          "3",
          "E3",
          "主动、跟进",
          "我对比预计和实际到货日，延迟时发提醒邮件给采购",
          "每次延迟都有提醒邮件可查"
        ],
        [
          "4",
          "E4",
          "细节与质量",
          "我按核对清单逐项核对上架商品的价格",
          "有核对清单可出示"
        ],
        [
          "5",
          "E5",
          "学习、独立完成",
          "我用公开数据集做了 1 张趋势图，写成 3 页报告",
          "3 页报告和 1 张图，一个人完成"
        ],
        [
          "6",
          "E1、E2",
          "沟通",
          "我给店长发周报，给采购写退货汇总，两份用不同写法",
          "周报发给店长；采购回复过已用于订货"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "行动里，哪一步是你做的",
    "left": [
      {
        "kind": "table",
        "size": "compact",
        "head": [
          "故事",
          "行动（我做的）"
        ],
        "rows": [
          [
            "1",
            "我用数据透视表汇总 3 个店铺的订单，做成周报，发给店长"
          ],
          [
            "2",
            "我把退货原因分成 5 类"
          ],
          [
            "3",
            "我对比预计和实际到货日，延迟时发提醒邮件给采购"
          ],
          [
            "4",
            "我按核对清单逐项核对上架商品的价格"
          ],
          [
            "5",
            "我用公开数据集做了 1 张趋势图，写成 3 页报告"
          ],
          [
            "6",
            "我给店长发周报，给采购写退货汇总，两份用不同写法"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "看不出你",
          "text": "我们完成了……",
          "why": "面试官会追问：你做了哪一步"
        },
        "good": {
          "label": "看得出你",
          "text": "我按清单逐项核对……",
          "why": "团队的部分明说团队"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的证据清单建 6 个故事。"
  }
};

export const slides = buildSlides(DECK);
