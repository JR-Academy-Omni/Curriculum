import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 5: the lesson's own material (jr-ai-learning devops-course, status-desk-release-scope). */

const DAY: Day = {
  "welcome": {
    "hero": "给发布设定边界",
    "lead": "在部署之前，约定影响范围、停止条件和撤回方式。",
    "outcome": "一张发布卡",
    "items": [
      [
        "候选 · 目标",
        "v1.1.0 · /status"
      ],
      [
        "首次放量",
        "10%，异常就停止放量"
      ],
      [
        "撤回",
        "回切 v1.0.0，复核版本和状态码"
      ]
    ]
  },
  "idea": {
    "title": "一张发布卡",
    "left": [
      {
        "kind": "cards",
        "cols": 2,
        "items": [
          {
            "k": "范围",
            "v": "只发布 GET /status 读接口；不碰数据库和通知",
            "tone": "sky",
            "at": 0
          },
          {
            "k": "首次放量",
            "v": "门禁通过后，v1.1.0 从 0% 切到 10%",
            "tone": "mint",
            "at": 1
          },
          {
            "k": "停止条件",
            "v": "样本不足先补证据；超门槛且稳定版正常就回切",
            "tone": "coral",
            "at": 2
          },
          {
            "k": "回切",
            "v": "回到 v1.0.0，复核 /status 200 和版本",
            "tone": "sunshine",
            "at": 3
          }
        ]
      },
      {
        "kind": "formula",
        "at": 2,
        "small": "停止条件门槛",
        "text": "n ≥ 20 · 5xx ≤ 5% · p95 ≤ 200 ms"
      }
    ]
  },
  "rows": {
    "title": "发布卡四格",
    "caption": "Day 5 练习资料",
    "items": [
      {
        "field": "用户范围",
        "ev": "GET /status · read-only",
        "result": "只发布 Status Desk 的读取接口；不变更数据库和通知。",
        "at": 0
      },
      {
        "field": "首次变更",
        "ev": "v1.1.0 · 0 → 10%",
        "result": "发布人门禁通过后将候选从 0% 切到 10%，记录权重。",
        "at": 1
      },
      {
        "field": "停止条件",
        "ev": "n ≥ 20 · 5xx ≤ 5% · p95 ≤ 200ms",
        "result": "样本不足先补证据；候选超任一阈值且稳定版正常时回切。",
        "at": 2
      },
      {
        "field": "恢复条件",
        "ev": "v1.0.0 · 100% · /status",
        "result": "值班人读回候选 0%，再验证 /status 200 和版本 v1.0.0。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "发布卡上，回退版本应该什么时候定下来？",
      "On the release card, when should the rollback target be fixed?"
    ],
    "options": [
      {
        "label": [
          "失败以后再挑一个",
          "Pick one after a failure"
        ],
        "outcome": "wrong:late"
      },
      {
        "label": [
          "切流之前就固定 v1.0.0",
          "Pin v1.0.0 before routing changes"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "不用回退，修好再发",
          "No rollback; fix and redeploy"
        ],
        "outcome": "wrong:none"
      }
    ],
    "right": "切流前就定好回退目标",
    "retry": "想一想：出了事临时去挑，来得及吗？",
    "side": [
      {
        "kind": "versions",
        "items": [
          {
            "name": "v1.0.0",
            "role": "回退目标",
            "pct": 100,
            "tone": "mint",
            "note": "切流前固定"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 0,
            "tone": "plain",
            "note": "门禁通过后到 10%"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对停止条件",
    "ask": "只看这条资料：n ≥ 20 · 5xx ≤ 5% · p95 ≤ 200ms。请帮我检查「停止条件」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：样本不足先补证据；候选超任一阈值且稳定版正常时回切。",
        "at": 2
      },
      {
        "text": "每个停止条件后面跟一个明确动作，不只写“失败就处理”。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，抄下初始放量和门槛，把读路径和两个版本写进发布范围，写明谁执行放量。",
    "checks": [
      {
        "id": "action",
        "text": "每个停止条件后面都跟一个明确动作"
      },
      {
        "id": "verify",
        "text": "恢复复核同时验证 HTTP 200 和 v1.0.0"
      },
      {
        "id": "scope",
        "text": "范围只含读路径，列出了不包含的数据库写入和通知"
      },
      {
        "id": "roles",
        "text": "写明谁切流、谁读回并验证恢复"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：v1.0.0 · 100% · /status。请帮我检查「恢复条件」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "自动包括数据库写入",
        "另开范围并定义迁移和回退条件。"
      ],
      [
        "失败后才选回退版",
        "切流前固定原稳定版 v1.0.0。"
      ],
      [
        "只写发布失败就处理",
        "写阈值、停止条件、执行角色和恢复证据。"
      ]
    ],
    "note": "批准变更前，交接者应能从这张发布卡独立回答影响范围、谁切流、何时停和如何验收。"
  },
  "wrap": {
    "transfer": "如果后续要删除一个数据库字段，另列兼容窗口和恢复条件。"
  }
};

export const slides = buildSlides(DAY);
