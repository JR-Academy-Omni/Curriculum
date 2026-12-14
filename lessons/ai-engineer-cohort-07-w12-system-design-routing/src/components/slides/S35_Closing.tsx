import { colors } from '../ui';
import { PartFrame, Side, Checklist, Reveal, Answer4 } from './_shared';

// 收尾题 + 五个常见扣分点
export default function S35_Closing() {
	return (
		<PartFrame part="mock" title="最后一问：“重来一次，你会改什么？”" titleSize={50}>
			<div style={{ display: 'grid', gridTemplateColumns: '1.1fr .9fr', gap: 22, alignItems: 'start' }}>
				<Side label="候选人" labelBg={colors.green}>
					<Reveal label="看示范回答">
						<Answer4 fontSize={19} items={[
							'更早做归属的 golden set，尤其是同名老人这一类。',
							'routing 先影子跑两周，有了真实的误路由率再切换。',
							'第一天就把 fallback 名单和数据驻留检查写进同一份配置，不靠人记。',
							'现在还没做 CMS 集成和多语言；这是我知道的边界。',
						]} />
					</Reveal>
				</Side>
				<Side label="五个常见扣分点" labelBg={colors.red} delay={0.3}>
					<Checklist color={colors.red} fontSize={22} items={[
						{ t: '只说用了哪家模型，不说为什么' },
						{ t: '数字没有来源' },
						{ t: '只讲成功，不讲失败' },
						{ t: '只看平均分' },
						{ t: '把“设计了”说成“做过”' },
					]} />
				</Side>
			</div>
		</PartFrame>
	);
}
