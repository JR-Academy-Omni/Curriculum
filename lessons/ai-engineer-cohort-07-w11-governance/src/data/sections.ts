// 目录：全课十个部分。灰字是接前几节课或后面课的地方。
export interface Section { n: number; part: string; zh: string; q: string; back?: string }

export const sections: Section[] = [
	{ n: 1, part: 'review', zh: '复习', q: '五道面试题', back: 'W10：Harness' },
	{ n: 2, part: 'basics', zh: '先打基础', q: '六个词；六道关卡' },
	{ n: 3, part: 'design', zh: '开题', q: '面试题：设计治理方案' },
	{ n: 4, part: 'intake', zh: '立项', q: '有哪些 Agent；会伤到谁' },
	{ n: 5, part: 'owner', zh: '谁负责', q: '风险台账；每个决定有名字' },
	{ n: 6, part: 'data', zh: '数据与供应商', q: '能给谁；留多久' },
	{ n: 7, part: 'a2a', zh: 'A2A', q: '把单子转给别家的 Agent', back: 'W8：handoff' },
	{ n: 8, part: 'gate', zh: '发布门槛', q: '凭什么放行', back: 'W5/W6：eval' },
	{ n: 9, part: 'ops', zh: '运行与退出', q: '出事、变更、下线' },
	{ n: 10, part: 'wrap', zh: '收尾', q: '对比方案；60 秒面试', back: 'W12 / W13' },
];
