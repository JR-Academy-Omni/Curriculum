// 嘉宾的姓名、照片顺序与问题均由主办人提供。履历仅来自 eventURL 的 2026-12-14 正文。
export const eventURL = 'https://jracademy.ai/events/6b05358c810b970f575f7636';
// Vol.13 预告标题和原始报名地址由主办人提供。
export const previewURL = 'https://jracademy.ai/events/6b20e685b3ee8b7631b1723e';
export interface Speaker { name:string; full?:string; role:string; photo:string; lines:string[] }
export const guests:Speaker[] = [
  { name:'Lightman', role:'匠人学院创始人兼 CEO', photo:'lightman.jpg',
    lines:['昆士兰大学计算机科学硕士，前端开发出身。','在澳洲有多次创业经历，2017 年创立匠人学院。','指导过 2,000 多名学生求职，年面试超 200 场。']},
  { name:'Jason', role:'Lead AI Engineer / Lead FDE @ V2.ai', photo:'jason.png',
    lines:['拥有 7 年以上软件工程经验，近 3 年专注于生产级生成式 AI 系统。','曾为金融科技和 SaaS 企业开发并交付 AI 智能体项目。','专长包括多智能体编排、模型评估和 AI 平台建设。']},
  { name:'Yan', full:'Yanming Guo', role:'AIDC 创始人兼 CEO', photo:'yan.jpeg',
    lines:['带领 AIDC 团队为企业部署 AI 系统和数字员工。','团队通过 FDE 驻场与远程协作，把客户的业务需求和数据接入 AI 系统。','负责部署规划、数字员工训练、验收与维护。']}
];
export interface Topic { label:string; lines:string[]; font:number }
// | 标识屏幕荧光笔的范围，不改写议题文本。
export const questions:Topic[]=[
  {label:'招聘需求',font:66,lines:['FDE 招聘暴涨，','是企业真的|离不开这个角色|，','还是 AI 热潮下换了个新名字？']},
  {label:'岗位分工',font:76,lines:['FDE 和 AI Engineer，','|最本质的区别|','到底是什么？']},
  {label:'客户需求',font:68,lines:['在企业 AI 项目里，','FDE 最大的价值是写代码，','还是|搞清楚客户真正要什么|？']},
  {label:'项目落地',font:67,lines:['AI 项目 Demo 很惊艳，','落地却常常翻车，','问题更多出在|技术|，','还是出在|需求和客户|？']},
  {label:'交付取舍',font:66,lines:['效果不达预期、','客户又不满意时，','FDE 该|坚持技术判断|，','还是优先满足客户？']},
  {label:'转型起点',font:72,lines:['前端、后端、数据、','咨询背景和 Junior，','谁转 FDE |最有优势|？']},
  {label:'技术取舍',font:65,lines:['2027 年，FDE 必须掌握的','|核心技术|是什么？','哪些技术不值得花时间？']},
  {label:'简历筛选',font:71,lines:['没有 FDE 经历，','简历该怎么写？','企业筛简历时|最看重什么|？']}
];
