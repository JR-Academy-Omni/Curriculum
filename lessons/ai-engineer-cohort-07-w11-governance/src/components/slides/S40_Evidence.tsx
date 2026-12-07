import { PartFrame, Checklist, Punch, Mark } from './_shared';

// 每条控制要有证据；release evidence 五类（来自本课描述）
export default function S40_Evidence() {
	return (
		<PartFrame part="gate" title="上线要交的证据：五类" subtitle="“我们做了”不算证据。证据是能翻出来的东西：一次测试运行、一条 trace、一个签名。">
			<Checklist fontSize={23} items={[
				{ t: 'AI inventory、影响评估、risk register、RACI', d: '第 4–5 部分' },
				{ t: '数据、模型、供应商控制；隐私、保留期、权限', d: '第 6 部分' },
				{ t: 'A2A 身份、信任、委托、数据共享、审计', d: '第 7 部分' },
				{ t: 'eval 门槛、发布决定、例外审批、残余风险签字', d: '这一部分' },
				{ t: '事故、重大变更、撤权、下线、证据保存', d: '第 9 部分' },
			]} />
			<Punch>W13 你们要交的就是这一包：<Mark>release evidence pack</Mark>。</Punch>
		</PartFrame>
	);
}
