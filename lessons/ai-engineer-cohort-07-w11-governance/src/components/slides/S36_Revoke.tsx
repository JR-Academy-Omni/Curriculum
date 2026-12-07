import { colors } from '../ui';
import { PartFrame, Flow, Punch, Mark } from './_shared';

// 信任失效：撤销、隔离、升级
export default function S36_Revoke() {
	return (
		<PartFrame part="a2a" title="发现对方出事了：三步" subtitle="#12 最糟的不是泄露，是“没人知道怎么撤”。这三步要在上线前就写好、演练过。">
			<Flow color={colors.purple} minHeight={260} steps={[
				{ en: 'revoke', zh: '撤销委托', d: '吊销对方所有凭证；从名单上暂时移除' },
				{ en: 'quarantine', zh: '隔离结果', d: '对方最近送回的结果先不用，等核查' },
				{ en: 'escalate', zh: '交给事故负责人', d: '一个明确的名字，决定通知谁、怎么查' },
			]} />
			<Punch>撤销要做到<Mark>一个按钮、几分钟内生效</Mark>，不能靠“找人去对方公司说一声”。</Punch>
		</PartFrame>
	);
}
