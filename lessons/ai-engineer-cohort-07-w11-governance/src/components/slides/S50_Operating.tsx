import { colors } from '../ui';
import { PartFrame, Side, Table, Code } from './_shared';

// 小团队怎么落地：每个系统一张 governance 卡 + 固定评审节奏
export default function S50_Operating() {
	return (
		<PartFrame part="wrap" title="小团队怎么落地" subtitle="不用成立委员会。每个系统一张卡，加上几个固定的时间点。">
			<div style={{ display: 'grid', gridTemplateColumns: '.95fr 1.05fr', gap: 24, alignItems: 'start' }}>
				<Side label="一张 governance 卡" labelBg={colors.yellow}>
					<Code fontSize={19} lines={[
						'系统：     退款 Agent',
						'风险等级： 高（对外 · 动钱）',
						'负责人：   客服业务负责人',
						'门槛：     见 risk register v3',
						'残余风险： 已签 · 到期日',
						'kill switch：值班可按 · 已演练',
						'模型版本： 固定 · 变更走评审',
						'A2A：      物流理赔 · 7 天委托',
					]} />
				</Side>
				<Side label="什么时候看这张卡" labelBg={colors.blue} delay={0.3}>
					<Table cols="1fr 1.4fr" fontSize={21}
						head={['时间点', '做什么']}
						rows={[
							['上线前', '过发布门槛，签字'],
							['每次重大变更', '重新过门槛'],
							['出事后', '复盘，更新 risk register'],
							['每季度', '对一遍 inventory 和委托名单'],
						]} />
				</Side>
			</div>
		</PartFrame>
	);
}
