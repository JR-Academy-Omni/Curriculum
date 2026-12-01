import { colors } from '../ui';
import { PartFrame, Code, Rows, Punch, Mark, Badge } from './_shared';

// Tool registry：每个工具登记什么
export default function S22_Registry() {
	return (
		<PartFrame part="p4" title="Tool registry：每个工具先登记，再上岗" subtitle="策略读登记簿，不按工具名写 if。">
			<div style={{ display: 'grid', gridTemplateColumns: '.85fr 1.15fr', gap: 22, alignItems: 'start' }}>
				<div style={{ display: 'grid', gap: 8 }}>
					<div><Badge>示意</Badge></div>
					<Code fontSize={17} hot={[2, 9]} lines={[
						'issue_refund:',
						'  schema: {order_id: str, amount: float}',
						'  side_effect: external      # 动钱',
						'  needs_key: true',
						'  approval: amount > 500',
						'  timeout: 10s',
						'  max_result: 2000 chars',
						'',
						'cancel_order:',
						'  side_effect: irreversible  # → 自动要审批',
					]} />
				</div>
				<Rows color={colors.purple} fontSize={19} gap={5} pad={5} items={[
					{ say: '叫什么、收什么参数', term: 'name · schema' },
					{ say: '只读 / 可撤销 / 不可撤销 / 对外', term: 'side_effect', hot: true },
					{ say: '写操作要不要带幂等 key', term: 'needs_key' },
					{ say: '最多等多久', term: 'timeout' },
					{ say: '谁能调、能动谁的数据', term: 'permission' },
					{ say: '什么情况要人批', term: 'approval' },
					{ say: '结果最多多长', term: 'max_result' },
					{ say: '出了事找谁', term: 'owner' },
				]} />
			</div>
			<Punch delay={1} size={24} mt={10}>事故单 #3 的修法：cancel_order 登记为<Mark color={colors.red}>不可撤销</Mark>，审批自动跟上。没登记的工具，一律不能调。</Punch>
		</PartFrame>
	);
}
