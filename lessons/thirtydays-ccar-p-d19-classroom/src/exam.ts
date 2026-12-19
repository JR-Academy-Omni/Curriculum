import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A new prompt is run once on 50 test cases, and the pass rate rises from 80% to 84%. Run-to-run variation was never measured. What should come next?",
    "questionZh": "新 prompt 在 50 道题上各跑一次，通过率从 80% 到 84%。同一配置重复跑的波动，从没测过。下一步该做什么？",
    "options": [
      {
        "label": "Ship it, because a four-point gain is large enough to matter",
        "labelZh": "上线吧，四个点已经够大了"
      },
      {
        "label": "Run the new prompt once more and keep whichever score is higher",
        "labelZh": "新 prompt 再跑一次，取高的那个分"
      },
      {
        "label": "Repeat runs to measure variation, then see if the gain exceeds it",
        "labelZh": "重复跑，量出波动，再看涨幅有没有超过它"
      },
      {
        "label": "Move to a larger model and repeat the single run",
        "labelZh": "换更大的模型，再各跑一次"
      }
    ],
    "answer": 2,
    "explanation": "还不知道同一个配置自己会抖多少，就不能把这四个点的差别当成改进。"
  },
  {
    "id": "q2",
    "question": "A team wants to know whether a prompt change or a retrieval change improves accuracy. Which design gives the clearest answer?",
    "questionZh": "团队想知道，是改 prompt 有用，还是换检索有用。哪种设计看得最清楚？",
    "options": [
      {
        "label": "Compare each change alone with the same baseline, on the same cases, with repeats",
        "labelZh": "两个改动分别跟同一个旧版比，同一批题，多跑几遍"
      },
      {
        "label": "Apply both changes at once and compare the result with the baseline, to save budget",
        "labelZh": "两个一起改，再跟旧版比，省预算"
      },
      {
        "label": "Test the prompt on easy cases and retrieval on hard cases, then compare the gains",
        "labelZh": "prompt 用简单题测，检索用难题测，再比谁涨得多"
      },
      {
        "label": "Ask users which of the versions they like",
        "labelZh": "问用户喜欢哪一版"
      }
    ],
    "answer": 0,
    "explanation": "分开改，用同一批题，每个再多跑几遍。这三样都齐了，才分得清功劳是谁的。"
  },
  {
    "id": "q3",
    "question": "An order agent tells a user they have no orders. The trace shows an empty list from the lookup tool, and the tool's log shows an authorization error behind it. What is the root cause?",
    "questionZh": "订单 agent 告诉用户，您没有订单。trace 里查询工具返回空列表，而工具日志里，背后是一个权限错误。根因是什么？",
    "options": [
      {
        "label": "The model hallucinated an answer without any data to support it",
        "labelZh": "模型没有依据，自己编了答案"
      },
      {
        "label": "The prompt did not tell the agent to be polite",
        "labelZh": "prompt 没要求 agent 有礼貌"
      },
      {
        "label": "The model tier is too small for order questions",
        "labelZh": "模型档位太小，处理不了订单问题"
      },
      {
        "label": "The tool turned an error into an empty list",
        "labelZh": "工具把错误变成了空列表"
      }
    ],
    "answer": 3,
    "explanation": "模型拿到的本来就是一个空列表，它没有说谎。真正的问题是工具把权限错误藏了起来，只返回了空。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "这四个点，会不会是自己抖出来的？",
  "q2": "哪一种，能把功劳分清楚？",
  "q3": "往前找，最早是哪一步不对？"
};
