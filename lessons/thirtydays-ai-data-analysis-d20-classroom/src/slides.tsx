import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 20). */

const spec: Spec = {
  "welcome": {
    "title": "写分析计划页",
    "lead": "问题：折扣码 SUMMER10 对订单有没有帮助？动手查之前，先写一页计划。",
    "outcome": "一页计划，六栏",
    "show": [
      {
        "kind": "chips",
        "tone": "sky",
        "items": [
          "问题",
          "用到的列",
          "步骤",
          "干扰因素",
          "什么会改变结论",
          "不能得出"
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "先把问题变成能检查的",
      "left": [
        {
          "kind": "doc",
          "label": "能检查的问题",
          "lines": [
            "用了折扣码的订单，和没用的订单，在哪几个数字上不一样？"
          ]
        },
        {
          "kind": "chips",
          "tone": "sun",
          "at": 0,
          "items": [
            "订单数",
            "每张订单的金额",
            "毛利"
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "at": 1,
          "label": "今天的新词",
          "lines": [
            "干扰因素：另一个也会让结果变化的东西，比如旺季",
            "对照条件：拿来比较的另一组，其他尽量相似"
          ]
        }
      ]
    },
    {
      "id": "plan",
      "eyebrow": "讲解",
      "title": "先查一步：两组人一样吗？",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "s",
          "code": "-- 11–12 月已完成订单：不同渠道的顾客用折扣码的比例\nSELECT c.channel,\n       COUNT(*) AS orders,\n       SUM(CASE WHEN o.discount_code IS NOT NULL THEN 1 ELSE 0 END) AS with_code,\n       ROUND(100.0 * SUM(CASE WHEN o.discount_code IS NOT NULL\n             THEN 1 ELSE 0 END) / COUNT(*), 1) AS with_code_pct\nFROM orders o\nJOIN customers c ON c.customer_id = o.customer_id\nWHERE o.status = 'completed'\n  AND o.order_date BETWEEN '2025-11-01' AND '2025-12-31'\nGROUP BY c.channel\nORDER BY with_code_pct DESC, c.channel"
        }
      ],
      "right": [
        {
          "kind": "table",
          "size": "m",
          "mono": true,
          "caption": "11–12 月已完成订单：各渠道用折扣码的比例",
          "head": [
            "channel",
            "orders",
            "with_code",
            "with_code_pct"
          ],
          "rows": [
            [
              "paid_social",
              "1",
              "1",
              "100"
            ],
            [
              "email",
              "21",
              "16",
              "76.2"
            ],
            [
              "referral",
              "8",
              "4",
              "50"
            ],
            [
              "organic_search",
              "14",
              "5",
              "35.7"
            ]
          ],
          "hl": [
            1,
            3
          ],
          "at": 1
        },
        {
          "kind": "note",
          "tone": "warn",
          "at": 2,
          "text": "两组顾客不是同一类人，直接比较会误导"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "下面哪一项该写进“不能得出”这一栏？",
      "Which belongs in the 'cannot conclude' column?"
    ],
    "options": [
      [
        "多少订单用了 SUMMER10",
        "How many orders used SUMMER10",
        "wrong:count"
      ],
      [
        "活动本身花了多少钱",
        "How much the campaign itself cost",
        "correct"
      ],
      [
        "各渠道用码的比例",
        "The share of orders using a code by channel",
        "wrong:channel"
      ]
    ],
    "rightNote": "数据里根本没有的，诚实写出来",
    "retryNote": "想一想：哪一项是这份数据里没有的？",
    "side": [
      {
        "kind": "chips",
        "tone": "mint",
        "items": [
          "orders",
          "order_items",
          "products",
          "customers"
        ]
      },
      {
        "kind": "note",
        "tone": "sky",
        "text": "这些表里有什么，回看 Day 1 的数据地图"
      }
    ]
  },
  "demo": {
    "title": "请 AI 检查计划",
    "ask": "我在做 Day 20「写分析计划页」。下面是我对“SUMMER10 有没有帮助”的计划。请检查：步骤里用到的列在数据里都找得到吗？“不能得出”那栏有没有漏掉重要的东西？只提问，不要替我写计划。\n（把你的计划贴在这里）",
    "marks": [
      "步骤里用到的列在数据里都找得到吗",
      "“不能得出”那栏有没有漏掉重要的东西"
    ],
    "label": "我写的计划",
    "result": [
      {
        "kind": "table",
        "size": "s",
        "caption": "分析计划：SUMMER10 有没有帮助",
        "head": [
          "栏目",
          "内容"
        ],
        "rows": [
          [
            "步骤",
            "① 数两组订单（SUMMER10 26、没用码 18）② 按渠道看用码比例 ③ 对比两组每张订单的销售额和毛利，再对比 9–10 月"
          ],
          [
            "干扰因素",
            "11–12 月本来就是旺季；用码的顾客以邮件渠道为主；只有两个月"
          ],
          [
            "什么会改变结论",
            "同一渠道内部，用码和没用码的毛利差不多 → 差别主要来自顾客类型"
          ],
          [
            "不能得出",
            "活动本身花了多少钱；没拿到码的同类顾客会买多少；对下个季度的长期影响"
          ]
        ],
        "hl": [
          5
        ]
      }
    ]
  },
  "practice": {
    "task": "照六栏写计划：问题、列、步骤、干扰因素、什么会改变结论、不能得出；发 ① 请 AI 检查。",
    "checks": [
      {
        "id": "control",
        "text": "写明了对照条件：时期和只比较已完成订单"
      },
      {
        "id": "confound",
        "text": "至少两个干扰因素：旺季、用码的顾客本来就不同"
      },
      {
        "id": "cannot",
        "text": "有“不能得出”一栏，写了活动成本和对照组"
      },
      {
        "id": "specific",
        "text": "步骤写到了列名，不是“分析一下”"
      }
    ],
    "copies": [
      [
        "① 连同计划发给 AI",
        "我在做 Day 20「写分析计划页」。下面是我对“SUMMER10 有没有帮助”的计划。请检查：步骤里用到的列在数据里都找得到吗？“不能得出”那栏有没有漏掉重要的东西？只提问，不要替我写计划。\n（把你的计划贴在这里）"
      ]
    ],
    "answerLabel": "写好的计划",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "caption": "分析计划：SUMMER10 有没有帮助",
        "head": [
          "栏目",
          "内容"
        ],
        "rows": [
          [
            "问题",
            "11–12 月，用了 SUMMER10 的已完成订单，和没用折扣码的已完成订单，在订单金额、毛利上有什么不同？"
          ],
          [
            "用到的列",
            "orders.discount_code、status、order_date；order_items.quantity、unit_price；products.unit_cost；customers.channel"
          ],
          [
            "步骤",
            "① 数两组订单（SUMMER10 26、没用码 18）② 按渠道看用码比例 ③ 对比两组每张订单的销售额和毛利，再对比 9–10 月"
          ],
          [
            "干扰因素",
            "11–12 月本来就是旺季；用码的顾客以邮件渠道为主；只有两个月"
          ],
          [
            "什么会改变结论",
            "同一渠道内部，用码和没用码的毛利差不多 → 差别主要来自顾客类型"
          ],
          [
            "不能得出",
            "活动本身花了多少钱；没拿到码的同类顾客会买多少；对下个季度的长期影响"
          ]
        ],
        "hl": [
          5
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "六栏都在，最后一栏最诚实",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "caption": "分析计划：SUMMER10 有没有帮助",
        "head": [
          "栏目",
          "内容"
        ],
        "rows": [
          [
            "问题",
            "11–12 月，用了 SUMMER10 的已完成订单，和没用折扣码的已完成订单，在订单金额、毛利上有什么不同？"
          ],
          [
            "用到的列",
            "orders.discount_code、status、order_date；order_items.quantity、unit_price；products.unit_cost；customers.channel"
          ],
          [
            "步骤",
            "① 数两组订单（SUMMER10 26、没用码 18）② 按渠道看用码比例 ③ 对比两组每张订单的销售额和毛利，再对比 9–10 月"
          ],
          [
            "干扰因素",
            "11–12 月本来就是旺季；用码的顾客以邮件渠道为主；只有两个月"
          ],
          [
            "什么会改变结论",
            "同一渠道内部，用码和没用码的毛利差不多 → 差别主要来自顾客类型"
          ],
          [
            "不能得出",
            "活动本身花了多少钱；没拿到码的同类顾客会买多少；对下个季度的长期影响"
          ]
        ],
        "hl": [
          5
        ]
      }
    ]
  },
  "transfer": "再练一次：给“邮件发送是否让顾客回头购买”写一页分析计划。"
};

export const slides = buildSlides(spec);
