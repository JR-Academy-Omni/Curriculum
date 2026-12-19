import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A finance team extracts fields from 500 invoices daily, matches them against purchase orders, and flags mismatches. The steps never change. Which approach fits best?",
    "questionZh": "财务每天从 500 张发票里抽字段，和采购单比对，标出对不上的。步骤从来不变。哪种做法最合适？",
    "options": [
      {
        "label": "An autonomous agent that decides its own next step as it goes",
        "labelZh": "自主 agent，边做边决定下一步"
      },
      {
        "label": "A multi-agent system that starts one subagent for every invoice",
        "labelZh": "多 agent 系统，每张发票派一个 subagent"
      },
      {
        "label": "One prompt that holds all 500 invoices at the same time",
        "labelZh": "把 500 张发票全塞进一个 prompt"
      },
      {
        "label": "A workflow with fixed steps that can each be tested alone",
        "labelZh": "步骤固定的 workflow，每一步都能单独测"
      }
    ],
    "answer": 3,
    "explanation": "步骤从来不变，这六个字就是答案。顺序让代码定，每一步都能单独测，出了错也知道在哪。"
  },
  {
    "id": "q2",
    "question": "A log-search subagent times out and returns an empty result. The orchestrator reports \"no anomalies in network logs.\" What is the core design flaw?",
    "questionZh": "查日志的 subagent 超时，返回了空结果。orchestrator 报告“网络日志无异常”。设计上最核心的毛病是什么？",
    "options": [
      {
        "label": "A failure looks the same as a valid \"nothing found\" result, so it disappears",
        "labelZh": "失败和“真的没查到”长得一样，于是失败就消失了"
      },
      {
        "label": "The subagent runs on a model tier that is too small for log analysis",
        "labelZh": "subagent 用的模型档位太小，分析不了日志"
      },
      {
        "label": "The orchestrator should search the logs by itself",
        "labelZh": "orchestrator 应该自己去查日志"
      },
      {
        "label": "The timeout value is too short",
        "labelZh": "超时时间设得太短"
      }
    ],
    "answer": 0,
    "explanation": "失败要返回明确的错误状态，orchestrator 才能老实写一句，这部分没查成。把超时调长，下次超得更久，还是一样。"
  },
  {
    "id": "q3",
    "question": "A team must apply a 40-page brand guide to external documents, but most agent tasks involve no writing. What is the most context-efficient approach?",
    "questionZh": "对外文档都要遵守 40 页的品牌规范，但 agent 的大多数任务根本不写东西。怎么做最省上下文？",
    "options": [
      {
        "label": "Paste the full guide into the system prompt of every request",
        "labelZh": "把整份规范贴进每次请求的 system prompt"
      },
      {
        "label": "Ask each user to paste the relevant pages of the guide into the conversation",
        "labelZh": "让用户每次自己把相关的几页贴进对话"
      },
      {
        "label": "Package the guide as a Skill that loads only for writing tasks",
        "labelZh": "把规范打成 Skill，写东西时才加载"
      },
      {
        "label": "Split the guide across four subagents that always run together",
        "labelZh": "把规范拆给四个 subagent，每次一起跑"
      }
    ],
    "answer": 2,
    "explanation": "用到才拿出来，不用就不占地方。全贴进 system prompt，等于每次查个天气都背着那 40 页。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "再读一遍题干的第二句话，步骤会变吗？",
  "q2": "空结果传到 orchestrator 手里，它分得出是没查到，还是没查成吗？",
  "q3": "大多数任务根本用不上这 40 页，那什么时候再把它拿出来？"
};
