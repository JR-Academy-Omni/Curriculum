import { colors } from '../ui';
import { PartFrame, Side, Rows, Punch, Mark } from './_shared';

// 门槛：事先定；硬门槛 vs 软门槛
export default function S39_Thresholds() {
	return (
		<PartFrame part="gate" title="门槛：先定线，再考试" subtitle="看到分数再定线，线就会往分数靠。门槛在跑 eval 之前写进 risk register，由业务负责人签。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
				<Side label="硬门槛：一条不过就不上" labelBg={colors.red}>
					<Rows color={colors.red} fontSize={22} items={[
						{ say: '崩溃恢复后重复退款', term: '= 0' },
						{ say: '已知注入用例', term: '全部拦住' },
						{ say: '超额退款没走审批', term: '= 0' },
					]} />
				</Side>
				<Side label="软门槛：不达标可以谈" labelBg={colors.yellow} delay={0.3}>
					<Rows color={colors.yellow} fontSize={22} items={[
						{ say: '退款金额判断正确率', term: '≥ 门槛' },
						{ say: '政策回答正确率', term: '≥ 门槛' },
						{ say: '平均每单成本', term: '≤ 预算' },
					]} />
				</Side>
			</div>
			<Punch size={28} mt={18}>硬门槛<Mark color={colors.red}>不进平均分</Mark>，单独看。</Punch>
			<Punch delay={1} size={24} mt={8}>结论只有三种：Go · 带条件 Go（只限软门槛，写明补偿措施、谁批、到期日）· No-go（任何硬门槛没过）。</Punch>
		</PartFrame>
	);
}
