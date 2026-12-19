import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A migration agent works for several days and opens a new session each morning. It must remember which modules are done and which pitfalls it met. Which strategy fits best?",
    "questionZh": "迁移 agent 要干好几天，每天早上开新会话。它要记得哪些模块做完了、踩过哪些坑。哪种策略最合适？",
    "options": [
      {
        "label": "Compaction within each session, repeated whenever the window is nearly full",
        "labelZh": "每个会话里做 compaction，窗口快满就压一次"
      },
      {
        "label": "A memory tool that keeps progress outside the context window",
        "labelZh": "memory tool，把进度存在上下文窗口之外"
      },
      {
        "label": "A model with a much larger context window",
        "labelZh": "换一个上下文窗口大得多的模型"
      },
      {
        "label": "The highest effort level on every step",
        "labelZh": "每一步都用最高 effort"
      }
    ],
    "answer": 1,
    "explanation": "会话一关，桌子就清空了。要带到明天的，得写在本子上。"
  },
  {
    "id": "q2",
    "question": "After compaction, an agent edits a directory it was told at the start never to touch. What is the most likely cause?",
    "questionZh": "压缩之后，agent 改了一个开头就说过不许碰的目录。最可能的原因是什么？",
    "options": [
      {
        "label": "Claude stops following rules after about one hour of work.",
        "labelZh": "干了大约一小时，Claude 就不守规矩了。"
      },
      {
        "label": "The effort level was too low for a task that long.",
        "labelZh": "任务太长，effort 给低了。"
      },
      {
        "label": "The rule lived only in the early conversation and was dropped from the summary.",
        "labelZh": "那条规矩只在最早的对话里，摘要没带上它。"
      },
      {
        "label": "Compaction deletes the system prompt each time it runs.",
        "labelZh": "每次压缩都会删掉 system prompt。"
      }
    ],
    "answer": 2,
    "explanation": "摘要总会丢东西。不能丢的规矩，放进 system prompt，或者写进记忆。"
  },
  {
    "id": "q3",
    "question": "An agent has piled up hundreds of large test logs whose conclusions were already used. What addresses this most directly?",
    "questionZh": "agent 攒了几百份很长的测试日志，结论早就用过了。最直接的办法是什么？",
    "options": [
      {
        "label": "Context editing that clears old tool results",
        "labelZh": "用 context editing 清掉旧的工具结果"
      },
      {
        "label": "A memory tool that saves a full copy of every log",
        "labelZh": "用 memory tool 把每份日志完整存下来"
      },
      {
        "label": "A few good examples of short logs",
        "labelZh": "给几个短日志的好例子"
      },
      {
        "label": "Structured outputs for the final report",
        "labelZh": "最终报告用结构化输出"
      }
    ],
    "answer": 0,
    "explanation": "用完的草稿纸，收走就好。把它整份抄进本子，本子也会撑爆。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "明天早上开新会话，什么东西还在？",
  "q2": "那条规矩，当时是写在哪儿的？",
  "q3": "用完的草稿纸，该收走，还是该抄一遍？"
};
