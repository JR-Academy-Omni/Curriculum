import { useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { flushSync } from 'react-dom';
import { colors, assetPath } from './ui';
import CameraBubble from './CameraBubble';

const DESIGN_WIDTH = 1600;
const DESIGN_HEIGHT = 900;

interface SlideEngineProps {
	children: ReactNode[];
	notes?: string[];
    page?: number;
    onPageChange?: (index: number) => void;
    audience?: boolean;
    onOpenPresenter?: () => void;
}

function useSlideScale() {
	const [scale, setScale] = useState(() => {
		if (typeof window === 'undefined') return 1;
		return Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT);
	});
	useEffect(() => {
		const update = () => {
			setScale(Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / DESIGN_HEIGHT));
		};
		update();
		window.addEventListener('resize', update);
		window.addEventListener('orientationchange', update);
		return () => {
			window.removeEventListener('resize', update);
			window.removeEventListener('orientationchange', update);
		};
	}, []);
	return scale;
}

function readPageFromUrl(total: number): number {
	if (typeof window === 'undefined') return 0;
	const params = new URLSearchParams(window.location.search);
	const raw = Number(params.get('page'));
	if (!Number.isFinite(raw) || raw < 1) return 0;
	return Math.min(Math.max(0, Math.floor(raw) - 1), total - 1);
}

export default function SlideEngine({ children, notes = [], page, onPageChange, audience = false, onOpenPresenter }: SlideEngineProps) {
	const total = children.length;
 const reducedMotion = useReducedMotion();
 const [showNotes, setShowNotes] = useState(false);
 const [printPreview, setPrintPreview] = useState(false);
	const [internalCurrent, setInternalCurrent] = useState(() => readPageFromUrl(total));
 const current = page ?? internalCurrent;
	const isAnimating = useRef(false);
	const touchStart = useRef({ x: 0, y: 0 });
	const wheelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
	const scale = useSlideScale();
 useEffect(() => {
  const before = () => { if (!audience) flushSync(() => setPrintPreview(true)); };
  const after = () => setPrintPreview(false);
  window.addEventListener('beforeprint', before);
  window.addEventListener('afterprint', after);
  return () => { window.removeEventListener('beforeprint', before); window.removeEventListener('afterprint', after); };
 }, [audience]);
 useEffect(() => {
  document.documentElement.classList.toggle('deck-print-active', printPreview);
  return () => { document.documentElement.classList.remove('deck-print-active'); };
 }, [printPreview]);

	const go = useCallback((index: number) => {
		if (isAnimating.current || index < 0 || index >= total || index === current) return;
		isAnimating.current = true;
		if (page === undefined) setInternalCurrent(index);
        onPageChange?.(index);
		setTimeout(() => { isAnimating.current = false; }, 500);
	}, [current, total, page, onPageChange]);

	const next = useCallback(() => go(current + 1), [go, current]);
	const prev = useCallback(() => go(current - 1), [go, current]);

	useEffect(() => {
		const url = new URL(window.location.href);
		url.searchParams.set('page', String(current + 1));
		window.history.replaceState({ page: current + 1 }, '', url.toString());
	}, [current]);

	useEffect(() => {
		const onPop = () => { const index = readPageFromUrl(total); if (page === undefined) setInternalCurrent(index); onPageChange?.(index); };
		window.addEventListener('popstate', onPop);
		return () => window.removeEventListener('popstate', onPop);
	}, [total, page, onPageChange]);

	useEffect(() => {
		const handler = (e: KeyboardEvent) => {
			if (e.metaKey || e.ctrlKey || e.altKey || (e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)))) return;
			if (e.key.toLowerCase() === 's' && onOpenPresenter) { e.preventDefault(); onOpenPresenter(); return; }
            if (audience && ['n','p','v'].includes(e.key.toLowerCase())) { e.preventDefault(); return; }
            if (e.key.toLowerCase() === 'n') { e.preventDefault(); setShowNotes(v => !v); return; }
			if (e.key.toLowerCase() === 'p') { e.preventDefault(); setPrintPreview(v => !v); return; }
			if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); next(); }
			else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); prev(); }
			else if (e.key === 'f' || e.key === 'F') {
				if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
				else document.exitFullscreen().catch(() => {});
			}
		};
		window.addEventListener('keydown', handler);
		return () => window.removeEventListener('keydown', handler);
	}, [next, prev, audience, onOpenPresenter]);

	useEffect(() => {
		const onStart = (e: TouchEvent) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
		const onEnd = (e: TouchEvent) => {
			const dx = e.changedTouches[0].clientX - touchStart.current.x;
			const dy = e.changedTouches[0].clientY - touchStart.current.y;
			if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) { dx < 0 ? next() : prev(); }
		};
		window.addEventListener('touchstart', onStart, { passive: true });
		window.addEventListener('touchend', onEnd, { passive: true });
		return () => { window.removeEventListener('touchstart', onStart); window.removeEventListener('touchend', onEnd); };
	}, [next, prev]);

	useEffect(() => {
		const handler = (e: WheelEvent) => {
			if (wheelTimer.current) return;
			wheelTimer.current = setTimeout(() => { wheelTimer.current = null; }, 700);
			if (e.deltaX > 30 || e.deltaY > 30) next();
			else if (e.deltaX < -30 || e.deltaY < -30) prev();
		};
		window.addEventListener('wheel', handler, { passive: true });
		return () => window.removeEventListener('wheel', handler);
	}, [next, prev]);

	const pad = (n: number) => String(n).padStart(2, '0');

	return (
  <>
  {!audience && <div className="deck-toolbar">{onOpenPresenter && <button onClick={onOpenPresenter}>演讲者视图 · S</button>}<button onClick={() => setShowNotes(v => !v)} aria-pressed={showNotes}>讲师备注 · N</button><button onClick={() => setPrintPreview(true)}>打印讲义 · P</button></div>}
  {!audience && showNotes && !printPreview && <aside className="deck-notes" aria-label="当前页讲师备注">{notes[current] || '本页暂无讲师备注'}</aside>}
  {!audience && printPreview && <div className="deck-print-preview"><div className="deck-print-return"><button onClick={() => setPrintPreview(false)}>返回课件</button><button onClick={() => window.print()}>打印 / 保存 PDF</button></div><div className="deck-print">{children.map((slide, i) => <section className="deck-print-page" key={i} data-print-page={i + 1}>{slide}</section>)}</div></div>}
		<div className="deck-runtime" data-deck-total={total} style={{ display: !audience && printPreview ? 'none' : undefined, width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
			{/* 演讲者摄像头圆圈（按 V 开关 · 录播露脸用） */}
			{!audience && <CameraBubble />}

            {!audience && <>
			<div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: 4, background: 'rgba(255,255,255,0.1)', zIndex: 1000 }}>
				<motion.div animate={{ width: `${((current + 1) / total) * 100}%` }} transition={{ duration: 0.3 }} style={{ height: '100%', background: colors.indigo }} />
			</div>
			<div style={{
				position: 'fixed', bottom: 24, right: 32, fontFamily: '"Space Mono", monospace',
				fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.5)', zIndex: 1000, letterSpacing: 2,
				mixBlendMode: 'difference',
			}}>
				{pad(current + 1)} / {pad(total)}
			</div>
			<div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 8, zIndex: 1000 }}>
				{children.map((_, i) => (
					<button key={i} onClick={() => go(i)} style={{
						width: i === current ? 28 : 10, height: 10, borderRadius: 5, border: 'none',
						background: i === current ? colors.indigo : 'rgba(255,255,255,0.3)',
						cursor: 'pointer', transition: 'all 0.2s',
					}} />
				))}
			</div>
			<NavArrow direction="prev" onClick={prev} disabled={current === 0} />
			<NavArrow direction="next" onClick={next} disabled={current === total - 1} />
            </>}
			<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
				<div data-slide-canvas style={{
					width: DESIGN_WIDTH,
					height: DESIGN_HEIGHT,
					position: 'relative',
					overflow: 'hidden',
					flexShrink: 0,
					transform: `scale(${scale})`,
					transformOrigin: 'center center',
				}}>
					{/* 固定品牌 logo · 跟 slide 一起 scale · 半透明不抢内容 */}
					<div style={{
						position: 'absolute', top: 18, right: 22, zIndex: 50,
						display: 'flex', alignItems: 'center', gap: 8,
						pointerEvents: 'none', opacity: 0.7,
					}}>
						<img
							src={assetPath('logo-zh-full.svg')}
							alt="JR Academy"
							style={{ height: 30, width: 'auto', display: 'block' }}
						/>
					</div>
					<AnimatePresence mode="wait">
						<motion.div
							data-slide-content
							key={current}
							initial={reducedMotion ? false : { opacity: 0, x: 80 }}
							animate={{ opacity: 1, x: 0 }}
							exit={reducedMotion ? undefined : { opacity: 0, x: -80 }}
							transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
							style={{ width: '100%', height: '100%' }}
						>
							{children[current]}
						</motion.div>
					</AnimatePresence>
				</div>
			</div>
		</div>
  </>
	);
}

function NavArrow({ direction, onClick, disabled }: { direction: 'prev' | 'next'; onClick: () => void; disabled: boolean }) {
	const [hover, setHover] = useState(false);
	return (
		<button
			onClick={onClick}
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
			style={{
				position: 'fixed', top: '50%',
				[direction === 'prev' ? 'left' : 'right']: 16,
				transform: `translateY(-50%) ${hover ? 'translate(3px,3px)' : ''}`,
				width: 52, height: 52,
				border: `3px solid ${colors.black}`,
				borderRadius: 14,
				background: colors.white,
				fontSize: 22, fontWeight: 700, cursor: 'pointer',
				zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center',
				boxShadow: hover ? 'none' : '4px 4px 0px #000',
				opacity: disabled ? 0.3 : 1,
				transition: 'all 0.15s',
			}}
		>
			{direction === 'prev' ? '←' : '→'}
		</button>
	);
}
