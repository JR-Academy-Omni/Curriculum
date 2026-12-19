import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "An agent must read one user's calendar. Which design follows least privilege?",
    "questionZh": "一个 agent 要读某位用户的日历。哪种设计符合最小权限？",
    "options": [
      {
        "label": "A tool that can read and edit every calendar in the company",
        "labelZh": "能读写全公司日历的工具"
      },
      {
        "label": "One admin credential that every agent shares",
        "labelZh": "所有 agent 共用一把管理员凭证"
      },
      {
        "label": "A tool limited to reading that user's calendar, using the user's own permissions",
        "labelZh": "只能读这位用户日历的工具，用他本人的权限"
      },
      {
        "label": "A tool with full access, plus a prompt asking the model to be careful",
        "labelZh": "完全权限的工具，再在 prompt 里叮嘱小心"
      }
    ],
    "answer": 2,
    "explanation": "权限给到刚好够用，而且按用户本人的权限查。叮嘱模型小心，管不住工具能做什么。"
  },
  {
    "id": "q2",
    "question": "A refund process has clear, fixed steps that never change. How should the work be structured?",
    "questionZh": "退款流程有清楚的、固定的几步，从不变化。工作该怎么搭？",
    "options": [
      {
        "label": "As a workflow with fixed steps",
        "labelZh": "搭成固定步骤的 workflow"
      },
      {
        "label": "As an open-ended agent that decides every step",
        "labelZh": "交给自由发挥的 agent，每一步它定"
      },
      {
        "label": "As one huge prompt with no tools",
        "labelZh": "写一个超长 prompt，不接工具"
      },
      {
        "label": "As several agents voting on each step",
        "labelZh": "几个 agent 每一步投票"
      }
    ],
    "answer": 0,
    "explanation": "步骤写得清，就用 workflow。让 agent 自己定，只会多出不稳定。"
  },
  {
    "id": "q3",
    "question": "An assistant gives bad answers on questions about a policy document. What should the team check first?",
    "questionZh": "助手在问政策文档的问题上总答错。团队先查什么？",
    "options": [
      {
        "label": "Whether switching to a much larger and more expensive model would fix it all",
        "labelZh": "换个更大的模型会不会好"
      },
      {
        "label": "Whether the system prompt needs a stricter tone",
        "labelZh": "system prompt 的语气要不要更严"
      },
      {
        "label": "Whether users are asking too many questions",
        "labelZh": "用户是不是问得太多"
      },
      {
        "label": "Whether retrieval and tool outputs gave the model the right text",
        "labelZh": "检索和工具返回，有没有把对的文字给模型"
      }
    ],
    "answer": 3,
    "explanation": "看到坏结果，先查模型拿到了什么。资料没给对，换什么模型都没用。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "给多少权限，才刚好够用？",
  "q2": "步骤清楚的活，要不要让 agent 自己定？",
  "q3": "模型拿到的资料，对吗？"
};
