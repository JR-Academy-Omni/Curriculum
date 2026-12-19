import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A long scenario question comes with a page of material. Which reading order saves the most time?",
    "questionZh": "一道长场景题，材料有一整页。哪种读法最省时间？",
    "options": [
      {
        "label": "Read every line of the long material, then finally look at the question",
        "labelZh": "把材料一行行读完，再看问题"
      },
      {
        "label": "Read the four options first, then guess which one fits",
        "labelZh": "先读四个选项，再猜哪个对"
      },
      {
        "label": "Read the last sentence, then find the deciding constraint",
        "labelZh": "先读最后一句，再带着问题在材料里找决定性的约束"
      },
      {
        "label": "Skip every question that comes with long material",
        "labelZh": "凡是材料长的题，一律跳过"
      }
    ],
    "answer": 2,
    "explanation": "知道问什么，才知道在材料里找什么。从头读到尾，常常读完发现答案在第一段。"
  },
  {
    "id": "q2",
    "question": "A question says 'Select TWO'. One option is clearly right, and you are unsure about the rest. What should you do?",
    "questionZh": "题目写着选两个。你有一个很确定，其余拿不准。怎么办？",
    "options": [
      {
        "label": "Choose the sure one and the likelier second, then mark it",
        "labelZh": "选那个确定的，再选更像的第二个，标记"
      },
      {
        "label": "Choose only the sure one, because a wrong second pick costs more",
        "labelZh": "只选确定的那一个，选错第二个更亏"
      },
      {
        "label": "Choose three options to improve the odds",
        "labelZh": "选三个，提高命中率"
      },
      {
        "label": "Leave it blank and return only if time remains",
        "labelZh": "先空着，有时间再回来"
      }
    ],
    "answer": 0,
    "explanation": "题目写了选几个，就选几个。拿不准的那个，选最像的，标记。"
  },
  {
    "id": "q3",
    "question": "You reach question 35 and your watch shows 80 minutes gone. What is the best response?",
    "questionZh": "做到第 35 题，表上已经走了 80 分钟。怎么办？",
    "options": [
      {
        "label": "Re-read every remaining stem twice to avoid careless mistakes",
        "labelZh": "剩下的题每道读两遍，免得粗心"
      },
      {
        "label": "Pick up the pace and lean on elimination for the next stretch",
        "labelZh": "加快节奏，接下来多用排除法"
      },
      {
        "label": "Stop marking questions, because marking takes time",
        "labelZh": "不再标记，标记也费时间"
      },
      {
        "label": "Spend the spare time on the hardest question so far",
        "labelZh": "把时间花在最难的那道上"
      }
    ],
    "answer": 1,
    "explanation": "第 35 题该是 60 分钟，你慢了 20 分钟。多用排除法，少从头细读，拿不准的标记。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "先看哪一句？",
  "q2": "题目让你选几个？",
  "q3": "该走到几分钟了？"
};
