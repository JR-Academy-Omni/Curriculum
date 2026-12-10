import { Page, Head, c, f } from '../kit';

export default function S19_Rollback() {
	return (
		<Page night>
			<div style={{ padding: '56px 80px', height: '100%', display: 'flex', flexDirection: 'column', gap: 30 }}>
				<Head night tone="coral" eyebrow="四 · 部署" title="出错了怎么退，什么东西不能放进去" />
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, flex: 1, perspective: 1500, alignItems: 'center' }}>
					<div className="flip" style={{ borderRadius: c('r-feature'), background: c('night-2'), border: `2px solid ${c('sky')}`, padding: '28px 32px', transform: 'rotateY(5deg)' }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32, color: c('sky') }}>回滚：撤回那次提交，再推送</div>
						<div className="code-panel" style={{ marginTop: 20, fontSize: 19, background: c('night'), border: `1px solid ${c('night-line')}` }}>
							<div><span className="dim">$</span> git log --oneline</div>
							<div className="dim">a1b2c3d 上线客户案例   ← 这次错了</div>
							<div><span className="dim">$</span> git revert <span className="hl">a1b2c3d</span></div>
							<div><span className="dim">$</span> git push</div>
							<div className="ok" style={{ marginTop: 6 }}>Actions 跑完 → 网站回到上一版</div>
						</div>
						<ul style={{ listStyle: 'none', marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 22, lineHeight: 1.55 }}>
							<li>· 不在服务器上手动改文件，改了下次部署也会被盖掉。</li>
							<li>· 可以直接让 Codex：“撤回上一次内容提交并推送”。</li>
						</ul>
					</div>
					<div className="flip" style={{ borderRadius: c('r-feature'), background: c('night-2'), border: `2px solid ${c('coral')}`, padding: '28px 32px', transform: 'rotateY(-5deg)' }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32, color: c('coral') }}>不放进仓库，也不放上网站</div>
						<div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
							{['密码', 'API key', '客户名单', '内部价格', '员工信息', '合同'].map((t) => (
								<span key={t} style={{ padding: '10px 20px', borderRadius: 999, background: c('night'), border: `1px solid ${c('night-line')}`, fontSize: 21, fontWeight: 700 }}>{t}</span>
							))}
						</div>
						<ul style={{ listStyle: 'none', marginTop: 24, display: 'flex', flexDirection: 'column', gap: 12, fontSize: 22, lineHeight: 1.6 }}>
							<li>· 网站上线后任何人都能打开；仓库也当作别人可能看到。</li>
							<li>· 正式公司网站：改动先发到预览网址给负责人看，批准后再合进主分支上线。</li>
							<li>· 课堂练习站：直接推主分支。</li>
						</ul>
					</div>
				</div>
			</div>
		</Page>
	);
}
