import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 14: ajs-cover-a). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-inflate",
    question: inLang("证据卡写的是“销售周报发给店长”。信里这件事怎么写？", "The evidence card says “weekly sales report sent to the store manager”. How do you write it in the letter?"),
    options: [
      { label: inLang("我的周报被管理层采用", "My weekly report was adopted by senior management"), outcome: "wrong:inflate" },
      { label: inLang("我的周报显著提升了效率", "My weekly report greatly improved efficiency"), outcome: "wrong:vague" },
      { label: inLang("每周汇总 3 个店铺的订单成销售周报，发给店长", "Each week I compiled the orders of 3 stores into a sales report and sent it to the store manager"), outcome: "correct" }
    ],
    rightNote: "用证据卡里的原话",
    retryNote: "想一想：证据卡的原话是什么？",
    side: [
      {
        "kind": "doc",
        "label": "E1 销售周报",
        "lines": [
          "做了什么：每周用数据透视表汇总 3 个店铺的订单，发给店长。",
          "能验证的结果：无。"
        ],
        "marks": [
          "发给店长"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "岗位 A 求职信",
    "lead": "把骨架写成一封不超过一页的信。提到公司的每一句话都来自岗位原文。",
    "outcome": "一封不超过一页的求职信草稿",
    "visual": {
      "kind": "doc",
      "label": "求职信（岗位 A）· 草稿",
      "size": "compact",
      "marks": [
        "每周把订单和库存的数据整理成报表，帮助仓库和采购同事看清哪里出了问题",
        "团队现在的周报由谁在看，最想先看清哪类数据？"
      ],
      "markAt": 0,
      "lines": [
        "蓝岸仓储运营团队：",
        "你们的招聘信里写到，这个岗位要“每周把订单和库存的数据整理成报表，帮助仓库和采购同事看清哪里出了问题”。我在云杉家居做线上店铺运营，每周做的就是把订单数据汇总成报表。",
        "两件事能说明我做过类似的工作。第一，我每周用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长。第二，我每月把退货原因分成 5 类，写成一页汇总交给采购同事，采购回复过这份汇总已用于下月订货。",
        "我想了解：团队现在的周报由谁在看，最想先看清哪类数据？",
        "林舟（联系方式：你自己填）"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "三段，各一个重点",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "第一段",
              "text": "不超过 3 句：原文里读到的，再接你做过的",
              "tone": "sky",
              "at": 0
            },
            {
              "title": "第二段",
              "text": "两条证据，各 1 到 2 句，带能出示的东西",
              "tone": "coral",
              "at": 1
            },
            {
              "title": "第三段",
              "text": "一个具体问题 + 联系方式一行",
              "tone": "mint",
              "at": 2
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "全信约 300 字以内",
          "tone": "sunshine"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "公司信息只来自岗位原文",
      "left": [
        {
          "kind": "doc",
          "label": "第一段",
          "marks": [
            "每周把订单和库存的数据整理成报表"
          ],
          "markAt": 0,
          "lines": [
            "你们的招聘信里写到，这个岗位要“每周把订单和库存的数据整理成报表，帮助仓库和采购同事看清哪里出了问题”。我在云杉家居做线上店铺运营，每周做的就是把订单数据汇总成报表。"
          ]
        }
      ],
      "right": [
        {
          "kind": "list",
          "items": [
            {
              "text": "不请 AI 补公司背景",
              "note": "需要时去官网读，自己写",
              "at": 1,
              "flag": "bad"
            },
            {
              "text": "称呼写“运营团队”",
              "note": "不编招聘负责人的名字",
              "at": 2,
              "flag": "good"
            }
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找没依据的句子",
    "ask": "我在做这一步：逐句自查：“这句话换一家公司还成立吗？”成立就删或改。再请 AI 只做一件事：找出信里没有证据也没有岗位原文依据的句子。\n请只用我贴出的材料帮我做。做完请告诉我：信的草稿里没有一个公司信息是你岗位原文里没有的。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "自查",
          "结果"
        ],
        "rows": [
          [
            "换一家公司也成立的句子",
            "0 句"
          ],
          [
            "没有证据也没有原文依据的句子",
            "0 句"
          ],
          [
            "全信长度",
            "约 300 字以内"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "只存草稿文件，课程里不会替你发出",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "cover-a-check",
    "task": "照骨架把三段写成句子，第一段不超过 3 句。逐句自查后，把右边这段发给 AI，贴上信和证据清单。",
    "checks": [
      {
        "id": "source",
        "text": "提到公司或岗位的每个信息，都能在岗位原文里找到"
      },
      {
        "id": "evidence",
        "text": "两条证据都回到同一张卡，没有新数字"
      },
      {
        "id": "length",
        "text": "全信不超过一页，约 300 字以内"
      },
      {
        "id": "zero",
        "text": "换一家也成立的句子 0 句，没依据的句子 0 句"
      }
    ],
    "ask": "我在做这一步：逐句自查：“这句话换一家公司还成立吗？”成立就删或改。再请 AI 只做一件事：找出信里没有证据也没有岗位原文依据的句子。\n请只用我贴出的材料帮我做。做完请告诉我：信的草稿里没有一个公司信息是你岗位原文里没有的。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "求职信（岗位 A）· 草稿",
      "size": "compact",
      "marks": [
        "每周把订单和库存的数据整理成报表，帮助仓库和采购同事看清哪里出了问题",
        "团队现在的周报由谁在看，最想先看清哪类数据？"
      ],
      "markAt": 0,
      "lines": [
        "蓝岸仓储运营团队：",
        "你们的招聘信里写到，这个岗位要“每周把订单和库存的数据整理成报表，帮助仓库和采购同事看清哪里出了问题”。我在云杉家居做线上店铺运营，每周做的就是把订单数据汇总成报表。",
        "两件事能说明我做过类似的工作。第一，我每周用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长。第二，我每月把退货原因分成 5 类，写成一页汇总交给采购同事，采购回复过这份汇总已用于下月订货。",
        "我想了解：团队现在的周报由谁在看，最想先看清哪类数据？",
        "林舟（联系方式：你自己填）"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "信短一点，简历管剩下的",
    "left": [
      {
        "kind": "doc",
        "label": "第二段 · 只展开两条",
        "lines": [
          "两件事能说明我做过类似的工作。第一，我每周用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长。第二，我每月把退货原因分成 5 类，写成一页汇总交给采购同事，采购回复过这份汇总已用于下月订货。"
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "太长",
          "text": "把整份简历复述一遍",
          "why": "读的人找不到重点"
        },
        "good": {
          "label": "刚好",
          "text": "只展开两条证据",
          "why": "其余留给简历"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的骨架写岗位 A 的求职信，不超过一页。"
  }
};

export const slides = buildSlides(DECK);
