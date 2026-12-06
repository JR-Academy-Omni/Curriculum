import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 24: the lesson's own material (jr-ai-learning devops-course, status-desk-data-change-window). */

const DAY: Day = {
  "welcome": {
    "hero": "给数据变更留回退窗口",
    "lead": "遇到结构变化时，先判断旧应用还能不能读新数据。",
    "outcome": "一份兼容发布草案",
    "items": [
      [
        "第一步",
        "加 availability，保留 state"
      ],
      [
        "中间",
        "验证两版都能读"
      ],
      [
        "最后",
        "回退窗口关闭后单独删 state"
      ]
    ]
  },
  "idea": {
    "title": "先加，再迁，最后删",
    "left": [
      {
        "kind": "versions",
        "at": 0,
        "items": [
          {
            "name": "v1.0.0",
            "role": "读 state",
            "pct": 90,
            "tone": "mint"
          },
          {
            "name": "下一版",
            "role": "读 availability",
            "pct": 10,
            "tone": "sky",
            "note": "两版同时运行"
          }
        ]
      },
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "添加",
                "s": "加 availability",
                "tone": "sky"
              },
              {
                "t": "迁移",
                "s": "补齐旧记录",
                "tone": "sunshine"
              },
              {
                "t": "删除",
                "s": "另发一次删 state",
                "tone": "coral"
              }
            ],
            "edges": [
              "",
              "回退窗口关闭后"
            ],
            "at": 1
          }
        ]
      }
    ],
    "right": [
      {
        "kind": "code",
        "at": 2,
        "caption": "status-shapes.json",
        "text": "\"old\":      { \"state\": \"operational\" }\n\"expanded\": { \"state\": \"operational\",\n              \"availability\": \"operational\" }\n\"final\":    { \"availability\": \"operational\" }"
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "warn",
        "text": "删了 state，就不能直接回切 v1.0.0"
      }
    ]
  },
  "rows": {
    "title": "兼容发布四格",
    "caption": "Day 24 练习资料",
    "items": [
      {
        "field": "旧版契约",
        "ev": "{\"state\":\"operational\"}",
        "result": "v1.0.0 仍读 state，先保留该字段。",
        "at": 0
      },
      {
        "field": "扩展格式",
        "ev": "{\"state\":\"operational\",\"availability\":\"operational\"}",
        "result": "加 availability 并校验两字段一致；新旧版本均读得到。",
        "at": 1
      },
      {
        "field": "迁移验证",
        "ev": "older records may not contain availability",
        "result": "补齐历史数据，候选暂保留 state 回退读取；验收含旧、双字段和不一致样本。",
        "at": 2
      },
      {
        "field": "删除边界",
        "ev": "{\"availability\":\"operational\"}",
        "result": "等旧版退出且回退窗口关闭，另发一次删除 state；之后不能直接回切到 v1.0.0。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "能不能在同一次发布里，直接把 state 改名为 availability？",
      "Can one release simply rename state to availability?"
    ],
    "options": [
      {
        "label": [
          "能，改名最干净",
          "Yes, renaming is cleanest"
        ],
        "outcome": "wrong:rename"
      },
      {
        "label": [
          "先删 state，再迁移数据",
          "Delete state first, then migrate"
        ],
        "outcome": "wrong:deletefirst"
      },
      {
        "label": [
          "不能，先加新字段，迁移后再单独删除",
          "No. Add the new field, migrate, then remove separately"
        ],
        "outcome": "correct"
      }
    ],
    "right": "两版同时在读",
    "retry": "想一想：放量时谁还在读 state？",
    "side": [
      {
        "kind": "versions",
        "items": [
          {
            "name": "v1.0.0",
            "role": "读 state",
            "pct": 90,
            "tone": "mint"
          },
          {
            "name": "下一版",
            "role": "读 availability",
            "pct": 10,
            "tone": "sky"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对删除边界",
    "ask": "只看这条资料：{\"availability\":\"operational\"}。请帮我检查「删除边界」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：等旧版退出且回退窗口关闭，另发一次删除 state；之后不能直接回切到 v1.0.0。",
        "at": 2
      },
      {
        "text": "迁移后要回切，先用旧版本复查当前数据可读性。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 打开格式练习，写出旧版和新版各读哪个字段；列出添加、迁移、停用三个独立步骤，给每一步写回退条件，标出哪一步以后不能直接回切旧版。",
    "checks": [
      {
        "id": "bothread",
        "text": "分批放量时新旧版本读同一份数据都成功"
      },
      {
        "id": "closewindow",
        "text": "删旧字段前有可核验的迁移与回退窗口关闭条件"
      },
      {
        "id": "steps",
        "text": "添加、迁移、停用是三个独立步骤"
      },
      {
        "id": "samples",
        "text": "验收用了旧、双字段和不一致三种输入"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一格）",
    "copy": "只看这条资料：older records may not contain availability。请帮我检查「迁移验证」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "同一发布先删除再迁移",
        "先扩展，再迁移，最后单独删除。"
      ],
      [
        "只测新记录",
        "用旧、双字段及不一致三种输入做验收。"
      ],
      [
        "迁移后盲目回切",
        "用旧版本复查当前数据可读性，再决定回退。"
      ]
    ],
    "note": "当前课堂路由没有数据库。此包是下一次数据结构变更的完整兼容设计练习。"
  },
  "wrap": {
    "transfer": "把字段改名换成给旧记录加必填值，设计默认值和异常记录处理。"
  }
};

export const slides = buildSlides(DAY);
