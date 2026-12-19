import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A candidate scored 40% on a domain worth 7% and 60% on a domain worth 21%. Which should get review time first?",
    "questionZh": "一位考生在占 7% 的 domain 上答对 40%，在占 21% 的 domain 上答对 60%。先补哪块？",
    "options": [
      {
        "label": "The 7% domain, because its score is the lowest",
        "labelZh": "7% 那块，它的分最低"
      },
      {
        "label": "The 21% domain, because its weight times missed share is larger",
        "labelZh": "21% 那块，占比乘丢分更大"
      },
      {
        "label": "Neither one, because only the total scaled score matters in the end",
        "labelZh": "都不用，只看总分"
      },
      {
        "label": "Whichever domain has more questions answered correctly",
        "labelZh": "答对更多的那块"
      }
    ],
    "answer": 1,
    "explanation": "二十一乘四十，是八百四十。七乘六十，是四百二十。多一倍。"
  },
  {
    "id": "q2",
    "question": "A candidate knew that zero data retention does not control where data is processed, but missed the phrase 'must stay in one region' in the stem. Which pile is this mistake?",
    "questionZh": "考生知道零数据保留管不了在哪儿处理，却漏看了题干里的「必须留在一个地区」。这道错题属于哪一堆？",
    "options": [
      {
        "label": "Did not know it",
        "labelZh": "不会"
      },
      {
        "label": "Pulled off by a distractor",
        "labelZh": "被干扰项带跑"
      },
      {
        "label": "Not worth sorting",
        "labelZh": "不用归类"
      },
      {
        "label": "Missed a constraint",
        "labelZh": "读漏约束"
      }
    ],
    "answer": 3,
    "explanation": "知识点他会，是题干里的那句话没看到。补法是先写下决定性约束，再选。"
  },
  {
    "id": "q3",
    "question": "Which fix suits a mistake from the pile 'did not know it'?",
    "questionZh": "「不会」这一堆的错题，用哪种办法补？",
    "options": [
      {
        "label": "Go back to the day that taught it and redo that day's practice",
        "labelZh": "回到讲它的那一天，重做那天的练习"
      },
      {
        "label": "Write the deciding constraint on paper before choosing an answer, every time",
        "labelZh": "先写下决定性约束，再选答案"
      },
      {
        "label": "Copy the tempting option into a distractor list",
        "labelZh": "把诱人的选项抄进干扰项清单"
      },
      {
        "label": "Do ten new questions on any topic",
        "labelZh": "随便做十道新题"
      }
    ],
    "answer": 0,
    "explanation": "不会就是真的不会，要回去补那个知识点，只看解析，补不了这一类题。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "两块各乘一下，哪个大？",
  "q2": "他会这个知识点吗？",
  "q3": "这一堆缺的是什么？"
};
