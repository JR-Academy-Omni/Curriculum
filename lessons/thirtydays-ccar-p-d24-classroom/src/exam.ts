import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "Auditors require records of claim advice to be kept for years, while privacy rules require customer chat text to be deleted after 90 days. Which design satisfies both?",
    "questionZh": "审计要求理赔建议的记录留好几年，隐私规定客户的对话正文 90 天就要删。哪种设计两头都满足？",
    "options": [
      {
        "label": "Keep the full chat text inside the audit log for years and ask each customer to waive deletion",
        "labelZh": "审计日志里把对话全文留好几年，再请每位客户放弃删除权"
      },
      {
        "label": "Store audit records separately, with IDs and decisions but no chat text",
        "labelZh": "审计记录单独存，只记编号、条款和结论，不放对话正文"
      },
      {
        "label": "Delete the audit records together with the chats after 90 days",
        "labelZh": "审计记录跟对话一起，90 天后一并删掉"
      },
      {
        "label": "Encrypt the chat text, put it in the audit log and never delete it",
        "labelZh": "把对话正文加密后放进审计日志，永远不删"
      }
    ],
    "answer": 1,
    "explanation": "审计要留得久，隐私要删得快，所以分开存。审计库只放编号、条款和结论，正文到期就删，审计记录不受影响。"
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
  "q1": "两份记录，各自该留多久？",
  "q2": "哪一个，是号码压根没出门？",
  "q3": "这群人，考题里有几条？"
};
