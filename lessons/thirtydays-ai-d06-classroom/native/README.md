# native/slides.json —— 这节课给 App 原生画的课件

`slides.json` 是 `src/slides.tsx` 的逐字转写（native slides schema v2），AI 匠人 iOS App 用它原生画每一页，不开网页课件。

**`src/slides.tsx` 和 `native/slides.json` 必须保持同步**：改了课件的字、页、露出步骤或练习，同一个提交里改这份文件。
`node scripts/check-native-slides.mjs` 会核对结构和每段字都能在 `src/slides.tsx` / `narration/script.json` 里找到；
`bun run build:classroom` 的发布校验要求 manifest 每页都带 `native`。

写法和块类型对照：`lessons/_template/NATIVE_SLIDES.md`。
