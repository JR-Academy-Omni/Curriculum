import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 17). */

const spec: Spec = {
  "welcome": {
    "title": "月度退款率",
    "lead": "退款率是店铺最敏感的指标之一。分母怎么选，决定了数字是 8% 还是 10%。",
    "outcome": "每月退款率 + 一句话观察",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "refund_rate_monthly.sql 的结果",
        "head": [
          "month",
          "orders",
          "refunded",
          "refund_rate_pct"
        ],
        "rows": [
          [
            "2026-01",
            "11",
            "1",
            "9.1"
          ],
          [
            "2026-02",
            "13",
            "2",
            "15.4"
          ],
          [
            "2026-03",
            "13",
            "0",
            "0"
          ],
          [
            "2026-04",
            "14",
            "3",
            "21.4"
          ],
          [
            "2026-05",
            "15",
            "1",
            "6.7"
          ],
          [
            "2026-06",
            "17",
            "3",
            "17.6"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "分母怎么选，决定了数字",
      "left": [
        {
          "kind": "big",
          "at": 1,
          "small": "退款率",
          "text": "refunded ÷",
          "hi": "(completed + refunded)"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "at": 1,
          "items": [
            [
              "completed",
              "进分母"
            ],
            [
              "refunded",
              "进分子和分母"
            ],
            [
              "cancelled",
              "不算：没有发货"
            ]
          ],
          "marks": [
            "ok",
            "ok",
            "no"
          ]
        }
      ]
    },
    {
      "id": "blanks",
      "eyebrow": "讲解",
      "title": "补上三个空",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "m",
          "code": "-- 退款率 = refunded 订单数 ÷ (completed + refunded 订单数)，不算 cancelled\nSELECT substr(order_date, 1, 7) AS month,\n       COUNT(*) AS orders,\n       SUM(CASE WHEN status = 'refunded' THEN 1 ELSE 0 END) AS refunded,\n       ROUND(100.0 * ____ / COUNT(*), 1) AS refund_rate_pct\nFROM orders\nWHERE status IN (____, ____)\nGROUP BY month\nORDER BY month"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "items": [
            [
              "分子",
              "退款订单数那一列"
            ],
            [
              "WHERE",
              "'completed', 'refunded'"
            ]
          ]
        },
        {
          "kind": "note",
          "tone": "warn",
          "at": 2,
          "text": "故意含 cancelled 跑一次：分母变大，比例变小。看完改回来。"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "分母要是含了 cancelled 订单，退款率会怎样？",
      "If the denominator includes cancelled orders, what happens to the refund rate?"
    ],
    "options": [
      [
        "变大",
        "It goes up",
        "wrong:higher"
      ],
      [
        "变小或不变",
        "It goes down or stays the same",
        "correct"
      ],
      [
        "完全不变",
        "It never changes",
        "wrong:same"
      ]
    ],
    "rightNote": "分母变大，比例就变小",
    "retryNote": "想一想：分子不变，分母多了几张，比例往哪边走？",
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
    "title": "运行，再加一加订单数",
    "ask": "我在做 Day 17「月度退款率」。我补好了空，在 SQL 练习台里运行了 refund_rate_monthly.sql，结果贴在下面。请再把 orders 这一列加一加。不要替我写观察。\n（把结果贴在这里）",
    "marks": [
      "再把 orders 这一列加一加"
    ],
    "result": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "refund_rate_monthly.sql 的结果",
        "head": [
          "month",
          "orders",
          "refunded",
          "refund_rate_pct"
        ],
        "rows": [
          [
            "2025-07",
            "14",
            "1",
            "7.1"
          ],
          [
            "2025-08",
            "14",
            "0",
            "0"
          ],
          [
            "2025-09",
            "13",
            "2",
            "15.4"
          ],
          [
            "2025-10",
            "15",
            "2",
            "13.3"
          ],
          [
            "2025-11",
            "22",
            "0",
            "0"
          ],
          [
            "2025-12",
            "23",
            "1",
            "4.3"
          ],
          [
            "2026-01",
            "11",
            "1",
            "9.1"
          ]
        ]
      },
      {
        "kind": "note",
        "text": "12 个月订单数合计 184 = 168 + 16"
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "在 SQL 练习台的“课程模板”里点 refund_rate_monthly.sql（今天的起始文件），在注释写口径，补好空，点“运行”（自动保存），结果连同 ① 发给 AI；核对合计，试一次错的分母，再写一句观察。",
    "panels": [{"label": "打开起始文件 refund_rate_monthly.sql", "title": "SQL 练习台 · refund_rate_monthly.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=refund_rate_monthly"}],
    "checks": [
      {
        "id": "cancelled",
        "text": "退款率的分母不含 cancelled"
      },
      {
        "id": "total",
        "text": "12 个月订单数合计 184"
      },
      {
        "id": "note",
        "text": "口径写明分母是当月 completed + refunded"
      },
      {
        "id": "small",
        "text": "观察里写了最高的月份和它的订单数，并提醒订单很少"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 17「月度退款率」。我补好了空，在 SQL 练习台里运行了 refund_rate_monthly.sql，结果贴在下面。请再把 orders 这一列加一加。不要替我写观察。\n（把结果贴在这里）"
      ]
    ],
    "answerLabel": "结果和一句话观察",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "refund_rate_monthly.sql 的结果",
        "head": [
          "month",
          "orders",
          "refunded",
          "refund_rate_pct"
        ],
        "rows": [
          [
            "2025-07",
            "14",
            "1",
            "7.1"
          ],
          [
            "2025-08",
            "14",
            "0",
            "0"
          ],
          [
            "2025-09",
            "13",
            "2",
            "15.4"
          ],
          [
            "2025-10",
            "15",
            "2",
            "13.3"
          ],
          [
            "2025-11",
            "22",
            "0",
            "0"
          ],
          [
            "2025-12",
            "23",
            "1",
            "4.3"
          ],
          [
            "2026-01",
            "11",
            "1",
            "9.1"
          ],
          [
            "2026-02",
            "13",
            "2",
            "15.4"
          ],
          [
            "2026-03",
            "13",
            "0",
            "0"
          ],
          [
            "2026-04",
            "14",
            "3",
            "21.4"
          ],
          [
            "2026-05",
            "15",
            "1",
            "6.7"
          ],
          [
            "2026-06",
            "17",
            "3",
            "17.6"
          ]
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "text": "观察：2026-04 的退款率最高，21.4%（3 张，共 14 张订单）；每个月只有 11 到 23 张订单，多一张少一张比例就会明显变化。"
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "最高的月份，先看订单数",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "refund_rate_monthly.sql 的结果",
        "head": [
          "month",
          "orders",
          "refunded",
          "refund_rate_pct"
        ],
        "rows": [
          [
            "2025-07",
            "14",
            "1",
            "7.1"
          ],
          [
            "2025-08",
            "14",
            "0",
            "0"
          ],
          [
            "2025-09",
            "13",
            "2",
            "15.4"
          ],
          [
            "2025-10",
            "15",
            "2",
            "13.3"
          ],
          [
            "2025-11",
            "22",
            "0",
            "0"
          ],
          [
            "2025-12",
            "23",
            "1",
            "4.3"
          ],
          [
            "2026-01",
            "11",
            "1",
            "9.1"
          ],
          [
            "2026-02",
            "13",
            "2",
            "15.4"
          ],
          [
            "2026-03",
            "13",
            "0",
            "0"
          ],
          [
            "2026-04",
            "14",
            "3",
            "21.4"
          ],
          [
            "2026-05",
            "15",
            "1",
            "6.7"
          ],
          [
            "2026-06",
            "17",
            "3",
            "17.6"
          ]
        ],
        "warn": [
          9
        ]
      }
    ],
    "right": [
      {
        "kind": "big",
        "small": "2026-04",
        "text": "3 ÷ 14 =",
        "hi": "21.4%"
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 1,
        "text": "观察：2026-04 的退款率最高，21.4%（3 张，共 14 张订单）；每个月只有 11 到 23 张订单，多一张少一张比例就会明显变化。"
      }
    ]
  },
  "transfer": "再练一次：换成按获客渠道算退款率，看看哪个渠道最高。"
};

export const slides = buildSlides(spec);
