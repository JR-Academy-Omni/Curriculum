import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 15). */

const spec: Spec = {
  "welcome": {
    "title": "客单价与｜复购率口径页",
    "lead": "复购率是最容易“口径一变数字就变”的指标。写出口径，再亲手换一次。",
    "outcome": "各渠道复购率 + 一页口径说明",
    "show": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "口径一：只算 completed",
        "head": [
          "channel",
          "customers",
          "repeat",
          "repeat_rate_pct"
        ],
        "rows": [
          [
            "referral",
            "6",
            "6",
            "100"
          ],
          [
            "email",
            "10",
            "9",
            "90"
          ],
          [
            "organic_search",
            "11",
            "9",
            "81.8"
          ],
          [
            "paid_social",
            "7",
            "4",
            "57.1"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "按顾客算，用 CASE WHEN 数人",
      "left": [
        {
          "kind": "doc",
          "label": "今天的新词",
          "lines": [
            "CASE WHEN：给每一行按条件贴标签",
            "订单数 ≥ 2 记 1，否则记 0；加起来就是复购人数",
            "按顾客数：同一位顾客只数一次"
          ],
          "hl": [
            1
          ]
        }
      ],
      "right": [
        {
          "kind": "big",
          "at": 2,
          "small": "复购率",
          "text": "2 张及以上的顾客 ÷",
          "hi": "至少 1 张的顾客"
        }
      ]
    },
    {
      "id": "blanks",
      "eyebrow": "讲解",
      "title": "补两个空，再换个口径跑一次",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "s",
          "code": "-- 复购率：下过至少一张完成订单的顾客里，有两张或以上完成订单的比例\nWITH per_customer AS (\n  SELECT customer_id, COUNT(*) AS completed_orders\n  FROM orders WHERE status = 'completed'\n  GROUP BY customer_id\n)\nSELECT c.channel,\n       COUNT(*) AS customers,\n       SUM(CASE WHEN p.completed_orders >= ____ THEN 1 ELSE 0 END) AS repeat_customers,\n       ROUND(100.0 * ____ / COUNT(*), 1) AS repeat_rate_pct\nFROM per_customer p\nJOIN customers c ON c.customer_id = p.customer_id\nGROUP BY c.channel\nORDER BY repeat_rate_pct DESC, c.channel"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "items": [
            [
              "第一个空",
              "2"
            ],
            [
              "第二个空",
              "复购顾客数那个 SUM"
            ]
          ]
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 1,
          "text": "换口径：WHERE status IN ('completed', 'refunded')"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "复购率的分母，应该数什么？",
      "What does the denominator of the repeat rate count?"
    ],
    "options": [
      [
        "已完成订单的张数",
        "Completed orders",
        "wrong:orders"
      ],
      [
        "至少有 1 张已完成订单的顾客，每人数一次",
        "Customers with at least one completed order, once each",
        "correct"
      ],
      [
        "顾客表里的所有人",
        "Everyone in the customers table",
        "wrong:all"
      ]
    ],
    "rightNote": "买过的人里，有多少回来了",
    "retryNote": "想一想：复购问的是人，还是订单？",
    "side": [
      {
        "kind": "doc",
        "label": "一位老顾客",
        "lines": [
          "下了 5 张已完成订单",
          "按订单数：被数 5 次",
          "按顾客数：只数 1 次"
        ],
        "hl": [
          2
        ]
      }
    ]
  },
  "demo": {
    "title": "两个口径，各跑一次",
    "ask": "我在做 Day 15「客单价与复购率口径页」。我补好了空，在 SQL 练习台里运行了 12_repeat_rate.sql；又把 WHERE 改成 status IN ('completed', 'refunded') 运行一次，两次结果并排贴在下面。不要替我写口径页。\n（把两次结果贴在这里）",
    "marks": [
      "把 WHERE 改成 status IN ('completed', 'refunded') 运行一次"
    ],
    "result": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "口径一：只算 completed",
        "head": [
          "channel",
          "customers",
          "repeat",
          "repeat_rate_pct"
        ],
        "rows": [
          [
            "referral",
            "6",
            "6",
            "100"
          ],
          [
            "email",
            "10",
            "9",
            "90"
          ],
          [
            "organic_search",
            "11",
            "9",
            "81.8"
          ],
          [
            "paid_social",
            "7",
            "4",
            "57.1"
          ]
        ]
      },
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "口径二：refunded 也算“买过”",
        "head": [
          "channel",
          "customers",
          "repeat",
          "repeat_rate_pct"
        ],
        "rows": [
          [
            "email",
            "10",
            "10",
            "100"
          ],
          [
            "referral",
            "6",
            "6",
            "100"
          ],
          [
            "organic_search",
            "12",
            "9",
            "75"
          ],
          [
            "paid_social",
            "8",
            "4",
            "50"
          ]
        ],
        "at": 2,
        "hl": [
          0,
          2,
          3
        ]
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "先写定义；在 SQL 练习台的“课程模板”里点 12_repeat_rate.sql（今天的起始文件），补好空，用两个口径各跑一次（自动保存），结果连同 ① 发给 AI；写口径页：定义、两组数字、你的选择和理由。",
    "panels": [{"label": "打开起始文件 12_repeat_rate.sql", "title": "SQL 练习台 · 12_repeat_rate.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=12_repeat_rate"}],
    "checks": [
      {
        "id": "per-customer",
        "text": "复购率按顾客算，分母是至少 1 张已完成订单的顾客"
      },
      {
        "id": "define",
        "text": "口径页第一句写了“至少 2 张已完成订单”"
      },
      {
        "id": "compare",
        "text": "有两个口径的数字对比，并写明选哪个和理由"
      },
      {
        "id": "sample",
        "text": "每个比例旁边写了顾客数"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 15「客单价与复购率口径页」。我补好了空，在 SQL 练习台里运行了 12_repeat_rate.sql；又把 WHERE 改成 status IN ('completed', 'refunded') 运行一次，两次结果并排贴在下面。不要替我写口径页。\n（把两次结果贴在这里）"
      ]
    ],
    "answerLabel": "两个口径的结果",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "口径一：只算 completed",
        "head": [
          "channel",
          "customers",
          "repeat",
          "repeat_rate_pct"
        ],
        "rows": [
          [
            "referral",
            "6",
            "6",
            "100"
          ],
          [
            "email",
            "10",
            "9",
            "90"
          ],
          [
            "organic_search",
            "11",
            "9",
            "81.8"
          ],
          [
            "paid_social",
            "7",
            "4",
            "57.1"
          ]
        ]
      },
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "口径二：refunded 也算“买过”",
        "head": [
          "channel",
          "customers",
          "repeat",
          "repeat_rate_pct"
        ],
        "rows": [
          [
            "email",
            "10",
            "10",
            "100"
          ],
          [
            "referral",
            "6",
            "6",
            "100"
          ],
          [
            "organic_search",
            "12",
            "9",
            "75"
          ],
          [
            "paid_social",
            "8",
            "4",
            "50"
          ]
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "选一个口径，写清理由",
    "left": [
      {
        "kind": "table",
        "size": "m",
        "mono": true,
        "caption": "口径一：只算 completed",
        "head": [
          "channel",
          "customers",
          "repeat",
          "repeat_rate_pct"
        ],
        "rows": [
          [
            "referral",
            "6",
            "6",
            "100"
          ],
          [
            "email",
            "10",
            "9",
            "90"
          ],
          [
            "organic_search",
            "11",
            "9",
            "81.8"
          ],
          [
            "paid_social",
            "7",
            "4",
            "57.1"
          ]
        ]
      },
      {
        "kind": "doc",
        "at": 0,
        "label": "我的选择",
        "lines": [
          "选口径一：退款订单不是真正完成的购买。"
        ]
      }
    ],
    "right": [
      {
        "kind": "cards",
        "at": 1,
        "items": [
          [
            "referral",
            "6 位顾客"
          ],
          [
            "paid_social",
            "7 位顾客"
          ]
        ]
      },
      {
        "kind": "note",
        "tone": "warn",
        "at": 2,
        "text": "几位顾客的比例，换一位顾客就会明显变化"
      }
    ]
  },
  "transfer": "再练一次：把“复购”改成“90 天内第二次下单”，说说数字会怎么变。"
};

export const slides = buildSlides(spec);
