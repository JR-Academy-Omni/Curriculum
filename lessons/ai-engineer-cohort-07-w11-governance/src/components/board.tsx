import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { colors, fonts, radii } from './ui';
import { boardCards, gates, rejectZone, stageOrder, type BoardCard, type GateId, type Stage } from '../data/board';

// W11 的拖拽画板（内容层组件，不改引擎）。
// 拖拽用 pointer 事件自己实现（见下方“拖拽”一节）；另支持“先点卡、再点栏”。
// 主画板状态存在 localStorage，翻页、刷新都不丢；只有卡片编号和栏位，没有任何个人信息。

const line = `2px solid ${colors.dark}`;
const muted = '#514c48';
const KEY = 'w11-main-board-v1';
const SNAP = 'w11-main-board-open-v1';

type Placement = Partial<Record<string, GateId>>;

function load(key: string): Placement | null {
	try {
		const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(key);
		return raw ? (JSON.parse(raw) as Placement) : null;
	} catch {
		return null;
	}
}

function save(key: string, value: Placement | null) {
	try {
		if (value === null) localStorage.removeItem(key);
		else localStorage.setItem(key, JSON.stringify(value));
	} catch {
		/* 隐私模式下存不了，就只留在内存里 */
	}
}

let board: Placement = load(KEY) ?? {};
let snapshot: Placement | null = load(SNAP);
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
	listeners.add(l);
	return () => listeners.delete(l);
};

function place(id: string, gate: GateId | null) {
	const next = { ...board };
	if (gate) next[id] = gate;
	else delete next[id];
	board = next;
	save(KEY, board);
	emit();
}

function resetBoard() {
	board = {};
	save(KEY, board);
	emit();
}

function saveSnapshot() {
	snapshot = { ...board };
	save(SNAP, snapshot);
	emit();
}

export function useBoard() {
	return useSyncExternalStore(subscribe, () => board, () => board);
}

export function useSnapshot() {
	return useSyncExternalStore(subscribe, () => snapshot, () => snapshot);
}

const blurAfter = (fn: () => void) => (e: MouseEvent<HTMLButtonElement>) => {
	fn();
	e.currentTarget.blur();
};

export function BoardButton({ children, onClick, on }: { children: ReactNode; onClick: () => void; on?: boolean }) {
	return (
		<button onClick={blurAfter(onClick)}
			style={{ padding: '7px 18px', background: on ? colors.dark : colors.white, color: on ? colors.white : colors.black, border: line, borderRadius: radii.pill, cursor: 'pointer', fontFamily: fonts.body, fontSize: 17, fontWeight: 800 }}>
			{children}
		</button>
	);
}

// —— 拖拽（pointer 事件，自己实现）——
// 不用浏览器原生 drag and drop：自动化测试触发不了原生拖拽，触屏也不支持。
// 按下卡片 → 移动超过 6px 算拖拽，拖影画在 document.body 上（不受画布缩放影响）→ 松手时用 elementFromPoint 找到 [data-zone]，派发 carddrop 事件。

interface Ghost { id: string; label: string; x: number; y: number }
let ghost: Ghost | null = null;
let suppressClick = false;
const ghostListeners = new Set<() => void>();
const setGhost = (g: Ghost | null) => { ghost = g; ghostListeners.forEach((l) => l()); };
const subscribeGhost = (l: () => void) => { ghostListeners.add(l); return () => ghostListeners.delete(l); };

function startDrag(e: PointerEvent<HTMLDivElement>, id: string, label: string) {
	if (e.button !== 0) return;
	const x0 = e.clientX, y0 = e.clientY;
	let dragging = false;
	const move = (ev: globalThis.PointerEvent) => {
		if (!dragging && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
		dragging = true;
		setGhost({ id, label, x: ev.clientX, y: ev.clientY });
	};
	const up = (ev: globalThis.PointerEvent) => {
		window.removeEventListener('pointermove', move);
		window.removeEventListener('pointerup', up);
		if (!dragging) return;
		setGhost(null);
		suppressClick = true;
		setTimeout(() => { suppressClick = false; }, 0);
		const zone = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-zone]');
		zone?.dispatchEvent(new CustomEvent('carddrop', { detail: id }));
	};
	window.addEventListener('pointermove', move);
	window.addEventListener('pointerup', up);
}

function DragGhost() {
	const g = useSyncExternalStore(subscribeGhost, () => ghost, () => ghost);
	if (!g) return null;
	return createPortal(
		<div style={{ position: 'fixed', left: g.x + 10, top: g.y + 10, zIndex: 9999, pointerEvents: 'none', background: colors.yellow, border: line, borderRadius: 12, padding: '6px 12px', fontFamily: fonts.body, fontSize: 15, fontWeight: 800, boxShadow: `4px 4px 0 ${colors.dark}`, opacity: 0.92 }}>
			{g.label}
		</div>,
		document.body,
	);
}

// —— 卡片 ——

function Chip({ zh, sub, selected, fresh, state, hint, onPick, dragId, compact, dense }: {
	zh: string; sub?: string; selected?: boolean; fresh?: boolean;
	state?: 'ok' | 'bad' | 'ghost'; hint?: string; onPick?: () => void; dragId?: string; compact?: boolean; dense?: boolean;
}) {
	const g = useSyncExternalStore(subscribeGhost, () => ghost, () => ghost);
	const lifted = !!dragId && g?.id === dragId;
	const bg = state === 'ok' ? colors.green : state === 'bad' ? '#ffd9d9' : selected ? colors.yellow : colors.white;
	return (
		<div
			onPointerDown={(e) => { if (dragId) startDrag(e, dragId, zh); }}
			onClick={(e) => { e.stopPropagation(); if (!suppressClick) onPick?.(); }}
			style={{
				background: bg, border: state === 'bad' ? `3px solid ${colors.red}` : line, borderStyle: state === 'ghost' ? 'dashed' : 'solid',
				borderRadius: 12, padding: compact ? '4px 8px' : dense ? '5px 8px' : '7px 10px', cursor: dragId ? 'grab' : 'default', userSelect: 'none', touchAction: dragId ? 'none' : undefined,
				boxShadow: fresh ? `3px 3px 0 ${colors.purple}` : 'none', display: 'grid', gap: 2, opacity: lifted ? 0.35 : 1,
			}}>
			<span style={{ fontSize: compact ? 13 : dense ? 15 : 17, fontWeight: 800, lineHeight: 1.3 }}>
				{zh}
				{dense && sub && <span style={{ fontFamily: fonts.mono, fontSize: 11, fontWeight: 700, color: muted, marginLeft: 6 }}>{sub}</span>}
			</span>
			{dense && hint && <span style={{ fontSize: 12, fontWeight: 800, color: colors.red }}>{hint}</span>}
			{(sub || hint) && !compact && !dense && (
				<span style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
					{sub && <span style={{ fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, color: muted }}>{sub}</span>}
					{hint && <span style={{ fontSize: 13, fontWeight: 800, color: colors.red }}>{hint}</span>}
				</span>
			)}
		</div>
	);
}

function Zone({ title, q, color, onDrop, onClick, children, minHeight, dashed, row, big }: {
	title: string; q?: string; color: string; onDrop: (id: string) => void; onClick?: () => void; children: ReactNode; minHeight: number; dashed?: boolean; row?: boolean; big?: boolean;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const dropRef = useRef(onDrop);
	dropRef.current = onDrop;
	const g = useSyncExternalStore(subscribeGhost, () => ghost, () => ghost);
	const [over, setOver] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const h = (e: Event) => dropRef.current((e as CustomEvent<string>).detail);
		el.addEventListener('carddrop', h);
		return () => el.removeEventListener('carddrop', h);
	}, []);
	const hot = over && !!g;
	return (
		<div ref={ref} data-zone
			onPointerEnter={() => setOver(true)}
			onPointerLeave={() => setOver(false)}
			onClick={onClick}
			style={{
				border: line, borderStyle: dashed ? 'dashed' : 'solid', borderRadius: radii.card, background: hot ? '#fff6c9' : dashed ? '#f6efe9' : 'rgba(255,255,255,.75)',
				borderTop: dashed ? line : `10px solid ${color}`, padding: row ? '6px 8px' : '8px 8px 10px', minHeight, display: 'flex', flexDirection: row ? 'row' : 'column', alignItems: row ? 'flex-start' : 'stretch', gap: 6, cursor: onClick ? 'pointer' : 'default',
			}}>
			<div style={{ padding: row ? '4px 6px 0 2px' : '0 2px 2px', flexShrink: 0, width: row ? 92 : undefined }}>
				<div style={{ fontSize: row ? 18 : big ? 26 : 22, fontWeight: 900 }}>{title}</div>
				{q && <div style={{ fontSize: big ? 18 : 13, fontWeight: 700, color: muted, lineHeight: 1.3 }}>{q}</div>}
			</div>
			{children}
		</div>
	);
}

// —— 主画板 ——

const gateColor: Record<GateId, string> = {
	intake: colors.blue, design: colors.orange, build: colors.purple, release: colors.red, run: colors.green, retire: colors.dark, reject: colors.dark,
};

export const gateZh = (g: GateId) => (g === 'reject' ? rejectZone.zh : gates.find((x) => x.id === g)!.zh);

function visibleCards(upTo: Stage) {
	const idx = stageOrder.indexOf(upTo);
	return boardCards.filter((c) => stageOrder.indexOf(c.stage) <= idx);
}

export function MainBoard({ upTo, fresh = [], openPage, height = 300 }: { upTo: Stage; fresh?: Stage[]; openPage?: boolean; height?: number }) {
	const placed = useBoard();
	const snap = useSnapshot();
	const [picked, setPicked] = useState<string | null>(null);
	const [showRef, setShowRef] = useState(false);
	const cards = visibleCards(upTo);
	const tray = cards.filter((c) => !placed[c.id]);

	const drop = (gate: GateId | null) => (id: string) => { place(id, gate); setPicked(null); };
	const clickZone = (gate: GateId | null) => (picked ? () => drop(gate)(picked) : undefined);

	const chip = (c: BoardCard) => {
		const at = placed[c.id];
		const wrong = showRef && at && at !== c.ref;
		return (
			<Chip key={c.id} dense zh={c.zh} sub={c.from} dragId={c.id} selected={picked === c.id} fresh={fresh.includes(c.stage)}
				state={showRef && at ? (wrong ? 'bad' : 'ok') : undefined} hint={wrong ? `参考：${gateZh(c.ref)}` : undefined}
				onPick={() => setPicked((p) => (p === c.id ? null : c.id))} />
		);
	};

	const zones: { id: GateId; zh: string; q: string }[] = [...gates, rejectZone];

	return (
		<div style={{ display: 'grid', gap: 8 }}>
			<DragGhost />
			<Zone title="待放的卡" row color={colors.yellow} dashed minHeight={0} onDrop={drop(null)} onClick={clickZone(null)}>
				<div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, minHeight: 34, alignItems: 'flex-start', flex: 1 }}>
					{tray.length === 0
						? <span style={{ fontSize: 16, fontWeight: 700, color: muted, padding: '4px 4px' }}>都放好了</span>
						: tray.map((c) => <div key={c.id}>{chip(c)}</div>)}
				</div>
			</Zone>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr) .85fr', gap: 8 }}>
				{zones.map((z) => (
					<Zone key={z.id} title={z.zh} q={z.q} color={gateColor[z.id]} dashed={z.id === 'reject'} minHeight={height} onDrop={drop(z.id)} onClick={clickZone(z.id)}>
						{cards.filter((c) => placed[c.id] === z.id).map(chip)}
					</Zone>
				))}
			</div>
			<div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
				<BoardButton on={showRef} onClick={() => setShowRef((v) => !v)}>{showRef ? '隐藏参考位置' : '参考位置'}</BoardButton>
				{openPage && <BoardButton onClick={saveSnapshot}>{snap ? '重新存为开题版本' : '存为开题版本'}</BoardButton>}
				{openPage && <BoardButton onClick={() => { if (window.confirm('清空整张主画板？')) resetBoard(); }}>清空画板</BoardButton>}
				{fresh.length > 0 && <span style={{ fontSize: 15, fontWeight: 700, color: muted }}>紫色阴影 = 新加的卡</span>}
			</div>
		</div>
	);
}

// 收尾页用：只读的小画板
export function MiniBoard({ placement, title, tickets }: { placement: Placement | null; title: string; tickets?: { n: number; gate: GateId }[] }) {
	return (
		<div style={{ border: line, borderRadius: radii.card, background: colors.white, padding: '10px 12px', display: 'grid', gap: 8 }}>
			<div style={{ fontSize: 22, fontWeight: 900 }}>{title}</div>
			{!placement
				? <div style={{ fontSize: 18, fontWeight: 700, color: muted, padding: '40px 8px' }}>开题页没有点“存为开题版本”，这里没有记录。</div>
				: (
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }}>
						{gates.map((g) => {
							const cs = boardCards.filter((c) => placement[c.id] === g.id);
							const ts = (tickets ?? []).filter((t) => t.gate === g.id);
							return (
								<div key={g.id} style={{ border: line, borderTop: `8px solid ${gateColor[g.id]}`, borderRadius: 12, padding: 6, minHeight: 240, display: 'flex', flexDirection: 'column', gap: 4, background: cs.length ? colors.white : '#f6efe9' }}>
									<div style={{ fontSize: 17, fontWeight: 900 }}>{g.zh} <span style={{ fontFamily: fonts.mono, fontSize: 13, color: muted }}>{cs.length}</span></div>
									{ts.map((t) => <span key={t.n} style={{ alignSelf: 'flex-start', fontFamily: fonts.mono, fontSize: 12, fontWeight: 700, background: colors.red, color: colors.white, borderRadius: radii.pill, padding: '1px 8px' }}>#{t.n}</span>)}
									{cs.map((c) => <Chip key={c.id} zh={c.zh} compact />)}
								</div>
							);
						})}
					</div>
				)}
		</div>
	);
}

// —— 小画板（每页自己的状态，不存）——

export interface SortZone { id: string; zh: string; hint?: string; color: string }
export interface SortCard { id: string; zh: string; sub?: string; answer: string }

export function SortBoard({ zones, cards, minHeight = 300, trayCols = 4, reveal }: {
	zones: SortZone[]; cards: SortCard[]; minHeight?: number; trayCols?: number; reveal?: ReactNode;
}) {
	const [at, setAt] = useState<Record<string, string>>({});
	const [picked, setPicked] = useState<string | null>(null);
	const [open, setOpen] = useState(false);
	const drop = (zone: string | null) => (id: string) => {
		setAt((m) => { const n = { ...m }; if (zone) n[id] = zone; else delete n[id]; return n; });
		setPicked(null);
	};
	const clickZone = (zone: string | null) => (picked ? () => drop(zone)(picked) : undefined);
	const where = (c: SortCard) => at[c.id] ?? (open ? c.answer : undefined);
	const tray = cards.filter((c) => !where(c));
	const chip = (c: SortCard) => {
		const placedByTeacher = at[c.id];
		const state = !open ? undefined : !placedByTeacher ? 'ghost' : placedByTeacher === c.answer ? 'ok' : 'bad';
		const hint = open && placedByTeacher && placedByTeacher !== c.answer ? `应在：${zones.find((z) => z.id === c.answer)?.zh}` : undefined;
		return <Chip key={c.id} zh={c.zh} sub={c.sub} dragId={c.id} selected={picked === c.id} state={state} hint={hint} onPick={() => setPicked((p) => (p === c.id ? null : c.id))} />;
	};
	return (
		<div style={{ display: 'grid', gap: 10 }}>
			<DragGhost />
			<Zone title="待放的卡" color={colors.yellow} dashed minHeight={0} onDrop={drop(null)} onClick={clickZone(null)}>
				<div style={{ display: 'grid', gridTemplateColumns: `repeat(${trayCols}, 1fr)`, gap: 8, minHeight: 44 }}>
					{tray.length === 0 ? <span style={{ fontSize: 17, fontWeight: 700, color: muted, padding: '6px 4px' }}>都放好了</span> : tray.map(chip)}
				</div>
			</Zone>
			<div style={{ display: 'grid', gridTemplateColumns: `repeat(${zones.length}, 1fr)`, gap: 10 }}>
				{zones.map((z) => (
					<Zone key={z.id} big title={z.zh} q={z.hint} color={z.color} minHeight={minHeight} onDrop={drop(z.id)} onClick={clickZone(z.id)}>
						{cards.filter((c) => where(c) === z.id).map(chip)}
					</Zone>
				))}
			</div>
			<div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
				<BoardButton on={open} onClick={() => setOpen((v) => !v)}>{open ? '收起答案' : '看答案'}</BoardButton>
				<BoardButton onClick={() => { setAt({}); setOpen(false); }}>重来</BoardButton>
				{open && reveal && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.45, paddingTop: 3 }}>{reveal}</motion.div>}
			</div>
		</div>
	);
}
