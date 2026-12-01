import { colors } from '../ui';
import { Quiz, Mark, card, muted } from './_shared';

// 检查点 3：哪种审批设计有问题
export default function S30_Check3() {
	return (
		<Quiz part="p5" title="检查点 3：哪种审批设计有问题？（可多选）"
			left={
				<div style={{ ...card, padding: '18px 22px', display: 'grid', gap: 10 }}>
					<div style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.5 }}>A4096，680 元，要主管签字。</div>
					<div style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.5, color: muted }}>主管什么时候回来不知道，可能要明天。</div>
				</div>
			}
			options={[
				{ text: '在 hook 里同步等主管，最多等 10 分钟', ok: true, tag: '进程一重启就丢' },
				{ text: '主管批准后，让模型重新生成参数再执行', ok: true, tag: '批的和办的可能不一样' },
				{ text: '审批单落库 + 参数哈希 + 过期时间，恢复后先重读订单', tag: '这是对的' },
			]}
			explain={<>A 违反<Mark color={colors.blue}>①</Mark>：run 只活在内存里。B 违反<Mark color={colors.red}>③</Mark>：批的就是执行的。</>}
		/>
	);
}
