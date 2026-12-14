import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 1). */

const spec: Spec = {
  "welcome": {
    "title": "画一页数据地图",
    "lead": "一家线上家居店一年的订单，六个文件。先说清每张表的一行是什么，再把它们连起来。",
    "outcome": "一页数据地图：六张表、主键和连线",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "head": [
          "表",
          "一行是什么",
          "认出一行的列"
        ],
        "rows": [
          [
            "customers",
            "一位顾客",
            "customer_id"
          ],
          [
            "products",
            "一个商品",
            "product_id"
          ],
          [
            "orders",
            "一张订单",
            "order_id"
          ],
          [
            "order_items",
            "订单里的一个商品",
            "order_id + product_id"
          ],
          [
            "finance_monthly",
            "财务月报里的一个月",
            "month"
          ],
          [
            "dashboard_sales",
            "看板导出表的一行",
            "order_id + product_id"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "每张表，先写“一行是什么”",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "orders 一行",
              "一张订单，共 190 行"
            ],
            [
              "order_items 一行",
              "订单里的一个商品，共 337 行"
            ]
          ]
        },
        {
          "kind": "note",
          "tone": "warn",
          "text": "两层搞混，订单数会算大",
          "at": 3
        }
      ],
      "right": [
        {
          "kind": "table",
          "size": "m",
          "mono": true,
          "caption": "订单 O2001 在两张表里",
          "head": [
            "表",
            "order_id",
            "product_id"
          ],
          "rows": [
            [
              "orders",
              "O2001",
              "—"
            ],
            [
              "order_items",
              "O2001",
              "P05"
            ],
            [
              "order_items",
              "O2001",
              "P08"
            ],
            [
              "order_items",
              "O2001",
              "P01"
            ]
          ],
          "hl": [
            0
          ],
          "at": 2
        }
      ]
    },
    {
      "id": "keys",
      "eyebrow": "讲解",
      "title": "认出一行的列，和表之间的连线",
      "left": [
        {
          "kind": "table",
          "size": "m",
          "head": [
            "表",
            "认出一行的列"
          ],
          "rows": [
            [
              "customers",
              "customer_id"
            ],
            [
              "orders",
              "order_id"
            ],
            [
              "order_items",
              "order_id + product_id"
            ],
            [
              "products",
              "product_id"
            ]
          ],
          "hl": [
            2
          ],
          "at": 0
        }
      ],
      "right": [
        {
          "kind": "cards",
          "at": 2,
          "items": [
            [
              "customers → orders",
              "用 customer_id 连"
            ],
            [
              "orders → order_items",
              "用 order_id 连"
            ],
            [
              "products → order_items",
              "用 product_id 连"
            ]
          ]
        }
      ]
    }
  ],
  "check": {
    "question": [
      "想知道这一年有多少张订单，该数哪个？",
      "You want the number of orders this year. What do you count?"
    ],
    "options": [
      [
        "order_items 的行数：337",
        "The rows of order_items: 337",
        "wrong:items"
      ],
      [
        "orders 里 order_id 的不重复个数：190",
        "Distinct order_id values in orders: 190",
        "correct"
      ],
      [
        "dashboard_sales 的行数：351",
        "The rows of dashboard_sales: 351",
        "wrong:dashboard"
      ]
    ],
    "rightNote": "订单数 = 不重复的 order_id",
    "retryNote": "想一想：一张订单买了三件东西，明细里有几行？",
    "side": [
      {
        "kind": "table",
        "size": "m",
        "head": [
          "表",
          "一行是什么",
          "行数"
        ],
        "rows": [
          [
            "orders",
            "一张订单",
            "190"
          ],
          [
            "order_items",
            "订单里的一个商品",
            "337"
          ],
          [
            "dashboard_sales",
            "导出表的一行",
            "351"
          ]
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 把列名列出来",
    "ask": "我在做 Day 1「画一页数据地图」。请把这六个 CSV 文件的列名分别列给我，只列第一行写着的列，不要加别的。地图我自己画，你不要替我画。",
    "marks": [
      "只列第一行写着的列，不要加别的",
      "地图我自己画"
    ],
    "result": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "head": [
          "文件",
          "列名"
        ],
        "rows": [
          [
            "customers",
            "customer_id, signup_date, state, channel"
          ],
          [
            "products",
            "product_id, name, category, unit_price, unit_cost"
          ],
          [
            "orders",
            "order_id, customer_id, order_date, status, discount_code"
          ],
          [
            "order_items",
            "order_id, product_id, quantity, unit_price"
          ],
          [
            "finance_monthly",
            "month, net_revenue"
          ],
          [
            "dashboard_sales",
            "order_id, order_date, status, product_id, quantity, unit_price"
          ]
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 3,
        "text": "文件里没有的列，比如“退款原因”，不画上去"
      }
    ]
  },
  "practice": {
    "task": "把 ① 发给 AI，拿到列名后自己画地图（文字画也行），再对照下面四条。",
    "checks": [
      {
        "id": "rows",
        "text": "六张表各写了“一行是什么”，订单和订单明细说法不一样",
        "how": "看你写的六句话：orders 写“一张订单”，order_items 写“订单里的一个商品”，才算过"
      },
      {
        "id": "keys",
        "text": "每张表写了认出一行的列，order_items 是两列一起",
        "how": "看 order_items.csv 里 O2001 的 3 行：order_items 和 dashboard_sales 写 order_id + product_id，另外四张各写一列，才算过"
      },
      {
        "id": "lines",
        "text": "每条连线两端的列名，在两张表里都真的存在",
        "how": "对照 AI 列出的列名（点右边的参考）：每条线两端的列在两张表里都找得到，才算过"
      },
      {
        "id": "extra",
        "text": "finance_monthly 和 dashboard_sales 写明了从哪来",
        "how": "看参考里“另外两张表从哪来”：一个写“财务月报”，一个写“订单和明细拍平后的导出”，才算过"
      }
    ],
    "panels": [
      {
        "label": "看参考：AI 列出的列名",
        "title": "参考：AI 列出的列名和一条连线",
        "blocks": [
          {
            "kind": "text",
            "title": "AI 应该列出这些",
            "lines": [
              "请 AI 只列每个文件第一行写着的列，拿到的应该和下面一模一样。多出来的列（比如“退款原因”）不要画上图。"
            ]
          },
          {
            "kind": "table",
            "size": "s",
            "mono": true,
            "head": [
              "文件",
              "第一行的列名"
            ],
            "rows": [
              [
                "customers.csv",
                "customer_id, signup_date, state, channel"
              ],
              [
                "products.csv",
                "product_id, name, category, unit_price, unit_cost"
              ],
              [
                "orders.csv",
                "order_id, customer_id, order_date, status, discount_code"
              ],
              [
                "order_items.csv",
                "order_id, product_id, quantity, unit_price"
              ],
              [
                "finance_monthly.csv",
                "month, net_revenue"
              ],
              [
                "dashboard_sales.csv",
                "order_id, order_date, status, product_id, quantity, unit_price"
              ]
            ]
          },
          {
            "kind": "text",
            "title": "一条连线怎么核对：customers.customer_id → orders.customer_id",
            "lines": [
              "customers.csv 的第一行有 customer_id，orders.csv 的第一行也有 customer_id，两头都在，这条线成立。",
              "另外两条线（订单连明细、明细连商品）照这样各核对一次。"
            ]
          },
          {
            "kind": "text",
            "title": "另外两张表从哪来",
            "lines": [
              "finance_monthly.csv：财务单独记的月报，一行是一个月，只有 month 和 net_revenue（净销售额，只算 completed 订单）。",
              "dashboard_sales.csv：周会看板读的导出表，把订单和订单明细拍平成一张表，一行是一张订单里的一个商品。"
            ]
          }
        ]
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 1「画一页数据地图」。请把这六个 CSV 文件的列名分别列给我，只列第一行写着的列，不要加别的。地图我自己画，你不要替我画。"
      ]
    ],
    "side": [
      {
        "kind": "chips",
        "items": [
          "顾客 → 订单 → 订单明细 → 商品"
        ],
        "tone": "mint"
      }
    ],
    "answerLabel": "做好的数据地图",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "head": [
          "表",
          "一行是什么",
          "认出一行的列"
        ],
        "rows": [
          [
            "customers",
            "一位顾客",
            "customer_id"
          ],
          [
            "products",
            "一个商品",
            "product_id"
          ],
          [
            "orders",
            "一张订单",
            "order_id"
          ],
          [
            "order_items",
            "订单里的一个商品",
            "order_id + product_id"
          ],
          [
            "finance_monthly",
            "财务单独记的月报，一行是一个月",
            "month"
          ],
          [
            "dashboard_sales",
            "订单和明细拍平后的导出，一行是订单里的一个商品",
            "order_id + product_id"
          ]
        ]
      },
      {
        "kind": "chips",
        "tone": "mint",
        "items": [
          "customer_id 连顾客和订单",
          "order_id 连订单和明细",
          "product_id 连商品和明细"
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "另外两张表：另一份汇总，另一份导出",
    "left": [
      {
        "kind": "cards",
        "items": [
          [
            "finance_monthly",
            "财务月报，一行是一个月：month、net_revenue"
          ],
          [
            "dashboard_sales",
            "订单和明细拍平后的导出，351 行"
          ]
        ],
        "marks": [
          "",
          ""
        ]
      }
    ],
    "right": [
      {
        "kind": "note",
        "tone": "sun",
        "at": 1,
        "text": "351 比明细的 337 多 14 行，Day 2 起再查"
      },
      {
        "kind": "doc",
        "at": 2,
        "label": "存下来",
        "lines": [
          "这页地图写上日期，存好",
          "后面每个数字，都追回“一行是什么”"
        ]
      }
    ]
  },
  "transfer": "再练一次：换成一家咖啡店的数据（顾客、订单、饮品），照同样的办法画一页地图。"
};

export const slides = buildSlides(spec);
