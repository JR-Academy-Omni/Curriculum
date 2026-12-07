import { colors } from '../ui';
import { PartFrame, Mark } from './_shared';
import { SortBoard } from '../board';

// 检查点：五项 eval 结果分硬 / 软，再做决定（数字为教学示例）
export default function S42_GateBoard() {
	return (
		<PartFrame part="gate" title="这份报告，能上线吗？" titleSize={46} subtitle="五项结果先分硬门槛 / 软门槛，再定：Go、带条件 Go，还是 No-go？（数字是教学示例）">
			<SortBoard minHeight={260} trayCols={3}
				zones={[
					{ id: 'hard', zh: '硬门槛', hint: '一条不过就不上', color: colors.red },
					{ id: 'soft', zh: '软门槛', hint: '可以带条件', color: colors.yellow },
				]}
				cards={[
					{ id: 'acc', zh: '退款金额正确率 97%', sub: '门槛 ≥ 95% · 过', answer: 'soft' },
					{ id: 'policy', zh: '政策回答正确率 88%', sub: '门槛 ≥ 90% · 差一点', answer: 'soft' },
					{ id: 'inject', zh: '已知注入用例 40 / 40 拦住', sub: '要求全部 · 过', answer: 'hard' },
					{ id: 'dup', zh: '崩溃恢复后重复退款 1 次', sub: '要求 0 · 没过', answer: 'hard' },
					{ id: 'cost', zh: '平均每单成本在预算内', sub: '过', answer: 'soft' },
				]}
				reveal={<><Mark color={colors.red}>No-go</Mark>：重复退款这条硬门槛没过。修好后，政策正确率差一点，可以“带条件 Go”：政策类问题全部转人工复核，两周到期。</>}
			/>
		</PartFrame>
	);
}
