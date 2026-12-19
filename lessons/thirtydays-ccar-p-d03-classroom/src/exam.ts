import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "An insurer wants Claude to handle a claims workflow end to end, including releasing payments. Which design best fits the reversibility and accountability of each step?",
    "questionZh": "保险公司想让 Claude 从头到尾处理理赔，连打款也包括在内。哪个设计最符合每一步的可逆性和责任归属？",
    "options": [
      {
        "label": "Claude releases all payments on its own, because its accuracy on a large set of past claims is 98%.",
        "labelZh": "Claude 自己放款，因为它在大量历史理赔上的准确率是 98%。"
      },
      {
        "label": "A person reviews every single step, including sorting the uploaded photos and reading the policy number.",
        "labelZh": "人审每一步，连照片分类、读保单号都审。"
      },
      {
        "label": "Claude extracts and flags. The adjuster decides, and a person approves each payment before release.",
        "labelZh": "Claude 提取、标疑点。专员做决定，打款前由人批准。"
      },
      {
        "label": "Claude approves and pays the claims, and people read through the audit logs at the end of each month.",
        "labelZh": "Claude 批准并打款，人每个月底看一遍审计日志。"
      }
    ],
    "answer": 2,
    "explanation": "能撤回、后果轻的交给 Claude，有责任人的决定留给专员，钱出去之前放一个人。准确率高不等于责任能转走，所以 Claude 自己放款不行；每一步都审，连分照片也要人点，流程走不动；每月看日志，钱早就追不回来了。"
  },
  {
    "id": "q2",
    "question": "Claude performs a step accurately. Which fact is still the strongest reason to keep a person on it?",
    "questionZh": "Claude 这一步做得很准。哪个事实仍然是把人留下的最强理由？",
    "options": [
      {
        "label": "The result cannot be undone, and a named role answers for it.",
        "labelZh": "结果撤不回来，而且有明确的岗位要为它负责。"
      },
      {
        "label": "The step takes the system more than one minute to complete.",
        "labelZh": "系统做这一步要一分钟以上。"
      },
      {
        "label": "The step involves reading several long documents.",
        "labelZh": "这一步要读好几份长文件。"
      },
      {
        "label": "The step happens early in the workflow, before any other step.",
        "labelZh": "这一步在流程最前面。"
      }
    ],
    "answer": 0,
    "explanation": "准不准不是决定因素。撤不回来，又有人要签字负责，这两条凑在一起，就得留人。耗时一分钟、要读长文件、排在最前面，都和后果与责任无关，不构成留人的理由。"
  },
  {
    "id": "q3",
    "question": "A chatbot drafts refund replies that staff check before sending. The team now plans to send them straight to customers. What should the architect do first?",
    "questionZh": "聊天机器人起草退款回复，员工看过再发。团队打算改成直接发给客户。架构师先做什么？",
    "options": [
      {
        "label": "Keep the design, since the drafting model itself has not changed",
        "labelZh": "设计不变，因为起草的模型没有变"
      },
      {
        "label": "Ask for a larger model, since replies will reach more people",
        "labelZh": "换更大的模型，因为看到回复的人更多"
      },
      {
        "label": "Add a monthly report, since the team will want to see the numbers",
        "labelZh": "加一份月报，因为团队会想看数字"
      },
      {
        "label": "Measure the step again, since customers rather than staff will now be the first to see a mistake",
        "labelZh": "重新量一遍这一步，因为现在最先看到错误的是客户，不是员工"
      }
    ],
    "answer": 3,
    "explanation": "模型没变，条件变了。原来写错了，员工顺手就改掉，现在一写错，客户先看到，后果变重，所以先重新量一遍。设计不变是忽略了条件，换更大的模型和加月报都没碰到变重的后果。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "先圈出不可逆的那一步，再看每个选项在那一步前面有没有人。",
  "q2": "三把尺子里，哪个选项碰到了其中两把？",
  "q3": "什么东西变了？是模型，还是出错的后果？"
};
