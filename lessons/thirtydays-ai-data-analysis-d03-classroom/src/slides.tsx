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
    "task": "交一页草稿：能回答的问题 3 个、不能回答的至少 1 个（写缺什么）、三个坑（写数字、来自哪条查询、影响哪个结论）。",
    "panels": [
      {
        "label": "看老师带做：接手一张订单表",
        "title": "刚接手一张订单表，先查三件事，再写进草稿",
        "blocks": [
          {
            "kind": "text",
            "title": "三件事：有没有缺、有没有重复、日期从哪天到哪天",
            "lines": [
              "查出来的每个数字，都要多问一句：它会影响哪个结论？"
            ]
          },
          {
            "kind": "shots",
            "items": [
              {
                "src": "images/orders-check-result.jpg",
                "title": "查订单表",
                "text": "① 一条查询同时数：总行数、不重复的订单号、没有顾客编号的行、最早和最晚的日期、一共几个月。点 ② 运行，看 ③。"
              },
              {
                "src": "images/dashboard-check-result.jpg",
                "title": "查看板导出表的日期",
                "text": "同样查 dashboard_sales：只有 12 个月，从 2025-07-01 开始。"
              },
              {
                "src": "images/gap-04-result.jpg",
                "title": "查顾客表的缺失",
                "text": "950 位顾客没填州，1454 位没填邮编。"
              }
            ]
          },
          {
            "kind": "table",
            "size": "s",
            "caption": "数字 → 影响哪个结论",
            "head": [
              "查什么",
              "看到的数字",
              "影响哪个结论"
            ],
            "rows": [
              [
                "重复",
                "orders 有 111264 行，也有 111264 个不同的订单号",
                "没有重复，订单数可以直接数"
              ],
              [
                "日期覆盖",
                "orders 有 36 个月；dashboard_sales 只有 2025-07-01 到 2026-06-30",
                "看板导出表没有去年的数据，做不了“和去年同月比”"
              ],
              [
                "缺失",
                "950 位顾客没填州（customers.state）",
                "按州比较时，这些顾客会被漏掉"
              ]
            ]
          },
          {
            "kind": "text",
            "title": "写进草稿，就是这样",
            "lines": [
              "能回答：每个月的订单数，和去年同月比（orders.order_date、orders.order_id）。",
              "不能回答：顾客为什么不再回来买——缺顾客反馈或问卷，十张表里都没有这一列。",
              "坑：看板导出表只有 12 个月，从 2025-07-01 开始，拿它算不出同比。（来自查询 dashboard_check：first_day、months）"
            ]
          }
        ]
      },
      {
        "label": "三块写作模板",
        "title": "体检记录的三块：用什么材料、写在哪里",
        "blocks": [
          {
            "kind": "text",
            "title": "草稿写在哪里",
            "lines": [
              "点课堂里的“今天的资料”，下载 day-3-worksheet-zh.md。文件开头就是这三块，用记事本或任何文档打开都行。写完整页复制，连同 ① 一起发给 AI。"
            ]
          },
          {
            "kind": "table",
            "size": "s",
            "caption": "三块怎么写",
            "head": [
              "这一块",
              "用的材料",
              "怎么写"
            ],
            "rows": [
              [
                "一、能回答什么",
                "Day 1 的数据地图（十张表和列名）",
                "三四个问题，每个后面括号里写用到的表和列"
              ],
              [
                "二、不能回答什么",
                "数据地图，加上 CSV 第一行的列名",
                "至少一条，写清缺哪一种信息"
              ],
              [
                "三、三个要注意的坑",
                "Day 2 的 q1、q2、q3 结果（没有就看今天资料里的“Day 2 的参考结果”）",
                "每个坑一两句话，括号里写来自哪条查询、是什么数字"
              ]
            ]
          }
        ]
      },
      {
        "label": "看一段写好的坑",
        "title": "一个坑写成这样就行",
        "blocks": [
          {
            "kind": "text",
            "title": "坑 1：订单有三种状态",
            "lines": [
              "111264 张订单里 101673 张（91.4%）是 completed，7186 张（6.5%）已退款，2405 张（2.2%）发货前取消。算销售额只能算 completed 的订单，直接全加会算多。（来自 q2）"
            ]
          },
          {
            "kind": "table",
            "size": "s",
            "caption": "数字出自 q2 的结果",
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
          }
        ]
      },
      {
        "label": "打开 SQL 练习台",
        "title": "SQL 练习台",
        "lab": "https://jracademy.ai/learn/llm-lab/sql-workbench?embedded=1"
      }
    ],
    "checks": [
      {
        "id": "missing",
        "text": "“不能回答”至少一条，写明缺的是什么",
        "how": "例：顾客为什么不再回来买，缺顾客反馈或问卷"
      },
      {
        "id": "source",
        "text": "三个坑各有一个具体数字和查询出处",
        "how": "例：91.4% 是 completed（来自 q2）"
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
    "side": [
      {
        "kind": "note",
        "tone": "sun",
        "text": "老师讲解用的是一份小数据（6 张表、190 张订单）。练习台里是三年的完整数据（10 张表、111264 张订单）：做法一样，数字以你跑出来的为准。"
      }
    ],
    "answerLabel": "写好的三个坑（练习台数据）",
    "answer": [
      {
        "kind": "cards",
        "items": [
          [
            "订单有三种状态",
            "111264 张里只有 91.4% 是 completed，直接加会算多（来自 q2）"
          ],
          [
            "旺季很明显",
            "2025 年 11 月 5734 张，9 月只有 3095 张，要和去年同月比（来自 q3）"
          ],
          [
            "950 位顾客没填州",
            "按州分析时会被漏掉（来自 Day 4 的检查）"
          ]
        ]
      },
      {
        "kind": "doc",
        "label": "这份数据不能回答什么",
        "lines": [
          "每张订单实际赚多少：没有运费成本、仓库和人工开支",
          "顾客为什么不再回来买：没有顾客反馈或问卷"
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
