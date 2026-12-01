// 目录：开场 + 九个部分。灰字是接前几节课或后面课的地方。
export interface Section { n: number; part: string; zh: string; q: string; back?: string }

export const sections: Section[] = [
	{ n: 0, part: 'frame', zh: '开场', q: '走到哪了；三道复习题', back: 'W7 · W8 · W9' },
	{ n: 1, part: 'p1', zh: '四个词', q: 'Agent、SDK、Framework、Harness 各管什么' },
	{ n: 2, part: 'p2', zh: 'Loop', q: '一次 run 怎么开始、暂停、结束' },
	{ n: 3, part: 'p3', zh: 'Context', q: '每一轮给模型看什么', back: 'W3 · W9' },
	{ n: 4, part: 'p4', zh: 'Registry', q: '工具怎么登记、调用前后查什么', back: 'W6' },
	{ n: 5, part: 'p5', zh: '权限与审批', q: '谁能动、谁来批、批完怎么接着跑' },
	{ n: 6, part: 'p6', zh: '预算', q: '花多少、跑多久、到了怎么收手', back: 'W8' },
	{ n: 7, part: 'p7', zh: '断了能接', q: '崩了能恢复，退款只退一次', back: 'W7' },
	{ n: 8, part: 'p8', zh: '留下记录', q: 'trace、指标、eval 插在哪', back: 'W12：routing' },
	{ n: 9, part: 'p9', zh: '评审与面试', q: '六个问题审一份设计', back: 'W11 实践' },
];
