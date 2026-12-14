import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 8). */

const spec: Spec = {
  "welcome": {
    "title": "连接两张表",
    "lead": "渠道写在顾客表，订单状态写在订单表。用一个共同的列，把它们配起来。",
    "outcome": "每个渠道的已完成订单，合计对得上",
    "show": [
      {
        "kind": "table",
        "size": "l",
        "mono": true,
        "caption": "各渠道的已完成订单",
        "head": [
          "channel",
          "completed_orders"
        ],
        "rows": [
          [
            "email",
            "84"
          ],
          [
            "organic_search",
            "37"
          ],
          [
            "referral",
            "34"
          ],
          [
            "paid_social",
            "13"
          ]
        ],
        "hl": [
          0
        ]
      },
      {
        "kind": "note",
        "text": "84 + 37 + 34 + 13 = 168"
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "按一个共同的列，把行配成对",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "orders",
              "order_id、customer_id、status …"
            ],
            [
              "customers",
              "customer_id、channel …"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "at": 1,
          "label": "配起来以后",
          "lines": [
            "一张订单 → 找到它的顾客 → 知道从哪个渠道来"
          ]
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "每次 JOIN 之后，数一数行数对不对"
        }
      ]
    },
    {
      "id": "on",
      "eyebrow": "讲解",
      "title": "ON 后面：顾客编号对顾客编号",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "m",
          "code": "-- 口径：已完成订单；用 customers 告诉我们这张订单的顾客从哪个渠道来\nSELECT c.channel, COUNT(*) AS completed_orders\nFROM orders o\nJOIN customers c ON ____ = ____\nWHERE o.status = 'completed'\nGROUP BY ____\nORDER BY completed_orders DESC, c.channel"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "items": [
            [
              "o.customer_id = c.customer_id",
              "同一种东西，对得上"
            ],
            [
              "o.order_id = c.customer_id",
              "两种东西，结果是空的"
            ]
          ],
          "marks": [
            "ok",
            "no"
          ],
          "at": 0
        },
        {
          "kind": "note",
          "at": 2,
          "text": "GROUP BY c.channel：四个渠道，四行"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "要是多连一张 order_items，四个渠道的订单数加起来会怎样？",
      "If you also join order_items, what happens to the total across the four channels?"
    ],
    "options": [
      [
        "不变，还是 168",
        "It stays at 168",
        "wrong:same"
      ],
      [
        "比 168 大：一张订单按商品数被数了几次",
        "It goes above 168: an order is counted once per product",
        "correct"
      ],
      [
        "比 168 小",
        "It drops below 168",
        "wrong:smaller"
      ]
    ],
    "rightNote": "一对多会重复计数",
    "retryNote": "想一想：一张订单在明细表里有几行？",
    "side": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "订单 O2001",
        "head": [
          "表",
          "行数"
        ],
        "rows": [
          [
            "orders",
            "1"
          ],
          [
            "order_items",
            "3"
          ]
        ]
      }
    ]
  },
  "demo": {
    "title": "运行查询，再核对合计",
    "ask": "我在做 Day 8「连接两张表」。我补好了 JOIN 的条件，在 SQL 练习台里运行了 join_channel.sql，又运行了这一句做核对：SELECT COUNT(*) FROM orders WHERE status = 'completed'。两个结果都原样贴在下面，请帮我对一对，不要替我改。\n（把两个结果贴在这里）",
    "marks": [
      "SELECT COUNT(*) FROM orders WHERE status = 'completed'"
    ],
    "result": [
      {
        "kind": "table",
        "size": "l",
        "mono": true,
        "caption": "各渠道的已完成订单",
        "head": [
          "channel",
          "completed_orders"
        ],
        "rows": [
          [
            "email",
            "84"
          ],
          [
            "organic_search",
            "37"
          ],
          [
            "referral",
            "34"
          ],
          [
            "paid_social",
            "13"
          ]
        ],
        "hl": [
          0
        ]
      },
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "核对那一句",
        "head": [
          "COUNT(*)"
        ],
        "rows": [
          [
            "168"
          ]
        ],
        "hl": [
          0
        ]
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "在 SQL 练习台的“课程模板”里点 join_channel.sql（今天的起始文件），补好连接条件，点“运行”（自动保存），结果连同 ① 发给 AI 核对；再多连一张 order_items 试一次，看合计怎么变，然后改回来。",
    "panels": [{"label": "打开起始文件 join_channel.sql", "title": "SQL 练习台 · join_channel.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=join_channel"}],
    "checks": [
      {
        "id": "four",
        "text": "得到四行，每个渠道一行"
      },
      {
        "id": "total",
        "text": "四个订单数加起来等于 168"
      },
      {
        "id": "no-items",
        "text": "最终版本没有连 order_items"
      },
      {
        "id": "sentence",
        "text": "写了一句：哪个渠道最多、多少张、占多少"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 8「连接两张表」。我补好了 JOIN 的条件，在 SQL 练习台里运行了 join_channel.sql，又运行了这一句做核对：SELECT COUNT(*) FROM orders WHERE status = 'completed'。两个结果都原样贴在下面，请帮我对一对，不要替我改。\n（把两个结果贴在这里）"
      ]
    ],
    "answerLabel": "各渠道的结果",
    "answer": [
      {
        "kind": "table",
        "size": "l",
        "mono": true,
        "caption": "各渠道的已完成订单",
        "head": [
          "channel",
          "completed_orders"
        ],
        "rows": [
          [
            "email",
            "84"
          ],
          [
            "organic_search",
            "37"
          ],
          [
            "referral",
            "34"
          ],
          [
            "paid_social",
            "13"
          ]
        ],
        "hl": [
          0
        ]
      },
      {
        "kind": "note",
        "text": "84 + 37 + 34 + 13 = 168，等于全年已完成订单数"
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "四个渠道，加起来是 168",
    "left": [
      {
        "kind": "table",
        "size": "l",
        "mono": true,
        "caption": "各渠道的已完成订单",
        "head": [
          "channel",
          "completed_orders"
        ],
        "rows": [
          [
            "email",
            "84"
          ],
          [
            "organic_search",
            "37"
          ],
          [
            "referral",
            "34"
          ],
          [
            "paid_social",
            "13"
          ]
        ],
        "hl": [
          0
        ]
      }
    ],
    "right": [
      {
        "kind": "big",
        "at": 1,
        "small": "核对：orders 里已完成订单",
        "text": "168",
        "hi": "张"
      },
      {
        "kind": "note",
        "at": 2,
        "text": "email 最多，84 张，占 84 ÷ 168"
      }
    ]
  },
  "transfer": "再练一次：改成各州（state）的已完成订单数，注意没填州的顾客怎么办。"
};

export const slides = buildSlides(spec);
