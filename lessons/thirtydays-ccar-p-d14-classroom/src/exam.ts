import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "Agents from four teams must all read and update tickets in one ticketing system. Which connection fits best?",
    "questionZh": "四个团队的 agent 都要读写同一个工单系统。哪种连接方式最合适？",
    "options": [
      {
        "label": "Separate API functions written and maintained by each team",
        "labelZh": "每个团队各写各的 API 函数，各自维护"
      },
      {
        "label": "One shared MCP server that manages tools, permissions and audit",
        "labelZh": "一个共用的 MCP server，统一管工具、权限和审计"
      },
      {
        "label": "Shell access to the ticketing database for every agent",
        "labelZh": "给每个 agent 开通工单数据库的命令行"
      },
      {
        "label": "Users paste the ticket details into the chat whenever an agent needs them",
        "labelZh": "agent 要用时，让用户把工单内容贴进聊天"
      }
    ],
    "answer": 1,
    "explanation": "四个团队接同一个系统，用一个共用的 MCP server，工具、权限和审计都在一处管，改一次大家都跟着好。各写各的 API 函数，工具定义会分叉，升级时容易漏改，谁能做什么也说不清。给每个 agent 开数据库命令行，权限最大，还绕过了系统自己的规则。让用户贴工单内容，既慢又没法做更新。"
  },
  {
    "id": "q2",
    "question": "The finance team owns the approval rules and runs its own approval agent. Your operations agent needs approvals. What is the best integration?",
    "questionZh": "审批规则归财务团队管，他们有自己的审批 agent。你的运营 agent 需要审批。最好怎么接？",
    "options": [
      {
        "label": "Give your agent write access to the finance system so it can finish quickly",
        "labelZh": "给你的 agent 开通财务系统的写权限，办得快"
      },
      {
        "label": "Copy the approval rules into your own system prompt",
        "labelZh": "把审批规则抄进你自己的 system prompt"
      },
      {
        "label": "Hand the request over and wait for a clear approval status",
        "labelZh": "把申请交过去，等一个明确的审批状态"
      },
      {
        "label": "Let your agent approve anything that looks small",
        "labelZh": "看着不大的，就让你的 agent 自己批"
      }
    ],
    "answer": 2,
    "explanation": "审批规则归财务，所以把申请交给财务的 agent，等一个明确的审批状态，责任界线清楚。给你的 agent 财务系统的写权限，规则会散进你们的代码，出了问题责任也说不清。把规则抄进 system prompt，财务一改规则，你们这一份就成了旧的。看着不大就自己批，是在替财务做决定。"
  },
  {
    "id": "q3",
    "question": "An agent can reach more than 120 tools, but a typical task needs only a few. What should the architect do?",
    "questionZh": "一个 agent 能用到 120 多个工具，可一般的任务只用几个。架构师该怎么做？",
    "options": [
      {
        "label": "Load every definition at the start of each request",
        "labelZh": "每次请求一开始就全部加载"
      },
      {
        "label": "Delete all but ten of the tools for good",
        "labelZh": "永久删到只剩十个"
      },
      {
        "label": "Move to a model with a larger context window",
        "labelZh": "换一个上下文更大的模型"
      },
      {
        "label": "Give it a search capability and load tool definitions when needed",
        "labelZh": "给它搜索能力，用到时再加载工具定义"
      }
    ],
    "answer": 3,
    "explanation": "工具多、每次只用几个，就给它搜索能力，用到再加载定义，省上下文，也少选错。每次全部加载，定义每次请求都要带，工具超过三十到五十个，选对的准确率还会下降。永久删到十个，别的任务要用的工具也一起没了。换大窗口只是在用资源掩盖设计问题，定义照样每次都带。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "同一个系统，几个人在接？改起来要改几处？",
  "q2": "规则改了，谁会第一个知道？",
  "q3": "这一百多个，每次真正用到几个？"
};
