import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 5). */

const spec: Spec = {
  "welcome": {
    "title": "列 5 个｜能回答的问题",
    "lead": "先分清“数据里有答案”和“数据里没有答案”。今天只写问题，不写查询。",
    "outcome": "5 个问题，每个写明表和列",
    "show": [
      {
        "kind": "cards",
        "items": [
          [
            "哪个品类卖得最多？",
            "能：products.category、order_items"
          ],
          [
            "哪个渠道的顾客更常回头买？",
            "能：customers.channel、orders"
          ],
          [
            "顾客为什么退款？",
            "现有数据不够：没有退款原因"
          ]
        ],
        "marks": [
          "ok",
          "ok",
          "no"
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "先写八个，再留五个",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "随手写 8 个",
              "以“多少、哪个、有没有”开头"
            ],
            [
              "留下 5 个",
              "优先留能让老板做决定的"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "at": 2,
          "label": "太大的问题，拆小",
          "title": "怎么让销售更好？",
          "lines": [
            "哪个品类卖得最多？",
            "哪个月份最好、哪个最差？",
            "哪个渠道的顾客更常回头买？"
          ]
        }
      ]
    },
    {
      "id": "map",
      "eyebrow": "讲解",
      "title": "每个问题，找到表和列",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "哪个品类卖得最多？",
              "products.category、order_items.quantity、order_items.unit_price"
            ]
          ],
          "marks": [
            "ok"
          ]
        },
        {
          "kind": "cards",
          "at": 1,
          "items": [
            [
              "顾客为什么退款？",
              "orders 只有 refunded 状态，没有退款原因"
            ]
          ],
          "marks": [
            "no"
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "写清缺什么：需要客服记录或退款表单"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "老板问：怎么让销售更好？你该怎么处理这个问题？",
      "The owner asks how to make sales better. What do you do with this question?"
    ],
    "options": [
      [
        "直接请 AI 给出建议",
        "Ask AI for advice straight away",
        "wrong:ask-ai"
      ],
      [
        "标成“现有数据不够”",
        "Mark it as data we do not have",
        "wrong:not-enough"
      ],
      [
        "拆成数据能回答的小问题：哪个品类、哪个月份、哪个渠道",
        "Split it into questions the data can answer: which category, which month, which channel",
        "correct"
      ]
    ],
    "rightNote": "大问题拆小，每个小问题都找得到列",
    "retryNote": "想一想：数据回答得了“怎么更好”吗？",
    "side": [
      {
        "kind": "chips",
        "tone": "sky",
        "items": [
          "products.category",
          "orders.order_date",
          "customers.channel"
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 挑刺，你来决定",
    "ask": "我在做 Day 5「列 5 个能回答的问题」。下面是我的 5 个问题和要用的表和列。请挑刺：哪个问题含糊，哪个其实不能用这份数据回答。只指出来，改不改我自己决定。\n（把你的问题贴在这里）",
    "marks": [
      "哪个问题含糊，哪个其实不能用这份数据回答",
      "改不改我自己决定"
    ],
    "label": "AI 的回复",
    "result": [
      {
        "kind": "doc",
        "lines": [
          "“哪个品类卖得最多”清楚，可以回答。",
          "“折扣有没有用”好像缺折扣码的数据。"
        ],
        "hl": [
          1
        ]
      },
      {
        "kind": "note",
        "at": 2,
        "text": "我回它：discount_code 在 orders 里有。不改问题，只加一句限制"
      }
    ]
  },
  "practice": {
    "where": "做法 · 写在 day-5-worksheet-zh.md，对着 Day 1 的数据地图找列；今天不用写查询",
    "task": "写 8 个问题，留 5 个。交一张 5 行的表：问题、能不能回答、用到的表和列；再写下 AI 每条意见你改不改。只交文字，不用附 CSV。",
    "panels": [
      {
        "label": "看一条怎么从问题找到列",
        "title": "从问题找到列：两条走一遍",
        "blocks": [
          {
            "kind": "text",
            "title": "能回答：每月有多少笔订单？",
            "lines": [
              "“每月”要日期：在 Day 1 的数据地图里找，orders 表有 order_date。",
              "“多少笔订单”要能数的编号：orders 表有 order_id。",
              "写成：每月有多少笔订单？｜能｜orders.order_date、orders.order_id"
            ]
          },
          {
            "kind": "text",
            "title": "答不了：顾客为什么不再回来买？",
            "lines": [
              "“为什么”要原因：十张表翻一遍，只有买了什么、什么时候买，没有一列记录顾客的想法。",
              "写成：顾客为什么不再回来买？｜现有数据不够｜缺顾客反馈、问卷或客服记录"
            ]
          },
          {
            "kind": "text",
            "title": "容易判错的：顾客为什么退款？",
            "lines": [
              "老师讲的那份小数据没有退款原因，所以答不了。练习用的完整数据多了 refunds 表，里面有 reason 这一列，这个问题就能回答了。",
              "所以先翻数据地图，再下判断。"
            ]
          },
          {
            "kind": "table",
            "size": "s",
            "caption": "练习数据里最常用的列",
            "head": [
              "表",
              "列"
            ],
            "rows": [
              [
                "orders",
                "order_id、customer_id、order_date、status、discount_code"
              ],
              [
                "order_items",
                "order_id、product_id、quantity、unit_price"
              ],
              [
                "products",
                "product_id、category、unit_price、unit_cost"
              ],
              [
                "customers",
                "customer_id、signup_date、state、channel"
              ],
              [
                "refunds",
                "order_id、refund_date、reason、refund_amount"
              ]
            ],
            "mono": false
          }
        ]
      },
      {
        "label": "打开 SQL 练习台查列名",
        "title": "SQL 练习台",
        "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1"
      }
    ],
    "checks": [
      {
        "id": "fields",
        "text": "5 个问题都写了具体的表和列"
      },
      {
        "id": "gap",
        "text": "至少 1 个标“现有数据不够”，说明缺什么"
      },
      {
        "id": "size",
        "text": "没有“怎么让销售更好”这种太大的问题"
      },
      {
        "id": "decide",
        "text": "AI 指出的每一条，都写了改或不改的理由"
      }
    ],
    "copies": [
      [
        "① 连同问题发给 AI",
        "我在做 Day 5「列 5 个能回答的问题」。下面是我的 5 个问题和要用的表和列。请挑刺：哪个问题含糊，哪个其实不能用这份数据回答。只指出来，改不改我自己决定。\n（把你的问题贴在这里）"
      ]
    ],
    "side": [
      {
        "kind": "table",
        "size": "s",
        "caption": "照这两行写",
        "head": [
          "问题",
          "能不能回答",
          "用到的表和列"
        ],
        "rows": [
          [
            "每月有多少笔订单？",
            "能",
            "orders.order_date、orders.order_id"
          ],
          [
            "顾客为什么不再回来买？",
            "现有数据不够",
            "缺顾客反馈或问卷"
          ]
        ],
        "warn": [
          1
        ]
      },
      {"kind": "note", "tone": "sun", "text": "练习用的完整数据比老师那份多了 refunds 表，里面有退款原因 reason。判断能不能答，先翻数据地图。"}
    ],
    "answerLabel": "做好的 5 个问题（练习数据）",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "caption": "5 个问题",
        "head": [
          "问题",
          "能不能回答",
          "用到的表和列"
        ],
        "rows": [
          [
            "每个月的净销售额是多少？",
            "能",
            "orders.order_date、orders.status、order_items.quantity、order_items.unit_price"
          ],
          [
            "哪个获客渠道的顾客更常回头买？",
            "能",
            "customers.channel、orders.customer_id、orders.status"
          ],
          [
            "用了折扣码的订单和没用的有什么不同？",
            "能，但有限制",
            "orders.discount_code、order_items.*、products.unit_cost"
          ],
          [
            "退款集中在哪些商品、什么原因？",
            "能",
            "refunds.reason、order_items.product_id、products.category"
          ],
          [
            "顾客为什么不再回来买？",
            "现有数据不够",
            "缺顾客反馈、问卷或客服记录"
          ]
        ],
        "warn": [
          4
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "五个问题，写清能不能答",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "caption": "5 个问题",
        "head": [
          "问题",
          "能不能回答",
          "用到的表和列"
        ],
        "rows": [
          [
            "每个月的净销售额是多少？",
            "能",
            "orders.order_date、orders.status、order_items.quantity、order_items.unit_price"
          ],
          [
            "哪个品类卖得最多？",
            "能",
            "products.category、order_items.quantity、order_items.unit_price"
          ],
          [
            "哪个获客渠道的顾客更常回头买？",
            "能",
            "customers.channel、orders.customer_id、orders.status"
          ],
          [
            "用了折扣码的订单和没用的有什么不同？",
            "能，但有限制",
            "orders.discount_code、order_items.*、products.unit_cost"
          ],
          [
            "顾客为什么退款？",
            "现有数据不够",
            "没有退款原因；需要客服记录或退款表单"
          ]
        ],
        "warn": [
          4
        ]
      }
    ]
  },
  "transfer": "再练一次：换成一家健身房的会员数据，列出 5 个能回答的问题。"
};

export const slides = buildSlides(spec);
