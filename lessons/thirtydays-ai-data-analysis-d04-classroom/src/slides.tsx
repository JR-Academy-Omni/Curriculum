import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 4). */

const spec: Spec = {
  "welcome": {
    "title": "找缺失和重复",
    "lead": "六张表挨个查：哪一列没填、哪一列重复、哪一列的值不合理。只数，不改。",
    "outcome": "一份六张表的缺失与重复清单",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "caption": "缺失与重复清单",
        "head": [
          "表",
          "字段",
          "问题",
          "数量"
        ],
        "rows": [
          [
            "customers",
            "state",
            "没填",
            "3"
          ],
          [
            "orders",
            "discount_code",
            "空白（没用折扣码，不算缺失）",
            "155"
          ],
          [
            "orders",
            "customer_id",
            "找不到对应顾客",
            "0"
          ],
          [
            "order_items",
            "quantity",
            "数量不大于 0",
            "0"
          ],
          [
            "products",
            "unit_cost",
            "成本高于标价",
            "0"
          ]
        ],
        "warn": [
          0
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "没找到问题，不等于没有问题",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "哪一列可能没填",
              "customers.state"
            ],
            [
              "哪一列可能重复",
              "dashboard_sales 的订单加商品"
            ],
            [
              "哪一列的值可能不合理",
              "数量、成本、月份数"
            ]
          ]
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "discount_code 空白 = 没用折扣码，不算缺失"
        }
      ],
      "right": [
        {
          "kind": "sql",
          "size": "m",
          "code": "-- 有几位顾客没填所在的州\nSELECT COUNT(*) FROM customers\nWHERE state IS NULL OR state = ''",
          "at": 1
        },
        {
          "kind": "big",
          "at": 1,
          "small": "没填州的顾客",
          "text": "3",
          "hi": "位"
        }
      ]
    },
    {
      "id": "dupes",
      "eyebrow": "讲解",
      "title": "同一订单同一商品，只该出现一次",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "GROUP BY",
              "按 order_id 和 product_id 分组"
            ],
            [
              "HAVING COUNT(*) > 1",
              "只留出现不止一次的组"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "sql",
          "size": "m",
          "code": "-- 同一张订单里的同一个商品，出现了不止一次的组合有几个\nSELECT COUNT(*) FROM (\n  SELECT order_id, product_id FROM dashboard_sales\n  GROUP BY order_id, product_id\n  HAVING COUNT(*) > 1\n)",
          "at": 1
        },
        {
          "kind": "big",
          "at": 2,
          "small": "重复的组合",
          "text": "14",
          "hi": "个"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "订单表里 155 张订单的折扣码是空的。清单上怎么写？",
      "155 orders have an empty discount_code. What goes on the checklist?"
    ],
    "options": [
      [
        "算缺失，请 AI 补上折扣码",
        "Count it as missing and ask AI to fill it in",
        "wrong:missing"
      ],
      [
        "写明空白表示没用折扣码，不算缺失",
        "Note that blank means no code was used, so it is not missing",
        "correct"
      ],
      [
        "把这 155 张订单删掉",
        "Delete these 155 orders",
        "wrong:delete"
      ]
    ],
    "rightNote": "空白 = 没用折扣码，不用处理",
    "retryNote": "想一想：数据说明里，折扣码空白表示什么？",
    "side": [
      {
        "kind": "doc",
        "label": "数据说明里写着",
        "lines": [
          "discount_code：用了哪个折扣码；空白表示没用"
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 查漏表，不让它代查",
    "ask": "我在做 Day 4「找缺失和重复」。下面是我的检查清单。请只告诉我：六张表里有没有哪张漏查了。不要替我写查询，漏了的我自己补。\n（把你的清单贴在这里）",
    "marks": [
      "有没有哪张漏查了",
      "不要替我写查询"
    ],
    "label": "AI 的回复",
    "result": [
      {
        "kind": "doc",
        "lines": [
          "customers、orders、order_items、products、dashboard_sales 都查了。",
          "finance_monthly 没有检查。"
        ],
        "hl": [
          1
        ]
      },
      {
        "kind": "sql",
        "size": "s",
        "at": 2,
        "code": "-- 我自己补：财务月报是不是正好 12 个月\nSELECT COUNT(*) FROM finance_monthly"
      },
      {
        "kind": "note",
        "at": 2,
        "text": "结果 12，正好 12 个月，可以逐月对账"
      }
    ]
  },
  "practice": {
    "task": "六张表各查一项，每条存成 .sql 在 SQL 练习台里运行；整理成清单后，发 ① 请 AI 查漏表。",
    "checks": [
      {
        "id": "six",
        "text": "清单覆盖六张表，每条写明表名、字段、问题和数量"
      },
      {
        "id": "discount",
        "text": "折扣码空白写成“没用折扣码”，没有当成缺失"
      },
      {
        "id": "saved",
        "text": "每个数量都有一条保存的 .sql，能再算出来"
      },
      {
        "id": "advice",
        "text": "每条有一句处理建议，没问题的写“0 条”"
      }
    ],
    "copies": [
      [
        "① 连同清单发给 AI",
        "我在做 Day 4「找缺失和重复」。下面是我的检查清单。请只告诉我：六张表里有没有哪张漏查了。不要替我写查询，漏了的我自己补。\n（把你的清单贴在这里）"
      ]
    ],
    "answerLabel": "做好的清单",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "caption": "缺失与重复清单",
        "head": [
          "表",
          "字段",
          "问题",
          "数量"
        ],
        "rows": [
          [
            "customers",
            "state",
            "没填",
            "3"
          ],
          [
            "orders",
            "discount_code",
            "空白（没用折扣码，不算缺失）",
            "155"
          ],
          [
            "orders",
            "customer_id",
            "找不到对应顾客",
            "0"
          ],
          [
            "order_items",
            "quantity",
            "数量不大于 0",
            "0"
          ],
          [
            "products",
            "unit_cost",
            "成本高于标价",
            "0"
          ],
          [
            "finance_monthly",
            "month",
            "月份总数（应为 12）",
            "12"
          ],
          [
            "dashboard_sales",
            "order_id + product_id",
            "同一订单同一商品出现多次",
            "14"
          ]
        ],
        "warn": [
          0,
          6
        ]
      },
      {
        "kind": "doc",
        "label": "处理建议",
        "lines": [
          "customers.state：按州分析时，把“未填写”单独列一行",
          "dashboard_sales：14 个组合重复导出，Day 13 对账前先去重",
          "其余五条：0 条或正常，不用处理，清单上照样写查了什么"
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "七条检查，六张表都在",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "caption": "缺失与重复清单",
        "head": [
          "表",
          "字段",
          "问题",
          "数量"
        ],
        "rows": [
          [
            "customers",
            "state",
            "没填",
            "3"
          ],
          [
            "orders",
            "discount_code",
            "空白（没用折扣码，不算缺失）",
            "155"
          ],
          [
            "orders",
            "customer_id",
            "找不到对应顾客",
            "0"
          ],
          [
            "order_items",
            "quantity",
            "数量不大于 0",
            "0"
          ],
          [
            "products",
            "unit_cost",
            "成本高于标价",
            "0"
          ],
          [
            "finance_monthly",
            "month",
            "月份总数（应为 12）",
            "12"
          ],
          [
            "dashboard_sales",
            "order_id + product_id",
            "同一订单同一商品出现多次",
            "14"
          ]
        ],
        "warn": [
          0,
          6
        ]
      }
    ]
  },
  "transfer": "再练一次：拿一张你自己的 Excel 表，查一查哪一列有空格、哪一列的编号重复。"
};

export const slides = buildSlides(spec);
