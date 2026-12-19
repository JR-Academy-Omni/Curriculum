import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A refund call times out, although the payment service did process it. The application retries and the customer is refunded twice. Which control prevents this most directly?",
    "questionZh": "退款调用超时了，可支付服务其实已经处理完。应用重试，客户被退了两次。哪种控制最直接地挡住它？",
    "options": [
      {
        "label": "A much longer timeout, raised from ten seconds to a full thirty seconds",
        "labelZh": "把超时从十秒调到三十秒"
      },
      {
        "label": "One retry instead of three",
        "labelZh": "重试从三次改成一次"
      },
      {
        "label": "A key created before the first attempt and reused on every retry",
        "labelZh": "第一次调用前就生成的键，每次重试都用它"
      },
      {
        "label": "A prompt rule against duplicate refunds",
        "labelZh": "在 prompt 里写，不许重复退款"
      }
    ],
    "answer": 2,
    "explanation": "同一个键，只办一次。调长超时、减少重试，都只是少碰上几回。"
  },
  {
    "id": "q2",
    "question": "Requests to the model API return HTTP 429 with no retry-after header, and the error code says the monthly spend limit was reached. What should the application do?",
    "questionZh": "对模型接口的请求返回 HTTP 429，没有等待秒数的头，错误码写着当月花费上限已用完。应用该怎么做？",
    "options": [
      {
        "label": "Stop retrying, alert the team, and ask for a higher limit",
        "labelZh": "停止重试，通知团队，申请提高额度"
      },
      {
        "label": "Retry with exponential backoff and jitter, up to ten attempts",
        "labelZh": "指数退避加随机，最多重试十次"
      },
      {
        "label": "Queue the requests and release them at one request per second",
        "labelZh": "把请求排队，每秒放一个"
      },
      {
        "label": "Switch to a larger model tier and resend every request at once",
        "labelZh": "换成更大的模型档位，把请求立刻全部重发"
      }
    ],
    "answer": 0,
    "explanation": "额度用完的四二九没有等待秒数。等多久、试多少次，结果都一样，要到下个月初才恢复，或者先去提额。排队、退避、换档位，都治不了。"
  },
  {
    "id": "q3",
    "question": "A downstream service has been unavailable for forty minutes, and the agent keeps retrying each request. What should be added?",
    "questionZh": "一个下游服务已经挂了四十分钟，agent 还在每个请求都重试。该加什么？",
    "options": [
      {
        "label": "More frequent retries, so that recovery is noticed sooner",
        "labelZh": "重试得更勤，好早点发现它恢复"
      },
      {
        "label": "A larger context window for the agent",
        "labelZh": "给 agent 更大的上下文窗口"
      },
      {
        "label": "An idempotency key and nothing else",
        "labelZh": "只加一个幂等键"
      },
      {
        "label": "A fallback path, such as a simpler reply or a person",
        "labelZh": "一条备用的路，比如简化的回答，或者转给人"
      }
    ],
    "answer": 3,
    "explanation": "挂了这么久，再敲门也没人应。该走别的路了。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "哪个选项，就算重试十次也只退一笔？",
  "q2": "有没有告诉你该等多久的头？没有，那说明什么？",
  "q3": "这不是偶尔抖一下，它已经躺下了。"
};
