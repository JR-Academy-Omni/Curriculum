import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "An agent writes weekly price recommendations for people to review. It also holds a tool that updates prices directly. What is the best change?",
    "questionZh": "一个 agent 每周写调价建议，由人来看。它手里还有一个能直接改价的工具。最好的改法是什么？",
    "options": [
      {
        "label": "Keep the tool and write \"never change prices\" in the system prompt",
        "labelZh": "留着工具，在 system prompt 里写“不许改价”"
      },
      {
        "label": "Remove the tool, since the task is only to recommend",
        "labelZh": "把这个工具拿掉，任务只是写建议"
      },
      {
        "label": "Keep the tool, but record every use in a log that is checked monthly",
        "labelZh": "留着，每次使用都记日志，每月检查"
      },
      {
        "label": "Hand the tool to a subagent instead",
        "labelZh": "把工具转给一个 subagent"
      }
    ],
    "answer": 1,
    "explanation": "写一句不许用，是拜托它。把工具拿走，它就没得用。"
  },
  {
    "id": "q2",
    "question": "To answer one customer's question, an agent calls a tool that returns the entire 200,000-row orders table. What is the most suitable change?",
    "questionZh": "为了答一位客户的问题，agent 调的工具会把二十万行订单表全返回来。最合适的改法是什么？",
    "options": [
      {
        "label": "A larger context window so that all of the rows fit",
        "labelZh": "换更大的上下文窗口，让所有行放得下"
      },
      {
        "label": "Compaction right after the table arrives",
        "labelZh": "表一到就做 compaction"
      },
      {
        "label": "No change, since more data always gives better answers",
        "labelZh": "不用改，数据越多答得越好"
      },
      {
        "label": "A query that returns only this customer's matching orders",
        "labelZh": "换成只返回这位客户相关订单的查询"
      }
    ],
    "answer": 3,
    "explanation": "信息要，可这个拿法太费桌子。换个精准的查询，别的客户的数据也不会露出来。"
  },
  {
    "id": "q3",
    "question": "A subagent that only summarises documents inherits every tool of its orchestrator, including file writes and shell commands. What does least privilege suggest?",
    "questionZh": "一个只做文档摘要的 subagent，继承了 orchestrator 的全部工具，包括写文件和执行命令。按最小权限该怎么做？",
    "options": [
      {
        "label": "Give it read-only search and read tools, nothing more.",
        "labelZh": "只给它只读的搜索和读取工具，别的都不给。"
      },
      {
        "label": "Leave it, since a subagent should always match its orchestrator.",
        "labelZh": "不用动，subagent 就该和 orchestrator 一样。"
      },
      {
        "label": "Delete the subagent and let the orchestrator read everything.",
        "labelZh": "删掉 subagent，全让 orchestrator 来读。"
      },
      {
        "label": "Give it extra tools so it can recover from its own errors.",
        "labelZh": "再多给几个工具，让它自己从错误里恢复。"
      }
    ],
    "answer": 0,
    "explanation": "谁干什么活，就拿什么工具。读文档的，不需要能写能执行。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "任务的动词是什么？写建议，还是改价格？",
  "q2": "它需要数据，可需要这么多吗？",
  "q3": "它的活儿是读，那写文件的工具拿来干嘛？"
};
