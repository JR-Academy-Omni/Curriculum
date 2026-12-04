# 来源映射

| 文件 | 来源 | 改动 |
|---|---|---|
| src/components/SlideEngine.tsx、CameraBubble.tsx、ui.tsx、deck.tsx、styles/theme.ts、presentation.css | lessons/_template | 未改（deck.tsx 未被页面使用，按模板保留） |
| src/main.tsx | lessons/_template | 按 talk-deck-3d 要求改为引入 jr-craft.css、deck.css、depth.css、lesson.css；engine-manifest 已更新 hash |
| src/styles/jr-craft.css、src/assets/fonts/jr-craft/ | jr-academy-brand | 原样复制 |
| src/components/kit.tsx、styles/depth.css | talk-deck-3d assets/core | 原样复制 |
| src/styles/deck.css | talk-deck-3d assets/core | 删除隐藏讲师工具条一行 |
| public/brand/logo-zh-white.png、tagline-xueai-laijiangren.png | jr-academy-brand/assets/logo | 原样复制，逐字节核对 |
| S01_Cover | 参照 CoverScene（星空、网格、环绕轨道、.slab） | 地球换成时钟，环绕卡片换成本课 Schedule 时间 |
| S04_WeekRelay、S13_FourAgents、S16_StateFlow | 参照 WorkflowLoop（节点轮流抬起、悬停固定） | 内容换成本课 |
| S05_HandoffBoard | 参照 SprintBoard（倾斜看板、frames 逐列移动） | 列换成交接文件夹，加一次打回 |
| S02、S06、S07、S17、S19、S22 | 参照 BigStats / kit Card（.rise） | 内容页 |
| S08、S09、S14、S18 | 参照 ProductShot（.shot 立体面板） | 面板内容换成文件树、PROMPT、KILL_SWITCH、source.md |
| 其余页 | kit 组件组合 | — |

文字事实全部来自 `enterprise-ai-automation-bootcamp/TEACHER_NOTES.md` 加讲一节和 `schedules-repo-template/`。
