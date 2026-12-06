import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 22: ajs-intro-60). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-overtime",
    question: inLang("你读完一遍，用了 70 秒。怎么办？", "Your first read-through took 70 seconds. What do you do?"),
    options: [
      { label: inLang("加快语速，挤进 60 秒", "Speak faster to squeeze it into 60 seconds"), outcome: "wrong:faster" },
      { label: inLang("改成心里默读，会快一点", "Read it silently instead; it is quicker"), outcome: "wrong:silent" },
      { label: inLang("删掉最弱的一句，再读一遍计时", "Cut the weakest sentence and time it again"), outcome: "correct" }
    ],
    rightNote: "删句子，不是加快语速",
    retryNote: "想一想：超时是语速的问题，还是稿子太长？",
    side: [
      {
        "kind": "note",
        "text": "时间要用计时器测，不是估的",
        "tone": "sky"
      }
    ]
  },
  "welcome": {
    "title": "60 秒自我介绍",
    "lead": "面试第一句话几乎都是“介绍一下自己”。写成每句都有证据、60 秒内读得完的稿子，并读出来练。",
    "outcome": "150 到 200 字的稿子，加朗读用时",
    "visual": {
      "kind": "doc",
      "label": "60 秒自我介绍",
      "size": "compact",
      "marks": [
        "销售周报",
        "退货原因分成 5 类",
        "到货记录表"
      ],
      "markAt": 0,
      "lines": [
        "我叫林舟，从 2021 年 3 月起在云杉家居做线上店铺运营。每周，我用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长；每月，我把退货原因分成 5 类，写成一页汇总交给采购，采购回复过这份汇总已用于下月订货。我还维护供应商到货记录表，到货延迟时提醒采购跟进。我想把这种把数据整理清楚、交给需要的人的做法，用到运营分析的工作里。",
        "字数：169 字",
        "朗读用时：读完后填，第 1 遍 _ 秒，第 2 遍 _ 秒，第 3 遍 _ 秒；最后一遍不超过 60 秒"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "定位句开头，两件事，一个方向",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "开头",
              "text": "定位句：你是谁、做什么",
              "tone": "sky"
            },
            {
              "title": "中间",
              "text": "故事库里的两件事",
              "tone": "coral"
            },
            {
              "title": "结尾",
              "text": "一句：想往哪个方向走",
              "tone": "mint"
            }
          ]
        },
        {
          "kind": "note",
          "at": 1,
          "text": "不逐条念简历；不从小时候说起",
          "tone": "sunshine"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "数字数，再读出声计时",
      "left": [
        {
          "kind": "list",
          "items": [
            {
              "text": "字数统计：150 到 200 字",
              "note": "超了删修饰，保留事实",
              "at": 0
            },
            {
              "text": "读出声 3 遍，每遍记用时",
              "note": "用手机计时器",
              "at": 1
            },
            {
              "text": "超过 60 秒：删最弱的一句",
              "note": "不到 40 秒：补一个证据细节",
              "at": 2
            }
          ]
        }
      ],
      "right": [
        {
          "kind": "table",
          "at": 1,
          "nowrap": true,
          "head": [
            "遍数",
            "用时"
          ],
          "rows": [
            [
              "第 1 遍",
              "读完自己填"
            ],
            [
              "第 2 遍",
              "读完自己填"
            ],
            [
              "第 3 遍",
              "不超过 60 秒"
            ]
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找像背简历的句子",
    "ask": "我在做这一步：请 AI 检查：“有没有哪句话听起来像简历逐条复述，或在证据清单里找不到？”只贴稿子和证据清单。\n请只用我贴出的材料帮我做。做完请告诉我：你改成口语，并保证每句仍有证据。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "稿子里的事",
          "来自"
        ],
        "rows": [
          [
            "线上店铺运营，2021.03 起",
            "简历"
          ],
          [
            "每周销售周报",
            "E1"
          ],
          [
            "每月退货汇总",
            "E2"
          ],
          [
            "到货记录与提醒",
            "E3"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "口语化可以，事实不能变",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "intro-check",
    "task": "定位句开头，选两件事，一句方向；数字数，读出声 3 遍计时。再把右边这段发给 AI，贴上稿子和证据清单。",
    "checks": [
      {
        "id": "card",
        "text": "每一句都能回到一张证据卡"
      },
      {
        "id": "words",
        "text": "150 到 200 字，用字数统计数的"
      },
      {
        "id": "timed",
        "text": "读出声 3 遍并记录用时，最后一遍不超过 60 秒"
      },
      {
        "id": "ai",
        "text": "AI 指出的复述句已改成口语，事实没变"
      }
    ],
    "ask": "我在做这一步：请 AI 检查：“有没有哪句话听起来像简历逐条复述，或在证据清单里找不到？”只贴稿子和证据清单。\n请只用我贴出的材料帮我做。做完请告诉我：你改成口语，并保证每句仍有证据。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "60 秒自我介绍",
      "size": "compact",
      "marks": [
        "销售周报",
        "退货原因分成 5 类",
        "到货记录表"
      ],
      "markAt": 0,
      "lines": [
        "我叫林舟，从 2021 年 3 月起在云杉家居做线上店铺运营。每周，我用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长；每月，我把退货原因分成 5 类，写成一页汇总交给采购，采购回复过这份汇总已用于下月订货。我还维护供应商到货记录表，到货延迟时提醒采购跟进。我想把这种把数据整理清楚、交给需要的人的做法，用到运营分析的工作里。",
        "字数：169 字",
        "朗读用时：读完后填，第 1 遍 _ 秒，第 2 遍 _ 秒，第 3 遍 _ 秒；最后一遍不超过 60 秒"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "每读一遍，标出卡壳的地方",
    "left": [
      {
        "kind": "note",
        "at": 1,
        "text": "字数只是参考，以你自己的计时为准",
        "tone": "sky"
      },
      {
        "kind": "note",
        "at": 0,
        "text": "每遍读完，标出卡壳处，改成更顺的说法",
        "tone": "mint"
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 2,
        "bad": {
          "label": "不算练过",
          "text": "只在心里默读",
          "why": "比读出声快，用时不准"
        },
        "good": {
          "label": "算练过",
          "text": "读出声，记用时",
          "why": "最后一遍不超过 60 秒"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "写你自己的 60 秒自我介绍，并读 3 遍计时。"
  }
};

export const slides = buildSlides(DECK);
