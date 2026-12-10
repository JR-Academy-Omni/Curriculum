# Talk Deck 3D · JR Craft

Owner 2026-12-04 明确要求本课用 3D 版（`talk-deck-3d`），不用默认 W12 平面设计。

- Token：`src/styles/jr-craft.css` 原样取自 `jr-academy-brand/tokens/jr-craft.css`。
- 3D 层：`src/components/kit.tsx`、`src/styles/deck.css`、`src/styles/depth.css` 取自 `curriculum/.claude/skills/talk-deck-3d/assets/core/`。
- `deck.css` 唯一改动：删掉隐藏讲师工具条那一行。公司介绍要对外分享所以隐藏；课堂需要备注（N）和打印（P）。
- 本课自己的样式只在 `src/styles/lesson.css`：代码面板、时钟指针、脉冲圈、流动虚线，都带低运动与打印终态。
- 深浅交替；每页一个主动效：封面轨道卡片、节点轮流抬起、倾斜看板、立体代码面板、翻入卡片。
- 文字不用红色，重点词用 `.marker`；等宽字体只放路径、代码和英文状态词，不排中文。
