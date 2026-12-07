import { colors } from '../ui';
import { PartFrame, Side, Table, Checklist } from './_shared';

// 数据分类 + 供应商检查（合并原“数据四问”与“供应商六问”）
export default function S26_DataQuestions() {
	return (
		<PartFrame part="data" title="数据给谁、供应商靠不靠得住" subtitle="每类数据先问四件事：是什么数据、能不能出公司、存多久、谁能看。">
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
				<Side label="数据四级（教学示例）" labelBg={colors.green}>
					<Table cols="1fr 1.3fr 1.3fr" fontSize={19}
						head={['级别', '例子', '能给外部模型吗']}
						rows={[
							['公开', '退款政策', '可以'],
							['内部', '客服话术、备注', '签过协议的供应商'],
							['个人信息', '手机号、地址', '先打码；能不给就不给'],
							['敏感', '健康、证件、银行卡', '不给'],
						]} />
				</Side>
				<Side label="供应商先问这几句" labelBg={colors.yellow} delay={0.3}>
					<Checklist fontSize={19} items={[
						{ t: '拿不拿我们的数据训练？能关吗？' },
						{ t: '数据存在哪、留多久？' },
						{ t: '换模型版本会提前通知吗？能固定吗？' },
						{ t: '支持幂等 key 和按 key 查询吗？' },
						{ t: '出了事故多久通知我们？' },
					]} />
				</Side>
			</div>
		</PartFrame>
	);
}
