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
      "panels": [{"label": "14 个是怎么数出来的", "title": "查重复分三层，每层看一眼中间结果", "blocks": [{"kind": "table", "size": "s", "caption": "起点：看板导出表里的 6 行", "head": ["order_id", "product_id"], "rows": [["O064017", "P031"], ["O064017", "P083"], ["O101666", "P137"], ["O101666", "P137"], ["O101670", "P175"], ["O101670", "P175"]], "mono": true, "warn": [3, 5]}, {"kind": "text", "title": "第 1 层 · GROUP BY：同一订单的同一商品放一组，数每组几行", "lines": ["6 行变成 4 组。"]}, {"kind": "table", "size": "s", "caption": "", "head": ["order_id", "product_id", "times"], "rows": [["O064017", "P031", "1"], ["O064017", "P083", "1"], ["O101666", "P137", "2"], ["O101670", "P175", "2"]], "mono": true, "hl": [2, 3]}, {"kind": "text", "title": "第 2 层 · HAVING COUNT(*) > 1：只留出现不止一次的组", "lines": ["4 组剩下 2 组。"]}, {"kind": "table", "size": "s", "caption": "", "head": ["order_id", "product_id", "times"], "rows": [["O101666", "P137", "2"], ["O101670", "P175", "2"]], "mono": true}, {"kind": "text", "title": "第 3 层 · 外面再套一个 COUNT(*)：数剩下几组", "lines": ["答案是 2。放到整张表也是这三层：老师那份小数据剩 14 组，练习台里的完整数据剩 2014 组。"]}, {"kind": "text", "title": "在练习台里跑一遍", "lines": []}, {"kind": "shots", "items": [{"src": "images/dupes-01-groups.jpg", "title": "第 1 层：分组", "text": "每一行是一个“订单 + 商品”的组合，times 是它出现了几次。"}, {"src": "images/dupes-02-having.jpg", "title": "第 2 层：只留重复", "text": "多写一行 ① HAVING COUNT(*) > 1，剩下的 times 都是 2。② 显示共 2014 行。"}, {"src": "images/dupes-03-count.jpg", "title": "第 3 层：数有几组", "text": "把第 2 层放进括号，外面再数一次，直接得到 ① 2014。"}]}]}],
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
    "where": "做法 · 查询都在 SQL 练习台里写和运行，清单整理好再发给 AI",
    "task": "七张表各查一项，一项存一个 .sql。交一份清单：表、字段、问题、数量、处理建议。再发 ① 请 AI 查漏表。",
    "panels": [
      {
        "label": "打开 SQL 练习台（网页工具，不用安装）",
        "title": "SQL 练习台",
        "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1"
      },
      {
        "label": "看第一条查询怎么做（5 步）",
        "title": "第一条查询：新建、命名、运行、记下来",
        "blocks": [
          {
            "kind": "shots",
            "items": [
              {
                "src": "images/gap-01-new.jpg",
                "title": "新建",
                "text": "在 SQL 练习台左边点 ①“新建查询”。"
              },
              {
                "src": "images/gap-02-name.jpg",
                "title": "命名",
                "text": "在 ① 里写 gap_customers.sql，点 ②“保存”。名字写清楚查什么，过几天还认得出来。"
              },
              {
                "src": "images/gap-03-write.jpg",
                "title": "写查询",
                "text": "在 ① 写好查询：数一数州和邮编没填的顾客各有几位。点 ②“运行”。"
              },
              {
                "src": "images/gap-04-result.jpg",
                "title": "看结果，记进清单",
                "text": "① 得到 950 和 1454。马上记进清单：customers｜state｜没填｜950｜按州分析时单独列一行。"
              },
              {
                "src": "images/gap-05-save.jpg",
                "title": "存在哪里",
                "text": "① 查询自动存在你现在用的这个浏览器里。换电脑、清理浏览器之前，点 ②“下载这个文件”或 ③“下载全部”，拿到 .sql 文件。"
              }
            ]
          },
          {
            "kind": "text",
            "title": "可以复制的查询",
            "lines": [
              "后面每项检查都照这五步做，一项存一个文件。"
            ]
          },
          {
            "kind": "sql",
            "size": "s",
            "code": "-- 有多少位顾客没填州、没填邮编\nSELECT SUM(state IS NULL OR state = '') AS no_state,\n       SUM(postcode IS NULL OR postcode = '') AS no_postcode\nFROM customers;"
          }
        ]
      },
      {
        "label": "14 个是怎么数出来的",
        "title": "查重复分三层，每层看一眼中间结果",
        "blocks": [
          {
            "kind": "table",
            "size": "s",
            "caption": "起点：看板导出表里的 6 行",
            "head": [
              "order_id",
              "product_id"
            ],
            "rows": [
              [
                "O064017",
                "P031"
              ],
              [
                "O064017",
                "P083"
              ],
              [
                "O101666",
                "P137"
              ],
              [
                "O101666",
                "P137"
              ],
              [
                "O101670",
                "P175"
              ],
              [
                "O101670",
                "P175"
              ]
            ],
            "mono": true,
            "warn": [
              3,
              5
            ]
          },
          {
            "kind": "text",
            "title": "第 1 层 · GROUP BY：同一订单的同一商品放一组，数每组几行",
            "lines": [
              "6 行变成 4 组。"
            ]
          },
          {
            "kind": "table",
            "size": "s",
            "caption": "",
            "head": [
              "order_id",
              "product_id",
              "times"
            ],
            "rows": [
              [
                "O064017",
                "P031",
                "1"
              ],
              [
                "O064017",
                "P083",
                "1"
              ],
              [
                "O101666",
                "P137",
                "2"
              ],
              [
                "O101670",
                "P175",
                "2"
              ]
            ],
            "mono": true,
            "hl": [
              2,
              3
            ]
          },
          {
            "kind": "text",
            "title": "第 2 层 · HAVING COUNT(*) > 1：只留出现不止一次的组",
            "lines": [
              "4 组剩下 2 组。"
            ]
          },
          {
            "kind": "table",
            "size": "s",
            "caption": "",
            "head": [
              "order_id",
              "product_id",
              "times"
            ],
            "rows": [
              [
                "O101666",
                "P137",
                "2"
              ],
              [
                "O101670",
                "P175",
                "2"
              ]
            ],
            "mono": true
          },
          {
            "kind": "text",
            "title": "第 3 层 · 外面再套一个 COUNT(*)：数剩下几组",
            "lines": [
              "答案是 2。放到整张表也是这三层：老师那份小数据剩 14 组，练习台里的完整数据剩 2014 组。"
            ]
          },
          {
            "kind": "text",
            "title": "在练习台里跑一遍",
            "lines": []
          },
          {
            "kind": "shots",
            "items": [
              {
                "src": "images/dupes-01-groups.jpg",
                "title": "第 1 层：分组",
                "text": "每一行是一个“订单 + 商品”的组合，times 是它出现了几次。"
              },
              {
                "src": "images/dupes-02-having.jpg",
                "title": "第 2 层：只留重复",
                "text": "多写一行 ① HAVING COUNT(*) > 1，剩下的 times 都是 2。② 显示共 2014 行。"
              },
              {
                "src": "images/dupes-03-count.jpg",
                "title": "第 3 层：数有几组",
                "text": "把第 2 层放进括号，外面再数一次，直接得到 ① 2014。"
              }
            ]
          }
        ]
      }
    ],
    "checks": [
      {
        "id": "tables",
        "text": "清单覆盖七张表，每条写明表、字段、问题和数量",
        "how": "customers、orders、order_items、products、refunds、finance_monthly、dashboard_sales"
      },
      {
        "id": "discount",
        "text": "折扣码空白写成“没用折扣码”，没有当成缺失"
      },
      {
        "id": "saved",
        "text": "每个数量都有一条保存的 .sql，能再算出来",
        "how": "在“我的查询”里看得到"
      },
      {
        "id": "advice",
        "text": "每条有一句处理建议，没问题的写“0 条”"
      }
    ],
    "copies": [
      [
        "① 连同清单发给 AI",
        "我在做 Day 4「找缺失和重复」。下面是我的检查清单。请只告诉我：customers、orders、order_items、products、refunds、finance_monthly、dashboard_sales 这七张表里，有没有哪张漏查了。不要替我写查询，漏了的我自己补。\n（把你的清单贴在这里）"
      ]
    ],
    "side": [
      {
        "kind": "table",
        "size": "s",
        "caption": "清单第一行，照这个写",
        "head": [
          "表",
          "字段",
          "问题",
          "数量",
          "处理建议"
        ],
        "rows": [
          [
            "customers",
            "state",
            "没填",
            "950",
            "按州分析时单独列一行"
          ]
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "text": "老师讲解用的是一份小数据（6 张表、190 张订单）。练习台里是三年的完整数据（10 张表、111264 张订单）：做法一样，数字以你跑出来的为准。"
      }
    ],
    "answerLabel": "做好的清单（练习台数据）",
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
            "950"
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
            "refunds",
            "order_id",
            "对不上已退款订单",
            "0"
          ],
          [
            "finance_monthly",
            "month",
            "月份总数（应为 36）",
            "36"
          ],
          [
            "dashboard_sales",
            "order_id + product_id",
            "同一订单同一商品出现多次",
            "2014"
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
          "dashboard_sales：2014 组重复导出，Day 13 对账前先去重",
          "orders.discount_code 空白 87987 张：没用折扣码，不算缺失"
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
