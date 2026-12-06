import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 18). */

const spec: Spec = {
  "welcome": {
    "title": "退款原因｜假设清单",
    "lead": "数据只能告诉你“哪里退得多”，不能告诉你“为什么”。把想法写成待验证的假设。",
    "outcome": "3 个假设，每个写明要什么数据",
    "show": [
      {
        "kind": "cards",
        "items": [
          [
            "和商品有关",
            "需要新数据"
          ],
          [
            "和时间有关",
            "需要新数据"
          ],
          [
            "和折扣码有关",
            "现有数据部分能验证"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "数据只说哪里，不说为什么",
      "left": [
        {
          "kind": "doc",
          "label": "今天的新词",
          "lines": [
            "假设：我猜是这样，但还没证明"
          ]
        },
        {
          "kind": "big",
          "at": 1,
          "small": "写法",
          "text": "如果……，那么我应该",
          "hi": "看到……"
        }
      ],
      "right": [
        {
          "kind": "note",
          "tone": "mint",
          "at": 2,
          "text": "每个假设后面写：我要的数据是……"
        }
      ]
    },
    {
      "id": "products",
      "eyebrow": "讲解",
      "title": "先看哪些商品退得多",
      "left": [
        {
          "kind": "table",
          "size": "s",
          "mono": true,
          "caption": "退款率最高的 6 个商品（不算 cancelled）",
          "head": [
            "product_id",
            "name",
            "orders",
            "refunded",
            "refund_rate_pct"
          ],
          "rows": [
            [
              "P03",
              "Weighted Throw Blanket",
              "23",
              "5",
              "21.7"
            ],
            [
              "P10",
              "Brass Desk Lamp",
              "13",
              "2",
              "15.4"
            ],
            [
              "P09",
              "Ceramic Table Lamp",
              "22",
              "3",
              "13.6"
            ],
            [
              "P02",
              "Flannel Sheet Set Queen",
              "23",
              "3",
              "13"
            ],
            [
              "P11",
              "String Light Set",
              "19",
              "2",
              "10.5"
            ],
            [
              "P07",
              "Bamboo Chopping Board",
              "24",
              "2",
              "8.3"
            ]
          ],
          "hl": [
            0
          ],
          "warn": [
            1,
            4
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "tone": "sun",
          "at": 1,
          "text": "数据里没有退款原因"
        },
        {
          "kind": "note",
          "tone": "warn",
          "at": 2,
          "text": "订单少于 20 张：先标“样本小”"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "Weighted Throw Blanket 退款率最高。哪一句写得对？",
      "Weighted Throw Blanket has the highest refund rate. Which sentence is right?"
    ],
    "options": [
      [
        "这款毯子质量有问题",
        "The blanket has a quality problem",
        "wrong:fact"
      ],
      [
        "应该马上停卖这款毯子",
        "Stop selling the blanket now",
        "wrong:stop"
      ],
      [
        "如果是质量问题，客服记录里应该能看到相似的投诉",
        "If it is quality, support records should show similar complaints",
        "correct"
      ]
    ],
    "rightNote": "是假设，还写明了去哪找证据",
    "retryNote": "想一想：哪一句是“如果……那么……”？",
    "side": [
      {
        "kind": "big",
        "small": "P03 Weighted Throw Blanket",
        "text": "23 张订单里退款",
        "hi": "5 张"
      }
    ]
  },
  "demo": {
    "title": "用现有数据试一个假设",
    "ask": "我在做 Day 18「退款原因假设清单」。下面是我的三个假设。请检查：有没有哪一个被我写成了事实？每个假设标的“现有数据能不能验证”对不对？只指出来，不要替我改写。\n（把你的假设清单贴在这里）",
    "marks": [
      "有没有哪一个被我写成了事实"
    ],
    "label": "我用现有数据试的折扣码",
    "result": [
      {
        "kind": "doc",
        "label": "按有没有用折扣码分组（不算 cancelled）",
        "lines": [
          "用了折扣码：35 张订单，退款 1 张",
          "没用折扣码：149 张订单，退款 15 张"
        ]
      },
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "有没有用折扣码（不算 cancelled）",
        "head": [
          "group_name",
          "orders",
          "refunded",
          "refund_rate_pct"
        ],
        "rows": [
          [
            "没用折扣码",
            "149",
            "15",
            "10.1"
          ],
          [
            "用了折扣码",
            "35",
            "1",
            "2.9"
          ]
        ],
        "at": 2
      }
    ]
  },
  "practice": {
    "task": "跑商品退款率，写三个假设（商品、时间、折扣码），每个写明要什么数据并做标记；发 ① 请 AI 检查。",
    "checks": [
      {
        "id": "fact",
        "text": "没有一个假设被写成事实"
      },
      {
        "id": "label",
        "text": "每个假设都标了“现有数据能验证”或“需要新数据”"
      },
      {
        "id": "tried",
        "text": "至少一个假设用现有数据查过"
      },
      {
        "id": "sample",
        "text": "比例旁边写了订单数，少于 20 张标了“样本小”"
      }
    ],
    "copies": [
      [
        "① 连同假设清单发给 AI",
        "我在做 Day 18「退款原因假设清单」。下面是我的三个假设。请检查：有没有哪一个被我写成了事实？每个假设标的“现有数据能不能验证”对不对？只指出来，不要替我改写。\n（把你的假设清单贴在这里）"
      ]
    ],
    "answerLabel": "写好的假设清单",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "caption": "退款原因假设清单",
        "head": [
          "假设",
          "要看什么数据",
          "现有数据能验证吗"
        ],
        "rows": [
          [
            "Weighted Throw Blanket 退得多，可能和尺寸或材质有关（23 张订单里 5 张退款）",
            "退款原因、客服记录、商品页上的尺寸说明",
            "不能：数据里没有退款原因"
          ],
          [
            "某些月份退款多，可能和发货变慢有关",
            "发货日期、送达日期、物流记录",
            "不能：只有下单日期"
          ],
          [
            "用折扣码的订单退款少（2.9% 对 10.1%），可能是因为用码的多是回头客",
            "每位顾客的历史订单数（已有）、用码订单的数量",
            "部分能：用码订单只有 35 张，只能当线索"
          ]
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "三个假设，三种标记",
    "wide": true,
    "left": [
      {
        "kind": "table",
        "size": "s",
        "caption": "退款原因假设清单",
        "head": [
          "假设",
          "要看什么数据",
          "现有数据能验证吗"
        ],
        "rows": [
          [
            "Weighted Throw Blanket 退得多，可能和尺寸或材质有关（23 张订单里 5 张退款）",
            "退款原因、客服记录、商品页上的尺寸说明",
            "不能：数据里没有退款原因"
          ],
          [
            "某些月份退款多，可能和发货变慢有关",
            "发货日期、送达日期、物流记录",
            "不能：只有下单日期"
          ],
          [
            "用折扣码的订单退款少（2.9% 对 10.1%），可能是因为用码的多是回头客",
            "每位顾客的历史订单数（已有）、用码订单的数量",
            "部分能：用码订单只有 35 张，只能当线索"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "有没有用折扣码（不算 cancelled）",
        "head": [
          "group_name",
          "orders",
          "refunded",
          "refund_rate_pct"
        ],
        "rows": [
          [
            "没用折扣码",
            "149",
            "15",
            "10.1"
          ],
          [
            "用了折扣码",
            "35",
            "1",
            "2.9"
          ]
        ]
      },
      {
        "kind": "note",
        "tone": "warn",
        "at": 2,
        "text": "用码订单只有 35 张，只能当线索"
      }
    ]
  },
  "transfer": "再练一次：换一个现象——为什么某个月订单特别多？再写三个假设。"
};

export const slides = buildSlides(spec);
