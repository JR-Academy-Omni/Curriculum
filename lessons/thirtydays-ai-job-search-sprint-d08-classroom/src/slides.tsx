import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 8: ajs-positioning). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-expert",
    question: inLang("定位句里写了“精通数据分析”，证据清单里没有对应的东西。怎么改？", "The line says “expert in data analysis”, but no evidence card backs it. How do you fix it?"),
    options: [
      { label: inLang("留着，显得专业", "Keep it; it sounds professional"), outcome: "wrong:boast" },
      { label: inLang("换成能证明的动词，比如“每周整理”“每月汇总”", "Use verbs you can prove, such as “every week compiled”, “every month summarised”"), outcome: "correct" },
      { label: inLang("改成“热爱数据、善于沟通”", "Change it to “passionate about data, good at communication”"), outcome: "wrong:generic" }
    ],
    rightNote: "每个词都要有一张证据卡撑着",
    retryNote: "想一想：证据卡能证明的，是哪些动作？",
    side: [
      {
        "kind": "doc",
        "label": "证据卡里的动作",
        "lines": [
          "E1：每周用数据透视表汇总 3 个店铺的订单",
          "E2：每月把退货原因分成 5 类，写成一页汇总"
        ],
        "marks": [
          "每周",
          "每月"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "写定位句",
    "lead": "简历开头那一句，决定读的人怎么看你。它要对得上岗位，也要有证据撑着。",
    "outcome": "一句不超过 40 个字的定位句",
    "visual": {
      "kind": "doc",
      "label": "定位句（共 36 个字）",
      "marks": [
        "订单和退货数据整理成固定报表",
        "帮采购和店长看清问题"
      ],
      "markAt": 0,
      "lines": [
        "把线上店铺的订单和退货数据整理成固定报表，帮采购和店长看清问题的运营专员",
        "对应的共同要求：定期交出数据报表；和不同部门的同事沟通",
        "撑住它的证据卡：E1、E2"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "两条共同要求，加上证据",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "定期交出数据报表",
              "text": "证据：E1 销售周报、E2 退货汇总",
              "tone": "sky",
              "at": 0
            },
            {
              "title": "和不同部门的同事沟通",
              "text": "证据：E2 采购回复已用于下月订货、E1 发给店长",
              "tone": "mint",
              "at": 1
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "证据不足的要求，先不选，换一条",
          "tone": "sunshine"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "先写初稿，再压到 40 字",
      "left": [
        {
          "kind": "list",
          "items": [
            {
              "text": "我在……做……，用……帮……",
              "note": "写不出来时先套这个格式",
              "at": 0
            },
            {
              "text": "用字数统计数，压到 40 字以内",
              "note": "不要估",
              "at": 1
            },
            {
              "text": "超了删修饰词",
              "note": "不删对象和动作",
              "at": 2
            }
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "label": "定位句（共 36 个字）",
          "marks": [
            "订单和退货数据整理成固定报表",
            "帮采购和店长看清问题"
          ],
          "markAt": 0,
          "lines": [
            "把线上店铺的订单和退货数据整理成固定报表，帮采购和店长看清问题的运营专员",
            "对应的共同要求：定期交出数据报表；和不同部门的同事沟通",
            "撑住它的证据卡：E1、E2"
          ],
          "at": 2
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找没证据的词",
    "ask": "我在做这一步：请 AI 检查：“句子里哪个词没有证据撑着？”只贴定位句和证据清单。\n请只用我贴出的材料帮我做。做完请告诉我：你删掉或换掉这个词，直到每个词都有一张卡撑着。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "head": [
          "句子里的说法",
          "撑住它的证据卡"
        ],
        "rows": [
          [
            "订单和退货数据整理成固定报表",
            "E1 销售周报、E2 退货汇总"
          ],
          [
            "帮采购和店长看清问题",
            "E2 采购回复、E1 发给店长"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "“精通”“资深”“专家”：没有证据，直接去掉",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "positioning-check",
    "task": "挑两条证据最足的共同要求，写一句定位句，压到 40 字以内。再把右边这段发给 AI，贴上定位句和证据清单。",
    "checks": [
      {
        "id": "two",
        "text": "选的两条共同要求，各有至少一张证据卡"
      },
      {
        "id": "word",
        "text": "句子里每个能力词，都能指到一张证据卡"
      },
      {
        "id": "forty",
        "text": "不超过 40 个字，是用字数统计数的"
      },
      {
        "id": "ai",
        "text": "AI 指出的没证据的词，已经删掉或换掉"
      }
    ],
    "ask": "我在做这一步：请 AI 检查：“句子里哪个词没有证据撑着？”只贴定位句和证据清单。\n请只用我贴出的材料帮我做。做完请告诉我：你删掉或换掉这个词，直到每个词都有一张卡撑着。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "定位句（共 36 个字）",
      "marks": [
        "订单和退货数据整理成固定报表",
        "帮采购和店长看清问题"
      ],
      "markAt": 0,
      "lines": [
        "把线上店铺的订单和退货数据整理成固定报表，帮采购和店长看清问题的运营专员",
        "对应的共同要求：定期交出数据报表；和不同部门的同事沟通",
        "撑住它的证据卡：E1、E2"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "只留两条，写具体",
    "left": [
      {
        "kind": "doc",
        "label": "定位句",
        "marks": [
          "订单和退货数据整理成固定报表",
          "帮采购和店长看清问题",
          "运营专员"
        ],
        "markAt": 0,
        "lines": [
          "把线上店铺的订单和退货数据整理成固定报表，帮采购和店长看清问题的运营专员"
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "没有重点",
          "text": "一句话塞了所有优点",
          "why": "读的人记不住任何一条"
        },
        "good": {
          "label": "有重点",
          "text": "只留两条共同要求",
          "why": "其他的放进经历里去说"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的证据清单，写出你的定位句。"
  }
};

export const slides = buildSlides(DECK);
