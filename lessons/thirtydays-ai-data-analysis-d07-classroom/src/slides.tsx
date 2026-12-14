import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 7). */

const spec: Spec = {
  "welcome": {
    "title": "分组统计",
    "lead": "老板不只问总数，他问每个品类各多少。把一张大表按品类拆开，每组算一行。",
    "outcome": "五个品类的订单、销售额和占比",
    "show": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "每个品类的销售情况",
        "head": [
          "category",
          "orders",
          "net_revenue",
          "share_pct"
        ],
        "rows": [
          [
            "Bedding",
            "74",
            "$10,264.90",
            "42.2"
          ],
          [
            "Kitchen",
            "81",
            "$6,583.90",
            "27"
          ],
          [
            "Lighting",
            "44",
            "$4,506.60",
            "18.5"
          ],
          [
            "Decor",
            "46",
            "$1,990.10",
            "8.2"
          ],
          [
            "Bath",
            "18",
            "$1,000.90",
            "4.1"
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
      "title": "按一列分组，每组一行",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "GROUP BY p.category",
              "按品类分组，五个品类五行"
            ],
            [
              "SUM / COUNT",
              "SELECT 里其他列要放进汇总"
            ],
            [
              "ORDER BY … DESC",
              "从大到小排"
            ]
          ],
          "stagger": true,
          "at": 0
        }
      ],
      "right": [
        {
          "kind": "chips",
          "at": 0,
          "items": [
            "Bedding",
            "Kitchen",
            "Lighting",
            "Decor",
            "Bath"
          ]
        }
      ]
    },
    {
      "id": "denominator",
      "eyebrow": "讲解",
      "title": "占比的分母：全部品类的净销售额",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "s",
          "code": "-- 口径：只算已完成订单；占比的分母是全部品类的净销售额\nSELECT p.category,\n       COUNT(DISTINCT o.order_id) AS orders,\n       ROUND(SUM(i.quantity * i.unit_price), 2) AS net_revenue,\n       ROUND(100.0 * SUM(i.quantity * i.unit_price) / (____), 1) AS share_pct\nFROM orders o\nJOIN order_items i ON i.order_id = o.order_id\nJOIN products p ON p.product_id = i.product_id\nWHERE o.status = 'completed'\nGROUP BY ____\nORDER BY ____ DESC"
        }
      ],
      "right": [
        {
          "kind": "sql",
          "size": "s",
          "at": 1,
          "label": "分母这段小查询",
          "code": "SELECT SUM(i2.quantity * i2.unit_price)\nFROM order_items i2\nJOIN orders o2 ON o2.order_id = i2.order_id\nWHERE o2.status = 'completed'"
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "分母先写进注释，再动手"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "分母不写小查询，直接写成 SUM(i.quantity * i.unit_price)，占比会怎样？",
      "If the denominator is just SUM(i.quantity * i.unit_price) with no subquery, what do the shares look like?"
    ],
    "options": [
      [
        "正常，五个加起来是 100%",
        "Normal, the five add up to 100%",
        "wrong:fine"
      ],
      [
        "运行报错",
        "The query errors",
        "wrong:error"
      ],
      [
        "每个品类都是 100%",
        "Every category shows 100%",
        "correct"
      ]
    ],
    "rightNote": "分组后分母只算本组，自己除以自己",
    "retryNote": "想一想：分组以后，SUM 算的是哪些行？",
    "side": [
      {
        "kind": "sql",
        "size": "m",
        "code": "ROUND(100.0 * SUM(i.quantity * i.unit_price)\n      / SUM(i.quantity * i.unit_price), 1)"
      }
    ]
  },
  "demo": {
    "title": "运行查询，再把占比加一加",
    "ask": "我在做 Day 7「分组统计」。我补好了 GROUP BY、ORDER BY 和占比的分母，在 SQL 练习台里运行了 group_category.sql，结果贴在下面。请再帮我把五个占比加一加。不要替我改查询。\n（把结果贴在这里）",
    "marks": [
      "再帮我把五个占比加一加",
      "不要替我改查询"
    ],
    "result": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "每个品类的销售情况",
        "head": [
          "category",
          "orders",
          "net_revenue",
          "share_pct"
        ],
        "rows": [
          [
            "Bedding",
            "74",
            "$10,264.90",
            "42.2"
          ],
          [
            "Kitchen",
            "81",
            "$6,583.90",
            "27"
          ],
          [
            "Lighting",
            "44",
            "$4,506.60",
            "18.5"
          ],
          [
            "Decor",
            "46",
            "$1,990.10",
            "8.2"
          ],
          [
            "Bath",
            "18",
            "$1,000.90",
            "4.1"
          ]
        ],
        "hl": [
          0
        ]
      },
      {
        "kind": "note",
        "text": "42.2 + 27 + 18.5 + 8.2 + 4.1 = 100"
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "在 SQL 练习台的“课程模板”里点 group_category.sql（今天的起始文件），补好三个空，点“运行”（自动保存），结果连同 ① 发给 AI；再故意用错分母跑一次，看每组是不是 100，然后改回来。",
    "panels": [{"label": "打开起始文件 group_category.sql", "title": "SQL 练习台 · group_category.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=group_category"}],
    "checks": [
      {
        "id": "sum",
        "text": "五个占比合计约 100%（99.9 到 100.1）"
      },
      {
        "id": "order",
        "text": "按净销售额从高到低排，第一行是 Bedding"
      },
      {
        "id": "status",
        "text": "WHERE 里只留了已完成订单"
      },
      {
        "id": "sentence",
        "text": "写了一句：哪个品类最大、占多少"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 7「分组统计」。我补好了 GROUP BY、ORDER BY 和占比的分母，在 SQL 练习台里运行了 group_category.sql，结果贴在下面。请再帮我把五个占比加一加。不要替我改查询。\n（把结果贴在这里）"
      ]
    ],
    "answerLabel": "五个品类的结果",
    "answer": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "每个品类的销售情况",
        "head": [
          "category",
          "orders",
          "net_revenue",
          "share_pct"
        ],
        "rows": [
          [
            "Bedding",
            "74",
            "$10,264.90",
            "42.2"
          ],
          [
            "Kitchen",
            "81",
            "$6,583.90",
            "27"
          ],
          [
            "Lighting",
            "44",
            "$4,506.60",
            "18.5"
          ],
          [
            "Decor",
            "46",
            "$1,990.10",
            "8.2"
          ],
          [
            "Bath",
            "18",
            "$1,000.90",
            "4.1"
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
    "title": "一个最大，一个样本小",
    "left": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "每个品类的销售情况",
        "head": [
          "category",
          "orders",
          "net_revenue",
          "share_pct"
        ],
        "rows": [
          [
            "Bedding",
            "74",
            "$10,264.90",
            "42.2"
          ],
          [
            "Kitchen",
            "81",
            "$6,583.90",
            "27"
          ],
          [
            "Lighting",
            "44",
            "$4,506.60",
            "18.5"
          ],
          [
            "Decor",
            "46",
            "$1,990.10",
            "8.2"
          ],
          [
            "Bath",
            "18",
            "$1,000.90",
            "4.1"
          ]
        ],
        "hl": [
          0
        ]
      }
    ],
    "right": [
      {
        "kind": "bars",
        "caption": "占全部净销售额的百分比",
        "items": [
          [
            "Bedding",
            42.2,
            "42.2%"
          ],
          [
            "Kitchen",
            27,
            "27%"
          ],
          [
            "Lighting",
            18.5,
            "18.5%"
          ],
          [
            "Decor",
            8.2,
            "8.2%"
          ],
          [
            "Bath",
            4.1,
            "4.1%"
          ]
        ],
        "hl": [
          0
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 1,
        "text": "Bath 只有 18 张订单，样本小，下结论要小心"
      }
    ]
  },
  "transfer": "再练一次：改成按月份分组，算每个月的已完成订单数和净销售额。"
};

export const slides = buildSlides(spec);
