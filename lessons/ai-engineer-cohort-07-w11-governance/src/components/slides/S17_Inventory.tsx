import { colors } from '../ui';
import { PartFrame, Table, Punch, Mark } from './_shared';

// AI inventory：一行写什么；#9 那一行是空的
const dash = <span style={{ color: colors.red, fontWeight: 900 }}>？</span>;

export default function S17_Inventory() {
	return (
		<PartFrame part="intake" title="AI inventory：先登记，才谈得上管" subtitle="像客服中心的窗口登记表：开了哪些窗口、办什么、谁负责。">
			<Table cols="1.1fr 1.2fr .9fr 1fr 1fr 1fr .8fr" fontSize={19}
				head={['系统', '用途', '负责人', '用到的数据', '模型 / 供应商', '副作用等级', '状态']}
				rows={[
					['退款 Agent', '处理退款申请', '客服业务负责人', '订单、客户联系方式', '外部模型 API', '对外 · 动钱', '待上线'],
					['FAQ 机器人', '回答政策问题', '客服业务负责人', '公开政策', '外部模型 API', '只读', '运行中'],
					['催付款 Agent', '催收欠款', dash, dash, dash, dash, dash],
				]} />
			<Punch>没登记的 Agent，<Mark color={colors.red}>出了事没人负责，也没人知道要去关</Mark>。</Punch>
			<Punch delay={1.1} size={24} mt={10}>副作用等级直接用 W10 的四级：只读 / 可撤销的写 / 不可撤销的写 / 对外。</Punch>
		</PartFrame>
	);
}
