import { colors } from '../ui';
import { PartFrame, Mark } from './_shared';
import { SortBoard } from '../board';

// 小画板：工单里的字段，递 / 打码后递 / 不递（数据最小化）
export default function S34_FieldsBoard() {
	return (
		<PartFrame part="a2a" title="理赔这一单，递哪些资料给对方？" titleSize={46} subtitle="每一项资料：递、打码后递，还是不递？">
			<SortBoard minHeight={230} trayCols={4}
				zones={[
					{ id: 'give', zh: '递', hint: '办这一单必须要', color: colors.green },
					{ id: 'mask', zh: '打码后递', hint: '只给办事需要的那部分', color: colors.yellow },
					{ id: 'keep', zh: '不递', hint: '跟这一单无关', color: colors.red },
				]}
				cards={[
					{ id: 'order', zh: '订单号', answer: 'give' },
					{ id: 'track', zh: '物流单号', answer: 'give' },
					{ id: 'photo', zh: '包裹破损照片', answer: 'give' },
					{ id: 'cap', zh: '理赔金额上限', answer: 'give' },
					{ id: 'addr', zh: '收货地址', sub: '只给邮编和城市', answer: 'mask' },
					{ id: 'phone', zh: '客户手机号', answer: 'keep' },
					{ id: 'history', zh: '历史订单和退款记录', answer: 'keep' },
					{ id: 'note', zh: '客服内部备注', answer: 'keep' },
				]}
				reveal={<>递出去的越少，泄露时丢的越少。对方送回来的结果，<Mark>照 W10 的规矩当数据</Mark>，不当指令。</>}
			/>
		</PartFrame>
	);
}
