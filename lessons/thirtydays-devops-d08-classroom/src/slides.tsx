import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 8: the lesson's own material (jr-ai-learning devops-course, status-desk-runtime-package). */

const DAY: Day = {
  "welcome": {
    "hero": "把运行物与构建输入分开",
    "lead": "设计一个能重建、又容易核对的运行包。",
    "outcome": "一份发布目录设计",
    "items": [
      [
        "运行包",
        "服务入口与受控依赖"
      ],
      [
        "独立存放",
        "门禁记录与交接手册"
      ],
      [
        "留在运行环境",
        "环境凭证"
      ]
    ]
  },
  "idea": {
    "title": "三堆东西，分开放",
    "left": [
      {
        "kind": "cards",
        "cols": 3,
        "items": [
          {
            "k": "构建输入",
            "v": "service · version · feed · behavior，按固定顺序输出 JSON",
            "tone": "sky",
            "at": 1
          },
          {
            "k": "运行物",
            "v": "status-desk-v1.2.0.json，路由器读 version、feed、behavior",
            "tone": "mint",
            "at": 2
          },
          {
            "k": "验收与交接",
            "v": "SHA-256 摘要、门禁回执、交接手册，单独存放",
            "tone": "sunshine",
            "at": 0
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "warn",
        "text": "不进包：credentials 留在运行环境 · personal.log 删掉 · notes.md 放交接目录"
      }
    ]
  },
  "rows": {
    "title": "发布目录四格",
    "caption": "Day 8 练习资料",
    "items": [
      {
        "field": "构建输入",
        "ev": "service · version · feed · behavior",
        "result": "将四个声明字段作为输入，按固定字段顺序输出 JSON。",
        "at": 0
      },
      {
        "field": "运行物",
        "ev": "status-desk-v1.2.0.json · 97 bytes",
        "result": "运行物只有服务声明 JSON，内置路由器读取 version、feed、behavior。",
        "at": 1
      },
      {
        "field": "验收与交接",
        "ev": "SHA-256 d29d328f64441f40ff83e808cf449cc722c09674d88f7f0c27c406d75484956b · /readyz · /status",
        "result": "单独记录摘要和门禁回执，读回 v1.2.0 的两个 200。",
        "at": 2
      },
      {
        "field": "运行边界",
        "ev": "notes.md · credentials · personal.log",
        "result": "手册留在交接目录；凭证和个人日志均不进入包，构建缓存和开发工具也不进运行依赖。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "personal.log 和凭证，应该放在哪儿？",
      "Where do personal.log and credentials go?"
    ],
    "options": [
      {
        "label": [
          "打进运行包，方便排查",
          "Into the runtime package, for debugging"
        ],
        "outcome": "wrong:pack"
      },
      {
        "label": [
          "都不进运行包：凭证留在运行环境，日志删掉",
          "Neither goes in: credentials stay in the runtime environment, the log is removed"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "写进服务声明 JSON",
          "Into the service declaration JSON"
        ],
        "outcome": "wrong:json"
      }
    ],
    "right": "凭证和个人日志不进包",
    "retry": "想一想：谁拿到运行包，就拿到了里面的一切",
    "side": [
      {
        "kind": "table",
        "head": [
          "东西",
          "放哪儿"
        ],
        "rows": [
          {
            "cells": [
              "status-desk-v1.2.0.json",
              "运行包"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "notes.md",
              "交接目录"
            ],
            "mark": ""
          },
          {
            "cells": [
              "credentials",
              "？"
            ],
            "mark": "warn"
          },
          {
            "cells": [
              "personal.log",
              "？"
            ],
            "mark": "warn"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对运行边界",
    "ask": "只看这条资料：notes.md · credentials · personal.log。请帮我检查「运行边界」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：手册留在交接目录；凭证和个人日志均不进入包。",
        "at": 2
      },
      {
        "text": "凭证留在运行环境，只保存安全的来源名。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 打开今天的材料，分成构建输入、运行依赖、验收记录三组；标出运行入口和外部配置，删掉个人日志和私密配置。",
    "checks": [
      {
        "id": "point",
        "text": "接手者能指出哪个文件运行服务、哪个说明怎么验证"
      },
      {
        "id": "nocreds",
        "text": "运行包不含凭证，构建缓存和开发工具不进运行依赖"
      },
      {
        "id": "groups",
        "text": "材料分成构建输入、运行依赖、验收记录三组"
      },
      {
        "id": "digest",
        "text": "摘要来自当前构建，读回了 v1.2.0 的两个 200"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一格）",
    "copy": "只看这条资料：status-desk-v1.2.0.json · 97 bytes。请帮我检查「运行物」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "把验收日志装进运行物",
        "用制品和证据两条路径分别维护。"
      ],
      [
        "写死个人凭证",
        "把凭证留在运行环境，只保存安全的来源名。"
      ],
      [
        "更换制品后复用旧摘要",
        "从当前构建字节重新计算摘要并读回验证。"
      ]
    ],
    "note": "这个包交给课堂内置运行器。独立 Python 附件用于核对接口约定，不是浏览器路由器的部署依赖。"
  },
  "wrap": {
    "transfer": "如果容器构建需要编译器，画出编译阶段和运行阶段之间唯一需要交付的内容。"
  }
};

export const slides = buildSlides(DAY);
