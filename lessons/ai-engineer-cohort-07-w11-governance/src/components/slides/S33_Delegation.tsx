import { colors } from '../ui';
import { PartFrame, Table, Punch, Mark } from './_shared';

// 委托书四要素，对照 #12
const bad = (t: string) => <span style={{ color: colors.red, fontWeight: 900 }}>{t}</span>;

export default function S33_Delegation() {
	return (
		<PartFrame part="a2a" title="委托书：四件事写清楚" subtitle="主管批的是“这一单”（W10）；委托给对方的，也只能是“这一单”。">
			<Table cols="1fr 1.5fr 1.2fr" fontSize={23}
				head={['要素', '这一单应该写', '#12 实际给的']}
				rows={[
					['办什么', '只办订单 A7168 的破损理赔', bad('什么都能查')],
					['上限', '理赔金额不超过 129 元', bad('没写')],
					['有效期', '7 天，到期自动失效', bad('永久')],
					['能不能转委托', '不能再转给第三方', bad('没写')],
				]} />
			<Punch>委托用<Mark>短期、只限这一单的凭证</Mark>，不用长期的全权 token。</Punch>
		</PartFrame>
	);
}
