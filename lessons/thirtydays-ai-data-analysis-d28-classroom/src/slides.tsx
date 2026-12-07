import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 28). */

const spec: Spec = {
  "welcome": {
    "title": "整理｜可重跑分析包",
    "lead": "三个月后同事接手，你的分析要能原样重跑出同样的数字。",
    "outcome": "analysis-pack：数据、查询库、看板、备忘、README",
    "show": [
      {
        "kind": "chips",
        "tone": "mint",
        "items": [
          "data/",
          "library/",
          "dashboard.html",
          "memo.md",
          "README.md"
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "text": "照 README 一步步做，能重现看板上的数字"
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "一个文件夹，装齐所有东西",
      "wide": true,
      "left": [
        {
          "kind": "sql",
          "size": "s",
          "label": "analysis-pack 目录",
          "code": "analysis-pack/\n  README.md\n  memo.md\n  dashboard.html\n  data/\n    customers.csv  products.csv  orders.csv  order_items.csv\n    finance_monthly.csv  dashboard_sales.csv  run_sql.py\n  library/\n    01_row_counts.sql ... 10_top_products.sql\n    11_monthly_kpi.sql  12_repeat_rate.sql  13_margin_by_category.sql\n    14_memo_discount.sql  15_memo_baseline.sql\n    16_memo_given_away.sql  17_discount_by_channel.sql"
        }
      ],
      "right": [
        {
          "kind": "note",
          "tone": "warn",
          "at": 1,
          "text": "run_sql.py 要和六个 CSV 放在同一个文件夹"
        },
        {
          "kind": "cards",
          "at": 2,
          "items": [
            [
              "library/",
              "17 条查询"
            ],
            [
              "dashboard.html、memo.md",
              "看板和备忘"
            ]
          ]
        }
      ]
    },
    {
      "id": "readme",
      "eyebrow": "讲解",
      "title": "README：一步一个具体动作",
      "left": [
        {
          "kind": "doc",
          "label": "README：怎么重跑",
          "lines": [
            "1. 需要 Python 3；六个 CSV 和 run_sql.py 都在 data 里。",
            "2. 在 data 文件夹里运行：python3 run_sql.py ../library/11_monthly_kpi.sql",
            "3. 同样运行 12、13 号查询文件。",
            "4. 对照下表检查数字；一致就说明重跑成功。",
            "5. 用浏览器打开 dashboard.html，看三张图。"
          ],
          "hl": [
            1
          ]
        }
      ],
      "right": [
        {
          "kind": "table",
          "size": "s",
          "caption": "README 里的对照表",
          "head": [
            "看板上的数字",
            "来自哪个文件",
            "应该看到"
          ],
          "rows": [
            [
              "全年净销售额",
              "11_monthly_kpi.sql（12 个月相加）",
              "$24,346.40"
            ],
            [
              "已完成订单数",
              "11_monthly_kpi.sql（orders 一列相加）",
              "168"
            ],
            [
              "朋友推荐的复购率",
              "12_repeat_rate.sql",
              "100%"
            ],
            [
              "Decor 的毛利率",
              "13_margin_by_category.sql",
              "61.5%"
            ]
          ],
          "at": 2
        }
      ]
    }
  ],
  "check": {
    "question": [
      "README 的第二步，哪种写法最好？",
      "Which way of writing README step 2 is best?"
    ],
    "options": [
      [
        "在 data 文件夹里运行：python3 run_sql.py ../library/11_monthly_kpi.sql",
        "In the data folder, run: python3 run_sql.py ../library/11_monthly_kpi.sql",
        "correct"
      ],
      [
        "运行查询",
        "Run the queries",
        "wrong:vague"
      ],
      [
        "有问题来问我",
        "Ask me if stuck",
        "wrong:ask"
      ]
    ],
    "rightNote": "在哪、运行什么，写清楚",
    "retryNote": "想一想：哪种写法不用问你就能照做？",
    "side": [
      {
        "kind": "doc",
        "label": "新同事打开文件夹，想知道",
        "lines": [
          "需要装什么",
          "在哪个文件夹做",
          "运行哪个文件",
          "结果应该是多少"
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 假装新同事，照 README 做",
    "ask": "我在做 Day 28「整理可重跑分析包」。下面是 analysis-pack 的目录和 README。请你假装是新同事，只照 README 一步一步做，指出哪一步没说清、哪个文件名和目录对不上。只指出来，不要替我补。\n（把目录和 README 贴在这里）",
    "marks": [
      "只照 README 一步一步做，指出哪一步没说清"
    ],
    "label": "我写的 README",
    "result": [
      {
        "kind": "doc",
        "label": "README：怎么重跑",
        "lines": [
          "1. 需要 Python 3；六个 CSV 和 run_sql.py 都在 data 里。",
          "2. 在 data 文件夹里运行：python3 run_sql.py ../library/11_monthly_kpi.sql",
          "3. 同样运行 12、13 号查询文件。",
          "4. 对照下表检查数字；一致就说明重跑成功。",
          "5. 用浏览器打开 dashboard.html，看三张图。"
        ],
        "hl": [
          0
        ]
      }
    ]
  },
  "practice": {
    "task": "建好 analysis-pack，写 README 和对照表；自己照做一遍，再发 ① 请 AI 假装新同事照做。",
    "checks": [
      {
        "id": "steps",
        "text": "README 每一步是具体动作，写了命令"
      },
      {
        "id": "names",
        "text": "文件名和目录与 README 写的一致"
      },
      {
        "id": "map",
        "text": "有对照表：看板数字 → 查询文件 → 应该看到"
      },
      {
        "id": "rerun",
        "text": "按 README 一步步能重现看板数字"
      }
    ],
    "copies": [
      [
        "① 连同目录和 README 发给 AI",
        "我在做 Day 28「整理可重跑分析包」。下面是 analysis-pack 的目录和 README。请你假装是新同事，只照 README 一步一步做，指出哪一步没说清、哪个文件名和目录对不上。只指出来，不要替我补。\n（把目录和 README 贴在这里）"
      ]
    ],
    "answerLabel": "README 和对照表",
    "answer": [
      {
        "kind": "doc",
        "label": "README：怎么重跑",
        "lines": [
          "1. 需要 Python 3；六个 CSV 和 run_sql.py 都在 data 里。",
          "2. 在 data 文件夹里运行：python3 run_sql.py ../library/11_monthly_kpi.sql",
          "3. 同样运行 12、13 号查询文件。",
          "4. 对照下表检查数字；一致就说明重跑成功。",
          "5. 用浏览器打开 dashboard.html，看三张图。"
        ],
        "hl": [
          1
        ]
      },
      {
        "kind": "table",
        "size": "s",
        "caption": "README 里的对照表",
        "head": [
          "看板上的数字",
          "来自哪个文件",
          "应该看到"
        ],
        "rows": [
          [
            "全年净销售额",
            "11_monthly_kpi.sql（12 个月相加）",
            "$24,346.40"
          ],
          [
            "已完成订单数",
            "11_monthly_kpi.sql（orders 一列相加）",
            "168"
          ],
          [
            "朋友推荐的复购率",
            "12_repeat_rate.sql",
            "100%"
          ],
          [
            "Decor 的毛利率",
            "13_margin_by_category.sql",
            "61.5%"
          ]
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "照着做一遍，数字都对得上",
    "left": [
      {
        "kind": "table",
        "size": "m",
        "caption": "README 里的对照表",
        "head": [
          "看板上的数字",
          "来自哪个文件",
          "应该看到"
        ],
        "rows": [
          [
            "全年净销售额",
            "11_monthly_kpi.sql（12 个月相加）",
            "$24,346.40"
          ],
          [
            "已完成订单数",
            "11_monthly_kpi.sql（orders 一列相加）",
            "168"
          ],
          [
            "朋友推荐的复购率",
            "12_repeat_rate.sql",
            "100%"
          ],
          [
            "Decor 的毛利率",
            "13_margin_by_category.sql",
            "61.5%"
          ]
        ]
      }
    ]
  },
  "transfer": "再练一次：把你的包交给一位同事，只看 README，请他重跑，记录他卡在哪里。"
};

export const slides = buildSlides(spec);
