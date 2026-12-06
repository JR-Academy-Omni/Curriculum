import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 19: the lesson's own material (jr-ai-learning devops-course, status-desk-slo). */

const DAY: Day = {
  "welcome": {
    "hero": "把放量阈值与服务目标分开",
    "lead": "用请求定义服务指标，用明确的观察周期表达服务目标。",
    "outcome": "一张 SLO 卡",
    "items": [
      [
        "SLI",
        "成功 /status ÷ 有效 /status"
      ],
      [
        "SLO",
        "滚动 30 天 ≥ 99.9%"
      ],
      [
        "错误预算",
        "10 万次有效查询 → 100 次"
      ]
    ]
  },
  "idea": {
    "title": "短窗门槛和月度目标",
    "left": [
      {
        "kind": "formula",
        "at": 0,
        "small": "SLI",
        "text": "成功 /status ÷ 有效 /status"
      },
      {
        "kind": "formula",
        "at": 1,
        "small": "SLO",
        "text": "滚动 30 天 ≥ 99.9%"
      },
      {
        "kind": "formula",
        "at": 2,
        "small": "错误预算",
        "text": "100,000 × (1 − 99.9%) = 100 次"
      }
    ],
    "right": [
      {
        "kind": "cards",
        "at": 3,
        "items": [
          {
            "k": "短窗放量门禁",
            "v": "候选 5xx ≤ 5%，管能不能放量",
            "tone": "sky"
          },
          {
            "k": "30 天服务目标",
            "v": "成功率 ≥ 99.9%，管服务好不好",
            "tone": "mint"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "一次短窗通过，证明不了整个月"
      }
    ]
  },
  "rows": {
    "title": "SLO 卡四格",
    "caption": "Day 19 练习资料 · 30 天请求表",
    "items": [
      {
        "field": "成功",
        "ev": "GET /status · 99,920 eligible successes",
        "result": "分子 99,920，要求状态查询正确。",
        "at": 0
      },
      {
        "field": "失败与排除",
        "ev": "80 eligible failures · 20 unknown-path 404s",
        "result": "计入 80 次失败；未知路径 404 不纳入 100,000 次有效查询。",
        "at": 1
      },
      {
        "field": "目标",
        "ev": "99.9% · rolling 30 days",
        "result": "SLI = 99,920 / 100,000 = 99.92% · SLO ≥ 99.9%",
        "at": 2
      },
      {
        "field": "剩余预算",
        "ev": "100,000 × 0.001 = 100 · 80 used",
        "result": "剩 20 次；短窗候选 5% 是另一条放量门禁。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "这个月有 20 次未知路径的 404。要算进服务失败吗？",
      "This month had 20 unknown-path 404s. Do they count as service failures?"
    ],
    "options": [
      {
        "label": [
          "算，404 也是失败",
          "Yes, a 404 is a failure"
        ],
        "outcome": "wrong:allfail"
      },
      {
        "label": [
          "算成成功，反正服务没坏",
          "Count them as successes"
        ],
        "outcome": "wrong:success"
      },
      {
        "label": [
          "不算，它们不是有效的状态查询",
          "No. They are not eligible /status requests"
        ],
        "outcome": "correct"
      }
    ],
    "right": "先过滤，再计算",
    "retry": "看右边：这一行的 eligible 写的是什么？",
    "side": [
      {
        "kind": "code",
        "caption": "service-window.csv",
        "text": "window_days,route,outcome,count,eligible\n30,/status,success,99920,true\n30,/status,failure,80,true\n30,/missing,not_found,20,false"
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对剩余预算",
    "ask": "只看这条资料：100,000 × 0.001 = 100 · 80 used。请帮我检查「剩余预算」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：剩 20 次；短窗候选 5% 是另一条放量门禁。",
        "at": 2
      },
      {
        "text": "写 100 次允许、80 次已用、20 次剩余，不只抄百分比。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 打开 30 天请求表，定义纳入统计的路径并说明未知路径为何不算；计算 100,000 × (1 − 99.9%)，再另列短窗放量门槛。",
    "checks": [
      {
        "id": "formula",
        "text": "SLO 有可计算的分子、分母和周期"
      },
      {
        "id": "budget",
        "text": "100 次错误预算对应给定的 100,000 次请求"
      },
      {
        "id": "exclude",
        "text": "写了未知路径 404 不算有效查询的理由"
      },
      {
        "id": "separate",
        "text": "短窗放量门槛另列，没写成月度目标"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一格）",
    "copy": "只看这条资料：80 eligible failures · 20 unknown-path 404s。请帮我检查「失败与排除」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "把 404 计入服务失败",
        "先按约定的有效 /status 请求过滤。"
      ],
      [
        "把 5% 写成月度目标",
        "月度 SLO 写 99.9% 成功，短窗门禁独立。"
      ],
      [
        "剩余预算只抄百分比",
        "写 100 次允许、80 次已用、20 次剩余。"
      ]
    ],
    "note": "这份 30 天请求表独立于控制台短窗。不能把 200 次练习请求写成月度数据。"
  },
  "wrap": {
    "transfer": "把目标改成 99.95%，重新算预算，并写出剩余 20 次时的发布决策依据。"
  }
};

export const slides = buildSlides(DAY);
