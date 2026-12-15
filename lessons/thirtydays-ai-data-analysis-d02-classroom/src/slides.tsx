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
      "panels": [{"label": "看练习台怎么用（7 步）", "title": "SQL 练习台怎么用：从打开到复制结果", "blocks": [{"kind": "shots", "items": [{"src": "images/sql-workbench-01-open.jpg", "title": "打开练习台", "text": "这是网页工具，点按钮就能用，不用下载安装。看 ①：左边“我的查询”里已经有 first_look.sql。②“运行”在编辑框下面。"}, {"src": "images/sql-workbench-02-first-look.jpg", "title": "跑 first_look.sql", "text": "先跑一条写好的，确认数据装好了：点 ①“运行”，② 显示“共 5 行”，③ 出现 5 行商品（P001 到 P005），就成了。"}, {"src": "images/sql-workbench-03-open-q1.jpg", "title": "打开 q1.sql", "text": "在“课程模板”里点 ① q1.sql，它会放进“我的查询”并打开。② 里写着 ____ 的地方就是要你填的。"}, {"src": "images/sql-workbench-04-filled-q1.jpg", "title": "填空", "text": "把 ____ 换成表名，再照着补齐注释里列的其他表。改动自动保存，不用另外点保存。"}, {"src": "images/sql-workbench-05-run-q1.jpg", "title": "运行", "text": "点 ①“运行”（或按 Ctrl+Enter，Mac 上是 ⌘+Enter）。② 显示“共 10 行”，每张表一行，就对了。"}, {"src": "images/sql-workbench-06-copied-q1.jpg", "title": "复制结果", "text": "点 ①“复制结果”，回到 AI 助手粘贴，连同课件上的 ① 一起发。"}, {"src": "images/sql-workbench-07-open-q2.jpg", "title": "q2、q3 照样做", "text": "点 ① q2.sql，把 ② 里的空填上、运行、复制结果，q3 也一样。关掉页面也不怕，下次点同一个模板，打开的还是你填过的那份。"}]}]}],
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
      "panels": [{"label": "先用 5 行小表认识 SELECT、FROM、COUNT(*)", "title": "5 行小表：一句查询，一个结果", "blocks": [{"kind": "table", "size": "s", "caption": "orders（只留 5 行，方便数）", "head": ["order_id", "customer_id", "status"], "rows": [["A1", "C1", "completed"], ["A2", "C1", "completed"], ["A3", "C2", "refunded"], ["A4", "C3", "completed"], ["A5", "C3", "cancelled"]], "mono": true}, {"kind": "text", "title": "① 看哪几列、从哪张表看", "lines": ["FROM orders 是“从 orders 这张表里看”，SELECT order_id, status 是“只看这两列”。"]}, {"kind": "sql", "size": "s", "code": "SELECT order_id, status\nFROM orders"}, {"kind": "table", "size": "s", "caption": "结果：5 行，每行两列", "head": ["order_id", "status"], "rows": [["A1", "completed"], ["A2", "completed"], ["A3", "refunded"], ["A4", "completed"], ["A5", "cancelled"]], "mono": true}, {"kind": "text", "title": "② COUNT(*)：数有几行", "lines": ["不看内容，只数行数。5 行，所以得到 5。"]}, {"kind": "sql", "size": "s", "code": "SELECT COUNT(*) AS orders\nFROM orders"}, {"kind": "table", "size": "s", "caption": "结果：1 行", "head": ["orders"], "rows": [["5"]], "mono": true}, {"kind": "text", "title": "③ GROUP BY：分好堆，每堆各数一次", "lines": ["按 status 分成三堆，COUNT(*) 给每堆数一次。3 + 1 + 1 = 5，加起来要等于总行数。"]}, {"kind": "sql", "size": "s", "code": "SELECT status, COUNT(*) AS orders\nFROM orders\nGROUP BY status"}, {"kind": "table", "size": "s", "caption": "结果：3 行，一种状态一行", "head": ["status", "orders"], "rows": [["completed", "3"], ["refunded", "1"], ["cancelled", "1"]], "mono": true}, {"kind": "text", "title": "④ COUNT(DISTINCT …)：不重复地数", "lines": ["5 张订单只来自 3 位顾客：C1 和 C3 各下了两单，每人只数一次。"]}, {"kind": "sql", "size": "s", "code": "SELECT COUNT(DISTINCT customer_id) AS customers\nFROM orders"}, {"kind": "table", "size": "s", "caption": "结果：1 行", "head": ["customers"], "rows": [["3"]], "mono": true}]}],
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
      "panels": [{"label": "打开 SQL 练习台（网页工具，不用安装）", "title": "SQL 练习台", "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1"}, {"label": "看练习台怎么用（7 步）", "title": "SQL 练习台怎么用：从打开到复制结果", "blocks": [{"kind": "shots", "items": [{"src": "images/sql-workbench-01-open.jpg", "title": "打开练习台", "text": "这是网页工具，点按钮就能用，不用下载安装。看 ①：左边“我的查询”里已经有 first_look.sql。②“运行”在编辑框下面。"}, {"src": "images/sql-workbench-02-first-look.jpg", "title": "跑 first_look.sql", "text": "先跑一条写好的，确认数据装好了：点 ①“运行”，② 显示“共 5 行”，③ 出现 5 行商品（P001 到 P005），就成了。"}, {"src": "images/sql-workbench-03-open-q1.jpg", "title": "打开 q1.sql", "text": "在“课程模板”里点 ① q1.sql，它会放进“我的查询”并打开。② 里写着 ____ 的地方就是要你填的。"}, {"src": "images/sql-workbench-04-filled-q1.jpg", "title": "填空", "text": "把 ____ 换成表名，再照着补齐注释里列的其他表。改动自动保存，不用另外点保存。"}, {"src": "images/sql-workbench-05-run-q1.jpg", "title": "运行", "text": "点 ①“运行”（或按 Ctrl+Enter，Mac 上是 ⌘+Enter）。② 显示“共 10 行”，每张表一行，就对了。"}, {"src": "images/sql-workbench-06-copied-q1.jpg", "title": "复制结果", "text": "点 ①“复制结果”，回到 AI 助手粘贴，连同课件上的 ① 一起发。"}, {"src": "images/sql-workbench-07-open-q2.jpg", "title": "q2、q3 照样做", "text": "点 ① q2.sql，把 ② 里的空填上、运行、复制结果，q3 也一样。关掉页面也不怕，下次点同一个模板，打开的还是你填过的那份。"}]}]}],
    "title": "运行第一条查询，再请 AI 核对",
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
    "where": "做法 · 在网页版 SQL 练习台里写和运行，结果发给 AI 助手",
    "task": "先点“运行”跑一次 first_look.sql，看到 5 行商品；再填好 q1、q2、q3 并运行。交三条结果和三句话。",
    "panels": [
      {
        "label": "打开 SQL 练习台（网页工具，不用安装）",
        "title": "SQL 练习台",
        "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1"
      },
      {
        "label": "直接打开 q1.sql",
        "title": "SQL 练习台 · q1.sql",
        "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=q1"
      },
      {
        "label": "q2.sql",
        "title": "SQL 练习台 · q2.sql",
        "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=q2"
      },
      {
        "label": "q3.sql",
        "title": "SQL 练习台 · q3.sql",
        "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1&open=q3"
      },
      {
        "label": "看练习台怎么用（7 步）",
        "title": "SQL 练习台怎么用：从打开到复制结果",
        "blocks": [
          {
            "kind": "shots",
            "items": [
              {
                "src": "images/sql-workbench-01-open.jpg",
                "title": "打开练习台",
                "text": "这是网页工具，点按钮就能用，不用下载安装。看 ①：左边“我的查询”里已经有 first_look.sql。②“运行”在编辑框下面。"
              },
              {
                "src": "images/sql-workbench-02-first-look.jpg",
                "title": "跑 first_look.sql",
                "text": "先跑一条写好的，确认数据装好了：点 ①“运行”，② 显示“共 5 行”，③ 出现 5 行商品（P001 到 P005），就成了。"
              },
              {
                "src": "images/sql-workbench-03-open-q1.jpg",
                "title": "打开 q1.sql",
                "text": "在“课程模板”里点 ① q1.sql，它会放进“我的查询”并打开。② 里写着 ____ 的地方就是要你填的。"
              },
              {
                "src": "images/sql-workbench-04-filled-q1.jpg",
                "title": "填空",
                "text": "把 ____ 换成表名，再照着补齐注释里列的其他表。改动自动保存，不用另外点保存。"
              },
              {
                "src": "images/sql-workbench-05-run-q1.jpg",
                "title": "运行",
                "text": "点 ①“运行”（或按 Ctrl+Enter，Mac 上是 ⌘+Enter）。② 显示“共 10 行”，每张表一行，就对了。"
              },
              {
                "src": "images/sql-workbench-06-copied-q1.jpg",
                "title": "复制结果",
                "text": "点 ①“复制结果”，回到 AI 助手粘贴，连同课件上的 ① 一起发。"
              },
              {
                "src": "images/sql-workbench-07-open-q2.jpg",
                "title": "q2、q3 照样做",
                "text": "点 ① q2.sql，把 ② 里的空填上、运行、复制结果，q3 也一样。关掉页面也不怕，下次点同一个模板，打开的还是你填过的那份。"
              }
            ]
          }
        ]
      }
    ],
    "checks": [
      {
        "id": "tables",
        "text": "q1 得到 10 行，每张表一行",
        "how": "orders 那一行是 111264"
      },
      {
        "id": "q2",
        "text": "q2 得到 3 行，占比加起来约 100%",
        "how": "三种状态的订单数相加等于 111264"
      },
      {
        "id": "months",
        "text": "q3 得到 36 行，每月一行",
        "how": "顾客数比订单数略少；一样多就是漏写了 DISTINCT"
      },
      {
        "id": "lines",
        "text": "三条结果各写了一句话，带具体数字",
        "how": "例：订单里 91.4% 是 completed，金额不能直接全加"
      }
    ],
    "copies": [
      [
        "① 发给 AI",
        "我在做 Day 2「三条体检查询」。q1.sql、q2.sql、q3.sql 我都在 SQL 练习台里运行了，结果和我写的三句话贴在下面。请检查每句话里的数字能不能在结果里找到。报错的话，只指出哪一行有错，不要替我重写。\n（把三条结果和三句话贴在这里）"
      ]
    ],
    "side": [
      {
        "kind": "note",
        "tone": "sun",
        "text": "老师讲解用的是一份小数据（6 张表、190 张订单）。练习台里是三年的完整数据（10 张表、111264 张订单）：做法一样，数字以你跑出来的为准。"
      }
    ],
    "answerLabel": "三条查询的结果（练习台数据）",
    "answer": [
      {
        "kind": "table",
        "size": "s",
        "caption": "q2 订单状态",
        "head": [
          "status",
          "orders",
          "share_pct"
        ],
        "rows": [
          [
            "completed",
            "101673",
            "91.4"
          ],
          [
            "refunded",
            "7186",
            "6.5"
          ],
          [
            "cancelled",
            "2405",
            "2.2"
          ]
        ],
        "mono": true
      },
      {
        "kind": "doc",
        "label": "三句话",
        "lines": [
          "q1：10 张表；refunds 有 7186 行，正好等于 q2 里 refunded 的订单数",
          "q2：111264 张订单里 91.4% 是 completed，不能把所有订单的金额直接加起来",
          "q3：2025 年 11 月 5734 张订单，同年 9 月只有 3095 张，11 月是旺季"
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
