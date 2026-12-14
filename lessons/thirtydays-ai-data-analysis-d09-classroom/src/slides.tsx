import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 9). */

const spec: Spec = {
  "welcome": {
    "title": "把嵌套查询｜改写成 WITH 版",
    "lead": "同一个问题，拆成几块有名字的小步骤。别人读得懂，结果一行不变。",
    "outcome": "两个版本，结果逐行相同",
    "show": [
      {
        "kind": "cards",
        "items": [
          [
            "completed_lines",
            "一行 = 一张已完成订单里的一个商品，带上品类"
          ],
          [
            "grand",
            "全部品类加起来的销售额，只有一行"
          ],
          [
            "最后的 SELECT",
            "按品类汇总，分母用 grand"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "给一步起个名字",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "CTE（WITH 写的小块）",
              "先算出一张临时小表，起个名字"
            ],
            [
              "后面怎么用",
              "像用普通表一样用它"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "at": 2,
          "label": "先用笔拆成三步",
          "lines": [
            "一行是一张已完成订单里的一个商品",
            "全部加起来是多少",
            "按品类汇总"
          ]
        }
      ]
    },
    {
      "id": "blocks",
      "eyebrow": "讲解",
      "title": "三块，各有名字",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "s",
          "code": "WITH completed_lines AS (\n  -- 一行 = 一张已完成订单里的一个商品，带上品类\n  SELECT o.order_id, p.category, i.quantity * i.unit_price AS line_total\n  FROM orders o\n  JOIN order_items i ON i.order_id = o.order_id\n  JOIN products p ON p.product_id = i.product_id\n  WHERE o.status = 'completed'\n),\ngrand AS (\n  -- 全部品类加起来的销售额，只有一行\n  SELECT SUM(line_total) AS total FROM completed_lines\n)\nSELECT category,\n       COUNT(DISTINCT order_id) AS orders,\n       ROUND(SUM(line_total), 2) AS net_revenue,\n       ROUND(100.0 * SUM(line_total) / (SELECT total FROM grand), 1) AS share_pct\nFROM completed_lines\nGROUP BY category\nORDER BY net_revenue DESC"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "items": [
            [
              "completed_lines",
              "一行 = 一张已完成订单里的一个商品，带上品类"
            ],
            [
              "grand",
              "全部品类加起来的销售额，只有一行"
            ],
            [
              "最后的 SELECT",
              "按品类汇总，分母用 grand"
            ]
          ],
          "stagger": true,
          "at": 0
        }
      ]
    }
  ],
  "check": {
    "question": [
      "改写完，运行没有报错。这能说明改对了吗？",
      "The rewrite runs without errors. Does that show it is right?"
    ],
    "options": [
      [
        "能，没报错就是对的",
        "Yes, no error means it is right",
        "wrong:no-error"
      ],
      [
        "能，比原来短了",
        "Yes, it is shorter now",
        "wrong:shorter"
      ],
      [
        "不能，要和原版并排逐行对比",
        "No, compare it with the original row by row",
        "correct"
      ]
    ],
    "rightNote": "没报错 ≠ 结果没变",
    "retryNote": "想一想：怎么确定结果没有变？",
    "side": [
      {
        "kind": "cards",
        "items": [
          [
            "completed_lines",
            "一行 = 一张已完成订单里的一个商品，带上品类"
          ],
          [
            "grand",
            "全部品类加起来的销售额，只有一行"
          ],
          [
            "最后的 SELECT",
            "按品类汇总，分母用 grand"
          ]
        ]
      }
    ]
  },
  "demo": {
    "title": "两个版本并排跑",
    "ask": "我在做 Day 9「把嵌套查询改写成 WITH 版」。我在 SQL 练习台里分别运行了 Day 7 的 group_category.sql 和新写的 WITH 版，两个结果原样贴在下面，并排放。只指出哪一行不一样，不要替我改。\n（把两个结果贴在这里）",
    "marks": [
      "两个结果原样贴在下面，并排放",
      "只指出哪一行不一样，不要替我改"
    ],
    "result": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "两个版本并排",
        "head": [
          "category",
          "Day 7 嵌套版",
          "WITH 版"
        ],
        "rows": [
          [
            "Bedding",
            "$10,264.90 · 42.2",
            "$10,264.90 · 42.2"
          ],
          [
            "Kitchen",
            "$6,583.90 · 27",
            "$6,583.90 · 27"
          ],
          [
            "Lighting",
            "$4,506.60 · 18.5",
            "$4,506.60 · 18.5"
          ],
          [
            "Decor",
            "$1,990.10 · 8.2",
            "$1,990.10 · 8.2"
          ],
          [
            "Bath",
            "$1,000.90 · 4.1",
            "$1,000.90 · 4.1"
          ]
        ],
        "hl": [
          0,
          1,
          2,
          3,
          4
        ]
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "照起始文件写好两块：在 SQL 练习台的“课程模板”里点 cte_category.sql，两块就放进你的文件了；补全最后的 SELECT，每块写一行用途；把两个版本都跑一遍，结果连同 ① 发给 AI 并排比。",
    "panels": [{"label": "打开起始文件 cte_category.sql", "title": "SQL 练习台 · cte_category.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=cte_category"}],
    "checks": [
      {
        "id": "same",
        "text": "两个版本的结果逐行一致"
      },
      {
        "id": "names",
        "text": "WITH 块的名字说明内容，不叫 a、b"
      },
      {
        "id": "comments",
        "text": "每个 WITH 块上面有一行用途注释"
      },
      {
        "id": "record",
        "text": "写下了两个版本的对比记录"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 9「把嵌套查询改写成 WITH 版」。我在 SQL 练习台里分别运行了 Day 7 的 group_category.sql 和新写的 WITH 版，两个结果原样贴在下面，并排放。只指出哪一行不一样，不要替我改。\n（把两个结果贴在这里）"
      ]
    ],
    "answerLabel": "写好的 WITH 版",
    "answer": [
      {
        "kind": "sql",
        "size": "s",
        "code": "WITH completed_lines AS (\n  -- 一行 = 一张已完成订单里的一个商品，带上品类\n  SELECT o.order_id, p.category, i.quantity * i.unit_price AS line_total\n  FROM orders o\n  JOIN order_items i ON i.order_id = o.order_id\n  JOIN products p ON p.product_id = i.product_id\n  WHERE o.status = 'completed'\n),\ngrand AS (\n  -- 全部品类加起来的销售额，只有一行\n  SELECT SUM(line_total) AS total FROM completed_lines\n)\nSELECT category,\n       COUNT(DISTINCT order_id) AS orders,\n       ROUND(SUM(line_total), 2) AS net_revenue,\n       ROUND(100.0 * SUM(line_total) / (SELECT total FROM grand), 1) AS share_pct\nFROM completed_lines\nGROUP BY category\nORDER BY net_revenue DESC"
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "五行一样，才算改对",
    "left": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "两个版本并排",
        "head": [
          "category",
          "Day 7 嵌套版",
          "WITH 版"
        ],
        "rows": [
          [
            "Bedding",
            "$10,264.90 · 42.2",
            "$10,264.90 · 42.2"
          ],
          [
            "Kitchen",
            "$6,583.90 · 27",
            "$6,583.90 · 27"
          ],
          [
            "Lighting",
            "$4,506.60 · 18.5",
            "$4,506.60 · 18.5"
          ],
          [
            "Decor",
            "$1,990.10 · 8.2",
            "$1,990.10 · 8.2"
          ],
          [
            "Bath",
            "$1,000.90 · 4.1",
            "$1,000.90 · 4.1"
          ]
        ],
        "hl": [
          0,
          1,
          2,
          3,
          4
        ]
      }
    ],
    "right": [
      {
        "kind": "doc",
        "at": 2,
        "label": "对比记录",
        "lines": [
          "和 Day 7 的嵌套版逐行相同（5 行）",
          "第 1 行 Bedding $10,264.90，两个版本一致"
        ]
      }
    ]
  },
  "transfer": "再练一次：把 Day 8 的渠道查询也改写成 WITH 版，对比结果。"
};

export const slides = buildSlides(spec);
