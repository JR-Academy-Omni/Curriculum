import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "All tenants share one usage quota, and a single agent request has no turn limit. One customer's request starts looping. What is the fitting control?",
    "questionZh": "所有客户共用一份配额，单次请求又没有轮数上限。有个客户的请求开始打转。该用什么控制？",
    "options": [
      {
        "label": "A longer system prompt that explains how to avoid repeating the same steps",
        "labelZh": "把 system prompt 写长，教它别重复"
      },
      {
        "label": "A lighter model, so that each loop costs a little less",
        "labelZh": "换个轻一点的模型，转一圈便宜点"
      },
      {
        "label": "A monthly report of how much each tenant used",
        "labelZh": "每月出一份各家用量的报告"
      },
      {
        "label": "Turn and token limits per request, plus a quota for each tenant",
        "labelZh": "每次请求限轮数和 token，每个客户各有配额"
      }
    ],
    "answer": 3,
    "explanation": "光便宜一点，它照样能转到配额见底。要让它转到一定次数就停，也别让一家吃掉大家的份。"
  },
  {
    "id": "q2",
    "question": "Two risks look equally severe. One may leak customer files to an outside address. The other may stop the service for two hours. Which argument supports fixing the leak first?",
    "questionZh": "两条风险看着一样严重。一条可能把客户文件发到外面，一条可能让服务停两小时。先修泄露，理由是哪个？",
    "options": [
      {
        "label": "Leaks always affect more people than outages do",
        "labelZh": "泄露影响的人一定比停机多"
      },
      {
        "label": "Service can be restored, but leaked data cannot be taken back",
        "labelZh": "服务能恢复，泄出去的数据收不回来"
      },
      {
        "label": "Outages are the cloud provider's problem",
        "labelZh": "停机是云厂商的事"
      },
      {
        "label": "The leak has a longer description in the risk register than the outage",
        "labelZh": "清单里，泄露那条写得更长"
      }
    ],
    "answer": 1,
    "explanation": "差不多严重的时候，比一比能不能挽回。换成医院这种地方，停机也可能出大事，要结合业务说。"
  },
  {
    "id": "q3",
    "question": "A review lists 30 risks, and 25 are marked \"high\". The team can fix five this quarter. What should the architect add to the list?",
    "questionZh": "评审清单上 30 条风险，25 条标着“高”。这季度只修得了五条。架构师该给清单补上什么？",
    "options": [
      {
        "label": "Who can reach each risk, what happens then, and the cost to fix it",
        "labelZh": "每条写清：谁碰得到，碰到会怎样，修起来多贵"
      },
      {
        "label": "Ten more risks, so that nothing is missing from the register",
        "labelZh": "再加十条，别漏了"
      },
      {
        "label": "A red label on all 25 of the high items",
        "labelZh": "给那 25 条都贴上红标签"
      },
      {
        "label": "The name of the person who found each risk",
        "labelZh": "写上每条是谁发现的"
      }
    ],
    "answer": 0,
    "explanation": "都标高，等于把排序推给了别人。补上这几列，五条自己就浮出来了。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "哪一个，能让它停下来？",
  "q2": "两小时以后，哪一件还没过去？",
  "q3": "缺的是更多风险，还是排它们的依据？"
};
