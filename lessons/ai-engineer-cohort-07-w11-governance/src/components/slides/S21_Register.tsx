import { PartFrame, Table, Punch, Mark } from './_shared';

// Risk register：W10 的七张事故单变成七行
export default function S21_Register() {
	return (
		<PartFrame part="owner" title="Risk register：W10 七张事故单，变成七行" titleSize={46} subtitle="每行都要有：怎么防、凭什么说防住了、谁负责、还剩什么风险、谁认了。">
			<Table cols="1.35fr 1.3fr 1.2fr .8fr 1.45fr" fontSize={17} hotCol={4}
				head={['风险（W10 事故单）', '控制', '证据', '负责人', '残余风险 · 谁签']}
				rows={[
					['#1 等审批时进程重启，单子丢了', '审批是能存盘的暂停', '重启恢复测试', '工程', '审批过期要重批 · 业务'],
					['#2 关键原话被压缩掉', '要点卡每轮从存储拿', '长对话 golden case', '工程', '要点卡本身写错 · 业务'],
					['#3 新工具绕过审批', 'registry 按 side_effect 定规则', 'registry 评审记录', '工程', '登记填错 · 工程'],
					['#4 留言里的假“系统提示”', '金额由后台核对；deny 规则', '注入用例集', '工程', '金额对得上的注入 · 业务'],
					['#5 预算重启清零', 'run 级账本', '预算耗尽测试', '工程', '估算有误差 · 业务'],
					['#6 崩溃后退两次', '先记意图 + 幂等 key + 对账', '崩溃恢复测试 0 重复', '工程', '客户开了两个 run · 业务'],
					['#7 日志只有一行', '结构化 trace', 'trace 抽查', '工程', '原话不记，复盘缺细节 · 业务'],
				]} />
			<Punch size={27} mt={16}>“负责人”是做控制的人；<Mark>“谁签”是认下剩余风险的人</Mark>，通常不是同一个。</Punch>
		</PartFrame>
	);
}
