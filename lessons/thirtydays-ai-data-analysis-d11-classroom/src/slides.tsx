import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 11). */

const spec: Spec = {
  "welcome": {
    "title": "写指标定义表",
    "lead": "同一个指标，口径不同，数字就不同。把算法写成一张表，会上不再吵。",
    "outcome": "五个指标的分子、分母和排除项",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "caption": "指标定义表",
        "head": [
          "指标",
          "分母",
          "全年"
        ],
        "rows": [
          [
            "净销售额",
            "无",
            "$24,346.40"
          ],
          [
            "订单数",
            "无",
            "168"
          ],
          [
            "客单价",
            "已完成订单数",
            "$144.92"
          ],
          [
            "复购率",
            "至少有 1 张已完成订单的顾客数",
            "82.4%"
          ],
          [
            "退款率",
            "completed + refunded 订单数",
            "8.7%"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "数字不同，先查口径",
      "left": [
        {
          "kind": "cards",
          "at": 2,
          "items": [
            [
              "completed",
              "算"
            ],
            [
              "refunded",
              "不算"
            ],
            [
              "cancelled",
              "不算"
            ]
          ],
          "marks": [
            "ok",
            "no",
            "no"
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "label": "今天的新词",
          "lines": [
            "分子 / 分母：比例里上面的数和下面的数",
            "客单价：净销售额 ÷ 订单数",
            "复购率：买过的顾客里，又回来买的比例",
            "退款率：已完成加已退款里，退款占的比例"
          ]
        }
      ]
    },
    {
      "id": "rows",
      "eyebrow": "讲解",
      "title": "每个指标：分子、分母、排除",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "客单价",
              "净销售额 ÷ 已完成订单数"
            ],
            [
              "复购率",
              "2 张及以上已完成订单的顾客 ÷ 至少 1 张的顾客"
            ],
            [
              "退款率",
              "refunded ÷（completed + refunded）"
            ]
          ],
          "stagger": true,
          "at": 0
        }
      ],
      "right": [
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "cancelled 发货前就取消了，不进退款率的分母"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "退款率的分母该是哪些订单？",
      "Which orders form the denominator of the refund rate?"
    ],
    "options": [
      [
        "全部订单",
        "All orders",
        "wrong:all"
      ],
      [
        "completed 加 refunded，不含 cancelled",
        "completed plus refunded, not cancelled",
        "correct"
      ],
      [
        "只有 completed",
        "completed only",
        "wrong:completed"
      ]
    ],
    "rightNote": "没发货的订单，谈不上退款",
    "retryNote": "想一想：cancelled 的订单发货了吗？",
    "side": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "订单状态（Day 2）",
        "head": [
          "status",
          "orders"
        ],
        "rows": [
          [
            "completed",
            "168"
          ],
          [
            "refunded",
            "16"
          ],
          [
            "cancelled",
            "6"
          ]
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 出一个刁钻问题",
    "ask": "我在做 Day 11「写指标定义表」。下面是我写的表。请问我一个刁钻问题，比如：一个人买了又退款再买，算复购吗？我来回答，再自己改表。不要替我写定义。\n（把你的表贴在这里）",
    "marks": [
      "一个人买了又退款再买，算复购吗",
      "不要替我写定义"
    ],
    "label": "我的回答",
    "result": [
      {
        "kind": "doc",
        "lines": [
          "退款的那张不是已完成订单，不算。",
          "只数这个人的已完成订单：有 2 张及以上才算复购。"
        ]
      },
      {
        "kind": "note",
        "at": 2,
        "text": "补进复购率那一行，口径更具体了"
      }
    ]
  },
  "practice": {
    "task": "照五个指标写定义表；发 ① 连同表给 AI，回答它的刁钻问题，再自己改表。",
    "checks": [
      {
        "id": "fraction",
        "text": "每个指标都有分子和分母，没有分母的写“无”"
      },
      {
        "id": "aov",
        "text": "客单价分子分母都只算已完成订单"
      },
      {
        "id": "repeat",
        "text": "复购率写明“至少 2 张已完成订单”"
      },
      {
        "id": "refund",
        "text": "退款率写明不含 cancelled，并说了理由"
      }
    ],
    "copies": [
      [
        "① 连同定义表发给 AI",
        "我在做 Day 11「写指标定义表」。下面是我写的表。请问我一个刁钻问题，比如：一个人买了又退款再买，算复购吗？我来回答，再自己改表。不要替我写定义。\n（把你的表贴在这里）"
      ]
    ],
    "answerLabel": "写好的定义表",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "caption": "指标定义表",
        "head": [
          "指标",
          "分子",
          "分母",
          "排除",
          "全年"
        ],
        "rows": [
          [
            "净销售额",
            "已完成订单里 数量 × 成交单价 之和",
            "无",
            "refunded、cancelled",
            "$24,346.40"
          ],
          [
            "订单数",
            "已完成订单的 order_id 个数（不重复）",
            "无",
            "refunded、cancelled",
            "168"
          ],
          [
            "客单价",
            "净销售额",
            "已完成订单数",
            "同上",
            "$144.92"
          ],
          [
            "复购率",
            "有 2 张及以上已完成订单的顾客数",
            "至少有 1 张已完成订单的顾客数",
            "没有已完成订单的顾客",
            "82.4%"
          ],
          [
            "退款率",
            "refunded 订单数",
            "completed + refunded 订单数",
            "cancelled（没有发货）",
            "8.7%"
          ]
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "每个指标，都有一个全年数字",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "caption": "指标定义表",
        "head": [
          "指标",
          "分子",
          "分母",
          "排除",
          "全年"
        ],
        "rows": [
          [
            "净销售额",
            "已完成订单里 数量 × 成交单价 之和",
            "无",
            "refunded、cancelled",
            "$24,346.40"
          ],
          [
            "订单数",
            "已完成订单的 order_id 个数（不重复）",
            "无",
            "refunded、cancelled",
            "168"
          ],
          [
            "客单价",
            "净销售额",
            "已完成订单数",
            "同上",
            "$144.92"
          ],
          [
            "复购率",
            "有 2 张及以上已完成订单的顾客数",
            "至少有 1 张已完成订单的顾客数",
            "没有已完成订单的顾客",
            "82.4%"
          ],
          [
            "退款率",
            "refunded 订单数",
            "completed + refunded 订单数",
            "cancelled（没有发货）",
            "8.7%"
          ]
        ]
      }
    ]
  },
  "transfer": "再练一次：给“新顾客”写一行定义，想想“第一张订单”算不算退款的订单。"
};

export const slides = buildSlides(spec);
