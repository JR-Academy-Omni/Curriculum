import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 7: ajs-evidence-list). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-made-up-number",
    question: inLang("AI 把 E1 的结果写成了一个百分比，材料里没有。你怎么办？", "The AI turned E1's result into a percentage that is not in your material. What do you do?"),
    options: [
      { label: inLang("留着，看着更专业", "Keep it; it looks more professional"), outcome: "wrong:keep-number" },
      { label: inLang("删掉这个数字，结果写“无”", "Delete the figure and write “none”"), outcome: "correct" },
      { label: inLang("让 AI 估一个保守点的数", "Ask the AI for a more modest estimate"), outcome: "wrong:estimate" }
    ],
    rightNote: "没有证据的数字，不能进简历",
    retryNote: "想一想：这个数字，材料里有吗？",
    side: [
      {
        "kind": "doc",
        "label": "林舟的材料 · 销售周报",
        "lines": [
          "每周一份，用数据透视表汇总 3 个店铺的订单，发给店长。",
          "结果数字：无。"
        ],
        "marks": [
          "结果数字：无。"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "写经历证据清单",
    "lead": "简历上的每一句，面试官都可能追问。先写清楚做过什么、拿什么证明。",
    "outcome": "每段经历一张证据卡",
    "visual": {
      "kind": "doc",
      "label": "E2 退货汇总",
      "lines": [
        "做了什么：每月把退货原因分成 5 类，写成一页汇总。",
        "我的角色：整理和撰写。",
        "能验证的结果：采购同事回邮件说这份汇总已用于下月订货。",
        "证据在哪里：那封回复邮件、每月的汇总文件。"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "一张卡，四项",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "做了什么",
              "text": "一句话，只写一件事",
              "tone": "sky"
            },
            {
              "title": "你的角色",
              "text": "只写你自己做的部分",
              "tone": "coral"
            },
            {
              "title": "能验证的结果",
              "text": "没有结果数字，就写“无”",
              "tone": "mint",
              "at": 2
            },
            {
              "title": "证据在哪里",
              "text": "文件、链接或能作证的人",
              "tone": "sunshine"
            }
          ]
        },
        {
          "kind": "note",
          "at": 1,
          "text": "信息只能来自你手里的材料或你自己的记忆",
          "tone": "sky"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "林舟的五张卡",
      "left": [
        {
          "kind": "table",
          "head": [
            "卡",
            "我的角色",
            "能验证的结果",
            "证据在哪里"
          ],
          "rows": [
            [
              "E1 销售周报",
              "一个人负责",
              "无",
              "每周的表格文件、发给店长的邮件"
            ],
            [
              "E2 退货汇总",
              "整理和撰写",
              "采购回邮件说已用于下月订货",
              "那封回复邮件、每月的汇总文件"
            ],
            [
              "E3 到货记录表",
              "维护者",
              "无",
              "表格文件、提醒邮件"
            ],
            [
              "E4 促销价格核对",
              "协助核对",
              "无",
              "核对清单"
            ],
            [
              "E5 课程项目",
              "一个人完成",
              "报告本身",
              "3 页报告文件"
            ]
          ],
          "focus": [
            1
          ],
          "focusAt": 1
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 只挑多出来的信息",
    "ask": "我在做这一步：把卡片贴给 AI，请它只做一件事：指出哪张卡里有“简历原文和你的材料里都没有”的信息。\n请只用我贴出的材料帮我做。做完请告诉我：清单里没有任何一个数字、公司、技术是你的材料里找不到的。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "head": [
          "卡里的数字",
          "材料里有吗"
        ],
        "nowrap": true,
        "rows": [
          [
            "3 个店铺",
            "有"
          ],
          [
            "5 类退货原因",
            "有"
          ],
          [
            "3 页报告",
            "有"
          ],
          [
            "1 张趋势图",
            "有"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "AI 补的信息一律删掉，除非你确认是真的并写下证据",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "evidence-check",
    "task": "每段经历做一张卡，四项都填，信息只来自你的材料和记忆。再把右边这段发给 AI，贴上你的卡片。",
    "checks": [
      {
        "id": "match",
        "text": "每张卡都对应简历里的一句话"
      },
      {
        "id": "four",
        "text": "四项都有内容；没有数字的，结果写“无”"
      },
      {
        "id": "proof",
        "text": "证据指向具体文件、链接或人；找不到的标“待找”"
      },
      {
        "id": "nothing-new",
        "text": "没有任何数字、公司、技术是材料里找不到的"
      }
    ],
    "ask": "我在做这一步：把卡片贴给 AI，请它只做一件事：指出哪张卡里有“简历原文和你的材料里都没有”的信息。\n请只用我贴出的材料帮我做。做完请告诉我：清单里没有任何一个数字、公司、技术是你的材料里找不到的。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "卡",
        "我的角色",
        "能验证的结果",
        "证据在哪里"
      ],
      "rows": [
        [
          "E1 销售周报",
          "一个人负责",
          "无",
          "每周的表格文件、发给店长的邮件"
        ],
        [
          "E2 退货汇总",
          "整理和撰写",
          "采购回邮件说已用于下月订货",
          "那封回复邮件、每月的汇总文件"
        ],
        [
          "E3 到货记录表",
          "维护者",
          "无",
          "表格文件、提醒邮件"
        ],
        [
          "E4 促销价格核对",
          "协助核对",
          "无",
          "核对清单"
        ],
        [
          "E5 课程项目",
          "一个人完成",
          "报告本身",
          "3 页报告文件"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "角色只写你自己做的",
    "left": [
      {
        "kind": "doc",
        "label": "E4 促销价格核对",
        "marks": [
          "协助核对"
        ],
        "markAt": 0,
        "lines": [
          "做了什么：大型促销前按清单逐项核对上架商品的价格。",
          "我的角色：协助核对。",
          "能验证的结果：无。",
          "证据在哪里：核对清单。"
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "写大了",
          "text": "团队的成果写成我一个人的",
          "why": "面试官一问细节就露馅"
        },
        "good": {
          "label": "写实了",
          "text": "“你的角色”只写自己做的",
          "why": "团队的部分单独写“团队”"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的简历做证据清单，至少做出 4 张卡。"
  }
};

export const slides = buildSlides(DECK);
