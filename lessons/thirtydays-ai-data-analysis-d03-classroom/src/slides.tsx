import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 3). */

const spec: Spec = {
  "welcome": {
    "title": "写一页｜数据体检记录",
    "lead": "拿到数据，你先做什么？用 Day 2 的三个结果，写一页别人能信的回答。",
    "outcome": "一页体检记录：能答、不能答、三个坑",
    "show": [
      {
        "kind": "chips",
        "tone": "mint",
        "items": [
          "能回答什么",
          "不能回答什么",
          "三个要注意的坑"
        ]
      },
      {
        "kind": "cards",
        "items": [
          [
            "订单有三种状态",
            "190 张里只有 88.4% 是 completed，直接加会算多（来自 q2）"
          ],
          [
            "导出表多了 14 行",
            "dashboard_sales 351 行，order_items 337 行（来自 q1）"
          ],
          [
            "3 位顾客没填州",
            "按州分析时会被漏掉（来自 Day 4 的检查）"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "panels": [{"label": "三块写作模板", "title": "体检记录的三块：用什么材料、写在哪里", "blocks": [{"kind": "text", "title": "草稿写在哪里", "lines": ["写在今天资料里的 day-3-worksheet-zh.md：文件开头就是这三块，用记事本或任何文档打开都行。写完整页复制，连同 ① 一起发给 AI。"]}, {"kind": "table", "size": "s", "head": ["这一块", "用的材料", "怎么写"], "rows": [["一、这份数据能回答什么", "Day 1 的数据地图（六张表和列名）", "三四个问题，每个后面括号里写用到的表和列，例如：每个月的净销售额和订单数（orders、order_items）"], ["二、这份数据不能回答什么", "Day 1 的数据地图，加上六个 CSV 第一行的列名", "至少一条，写清缺哪一列，例如：广告花了多少钱——没有广告花费这一列"], ["三、三个要注意的坑", "Day 2 的 q1、q2、q3 结果（没有就看“Day 2 的参考结果”）", "每个坑一两句话，括号里写来自哪条查询、是什么数字"]]}]}],
      "title": "一页纸，三块",
      "left": [
        {
          "kind": "cards",
          "stagger": true,
          "at": 0,
          "items": [
            [
              "能回答什么",
              "每个问题写出表和列"
            ],
            [
              "不能回答什么",
              "写明缺的是哪种信息"
            ],
            [
              "三个要注意的坑",
              "每个坑带数字和出处"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "doc",
          "label": "这份数据能回答什么",
          "lines": [
            "每个月的净销售额和订单数（orders、order_items）",
            "哪个品类卖得最多（products.category 加 order_items）",
            "不同获客渠道的顾客回头买的比例（customers.channel 加 orders）",
            "用了折扣码和没用的订单有什么不同（orders.discount_code）"
          ]
        },
        {
          "kind": "note",
          "tone": "sun",
          "at": 2,
          "text": "先把 Day 2 的三个结果摆一起，圈出三个不对劲的数字"
        }
      ]
    },
    {
      "id": "cannot",
      "eyebrow": "讲解",
      "title": "不能回答什么，也要写",
      "left": [
        {
          "kind": "note",
          "tone": "warn",
          "text": "不写“不能回答”，读的人会以为什么都能分析"
        }
      ],
      "right": [
        {
          "kind": "doc",
          "label": "这份数据不能回答什么",
          "lines": [
            "广告花了多少钱、值不值：没有广告花费这一列",
            "订单为什么被退款：orders 只有状态，没有退款原因",
            "同一位顾客是不是用了两个账号：没有可以对上的身份信息"
          ]
        }
      ]
    }
  ],
  "check": {
    "question": [
      "下面哪一条，能写进“要注意的坑”？",
      "Which line belongs under traps to watch?"
    ],
    "options": [
      [
        "数据质量良好。",
        "The data quality is good.",
        "wrong:good"
      ],
      [
        "可能有缺失值。",
        "There may be missing values.",
        "wrong:vague"
      ],
      [
        "190 张订单里只有 88.4% 是 completed，直接加会算多。（来自 q2）",
        "Only 88.4% of the 190 orders are completed, so adding them all overcounts. (from q2)",
        "correct"
      ]
    ],
    "rightNote": "有数字、有出处，别人能核对",
    "retryNote": "想一想：哪一条别人能拿着查询自己去核对？",
    "side": [
      {
        "kind": "table",
        "size": "m",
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
      }
    ]
  },
  "demo": {
    "title": "请 AI 挑刺，不让它代写",
    "ask": "我在做 Day 3「写一页数据体检记录」。下面是我的草稿。请只帮我检查：哪个坑没有写数字出处，哪条“不能回答”没写缺什么。不要替我重写。\n（把你的草稿贴在这里）",
    "marks": [
      "哪个坑没有写数字出处",
      "不要替我重写"
    ],
    "label": "AI 的回复",
    "result": [
      {
        "kind": "doc",
        "lines": [
          "第 1 个坑写了 88.4% 和来自 q2，可以。",
          "第 2 个坑只写了“导出表行数不对”，没写数字和出处。",
          "“不能回答”的三条都写了缺什么。"
        ],
        "hl": [
          1
        ]
      },
      {
        "kind": "note",
        "at": 2,
        "text": "我自己补上：351 比 337 多 14 行（来自 q1）"
      }
    ]
  },
  "practice": {
    "where": "做法 · 草稿写在 day-3-worksheet-zh.md，写好发给 AI 助手",
    "task": "照三块写一页体检记录，把 ① 连同草稿发给 AI 挑刺，自己改，再对照下面四条。",
    "panels": [{"label": "三块写作模板", "title": "体检记录的三块：用什么材料、写在哪里", "blocks": [{"kind": "text", "title": "草稿写在哪里", "lines": ["写在今天资料里的 day-3-worksheet-zh.md：文件开头就是这三块，用记事本或任何文档打开都行。写完整页复制，连同 ① 一起发给 AI。"]}, {"kind": "table", "size": "s", "head": ["这一块", "用的材料", "怎么写"], "rows": [["一、这份数据能回答什么", "Day 1 的数据地图（六张表和列名）", "三四个问题，每个后面括号里写用到的表和列，例如：每个月的净销售额和订单数（orders、order_items）"], ["二、这份数据不能回答什么", "Day 1 的数据地图，加上六个 CSV 第一行的列名", "至少一条，写清缺哪一列，例如：广告花了多少钱——没有广告花费这一列"], ["三、三个要注意的坑", "Day 2 的 q1、q2、q3 结果（没有就看“Day 2 的参考结果”）", "每个坑一两句话，括号里写来自哪条查询、是什么数字"]]}]}, {"label": "看一段写好的样子", "title": "一个坑写成这样就行", "blocks": [{"kind": "text", "title": "坑 1：订单有三种状态", "lines": ["190 张订单里 168 张（88.4%）是 completed，16 张（8.4%）已退款，6 张（3.2%）发货前取消。算销售额只能算 completed 的订单，把所有订单的金额直接加起来会算多。（来自 q2：每种订单状态有多少张订单、占百分之几）"]}, {"kind": "table", "size": "s", "mono": true, "caption": "数字出自 q2 的结果", "head": ["status", "orders", "share_pct"], "rows": [["completed", "168", "88.4"], ["refunded", "16", "8.4"], ["cancelled", "6", "3.2"]], "hl": [0]}, {"kind": "note", "tone": "sun", "text": "另外两个坑照这样写：数字原样抄结果表，括号里写来自哪条查询"}]}, {"label": "Day 2 的参考结果", "title": "Day 2 的参考结果（还没跑出来就用这三张）", "blocks": [{"kind": "text", "lines": ["和在 SQL 练习台里运行 Day 2 的 q1、q2、q3 得到的结果一样。"]}, {"kind": "table", "size": "s", "mono": true, "caption": "q1 每张表有多少行", "head": ["table_name", "row_count"], "rows": [["customers", "48"], ["dashboard_sales", "351"], ["finance_monthly", "12"], ["order_items", "337"], ["orders", "190"], ["products", "16"]]}, {"kind": "table", "size": "s", "mono": true, "caption": "q2 每种订单状态有多少张订单、占百分之几", "head": ["status", "orders", "share_pct"], "rows": [["completed", "168", "88.4"], ["refunded", "16", "8.4"], ["cancelled", "6", "3.2"]]}, {"kind": "table", "size": "s", "mono": true, "caption": "q3 每月订单数和下单顾客数", "head": ["month", "orders", "customers"], "rows": [["2025-07", "14", "8"], ["2025-08", "14", "10"], ["2025-09", "13", "9"], ["2025-10", "15", "11"], ["2025-11", "22", "13"], ["2025-12", "24", "15"], ["2026-01", "12", "11"], ["2026-02", "13", "10"], ["2026-03", "15", "13"], ["2026-04", "14", "9"], ["2026-05", "16", "13"], ["2026-06", "18", "13"]]}]}],
    "checks": [
      {
        "id": "cannot",
        "text": "“不能回答”至少一条，写明缺的是什么"
      },
      {
        "id": "numbers",
        "text": "三个坑各引用了一个查询里的具体数字和出处"
      },
      {
        "id": "vague",
        "text": "没有只写“数据质量良好”这样的话"
      },
      {
        "id": "reader",
        "text": "读给不懂数据的人听，他说得出三个要点"
      }
    ],
    "copies": [
      [
        "① 连同草稿发给 AI",
        "我在做 Day 3「写一页数据体检记录」。下面是我的草稿。请只帮我检查：哪个坑没有写数字出处，哪条“不能回答”没写缺什么。不要替我重写。\n（把你的草稿贴在这里）"
      ]
    ],
    "answerLabel": "写好的三个坑",
    "answer": [
      {
        "kind": "cards",
        "items": [
          [
            "订单有三种状态",
            "190 张里只有 88.4% 是 completed，直接加会算多（来自 q2）"
          ],
          [
            "导出表多了 14 行",
            "dashboard_sales 351 行，order_items 337 行（来自 q1）"
          ],
          [
            "3 位顾客没填州",
            "按州分析时会被漏掉（来自 Day 4 的检查）"
          ]
        ]
      },
      {
        "kind": "doc",
        "label": "这份数据不能回答什么",
        "lines": [
          "广告花了多少钱、值不值：没有广告花费这一列",
          "订单为什么被退款：orders 只有状态，没有退款原因",
          "同一位顾客是不是用了两个账号：没有可以对上的身份信息"
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "三个坑，三个数字",
    "left": [
      {
        "kind": "cards",
        "items": [
          [
            "订单有三种状态",
            "190 张里只有 88.4% 是 completed，直接加会算多（来自 q2）"
          ],
          [
            "导出表多了 14 行",
            "dashboard_sales 351 行，order_items 337 行（来自 q1）"
          ],
          [
            "3 位顾客没填州",
            "按州分析时会被漏掉（来自 Day 4 的检查）"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "doc",
        "at": 2,
        "label": "存下来",
        "lines": [
          "每个坑都有数字和出处",
          "这页纸是别人信任你后面分析的起点"
        ]
      }
    ]
  },
  "transfer": "再练一次：拿一张你工作中的 Excel 表，用同样的格式写一页体检记录。"
};

export const slides = buildSlides(spec);
