import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "In a diagram, the gateway, app service and vector store all autoscale. Every agent response also queries the primary order database, which has no replica and no cache. Daily users will grow tenfold next month. What is most likely to fail first?",
    "questionZh": "图上网关、应用服务、向量库都能自动扩容。agent 每次回答都要查订单主库，主库没有副本也没有缓存。下个月日活涨到十倍，谁最可能先倒？",
    "options": [
      {
        "label": "The gateway that receives every request",
        "labelZh": "接收每个请求的网关"
      },
      {
        "label": "The vector store behind the retrieval step",
        "labelZh": "检索那一步背后的向量库"
      },
      {
        "label": "The primary order database",
        "labelZh": "订单主库"
      },
      {
        "label": "The app service containers that run the agent",
        "labelZh": "跑 agent 的应用服务容器"
      }
    ],
    "answer": 2,
    "explanation": "只有它没有扩容方案，又被每个请求直接打中，离上限最近。"
  },
  {
    "id": "q2",
    "question": "A support system has a fixed monthly model budget and must answer 90% of requests within 5 seconds. Traffic will spike 15x for one day. Which change is LEAST appropriate?",
    "questionZh": "客服系统每月模型预算固定，九成请求要在 5 秒内回复，某一天流量会冲到 15 倍。哪个改法最不合适？",
    "options": [
      {
        "label": "Send everything to the largest model tier and ask for a higher rate limit.",
        "labelZh": "全部走最大档位，再申请更高的速率上限。"
      },
      {
        "label": "Route simple order-status questions to a lighter model tier.",
        "labelZh": "简单的查订单问题，分到轻一点的档位。"
      },
      {
        "label": "Cache the stable system prompt and the knowledge prefix that every request shares.",
        "labelZh": "把每个请求都一样的 system prompt 和知识前缀缓存起来。"
      },
      {
        "label": "Queue requests at the peak and fall back to a short templated reply.",
        "labelZh": "高峰时排队，先给一条简短的模板回复。"
      }
    ],
    "answer": 0,
    "explanation": "速率是解决了，账单却冲得更快，撞破了预算上限。注意题目问的是最不合适。"
  },
  {
    "id": "q3",
    "question": "You are reviewing three designs under a stated cost ceiling. What should you do first?",
    "questionZh": "有明确的成本上限，要你审三个设计。第一步做什么？",
    "options": [
      {
        "label": "Rank all three by accuracy, then look for a way to justify the cost.",
        "labelZh": "先按准确率排名，再想办法解释成本。"
      },
      {
        "label": "Choose the cheapest design, whatever it delivers to the business.",
        "labelZh": "选最便宜的，不管它能带来什么。"
      },
      {
        "label": "Ask whether the ceiling could be ignored for the most elegant design.",
        "labelZh": "问问能不能为最漂亮的设计破个例。"
      },
      {
        "label": "Remove every design that exceeds the ceiling, then compare the business value of the rest.",
        "labelZh": "先去掉超上限的设计，再比剩下的业务价值。"
      }
    ],
    "answer": 3,
    "explanation": "上限是硬的，先筛。留下来的，再比谁的业务价值大。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "谁没写扩容，又每次都被打到？",
  "q2": "注意 LEAST。哪一条会让预算破得更快？",
  "q3": "先筛，还是先比？"
};
