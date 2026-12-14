import { colors } from '../ui';
import { PartFrame, Table, Punch, TermPill } from './_shared';

const to = (t: string, c: string) => <TermPill bg={c} fontSize={16}>{t}</TermPill>;

// Task taxonomy：CareKind 的七个任务（教学示例）
export default function S19_Taxonomy() {
	return (
		<PartFrame part="route" title="先分任务：CareKind 有哪几类调用？" titleSize={50} subtitle="Task taxonomy。风险和数据级别先写清楚，再谈选模型。教学示例。">
			<Table cols="1.25fr 90px 150px 1.3fr 210px" fontSize={20} hotCol={4} head={['任务', '风险', '数据', '需要什么', '交给谁']} rows={[
				['转写', '中', '健康信息', '自定义词表、澳洲境内', to('语音模型', colors.blue)],
				['归属老人', '高', '姓名', '只在本班名单里匹配', to('规则 + 打分', colors.green)],
				['Tier 1 记录（“早餐吃了一半”）', '低', '健康信息', '格式稳定的结构化输出', to('小档', colors.yellow)],
				['Tier 3 incident 草稿（跌倒）', '高', '健康信息', '不弱化原话、每句可追溯', to('最高档，不降级', colors.red)],
				['交班摘要 ISBAR', '中', '健康信息', '读得下整班记录（长上下文）', to('中档', colors.orange)],
				['家属问探视政策', '低', '无住户信息', '查政策（W5 的 RAG）', to('小档 + RAG', colors.yellow)],
				['数值一致性检查', '高', '健康信息', '逐字比对，不能“理解”', to('代码', colors.green)],
			]} />
			<Punch delay={1.0} size={27} mt={16}>七类任务里，有三类根本不该交给大模型。</Punch>
		</PartFrame>
	);
}
