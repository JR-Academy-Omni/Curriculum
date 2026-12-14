import { colors } from '../ui';
import { PartFrame, Table, Punch, TermPill } from './_shared';

const who = (t: string, c: string) => <TermPill bg={c} fontSize={16}>{t}</TermPill>;

// Mrs Smith 一句话走一遍：八步，谁来做、错了会怎样
export default function S14_Trace() {
	return (
		<PartFrame part="pitch" title="跟着 Mrs Smith 那句话，走一遍" titleSize={50}>
			<Table cols="70px 200px 1fr 260px 1fr" fontSize={20} hotCol={3} head={['步', '做什么', '这一步的工作', '谁来做', '错了会怎样']} rows={[
				['1', '转写', '语音变文字', who('语音模型', colors.blue), '“37.8 度”听成“38.7”'],
				['2', '切事件', '这一段是一件事', who('小模型', colors.yellow), '一件事拆成两件'],
				['3', '归属老人', '是哪一位 Mrs Smith', who('规则 + 名单匹配', colors.green), '写进别人的档案'],
				['4', '分级', '跌倒 → Tier 3', who('规则表 + 小模型', colors.green), '敏感事件被当成常规'],
				['5', '起草 ×5', '五份草稿', who('大模型', colors.red), '把原话写弱了'],
				['6', '一致性检查', '数值逐字比对原话', who('代码', colors.green), '—'],
				['7', '审核', 'RN 逐条确认', who('人', colors.purple), '看都不看就点确认'],
				['8', '归档 · 导出', '写入档案和 CMS', who('工具 + 幂等 key', colors.green), '写了两次'],
			]} />
			<Punch delay={0.9} size={27} mt={14}>八步里真正需要大模型的只有一两步。这就是后面 routing 要讲的。</Punch>
		</PartFrame>
	);
}
