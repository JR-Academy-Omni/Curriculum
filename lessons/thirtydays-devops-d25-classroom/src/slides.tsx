import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 25: the lesson's own material (jr-ai-learning devops-course, status-desk-release-permissions). */

const DAY: Day = {
  "welcome": {
    "hero": "按动作划分发布权限",
    "lead": "只读排查不需要切流权限，凭据也不进交接资料。",
    "outcome": "一张权限表",
    "items": [
      [
        "观察者",
        "只读事件和指标"
      ],
      [
        "发布人",
        "门禁通过后放量"
      ],
      [
        "值班人",
        "回滚并提交恢复回执"
      ]
    ]
  },
  "idea": {
    "title": "只读和改路由，分开给",
    "left": [
      {
        "kind": "table",
        "at": 0,
        "caption": "控制台动作",
        "head": [
          "动作",
          "类型"
        ],
        "rows": [
          {
            "cells": [
              "读清单",
              "只读"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "看日志 · 看指标",
              "只读"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "切流",
              "改路由"
            ],
            "mark": "warn"
          },
          {
            "cells": [
              "回滚",
              "改路由"
            ],
            "mark": "warn"
          }
        ]
      }
    ],
    "right": [
      {
        "kind": "cards",
        "at": 1,
        "items": [
          {
            "k": "观察者",
            "v": "只读清单、指标、事件",
            "tone": "sky"
          },
          {
            "k": "发布人",
            "v": "门禁 · 当前窗通过后放量",
            "tone": "sunshine"
          },
          {
            "k": "值班人",
            "v": "回切固定稳定版 · 恢复回执",
            "tone": "mint"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "warn",
        "text": "记录留操作者和版本，不留令牌和密码"
      }
    ]
  },
  "rows": {
    "title": "权限表四格",
    "caption": "Day 25 练习资料",
    "items": [
      {
        "field": "观察者",
        "ev": "manifest · metrics · event log",
        "result": "只读清单、指标和事件，禁止切流与回滚。",
        "at": 0
      },
      {
        "field": "发布人",
        "ev": "gate · set approved weight",
        "result": "可跑门禁并在当前窗通过后放量，拒绝过期权重。",
        "at": 1
      },
      {
        "field": "值班人",
        "ev": "rollback · verify recovery",
        "result": "可回切固定稳定版并写恢复回执，不需开放任意版本发布。",
        "at": 2
      },
      {
        "field": "审计字段",
        "ev": "actor role · action · release · weight · reason · outcome",
        "result": "为动作留角色和版本证据；剔除令牌、密码和私密地址。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "观察者要看错误率和事件，需要给他切流权限吗？",
      "The observer needs error rates and events. Does the observer need routing permission?"
    ],
    "options": [
      {
        "label": [
          "不需要，只读就够",
          "No, read-only is enough"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "给吧，省得以后再申请",
          "Yes, saves asking later"
        ],
        "outcome": "wrong:convenient"
      },
      {
        "label": [
          "大家共用一个发布账号最方便",
          "Everyone can share one release account"
        ],
        "outcome": "wrong:shared"
      }
    ],
    "right": "看指标，只需要只读",
    "retry": "想一想：看指标会改变路由吗？",
    "side": [
      {
        "kind": "table",
        "head": [
          "动作",
          "类型"
        ],
        "rows": [
          {
            "cells": [
              "看指标",
              "只读"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "看事件",
              "只读"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "切流",
              "改路由"
            ],
            "mark": "warn"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对审计字段",
    "ask": "只看这条资料：actor role · action · release · weight · reason · outcome。请帮我检查「审计字段」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：为动作留角色和版本证据；剔除令牌、密码和私密地址。",
        "at": 2
      },
      {
        "text": "仅留角色与动作证据，移除凭证。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，把每个动作分为只读或会改变路由；给三个角色分配最少动作，再检查交接字段，删去令牌、密码和内部地址。",
    "checks": [
      {
        "id": "readonly",
        "text": "读指标不需要切流权限"
      },
      {
        "id": "audit",
        "text": "回滚权限和审计都能关联到操作者及目标版本"
      },
      {
        "id": "classify",
        "text": "每个控制台动作都标了只读或改路由"
      },
      {
        "id": "secrets",
        "text": "交接字段里没有令牌、密码和内部地址"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：rollback · verify recovery。请帮我检查「值班人」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "观察者也能切流",
        "读写拆开，默认只读。"
      ],
      [
        "回滚需要全部部署权限",
        "授予单一固定目标的回切权限。"
      ],
      [
        "审计带可用令牌",
        "仅留角色与动作证据，移除凭证。"
      ]
    ],
    "note": "这是一份发布权限设计。课堂控制台不连接真实账号，也不给外部账号开权限。"
  },
  "wrap": {
    "transfer": "如果值班人员没有发布权限，设计一条可审计的临时回滚授权路径。"
  }
};

export const slides = buildSlides(DAY);
