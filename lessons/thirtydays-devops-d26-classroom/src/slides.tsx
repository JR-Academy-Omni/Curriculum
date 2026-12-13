import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 26: the lesson's own material (jr-ai-learning devops-course, status-desk-blocked-drill). */

const DAY: Day = {
  "welcome": {
    "hero": "完成一次门禁拒绝演练",
    "lead": "交出一个没有流量副作用的失败回执。",
    "outcome": "一张拒绝回执",
    "items": [
      [
        "失败原因",
        "缺少 STATUS_FEED"
      ],
      [
        "v1.1.0",
        "未接流量"
      ],
      [
        "v1.0.0",
        "继续服务"
      ]
    ]
  },
  "idea": {
    "title": "被拒绝，也是一种完成",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "基线",
                "s": "stable 100% · candidate 0%",
                "tone": "sky"
              },
              {
                "t": "门禁",
                "s": "STATUS_FEED absent",
                "tone": "coral"
              },
              {
                "t": "拒绝",
                "s": "指出缺失字段",
                "tone": "sunshine"
              }
            ],
            "edges": [
              "",
              ""
            ],
            "at": 0
          }
        ]
      },
      {
        "kind": "versions",
        "at": 2,
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 100,
            "tone": "mint",
            "note": "继续服务"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 0,
            "tone": "plain",
            "note": "未接流量"
          }
        ]
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 2,
        "tone": "mint",
        "text": "权重没变 → 没有需要回滚的切流"
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "补齐配置后从新门禁开始，不用旧通过回执"
      }
    ]
  },
  "rows": {
    "title": "拒绝回执四格",
    "caption": "Day 26 练习资料",
    "items": [
      {
        "field": "检查起点",
        "ev": "v1.0.0 100% · v1.1.0 0%",
        "result": "使用独立初始状态，记录路由基线。",
        "at": 0
      },
      {
        "field": "失败原因",
        "ev": "STATUS_FEED absent",
        "result": "门禁拒绝，指出所缺字段。",
        "at": 1
      },
      {
        "field": "路由副作用",
        "ev": "stable 100% · candidate 0% after reject",
        "result": "权重未变，没有需要回滚的切流。",
        "at": 2
      },
      {
        "field": "下一动作",
        "ev": "restore feed · fresh /readyz and /status",
        "result": "修正来源配置，重新运行两条探测与版本检查。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "门禁拒绝了缺配置的候选。接下来要回滚吗？",
      "The gate rejected the candidate with missing config. Do you roll back next?"
    ],
    "options": [
      {
        "label": [
          "要，出错了就回滚",
          "Yes, roll back after any failure"
        ],
        "outcome": "wrong:rollback"
      },
      {
        "label": [
          "不用，读权重确认没有切过流",
          "No. Read the weights to confirm nothing was routed"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "不用，直接拿上次的通过回执重试",
          "No. Retry using the last passing receipt"
        ],
        "outcome": "wrong:oldpass"
      }
    ],
    "right": "没切过流，就没有可回滚的",
    "retry": "看右边：拒绝以后，两版比例是多少？",
    "side": [
      {
        "kind": "versions",
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 100,
            "tone": "mint"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 0,
            "tone": "plain",
            "note": "门禁拒绝"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对路由副作用",
    "ask": "只看这条资料：stable 100% · candidate 0% after reject。请帮我检查「路由副作用」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：权重未变，没有需要回滚的切流。",
        "at": 2
      },
      {
        "text": "读权重确认没有副作用，不必回滚。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，选缺少必填配置，检查清单并执行门禁；核对候选仍为 0%，再写出重试前要补的配置项和两条业务检查。",
    "checks": [
      {
        "id": "honest",
        "text": "拒绝记录解释了失败原因，没有写成发布完成"
      },
      {
        "id": "fresh",
        "text": "重试从新的门禁开始，没用之前的通过回执"
      },
      {
        "id": "zero",
        "text": "拒绝后读了权重：稳定 100%、候选 0%"
      },
      {
        "id": "next",
        "text": "写出了要补的配置项和两条业务检查"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：STATUS_FEED absent。请帮我检查「失败原因」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "把拒绝记为上线",
        "状态写门禁拒绝，保留未切流的证据。"
      ],
      [
        "没有修正就反复重试",
        "先补状态来源再运行门禁。"
      ],
      [
        "认为需回滚",
        "读权重确认没有副作用。"
      ]
    ],
    "note": "把失败记录交给接手者前，确认他们可以根据字段名独立重现并修正。"
  },
  "wrap": {
    "transfer": "为镜像摘要不一致设计一份同样无切流的拒绝回执。"
  }
};

export const slides = buildSlides(DAY);
