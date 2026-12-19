import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "An airline must sort 3 million customer comments from the past year into five topic labels for a yearly report. Nobody is waiting on the results and the budget is fixed. Which choice is most appropriate?",
    "questionZh": "航空公司要把过去一年的三百万条客户留言分成五个主题，做年度报告。没人等结果，预算固定。怎么选最合适？",
    "options": [
      {
        "label": "The largest tier, since it labels most accurately",
        "labelZh": "最大档位，它的标签最准"
      },
      {
        "label": "A different tier for each comment, chosen at random to spread the risk",
        "labelZh": "每条留言随机换一个档位，分散风险"
      },
      {
        "label": "Extended thinking on the largest tier for every single comment",
        "labelZh": "最大档位，每条留言都开 extended thinking"
      },
      {
        "label": "A lightweight tier, since the task is simple and the volume is huge",
        "labelZh": "轻量档，任务简单，量又特别大"
      }
    ],
    "answer": 3,
    "explanation": "没人等，延迟不紧。五个主题的分类，质量也不紧。最紧的是成本。"
  },
  {
    "id": "q2",
    "question": "A chatbot handles mostly order-status questions and a few complex complaints. Which design balances latency, cost and quality best?",
    "questionZh": "聊天机器人大多在答查订单，偶尔有复杂投诉。哪种设计最能兼顾延迟、成本和质量？",
    "options": [
      {
        "label": "Send routine questions to a lighter tier and escalate hard or uncertain ones.",
        "labelZh": "常规问题走轻档，难的和拿不准的往上送。"
      },
      {
        "label": "Use the largest tier for everything.",
        "labelZh": "全部用最大档位。"
      },
      {
        "label": "Use the lightest tier for everything and accept weak answers to complaints.",
        "labelZh": "全部用最轻档位，投诉答不好就算了。"
      },
      {
        "label": "Ask each customer to choose a model tier before the chat begins.",
        "labelZh": "聊天开始前，让客户自己选档位。"
      }
    ],
    "answer": 0,
    "explanation": "大部分请求省下钱和时间，少数难题有人接着。拿不准的往上送，是给分流留的后路。"
  },
  {
    "id": "q3",
    "question": "A legal team reviews about 40 long contracts a week for clauses that conflict with company standards. Missing one is costly. Which constraint should drive the choice?",
    "questionZh": "法务每周审约 40 份长合同，找和公司标准冲突的条款，漏一条代价很大。哪条约束该说了算？",
    "options": [
      {
        "label": "Cost, because 40 documents a week is a very high volume for any model",
        "labelZh": "成本，每周 40 份对任何模型都是大量"
      },
      {
        "label": "Quality, because a missed clause costs far more than the calls",
        "labelZh": "质量，漏掉一条的损失远大于调用费"
      },
      {
        "label": "Latency, because lawyers are always busy",
        "labelZh": "延迟，律师总是很忙"
      },
      {
        "label": "None of them, because every tier would find the same conflicts",
        "labelZh": "都不是，哪个档位找到的冲突都一样"
      }
    ],
    "answer": 1,
    "explanation": "四十份，量不大，钱能控制住。漏一条的后果，才是最疼的地方。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "三条约束里，题干一直在说哪一条？",
  "q2": "少数难题和大多数简单题，要不要一样对待？",
  "q3": "哪一条没满足，后果最疼？"
};
