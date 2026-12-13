import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 15: the lesson's own material (jr-ai-learning devops-course, status-desk-rollout-state-machine). */

const DAY: Day = {
  "welcome": {
    "hero": "把放量画成状态机",
    "lead": "设计一个能拦住跳步和重复执行的发布流程。",
    "outcome": "一张发布状态表",
    "items": [
      [
        "门禁通过",
        "可切 10%"
      ],
      [
        "刚切流",
        "只可观察或回滚"
      ],
      [
        "当前窗通过 / 超阈值",
        "进下一档 / 回滚"
      ]
    ]
  },
  "idea": {
    "title": "每个状态，能按哪几个键",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "GATED",
                "s": "已过门禁",
                "tone": "sky"
              },
              {
                "t": "OBSERVING",
                "s": "观察中",
                "tone": "sunshine"
              },
              {
                "t": "PASSED",
                "s": "已通过 → 下一档",
                "tone": "mint"
              }
            ],
            "edges": [
              "route(10)",
              "窗通过"
            ],
            "at": 0
          },
          {
            "nodes": [
              {
                "t": "OBSERVING",
                "s": "观察中",
                "tone": "sunshine"
              },
              {
                "t": "FAILED",
                "s": "已失败",
                "tone": "coral"
              },
              {
                "t": "rollback",
                "s": "回到 0%",
                "tone": "plain"
              },
              {
                "t": "verify-recovery",
                "s": "核对恢复",
                "tone": "plain"
              }
            ],
            "edges": [
              "超阈值",
              "",
              ""
            ],
            "at": 3
          }
        ]
      },
      {
        "kind": "cards",
        "cols": 2,
        "items": [
          {
            "k": "OBSERVING",
            "v": "只能采样或回滚，拒绝放量",
            "tone": "sunshine",
            "at": 1
          },
          {
            "k": "PASSED",
            "v": "进下一档；重复同一目标只读回结果",
            "tone": "mint",
            "at": 2
          }
        ]
      }
    ]
  },
  "rows": {
    "title": "状态转换四行",
    "caption": "Day 15 练习资料",
    "items": [
      {
        "field": "GATED",
        "ev": "weight = 0 · action = route(10)",
        "result": "合法，转为 OBSERVING(10)；清空当前观测。",
        "at": 0
      },
      {
        "field": "OBSERVING(10)",
        "ev": "action = route(50) · window missing",
        "result": "拒绝跳步；只可采样或回滚。",
        "at": 1
      },
      {
        "field": "PASSED(10)",
        "ev": "expected = 10 · action = route(50)",
        "result": "合法进入 OBSERVING(50)，重复同目标只读回结果。",
        "at": 2
      },
      {
        "field": "FAILED(10)",
        "ev": "8/20 · action = route(50) or rollback",
        "result": "拒绝 50%；允许回滚到权重 0，并独立核对恢复。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "当前是 OBSERVING(10)，窗口未采样。有人点了放量到 50%，怎么办？",
      "State is OBSERVING(10) and the window is unsampled. Someone requests 50%. What happens?"
    ],
    "options": [
      {
        "label": [
          "允许，反正迟早要放",
          "Allow it; it will happen anyway"
        ],
        "outcome": "wrong:allow"
      },
      {
        "label": [
          "拒绝跳步，只能采样或回滚",
          "Reject the skip; only sample or roll back"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "当成重试，再放一档",
          "Treat it as a retry and promote one more step"
        ],
        "outcome": "wrong:retry"
      }
    ],
    "right": "观察中，不放量",
    "retry": "看右边：观察中允许哪两个动作？",
    "side": [
      {
        "kind": "cards",
        "items": [
          {
            "k": "OBSERVING(10)",
            "v": "窗口：未采样",
            "tone": "sunshine"
          },
          {
            "k": "允许",
            "v": "采样 · 回滚",
            "tone": "mint"
          },
          {
            "k": "请求",
            "v": "route(50)",
            "tone": "coral"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对失败状态",
    "ask": "只看这条资料：8/20 · action = route(50) or rollback。请帮我检查「FAILED(10)」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：拒绝 50%；允许回滚到权重 0，并独立核对恢复。",
        "at": 2
      },
      {
        "text": "放量请求带目标权重与预期当前权重，重复请求只读回。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，对照门禁、切入流量、观察、继续放量和回滚按钮，选一个状态写出可用操作；再重放首次切流和窗口失败。",
    "checks": [
      {
        "id": "noillegal",
        "text": "未采样或失败状态没有合法的放量转换"
      },
      {
        "id": "idempotent",
        "text": "重复发出同一个目标权重不会跳档"
      },
      {
        "id": "replay",
        "text": "重放了首次切流和窗口失败，都跳不到 100%"
      },
      {
        "id": "rollback",
        "text": "失败分支有 rollback → verify-recovery 两条转换"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一行）",
    "copy": "只看这条资料：action = route(50) · window missing。请帮我检查「OBSERVING(10)」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "任何状态都能调用放量",
        "只让 PASSED 对应的下一档进入。"
      ],
      [
        "重试变成再放一档",
        "请求带目标权重与预期当前权重，重复只读回。"
      ],
      [
        "失败分支没有撤回动作",
        "添加 rollback → verify-recovery 两条转换。"
      ]
    ],
    "note": "关键转换是 GATED → OBSERVING → PASSED 或 FAILED。观察状态禁止放量；失败状态只允许撤回。"
  },
  "wrap": {
    "transfer": "有两名操作者同时请求放量时，写出拒绝过期指令的版本条件。"
  }
};

export const slides = buildSlides(DAY);
