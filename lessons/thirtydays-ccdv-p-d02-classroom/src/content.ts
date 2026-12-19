// Day 2: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "reschedule",
  "en": "You booked a Pearson test centre exam for Saturday at 10:00. On Thursday at 11:00 you realise you cannot attend. What happens if you try to reschedule now?",
  "zh": "你约了周六 10:00 的 Pearson 考场。周四 11:00 发现去不了。现在改期会怎样？",
  "options": [
    {
      "en": "You can reschedule freely at any time before the exam day.",
      "zh": "考试当天之前随时都能改。",
      "outcome": "wrong:any-time"
    },
    {
      "en": "The 48-hour deadline has already passed, so the exam fee is forfeited.",
      "zh": "48 小时的时限已经过了，考试费作废。",
      "outcome": "correct"
    },
    {
      "en": "You can fix it by writing to support within 14 days after the exam.",
      "zh": "考后 14 天内写信给支持团队就能补救。",
      "outcome": "wrong:after"
    },
    {
      "en": "The 1-hour deadline applies, so you still have time.",
      "zh": "适用 1 小时的时限，还来得及。",
      "outcome": "wrong:online"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方页面",
    "title": "认证常见问题",
    "note": "报名资格、重考、续证，对一遍官方说法",
    "url": "https://anthropic-partners.skilljar.com/page/faq-certifications"
  },
  {
    "kind": "官方页面",
    "title": "Pearson VUE 的 Claude 考试页",
    "note": "顺手看看线上监考的要求",
    "url": "https://www.pearsonvue.com/us/en/anthropic.html"
  },
  {
    "kind": "官方名单",
    "title": "Anthropic 支持的国家和地区",
    "note": "先查考试那天你在的地方",
    "url": "https://www.anthropic.com/supported-countries"
  }
];
