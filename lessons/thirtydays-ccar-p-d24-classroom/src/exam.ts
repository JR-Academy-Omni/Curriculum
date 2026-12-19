import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "Model calls and storage stay in the required region, but full traces with raw customer input go to a monitoring service abroad. What is the fix?",
    "questionZh": "模型调用和存储都在要求的地区。可是完整的 trace，带着客户原话，发到了国外的监控服务。怎么修？",
    "options": [
      {
        "label": "No fix is needed, because residency applies only to the model calls themselves",
        "labelZh": "不用修，驻留只管模型调用"
      },
      {
        "label": "Turn on zero data retention for the model calls",
        "labelZh": "给模型调用开零数据保留"
      },
      {
        "label": "Redact the traces before export, or host the monitoring in the region",
        "labelZh": "先脱敏再发，或者把监控放回本地区"
      },
      {
        "label": "Use a smaller model so that fewer tokens leave",
        "labelZh": "换个小模型，少发点 token"
      }
    ],
    "answer": 2,
    "explanation": "驻留管的是数据落过的每个地方，trace 也算。零数据保留管留不留，管不了在哪儿。"
  },
  {
    "id": "q2",
    "question": "Bank account numbers must never reach third-party services. Which control satisfies this?",
    "questionZh": "银行账号绝不能进入第三方服务。哪种控制做得到？",
    "options": [
      {
        "label": "Swap them for placeholders before the model call, and redact logs before writing",
        "labelZh": "进模型前换成占位符，日志落盘前也脱敏"
      },
      {
        "label": "Tell the model in the system prompt never to repeat any account number",
        "labelZh": "在 system prompt 里叮嘱模型别说出来"
      },
      {
        "label": "Delete the logs at the end of every year",
        "labelZh": "每年年底删一次日志"
      },
      {
        "label": "Encrypt the database where the accounts are stored",
        "labelZh": "把存账号的数据库加密"
      }
    ],
    "answer": 0,
    "explanation": "叮嘱它别说，可号码已经送进去了。要在进门之前换掉，真要用的时候，由你的工具换回来。"
  },
  {
    "id": "q3",
    "question": "An evaluation set has 1,000 cases, but only three come from applicants over 65. Complaints come mostly from that group. Where should the team look first?",
    "questionZh": "评估集有 1000 条，65 岁以上的只有 3 条。投诉却大多来自这群人。团队先查哪儿？",
    "options": [
      {
        "label": "The model tier, because older applicants need a larger model",
        "labelZh": "模型档位，年纪大的要配大模型"
      },
      {
        "label": "The cache, because repeated questions return quickly",
        "labelZh": "缓存，重复的问题回得快"
      },
      {
        "label": "The complaint form, because it is too easy to find",
        "labelZh": "投诉表格，太容易找到了"
      },
      {
        "label": "The evaluation design, because the group is barely tested",
        "labelZh": "评估设计，这群人几乎没被测过"
      }
    ],
    "answer": 3,
    "explanation": "三条样本，看不出什么。先把这群人的样本补够，问题才会露出来。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "客户的原话，最后落在哪儿了？",
  "q2": "哪一个，是号码压根没出门？",
  "q3": "这群人，考题里有几条？"
};
