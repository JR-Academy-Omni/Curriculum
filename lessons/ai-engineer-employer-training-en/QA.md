# QA — completed 2026-12-11

- TypeScript and production build passed.
- Template engine manifest and catalog validation passed.
- Eighteen browser screenshots: zero broken images, overflow reports or console exceptions.
- Visual review of all eighteen pages in contact sheet, plus full-size detail pages.
- Portable HTML opened directly from disk: eighteen pages, embedded logos and fonts, zero broken images.
- Same-HTML PDF: eighteen non-empty pages; text extraction verified every page. PDF pages 1, 6 and 18 independently rendered through PDFium and visually reviewed.
- Reduced-motion rendering verified for portable export.
- Not tested on physical low-end hardware or in Safari / dual-screen presentation. No production website deployment requested.

## Production deployment — 2026-12-11

User explicitly requested deployment. Frozen Bun install and production build passed. Scoped production workflow run 48732161188 succeeded. Live Chrome verification confirmed the title, page count, cover, navigation from page 1 to page 2, and the online PDF displaying all 18 pages. Canonical URL: https://jracademy.ai/curriculum/lessons/ai-engineer-employer-training-en/. Catalog publication is tracked by the follow-up publish commit.
