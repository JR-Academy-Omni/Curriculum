import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 16: ajs-linkedin). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-title",
    question: inLang("简介里写的职位名，和简历不一样。怎么办？", "The job title in your profile differs from the one on your résumé. What do you do?"),
    options: [
      { label: inLang("改证据卡，迁就简介", "Change the evidence card to fit the profile"), outcome: "wrong:change-evidence" },
      { label: inLang("两个都留着，各用各的", "Keep both; each place uses its own"), outcome: "wrong:keep-both" },
      { label: inLang("以证据卡为准，改简介", "Follow the evidence card and change the profile"), outcome: "correct" }
    ],
    rightNote: "措辞可以不同，事实必须相同",
    retryNote: "想一想：哪一份是真相？",
    side: [
      {
        "kind": "doc",
        "label": "简历 · 工作经历",
        "lines": [
          "云杉家居 · 线上店铺运营专员 · 2021.03 至今"
        ],
        "marks": [
          "线上店铺运营专员"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "重写个人简介",
    "lead": "招聘的人常会搜你的名字。简介和简历必须说同一件事，不能多出简历里没有的经历。",
    "outcome": "一段 100 到 150 字的简介，存成文件",
    "visual": {
      "kind": "doc",
      "label": "个人简介（只存文本）",
      "marks": [
        "云杉家居",
        "3 个线上店铺",
        "5 类"
      ],
      "markAt": 0,
      "lines": [
        "我在云杉家居做线上店铺运营。每周，我用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长；每月，我把退货原因分成 5 类，写成一页汇总交给采购同事。我也维护供应商到货记录表，到货延迟时提醒采购跟进。我想把这些做法带到运营分析的工作里：课程项目中，我用公开的零售数据集做了一份 3 页的分析报告。",
        "事实来源：E1、E2、E3、E5。"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "两件事，一段话",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "每周的销售周报",
              "text": "E1 · 简历里有对应的一句",
              "tone": "sky",
              "at": 0
            },
            {
              "title": "每月的退货汇总",
              "text": "E2 · 简历里有对应的一句",
              "tone": "mint",
              "at": 0
            }
          ]
        },
        {
          "kind": "note",
          "at": 1,
          "text": "只选你愿意被公开说出来的事",
          "tone": "sunshine"
        }
      ],
      "right": [
        {
          "kind": "list",
          "at": 2,
          "items": [
            {
              "text": "先说你现在做什么"
            },
            {
              "text": "再讲这两件事"
            },
            {
              "text": "最后一句：想往哪个方向走"
            }
          ]
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "和简历逐项对",
      "left": [
        {
          "kind": "table",
          "head": [
            "对照项",
            "简历和简介里的写法",
            "结果"
          ],
          "rows": [
            [
              "职位",
              "线上店铺运营专员",
              "一致"
            ],
            [
              "公司",
              "云杉家居",
              "一致"
            ],
            [
              "起始",
              "2021.03",
              "一致"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 1,
          "text": "冲突时以证据卡为准，改简介，不改证据",
          "tone": "coral"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "措辞可以不同，事实必须相同",
          "tone": "sky"
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找简历里没有的句子",
    "ask": "我在做这一步：请 AI 检查：“简介里有没有哪句话在简历或证据清单里找不到？”只贴简介、概述句和证据清单。\n请只用我贴出的材料帮我做。做完请告诉我：你已改掉或删掉所有找不到依据的句子。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "对照项",
          "简介和简历"
        ],
        "rows": [
          [
            "职位：线上店铺运营专员",
            "一致"
          ],
          [
            "公司：云杉家居",
            "一致"
          ],
          [
            "起始：2021.03",
            "一致"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "简历没有的经历：删掉，或先补证据卡再一起更新",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "bio-check",
    "task": "从底稿挑两件事，用第一人称写 100 到 150 字的简介，和简历逐项对。再把右边这段发给 AI，贴上简介、概述句和证据清单。",
    "checks": [
      {
        "id": "two",
        "text": "两件事都有证据卡编号，简历里都有对应的一句"
      },
      {
        "id": "facts",
        "text": "没有简历里没有的经历、公司或数字"
      },
      {
        "id": "match",
        "text": "职位名、公司、日期和简历一致"
      },
      {
        "id": "ai",
        "text": "AI 找出的没依据的句子已改掉或删掉"
      }
    ],
    "ask": "我在做这一步：请 AI 检查：“简介里有没有哪句话在简历或证据清单里找不到？”只贴简介、概述句和证据清单。\n请只用我贴出的材料帮我做。做完请告诉我：你已改掉或删掉所有找不到依据的句子。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "个人简介（只存文本）",
      "marks": [
        "云杉家居",
        "3 个线上店铺",
        "5 类"
      ],
      "markAt": 0,
      "lines": [
        "我在云杉家居做线上店铺运营。每周，我用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长；每月，我把退货原因分成 5 类，写成一页汇总交给采购同事。我也维护供应商到货记录表，到货延迟时提醒采购跟进。我想把这些做法带到运营分析的工作里：课程项目中，我用公开的零售数据集做了一份 3 页的分析报告。",
        "事实来源：E1、E2、E3、E5。"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "今天只写文本",
    "left": [
      {
        "kind": "file",
        "tag": "TXT",
        "name": "个人简介（只存文本）",
        "detail": "约 100 到 150 字 · 不上传"
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "急了",
          "text": "登录平台，边改边发布",
          "why": "改错了，别人已经看到"
        },
        "good": {
          "label": "稳妥",
          "text": "先存成文件，读两遍",
          "why": "放不放上平台，由你决定"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的底稿写一段个人简介，并和简历核对。"
  }
};

export const slides = buildSlides(DECK);
