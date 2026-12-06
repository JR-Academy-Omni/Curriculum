import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 2). */

const spec: Spec = {
  "welcome": {
    "title": "三条体检查询",
    "lead": "有多少、什么状态、随时间怎么变。三条查询，三个结果，三句话。",
    "outcome": "三条能运行的查询和它们的结果",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q2 订单状态",
        "head": [
          "status",
          "orders",
          "share_pct"
        ],
        "rows": [
          [
            "completed",
            "168",
            "88.4"
          ],
          [
            "refunded",
            "16",
            "8.4"
          ],
          [
            "cancelled",
            "6",
            "3.2"
          ]
        ]
      },
      {
        "kind": "chips",
        "tone": "mint",
        "items": [
          "q1 每张表的行数",
          "q2 订单状态",
          "q3 每月订单和顾客"
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "拿到数据，先问三件事",
      "left": [
        {
          "kind": "cards",
          "stagger": true,
          "at": 0,
          "items": [
            [
              "有多少",
              "q1：每张表有多少行"
            ],
            [
              "什么状态",
              "q2：每种订单状态有多少张、占多少"
            ],
            [
              "随时间怎么变",
              "q3：每个月多少订单、多少位顾客"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "at": 2,
          "label": "怎么运行",
          "lines": [
            "查询存成 q1.sql",
            "在 CareerOS 请 AI 运行：python3 run_sql.py q1.sql",
            "结果原样贴回来"
          ]
        }
      ]
    },
    {
      "id": "keywords",
      "eyebrow": "讲解",
      "title": "一条查询长什么样",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "SELECT",
              "想看哪几列"
            ],
            [
              "FROM",
              "从哪张表看"
            ],
            [
              "GROUP BY",
              "按哪一列分组，每组一行"
            ],
            [
              "COUNT(DISTINCT …)",
              "不重复地数"
            ]
          ],
          "marks": [
            "",
            "",
            "",
            ""
          ]
        }
      ],
      "right": [
        {
          "kind": "sql",
          "size": "m",
          "code": "-- q3.sql：每个月的订单数和下单的顾客数\nSELECT substr(order_date, 1, 7) AS month,\n       COUNT(*) AS orders,\n       COUNT(DISTINCT ____) AS customers\nFROM orders\nGROUP BY month\nORDER BY month"
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "一位顾客一个月可以下好几单，所以顾客数会比订单数少"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "q3 里每个月下单的顾客数，空里该怎么写？",
      "In q3, how should you count the customers who ordered each month?"
    ],
    "options": [
      [
        "COUNT(*)",
        "COUNT(*)",
        "wrong:count-all"
      ],
      [
        "COUNT(DISTINCT customer_id)",
        "COUNT(DISTINCT customer_id)",
        "correct"
      ],
      [
        "COUNT(order_id)",
        "COUNT(order_id)",
        "wrong:order"
      ]
    ],
    "rightNote": "同一位顾客，一个月只数一次",
    "retryNote": "想一想：一位顾客这个月下了三单，算几位顾客？",
    "side": [
      {
        "kind": "sql",
        "size": "m",
        "code": "-- q3.sql：每个月的订单数和下单的顾客数\nSELECT substr(order_date, 1, 7) AS month,\n       COUNT(*) AS orders,\n       COUNT(DISTINCT ____) AS customers\nFROM orders\nGROUP BY month\nORDER BY month"
      }
    ]
  },
  "demo": {
    "title": "请 AI 运行第一条查询",
    "ask": "我在做 Day 2「三条体检查询」。请用同一个文件夹里的 run_sql.py 运行 q1.sql（python3 run_sql.py q1.sql），把结果原样贴回来。报错的话，只指出哪一行有错，不要替我重写整条。",
    "marks": [
      "把结果原样贴回来",
      "只指出哪一行有错，不要替我重写整条"
    ],
    "result": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q1 每张表有多少行",
        "head": [
          "table_name",
          "row_count"
        ],
        "rows": [
          [
            "customers",
            "48"
          ],
          [
            "dashboard_sales",
            "351"
          ],
          [
            "finance_monthly",
            "12"
          ],
          [
            "order_items",
            "337"
          ],
          [
            "orders",
            "190"
          ],
          [
            "products",
            "16"
          ]
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 3,
        "text": "dashboard_sales 351 行，比 order_items 多 14 行，先记下"
      }
    ]
  },
  "practice": {
    "task": "填好 q2、q3 的空并存好，发 ① 请 AI 运行三条查询。每条结果写一句话。",
    "checks": [
      {
        "id": "q1",
        "text": "q1 能运行，得到 6 行，每张表一行"
      },
      {
        "id": "q2",
        "text": "q2 得到 3 行，三种状态的占比加起来约 100%"
      },
      {
        "id": "q3",
        "text": "q3 得到 12 行，顾客数用的是不重复的顾客"
      },
      {
        "id": "sentences",
        "text": "三条结果各写了一句话，每句引用一个具体数字"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 2「三条体检查询」。请用 run_sql.py 依次运行 q1.sql、q2.sql、q3.sql，把结果原样贴回来。报错的话，只指出哪一行有错，不要替我重写。"
      ]
    ],
    "answerLabel": "三条查询的结果",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q2 订单状态",
        "head": [
          "status",
          "orders",
          "share_pct"
        ],
        "rows": [
          [
            "completed",
            "168",
            "88.4"
          ],
          [
            "refunded",
            "16",
            "8.4"
          ],
          [
            "cancelled",
            "6",
            "3.2"
          ]
        ]
      },
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q3 每月订单数和下单顾客数（节选）",
        "head": [
          "month",
          "orders",
          "customers"
        ],
        "rows": [
          [
            "2025-07",
            "14",
            "8"
          ],
          [
            "2025-11",
            "22",
            "13"
          ],
          [
            "2025-12",
            "24",
            "15"
          ],
          [
            "2026-01",
            "12",
            "11"
          ],
          [
            "2026-06",
            "18",
            "13"
          ]
        ],
        "hl": [
          2
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "每个结果，说一句话",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q2 订单状态",
        "head": [
          "status",
          "orders",
          "share_pct"
        ],
        "rows": [
          [
            "completed",
            "168",
            "88.4"
          ],
          [
            "refunded",
            "16",
            "8.4"
          ],
          [
            "cancelled",
            "6",
            "3.2"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 0,
        "text": "88.4% 是 completed，不能把所有订单的金额直接加起来"
      }
    ],
    "right": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q3 每月订单数和下单顾客数（节选）",
        "head": [
          "month",
          "orders",
          "customers"
        ],
        "rows": [
          [
            "2025-07",
            "14",
            "8"
          ],
          [
            "2025-11",
            "22",
            "13"
          ],
          [
            "2025-12",
            "24",
            "15"
          ],
          [
            "2026-01",
            "12",
            "11"
          ],
          [
            "2026-06",
            "18",
            "13"
          ]
        ],
        "hl": [
          2
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 1,
        "text": "11 月、12 月最多（22、24 张），1 月最少（12 张）"
      }
    ]
  },
  "transfer": "再练一次：换一个问题——每个获客渠道有多少位顾客？"
};

export const slides = buildSlides(spec);
