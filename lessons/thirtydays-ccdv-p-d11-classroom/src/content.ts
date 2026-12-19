// Day 11: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "two-changes",
  "en": "A support agent release changed two things at once: the model version and the description of the lookup_order tool. The next day the refund rejection rate is higher. The team cannot tell which change caused it. Which approach best prevents this situation in future releases?",
  "zh": "一次工单 agent 发布同时改了两样东西：模型版本和 lookup_order 工具的说明。第二天退款拒绝率升高，团队说不清是哪项改动引起的。哪种做法最能避免以后再出现这种情况？",
  "options": [
    {
      "en": "Add more reviewers to the pull request, so that both of the changes are read much more carefully",
      "zh": "给 PR 多加几个评审人，让两处改动都被更仔细地读一遍。",
      "outcome": "wrong:reviewers"
    },
    {
      "en": "Keep both changes in place, and add a dashboard that shows the refund rejection rate by hour",
      "zh": "两处改动都留着，加一个按小时显示退款拒绝率的看板。",
      "outcome": "wrong:dashboard"
    },
    {
      "en": "Ask the model to explain, in the answer itself, which change caused the higher rejection rate",
      "zh": "让模型在回答里解释，是哪项改动让拒绝率变高的。",
      "outcome": "wrong:askmodel"
    },
    {
      "en": "Ship each kind of change separately or make them separately reversible, and gate each on evals",
      "zh": "两种改动分开发，或保证能各自回滚，而且每一项都过评估集。",
      "outcome": "correct"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "MCP connector",
    "note": "看工具集配置那一节，只开需要的工具长这样",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/mcp-connector"
  },
  {
    "kind": "官方文档",
    "title": "Model IDs and versioning",
    "note": "哪种标识是固定版本，哪种会悄悄往前走",
    "url": "https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions"
  }
];
