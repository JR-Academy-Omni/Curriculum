import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 16). */

const spec: Spec = {
  "welcome": {
    "title": "品类毛利对比",
    "lead": "销售额大不等于赚得多。毛利率告诉你，每卖 100 元扣掉进货还剩多少。",
    "outcome": "各品类毛利率 + 三行解读",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "13_margin_by_category.sql 的结果",
        "head": [
          "category",
          "orders",
          "revenue",
          "cost",
          "margin_pct"
        ],
        "rows": [
          [
            "Decor",
            "46",
            "$1,990.10",
            "$767.00",
            "61.5"
          ],
          [
            "Bedding",
            "74",
            "$10,264.90",
            "$4,357.00",
            "57.6"
          ],
          [
            "Bath",
            "18",
            "$1,000.90",
            "$446.00",
            "55.4"
          ],
          [
            "Kitchen",
            "81",
            "$6,583.90",
            "$3,121.00",
            "52.6"
          ],
          [
            "Lighting",
            "44",
            "$4,506.60",
            "$2,246.00",
            "50.2"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "销售额大，不等于赚得多",
      "left": [
        {
          "kind": "doc",
          "label": "今天的新词",
          "lines": [
            "毛利：卖出去的钱减去进货成本，还没扣广告、运费、人工",
            "毛利率：毛利占销售额的百分比",
            "样本量：这个比例是用多少张订单算出来的"
          ],
          "hl": [
            1
          ]
        }
      ],
      "right": [
        {
          "kind": "big",
          "at": 1,
          "small": "毛利率",
          "text": "(销售额 − 进货成本) ÷",
          "hi": "销售额"
        },
        {
          "kind": "note",
          "tone": "warn",
          "at": 2,
          "text": "订单少，比例就不稳"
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
          "size": "s",
          "code": "-- 毛利率 = (销售额 - 进货成本) ÷ 销售额；只算已完成订单；成本 = 数量 × unit_cost\nSELECT p.category,\n       COUNT(DISTINCT o.order_id) AS orders,\n       ROUND(SUM(i.quantity * i.unit_price), 2) AS revenue,\n       ROUND(SUM(i.quantity * ____), 2) AS cost,\n       ROUND(100.0 * (SUM(i.quantity * i.unit_price)\n             - SUM(i.quantity * ____)) / SUM(i.quantity * i.unit_price), 1) AS margin_pct\nFROM orders o\nJOIN order_items i ON i.order_id = o.order_id\nJOIN products p ON p.product_id = i.product_id\nWHERE ____\nGROUP BY p.category\nORDER BY margin_pct DESC, p.category"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "items": [
            [
              "成本的两个空",
              "p.unit_cost"
            ],
            [
              "WHERE",
              "o.status = 'completed'"
            ]
          ]
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "口径写在注释第一行"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "成本那一列只写了进货单价，没有乘数量，毛利率会怎样？",
      "If the cost column uses unit cost without multiplying by quantity, what happens to the margin?"
    ],
    "options": [
      [
        "不变",
        "It stays the same",
        "wrong:same"
      ],
      [
        "虚高：成本少算了",
        "It is too high, because cost is undercounted",
        "correct"
      ],
      [
        "变低",
        "It goes down",
        "wrong:low"
      ]
    ],
    "rightNote": "成本和销售额，都要乘数量",
    "retryNote": "想一想：买了三件，成本只算一件，会怎样？",
    "side": [
      {
        "kind": "doc",
        "label": "一行明细",
        "lines": [
          "数量 3，成交单价 $35.00",
          "销售额 = 3 × $35.00",
          "成本 = 3 × unit_cost"
        ],
        "hl": [
          2
        ]
      }
    ]
  },
  "demo": {
    "title": "运行，再挑出因果词",
    "ask": "我在做 Day 16「品类毛利对比」。我补好了空，在 SQL 练习台里运行了 13_margin_by_category.sql，结果贴在下面。再读我写的三行解读，指出哪一句用了“导致”“因为”这类词。不要替我改。\n（把结果和三行解读贴在这里）",
    "marks": [
      "指出哪一句用了“导致”“因为”这类词"
    ],
    "result": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "13_margin_by_category.sql 的结果",
        "head": [
          "category",
          "orders",
          "revenue",
          "cost",
          "margin_pct"
        ],
        "rows": [
          [
            "Decor",
            "46",
            "$1,990.10",
            "$767.00",
            "61.5"
          ],
          [
            "Bedding",
            "74",
            "$10,264.90",
            "$4,357.00",
            "57.6"
          ],
          [
            "Bath",
            "18",
            "$1,000.90",
            "$446.00",
            "55.4"
          ],
          [
            "Kitchen",
            "81",
            "$6,583.90",
            "$3,121.00",
            "52.6"
          ],
          [
            "Lighting",
            "44",
            "$4,506.60",
            "$2,246.00",
            "50.2"
          ]
        ]
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "在 SQL 练习台的“课程模板”里点 13_margin_by_category.sql（今天的起始文件），在注释写口径，补好空，点“运行”（自动保存），结果连同 ① 发给 AI；挑一个品类核对，再写三行解读。",
    "panels": [{"label": "打开起始文件 13_margin_by_category.sql", "title": "SQL 练习台 · 13_margin_by_category.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=13_margin_by_category"}],
    "checks": [
      {
        "id": "status",
        "text": "口径写明只算已完成订单"
      },
      {
        "id": "quantity",
        "text": "成本 = 数量 × unit_cost"
      },
      {
        "id": "sample",
        "text": "标出了订单最少的品类和它的订单数"
      },
      {
        "id": "cause",
        "text": "三行解读里没有“导致”“因为”"
      }
    ],
    "copies": [
      [
        "① 连同三行解读发给 AI",
        "我在做 Day 16「品类毛利对比」。我补好了空，在 SQL 练习台里运行了 13_margin_by_category.sql，结果贴在下面。再读我写的三行解读，指出哪一句用了“导致”“因为”这类词。不要替我改。\n（把结果和三行解读贴在这里）"
      ]
    ],
    "answerLabel": "结果和三行解读",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "13_margin_by_category.sql 的结果",
        "head": [
          "category",
          "orders",
          "revenue",
          "cost",
          "margin_pct"
        ],
        "rows": [
          [
            "Decor",
            "46",
            "$1,990.10",
            "$767.00",
            "61.5"
          ],
          [
            "Bedding",
            "74",
            "$10,264.90",
            "$4,357.00",
            "57.6"
          ],
          [
            "Bath",
            "18",
            "$1,000.90",
            "$446.00",
            "55.4"
          ],
          [
            "Kitchen",
            "81",
            "$6,583.90",
            "$3,121.00",
            "52.6"
          ],
          [
            "Lighting",
            "44",
            "$4,506.60",
            "$2,246.00",
            "50.2"
          ]
        ]
      },
      {
        "kind": "doc",
        "label": "三行解读",
        "lines": [
          "Decor 的毛利率最高，61.5%；Lighting 最低，50.2%，两者相差 11.3 个百分点。",
          "Bath 只有 18 张订单，毛利率 55.4% 可能只是几张订单碰巧，先不下结论。",
          "销售额最大的是 Bedding（$10,264.90），毛利率 57.6%，在五个品类里居中偏上。"
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "三行解读：只写看到什么",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "13_margin_by_category.sql 的结果",
        "head": [
          "category",
          "orders",
          "revenue",
          "cost",
          "margin_pct"
        ],
        "rows": [
          [
            "Decor",
            "46",
            "$1,990.10",
            "$767.00",
            "61.5"
          ],
          [
            "Bedding",
            "74",
            "$10,264.90",
            "$4,357.00",
            "57.6"
          ],
          [
            "Bath",
            "18",
            "$1,000.90",
            "$446.00",
            "55.4"
          ],
          [
            "Kitchen",
            "81",
            "$6,583.90",
            "$3,121.00",
            "52.6"
          ],
          [
            "Lighting",
            "44",
            "$4,506.60",
            "$2,246.00",
            "50.2"
          ]
        ],
        "hl": [
          0
        ],
        "warn": [
          2
        ]
      }
    ],
    "right": [
      {
        "kind": "doc",
        "label": "三行解读",
        "lines": [
          "Decor 的毛利率最高，61.5%；Lighting 最低，50.2%，两者相差 11.3 个百分点。",
          "Bath 只有 18 张订单，毛利率 55.4% 可能只是几张订单碰巧，先不下结论。",
          "销售额最大的是 Bedding（$10,264.90），毛利率 57.6%，在五个品类里居中偏上。"
        ],
        "at": 0
      }
    ]
  },
  "transfer": "再练一次：把结果按“毛利金额”排序，看看顺序和按毛利率排有什么不同。"
};

export const slides = buildSlides(spec);
