import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "An agent can draft contracts and send them to customers. Which human-approval design is most appropriate?",
    "questionZh": "一个 agent 能起草合同，还能发给客户。哪种人工审批的设计最合适？",
    "options": [
      {
        "label": "Legal approves every paragraph as soon as the agent has drafted it",
        "labelZh": "agent 每写完一段，法务就审一段"
      },
      {
        "label": "Legal samples the logs once a week, after the contracts have already gone out",
        "labelZh": "合同发出去以后，法务每周抽查日志"
      },
      {
        "label": "The responsible salesperson approves each contract just before it is sent",
        "labelZh": "负责的销售，在合同发出前确认一次"
      },
      {
        "label": "No approval is needed when the model reports high confidence",
        "labelZh": "模型说自己把握很大，就不用审"
      }
    ],
    "answer": 2,
    "explanation": "发出去就收不回来，所以门放在发出前。段段都审，审的人会麻木；事后再看，合同已经在客户手里了。"
  },
  {
    "id": "q2",
    "question": "Users persuade a refund agent to return more money than they paid. Which control fits this abuse path best?",
    "questionZh": "用户哄着退款 agent，退的钱比付的还多。哪种控制最对这条路子？",
    "options": [
      {
        "label": "A check in the refund tool that caps the amount at what was paid, with approval above a threshold",
        "labelZh": "退款工具里卡死：不能超过实付金额，过了阈值再请人批"
      },
      {
        "label": "A firmer system prompt that asks the model to be careful with refunds",
        "labelZh": "把 system prompt 写严一点，让模型小心退款"
      },
      {
        "label": "A monthly audit of all refund logs by the finance team",
        "labelZh": "财务每个月查一遍退款日志"
      },
      {
        "label": "A second question asking the model how sure it is",
        "labelZh": "再问一句模型：你有多大把握？"
      }
    ],
    "answer": 0,
    "explanation": "工具里算得出来的事，就让工具挡，谁来哄都没用。大额的，再加一个人看。"
  },
  {
    "id": "q3",
    "question": "A health assistant refuses every message that mentions a medicine. Users can no longer ask whether to take it with food. What is the better design?",
    "questionZh": "健康助手只要看到药名就拒绝。现在用户连“饭前吃还是饭后吃”都问不了。怎么设计更好？",
    "options": [
      {
        "label": "Keep the rule, since refusing is always the safer choice for a health product",
        "labelZh": "规则留着，反正拒绝总是更安全"
      },
      {
        "label": "Remove all guardrails so that nobody is blocked",
        "labelZh": "护栏全拆掉，谁都不拦"
      },
      {
        "label": "Move to a larger model and keep the same rule",
        "labelZh": "换个更大的模型，规则照旧"
      },
      {
        "label": "Check outputs for risky dosage advice, and measure wrong refusals too",
        "labelZh": "检查输出里有没有危险的剂量建议，同时测误拦"
      }
    ],
    "answer": 3,
    "explanation": "危险的是乱给剂量，不是提到药名。拦准一点，再数数误伤了多少人。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "哪个动作一做，就收不回来了？",
  "q2": "哪一个，是用户怎么说都绕不过去的？",
  "q3": "真正危险的，是提到药名，还是别的什么？"
};
