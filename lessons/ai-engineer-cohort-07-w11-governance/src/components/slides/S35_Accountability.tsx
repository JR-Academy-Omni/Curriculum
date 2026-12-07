import { colors } from '../ui';
import { PartFrame, Code, Side, Punch, Mark } from './_shared';

// 责任链：转单记录长什么样
export default function S35_Accountability() {
	return (
		<PartFrame part="a2a" title="转单记录：出了事能说清是谁、凭什么" subtitle="provenance（结果从哪来）、handoff（什么时候转给谁）、decision log（谁凭什么决定）。">
			<div style={{ display: 'grid', gridTemplateColumns: '1.15fr .85fr', gap: 24, alignItems: 'start' }}>
				<Code fontSize={19} hot={[3, 4, 7]} lines={[
					'run_id:        run-A7168',
					'handoff_to:    logistics-claims-agent',
					'agent_card:    已验证签名 · 在名单上',
					'delegation:    A7168 破损理赔 · ≤129 元 · 7 天',
					'data_sent:     订单号、物流单号、照片、邮编',
					'artifact:      理赔结论 approved · 89 元',
					'trusted:       false（对方结果，当数据）',
					'decided_by:    客服主管（按理赔结论退款）',
				]} />
				<Side label="对方错了，客户找谁？" labelBg={colors.red}>
					<div style={{ fontSize: 25, fontWeight: 800, lineHeight: 1.6 }}>
						还是找我们，就像 #8。<br />
						所以对方的结论要过<Mark>我们自己的检查</Mark>，最后由我们的人拍板。
					</div>
				</Side>
			</div>
			<Punch size={26}>记录要能和 W10 的 trace 接上：同一个 run_id，一棵树看到底。</Punch>
		</PartFrame>
	);
}
