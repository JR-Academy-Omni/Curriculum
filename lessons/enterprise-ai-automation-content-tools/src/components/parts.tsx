import type { CSSProperties, ReactNode } from 'react';
import { c, f } from './kit';

/** 浏览器外框：地址栏 + 页面内容 */
export function Browser({ url, children, style, className }: { url: string; children: ReactNode; style?: CSSProperties; className?: string }) {
	return (
		<div className={className} style={{ background: c('canvas-pure'), borderRadius: 18, overflow: 'hidden', border: `1px solid ${c('hairline')}`, color: c('ink'), ...style }}>
			<div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', background: c('surface-soft'), borderBottom: `1px solid ${c('hairline')}` }}>
				{['coral', 'sunshine', 'mint'].map((t) => <span key={t} style={{ width: 12, height: 12, borderRadius: '50%', background: c(t) }} />)}
				<span className="mono" style={{ marginLeft: 10, flex: 1, fontSize: 16, padding: '5px 14px', borderRadius: 999, background: c('canvas-pure'), color: c('slate'), whiteSpace: 'nowrap', overflow: 'hidden' }}>{url}</span>
			</div>
			<div style={{ padding: '20px 24px' }}>{children}</div>
		</div>
	);
}

/** 文章列表里的一行 */
export function PostRow({ title, date, fresh }: { title: string; date: string; fresh?: boolean }) {
	return (
		<div style={{ display: 'flex', alignItems: 'baseline', gap: 14, padding: '12px 0', borderBottom: `1px solid ${c('hairline')}` }}>
			<span className="mono" style={{ fontSize: 16, color: c('slate') }}>{date}</span>
			<span style={{ fontFamily: f.h, fontWeight: 700, fontSize: 21 }}>{title}</span>
			{fresh && <span style={{ marginLeft: 'auto', fontSize: 15, fontWeight: 700, padding: '3px 12px', borderRadius: 999, background: c('wash-mint'), color: c('mint-deep') }}>刚上线</span>}
		</div>
	);
}

/** 深色代码面板里的一行 key: value */
export function FmLine({ k, v, hl }: { k: string; v: string; hl?: 'hl' | 'ok' | 'dim' }) {
	return <div><span className="dim">{k}:</span> <span className={hl}>{v}</span></div>;
}
