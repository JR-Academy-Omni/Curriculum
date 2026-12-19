import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A credit card support assistant also answers stock-picking questions. Its system prompt says only: \"You are a friendly assistant. Help users with their problems.\" What is the best fix?",
    "questionZh": "信用卡客服助手连选股票的问题也答。它的 system prompt 只写了“你是友好的助手，帮用户解决问题”。最好的改法是什么？",
    "options": [
      {
        "label": "List the only 12 questions it may answer and make it refuse everything else.",
        "labelZh": "列出只许答的 12 个问题，其余一律拒绝。"
      },
      {
        "label": "Move it to a larger model tier.",
        "labelZh": "换成更大的模型档位。"
      },
      {
        "label": "State the scope, how to handle other requests, and why investment advice is excluded.",
        "labelZh": "写清范围、范围外的请求怎么处理，还有为什么不给投资建议。"
      },
      {
        "label": "Tell it not to answer anything it is unsure about.",
        "labelZh": "告诉它，没把握的就别答。"
      }
    ],
    "answer": 2,
    "explanation": "它不是不听话，是没人告诉它边界在哪儿。写上理由，没列到的问法它也会判断。"
  },
  {
    "id": "q2",
    "question": "A finance system parses Claude's JSON. A few times per thousand calls, an extra opening sentence breaks the parser. Which technique addresses the root cause?",
    "questionZh": "财务系统要解析 Claude 输出的 JSON。每一千次里有几次，开头多了一句话，解析就崩了。哪个技巧治根？",
    "options": [
      {
        "label": "\"Output only JSON\" written in capital letters at the top of the prompt",
        "labelZh": "在 prompt 开头用大写写上“只输出 JSON”"
      },
      {
        "label": "Structured outputs constrained to the schema",
        "labelZh": "结构化输出，按 schema 约束"
      },
      {
        "label": "More few-shot examples of correct JSON",
        "labelZh": "多给几个正确 JSON 的例子"
      },
      {
        "label": "More thinking before each answer",
        "labelZh": "每次回答前多想一会儿"
      }
    ],
    "answer": 1,
    "explanation": "叮嘱和例子，只能让它少犯。下游是程序，要的是每次都对。"
  },
  {
    "id": "q3",
    "question": "Meeting summaries come back in a different layout every time, although the prompt describes the layout in detail. What is most likely to help?",
    "questionZh": "会议纪要每次排版都不一样，prompt 里其实写得很细了。最可能管用的是什么？",
    "options": [
      {
        "label": "A longer and more detailed description of the same layout",
        "labelZh": "把同样的排版描述写得更长更细"
      },
      {
        "label": "A lighter model tier that follows orders",
        "labelZh": "换个更听话的轻档模型"
      },
      {
        "label": "No layout instructions at all, so the model can decide",
        "labelZh": "把排版要求全删掉，让模型自己定"
      },
      {
        "label": "Three to five varied examples of a good summary",
        "labelZh": "三五份写得好、又各不相同的纪要"
      }
    ],
    "answer": 3,
    "explanation": "说了半天没说明白的样子，给它看一眼就明白了。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "它是不知道边界在哪儿，还是脑子不够用？",
  "q2": "叮嘱能让它少犯，哪个能把格式框住？",
  "q3": "讲了很多遍还是走样，换成什么更直接？"
};
