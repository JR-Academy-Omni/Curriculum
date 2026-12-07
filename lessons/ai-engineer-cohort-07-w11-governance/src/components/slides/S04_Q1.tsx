import { InterviewQ, Mark } from './_shared';

// 复习 1：幂等 key 的前提被拿掉（W10 P37 说“先问供应商支持幂等 key 吗”）
export default function S04_Q1() {
	return (
		<InterviewQ n={1} title="网关不认幂等 key"
			scene={<>退款要走第三方支付网关。它<Mark>不收幂等 key</Mark>，也<Mark>查不到某个 key 退没退过</Mark>。<br /><br />你怎么保证，进程崩了再恢复，客户也只被退一次？</>}
			points={[
				<>自己建一张退款台账：先记意图，用<b>业务申请号</b>当 key（W10 的三步照用）</>,
				<>执行前按“订单号 + 申请号”去查网关的流水，有就不再退</>,
				<>崩溃后查不清，状态写<b>“不确定”</b>，转人工；不自动重试</>,
				<>每天拿网关结算单对账，核对“重复副作用 = 0”</>,
			]}
			follow="“对账发现已经退了两次，怎么办？”"
			followPoints={[
				<>把钱追回来也是一个<b>对外动作</b>，要人审批，不能让 Agent 自己去扣款</>,
				<>同时开一张事故单：这是今天要讲的 incident 流程</>,
			]}
		/>
	);
}
