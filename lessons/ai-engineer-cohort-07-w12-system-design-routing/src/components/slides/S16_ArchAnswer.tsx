import { colors } from '../ui';
import { AnswerPage, card } from './_shared';

// 当候选人：弱答 vs 强答（四步）
export default function S16_ArchAnswer() {
	return (
		<AnswerPage part="pitch" title="当候选人：第一层怎么答？"
			question="“为什么不一次调用直接生成五份？”"
			weak="“一次生成太长了，效果不好，拆开效果更好。”"
			weakWhy="没有机制、没有数字，也没说坏了怎么办。"
			strong={[
				'拆开是为了每步单独检查、单独选模型。归属用规则 + 本班名单匹配，不让大模型猜。',
				'归属准确率 ≥ 99% 是发布门槛；错配进入正式记录 = 0，算 P1 事故。这两个是目标值。',
				'同名、只说“她”、置信度低 → 待分配队列，护士手动选；队列不清空，结束不了班次。',
				'多几次调用、慢一点；草稿在空档或班末才审，分钟级延迟可以接受。',
			]}
			footer={<div style={{ ...card, padding: '10px 18px', fontSize: 21, fontWeight: 800, borderLeft: `10px solid ${colors.green}` }}>证据清单补上：① 架构图 ② 门槛表（归属准确率、错配 = 0）</div>}
		/>
	);
}
