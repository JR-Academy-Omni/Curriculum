import { useEffect, useRef } from 'react';
import { Page, asset, c, f, parallax } from '../kit';

const CX = 1110, CY = 430;
// 绕着时钟转的，是一周里各个 Schedule 和人工节点
const chips: [string, string, boolean][] = [
	['周一 08:00', '资料收集', false], ['周一 08:30', '选题', false], ['周一 10:00', '老板勾选题', true], ['周一 13:00', '写稿', false],
	['周一 16:00', '审稿', false], ['周二 09:00', '批准发布', true], ['每天 09:30', '排程', false], ['每天 21:30', '发布回读', false], ['周五 17:00', '周报', false],
];

function Stars() {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const cv = ref.current!, ctx = cv.getContext('2d')!;
		cv.width = 1600; cv.height = 900;
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const stars = Array.from({ length: 380 }, (_, i) => ({ x: ((i * 7919) % 2000) - 1000, y: ((i * 6151) % 1200) - 600, z: ((i * 4231) % 1000) + 1 }));
		let frame = 0;
		const draw = () => {
			ctx.clearRect(0, 0, 1600, 900);
			for (const s of stars) {
				if (!still) { s.z -= 1.1; if (s.z < 1) s.z = 1000; }
				const k = 420 / s.z, x = CX + s.x * k, y = CY + s.y * k;
				if (x < 0 || x > 1600 || y < 0 || y > 900) continue;
				const near = 1 - s.z / 1000;
				ctx.fillStyle = `rgba(214,226,255,${0.15 + near * 0.75})`;
				ctx.beginPath(); ctx.arc(x, y, 0.6 + near * 1.7, 0, 7); ctx.fill();
			}
			if (!still) frame = requestAnimationFrame(draw);
		};
		frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, []);
	return <canvas ref={ref} aria-hidden style={{ position: 'absolute', inset: 0, width: 1600, height: 900 }} />;
}

function Dial() {
	return (
		<svg width={520} height={520} viewBox="0 0 520 520" aria-hidden style={{ position: 'absolute', left: CX - 260, top: CY - 260, zIndex: 2 }}>
			<defs><radialGradient id="dialbg" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#2a2550" /><stop offset="1" stopColor="#120f24" /></radialGradient></defs>
			<circle cx={260} cy={260} r={210} fill="url(#dialbg)" stroke="rgba(125,170,255,0.55)" strokeWidth={2} />
			<circle cx={260} cy={260} r={210} fill="none" stroke="#5daeff" strokeWidth={2} className="pulse" />
			{Array.from({ length: 24 }, (_, i) => {
				const a = (i / 24) * Math.PI * 2, r1 = i % 6 === 0 ? 176 : 188;
				return <line key={i} x1={260 + Math.sin(a) * r1} y1={260 - Math.cos(a) * r1} x2={260 + Math.sin(a) * 198} y2={260 - Math.cos(a) * 198} stroke={i % 6 === 0 ? '#ffd43b' : 'rgba(214,226,255,0.45)'} strokeWidth={i % 6 === 0 ? 4 : 2} strokeLinecap="round" />;
			})}
			<g className="dial-hand"><line x1={260} y1={260} x2={260} y2={96} stroke="#ffd43b" strokeWidth={5} strokeLinecap="round" /></g>
			<circle cx={260} cy={260} r={12} fill="#ffd43b" />
			<text x={260} y={330} textAnchor="middle" fontSize={26} fontWeight={700} fill="#fffef7" fontFamily="var(--jc-font-mono)">schedules/</text>
		</svg>
	);
}

function Orbit() {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const nodes = Array.from(ref.current!.children) as HTMLElement[];
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let frame = 0, start = 0;
		const draw = (ms: number) => {
			start ||= ms;
			nodes.forEach((el, i) => {
				const a = (still ? 0 : (ms - start) / 7000) + (i / nodes.length) * Math.PI * 2;
				const depth = Math.sin(a);
				const x = CX + Math.cos(a) * 320, y = CY + depth * 190 - Math.cos(a) * 70;
				el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.74 + depth * 0.26})`;
				el.style.zIndex = depth > 0 ? '4' : '1';
				el.style.opacity = String(depth > 0 ? 1 : 0.45 + (1 + depth) * 0.45);
			});
			if (!still) frame = requestAnimationFrame(draw);
		};
		draw(0);
		if (!still) frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, []);
	return (
		<div ref={ref}>
			{chips.map(([t, n, human]) => (
				<div key={t + n} style={{ position: 'absolute', left: 0, top: 0, padding: '10px 20px', borderRadius: 999, whiteSpace: 'nowrap', background: human ? c('sunshine') : 'rgba(255,255,255,0.96)', color: c('ink'), boxShadow: '0 14px 34px -8px rgba(0,0,0,0.65), 0 0 26px rgba(93,174,255,0.3)' }}>
					<span style={{ fontSize: 15, fontWeight: 700, opacity: 0.7 }}>{t}</span>
					<span style={{ fontSize: 19, fontWeight: 700, marginLeft: 10 }}>{n}</span>
				</div>
			))}
		</div>
	);
}

export default function S01_Cover() {
	return (
		<Page night style={{ background: '#0d0b1c' }}>
			<div className="scene" {...parallax} style={{ position: 'absolute', inset: 0 }}>
				<div className="aurora" aria-hidden />
				<Stars />
				<div className="floor" aria-hidden><div /></div>
				<Dial />
				<Orbit />
				<div className="stage" style={{ zIndex: 6, pointerEvents: 'none' }}>
					<div style={{ position: 'absolute', left: 120, top: 150, width: 620, transform: 'translateZ(90px)' }}>
						<p className="cover-in" style={{ fontSize: 22, fontWeight: 700, color: c('sunshine') }}>企业 AI 自动化实战营 · 加讲</p>
						<h1 className="cover-in" style={{ fontFamily: f.h, fontWeight: 700, fontSize: 76, lineHeight: 1.2, marginTop: 22, animationDelay: '0.15s' }}>让 AI 按<span className="shine">时间表</span><br />接力干活</h1>
						<div className="cover-in" style={{ animationDelay: '0.35s', display: 'flex', flexDirection: 'column', gap: 14, marginTop: 40 }}>
							{['多个不同时间的 Schedule，一个只做一件事', '多 Agent 怎么分工、怎么交接', '一条内容怎么从草稿走到公开链接'].map((t, i) => (
								<div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24 }}>
									<span className="mono" style={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', background: c('night-line'), color: c('sunshine'), fontWeight: 700, fontSize: 18 }}>{i + 1}</span>{t}
								</div>
							))}
						</div>
						<div className="slab cover-in" style={{ animationDelay: '0.55s', marginTop: 48, padding: '20px 30px 16px' }}>
							<img src={asset('brand/tagline-xueai-laijiangren.png')} alt="学 AI 来匠人" style={{ width: 300, display: 'block' }} />
						</div>
					</div>
				</div>
			</div>
		</Page>
	);
}
