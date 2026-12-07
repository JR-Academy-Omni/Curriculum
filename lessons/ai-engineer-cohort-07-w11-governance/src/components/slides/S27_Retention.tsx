import { colors } from '../ui';
import { PartFrame, Table, Punch, Mark } from './_shared';

// trace 要不要记客户原话：分层保存
export default function S27_Retention() {
	return (
		<PartFrame part="data" title="trace 要不要记客户原话？" titleSize={50} subtitle="不是“记”或“不记”二选一，是分层：记什么、打不打码、留多久、谁能看。">
			<Table cols="1.2fr 1.3fr 1fr 1.1fr" fontSize={21}
				head={['层', '内容', '留多久（示例）', '谁能看']}
				rows={[
					['结构化字段', 'run_id、工具、金额、幂等 key、谁批的', '按审计要求，较长', '工程、风控'],
					['打码后的原话', '“只退一半”这类关键原话，手机号地址打码', '较短，到期自动删', '事故调查时申请'],
					['原始全文', '完整对话', '默认不存', '—'],
				]} />
			<Punch size={28}>多久算“较长”“较短”，由<Mark>数据负责人和合规</Mark>定，写进 risk register；不是工程自己定。</Punch>
		</PartFrame>
	);
}
