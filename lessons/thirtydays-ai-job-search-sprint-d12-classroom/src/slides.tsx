import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 12: ajs-base-resume). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-where",
    question: inLang("岗位 A 的概述句，该放在哪里？", "Where does posting A's summary line belong?"),
    options: [
      { label: inLang("底稿里", "In the base résumé"), outcome: "wrong:in-base" },
      { label: inLang("差异清单，岗位 A 那一栏", "In the difference list, under posting A"), outcome: "correct" },
      { label: inLang("两边都放一份", "In both places"), outcome: "wrong:both" }
    ],
    rightNote: "只属于一个岗位的，放差异清单",
    retryNote: "想一想：这一句三个岗位都能用吗？",
    side: [
      {
        "kind": "doc",
        "label": "岗位 A 的概述句",
        "lines": [
          "把线上店铺的订单和退货数据整理成固定报表，帮采购和店长看清问题的运营专员"
        ]
      }
    ]
  },
  "welcome": {
    "title": "整理底稿",
    "lead": "底稿放三个岗位共有的部分，差异清单放各自不同的地方。以后第 4 个岗位，只改几处。",
    "outcome": "一份底稿，加三个岗位的差异清单",
    "visual": {
      "kind": "doc",
      "label": "林舟 · 底稿",
      "marks": [
        "【概述句：见差异清单】",
        "【条目顺序：见差异清单】"
      ],
      "markAt": 0,
      "lines": [
        "概述：【概述句：见差异清单】",
        "云杉家居 · 线上店铺运营专员 · 2021.03 至今",
        "- 【条目顺序：见差异清单】",
        "教育：商业管理学士 · 2020 年毕业",
        "技能：表格软件（数据透视表、常用函数）；基础 SQL（课程项目中使用）",
        "项目：零售销量分析（课程项目）：3 页分析报告，含 1 张销量趋势图，一个人完成。"
      ],
      "size": "compact"
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "底稿放共有的，清单放不同的",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "底稿",
              "text": "公司、日期、教育、技能、项目，四条经历的文字",
              "tone": "sky",
              "at": 0
            },
            {
              "title": "差异清单",
              "text": "每个岗位的概述句、四条经历的顺序",
              "tone": "coral",
              "at": 1
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "顺序不同的句子也算共有：句子进底稿，顺序进清单",
          "tone": "sunshine"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "三个岗位的差异清单",
      "left": [
        {
          "kind": "table",
          "head": [
            "岗位",
            "概述句",
            "条目顺序"
          ],
          "rows": [
            [
              "岗位 A",
              "……整理成固定报表，帮采购和店长看清问题的运营专员",
              "E1、E3、E2、E4"
            ],
            [
              "岗位 B",
              "……整理成报表，并为采购写月度退货汇总的运营专员",
              "E2、E1、E3、E4"
            ],
            [
              "岗位 C",
              "整理订单和到货数据、维护到货记录并在延迟时提醒采购的运营专员",
              "E3、E1、E2、E4"
            ]
          ],
          "focus": [
            2
          ],
          "focusAt": 0
        },
        {
          "kind": "note",
          "at": 2,
          "text": "库存管理、看板工具：没有证据，不写",
          "tone": "coral"
        }
      ]
    }
  ],
  "demo": {
    "title": "重建一遍，只问哪些字不同",
    "ask": "我在做这一步：重建一遍：用底稿加岗位 A 的差异，看是否得出 A 版；B、C 同样做一遍，并和已有版本对一次。\n请只用我贴出的材料帮我做。做完请告诉我：对不上时，找到那句不同的话，决定改底稿还是改差异清单。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "重建",
          "和已有版本比"
        ],
        "rows": [
          [
            "底稿 + 岗位 A 差异",
            "一字不差"
          ],
          [
            "底稿 + 岗位 B 差异",
            "一字不差"
          ],
          [
            "底稿 + 岗位 C 差异",
            "一字不差"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "对不上：决定那句属于共有还是差异，再改对应位置",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "base-check",
    "task": "把 A、B 两版并排，抽出共有的写成底稿，再写三个岗位的差异清单。然后把右边这段发给 AI，贴上重建版本和已有版本。",
    "checks": [
      {
        "id": "base",
        "text": "底稿里每一句，在 A 版和 B 版里都一字不差"
      },
      {
        "id": "no-own",
        "text": "底稿里没有只属于某一个岗位的话"
      },
      {
        "id": "tagged",
        "text": "差异清单每条标了岗位；C 的概述句指向 E1、E3"
      },
      {
        "id": "rebuild",
        "text": "三个版本都能重建出来，文字完全一样"
      }
    ],
    "ask": "我在做这一步：重建一遍：用底稿加岗位 A 的差异，看是否得出 A 版；B、C 同样做一遍，并和已有版本对一次。\n请只用我贴出的材料帮我做。做完请告诉我：对不上时，找到那句不同的话，决定改底稿还是改差异清单。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "林舟 · 底稿",
      "marks": [
        "【概述句：见差异清单】",
        "【条目顺序：见差异清单】"
      ],
      "markAt": 0,
      "lines": [
        "概述：【概述句：见差异清单】",
        "云杉家居 · 线上店铺运营专员 · 2021.03 至今",
        "- 【条目顺序：见差异清单】",
        "教育：商业管理学士 · 2020 年毕业",
        "技能：表格软件（数据透视表、常用函数）；基础 SQL（课程项目中使用）",
        "项目：零售销量分析（课程项目）：3 页分析报告，含 1 张销量趋势图，一个人完成。"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "第四个岗位来了",
    "left": [
      {
        "kind": "doc",
        "label": "四条经历的文字（三个版本相同）",
        "size": "compact",
        "lines": [
          "E1：每周用数据透视表把 3 个线上店铺的订单数据汇总成销售周报，发给店长。",
          "E2：每月把退货原因分成 5 类，写成一页汇总交给采购同事；采购回复过这份汇总已用于下月订货。",
          "E3：维护供应商到货记录表（预计到货日、实际到货日），到货延迟时发提醒邮件给采购跟进。",
          "E4：大型促销前，按清单逐项核对上架商品的价格。"
        ]
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 1,
        "text": "第 4 个岗位：写一个新概述句，排好四条的顺序",
        "tone": "mint"
      },
      {
        "kind": "note",
        "at": 2,
        "text": "用“查找”核对三个版本里同一个日期",
        "tone": "sky"
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的三个版本整理出底稿，并用差异清单重建一次。"
  }
};

export const slides = buildSlides(DECK);
