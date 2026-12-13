import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 6: the lesson's own material (jr-ai-learning devops-course, status-desk-runtime-config). */

const DAY: Day = {
  "welcome": {
    "hero": "验证启动配置",
    "lead": "在路由变更之前，查出必填配置有没有缺。",
    "outcome": "一份配置门禁记录",
    "items": [
      [
        "缺失",
        "STATUS_FEED"
      ],
      [
        "门禁",
        "候选被拒绝"
      ],
      [
        "流量",
        "v1.0.0 仍接收 100%"
      ]
    ]
  },
  "idea": {
    "title": "两份配置，只差一项",
    "left": [
      {
        "kind": "code",
        "at": 0,
        "caption": "缺少必填配置",
        "text": "{}"
      },
      {
        "kind": "code",
        "at": 0,
        "caption": "正常候选版",
        "text": "{\"STATUS_FEED\":\"current\"}"
      },
      {
        "kind": "note",
        "at": 1,
        "tone": "warn",
        "text": "门禁：missing configuration → rejected"
      }
    ],
    "right": [
      {
        "kind": "versions",
        "at": 2,
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 100,
            "tone": "mint",
            "note": "拒绝前后都是 100%"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 0,
            "tone": "plain",
            "note": "进不了 10%"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "只记缺少的键名，不记私密值"
      }
    ]
  },
  "rows": {
    "title": "配置门禁四格",
    "caption": "Day 6 练习资料",
    "items": [
      {
        "field": "配置差异",
        "ev": "bad: {} · healthy: {\"STATUS_FEED\":\"current\"}",
        "result": "失败版缺少 STATUS_FEED；正常版绑定 current 状态来源。",
        "at": 0
      },
      {
        "field": "门禁结果",
        "ev": "missing configuration → rejected",
        "result": "门禁拒绝，原因写缺少 STATUS_FEED，无需记录凭证。",
        "at": 1
      },
      {
        "field": "权重读回",
        "ev": "v1.0.0 100% · v1.1.0 0%",
        "result": "没有流量变更，稳定版仍为 100%。",
        "at": 2
      },
      {
        "field": "纠正和重试",
        "ev": "healthy → gate",
        "result": "重新开始、选正常候选；新门禁验证两个业务探测，才允许切入 10%。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "门禁因缺少 STATUS_FEED 拒绝了候选。现在要回滚吗？",
      "The gate rejected the candidate for a missing STATUS_FEED. Do you roll back now?"
    ],
    "options": [
      {
        "label": [
          "不用：先读比例，没切过流，修好重跑门禁",
          "No. Read the weights; nothing was routed, so fix and rerun the gate"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "要，马上回滚",
          "Yes, roll back right away"
        ],
        "outcome": "wrong:rollback"
      },
      {
        "label": [
          "先用生产凭证把缺的项填上",
          "First fill the gap with a production credential"
        ],
        "outcome": "wrong:secret"
      }
    ],
    "right": "门禁没切流，不用回滚",
    "retry": "想一想：流量动过吗？",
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
            "tone": "plain"
          }
        ]
      },
      {
        "kind": "note",
        "tone": "warn",
        "text": "missing configuration → rejected"
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对门禁结果",
    "ask": "只看这条资料：missing configuration → rejected。请帮我检查「门禁结果」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：门禁拒绝，原因写缺少 STATUS_FEED，无需记录凭证。",
        "at": 2
      },
      {
        "text": "修好配置后重跑门禁，读取新回执后再切流。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，切到缺少必填配置，记下缺的键名，运行门禁；再重新开始、选正常候选，比较两次结果。",
    "checks": [
      {
        "id": "reason",
        "text": "错误指出缺的是 STATUS_FEED，并写了修复方向"
      },
      {
        "id": "weights",
        "text": "门禁失败前后，稳定版都是 100%"
      },
      {
        "id": "nosecret",
        "text": "记录里只有键名，没有私密值和凭证"
      },
      {
        "id": "retry",
        "text": "重试从新门禁开始，两个业务探测通过才允许 10%"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：v1.0.0 100% · v1.1.0 0%。请帮我检查「权重读回」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "尝试用生产凭证填缺项",
        "只填课程状态来源，记录键名即可。"
      ],
      [
        "修完配置直接切流",
        "重跑门禁，读取新回执后再切流。"
      ],
      [
        "门禁拒绝时发起回滚",
        "先读权重；没切过流量，只需修正并重试。"
      ]
    ],
    "note": "材料里的两份配置可用同一套门禁比较；唯一差异是 STATUS_FEED 是否存在。"
  },
  "wrap": {
    "transfer": "把必填项改成只读索引地址，写出缺失与地址不可达各自的提示。"
  }
};

export const slides = buildSlides(DAY);
