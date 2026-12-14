import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 2). */

const spec: Spec = {
  "welcome": {
    "title": "三条体检查询",
    "lead": "有多少、什么状态、随时间怎么变。三条查询，三个结果，三句话。",
    "outcome": "三条能运行的查询和它们的结果",
    "show": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q2 订单状态",
        "head": [
          "status",
          "orders",
          "share_pct"
        ],
        "rows": [
          [
            "completed",
            "168",
            "88.4"
          ],
          [
            "refunded",
            "16",
            "8.4"
          ],
          [
            "cancelled",
            "6",
            "3.2"
          ]
        ]
      },
      {
        "kind": "chips",
        "tone": "mint",
        "items": [
          "q1 每张表的行数",
          "q2 订单状态",
          "q3 每月订单和顾客"
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "panels": [{"label": "看练习台怎么用（7 步）", "title": "SQL 练习台怎么用：从打开到复制结果", "blocks": [{"kind": "shots", "items": [{"src": "images/sql-workbench-01-open.jpg", "title": "打开练习台", "text": "点“打开 SQL 练习台”。左边是“我的查询”和“课程模板”，右边上面写查询，下面看结果。"}, {"src": "images/sql-workbench-02-first-look.jpg", "title": "跑 first_look.sql", "text": "first_look.sql 已经写好，直接点“运行”。下面出现“共 5 行”商品（P01 到 P05），说明数据装好了。"}, {"src": "images/sql-workbench-03-open-q1.jpg", "title": "打开 q1.sql 模板", "text": "新建一个文件：在左边“课程模板”里点 q1.sql，练习台会帮你建好，放进“我的查询”并打开。这就是今天的起始文件，要填的空写着 ____。"}, {"src": "images/sql-workbench-04-filled-q1.jpg", "title": "填空", "text": "把 ____ 换成表名，按注释把 products、order_items、finance_monthly、dashboard_sales 各补一行。改动自动保存，不用另外点保存。"}, {"src": "images/sql-workbench-05-run-q1.jpg", "title": "运行", "text": "点“运行”（或按 Ctrl+Enter，Mac 上是 ⌘+Enter）。q1 得到“共 6 行”，每张表一行。"}, {"src": "images/sql-workbench-06-copied-q1.jpg", "title": "复制结果", "text": "点结果右上角的“复制结果”，回到 AI 助手（用 CareerOS 就是中间的对话框）粘贴，连同 ① 一起发。"}, {"src": "images/sql-workbench-07-open-q2.jpg", "title": "q2、q3 照样做", "text": "在“课程模板”里点 q2.sql、q3.sql，空自己填，运行，再复制结果。关掉页面也不怕，下次点同一个模板，打开的还是你填过的那份。"}]}]}],
      "title": "拿到数据，先问三件事",
      "left": [
        {
          "kind": "cards",
          "stagger": true,
          "at": 0,
          "items": [
            [
              "有多少",
              "q1：每张表有多少行"
            ],
            [
              "什么状态",
              "q2：每种订单状态有多少张、占多少"
            ],
            [
              "随时间怎么变",
              "q3：每个月多少订单、多少位顾客"
            ]
          ]
        }
      ],
      "right": [
{
          "kind": "shot",
          "at": 2,
          "src": "images/sql-workbench-06-copied-q1.jpg",
          "alt": "SQL 练习台：左边课程模板，右边查询和结果",
          "caption": "① 新建一个文件：在“课程模板”里点 q1.sql，练习台会帮你建好　② 写好（把空填上），点“运行”，结果出现在下面　③ 点“复制结果”，再给 AI 核对。CareerOS 里也能这样做",
          "dots": [
            {
              "x": 15.6,
              "y": 48.9,
              "n": "1"
            },
            {
              "x": 32.7,
              "y": 24.1,
              "n": "2"
            },
            {
              "x": 84.4,
              "y": 44.1,
              "n": "3"
            }
          ]
        }
      ]
    },
    {
      "id": "keywords",
      "eyebrow": "讲解",
      "title": "一条查询长什么样",
      "left": [
        {
          "kind": "cards",
          "items": [
            [
              "SELECT",
              "想看哪几列"
            ],
            [
              "FROM",
              "从哪张表看"
            ],
            [
              "GROUP BY",
              "按哪一列分组，每组一行"
            ],
            [
              "COUNT(DISTINCT …)",
              "不重复地数"
            ]
          ],
          "marks": [
            "",
            "",
            "",
            ""
          ]
        }
      ],
      "right": [
        {
          "kind": "sql",
          "size": "m",
          "code": "-- q3.sql：每个月的订单数和下单的顾客数\nSELECT substr(order_date, 1, 7) AS month,\n       COUNT(*) AS orders,\n       COUNT(DISTINCT ____) AS customers\nFROM orders\nGROUP BY month\nORDER BY month"
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "一位顾客一个月可以下好几单，所以顾客数会比订单数少"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "q3 里每个月下单的顾客数，空里该怎么写？",
      "In q3, how should you count the customers who ordered each month?"
    ],
    "options": [
      [
        "COUNT(*)",
        "COUNT(*)",
        "wrong:count-all"
      ],
      [
        "COUNT(DISTINCT customer_id)",
        "COUNT(DISTINCT customer_id)",
        "correct"
      ],
      [
        "COUNT(order_id)",
        "COUNT(order_id)",
        "wrong:order"
      ]
    ],
    "rightNote": "同一位顾客，一个月只数一次",
    "retryNote": "想一想：一位顾客这个月下了三单，算几位顾客？",
    "side": [
      {
        "kind": "sql",
        "size": "m",
        "code": "-- q3.sql：每个月的订单数和下单的顾客数\nSELECT substr(order_date, 1, 7) AS month,\n       COUNT(*) AS orders,\n       COUNT(DISTINCT ____) AS customers\nFROM orders\nGROUP BY month\nORDER BY month"
      }
    ]
  },
  "demo": {
    "title": "运行第一条查询，再请 AI 核对",
    "panels": [{"label": "看练习台怎么用（7 步）", "title": "SQL 练习台怎么用：从打开到复制结果", "blocks": [{"kind": "shots", "items": [{"src": "images/sql-workbench-01-open.jpg", "title": "打开练习台", "text": "点“打开 SQL 练习台”。左边是“我的查询”和“课程模板”，右边上面写查询，下面看结果。"}, {"src": "images/sql-workbench-02-first-look.jpg", "title": "跑 first_look.sql", "text": "first_look.sql 已经写好，直接点“运行”。下面出现“共 5 行”商品（P01 到 P05），说明数据装好了。"}, {"src": "images/sql-workbench-03-open-q1.jpg", "title": "打开 q1.sql 模板", "text": "新建一个文件：在左边“课程模板”里点 q1.sql，练习台会帮你建好，放进“我的查询”并打开。这就是今天的起始文件，要填的空写着 ____。"}, {"src": "images/sql-workbench-04-filled-q1.jpg", "title": "填空", "text": "把 ____ 换成表名，按注释把 products、order_items、finance_monthly、dashboard_sales 各补一行。改动自动保存，不用另外点保存。"}, {"src": "images/sql-workbench-05-run-q1.jpg", "title": "运行", "text": "点“运行”（或按 Ctrl+Enter，Mac 上是 ⌘+Enter）。q1 得到“共 6 行”，每张表一行。"}, {"src": "images/sql-workbench-06-copied-q1.jpg", "title": "复制结果", "text": "点结果右上角的“复制结果”，回到 AI 助手（用 CareerOS 就是中间的对话框）粘贴，连同 ① 一起发。"}, {"src": "images/sql-workbench-07-open-q2.jpg", "title": "q2、q3 照样做", "text": "在“课程模板”里点 q2.sql、q3.sql，空自己填，运行，再复制结果。关掉页面也不怕，下次点同一个模板，打开的还是你填过的那份。"}]}]}, {"label": "打开 SQL 练习台", "title": "SQL 练习台", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1"}],
    "ask": "我在做 Day 2「三条体检查询」。q1.sql 我在 SQL 练习台里运行了，结果原样贴在下面，请帮我看看对不对。报错的话，只指出哪一行有错，不要替我重写整条。\n（把结果贴在这里）",
    "marks": [
      "结果原样贴在下面",
      "只指出哪一行有错，不要替我重写整条"
    ],
    "result": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q1 每张表有多少行",
        "head": [
          "table_name",
          "row_count"
        ],
        "rows": [
          [
            "customers",
            "48"
          ],
          [
            "dashboard_sales",
            "351"
          ],
          [
            "finance_monthly",
            "12"
          ],
          [
            "order_items",
            "337"
          ],
          [
            "orders",
            "190"
          ],
          [
            "products",
            "16"
          ]
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 3,
        "text": "dashboard_sales 351 行，比 order_items 多 14 行，先记下"
      }
    ]
  },
  "practice": {
    "where": "做法 · 在 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "在练习台左边“课程模板”里打开 q2.sql、q3.sql，填好空并运行（自动保存）。点“复制结果”，把三条结果连同 ① 发给 AI，每条写一句话。",
    "panels": [{"label": "打开 SQL 练习台", "title": "SQL 练习台", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1"}, {"label": "直接打开 q2.sql", "title": "SQL 练习台 · q2.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=q2"}, {"label": "直接打开 q3.sql", "title": "SQL 练习台 · q3.sql", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=q3"}, {"label": "看练习台怎么用（7 步）", "title": "SQL 练习台怎么用：从打开到复制结果", "blocks": [{"kind": "shots", "items": [{"src": "images/sql-workbench-01-open.jpg", "title": "打开练习台", "text": "点“打开 SQL 练习台”。左边是“我的查询”和“课程模板”，右边上面写查询，下面看结果。"}, {"src": "images/sql-workbench-02-first-look.jpg", "title": "跑 first_look.sql", "text": "first_look.sql 已经写好，直接点“运行”。下面出现“共 5 行”商品（P01 到 P05），说明数据装好了。"}, {"src": "images/sql-workbench-03-open-q1.jpg", "title": "打开 q1.sql 模板", "text": "新建一个文件：在左边“课程模板”里点 q1.sql，练习台会帮你建好，放进“我的查询”并打开。这就是今天的起始文件，要填的空写着 ____。"}, {"src": "images/sql-workbench-04-filled-q1.jpg", "title": "填空", "text": "把 ____ 换成表名，按注释把 products、order_items、finance_monthly、dashboard_sales 各补一行。改动自动保存，不用另外点保存。"}, {"src": "images/sql-workbench-05-run-q1.jpg", "title": "运行", "text": "点“运行”（或按 Ctrl+Enter，Mac 上是 ⌘+Enter）。q1 得到“共 6 行”，每张表一行。"}, {"src": "images/sql-workbench-06-copied-q1.jpg", "title": "复制结果", "text": "点结果右上角的“复制结果”，回到 AI 助手（用 CareerOS 就是中间的对话框）粘贴，连同 ① 一起发。"}, {"src": "images/sql-workbench-07-open-q2.jpg", "title": "q2、q3 照样做", "text": "在“课程模板”里点 q2.sql、q3.sql，空自己填，运行，再复制结果。关掉页面也不怕，下次点同一个模板，打开的还是你填过的那份。"}]}]}],
    "checks": [
      {
        "id": "q1",
        "text": "q1 能运行，得到 6 行，每张表一行"
      },
      {
        "id": "q2",
        "text": "q2 得到 3 行，三种状态的占比加起来约 100%"
      },
      {
        "id": "q3",
        "text": "q3 得到 12 行，顾客数用的是不重复的顾客"
      },
      {
        "id": "sentences",
        "text": "三条结果各写了一句话，每句引用一个具体数字"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 2「三条体检查询」。q1.sql、q2.sql、q3.sql 我都在 SQL 练习台里运行了，结果原样贴在下面。报错的话，只指出哪一行有错，不要替我重写。\n（把三条结果贴在这里）"
      ]
    ],
    "answerLabel": "三条查询的结果",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q3 每月订单数和下单顾客数（节选）",
        "head": [
          "month",
          "orders",
          "customers"
        ],
        "rows": [
          [
            "2025-07",
            "14",
            "8"
          ],
          [
            "2025-11",
            "22",
            "13"
          ],
          [
            "2025-12",
            "24",
            "15"
          ],
          [
            "2026-01",
            "12",
            "11"
          ],
          [
            "2026-06",
            "18",
            "13"
          ]
        ],
        "hl": [
          2
        ]
      },
      {
        "kind": "doc",
        "label": "三句话",
        "lines": [
          "q1：看板导出表 351 行，比订单明细 337 行多 14 行，后面要查原因",
          "q2：190 张订单里 88.4% 是 completed，不能把所有订单的金额直接加起来",
          "q3：12 月订单最多（24 张），1 月最少（12 张）"
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "每个结果，说一句话",
    "left": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q2 订单状态",
        "head": [
          "status",
          "orders",
          "share_pct"
        ],
        "rows": [
          [
            "completed",
            "168",
            "88.4"
          ],
          [
            "refunded",
            "16",
            "8.4"
          ],
          [
            "cancelled",
            "6",
            "3.2"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 0,
        "text": "88.4% 是 completed，不能把所有订单的金额直接加起来"
      }
    ],
    "right": [
      {
        "kind": "table",
        "size": "s",
        "mono": true,
        "caption": "q3 每月订单数和下单顾客数（节选）",
        "head": [
          "month",
          "orders",
          "customers"
        ],
        "rows": [
          [
            "2025-07",
            "14",
            "8"
          ],
          [
            "2025-11",
            "22",
            "13"
          ],
          [
            "2025-12",
            "24",
            "15"
          ],
          [
            "2026-01",
            "12",
            "11"
          ],
          [
            "2026-06",
            "18",
            "13"
          ]
        ],
        "hl": [
          2
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 1,
        "text": "11 月、12 月最多（22、24 张），1 月最少（12 张）"
      }
    ]
  },
  "transfer": "再练一次：换一个问题——每个获客渠道有多少位顾客？"
};

export const slides = buildSlides(spec);
