import { colors } from '../ui';
import { PartFrame, Checklist, Punch, Mark } from './_shared';

// 下线清单
export default function S47_Retire() {
	return (
		<PartFrame part="ops" title="下线也是一道关" subtitle="Agent 不用了，最容易忘的是它手里的钥匙和它留下的数据。">
			<Checklist color={colors.dark} fontSize={24} items={[
				{ t: '停流量：入口关掉，客户转到人工或新系统' },
				{ t: '收钥匙：API key、委托凭证、A2A 名单全部撤销', d: '#12' },
				{ t: '数据按保留期处理：到期删，要留的归档', d: '第 6 部分' },
				{ t: '证据留档：trace、签字、事故记录按审计要求保存' },
				{ t: 'inventory 改状态：“已下线”，写上日期', d: '第 4 部分' },
			]} />
			<Punch>Agent 关了，<Mark>它的 token 还活着</Mark>，就等于没关。</Punch>
		</PartFrame>
	);
}
