import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 13). */

const spec: Spec = {
  "welcome": {
    "title": "与财务月报对账",
    "lead": "看板和财务对不上，老板最怕“到底哪个对”。一笔一笔找出差在哪。",
    "outcome": "两条查询：找重复，逐月对账",
    "show": [
      {
        "kind": "big",
        "small": "5 月销售额",
        "text": "看板 $3,274.00 · 财务",
        "hi": "$1,780.00"
      },
      {
        "kind": "chips",
        "tone": "mint",
        "items": [
          "duplicates.sql",
          "monthly_net_revenue.sql",
          "12 个月差异 = 0"
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "先写下你怀疑什么",
      "left": [
        {
          "kind": "cards",
          "at": 1,
          "items": [
            [
              "看板的算法",
              "把 dashboard_sales 所有行直接相加"
            ],
            [
              "上周",
              "数据组重新导出过一次 5 月的订单"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "label": "运营经理的消息",
          "lines": [
            "周会看板说 5 月销售额是 $3,274.00",
            "财务月报写 5 月净销售额只有 $1,780.00",
            "周五前要给老板一个说法"
          ]
        },
        {
          "kind": "note",
          "tone": "warn",
          "at": 2,
          "text": "不该加的：退款的、取消的、导出两遍的"
        }
      ]
    },
    {
      "id": "dupes",
      "eyebrow": "讲解",
      "title": "找出重复，再整行去重",
      "left": [
        {
          "kind": "sql",
          "size": "s",
          "code": "-- 看板导出表里被导出了两次的订单\nSELECT order_id\nFROM (\n  SELECT order_id, product_id\n  FROM dashboard_sales\n  GROUP BY order_id, product_id\n  HAVING COUNT(*) > 1\n)\nGROUP BY order_id\nORDER BY order_id"
        },
        {
          "kind": "chips",
          "tone": "sun",
          "items": [
            "O2157",
            "O2159",
            "O2161",
            "O2163",
            "O2165",
            "O2167",
            "O2169",
            "O2171"
          ]
        }
      ],
      "right": [
        {
          "kind": "sql",
          "size": "s",
          "at": 1,
          "code": "-- 只用 dashboard_sales：先去重，再只留 completed，再按月相加\nWITH once AS (\n  SELECT DISTINCT order_id, order_date, status,\n                  product_id, quantity, unit_price\n  FROM dashboard_sales\n)\nSELECT substr(order_date, 1, 7) AS month,\n       ROUND(SUM(quantity * unit_price), 2) AS net_revenue\nFROM once\nWHERE status = 'completed'\nGROUP BY month\nORDER BY month"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "去重时写 SELECT DISTINCT order_id，会出什么问题？",
      "What goes wrong if you de-duplicate with SELECT DISTINCT order_id?"
    ],
    "options": [
      [
        "没问题，重复的订单没了",
        "Nothing, the repeated orders are gone",
        "wrong:fine"
      ],
      [
        "会把同一张订单的其他商品丢掉",
        "It drops the other products on the same order",
        "correct"
      ],
      [
        "会多留下重复行",
        "It keeps extra repeated rows",
        "wrong:more"
      ]
    ],
    "rightNote": "整行都相同，才是重复",
    "retryNote": "想一想：一张订单在导出表里有几行？",
    "side": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "订单 O2001 在导出表里",
        "head": [
          "order_id",
          "product_id",
          "unit_price"
        ],
        "rows": [
          [
            "O2001",
            "P05",
            "129.00"
          ],
          [
            "O2001",
            "P08",
            "35.00"
          ],
          [
            "O2001",
            "P01",
            "139.00"
          ]
        ]
      }
    ]
  },
  "demo": {
    "title": "运行两条查询，逐月比较",
    "ask": "我在做 Day 13「与财务月报对账」。我写了两条查询：duplicates.sql 和 monthly_net_revenue.sql，都在 SQL 练习台里运行了，结果贴在下面，finance_monthly 也一起贴上。请把第二条的结果和 finance_monthly 逐月放在一起，算出每个月的差。只给结果，不要替我改查询。\n（把两条结果和 finance_monthly 贴在这里）",
    "marks": [
      "逐月放在一起，算出每个月的差"
    ],
    "result": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "和财务月报逐月比较（后 6 个月）",
        "head": [
          "month",
          "finance",
          "rebuilt",
          "diff"
        ],
        "rows": [
          [
            "2026-01",
            "$1,410.00",
            "$1,410.00",
            "$0.00"
          ],
          [
            "2026-02",
            "$1,848.00",
            "$1,848.00",
            "$0.00"
          ],
          [
            "2026-03",
            "$1,461.00",
            "$1,461.00",
            "$0.00"
          ],
          [
            "2026-04",
            "$1,723.00",
            "$1,723.00",
            "$0.00"
          ],
          [
            "2026-05",
            "$1,780.00",
            "$1,780.00",
            "$0.00"
          ],
          [
            "2026-06",
            "$2,004.40",
            "$2,004.40",
            "$0.00"
          ]
        ],
        "hl": [
          4
        ]
      },
      {
        "kind": "note",
        "text": "12 个月的差异全是 0"
      }
    ]
  },
  "practice": {
    "task": "先写下你的怀疑，再写 duplicates.sql 和 monthly_net_revenue.sql，在 SQL 练习台里运行，结果连同 ① 发给 AI 逐月比；最后写一句话给运营经理。",
    "checks": [
      {
        "id": "suspect",
        "text": "写下了至少两个能检查的怀疑，一个来自重新导出"
      },
      {
        "id": "twelve",
        "text": "12 个月逐月差异都是 0"
      },
      {
        "id": "distinct",
        "text": "整行去重，没有只按 order_id 去重"
      },
      {
        "id": "status",
        "text": "只留了 completed，口径和财务一致"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 13「与财务月报对账」。我写了两条查询：duplicates.sql 和 monthly_net_revenue.sql，都在 SQL 练习台里运行了，结果贴在下面，finance_monthly 也一起贴上。请把第二条的结果和 finance_monthly 逐月放在一起，算出每个月的差。只给结果，不要替我改查询。\n（把两条结果和 finance_monthly 贴在这里）"
      ]
    ],
    "answerLabel": "逐月对账的结果",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "和财务月报逐月比较",
        "head": [
          "month",
          "finance",
          "rebuilt",
          "diff"
        ],
        "rows": [
          [
            "2025-07",
            "$1,277.00",
            "$1,277.00",
            "$0.00"
          ],
          [
            "2025-08",
            "$2,378.00",
            "$2,378.00",
            "$0.00"
          ],
          [
            "2025-09",
            "$2,207.00",
            "$2,207.00",
            "$0.00"
          ],
          [
            "2025-10",
            "$1,807.00",
            "$1,807.00",
            "$0.00"
          ],
          [
            "2025-11",
            "$3,257.50",
            "$3,257.50",
            "$0.00"
          ],
          [
            "2025-12",
            "$3,193.50",
            "$3,193.50",
            "$0.00"
          ],
          [
            "2026-01",
            "$1,410.00",
            "$1,410.00",
            "$0.00"
          ],
          [
            "2026-02",
            "$1,848.00",
            "$1,848.00",
            "$0.00"
          ],
          [
            "2026-03",
            "$1,461.00",
            "$1,461.00",
            "$0.00"
          ],
          [
            "2026-04",
            "$1,723.00",
            "$1,723.00",
            "$0.00"
          ],
          [
            "2026-05",
            "$1,780.00",
            "$1,780.00",
            "$0.00"
          ],
          [
            "2026-06",
            "$2,004.40",
            "$2,004.40",
            "$0.00"
          ]
        ],
        "hl": [
          10
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "十二个月，差异全是 0",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "和财务月报逐月比较",
        "head": [
          "month",
          "finance",
          "rebuilt",
          "diff"
        ],
        "rows": [
          [
            "2025-07",
            "$1,277.00",
            "$1,277.00",
            "$0.00"
          ],
          [
            "2025-08",
            "$2,378.00",
            "$2,378.00",
            "$0.00"
          ],
          [
            "2025-09",
            "$2,207.00",
            "$2,207.00",
            "$0.00"
          ],
          [
            "2025-10",
            "$1,807.00",
            "$1,807.00",
            "$0.00"
          ],
          [
            "2025-11",
            "$3,257.50",
            "$3,257.50",
            "$0.00"
          ],
          [
            "2025-12",
            "$3,193.50",
            "$3,193.50",
            "$0.00"
          ],
          [
            "2026-01",
            "$1,410.00",
            "$1,410.00",
            "$0.00"
          ],
          [
            "2026-02",
            "$1,848.00",
            "$1,848.00",
            "$0.00"
          ],
          [
            "2026-03",
            "$1,461.00",
            "$1,461.00",
            "$0.00"
          ],
          [
            "2026-04",
            "$1,723.00",
            "$1,723.00",
            "$0.00"
          ],
          [
            "2026-05",
            "$1,780.00",
            "$1,780.00",
            "$0.00"
          ],
          [
            "2026-06",
            "$2,004.40",
            "$2,004.40",
            "$0.00"
          ]
        ],
        "hl": [
          10
        ]
      }
    ],
    "right": [
      {
        "kind": "doc",
        "at": 1,
        "label": "给运营经理的一句话",
        "lines": [
          "看板把退款、取消的订单也加进去了；5 月还有 8 张订单被导出了两遍。"
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 2,
        "text": "每月多算多少、各是什么原因：明天写成一页说明"
      }
    ]
  },
  "transfer": "再练一次：换成找出 6 月折扣码订单的净销售额，和财务比一比。"
};

export const slides = buildSlides(spec);
