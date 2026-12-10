import { useEffect, useState } from 'react';

/** 轮流高亮：每 ms 毫秒前进一格；低运动模式停在 still（默认 -1 = 全部常亮）。悬停时外部调用 hold 固定。 */
export function useCycle(n: number, ms = 2400, still = -1) {
	const [active, setActive] = useState(0);
	const [held, setHeld] = useState(false);
	const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
	useEffect(() => {
		if (held || reduced) return;
		const id = window.setInterval(() => setActive((a) => (a + 1) % n), ms);
		return () => window.clearInterval(id);
	}, [held, reduced, n, ms]);
	return {
		active: reduced ? still : active,
		hold: (i: number) => { setHeld(true); setActive(i); },
		release: () => setHeld(false),
	};
}
