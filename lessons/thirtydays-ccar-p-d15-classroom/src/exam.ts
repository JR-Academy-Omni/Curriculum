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
    "question": "Each day at 10:00 many requests hit the rate limit, then all retry in the same second and fail again. Which combination fits best?",
    "questionZh": "每天十点整，大量请求撞上速率限制，又在同一秒一起重试，再一起失败。哪个组合最合适？",
    "options": [
      {
        "label": "Queue the requests, and retry with growing, randomised waits",
        "labelZh": "把请求排队，重试时越等越久，再加点随机"
      },
      {
        "label": "Remove retries so that every failed request is simply lost",
        "labelZh": "去掉重试，失败的就让它丢了"
      },
      {
        "label": "Move to a larger model tier before ten o'clock each morning",
        "labelZh": "每天早上十点前换成更大的模型"
      },
      {
        "label": "Raise the timeout on every request",
        "labelZh": "把每个请求的超时调长"
      }
    ],
    "answer": 0,
    "explanation": "排队，是不让大家一起进门。错开，是不让大家一起回头。"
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
  "q2": "问题出在，大家都挑了同一秒。",
  "q3": "这不是偶尔抖一下，它已经躺下了。"
};
