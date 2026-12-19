import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A medical literature assistant scores 95% on accuracy, yet some correct answers cite studies that are not in the provided papers. Which dimension was not evaluated?",
    "questionZh": "一个医疗文献助手准确率 95%，可有些正确的回答，引用了资料里根本没有的研究。漏评了哪个维度？",
    "options": [
      {
        "label": "Latency, meaning how long doctors have to wait for a reply",
        "labelZh": "延迟，也就是医生要等多久"
      },
      {
        "label": "Cost, meaning the price of each answer",
        "labelZh": "成本，也就是每个回答多少钱"
      },
      {
        "label": "Throughput, meaning how many users it serves",
        "labelZh": "吞吐，也就是能服务多少人"
      },
      {
        "label": "Groundedness: claims traced to the sources",
        "labelZh": "有据可依：说的话能在资料里找到"
      }
    ],
    "answer": 3,
    "explanation": "结论碰巧对了，可依据是编的，这在医疗里照样会出事，所以有据可依要单独评。"
  },
  {
    "id": "q2",
    "question": "A contract assistant's biggest business risk is missing a high-risk conflict. Which success criterion fits best?",
    "questionZh": "一个合同助手，业务上最怕漏掉高风险冲突。哪条成功标准最合适？",
    "options": [
      {
        "label": "On contracts labelled by lawyers, it finds nearly all high-risk conflicts, at a level agreed with them",
        "labelZh": "在律师标注过的合同上，高风险冲突几乎都找得到，达到和他们约好的水平"
      },
      {
        "label": "Its answers should always be of high quality and sound professional",
        "labelZh": "回答质量要高，听起来要专业"
      },
      {
        "label": "The model reports that it feels confident",
        "labelZh": "模型说它很有把握"
      },
      {
        "label": "Each reply stays under 500 words",
        "labelZh": "每个回答不超过 500 个词"
      }
    ],
    "answer": 0,
    "explanation": "业务上最怕的是漏，所以标准要盯着漏掉多少来写，还要说清是在哪批合同上测、要达到多少。"
  },
  {
    "id": "q3",
    "question": "After launch, a document assistant follows a hidden instruction inside an uploaded file and reveals its system prompt. Tests had covered accuracy and latency. What was missing?",
    "questionZh": "上线后，一个文档助手照着上传文件里藏的指令，把 system prompt 说了出去。之前只测过准确率和延迟。缺了什么？",
    "options": [
      {
        "label": "A larger set of ordinary accuracy questions from real users",
        "labelZh": "更多来自真实用户的普通准确率问题"
      },
      {
        "label": "A stricter target for response time",
        "labelZh": "更严的响应时间目标"
      },
      {
        "label": "Security tests with hostile inputs",
        "labelZh": "带着恶意输入的安全测试"
      },
      {
        "label": "A more capable model for long documents",
        "labelZh": "处理长文档更强的模型"
      }
    ],
    "answer": 2,
    "explanation": "只测过准确率和延迟，没有拿恶意输入试过，自然不知道它会被文件里的一句话骗走内部信息。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "结论没错，错的是它拿出来的依据。",
  "q2": "哪一句，明天就能拿去检查？",
  "q3": "这次出事的，是答错了，还是被人骗了？"
};
