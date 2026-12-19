import type { ExamItem } from "./components/play";

// The three English items on the quiz page. Written by JR Academy.
export const EXAM_ITEMS: ExamItem[] = [
  {
    "id": "q1",
    "question": "A healthcare company must process all patient data in one specific region. A teammate proposes enabling zero data retention instead of changing the deployment surface. What is the problem?",
    "questionZh": "医疗公司的患者数据必须在某个指定地区处理。同事提议开通零数据保留，不换部署面。问题在哪？",
    "options": [
      {
        "label": "It is never available to companies that work with patient data.",
        "labelZh": "凡是处理患者数据的公司都开不了它。"
      },
      {
        "label": "It controls whether data is kept, not where it is processed.",
        "labelZh": "它管的是留不留，不是在哪处理。"
      },
      {
        "label": "It slows every response down until the system can no longer be used.",
        "labelZh": "它会让每次响应慢到没法用。"
      },
      {
        "label": "There is no problem, because data that is not stored cannot break a rule.",
        "labelZh": "没问题，没存下来的数据不会违规。"
      }
    ],
    "answer": 1,
    "explanation": "处理完不留，可它还是在别的地方处理过了。驻留要靠选对部署面和区域来满足。"
  },
  {
    "id": "q2",
    "question": "A law firm's agent must read files directly from a server inside the office network, and the original files may not be uploaded to an outside sandbox. Which runtime fits?",
    "questionZh": "律所的 agent 要直接读办公室内网的文件服务器，原始文件不能上传到外面的沙箱。哪种运行时合适？",
    "options": [
      {
        "label": "A hosted sandbox that receives a copy of each file",
        "labelZh": "托管沙箱，每份文件传一份副本上去"
      },
      {
        "label": "Any runtime, if the prompt forbids storing files",
        "labelZh": "都行，只要 prompt 里写明不准存文件"
      },
      {
        "label": "An Agent SDK loop that the firm runs on its own machines, inside its own network",
        "labelZh": "Agent SDK 循环，跑在律所自己的机器上、自己的网络里"
      },
      {
        "label": "A chat window where lawyers paste the text",
        "labelZh": "聊天窗口，律师自己把文字贴进去"
      }
    ],
    "answer": 2,
    "explanation": "要碰内网，动手的那一部分就得在内网里。在 prompt 里写一句不准存，管不住文件已经传出去这件事。"
  },
  {
    "id": "q3",
    "question": "To satisfy residency, a team picks a cloud provider's surface and hosts the agent itself. Which trade-off should it write down?",
    "questionZh": "为了驻留，团队选了云厂商的部署面，agent 自己托管。该写下哪条代价？",
    "options": [
      {
        "label": "Some features may arrive later, and the team operates the runtime.",
        "labelZh": "有些功能可能晚到，运行时要自己运维。"
      },
      {
        "label": "None, because a compliant design has no downside at all.",
        "labelZh": "没有代价，合规的设计没有缺点。"
      },
      {
        "label": "The model gives less accurate answers on a cloud provider's surface.",
        "labelZh": "模型在云厂商的部署面上答得更不准。"
      },
      {
        "label": "The agent can no longer call any tools.",
        "labelZh": "agent 再也不能调用工具。"
      }
    ],
    "answer": 0,
    "explanation": "每个选择都放弃了点什么。写得出代价，说明你真的想过。"
  }
];

export const EXAM_HINTS: Record<string, string> = {
  "q1": "规定问的是在哪儿处理，还是处理完留不留？",
  "q2": "文件在内网，那动手读文件的程序该在哪儿跑？",
  "q3": "找一个既是事实，又是你得接受的。"
};
