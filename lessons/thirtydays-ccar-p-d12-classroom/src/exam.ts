import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A team puts a third-party API key inside a tool description so the model can pass it along. What is the best mitigation?",
    "questionZh": "团队把第三方的 API key 写进工具描述，好让模型带上它。最好的缓解办法是什么？",
    "options": [
      {
        "label": "Tell the model, firmly and more than once, never to reveal the key",
        "labelZh": "很严肃地多叮嘱几遍，让模型别说出去"
      },
      {
        "label": "Rotate the key every month and update the description",
        "labelZh": "每个月换一次 key，再更新描述"
      },
      {
        "label": "Encode the key in the description so users cannot read it",
        "labelZh": "把描述里的 key 编码一下，让用户看不懂"
      },
      {
        "label": "Keep the key in a secrets manager and add it when the tool runs",
        "labelZh": "key 放进密钥管理服务，工具执行时再带上"
      }
    ],
    "answer": 3,
    "explanation": "进了上下文的东西，就有可能被说出来。让它从头到尾不知道，最踏实。"
  },
  {
    "id": "q2",
    "question": "An assistant uses a service account that can read every document. It gives a junior employee a budget file they cannot open themselves. What is the core issue?",
    "questionZh": "助手用的服务账号什么文档都能读。它把一份预算文件给了一个自己打不开它的初级员工。核心问题是什么？",
    "options": [
      {
        "label": "The budget file was too long for the context window",
        "labelZh": "预算文件太长，上下文放不下"
      },
      {
        "label": "The agent acted with wider access than the person asking",
        "labelZh": "agent 用了比提问人更大的权限"
      },
      {
        "label": "The employee should have asked a more detailed question",
        "labelZh": "员工的问题应该问得更细"
      },
      {
        "label": "The service account password had not been rotated recently enough",
        "labelZh": "服务账号的密码太久没换"
      }
    ],
    "answer": 1,
    "explanation": "他自己看不了的，也不该通过 agent 看到。agent 替谁办事，就按谁的权限来。"
  },
  {
    "id": "q3",
    "question": "In a multi-tenant product, a data tool takes a tenant_id that the model fills in from the conversation. What should change?",
    "questionZh": "一个多租户产品里，查数据的工具有个 tenant_id，由模型根据对话来填。该改什么？",
    "options": [
      {
        "label": "Take tenant_id from the signed-in session, in application code",
        "labelZh": "由应用代码从登录会话里取 tenant_id"
      },
      {
        "label": "Add a prompt rule against asking for other tenants",
        "labelZh": "在 prompt 里加一条，不许查别的租户"
      },
      {
        "label": "Check that the value of tenant_id is always a valid number",
        "labelZh": "检查 tenant_id 的值是不是合法的数字"
      },
      {
        "label": "Log each query and look for mistakes at the end of the month",
        "labelZh": "记录每次查询，月底再找错误"
      }
    ],
    "answer": 0,
    "explanation": "模型可以决定查什么，不能决定以谁的身份查。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "哪个选项里，模型根本见不到这个 key？",
  "q2": "把提问的人能看的，和 agent 能看的，并排放一放。",
  "q3": "谁在填这个参数？用户能不能影响它？"
};
