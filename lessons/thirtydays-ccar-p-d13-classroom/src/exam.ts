import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A retailer's support assistant answers from 300,000 help articles. A few hundred change each week, and customers expect an answer within two seconds. Which approach fits best?",
    "questionZh": "一家零售商的客服助手要从三十万篇文章里回答问题，每周只改几百篇，客户等着，两秒内要答。哪种做法最合适？",
    "options": [
      {
        "label": "An agent that runs several search steps over the articles for every single question",
        "labelZh": "每个问题都让 agent 多步搜索这些文章"
      },
      {
        "label": "A prebuilt index with hybrid search, declining to answer when relevance is low",
        "labelZh": "预建索引，混合语义和关键词检索，相关度低时不硬答"
      },
      {
        "label": "All 300,000 articles placed into the context window with every question that arrives",
        "labelZh": "每次提问都把三十万篇文章全放进上下文"
      },
      {
        "label": "Answers written only from the model's own general knowledge, without looking anything up",
        "labelZh": "只靠模型自己的知识来回答，不去查资料"
      }
    ],
    "answer": 1,
    "explanation": "文章多又很少变，客户要两秒内拿到答案，预建索引最合适。混合检索能同时抓住意思和准确的字符串，相关度太低就不硬答，避免编造。多步搜索太慢，三十万篇放不进上下文，只靠模型自己的知识又没有出处。"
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
    "explanation": "切块时公司和季度被留在了别的块里，这一块本身看不出说的是谁。建索引前补上来源说明，它才能被搜到，这就是 contextual retrieval。多返回几块、换更大的模型、去掉关键词检索，都补不回丢掉的信息。"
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
    "explanation": "下一步看哪儿，要看上一步发现了什么，所以要让 agent 边看边追，并设步数上限。月度索引追不上天天变的代码，整个代码库每次都贴进去放不下也太贵，固定问题列表根本答不了这个问题。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "资料有多大，每周变多少，客户肯等多久？三个答案一对，就知道该选哪种。",
  "q2": "这一块缺了什么，搜索的人才找不到它？",
  "q3": "工程师自己查的时候，是一次找齐，还是边看边追？"
};
