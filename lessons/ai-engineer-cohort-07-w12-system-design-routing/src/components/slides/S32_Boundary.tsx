import { colors } from '../ui';
import { PartFrame, Table, Punch, TermPill } from './_shared';

const t = (s: string, c: string) => <TermPill bg={c} fontSize={17}>{s}</TermPill>;

// Prompt / RAG / Tools / Memory / Routing / Fine-Tuning 的选择边界
export default function S32_Boundary() {
	return (
		<PartFrame part="tools" title="先问是哪类问题，再选手段" titleSize={52} subtitle="面试官：“为什么不微调一个模型，把这些问题一次解决？”">
			<Table cols="1.2fr 230px 1.3fr" fontSize={20} hotCol={1} head={['问题是', '手段', 'CareKind 的例子']} rows={[
				['模型不知道你要什么格式、什么规矩', t('Prompt · W3', colors.blue), 'ISBAR 格式、person-centred 写法'],
				['缺事实，或者事实会变', t('RAG · W4 W5', colors.purple), '家属问探视政策'],
				['要真数据，或者要动手', t('Tools · W6', colors.orange), '查本班名单、写入 CMS'],
				['要跨会话记住', t('Memory · W9', colors.green), '机构自己的模板和词表'],
				['成本、延迟、数据驻留', t('Routing · W12', colors.red), '每次调用交给谁'],
				['大量重复的稳定格式，前面都试过了', t('Fine-Tuning', colors.dark), '最后才考虑：要数据、要评测、要重过门槛'],
			]} />
			<Punch delay={1.0} size={27} mt={14}>更大的模型、微调，都不是默认答案。</Punch>
		</PartFrame>
	);
}
