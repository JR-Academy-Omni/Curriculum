import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 30: the lesson's own material (jr-ai-learning devops-course, status-desk-handover). */

const DAY: Day = {
  "welcome": {
    "hero": "交付 Status Desk 发布控制台",
    "lead": "让接手的人能独立重放发布、识别故障、确认恢复。",
    "outcome": "毕业作品：发布控制台 + 交接包",
    "items": [
      [
        "版本清单",
        "v1.0.0 稳定 · 候选制品带摘要"
      ],
      [
        "发布门禁 · 分批流量",
        "10% → 50% → 100%"
      ],
      [
        "回滚与恢复手册",
        "停、切、验、存"
      ]
    ]
  },
  "idea": {
    "title": "交接包里有什么",
    "left": [
      {
        "kind": "cards",
        "cols": 2,
        "at": 0,
        "items": [
          {
            "k": "版本清单",
            "v": "v1.0.0 稳定 · 候选带 SHA-256",
            "tone": "sky"
          },
          {
            "k": "发布门禁",
            "v": "/readyz → /status",
            "tone": "sky"
          },
          {
            "k": "分批流量",
            "v": "10% → 50% → 100%",
            "tone": "mint"
          },
          {
            "k": "分版本信号",
            "v": "5xx 与 p95 按版本拆开",
            "tone": "mint"
          },
          {
            "k": "回滚与恢复手册",
            "v": "停 · 切 · 验 · 存",
            "tone": "sunshine",
            "at": 2
          }
        ]
      }
    ],
    "right": [
      {
        "kind": "flow",
        "at": 1,
        "chains": [
          {
            "nodes": [
              {
                "t": "基线",
                "s": "接手人",
                "tone": "plain"
              },
              {
                "t": "正常路径",
                "s": "独立重放",
                "tone": "mint"
              },
              {
                "t": "故障路径",
                "s": "独立回滚",
                "tone": "coral"
              }
            ],
            "edges": [
              "",
              ""
            ]
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "门槛来自课堂运行；正式服务上线前用真实请求重新校准"
      }
    ]
  },
  "rows": {
    "title": "交接包四格",
    "caption": "Day 30 练习资料",
    "items": [
      {
        "field": "交付物",
        "ev": "Status Desk · v1.0.0 stable · v1.1.0 supplied or v1.2.0 built",
        "result": "交付可运行控制台、带摘要的候选制品、接口约定、发布记录和恢复手册。",
        "at": 0
      },
      {
        "field": "正常路径",
        "ev": "gate → 10%/20 → 50%/100 → 100%/200",
        "result": "每换一次比例就采一个新窗，旧窗证明不了新比例；三窗都记录 0% 5xx、p95 86 ms，最后一窗通过才验收。",
        "at": 1
      },
      {
        "field": "拒绝与回退",
        "ev": "missing feed → no routing; 8/20 → rollback → /status 200 v1.0.0",
        "result": "拒绝时保留原权重；候选 40% 则回切、核对旧版和候选 0%。",
        "at": 2
      },
      {
        "field": "交接与边界",
        "ev": "independent operator replay · classroom release thresholds",
        "result": "接手人独立重放门禁、放量与恢复。正式服务上线前，用真实请求重新校准门槛。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "交接包里只放几张控制台截图，够吗？",
      "Is a handover with only a few console screenshots enough?"
    ],
    "options": [
      {
        "label": [
          "够，截图一目了然",
          "Yes, screenshots are clear"
        ],
        "outcome": "wrong:screens"
      },
      {
        "label": [
          "不够，要能运行的控制台、制品和可读回执",
          "No. Include the runnable console, artifact, and readable receipts"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "够，再把课堂数据写成线上结果更有说服力",
          "Yes, and present classroom data as production results"
        ],
        "outcome": "wrong:prod"
      }
    ],
    "right": "能重放，才算交到位",
    "retry": "想一想：接手人能用截图自己走一遍吗？",
    "side": [
      {
        "kind": "cards",
        "items": [
          {
            "k": "可运行控制台",
            "v": "接手人自己点",
            "tone": "mint"
          },
          {
            "k": "候选制品",
            "v": "字节 + SHA-256",
            "tone": "sky"
          },
          {
            "k": "可读回执",
            "v": "门禁 · 三窗 · 回滚 · 恢复",
            "tone": "sunshine"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对交接与边界",
    "ask": "只看这条资料：independent operator replay · classroom release thresholds。请帮我检查「交接与边界」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：接手人独立重放门禁、放量与恢复。正式服务上线前，用真实请求重新校准门槛。",
        "at": 2
      },
      {
        "text": "交接记录标清观测来自课堂运行，线上门槛另验。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，从初始状态展示一次正常发布并解释每次采样为何必要；再用业务接口回归条件回滚、逐项读回恢复证据，最后交付三份路径记录和一条待验证的边界。",
    "checks": [
      {
        "id": "replay",
        "text": "接手人能从初始状态独立放量和回滚，不用猜下一步"
      },
      {
        "id": "package",
        "text": "交接包含业务检查、正确版本、恢复回执和后续改进，且不冒充线上发布记录"
      },
      {
        "id": "why",
        "text": "解释了每一次采样为什么必要"
      },
      {
        "id": "boundary",
        "text": "写了一条尚待验证的边界：真实负载下的门槛"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：missing feed → no routing; 8/20 → rollback → /status 200 v1.0.0。请帮我检查「拒绝与回退」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "只交付截图",
        "同时提供可运行控制台、制品字节和可读回执。"
      ],
      [
        "没有独立重放",
        "让接手人从基线走正常和失败路径，并读回结果。"
      ],
      [
        "把课堂数据说成线上结果",
        "交接记录标清观测来自课堂运行，线上门槛另验。"
      ]
    ],
    "note": "候选制品 north/v1.2.0 的 SHA-256 为 d29d328f64441f40ff83e808cf449cc722c09674d88f7f0c27c406d75484956b。负责发布的人运行门禁；值班人按“停、切、验、存”处理故障。"
  },
  "wrap": {
    "transfer": "把发布手册移植到自己熟悉的只读服务，替换接口、回滚目标与门槛，并说明每项依据。"
  }
};

export const slides = buildSlides(DAY);
