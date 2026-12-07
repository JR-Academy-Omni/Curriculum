import { InterviewQ, Mark } from './_shared';

// 复习 3：hook 出错算拒绝（W10 P24），再加一层业务压力
export default function S06_Q3() {
	return (
		<InterviewQ n={3} title="风控 hook 超时了"
			scene={<>审批 hook 要调风控服务，结果<Mark>超时 2 秒</Mark>，没拿到答复。<br /><br />这一笔，放行还是拒绝？</>}
			points={[
				<>按操作分级：<b>写操作一律拒绝</b>（fail closed）</>,
				<>只读操作可以放行，但要记下来</>,
				<>hook 自己出错不能当“同意”，这条要自己配置</>,
			]}
			follow="“风控挂了半小时，所有退款都被拒，业务方炸了。”"
			followPoints={[
				<>拒绝之后不能就不管：单子转成<b>“排队 / 转人工”</b>，风控恢复后接着办</>,
				<>给风控服务定可用性目标（SLO）、告警；<b>不要为了业务改成 fail open</b></>,
			]}
		/>
	);
}
