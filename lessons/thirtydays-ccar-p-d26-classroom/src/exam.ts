import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A company wants every team to install plugins only from a marketplace that security has reviewed, and no team should be able to change that. Where should this be set?",
    "questionZh": "公司要求所有团队只能从安全部门审过的 marketplace 装 plugin，而且谁也改不了。该设在哪儿？",
    "options": [
      {
        "label": "A note in the onboarding wiki asking every team to comply politely",
        "labelZh": "写在入职文档里，请各队自觉遵守"
      },
      {
        "label": "Managed settings, pushed down by the organization",
        "labelZh": "managed settings，由组织统一下发"
      },
      {
        "label": "A project settings file that each team can edit when needed",
        "labelZh": "项目里的设置文件，各队需要时可以改"
      },
      {
        "label": "A hook in every repository that prints a warning for other sources",
        "labelZh": "每个仓库里放个 hook，遇到别的来源就打印提醒"
      }
    ],
    "answer": 1,
    "explanation": "个人和项目的设置都盖不过 managed settings，所以这种底线放这里。写在文档里的，只是请大家自觉。"
  },
  {
    "id": "q2",
    "question": "A developer wants Claude Code to draft a migration design and touch no file until the team signs it off. Which permission mode fits?",
    "questionZh": "开发者想让 Claude Code 先出一份迁移方案，团队点头之前不碰任何文件。用哪种权限模式？",
    "options": [
      {
        "label": "acceptEdits, so that file changes need no confirmation",
        "labelZh": "acceptEdits，改文件不用确认"
      },
      {
        "label": "bypassPermissions, so that nothing interrupts the work",
        "labelZh": "bypassPermissions，不让任何确认打断"
      },
      {
        "label": "auto, so that a classifier decides what is allowed",
        "labelZh": "auto，让分类器来判断放行什么"
      },
      {
        "label": "plan, which proposes changes without making them",
        "labelZh": "plan，只出方案，不动手"
      }
    ],
    "answer": 3,
    "explanation": "题目的关键是先别动手。plan 只出方案，等人点头再说。"
  },
  {
    "id": "q3",
    "question": "An AI assistant produced one 2,000-line change that touches billing and login code. The submitter says the tests pass. What should happen next?",
    "questionZh": "AI 一次交出 2000 行改动，碰了计费和登录的代码。提交的人说测试都过了。接下来怎么办？",
    "options": [
      {
        "label": "Split it into smaller pull requests and have a person review the billing and login parts closely",
        "labelZh": "拆成几个小 PR，计费和登录那部分让人细看"
      },
      {
        "label": "Merge it, because passing tests prove the change is correct",
        "labelZh": "合并，测试过了就说明没问题"
      },
      {
        "label": "Let a review subagent approve it, so the submitter need not read it",
        "labelZh": "让审查 subagent 批准，提交的人不必细读"
      },
      {
        "label": "Ask the model to promise it made no mistakes",
        "labelZh": "让模型保证它没有写错"
      }
    ],
    "answer": 0,
    "explanation": "测试过了，只说明测到的地方没事。计费和登录出错代价大，所以要拆开，再让人细看。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "谁也改不了，应该由谁来下发？",
  "q2": "哪一种，本来就不动手？",
  "q3": "这么大的一份，谁看得过来？"
};
