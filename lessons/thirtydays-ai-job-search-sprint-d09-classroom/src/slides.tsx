import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 9: ajs-resume-a). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-posting-line",
    question: inLang("岗位 A 写着“书面表达清楚，能把发现写成别人看得懂的短文”。改简历时怎么用这句？", "Posting A says “clear written communication: able to turn findings into a short note”. How do you use it when editing?"),
    options: [
      { label: inLang("原样抄进简历", "Copy it into the résumé as it is"), outcome: "wrong:copy-posting" },
      { label: inLang("用它决定先写哪件事：E2 的一页汇总、E5 的报告", "Use it to decide what to put first: E2's one-page summary, E5's report"), outcome: "correct" },
      { label: inLang("加一句“书面表达能力优秀”", "Add “excellent written communication”"), outcome: "wrong:no-card" }
    ],
    rightNote: "简历写你做过的事，原文只决定先写哪件",
    retryNote: "想一想：简历上写的，是岗位要的，还是你做过的？",
    side: [
      {
        "kind": "doc",
        "label": "能撑住这一条的证据卡",
        "lines": [
          "E2：每月一页退货汇总，采购回复已用于下月订货",
          "E5：3 页分析报告，含 1 张销量趋势图"
        ]
      }
    ]
  },
  "welcome": {
    "title": "岗位 A 改版简历",
    "lead": "全程最要紧的一步：只用证据清单里有的东西，把简历改成对得上岗位 A 的样子。",
    "outcome": "一份对得上岗位 A 的简历",
    "visual": {
      "kind": "doc",
      "label": "林舟 · 岗位 A 版",
      "marks": [
        "[E1]",
        "[E3]",
        "[E2]",
        "[E4]"
      ],
      "markAt": 0,
      "lines": [
        "概述：把线上店铺的订单和退货数据整理成固定报表，帮采购和店长看清问题的运营专员",
        "- 每周用数据透视表把 3 个线上店铺的订单数据汇总成销售周报，发给店长。[E1]",
        "- 维护供应商到货记录表（预计到货日、实际到货日），到货延迟时发提醒邮件给采购跟进。[E3]",
        "- 每月把退货原因分成 5 类，写成一页汇总交给采购同事；采购回复过这份汇总已用于下月订货。[E2]",
        "- 大型促销前，按清单逐项核对上架商品的价格。[E4]"
      ],
      "size": "compact"
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "每一句都回到一张证据卡",
      "split": "wide-left",
      "left": [
        {
          "kind": "doc",
          "label": "林舟 · 岗位 A 版",
          "marks": [
            "[E1]",
            "[E3]",
            "[E2]",
            "[E4]"
          ],
          "markAt": 0,
          "lines": [
            "概述：把线上店铺的订单和退货数据整理成固定报表，帮采购和店长看清问题的运营专员",
            "- 每周用数据透视表把 3 个线上店铺的订单数据汇总成销售周报，发给店长。[E1]",
            "- 维护供应商到货记录表（预计到货日、实际到货日），到货延迟时发提醒邮件给采购跟进。[E3]",
            "- 每月把退货原因分成 5 类，写成一页汇总交给采购同事；采购回复过这份汇总已用于下月订货。[E2]",
            "- 大型促销前，按清单逐项核对上架商品的价格。[E4]"
          ],
          "size": "compact"
        }
      ],
      "right": [
        {
          "kind": "list",
          "at": 1,
          "items": [
            {
              "text": "不加数字",
              "flag": "bad"
            },
            {
              "text": "不加没做过的事",
              "flag": "bad"
            },
            {
              "text": "不加技术名词",
              "flag": "bad"
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "AI 提的新句子：先问它依据哪张卡",
          "tone": "sky"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "一次只改一个板块",
      "left": [
        {
          "kind": "list",
          "items": [
            {
              "text": "另存原版，一个字不动；新建 A 版",
              "note": "最上面放第 8 天的定位句，一字不差",
              "at": 0
            },
            {
              "text": "只改工作经历，写一条标一张卡",
              "note": "没有对应卡的删掉，或回第 7 天补卡",
              "at": 1
            },
            {
              "text": "对着必须项逐条查位置",
              "note": "结果写在简历外面的清单里",
              "at": 2
            },
            {
              "text": "再改技能和项目",
              "note": "整份不超过两页",
              "at": 3
            }
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "只改工作经历",
    "ask": "这是工作经历一段、证据清单和岗位 A 的拆解。请只用证据清单里有的信息，改写这几条经历。\n每一处都写出依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。",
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
          "改前",
          "改后"
        ],
        "rows": [
          [
            "每周汇总 3 个线上店铺的订单数据，做成销售周报发给店长。",
            "每周用数据透视表把 3 个线上店铺的订单数据汇总成销售周报，发给店长。[E1]"
          ],
          [
            "大型促销期间，协助商品上架和价格核对。",
            "大型促销前，按清单逐项核对上架商品的价格。[E4]"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "每一句新话：依据哪张卡？",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "resume-a-check",
    "task": "让匠人 AI 只用证据清单里的信息，写一份针对岗位 A 的简历。你逐条问一句“这句依据哪张卡”，答不上来的删掉，再写下你改了哪一句。",
    "checks": [
      {
        "id": "head",
        "text": "开头就是定位句，一字不差"
      },
      {
        "id": "card",
        "text": "工作经历每一条后面都有证据卡编号，没有多出来的数字"
      },
      {
        "id": "must",
        "text": "每条必须项写了位置，或“无证据，不写”"
      },
      {
        "id": "length",
        "text": "不超过两页，项目一栏只写证据卡里有的；你自己写下删改了哪一句"
      }
    ],
    "answer": {
      "kind": "doc",
      "label": "林舟 · 岗位 A 版",
      "marks": [
        "[E1]",
        "[E3]",
        "[E2]",
        "[E4]"
      ],
      "markAt": 0,
      "lines": [
        "概述：把线上店铺的订单和退货数据整理成固定报表，帮采购和店长看清问题的运营专员",
        "- 每周用数据透视表把 3 个线上店铺的订单数据汇总成销售周报，发给店长。[E1]",
        "- 维护供应商到货记录表（预计到货日、实际到货日），到货延迟时发提醒邮件给采购跟进。[E3]",
        "- 每月把退货原因分成 5 类，写成一页汇总交给采购同事；采购回复过这份汇总已用于下月订货。[E2]",
        "- 大型促销前，按清单逐项核对上架商品的价格。[E4]"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "必须项对位，写在简历外面",
    "left": [
      {
        "kind": "table",
        "head": [
          "岗位 A 必须项",
          "在简历里的位置"
        ],
        "rows": [
          [
            "至少 1 年业务数据经验",
            "工作经历“2021.03 至今”；E1–E4"
          ],
          [
            "表格软件、数据透视表",
            "第 1 条 [E1]；技能栏"
          ],
          [
            "书面表达清楚",
            "E2 的一页汇总、E5 的 3 页报告"
          ],
          [
            "细心，会核对数据",
            "E3 到货记录、E4 价格核对"
          ],
          [
            "有合法的工作权利",
            "无证据，不写进简历，第 25 天另查"
          ]
        ],
        "focus": [
          4
        ],
        "focusAt": 1
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的简历和证据清单，针对你的岗位 A 做一份改版。"
  }
};

export const slides = buildSlides(DECK);
