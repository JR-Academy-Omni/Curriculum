import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 12). */

const spec: Spec = {
  "welcome": {
    "title": "每月的｜三个关键数字",
    "lead": "订单数、净销售额、客单价。照 Day 11 的定义表写一次，以后每个月都能用。",
    "outcome": "一条查询，12 个月各一行",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "11_monthly_kpi.sql 的结果（前 6 个月）",
        "head": [
          "month",
          "orders",
          "net_revenue",
          "avg_order_value"
        ],
        "rows": [
          [
            "2025-07",
            "13",
            "$1,277.00",
            "$98.23"
          ],
          [
            "2025-08",
            "14",
            "$2,378.00",
            "$169.86"
          ],
          [
            "2025-09",
            "11",
            "$2,207.00",
            "$200.64"
          ],
          [
            "2025-10",
            "13",
            "$1,807.00",
            "$139.00"
          ],
          [
            "2025-11",
            "22",
            "$3,257.50",
            "$148.07"
          ],
          [
            "2025-12",
            "22",
            "$3,193.50",
            "$145.16"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "三个数，照定义表来",
      "left": [
        {
          "kind": "cards",
          "stagger": true,
          "at": 0,
          "items": [
            [
              "orders",
              "COUNT(DISTINCT o.order_id)"
            ],
            [
              "net_revenue",
              "SUM(数量 × 成交单价)"
            ],
            [
              "avg_order_value",
              "净销售额 ÷ 已完成订单数"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "分子分母都只算已完成订单"
        }
      ]
    },
    {
      "id": "blanks",
      "eyebrow": "讲解",
      "title": "补上两个空",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "m",
          "code": "-- 每个月：完成的订单数、净销售额、客单价（净销售额 ÷ 完成的订单数）\nSELECT substr(o.order_date, 1, 7) AS month,\n       COUNT(DISTINCT o.order_id) AS orders,\n       ROUND(SUM(i.quantity * i.unit_price), 2) AS net_revenue,\n       ROUND(SUM(i.quantity * i.unit_price) / ____, 2) AS avg_order_value\nFROM orders o\nJOIN order_items i ON i.order_id = o.order_id\nWHERE ____\nGROUP BY month\nORDER BY month"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "items": [
            [
              "分母",
              "COUNT(DISTINCT o.order_id)"
            ],
            [
              "WHERE",
              "o.status = 'completed'"
            ]
          ]
        },
        {
          "kind": "note",
          "tone": "warn",
          "at": 2,
          "text": "月份取“年-月”：substr(order_date, 1, 7)"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "客单价的分母不小心用了全部订单数（含退款和取消），客单价会怎样？",
      "If the denominator of average order value counts all orders, refunded and cancelled included, what happens?"
    ],
    "options": [
      [
        "变大",
        "It goes up",
        "wrong:higher"
      ],
      [
        "不变",
        "It stays the same",
        "wrong:same"
      ],
      [
        "变小：分母放进了没有收入的订单",
        "It goes down: orders with no sales are in the denominator",
        "correct"
      ]
    ],
    "rightNote": "分母多了没有收入的订单，数字被拉低",
    "retryNote": "想一想：分子不变，分母变大，结果怎样？",
    "side": [
      {
        "kind": "big",
        "small": "客单价",
        "text": "净销售额 ÷",
        "hi": "已完成订单数"
      }
    ]
  },
  "demo": {
    "title": "运行查询，再加一加订单数",
    "ask": "我在做 Day 12「每月的三个关键数字」。我补好了空，在 SQL 练习台里运行了 11_monthly_kpi.sql，结果贴在下面。请再把 orders 这一列加一加。不要替我改查询。\n（把结果贴在这里）",
    "marks": [
      "再把 orders 这一列加一加"
    ],
    "result": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "11_monthly_kpi.sql 的结果（前 7 个月）",
        "head": [
          "month",
          "orders",
          "net_revenue",
          "avg_order_value"
        ],
        "rows": [
          [
            "2025-07",
            "13",
            "$1,277.00",
            "$98.23"
          ],
          [
            "2025-08",
            "14",
            "$2,378.00",
            "$169.86"
          ],
          [
            "2025-09",
            "11",
            "$2,207.00",
            "$200.64"
          ],
          [
            "2025-10",
            "13",
            "$1,807.00",
            "$139.00"
          ],
          [
            "2025-11",
            "22",
            "$3,257.50",
            "$148.07"
          ],
          [
            "2025-12",
            "22",
            "$3,193.50",
            "$145.16"
          ],
          [
            "2026-01",
            "10",
            "$1,410.00",
            "$141.00"
          ]
        ]
      },
      {
        "kind": "note",
        "text": "12 个月订单数合计 168 = 全年已完成订单数"
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "在 SQL 练习台的“课程模板”里点 11_monthly_kpi.sql（今天的起始文件），补好两个空，点“运行”（自动保存），结果连同 ① 发给 AI；任选三个月，用订单表核对订单数。",
    "panels": [{"label": "打开起始文件 11_monthly_kpi.sql", "title": "SQL 练习台 · 11_monthly_kpi.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=11_monthly_kpi"}],
    "checks": [
      {
        "id": "twelve",
        "text": "12 个月各一行，列名是 month、orders、net_revenue、avg_order_value"
      },
      {
        "id": "denominator",
        "text": "客单价的分母是当月已完成订单数"
      },
      {
        "id": "crosscheck",
        "text": "任选三个月，订单数和订单表对得上"
      },
      {
        "id": "sentence",
        "text": "写了一句：哪个月客单价最高、哪个月最低"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 12「每月的三个关键数字」。我补好了空，在 SQL 练习台里运行了 11_monthly_kpi.sql，结果贴在下面。请再把 orders 这一列加一加。不要替我改查询。\n（把结果贴在这里）"
      ]
    ],
    "answerLabel": "12 个月的结果",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "11_monthly_kpi.sql 的结果",
        "head": [
          "month",
          "orders",
          "net_revenue",
          "avg_order_value"
        ],
        "rows": [
          [
            "2025-07",
            "13",
            "$1,277.00",
            "$98.23"
          ],
          [
            "2025-08",
            "14",
            "$2,378.00",
            "$169.86"
          ],
          [
            "2025-09",
            "11",
            "$2,207.00",
            "$200.64"
          ],
          [
            "2025-10",
            "13",
            "$1,807.00",
            "$139.00"
          ],
          [
            "2025-11",
            "22",
            "$3,257.50",
            "$148.07"
          ],
          [
            "2025-12",
            "22",
            "$3,193.50",
            "$145.16"
          ],
          [
            "2026-01",
            "10",
            "$1,410.00",
            "$141.00"
          ],
          [
            "2026-02",
            "11",
            "$1,848.00",
            "$168.00"
          ],
          [
            "2026-03",
            "13",
            "$1,461.00",
            "$112.38"
          ],
          [
            "2026-04",
            "11",
            "$1,723.00",
            "$156.64"
          ],
          [
            "2026-05",
            "14",
            "$1,780.00",
            "$127.14"
          ],
          [
            "2026-06",
            "14",
            "$2,004.40",
            "$143.17"
          ]
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "最高和最低，都要想一想",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "11_monthly_kpi.sql 的结果",
        "head": [
          "month",
          "orders",
          "net_revenue",
          "avg_order_value"
        ],
        "rows": [
          [
            "2025-07",
            "13",
            "$1,277.00",
            "$98.23"
          ],
          [
            "2025-08",
            "14",
            "$2,378.00",
            "$169.86"
          ],
          [
            "2025-09",
            "11",
            "$2,207.00",
            "$200.64"
          ],
          [
            "2025-10",
            "13",
            "$1,807.00",
            "$139.00"
          ],
          [
            "2025-11",
            "22",
            "$3,257.50",
            "$148.07"
          ],
          [
            "2025-12",
            "22",
            "$3,193.50",
            "$145.16"
          ],
          [
            "2026-01",
            "10",
            "$1,410.00",
            "$141.00"
          ],
          [
            "2026-02",
            "11",
            "$1,848.00",
            "$168.00"
          ],
          [
            "2026-03",
            "13",
            "$1,461.00",
            "$112.38"
          ],
          [
            "2026-04",
            "11",
            "$1,723.00",
            "$156.64"
          ],
          [
            "2026-05",
            "14",
            "$1,780.00",
            "$127.14"
          ],
          [
            "2026-06",
            "14",
            "$2,004.40",
            "$143.17"
          ]
        ],
        "warn": [
          2
        ]
      }
    ],
    "right": [
      {
        "kind": "cards",
        "items": [
          [
            "最高：2025-09",
            "$200.64，只有 11 张订单"
          ],
          [
            "最低：2025-07",
            "$98.23，13 张订单"
          ]
        ],
        "stagger": true,
        "at": 0
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 2,
        "text": "订单少的月份，一两张大单就能拉高平均数"
      }
    ]
  },
  "transfer": "再练一次：加一列——当月已完成订单里，用了折扣码的订单数。"
};

export const slides = buildSlides(spec);
