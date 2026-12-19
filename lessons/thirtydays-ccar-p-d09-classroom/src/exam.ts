import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A request begins with the current time to the second, followed by a 30,000-token manual with a cache breakpoint at its end. The hit rate is near zero. What is the most effective fix?",
    "questionZh": "请求第一行是精确到秒的当前时间，后面是三万 token 的手册，末尾放了断点。命中率接近零。最有效的改法是什么？",
    "options": [
      {
        "label": "Move the time to after the breakpoint.",
        "labelZh": "把时间挪到断点后面。"
      },
      {
        "label": "Add more breakpoints inside the manual.",
        "labelZh": "在手册里多放几个断点。"
      },
      {
        "label": "Cut the manual down to 10,000 tokens so that it fits the cache better.",
        "labelZh": "把手册砍到一万 token，好放进缓存。"
      },
      {
        "label": "Switch to a model with a longer context window.",
        "labelZh": "换一个上下文窗口更长的模型。"
      }
    ],
    "answer": 0,
    "explanation": "第一行每次都变，后面再长再稳定也对不上。多放断点没用，前缀本身就不一样。"
  },
  {
    "id": "q2",
    "question": "Which order gives a support agent the best chance of cache hits?",
    "questionZh": "客服 agent 的请求按哪种顺序排，最容易命中缓存？",
    "options": [
      {
        "label": "User name, new question, system prompt, tools, then the knowledge base",
        "labelZh": "用户名、新问题、system prompt、工具、知识库"
      },
      {
        "label": "New question, history, knowledge base, system prompt, then the tools",
        "labelZh": "新问题、对话历史、知识库、system prompt、工具"
      },
      {
        "label": "Any order works, because the cache compares blocks one by one",
        "labelZh": "什么顺序都行，缓存是一块一块单独比的"
      },
      {
        "label": "Tools, system prompt, knowledge base, history, then the new question",
        "labelZh": "工具、system prompt、知识库、对话历史，最后是新问题"
      }
    ],
    "answer": 3,
    "explanation": "越不常变的越靠前。缓存比的是从头开始的一整段，不是一块一块比。"
  },
  {
    "id": "q3",
    "question": "An assistant puts a 20,000-token procurement policy in every request, but fewer than 10% of requests concern procurement. What is the best change?",
    "questionZh": "助手每次请求都带着两万 token 的采购制度，可问到采购的不到一成。怎么改最好？",
    "options": [
      {
        "label": "Keep it there, because cached content costs nothing at all.",
        "labelZh": "留着，缓存里的内容不要钱。"
      },
      {
        "label": "Delete the policy and rely on what the model already knows about procurement.",
        "labelZh": "删掉，靠模型自己懂的采购知识。"
      },
      {
        "label": "Load it on demand, for example as a Skill.",
        "labelZh": "用到才加载，比如做成 Skill。"
      },
      {
        "label": "Move it to the very end of every request.",
        "labelZh": "把它挪到每次请求的最后面。"
      }
    ],
    "answer": 2,
    "explanation": "命中了也是要付钱的，只是便宜。九成用不上的东西，还会分走它的注意力。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "缓存从哪儿开始比？那儿每次都一样吗？",
  "q2": "谁最不常变，谁排第一。",
  "q3": "命中缓存，是免费，还是便宜？"
};
