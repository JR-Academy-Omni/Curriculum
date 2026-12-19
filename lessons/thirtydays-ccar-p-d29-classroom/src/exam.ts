import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A candidate's second mock total went up, but the domain with the largest weight did not move at all. What should be examined next?",
    "questionZh": "考生第二套模考总分涨了，可占比最大的那个 domain 一点没动。下一步看什么？",
    "options": [
      {
        "label": "Nothing, because the total went up",
        "labelZh": "什么都不用看，总分涨了"
      },
      {
        "label": "The smallest domain, because it is the easiest to raise",
        "labelZh": "最小的那个 domain，它最容易提"
      },
      {
        "label": "Only the questions that were answered fastest",
        "labelZh": "只看答得最快的那些题"
      },
      {
        "label": "That domain's mistakes, sorted into the three piles",
        "labelZh": "那个 domain 的错题，按三堆分一分"
      }
    ],
    "answer": 3,
    "explanation": "总分涨了，不代表最大的那块补上了。看它的错题是不会、读漏，还是被带跑，再对症补。"
  },
  {
    "id": "q2",
    "question": "Which item belongs on a one-page checklist for the day before the exam?",
    "questionZh": "考前一天的一页纸清单里，该放哪一条？",
    "options": [
      {
        "label": "Review the whole of Domain 3 again from beginning to end",
        "labelZh": "复习 Domain 3"
      },
      {
        "label": "A concrete rule: with side effects, make it idempotent first",
        "labelZh": "一条具体规则：有副作用，先幂等再重试"
      },
      {
        "label": "Start a newly bought question bank and work through its first sections",
        "labelZh": "开始刷刚买的新题库"
      },
      {
        "label": "Read the whole syllabus again from the top",
        "labelZh": "把考纲从头再读一遍"
      }
    ],
    "answer": 1,
    "explanation": "清单里要写具体到一个判断的规则。复习某个 domain 太大，明天你不知道从哪下手。"
  },
  {
    "id": "q3",
    "question": "Halfway through the exam, a candidate catches himself estimating his score. What should he do?",
    "questionZh": "考到一半，考生发现自己在心里估分。该怎么办？",
    "options": [
      {
        "label": "Return to the current question, because scores can wait until the end",
        "labelZh": "回到眼前这道题，分数等考完再看"
      },
      {
        "label": "Stop and recompute the pace for every domain",
        "labelZh": "停下来，把每个 domain 的节奏重算一遍"
      },
      {
        "label": "Speed up on all remaining questions, whatever they are",
        "labelZh": "后面的题都加速，不管难易"
      },
      {
        "label": "Leave the next ten questions unanswered",
        "labelZh": "接下来十题先空着"
      }
    ],
    "answer": 0,
    "explanation": "估分帮不了你答下一题。把注意力放回眼前这一道。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "最大的那块，错在哪一堆？",
  "q2": "哪一条，能直接拿来用？",
  "q3": "估分，能帮你答对下一题吗？"
};
