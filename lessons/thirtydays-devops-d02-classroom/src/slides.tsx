import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 2: the lesson's own material (jr-ai-learning devops-course, status-desk-http-contract). */

const DAY: Day = {
  "welcome": {
    "hero": "写下 HTTP 响应约定",
    "lead": "让验收发现错误状态码、错版本和无效的业务响应。",
    "outcome": "一张三条验收的接口表",
    "items": [
      [
        "成功",
        "/status → 200 · operational · 版本"
      ],
      [
        "未知路径",
        "→ 404"
      ],
      [
        "数据源不可用",
        "/status → 503"
      ]
    ]
  },
  "idea": {
    "title": "一张接口表",
    "left": [
      {
        "kind": "table",
        "at": 0,
        "caption": "接口表",
        "head": [
          "请求路径",
          "预期状态码",
          "业务字段",
          "响应版本"
        ],
        "rows": [
          {
            "cells": [
              "GET /status",
              "200",
              "state operational · feed current",
              "v1.1.0"
            ],
            "mark": "ok",
            "at": 1
          },
          {
            "cells": [
              "GET /missing",
              "404",
              "error not_found",
              "v1.1.0"
            ],
            "mark": "warn",
            "at": 1
          },
          {
            "cells": [
              "GET /status",
              "503",
              "error feed_unavailable",
              "v1.1.0"
            ],
            "mark": "bad",
            "at": 2
          }
        ]
      },
      {
        "kind": "formula",
        "at": 3,
        "small": "验收次序",
        "text": "路径 → 状态码 → 版本 → 业务字段",
        "hi": "任何一项不符就暂停"
      }
    ]
  },
  "rows": {
    "title": "四行验收",
    "caption": "Day 2 练习资料",
    "items": [
      {
        "field": "GET /status",
        "ev": "healthy · v1.1.0 · 200 · {\"state\":\"operational\",\"feed\":\"current\"}",
        "result": "接受：200，版本是候选 v1.1.0，state 与 feed 都符合约定。",
        "at": 0
      },
      {
        "field": "GET /missing",
        "ev": "v1.1.0 · 404 · {\"error\":\"not_found\"}",
        "result": "拒绝未知路径，保留 404 并检查请求路由。",
        "at": 1
      },
      {
        "field": "GET /status",
        "ev": "v1.1.0 · 503 · {\"error\":\"feed_unavailable\"}",
        "result": "业务暂不可用；保留 503，检查数据来源和出错版本。",
        "at": 2
      },
      {
        "field": "错误版本",
        "ev": "expected v1.1.0 · received 200 from v1.0.0",
        "result": "验收失败；确认请求直接送到了候选，而非稳定版。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "候选版验收：返回 200、字段都对，可响应版本是 v1.0.0。能通过吗？",
      "Candidate acceptance: 200 and correct fields, but the response release is v1.0.0. Does it pass?"
    ],
    "options": [
      {
        "label": [
          "能，200 就是成功",
          "Yes, 200 means success"
        ],
        "outcome": "wrong:only200"
      },
      {
        "label": [
          "能，业务字段都对就行",
          "Yes, the business fields are right"
        ],
        "outcome": "wrong:fields"
      },
      {
        "label": [
          "不能，版本不对，要直连候选版再验",
          "No. The release is wrong; probe the candidate directly"
        ],
        "outcome": "correct"
      }
    ],
    "right": "版本不对，验收失败",
    "retry": "看右边：期望的版本和收到的版本一样吗？",
    "side": [
      {
        "kind": "code",
        "caption": "第四行资料",
        "text": "expected  v1.1.0\nreceived  200 from v1.0.0"
      }
    ]
  },
  "demo": {
    "title": "请 AI 审一行",
    "ask": "只看这条资料：expected v1.1.0 · received 200 from v1.0.0。请帮我检查「错误版本」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：验收失败；确认请求直接送到了候选，而非稳定版。",
        "at": 2
      },
      {
        "text": "回到直连候选地址验证，回执保留期望与实际版本。",
        "at": 3
      }
    ],
    "panels": [
      {
        "label": "看一次不通过",
        "title": "返回 200，也可能不通过",
        "blocks": [
          {
            "kind": "table",
            "caption": "拿期望和实际对一遍",
            "head": [
              "",
              "状态码",
              "响应版本"
            ],
            "rows": [
              {
                "cells": [
                  "期望",
                  "200",
                  "v1.1.0"
                ]
              },
              {
                "cells": [
                  "实际收到",
                  "200",
                  "v1.0.0"
                ],
                "mark": "bad"
              }
            ]
          },
          {
            "kind": "text",
            "title": "怎么判",
            "lines": [
              "状态码对上了，版本没对上：回话的是稳定版，不是要上线的候选版。",
              "结论：不通过。"
            ]
          },
          {
            "kind": "text",
            "title": "工作稿“版本不对”下面就这样写",
            "lines": [
              "期望 v1.1.0，实际收到 v1.0.0 返回的 200。验收不通过。下一步：直接请求候选版的地址再验一次，把期望版本和实际版本都记下来。"
            ]
          }
        ]
      }
    ]
  },
  "practice": {
    "task": "新版本上线前，确认回话的真是 v1.1.0、业务数据也对。四条回应各写一行：路径、状态码、业务字段、响应版本、过不过。",
    "checks": [
      {
        "id": "version",
        "text": "200 但版本错误的那一行，结论是验收失败"
      },
      {
        "id": "split",
        "text": "404 和 503 分开写原因和排查方向"
      },
      {
        "id": "columns",
        "text": "每行都有路径、状态码、业务字段、响应版本"
      },
      {
        "id": "fields",
        "text": "成功那行不只断言 200，还查了 state 和 feed"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一行）",
    "copy": "只看这条资料：v1.1.0 · 503 · {\"error\":\"feed_unavailable\"}。请帮我检查「GET /status」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "where": "做法 · 看发布清单和练习资料，写在 day-2-worksheet-zh.md",
    "panels": [
      {
        "label": "看老师带做：填好第一行",
        "title": "从发布清单，到填好第一行",
        "blocks": [
          {
            "kind": "text",
            "title": "这张表拿来干什么",
            "lines": [
              "新版本上线前，先问一次状态查询：回话的真是 v1.1.0 吗？业务数据对吗？这张表写清楚什么样的回应才放行。只看“页面能打开”，旧版本在回话你也发现不了。"
            ]
          },
          {
            "kind": "shots",
            "items": [
              {
                "src": "images/console-02-closed.jpg",
                "title": "展开发布清单",
                "text": "点课堂里的“今天的资料”，在“发布控制台”那张卡片上点“预览”，就在网页里打开；也可以下载后用浏览器打开。往下滚，点 ①“发布清单与接口约定”。"
              },
              {
                "src": "images/console-04-versions.jpg",
                "title": "读三个地方",
                "text": "① 稳定版是 v1.0.0，② 这次要验收的候选版是 v1.1.0，③ 访客查状态走 /status。期望的版本就写 v1.1.0。"
              }
            ]
          },
          {
            "kind": "text",
            "title": "再打开两个文件",
            "lines": [
              "在“今天的资料”里，“今天的练习资料”（day-2-sources-zh.md）点“预览”，四条回应都在里面。",
              "“你要填的稿子”（day-2-worksheet-zh.md）点“下载”，用记事本打开，写在每个标题下面的“在这里写你的结论”。"
            ]
          },
          {
            "kind": "table",
            "caption": "第一行填好是这样，写在“正常的状态查询”下面",
            "head": [
              "请求路径",
              "状态码",
              "业务字段",
              "响应版本",
              "结论"
            ],
            "rows": [
              {
                "cells": [
                  "GET /status",
                  "200",
                  "state operational · feed current",
                  "v1.1.0",
                  "通过"
                ],
                "mark": "ok"
              }
            ]
          },
          {
            "kind": "table",
            "caption": "哪些只看，哪些要点",
            "head": [
              "在哪里",
              "今天做什么"
            ],
            "rows": [
              {
                "cells": [
                  "发布清单与接口约定",
                  "点一下展开，只读"
                ]
              },
              {
                "cells": [
                  "day-2-sources-zh.md",
                  "只读"
                ]
              },
              {
                "cells": [
                  "day-2-worksheet-zh.md",
                  "要写"
                ],
                "mark": "ok"
              },
              {
                "cells": [
                  "构建、门禁、切流量这些按钮",
                  "今天都不点"
                ],
                "mark": "warn"
              }
            ]
          }
        ]
      },
      {
        "label": "看一次不通过",
        "title": "返回 200，也可能不通过",
        "blocks": [
          {
            "kind": "table",
            "caption": "拿期望和实际对一遍",
            "head": [
              "",
              "状态码",
              "响应版本"
            ],
            "rows": [
              {
                "cells": [
                  "期望",
                  "200",
                  "v1.1.0"
                ]
              },
              {
                "cells": [
                  "实际收到",
                  "200",
                  "v1.0.0"
                ],
                "mark": "bad"
              }
            ]
          },
          {
            "kind": "text",
            "title": "怎么判",
            "lines": [
              "状态码对上了，版本没对上：回话的是稳定版，不是要上线的候选版。",
              "结论：不通过。"
            ]
          },
          {
            "kind": "text",
            "title": "工作稿“版本不对”下面就这样写",
            "lines": [
              "期望 v1.1.0，实际收到 v1.0.0 返回的 200。验收不通过。下一步：直接请求候选版的地址再验一次，把期望版本和实际版本都记下来。"
            ]
          }
        ]
      }
    ]
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "只断言 200",
        "增加版本、state 和 feed 的检查。"
      ],
      [
        "404 和 503 合并成失败",
        "按路径不存在和上游不可用分开分类。"
      ],
      [
        "把错版本的 200 当候选证据",
        "回到直连候选地址验证，回执保留期望与实际版本。"
      ]
    ],
    "note": "验收次序：路径 → 状态码 → 版本 → 业务字段。任何一项不符都暂停候选验收。"
  },
  "wrap": {
    "transfer": "给库存查询增加一条“库存为零仍应返回 200”的验收。"
  }
};

export const slides = buildSlides(DAY);
