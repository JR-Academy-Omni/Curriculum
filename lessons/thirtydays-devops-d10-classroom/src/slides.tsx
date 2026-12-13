import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 10: the lesson's own material (jr-ai-learning devops-course, status-desk-release-gate). */

const DAY: Day = {
  "welcome": {
    "hero": "把检查串成发布门禁",
    "lead": "给发布自动化规定：满足什么条件，才能进入下一步。",
    "outcome": "一张门禁决策表",
    "items": [
      [
        "顺序",
        "版本与配置 → 就绪 → 业务响应"
      ],
      [
        "通过",
        "允许 10%"
      ],
      [
        "任一失败",
        "保持原路由，留回执"
      ]
    ]
  },
  "idea": {
    "title": "门禁的四步",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "版本与配置",
                "s": "STATUS_FEED",
                "tone": "sky"
              },
              {
                "t": "就绪",
                "s": "/readyz",
                "tone": "sky"
              },
              {
                "t": "业务响应",
                "s": "/status",
                "tone": "sky"
              },
              {
                "t": "允许 10%",
                "s": "下一步",
                "tone": "mint"
              }
            ],
            "edges": [
              "",
              "",
              "通过"
            ],
            "at": 0
          },
          {
            "nodes": [
              {
                "t": "任一失败",
                "s": "拒绝",
                "tone": "coral"
              },
              {
                "t": "保持原路由",
                "s": "stable 100%",
                "tone": "plain"
              },
              {
                "t": "留回执",
                "s": "原因 · 版本",
                "tone": "plain"
              }
            ],
            "muted": true,
            "at": 1
          }
        ]
      },
      {
        "kind": "note",
        "at": 2,
        "tone": "sun",
        "text": "门禁只读：通过只开放下一步，候选仍是 0%"
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "mint",
        "text": "通过和失败，都要留回执"
      }
    ]
  },
  "rows": {
    "title": "门禁决策四格",
    "caption": "Day 10 练习资料",
    "items": [
      {
        "field": "输入验证",
        "ev": "STATUS_FEED present · expected v1.1.0",
        "result": "缺必填项或版本不符，拒绝候选且保持原路由。",
        "at": 0
      },
      {
        "field": "探测顺序",
        "ev": "/readyz → /status",
        "result": "先就绪，再校验业务状态、feed 和响应版本。",
        "at": 1
      },
      {
        "field": "通过回执",
        "ev": "healthy: 200 / 200 · candidate 0%",
        "result": "门禁通过只开放下一步，候选仍是 0%；发布人读到这张回执，才批准切到 10%。",
        "at": 2
      },
      {
        "field": "失败回执",
        "ev": "missing config: rejected · stable 100%",
        "result": "记录失败原因；修复后从门禁起重新验证；不发送用户流量。门禁只读，可安全重跑；切流会改变流量，不随手重试。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "门禁刚刚通过。候选版现在接多少流量？",
      "The gate just passed. How much traffic does the candidate take now?"
    ],
    "options": [
      {
        "label": [
          "10%，门禁通过就自动切",
          "10%; a passed gate routes automatically"
        ],
        "outcome": "wrong:auto"
      },
      {
        "label": [
          "0%，门禁只开放下一步",
          "0%; the gate only opens the next step"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "100%，通过就全量",
          "100%; passing means full rollout"
        ],
        "outcome": "wrong:full"
      }
    ],
    "right": "门禁只读，候选还是 0%",
    "retry": "想一想：门禁有切流的权限吗？",
    "side": [
      {
        "kind": "code",
        "caption": "通过回执",
        "text": "healthy: 200 / 200\ncandidate 0%"
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对失败回执",
    "ask": "只看这条资料：missing config: rejected · stable 100%。请帮我检查「失败回执」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：记录失败原因；修复后从门禁起重新验证；不发送用户流量。",
        "at": 2
      },
      {
        "text": "保留失败检查、版本和最后不变的权重；失败分支无需回滚。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，写下门禁顺序和每步证据；用正常候选重放通过分支，用缺配置重放失败分支。",
    "checks": [
      {
        "id": "nosideeffect",
        "text": "缺配置时没有切流动作，原版本继续服务"
      },
      {
        "id": "who",
        "text": "写明谁看到哪一条证据才批准下一步"
      },
      {
        "id": "order",
        "text": "门禁顺序写全：配置 → 就绪 → 业务响应 → 允许 10%"
      },
      {
        "id": "retry",
        "text": "标出哪些动作可安全重试，哪些会改变流量"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：healthy: 200 / 200 · candidate 0%。请帮我检查「通过回执」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "门禁直接改变路由",
        "拆成只读门禁和单独的切流操作。"
      ],
      [
        "重试时复用旧门禁",
        "以新输入运行完整门禁并记录新回执。"
      ],
      [
        "探测失败无原因",
        "保留失败检查、版本和最后不变的权重。"
      ]
    ],
    "note": "通过和失败都必须留回执。失败分支无需回滚，因为门禁没有切流权限。"
  },
  "wrap": {
    "transfer": "若业务探测超时，规定一次有界重试和最终停止条件。"
  }
};

export const slides = buildSlides(DAY);
