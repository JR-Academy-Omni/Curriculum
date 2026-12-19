import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A support agent is 70% of monthly spend, mostly input tokens. Every request carries a long, stable prefix, yet the cache hit rate is very low. The system prompt opens with the user's tier and the current time. What is the best first fix?",
    "questionZh": "客服 agent 占月成本的七成，大多是输入 token。每次请求都带着一大段固定内容，缓存命中率却很低。system prompt 开头写着会员等级和当前时间。第一刀砍哪儿最好？",
    "options": [
      {
        "label": "Switch the whole agent to the lightest model tier available",
        "labelZh": "整个 agent 换成最轻的模型档位"
      },
      {
        "label": "Remove the knowledge base from every request",
        "labelZh": "每次请求都不带知识库了"
      },
      {
        "label": "Ask the model for shorter answers",
        "labelZh": "让模型答短一点"
      },
      {
        "label": "Move the changing content after the stable prefix",
        "labelZh": "把会变的内容，挪到固定内容后面"
      }
    ],
    "answer": 3,
    "explanation": "开头一变，后面整段都对不上缓存。把会变的内容挪到后面就行，不用换模型，也不用砍功能。"
  },
  {
    "id": "q2",
    "question": "Evaluation scores changed suddenly although the team changed nothing. Production calls an older model through an alias that points to its newest dated snapshot. What would have prevented the surprise?",
    "questionZh": "评估分数突然变了，团队什么都没改。生产环境用别名调用一个较老的模型，这个别名会指向最新的日期快照。怎样能避免这种意外？",
    "options": [
      {
        "label": "Pin an exact model ID, and change it only after regression tests",
        "labelZh": "钉住具体的模型 ID，跑完回归测试再换"
      },
      {
        "label": "Run the evaluation suite less often, so that small changes stay unnoticed",
        "labelZh": "少跑几次评估，小变化就看不见了"
      },
      {
        "label": "Choose a larger tier, which is updated less",
        "labelZh": "选更大的档位，它更新得少"
      },
      {
        "label": "Raise retrieval depth to absorb changes",
        "labelZh": "加大检索深度，把变化吸收掉"
      }
    ],
    "answer": 0,
    "explanation": "钉住了版本，什么时候换、换不换，都由团队自己决定，不会在背后被换掉。"
  },
  {
    "id": "q3",
    "question": "A model retires in two months. Regression shows the replacement is equal or better on most cases, but clearly worse on table calculations. Which plan is best?",
    "questionZh": "一个模型两个月后下线。回归测试显示，新模型大多持平或更好，但表格计算明显变差。哪个计划最好？",
    "options": [
      {
        "label": "Switch today and accept the table errors, as most cases improved",
        "labelZh": "今天就切，表格错就错了，反正大多数变好了"
      },
      {
        "label": "Postpone the migration until a better replacement appears",
        "labelZh": "先不迁，等更好的替代模型出来"
      },
      {
        "label": "Retune the prompt for tables, retest, rebuild the baseline, then switch before the date",
        "labelZh": "针对表格重调，再测，重建基线，下线日前切过去"
      },
      {
        "label": "Stop testing, because results will change again",
        "labelZh": "别测了，反正结果还会变"
      }
    ],
    "answer": 2,
    "explanation": "新模型哪里变差就补哪里，补完再测，同时从下线日往回倒排时间，这样既修了问题，又赶得上日子。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "开头那两样东西，每次都一样吗？",
  "q2": "他们没动，那是谁动了？",
  "q3": "哪个计划，既修了问题，又赶得上日子？"
};
