import { colors } from '../ui';
import { PartFrame, Mark } from './_shared';
import { SortBoard } from '../board';

// 小画板：六个决定拖给五个角色（RACI；四个治理角色的定义见逐字稿）
export default function S23_RaciBoard() {
	return (
		<PartFrame part="owner" title="每个决定，挂一个名字" titleSize={46} subtitle="RACI：谁做（R）、谁拍板（A）、问谁（C）、告诉谁（I）。下面六个决定，各归谁？">
			<SortBoard minHeight={250} trayCols={3}
				zones={[
					{ id: 'eng', zh: '工程负责人', color: colors.purple },
					{ id: 'biz', zh: '退款业务负责人', color: colors.orange },
					{ id: 'risk', zh: '风控 / 合规', color: colors.blue },
					{ id: 'lead', zh: '客服主管', color: colors.green },
					{ id: 'oncall', zh: '值班工程师', color: colors.red },
				]}
				cards={[
					{ id: 'evidence', zh: '跑 eval、交上线证据', answer: 'eng' },
					{ id: 'residual', zh: '签残余风险', answer: 'biz' },
					{ id: 'approve', zh: '批准上线', answer: 'biz' },
					{ id: 'privacy', zh: '审数据、隐私和供应商', answer: 'risk' },
					{ id: 'bigrefund', zh: '批一笔 680 元退款', answer: 'lead' },
					{ id: 'kill', zh: '半夜拉 kill switch', answer: 'oncall' },
				]}
				reveal={<>残余风险由<Mark>承担后果的业务方</Mark>签；<Mark color={colors.red}>写代码的人不能自己批上线</Mark>。</>}
			/>
		</PartFrame>
	);
}
