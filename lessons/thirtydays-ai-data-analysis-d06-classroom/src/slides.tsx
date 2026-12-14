import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 6). */

const spec: Spec = {
  "welcome": {
    "title": "第一条筛选查询",
    "lead": "床品卖了多少？先说清哪些订单算数，再用 WHERE 筛出来。",
    "outcome": "一条带口径注释的查询",
    "show": [
      {
        "kind": "sql",
        "size": "s",
        "code": "-- 口径：只算 status = 'completed' 的订单；销售额 = 数量 × 成交单价\nSELECT COUNT(DISTINCT o.order_id) AS orders,\n       ROUND(SUM(i.quantity * i.unit_price), 2) AS net_revenue\nFROM orders o\nJOIN order_items i ON i.order_id = o.order_id\nJOIN products p ON p.product_id = i.product_id\nWHERE o.status = 'completed'\n  AND p.category = 'Bedding'"
      },
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "head": [
          "orders",
          "net_revenue"
        ],
        "rows": [
          [
            "74",
            "$10,264.90"
          ]
        ],
        "hl": [
          0
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "哪些订单算数",
      "left": [
        {
          "kind": "cards",
          "at": 1,
          "items": [
            [
              "completed",
              "已完成：算"
            ],
            [
              "refunded",
              "已退款：不算"
            ],
            [
              "cancelled",
              "发货前取消：不算"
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
          "at": 2,
          "label": "今天的新词",
          "lines": [
            "WHERE：筛选，只有满足条件的行才被数进去",
            "AND：两个条件同时满足",
            "净销售额：只算已完成订单，数量 × 成交单价再相加"
          ]
        }
      ]
    },
    {
      "id": "condition",
      "eyebrow": "讲解",
      "title": "补上 WHERE 后面两个空",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "m",
          "code": "-- 口径：只算 ____ 的订单；销售额 = 数量 × 成交单价\nSELECT COUNT(DISTINCT o.order_id) AS orders,\n       ROUND(SUM(i.quantity * i.unit_price), 2) AS net_revenue\nFROM orders o\nJOIN order_items i ON i.order_id = o.order_id\nJOIN products p ON p.product_id = i.product_id\nWHERE ____ AND ____"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "at": 1,
          "items": [
            [
              "o.status = 'completed'",
              "只留已完成订单"
            ],
            [
              "p.category = 'Bedding'",
              "只留床品"
            ]
          ]
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "文字用单引号，大小写和数据里一样"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "WHERE 里只写了 p.category = 'Bedding'，忘了状态条件。结果会怎样？",
      "WHERE only has p.category = 'Bedding' and no status condition. What happens?"
    ],
    "options": [
      [
        "订单数和销售额都偏大",
        "Both the order count and sales come out too high",
        "correct"
      ],
      [
        "两个数都偏小",
        "Both come out too low",
        "wrong:smaller"
      ],
      [
        "结果不变",
        "Nothing changes",
        "wrong:same"
      ]
    ],
    "rightNote": "退款和取消的订单也被算进去了",
    "retryNote": "想一想：少了状态条件，退款和取消的订单还会被筛掉吗？",
    "side": [
      {
        "kind": "sql",
        "size": "m",
        "code": "WHERE p.category = 'Bedding'"
      },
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
    "title": "运行你的查询，再请 AI 核对",
    "ask": "我在做 Day 6「第一条筛选查询」。我补好了 WHERE 的两个条件，在 SQL 练习台里运行了 where_bedding.sql，结果原样贴在下面。报错只指出哪一行，不要替我改。\n（把结果贴在这里）",
    "marks": [
      "结果原样贴在下面",
      "报错只指出哪一行，不要替我改"
    ],
    "result": [
      {
        "kind": "table",
        "size": "l",
        "mono": true,
        "caption": "where_bedding.sql 的结果",
        "head": [
          "orders",
          "net_revenue"
        ],
        "rows": [
          [
            "74",
            "$10,264.90"
          ]
        ],
        "hl": [
          0
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 3,
        "text": "去掉状态条件再跑：两个数都变大，多出来的是退款和取消的订单"
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "在 SQL 练习台的“课程模板”里点 where_bedding.sql（今天的起始文件），补好两个条件，点“运行”（自动保存），结果连同 ① 发给 AI；再去掉状态条件跑一次，看差多少，然后改回来。",
    "panels": [{"label": "打开起始文件 where_bedding.sql", "title": "SQL 练习台 · where_bedding.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=where_bedding"}],
    "checks": [
      {
        "id": "status",
        "text": "WHERE 里有 o.status = 'completed' 和 p.category = 'Bedding'"
      },
      {
        "id": "comment",
        "text": "注释写明只留 completed、销售额怎么算"
      },
      {
        "id": "result",
        "text": "结果是 74 张订单、$10,264.90"
      },
      {
        "id": "compare",
        "text": "去掉状态条件跑过一次，写了一句两次差在哪"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 6「第一条筛选查询」。我补好了 WHERE 的两个条件，在 SQL 练习台里运行了 where_bedding.sql，结果原样贴在下面。报错只指出哪一行，不要替我改。\n（把结果贴在这里）"
      ]
    ],
    "answerLabel": "写好的查询和结果",
    "answer": [
      {
        "kind": "sql",
        "size": "s",
        "code": "-- 口径：只算 status = 'completed' 的订单；销售额 = 数量 × 成交单价\nSELECT COUNT(DISTINCT o.order_id) AS orders,\n       ROUND(SUM(i.quantity * i.unit_price), 2) AS net_revenue\nFROM orders o\nJOIN order_items i ON i.order_id = o.order_id\nJOIN products p ON p.product_id = i.product_id\nWHERE o.status = 'completed'\n  AND p.category = 'Bedding'"
      },
      {
        "kind": "table",
        "size": "l",
        "mono": true,
        "caption": "where_bedding.sql 的结果",
        "head": [
          "orders",
          "net_revenue"
        ],
        "rows": [
          [
            "74",
            "$10,264.90"
          ]
        ],
        "hl": [
          0
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "数字和口径，一起交",
    "wide": true,
    "left": [
      {
        "kind": "sql",
        "size": "s",
        "code": "-- 口径：只算 status = 'completed' 的订单；销售额 = 数量 × 成交单价\nSELECT COUNT(DISTINCT o.order_id) AS orders,\n       ROUND(SUM(i.quantity * i.unit_price), 2) AS net_revenue\nFROM orders o\nJOIN order_items i ON i.order_id = o.order_id\nJOIN products p ON p.product_id = i.product_id\nWHERE o.status = 'completed'\n  AND p.category = 'Bedding'"
      }
    ],
    "right": [
      {
        "kind": "table",
        "size": "l",
        "mono": true,
        "caption": "where_bedding.sql 的结果",
        "head": [
          "orders",
          "net_revenue"
        ],
        "rows": [
          [
            "74",
            "$10,264.90"
          ]
        ],
        "hl": [
          0
        ]
      },
      {
        "kind": "note",
        "at": 2,
        "text": "保存前把状态条件恢复"
      }
    ]
  },
  "transfer": "再练一次：换成 Kitchen（厨房）品类，再写一条同样的查询。"
};

export const slides = buildSlides(spec);
