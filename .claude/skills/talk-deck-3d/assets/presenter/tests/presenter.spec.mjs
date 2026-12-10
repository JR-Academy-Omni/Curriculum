// Deck-agnostic two-window check for any deck wired to PresentationShell.
// Adapted from talk-deck-presenter-kit 1.0.0 (which targeted its 3-page demo):
// reads the page count from the deck, requires real notes, and checks both previews are 16:9.
// Usage (deck served by `vite preview` / dev server):
//   PLAYWRIGHT_MODULE=/abs/node_modules/playwright/index.mjs \
//   node presenter.spec.mjs --url http://localhost:4173/base/path/ --out ./presenter-test-results
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(path.resolve(process.cwd(), 'package.json'));
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || require.resolve('playwright'));
const args = process.argv.slice(2), get = (n, f) => { const i = args.indexOf(n); return i < 0 ? f : args[i + 1]; };
const base = get('--url'); if (!base) throw new Error('Pass --url pointing to the deck');
const out = path.resolve(get('--out', 'presenter-test-results')); await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
const results = {}, errors = [];
const uri = (view, room, page = 1) => { const u = new URL(base); u.searchParams.set('view', view); u.searchParams.set('room', room); u.searchParams.set('page', String(page)); return u.href; };
const waitPage = (p, n) => p.waitForFunction(n => new URL(location.href).searchParams.get('page') === String(n), n);
const PRIVATE = '.deck-notes,.deck-toolbar,.deck-menu,.deck-print-preview,.presenter-board,video';
try {
	const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
	const audience = await context.newPage(), presenter = await context.newPage();
	for (const p of [audience, presenter]) p.on('pageerror', e => errors.push(e.message));
	const room = 'test-' + Date.now();
	await audience.goto(uri('audience', room), { waitUntil: 'networkidle' });
	await presenter.goto(uri('presenter', room), { waitUntil: 'networkidle' });
	const total = Number(await audience.locator('[data-deck-total]').getAttribute('data-deck-total'));
	assert.ok(total >= 2); results.total = total;
	const note = presenter.locator('[data-presenter-notes]');
	const allNotes = [];
	for (let i = 0; i < total; i++) {
		await presenter.getByLabel('跳转幻灯片').selectOption(String(i)); await waitPage(audience, i + 1);
		const t = (await note.innerText()).trim(); assert.ok(t && !t.startsWith('本页暂无讲稿'), `page ${i + 1} has no notes`); allNotes.push(t);
	}
	assert.equal(new Set(allNotes).size, total, 'notes should differ per page'); results.every_page_has_own_notes = true;
	await presenter.getByLabel('跳转幻灯片').selectOption('0'); await waitPage(audience, 1);
	assert.equal(await audience.locator(PRIVATE).count(), 0);
	for (const key of ['n', 'p', 'v', 's']) await audience.keyboard.press(key);
	assert.equal(await audience.locator(PRIVATE).count(), 0); results.audience_has_no_private_ui = true;
	await presenter.getByRole('button', { name: '下一页 →', exact: true }).click(); await waitPage(audience, 2);
	assert.equal((await note.innerText()).trim(), allNotes[1]); results.next_and_auto_notes = true;
	await audience.keyboard.press('ArrowLeft'); await waitPage(presenter, 1); results.audience_navigation_syncs_back = true;
	await presenter.getByRole('button', { name: '放大讲稿字号' }).click(); assert.equal(await presenter.getByLabel('讲稿字号', { exact: true }).innerText(), '28'); results.private_font_controls = true;
	await presenter.getByRole('button', { name: '开始计时', exact: true }).click(); await presenter.waitForTimeout(1100);
	assert.notEqual(await presenter.getByLabel('演讲计时').innerText(), '00:00');
	await presenter.getByRole('button', { name: '重置', exact: true }).click(); assert.equal(await presenter.getByLabel('演讲计时').innerText(), '00:00'); results.timer = true;
	await presenter.getByLabel('跳转幻灯片').selectOption('2'); await waitPage(audience, 3);
	await audience.reload({ waitUntil: 'networkidle' }); await waitPage(audience, 3); results.refresh_restores_page = true;
	const other = await context.newPage(); await other.goto(uri('audience', room + '-other'), { waitUntil: 'networkidle' });
	await presenter.getByLabel('跳转幻灯片').selectOption('3'); await waitPage(audience, 4); await other.waitForTimeout(300);
	assert.equal(new URL(other.url()).searchParams.get('page'), '1'); results.rooms_isolated = true;
	await presenter.waitForTimeout(800); assert.equal(new URL(audience.url()).searchParams.get('page'), '4'); results.preview_iframes_are_read_only = true;
	await presenter.getByLabel('跳转幻灯片').selectOption('0'); await waitPage(audience, 1);
	for (const [width, height] of [[1366, 768], [1440, 900], [1920, 1080]]) {
		await presenter.setViewportSize({ width, height }); await presenter.waitForTimeout(1500);
		const b = await presenter.locator('.presenter-board').evaluate(e => ({ w: e.scrollWidth, cw: e.clientWidth, h: e.scrollHeight, ch: e.clientHeight }));
		assert.ok(b.w <= b.cw + 2 && b.h <= b.ch + 2, `presenter overflows at ${width}`);
		for (const r of await presenter.locator('.presenter-preview-viewport iframe').evaluateAll(fs => fs.map(f => { const x = f.getBoundingClientRect(); return x.width / x.height; })))
			assert.ok(Math.abs(r - 16 / 9) < 0.02, `preview ratio ${r} at ${width}`);
		await presenter.screenshot({ path: path.join(out, `presenter-${width}.png`) });
	}
	results.presenter_three_viewports_fit_and_previews_16x9 = true;
	await audience.screenshot({ path: path.join(out, 'audience.png') });
	const ap = presenter.waitForEvent('popup'); await presenter.getByRole('button', { name: '打开观众窗口', exact: false }).click();
	const pop = await ap; await pop.waitForLoadState('networkidle'); assert.equal(new URL(pop.url()).searchParams.get('view'), 'audience');
	assert.equal(await pop.locator(PRIVATE).count(), 0); await pop.close(); results.audience_popup_clean = true;
	const regular = await context.newPage(); regular.on('pageerror', e => errors.push(e.message));
	await regular.goto(uri('slides', room + '-normal', 2), { waitUntil: 'networkidle' });
	const menu = regular.getByRole('button', { name: '演示工具', exact: true });
	await menu.click(); await regular.getByRole('menuitem', { name: /讲师备注/ }).click(); assert.ok(await regular.locator('.deck-notes').isVisible());
	await regular.screenshot({ path: path.join(out, 'slides-menu-notes.png') });
	await regular.keyboard.press('n'); assert.equal(await regular.locator('.deck-notes').count(), 0);
	await menu.click(); assert.equal(await regular.getByRole('menuitem').count(), 4);
	await regular.screenshot({ path: path.join(out, 'slides-menu-open.png') });
	await regular.keyboard.press('Escape'); assert.equal(await regular.getByRole('menuitem').count(), 0);
	assert.equal(new URL(regular.url()).searchParams.get('page'), '2', 'menu keys must not turn pages'); results.top_left_menu = true;
	const shot = await context.newPage(); await shot.goto(uri('preview', room + '-shot', 2), { waitUntil: 'networkidle' });
	assert.equal(await shot.locator(PRIVATE).count(), 0); await shot.close(); results.preview_view_clean_for_screenshots = true;
	await regular.keyboard.press('p'); assert.equal(await regular.locator('.deck-print-page').count(), total);
	await regular.getByRole('button', { name: '返回课件', exact: true }).click(); results.normal_notes_and_print_preserved = true;
	const sp = regular.waitForEvent('popup'); await menu.click(); await regular.getByRole('menuitem', { name: /演讲者视图/ }).click();
	const speaker = await sp; await speaker.waitForLoadState('networkidle');
	assert.equal(new URL(regular.url()).searchParams.get('view'), 'audience'); assert.equal(new URL(speaker.url()).searchParams.get('view'), 'presenter');
	assert.equal(await regular.locator(PRIVATE).count(), 0); results.normal_to_presenter_converts_original = true;
	await context.close();
	const fallback = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
	await fallback.addInitScript(() => Object.defineProperty(window, 'BroadcastChannel', { value: undefined, configurable: true }));
	const fp = await fallback.newPage(), fa = await fallback.newPage(); const fr = room + '-fallback';
	await fp.goto(uri('presenter', fr), { waitUntil: 'networkidle' }); await fa.goto(uri('audience', fr), { waitUntil: 'networkidle' });
	await fp.getByLabel('跳转幻灯片').selectOption('2'); await waitPage(fa, 3); results.storage_fallback_syncs = true; await fallback.close();
	assert.deepEqual(errors, []); results.browser_errors = errors;
	await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(results, null, 2)); console.log(JSON.stringify(results, null, 2));
} finally { await browser.close(); }
