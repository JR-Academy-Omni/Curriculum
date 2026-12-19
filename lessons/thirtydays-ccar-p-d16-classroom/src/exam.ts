import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A RAG assistant misses its accuracy target. In 60% of the wrong answers, the retrieved documents contain nothing relevant. What should be addressed first?",
    "questionZh": "一个 RAG 助手准确率不达标。答错的里面，有六成检索回来的文档根本不相关。先解决什么？",
    "options": [
      {
        "label": "The model, by moving to the largest tier available",
        "labelZh": "模型，换成能用的最大档位"
      },
      {
        "label": "Retrieval, for example with hybrid search",
        "labelZh": "检索，比如加上混合检索"
      },
      {
        "label": "The system prompt, by adding many more examples",
        "labelZh": "system prompt，多加一些例子"
      },
      {
        "label": "The depth of thinking, so the model tries harder",
        "labelZh": "思考深度，让模型多想想"
      }
    ],
    "answer": 1,
    "explanation": "资料都没送到，它再聪明也答不出来。先修送资料的那一段。"
  },
  {
    "id": "q2",
    "question": "A request takes 9 seconds: 1 s retrieval, three independent model calls of 2.5 s run one after another, and 0.5 s of tools. What is the cheapest first change?",
    "questionZh": "一次请求九秒：检索一秒，三个互不依赖的模型调用各两秒半，排着队跑，工具半秒。最划算的第一步是什么？",
    "options": [
      {
        "label": "Use the lightest tier everywhere and accept weaker answers",
        "labelZh": "全都换最轻的档位，答差一点也认了"
      },
      {
        "label": "Retrieve twice as many documents for each question",
        "labelZh": "每个问题多检索一倍的文档"
      },
      {
        "label": "Add retries to each of the model calls",
        "labelZh": "给每个模型调用加上重试"
      },
      {
        "label": "Run the three independent calls at the same time",
        "labelZh": "让三个互不依赖的调用一起跑"
      }
    ],
    "answer": 3,
    "explanation": "三个调用加起来占了七秒半，却互不依赖。让它们一起跑，不多花钱，答案也不会变差。"
  },
  {
    "id": "q3",
    "question": "After a prompt change, an agent wrongly promised free shipping for three days. Error rate and latency looked normal. What monitoring was missing?",
    "questionZh": "改了 prompt 之后，agent 连着三天错误地承诺包邮。错误率和延迟都正常。缺了什么监控？",
    "options": [
      {
        "label": "Checks on business results and answer quality, such as how often it promises shipping",
        "labelZh": "业务结果和回答质量，比如它承诺包邮的比例"
      },
      {
        "label": "Processor and memory use on each server",
        "labelZh": "每台服务器的处理器和内存"
      },
      {
        "label": "Network speed between the two regions",
        "labelZh": "两个区域之间的网速"
      },
      {
        "label": "A count of rate-limit errors",
        "labelZh": "限流错误的次数"
      }
    ],
    "answer": 0,
    "explanation": "机器一切正常，只是话说错了。这种问题不会触发任何系统告警，只有盯着业务数字和回答质量才发现得了。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "六成的错误里，它手里有没有答案？",
  "q2": "最长的那一段，是在干活，还是在排队？",
  "q3": "系统没报错，那异常藏在哪个数字里？"
};
