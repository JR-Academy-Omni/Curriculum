// 目录：全课七个部分。灰字是接前几节课或后面课的地方。
export interface Section { n: number; part: string; zh: string; q: string; back?: string }

export const sections: Section[] = [
	{ n: 1, part: 'open', zh: '开场', q: '真实的一轮长什么样；证据清单' },
	{ n: 2, part: 'know', zh: '先懂项目', q: 'CareKind：一句话变五份草稿', back: 'W11 复习' },
	{ n: 3, part: 'pitch', zh: '第 1 段', q: '2 分钟项目介绍；架构总图', back: 'W2–W11' },
	{ n: 4, part: 'route', zh: '第 2 段', q: 'Model routing：交给谁、按什么分' },
	{ n: 5, part: 'gate', zh: '第 3 段', q: '凭什么能上线：出故障、怎么评测', back: 'W10 / W11' },
	{ n: 6, part: 'tools', zh: '第 4 段', q: '为什么不微调：选对手段' },
	{ n: 7, part: 'mock', zh: '完整模拟', q: '真实条件对练；证据清单打勾', back: 'W13' },
];
