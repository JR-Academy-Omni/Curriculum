import { Fragment } from 'react';
import { Page, Head, body, c, f } from '../kit';

const rows: [string, string, string][] = [
	['在哪里运行', '你自己的电脑上', '厂商或公司的服务器上，给你一个网址'],
	['适合接什么', '本机文件、本机软件', 'Notion、GitHub 这类在线服务'],
	['怎么登录', '通常在设置里填密钥', '通常弹出网页，用自己的账号登录授权'],
	['谁能用', '只有这台电脑', '团队每个人各自登录'],
	['要留意', '等于在电脑上运行别人写的程序', '你的数据会经过对方服务器'],
];

export default function S08_LocalRemote() {
	return (
		<Page>
			<div style={{ ...body, paddingTop: 76, gap: 30 }}>
				<Head eyebrow="二 · MCP 怎么工作" title={<>两种接法：<span className="marker">装在本机，或连一个网址</span></>} lead="刚开始建议先接厂商官方的在线版：不用装东西，用自己的账号登录就行。" />
				<div className="rise" style={{ display: 'grid', gridTemplateColumns: '200px 1fr 1.15fr', columnGap: 18, rowGap: 10, background: c('canvas-pure'), borderRadius: c('r-feature'), padding: '26px 30px', boxShadow: c('shadow-card') }}>
					<div />
					<div style={{ padding: '16px 24px', borderRadius: 18, background: c('wash-bubblegum') }}><span style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28 }}>本机版</span><span className="mono" style={{ marginLeft: 14, fontSize: 18, color: c('bubblegum-deep'), fontWeight: 700 }}>stdio</span></div>
					<div style={{ padding: '16px 24px', borderRadius: 18, background: c('wash-mint') }}><span style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28 }}>在线版</span><span className="mono" style={{ marginLeft: 14, fontSize: 18, color: c('mint-deep'), fontWeight: 700 }}>Streamable HTTP</span></div>
					{rows.map(([k, a, b]) => (
						<Fragment key={k}>
							<div style={{ fontSize: 22, fontWeight: 700, color: c('slate'), alignSelf: 'center' }}>{k}</div>
							<div style={{ fontSize: 22, lineHeight: 1.45, padding: '17px 24px', borderRadius: 16, background: c('surface-soft') }}>{a}</div>
							<div style={{ fontSize: 22, lineHeight: 1.45, padding: '17px 24px', borderRadius: 16, background: c('surface-soft') }}>{b}</div>
						</Fragment>
					))}
				</div>
			</div>
		</Page>
	);
}
