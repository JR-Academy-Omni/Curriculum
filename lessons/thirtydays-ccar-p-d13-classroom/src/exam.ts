import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "Lawyers often ask whether one clause of an 80-page contract template conflicts with an appendix. Which approach fits best?",
    "questionZh": "律师常问，一份 80 页的合同模板里，某一条和附件有没有冲突。哪种做法最合适？",
    "options": [
      {
        "label": "Split it into chunks and return the top three for each question",
        "labelZh": "切成小块，每个问题取最像的三块"
      },
      {
        "label": "Let an agent search the public internet for similar contracts",
        "labelZh": "让 agent 去公网上搜类似的合同"
      },
      {
        "label": "Put the whole template in context and cache it",
        "labelZh": "把整份模板放进上下文，再配上缓存"
      },
      {
        "label": "Train a separate model on the template",
        "labelZh": "用这份模板另外训练一个模型"
      }
    ],
    "answer": 2,
    "explanation": "资料不大，问题又要两头对照。切开了，多半只捞到一头。"
  },
  {
    "id": "q2",
    "question": "A chunk says \"Revenue grew 3% this quarter\", but the company and period are only in other chunks, so searches miss it. What helps most?",
    "questionZh": "有一块写着“本季度收入增长 3%”，公司和季度却在别的块里，怎么都搜不到它。什么最管用？",
    "options": [
      {
        "label": "Add a short note to each chunk, saying where it comes from, before indexing",
        "labelZh": "建索引之前，给每块加一句说明，写清它从哪儿来"
      },
      {
        "label": "Return fifty chunks instead of five",
        "labelZh": "从返回五块改成五十块"
      },
      {
        "label": "Move to a larger model tier",
        "labelZh": "换更大的模型"
      },
      {
        "label": "Remove keyword search and rely on meaning only",
        "labelZh": "去掉关键词检索，只靠语义"
      }
    ],
    "answer": 0,
    "explanation": "切下来的时候，把名字弄丢了。补回去，它就能被找到。这就是 contextual retrieval。"
  },
  {
    "id": "q3",
    "question": "Engineers ask why an API in a fast-changing codebase sometimes times out. Finding out means following calls across files. Which approach fits?",
    "questionZh": "工程师想知道，一个天天在改的代码库里，某个接口为什么偶尔超时。要顺着调用一个个文件追。哪种做法合适？",
    "options": [
      {
        "label": "A vector index of the codebase that is rebuilt once a month",
        "labelZh": "给代码库建向量索引，每月重建一次"
      },
      {
        "label": "The entire codebase pasted into every single request",
        "labelZh": "每次请求都把整个代码库贴进去"
      },
      {
        "label": "A fixed list of common questions",
        "labelZh": "一份固定的常见问题"
      },
      {
        "label": "An agent with search and read tools, plus a limit on steps",
        "labelZh": "给 agent 搜索和读取工具，再加一个步数上限"
      }
    ],
    "answer": 3,
    "explanation": "下一步看哪儿，要看上一步发现了什么，索引又追不上天天变的代码。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "两处都得看到，才能比。谁能保证两处都在？",
  "q2": "这一块缺了什么，搜索的人才找不到它？",
  "q3": "工程师自己查的时候，是一次找齐，还是边看边追？"
};
