import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "In pairwise tests an LLM judge prefers the new version. When the two replies swap places in the prompt, its win rate drops sharply. What is happening, and what is the fix?",
    "questionZh": "两两比较时，评委更喜欢新版。把两个回复对调位置，新版的胜率大跌。这是怎么回事，怎么修？",
    "options": [
      {
        "label": "Position bias; judge each pair in both orders",
        "labelZh": "位置偏差；每一对正反各评一次"
      },
      {
        "label": "Verbosity bias; shorten every reply before judging",
        "labelZh": "啰嗦偏差；评之前把每个回复剪短"
      },
      {
        "label": "Judge drift; move to a newer judge model",
        "labelZh": "评委漂移；换更新的评委模型"
      },
      {
        "label": "Self-preference; remove the scoring rubric altogether",
        "labelZh": "自我偏好；干脆去掉评分标准"
      }
    ],
    "answer": 0,
    "explanation": "换个座位，结论就变，说明它看的是座位，不是内容。"
  },
  {
    "id": "q2",
    "question": "Judge scores rise with reply length, while human reviewers prefer short answers that solve the problem. What is the best correction?",
    "questionZh": "回复越长，评委给分越高，可真人更喜欢简短、能解决问题的。最好的修正是什么？",
    "options": [
      {
        "label": "Ask the system to write longer replies, so that the judge and the reviewers both give it higher scores",
        "labelZh": "让系统把回复写得更长，两边的分都能高一点"
      },
      {
        "label": "Stop using human reviewers, since they disagree",
        "labelZh": "不再用真人评审，反正他们意见不一样"
      },
      {
        "label": "Reward solving the problem in the rubric, penalise filler, then compare with people again",
        "labelZh": "在标准里奖励解决问题、扣掉废话，再跟真人对一遍"
      },
      {
        "label": "Raise the judge's temperature",
        "labelZh": "把评委的 temperature 调高"
      }
    ],
    "answer": 2,
    "explanation": "评委奖励的是长度，不是解决问题，所以要改的是评分标准，改完以后再跟真人对一遍，看分数对不对得上。"
  },
  {
    "id": "q3",
    "question": "Average judge scores fell from 4.2 to 3.8, but the evaluated system did not change. The judge model was updated in between. What should the team do?",
    "questionZh": "评委平均分从 4.2 掉到 3.8，被评的系统没改过。中间评委模型更新了。团队该怎么做？",
    "options": [
      {
        "label": "Conclude that the system has regressed and roll it back at once",
        "labelZh": "认定系统退步了，马上回滚"
      },
      {
        "label": "Pin the judge version and check it on a fixed, human-scored set",
        "labelZh": "钉住评委版本，用固定的人工打分样本检查它"
      },
      {
        "label": "Ignore it, because scores always move a little",
        "labelZh": "别管它，分数总会动一动"
      },
      {
        "label": "Update the evaluated system to the new model as well",
        "labelZh": "把被评的系统也换成新模型"
      }
    ],
    "answer": 1,
    "explanation": "被评的系统没变，变的是评委的版本，所以分数掉了不能先怪系统，要先用固定样本检查评委。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "什么变了，结论就跟着变了？",
  "q2": "问题在回复，还是在给分的标准？",
  "q3": "这两个月里，真正变了的是谁？"
};
