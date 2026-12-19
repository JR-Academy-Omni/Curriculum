// Day 1: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "score-report",
  "en": "A colleague passed CCDV-P with a scaled score of 735. The score report shows only 48% correct for one domain. What should you tell them?",
  "zh": "同事以量表分 735 通过了 CCDV-P，成绩单上有一个域只答对 48%。你该怎么跟他说？",
  "options": [
    {
      "en": "The result is invalid, because every domain must reach 72%.",
      "zh": "成绩无效，每个域都要到 72%。",
      "outcome": "wrong:every-domain"
    },
    {
      "en": "Domain percentages are diagnostic only; the total scaled score decides the pass.",
      "zh": "各域百分比只作诊断，过不过看总量表分。",
      "outcome": "correct"
    },
    {
      "en": "Retake just that domain within 14 days to keep the certificate.",
      "zh": "14 天内只重考这一个域，才能保住证书。",
      "outcome": "wrong:one-domain"
    },
    {
      "en": "The unscored questions were all in that domain, so the result will be corrected later.",
      "zh": "不计分的题都在那个域，之后会更正成绩。",
      "outcome": "wrong:unscored"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方页面",
    "title": "认证常见问题",
    "note": "看看官方怎么介绍这几张证",
    "url": "https://anthropic-partners.skilljar.com/page/faq-certifications"
  },
  {
    "kind": "推荐观看",
    "title": "Building the future of agentic infrastructure",
    "note": "Anthropic 官方 YouTube，16 分钟，有空再看",
    "url": "https://www.youtube.com/watch?v=ksfm6jeTg3Q"
  },
  {
    "kind": "官方文件",
    "title": "CCDV-P Exam Guide",
    "note": "今天讲的形式、计分和 25 个考点，原文都在这里",
    "url": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf"
  }
];
