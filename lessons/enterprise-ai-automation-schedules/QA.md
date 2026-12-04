# QA · 2026-12-04

| 项 | 结果 |
|---|---|
| `bun run build`（tsc + vite） | 通过 |
| `scripts/check-talk-decks.py --slug enterprise-ai-automation-schedules` | 通过 |
| 1600×900 逐页截图（talk-deck-3d shoot-deck.mjs，22 页） | 无坏图、无控制台错误；第 1 页出画为封面环绕卡片 |
| 人工看图 | 修过：卡片留白、第 11 页时间标签重叠、第 13 页标签压字、封面卡片压翻页箭头、等宽字体混中文 |
| 手机竖屏 / 打印 PDF / 低运动模式 / 低配电脑 | 未测 |
| 部署 | 未部署；部署流程未加本课构建步骤 |
