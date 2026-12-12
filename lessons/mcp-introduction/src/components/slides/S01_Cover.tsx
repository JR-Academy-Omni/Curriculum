import { useEffect, useRef } from 'react';
import { Page, asset, c, f, parallax } from '../kit';

const CX = 1110, CY = 430;
// 绕着 AI 转的，是公司里常用、可以通过 MCP 接上的系统
const chips: [string, boolean][] = [
	['文档', false], ['邮件', false], ['日历', true], ['代码仓库', false], ['数据库', false], ['客户系统', true], ['设计稿', false],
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

function Orbit() {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const nodes = Array.from(ref.current!.children) as HTMLElement[];
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let frame = 0, start = 0;
		const draw = (ms: number) => {
			start ||= ms;
			nodes.forEach((el, i) => {
				const a = (still ? 0 : (ms - start) / 7500) + (i / nodes.length) * Math.PI * 2;
				const depth = Math.sin(a);
				const x = CX + Math.cos(a) * 330, y = CY + depth * 200 - Math.cos(a) * 60;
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
			{chips.map(([t, human]) => (
				<div key={t} style={{ position: 'absolute', left: 0, top: 0, padding: '10px 20px', borderRadius: 999, whiteSpace: 'nowrap', background: human ? c('sunshine') : 'rgba(255,255,255,0.96)', color: c('ink'), boxShadow: '0 14px 34px -8px rgba(0,0,0,0.65), 0 0 26px rgba(93,174,255,0.3)' }}>
					<span style={{ fontSize: 21, fontWeight: 700 }}>{t}</span>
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
				<div style={{ position: 'absolute', left: CX - 150, top: CY - 110, width: 300, height: 220, zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'perspective(1200px) rotateY(-14deg) rotateX(6deg)', background: c('grad-sky'), color: '#fff', boxShadow: '0 40px 80px -20px rgba(0,0,0,0.8), 0 0 90px rgba(93,174,255,0.5)', borderRadius: 36 }}>
					<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 84, lineHeight: 1 }}>AI</div>
					<div className="mono" style={{ fontSize: 22, fontWeight: 700, marginTop: 16, padding: '6px 20px', borderRadius: 999, background: c('night'), color: c('sunshine') }}>MCP</div>
				</div>
				<Orbit />
				<div className="stage" style={{ zIndex: 6, pointerEvents: 'none' }}>
					<div style={{ position: 'absolute', left: 120, top: 140, width: 600, transform: 'translateZ(90px)' }}>
						<p className="cover-in" style={{ fontSize: 22, fontWeight: 700, color: c('sunshine') }}>Model Context Protocol 入门</p>
						<h1 className="cover-in" style={{ fontFamily: f.h, fontWeight: 700, fontSize: 76, lineHeight: 1.2, marginTop: 22, animationDelay: '0.15s' }}>MCP：给 AI<br /><span className="shine">接上公司的工具</span></h1>
						<div className="cover-in" style={{ animationDelay: '0.35s', display: 'flex', flexDirection: 'column', gap: 14, marginTop: 40 }}>
							{['MCP 解决什么问题，怎么工作', '动手接上第一个工具', '哪些能放手，哪些必须人点头'].map((t, i) => (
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
