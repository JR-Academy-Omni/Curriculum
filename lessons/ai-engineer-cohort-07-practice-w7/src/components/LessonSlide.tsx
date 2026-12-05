import { useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { Slide } from './ui';
import type { SlideData } from '../data/slides';
import { prompts } from '../data/prompts';

const panel: CSSProperties = {
	background: 'var(--jc-canvas-pure)', border: '1px solid var(--jc-hairline)',
	borderRadius: 24, boxShadow: 'var(--jc-shadow-card)', padding: '26px 30px',
};

export function LessonSlide({ slide, index }: { slide: SlideData; index: number }) {
	const [showPrompt, setShowPrompt] = useState(false);
	const [copied, setCopied] = useState(false);
	const promptMatch = slide.tag.match(/PROMPT (\d)/);
	const fullPrompt = promptMatch ? prompts[Number(promptMatch[1])] : undefined;
	const cover = slide.layout === 'cover';
	const card = (text: string, i: number) => {
		const [label, ...rest] = text.split('｜');
		return <motion.div data-w7-reveal key={text} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
			transition={{ duration: .25, delay: i * .06 }} style={{ ...panel, minHeight: 92,
				borderLeft: `6px solid var(--jc-${i % 2 ? 'mint' : 'sky'})` }}>
			{rest.length ? <><div style={{ fontSize: 25, color: 'var(--jc-sky-deep)', fontWeight: 700, marginBottom: 10 }}>{label}</div>
				<div style={{ fontSize: 30, lineHeight: 1.5 }}>{rest.join('｜')}</div></>
				: <div style={{ fontSize: 30, lineHeight: 1.5 }}>{text}</div>}
		</motion.div>;
	};
	return <Slide bg="var(--jc-canvas)" style={{ fontFamily: 'var(--jc-font-body)', color: 'var(--jc-ink)',
		backgroundImage: 'var(--jc-dot-grid)', alignItems: 'stretch', justifyContent: 'stretch' }}>
		<div style={{ width: 1420, margin: '0 auto', padding: '62px 0 42px', display: 'flex', flexDirection: 'column', gap: 20 }}>
			<div style={{ display: 'flex', gap: 16, alignItems: 'center', fontSize: 22, fontWeight: 700,
				letterSpacing: .8, color: 'var(--jc-slate)' }}>
				<span style={{ background: 'var(--jc-wash-sky)', color: 'var(--jc-sky-deep)', borderRadius: 9, padding: '7px 12px' }}>CAREKIND</span>
				<span>{slide.tag}</span>
			</div>
			<h1 style={{ fontFamily: 'var(--jc-font-heading)', fontSize: cover ? 76 : 58, fontWeight: 800,
				lineHeight: 1.18, margin: 0, maxWidth: 1400, letterSpacing: -1 }}>{slide.title}</h1>
			<p style={{ margin: '0 0 4px', color: 'var(--jc-ink-soft)', fontSize: 29, lineHeight: 1.5 }}>{slide.lead}</p>
			<div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
				{slide.layout === 'code' ? <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 28, alignItems: 'center' }}>
					<div style={{ display: 'grid', gap: 16 }}>{slide.items.map(card)}</div>
					<pre style={{ margin: 0, background: 'var(--jc-night)', color: 'var(--jc-on-night)', borderRadius: 24,
						padding: 30, fontSize: 22, lineHeight: 1.65, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere',
						fontFamily: 'var(--jc-font-mono)' }}>{slide.code}</pre>
				</div> : slide.layout === 'pairs' ? <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>{slide.items.map(card)}</div>
					: slide.layout === 'flow' ? <div style={{ display: 'grid', gap: 20 }}>{slide.items.map((text, i) => <div key={text} style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
						<div style={{ width: 56, height: 56, borderRadius: 18, background: 'var(--jc-wash-sky)', color: 'var(--jc-sky-deep)', fontWeight: 800, fontSize: 27, display: 'grid', placeItems: 'center' }}>{i + 1}</div>
						<div style={{ flex: 1 }}>{card(text, i)}</div>
					</div>)}</div>
						: slide.layout === 'quote' || slide.layout === 'formula' ? <div style={{ ...panel, padding: 38, borderTop: '7px solid var(--jc-sunshine)' }}>
							{slide.items.map((text, i) => <p key={text} style={{ margin: i ? '24px 0 0' : 0, fontSize: i === 0 ? 39 : 31, fontWeight: i === 0 ? 750 : 500, lineHeight: 1.6 }}>{text}</p>)}
						</div> : <div style={{ display: 'grid', gap: cover ? 25 : 16 }}>{slide.items.map((text, i) => <motion.div data-w7-reveal key={text}
							initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25, delay: i * .05 }}
							style={{ ...panel, fontSize: cover ? 35 : 30, lineHeight: 1.5, display: 'flex', gap: 22, alignItems: 'baseline' }}>
							<span style={{ color: 'var(--jc-sky-deep)', fontWeight: 800, fontFamily: 'var(--jc-font-mono)', fontSize: 23 }}>{String(i + 1).padStart(2, '0')}</span>
							<span>{text}</span>
						</motion.div>)}</div>}
			</div>
			<div style={{ fontSize: 21, color: 'var(--jc-slate)', minHeight: 38, paddingRight: 130, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 20 }}>
				{slide.foot || `W7 Practice · ${index < 15 ? '构建与检索' : index < 22 ? '生成与验证' : '评估与接入'} · N 查看讲师备注`}
				{fullPrompt && <button data-prompt-open onClick={() => setShowPrompt(true)} style={{ border: '1px solid var(--jc-hairline)', borderRadius: 12, padding: '10px 18px', background: 'var(--jc-wash-sky)', color: 'var(--jc-sky-deep)', fontSize: 22, fontWeight: 700, cursor: 'pointer' }}>查看完整 Prompt</button>}
			</div>
		</div>
		{showPrompt && fullPrompt && <div role="dialog" aria-modal="true" aria-label="课堂完整提示词" onWheel={event => event.stopPropagation()} onTouchStart={event => event.stopPropagation()} onTouchEnd={event => event.stopPropagation()} onKeyDown={event => { event.stopPropagation(); if (event.key === 'Escape') setShowPrompt(false); }} style={{ position: 'absolute', inset: 30, zIndex: 50, background: 'var(--jc-canvas)', border: '1px solid var(--jc-hairline)', borderRadius: 24, boxShadow: 'var(--jc-shadow-pop)', padding: 34, display: 'flex', flexDirection: 'column', gap: 20 }}>
			<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 20 }}>
				<h2 style={{ margin: 0, fontSize: 35 }}>Prompt {promptMatch?.[1]} · 先读要求，再运行检查</h2>
				<div style={{ display: 'flex', gap: 14 }}>
					<button onClick={async () => { try { await navigator.clipboard.writeText(fullPrompt); setCopied(true); } catch { setCopied(false); } }} style={{ border: 0, borderRadius: 12, background: 'var(--jc-wash-mint)', color: 'var(--jc-mint-deep)', padding: '12px 20px', fontSize: 24, cursor: 'pointer' }}>{copied ? '已复制' : '复制 Prompt'}</button>
					<button autoFocus onClick={() => setShowPrompt(false)} style={{ border: '1px solid var(--jc-hairline)', borderRadius: 12, background: 'var(--jc-canvas-pure)', padding: '12px 20px', fontSize: 24, cursor: 'pointer' }}>关闭</button>
				</div>
			</div>
			<pre style={{ flex: 1, minHeight: 0, overflow: 'auto', whiteSpace: 'pre-wrap', fontFamily: 'var(--jc-font-body)', fontSize: 27, lineHeight: 1.65, padding: 26, borderRadius: 20, background: 'var(--jc-canvas-pure)' }}>{fullPrompt}</pre>
			<p style={{ margin: 0, fontSize: 22, color: 'var(--jc-slate)' }}>完整工作单同时保存在下载包的 PROMPTS.md。每轮检查实际输出，不只接受工具的完成说明。</p>
		</div>}
	</Slide>;
}
