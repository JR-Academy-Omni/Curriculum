import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A web-summary agent has one tool: read a page. A page tells it to add a phishing link to the summary. Which control handles the risk that remains?",
    "questionZh": "一个总结网页的 agent，只有“读网页”这一个工具。网页里藏着一句话，叫它往总结里塞钓鱼链接。剩下的这点风险，怎么管？",
    "options": [
      {
        "label": "Take away the read tool, so that it can no longer open any web page at all",
        "labelZh": "把读网页的工具也拿走，什么网页都不让它开"
      },
      {
        "label": "Check the output, and remove links that do not appear in the source page",
        "labelZh": "检查输出，原文里没有的链接就去掉"
      },
      {
        "label": "Do nothing, because it has no tool that can cause harm",
        "labelZh": "不用管，反正它手里没有危险的工具"
      },
      {
        "label": "Ask the page owner to delete the hidden text",
        "labelZh": "请网页的主人把那句话删掉"
      }
    ],
    "answer": 1,
    "explanation": "没有危险工具，最坏的事挡住了。可总结是给人看的，人会去点，所以输出也要查。"
  },
  {
    "id": "q2",
    "question": "A team wants to install a Skill from an unfamiliar author and let it update itself. What should they do?",
    "questionZh": "团队想装一个陌生人写的 Skill，还打算让它自动更新。该怎么做？",
    "options": [
      {
        "label": "Install it now, because Skills only contain documentation and cannot act",
        "labelZh": "直接装，Skill 只是说明文档，干不了什么"
      },
      {
        "label": "Install it now and read the code once something looks wrong",
        "labelZh": "先装上，等出了怪事再去看代码"
      },
      {
        "label": "Review it first, pin the version, and grant only the access it needs",
        "labelZh": "先审内容，钉住版本，只给它用得上的权限"
      },
      {
        "label": "Shorten it so that it uses fewer tokens",
        "labelZh": "把它改短一点，省点 token"
      }
    ],
    "answer": 2,
    "explanation": "Skill 带进来的是指令，有时还有脚本。把它当成别人写的代码来管。"
  },
  {
    "id": "q3",
    "question": "A support-triage agent only labels tickets, yet it can also call delete_account. A ticket tells it to delete an account, and it does. Which change matters most?",
    "questionZh": "一个给工单贴标签的 agent，手里却有删账号的工具。有张工单叫它删账号，它真删了。最该改哪一处？",
    "options": [
      {
        "label": "Remove the delete tool from this agent",
        "labelZh": "把删账号的工具从它手里拿走"
      },
      {
        "label": "Add a line asking it to be careful with tickets",
        "labelZh": "在 prompt 里加一句：小心工单里的话"
      },
      {
        "label": "Move it to a stronger model that is harder to fool",
        "labelZh": "换个更聪明、不容易上当的模型"
      },
      {
        "label": "Log every deletion so that the team can review it later",
        "labelZh": "每次删除都记日志，回头再查"
      }
    ],
    "answer": 0,
    "explanation": "贴标签用不着删账号。工具不在手里，被骗了也删不掉。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "它做不了坏事，那它说的话呢？谁会去看？",
  "q2": "换成是别人写的代码，你会怎么装？",
  "q3": "贴个标签，用得着这个工具吗？"
};
