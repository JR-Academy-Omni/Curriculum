// Day 30: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "talk",
  "en": "A candidate booked an in-person test center exam for Saturday at 10:00. On Thursday evening, the candidate notices that the name on the government ID does not match the name on the exam registration. Which is the most important consideration?",
  "zh": "你刚考完 CCDV-P。一位下周要考的朋友在群里问你，考了哪些题。哪种回复是可以的？",
  "options": [
    {
      "en": "Describe a few of the scenarios in your own words, without pasting any of the questions",
      "zh": "不贴原题，只用自己的话讲几个考到的场景。",
      "outcome": "wrong:gist"
    },
    {
      "en": "Wait for your own result to arrive, and then share the questions that you still remember",
      "zh": "等自己的成绩出来以后，再把记得的题告诉朋友。",
      "outcome": "wrong:wait"
    },
    {
      "en": "Say nothing in the group, and tell this one friend about the questions in private",
      "zh": "群里不说，私下单独告诉这一位朋友就好。",
      "outcome": "wrong:private"
    },
    {
      "en": "Share your study routine and the public exam guide",
      "zh": "讲怎么复习、怎么分配时间，再把公开考纲发给朋友。",
      "outcome": "correct"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方页面",
    "title": "Claude 认证考试页（Pearson VUE）",
    "note": "约考、改期、证件，考前再核一遍",
    "url": "https://www.pearsonvue.com/us/en/anthropic.html"
  },
  {
    "kind": "官方页面",
    "title": "认证常见问题（Anthropic Partner Academy）",
    "note": "续证和重考的规则，都在这里",
    "url": "https://anthropic-partners.skilljar.com/page/faq-certifications"
  }
];
