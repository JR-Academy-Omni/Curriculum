import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 1: the lesson's own material (jr-ai-learning devops-course, status-desk-service-map). */

const DAY: Day = {
  "welcome": {
    "hero": "画出状态查询的服务地图",
    "lead": "沿着一次状态查询，找出交付给谁、怎样判断成功。",
    "outcome": "一张三格服务图，加一条成功依据",
    "items": [
      [
        "服务图",
        "访问者 → 版本路由 → v1.0.0 的 /status"
      ],
      [
        "成功依据",
        "HTTP 200 · 服务状态 · 响应版本"
      ],
      [
        "旁路",
        "v1.1.0 现在接收 0%"
      ]
    ]
  },
  "idea": {
    "title": "一次查询走哪条路",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "访问者",
                "s": "GET /status",
                "tone": "sky"
              },
              {
                "t": "版本路由",
                "s": "100 : 0",
                "tone": "sunshine"
              },
              {
                "t": "v1.0.0",
                "s": "/status",
                "tone": "mint"
              }
            ],
            "edges": [
              "",
              "100%"
            ],
            "at": 0
          },
          {
            "nodes": [
              {
                "t": "发布人",
                "s": "直连",
                "tone": "plain"
              },
              {
                "t": "v1.1.0",
                "s": "/readyz",
                "tone": "plain"
              }
            ],
            "edges": [
              "0% 旁路"
            ],
            "muted": true,
            "at": 2
          }
        ]
      },
      {
        "kind": "versions",
        "at": 1,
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
        "at": 3,
        "tone": "sun",
        "text": "成功 = HTTP 200 + state operational + 响应版本 v1.0.0，不只是页面能打开"
      }
    ]
  },
  "rows": {
    "title": "四格工作稿",
    "caption": "Day 1 练习资料",
    "items": [
      {
        "field": "入口",
        "ev": "Visitor GET /status",
        "result": "访客发出 GET /status，目标是拿到当前服务状态。",
        "at": 0
      },
      {
        "field": "路由",
        "ev": "stable 100% / candidate 0%",
        "result": "路由按 100:0 转发，只把请求交给 v1.0.0。",
        "at": 1
      },
      {
        "field": "应答",
        "ev": "200 · v1.0.0 · {\"state\":\"operational\",\"feed\":\"current\"}",
        "result": "访客收到 200，state 是 operational，响应版本为 v1.0.0。",
        "at": 2
      },
      {
        "field": "旁路",
        "ev": "v1.1.0 · /readyz",
        "result": "候选 v1.1.0 在旁路，发布人可直接检查 /readyz；这不改变访客路由。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "路由是 100 : 0。访问者查一次状态，请求最后到哪里？",
      "Routing is 100 : 0. Where does one visitor status lookup end up?"
    ],
    "options": [
      {
        "label": [
          "候选版 v1.1.0 的 /readyz",
          "The candidate v1.1.0's /readyz"
        ],
        "outcome": "wrong:readyz"
      },
      {
        "label": [
          "稳定版 v1.0.0 的 /status",
          "The stable v1.0.0's /status"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "两个版本各一半",
          "Half to each release"
        ],
        "outcome": "wrong:both"
      }
    ],
    "right": "100 : 0，只会到稳定版",
    "retry": "看右边两张版本卡：谁是 100%？",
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
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对一格",
    "ask": "只看这条资料：200 · v1.0.0 · {\"state\":\"operational\",\"feed\":\"current\"}。请帮我检查「应答」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：访客收到 200，state 是 operational，响应版本为 v1.0.0。",
        "at": 2
      },
      {
        "text": "三项都要有：状态码、业务字段、响应版本。只写页面能打开，不算成功依据。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，展开发布清单，照资料填完工作稿四格，再画出三格服务图。",
    "checks": [
      {
        "id": "path",
        "text": "从访问者沿箭头，只会到达接流量的 v1.0.0"
      },
      {
        "id": "success",
        "text": "成功依据写了 200、服务状态和版本，不只写页面能打开"
      },
      {
        "id": "entry",
        "text": "入口是 GET /status，/readyz 只在发布人的旁路上"
      },
      {
        "id": "weights",
        "text": "两条线分别标了 100% 和 0%"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：Visitor GET /status。请帮我检查「入口」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "把 /readyz 画成用户入口",
        "把入口改为 GET /status；将 /readyz 放在发布人的直连旁路。"
      ],
      [
        "把候选画进当前用户路径",
        "给两条边分别标 100% 和 0%，重新沿图追一次请求。"
      ],
      [
        "图只验证页面能打开",
        "补上状态码、业务字段和响应版本三项。"
      ]
    ],
    "note": "顺序图：访客 → 版本路由 → v1.0.0 /status → 访客。发布人 → v1.1.0 /readyz 是独立旁路。"
  },
  "wrap": {
    "transfer": "换成图书查询，补画查询接口、当前版本和它的成功响应。"
  }
};

export const slides = buildSlides(DAY);
