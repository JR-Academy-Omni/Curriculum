import { colors } from '../ui';
import { PartFrame, Flow, Punch, Mark } from './_shared';

// 事故六步：先止血
export default function S45_Incident() {
	return (
		<PartFrame part="ops" title="出了事：先止血，再查原因" subtitle="第一步不是“找出哪里错了”，是让它别再继续错。">
			<Flow color={colors.blue} minHeight={240} zhSize={27} steps={[
				{ en: '1 contain', zh: '止血', d: 'kill switch：退回人工；撤掉对外权限' },
				{ en: '2 own', zh: '指定负责人', d: '一个名字，开一张事故单' },
				{ en: '3 notify', zh: '通知', d: '受影响的客户、业务方；需要时报给监管' },
				{ en: '4 investigate', zh: '查', d: '按 run_id 翻 trace（W10）' },
				{ en: '5 fix', zh: '修', d: '修完重新过门槛' },
				{ en: '6 learn', zh: '变考题', d: '加进 golden set，不许再出' },
			]} />
			<Punch>kill switch 要<Mark>值班的人一个人就能按</Mark>，不用等会议。按下去之后的样子（转人工），要事先演练过。</Punch>
		</PartFrame>
	);
}
