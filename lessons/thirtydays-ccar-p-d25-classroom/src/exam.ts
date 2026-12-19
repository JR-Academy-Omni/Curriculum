import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "An SLA draft promises: \"Answers to all policy questions will be 100% accurate.\" What is the best revision?",
    "questionZh": "SLA 草稿写着：“所有政策问题的回答，100% 准确。”怎么改最好？",
    "options": [
      {
        "label": "Change the number to 99.9% and leave everything else in the sentence as it is",
        "labelZh": "改成 99.9%，别的不动"
      },
      {
        "label": "Set a measured target on a maintained test set, with human review for high-risk answers",
        "labelZh": "定一个在固定考题上量得出来的目标，高风险的转人工"
      },
      {
        "label": "Remove every promise about quality from the document",
        "labelZh": "把关于质量的话全删掉"
      },
      {
        "label": "Keep it, because a high goal motivates the team",
        "labelZh": "留着，目标高才有干劲"
      }
    ],
    "answer": 1,
    "explanation": "换个小数点，还是没法量。要写清用哪套题量、到多少、谁来兜底。"
  },
  {
    "id": "q2",
    "question": "An ADR picks a deployment surface by comparing features and cost. The bank has a data-residency rule that the ADR never mentions. What is the main gap?",
    "questionZh": "一份 ADR 比了功能和价格，选定了部署方式。银行有数据驻留的要求，ADR 里一个字没提。最大的缺口是什么？",
    "options": [
      {
        "label": "It compares too few vendors for a decision of this size and importance to the bank",
        "labelZh": "比的厂商太少"
      },
      {
        "label": "It should always choose the cheapest option",
        "labelZh": "应该永远选最便宜的"
      },
      {
        "label": "It is written in plain language instead of technical terms",
        "labelZh": "写得太白话，不够专业"
      },
      {
        "label": "A constraint from compliance is missing, with no trade-off or residual risk stated",
        "labelZh": "漏了合规的要求，也没写取舍和剩下的风险"
      }
    ],
    "answer": 3,
    "explanation": "先问一句，这个决定会碰到谁？碰到的人，他的要求要写在上面。"
  },
  {
    "id": "q3",
    "question": "A handoff package says: \"For any issue, contact the project lead.\" The lead leaves next month. What should replace this line?",
    "questionZh": "交接包写着：“有问题请联系项目负责人。”负责人下个月就走了。这句该换成什么？",
    "options": [
      {
        "label": "A runbook for common failures, with rollback steps and an on-call channel",
        "labelZh": "常见故障的处理步骤、怎么回滚，加一个值班渠道"
      },
      {
        "label": "The personal phone number of the lead, so that people can still call after the move",
        "labelZh": "负责人的私人电话，走了也能打"
      },
      {
        "label": "A longer description of every feature in the system",
        "labelZh": "把每个功能写得更详细"
      },
      {
        "label": "A request that the team report issues only in the daytime",
        "labelZh": "请大家白天再报问题"
      }
    ],
    "answer": 0,
    "explanation": "半夜三点，人找不到，纸还在。写下来的步骤，才不会离职。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "哪一种，三个月后还能拿出来对账？",
  "q2": "会议室里，少了哪一位？",
  "q3": "半夜三点，哪一个能帮上忙？"
};
