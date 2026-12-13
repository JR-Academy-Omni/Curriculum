import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 10). */

const spec: Spec = {
  "welcome": {
    "title": "整理成查询库",
    "lead": "前九天写的查询，收进一个文件夹。下个月别人打开，也知道每条在算什么。",
    "outcome": "library 文件夹：10 条带注释的查询",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "caption": "查询库目录",
        "head": [
          "文件",
          "回答什么"
        ],
        "rows": [
          [
            "01_row_counts.sql",
            "每张表有多少行"
          ],
          [
            "02_order_status.sql",
            "每种订单状态的订单数和占比"
          ],
          [
            "03_orders_per_month.sql",
            "每月订单数和下单顾客数"
          ],
          [
            "04_gaps_and_duplicates.sql",
            "缺失与重复清单"
          ],
          [
            "05_bedding_completed.sql",
            "Bedding 的已完成订单和销售额"
          ],
          [
            "06_sales_by_category.sql",
            "各品类销售额和占比"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "把一次练习，变成能复用的东西",
      "left": [
        {
          "kind": "cards",
          "at": 1,
          "items": [
            [
              "Day 2",
              "3 条体检查询"
            ],
            [
              "Day 4",
              "缺失与重复的检查"
            ],
            [
              "Day 6 到 Day 9",
              "各 1 条"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "at": 2,
          "label": "不够 10 条，补一两条",
          "lines": [
            "各州的已完成订单数",
            "净销售额最高的 5 个商品"
          ]
        }
      ]
    },
    {
      "id": "names",
      "eyebrow": "讲解",
      "title": "文件名看得出用途，开头写两行",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "query1.sql",
              "看不出用途"
            ],
            [
              "新建文件夹(2)",
              "看不出用途"
            ]
          ],
          "marks": [
            "no",
            "no"
          ]
        },
        {
          "kind": "cards",
          "at": 1,
          "items": [
            [
              "01_row_counts.sql",
              "每张表有多少行"
            ],
            [
              "06_sales_by_category.sql",
              "各品类销售额和占比"
            ]
          ],
          "marks": [
            "ok",
            "ok"
          ]
        }
      ],
      "right": [
        {
          "kind": "sql",
          "size": "m",
          "at": 2,
          "code": "-- 回答：各品类的销售额和占比\n-- 口径：只算 completed；销售额 = 数量 × 成交单价；\n--       分母是全部品类的净销售额"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "下面哪一句注释，新同事读了能照着复现？",
      "Which comment lets a new colleague reproduce the query?"
    ],
    "options": [
      [
        "-- 查询订单",
        "-- query orders",
        "wrong:vague"
      ],
      [
        "-- 我上周写的那条",
        "-- the one I wrote last week",
        "wrong:mine"
      ],
      [
        "-- 口径：只算 completed 订单，按品类汇总",
        "-- rule: completed orders only, summed by category",
        "correct"
      ]
    ],
    "rightNote": "写口径：哪些订单、怎么汇总",
    "retryNote": "想一想：哪一句写了哪些订单算、怎么算？",
    "side": [
      {
        "kind": "doc",
        "label": "新同事打开文件，想知道",
        "lines": [
          "这条查询回答什么",
          "哪些订单算数、怎么算"
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 扮新同事，只读注释",
    "ask": "我在做 Day 10「整理成查询库」。请假装你是新同事，只读 library 文件夹里每个文件开头的注释，告诉我哪一条看不懂、看不出口径。只指出来，不要替我改。\n（把每个文件的注释贴在这里）",
    "marks": [
      "假装你是新同事",
      "哪一条看不懂、看不出口径"
    ],
    "label": "AI 的回复",
    "result": [
      {
        "kind": "doc",
        "lines": [
          "01 到 08 的注释都能看懂。",
          "09_orders_by_state.sql 没说没填州的顾客怎么处理。"
        ],
        "hl": [
          1
        ]
      },
      {
        "kind": "sql",
        "size": "s",
        "at": 2,
        "code": "-- 各州已完成订单数（没填州的顾客单独一行）\nSELECT COALESCE(NULLIF(c.state, ''), '未填写') AS state,\n       COUNT(*) AS completed_orders\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nWHERE o.status = 'completed'\nGROUP BY 1\nORDER BY completed_orders DESC, state"
      }
    ]
  },
  "practice": {
    "task": "收集查询、补齐 10 条、改名、写两行注释，在 SQL 练习台里把全部重新运行一遍；再发 ① 请它扮新同事挑注释。",
    "checks": [
      {
        "id": "ten",
        "text": "library 里有 10 条查询，都能重新运行"
      },
      {
        "id": "rule",
        "text": "每条注释写了用途和口径，不只是“查询订单”"
      },
      {
        "id": "names",
        "text": "文件名按序号加用途，看得出讲什么"
      },
      {
        "id": "rerun",
        "text": "改过的文件重新运行，结果和以前一致"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 10「整理成查询库」。请假装你是新同事，只读 library 文件夹里每个文件开头的注释，告诉我哪一条看不懂、看不出口径。只指出来，不要替我改。\n（把每个文件的注释贴在这里）"
      ]
    ],
    "answerLabel": "整理好的目录",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "caption": "查询库目录",
        "head": [
          "文件",
          "回答什么",
          "口径",
          "行数"
        ],
        "rows": [
          [
            "01_row_counts.sql",
            "每张表有多少行",
            "所有行，不筛选",
            "6"
          ],
          [
            "02_order_status.sql",
            "每种订单状态的订单数和占比",
            "全部订单",
            "3"
          ],
          [
            "03_orders_per_month.sql",
            "每月订单数和下单顾客数",
            "所有状态；顾客不重复计数",
            "12"
          ],
          [
            "04_gaps_and_duplicates.sql",
            "缺失与重复清单",
            "六张表逐项检查",
            "7"
          ],
          [
            "05_bedding_completed.sql",
            "Bedding 的已完成订单和销售额",
            "只算 completed",
            "1"
          ],
          [
            "06_sales_by_category.sql",
            "各品类销售额和占比",
            "只算 completed；分母是全部品类",
            "5"
          ],
          [
            "07_orders_by_channel.sql",
            "各渠道的已完成订单数",
            "只算 completed；customers 连 orders",
            "4"
          ],
          [
            "08_sales_by_category_cte.sql",
            "同 06，用 WITH 写",
            "结果与 06 逐行一致",
            "5"
          ],
          [
            "09_orders_by_state.sql",
            "各州的已完成订单数",
            "只算 completed；没填州单独一行",
            "6"
          ],
          [
            "10_top_products.sql",
            "净销售额最高的 5 个商品",
            "只算 completed",
            "5"
          ]
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "十个文件，每个看得懂",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "caption": "查询库目录",
        "head": [
          "文件",
          "回答什么",
          "口径",
          "行数"
        ],
        "rows": [
          [
            "01_row_counts.sql",
            "每张表有多少行",
            "所有行，不筛选",
            "6"
          ],
          [
            "02_order_status.sql",
            "每种订单状态的订单数和占比",
            "全部订单",
            "3"
          ],
          [
            "03_orders_per_month.sql",
            "每月订单数和下单顾客数",
            "所有状态；顾客不重复计数",
            "12"
          ],
          [
            "04_gaps_and_duplicates.sql",
            "缺失与重复清单",
            "六张表逐项检查",
            "7"
          ],
          [
            "05_bedding_completed.sql",
            "Bedding 的已完成订单和销售额",
            "只算 completed",
            "1"
          ],
          [
            "06_sales_by_category.sql",
            "各品类销售额和占比",
            "只算 completed；分母是全部品类",
            "5"
          ],
          [
            "07_orders_by_channel.sql",
            "各渠道的已完成订单数",
            "只算 completed；customers 连 orders",
            "4"
          ],
          [
            "08_sales_by_category_cte.sql",
            "同 06，用 WITH 写",
            "结果与 06 逐行一致",
            "5"
          ],
          [
            "09_orders_by_state.sql",
            "各州的已完成订单数",
            "只算 completed；没填州单独一行",
            "6"
          ],
          [
            "10_top_products.sql",
            "净销售额最高的 5 个商品",
            "只算 completed",
            "5"
          ]
        ]
      }
    ]
  },
  "transfer": "再练一次：给你的查询库写一页说明文件（README.md），讲清每个文件的先后顺序。"
};

export const slides = buildSlides(spec);
