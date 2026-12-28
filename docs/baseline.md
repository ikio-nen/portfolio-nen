# Phase 0 baseline (before Phase 1 fixes)

Date: 2026-12-29. Branch: `redesign/motion-v2` (from `main` at `8eace96`).

## Method
- `npm run build`, then served `dist/` from a local Node server on `127.0.0.1:4174`.
- `/api/bootstrap` and `/api/views` were mocked from the local D1 database (10 projects; media: 6 kaizo, 2 hardware, 9 wall, 6 sound; 25 views). No remote database calls, no deploy.
- Screenshots: Playwright with local Chrome, headless, at 390×844 and 1440×900. Console errors: none at either width.
- Lighthouse 13.9.1: mobile form factor, headless Chrome, same local URL (so the mock API is part of this number).

## Lighthouse (mobile)
| Category | Score |
| --- | --- |
| Performance | 51 |
| Accessibility | 95 |
| Best practices | 100 |
| SEO | 100 |

| Metric | Value |
| --- | --- |
| First Contentful Paint | 2.3 s |
| Largest Contentful Paint | 6.3 s |
| Total Blocking Time | 790 ms |
| Cumulative Layout Shift | 0.022 |
| Speed Index | 6.0 s |
| Total byte weight | 10,687 KiB |

Low-scoring audits include: color contrast, label in name, unsized images, unused JavaScript and CSS, image delivery, render-blocking requests.

## Screenshots
- `docs/baseline/home-390.png`, `docs/baseline/home-390-full.png`
- `docs/baseline/home-1440.png`, `docs/baseline/home-1440-full.png`

## Notes for later phases
- Asset weight is the main problem: nine MP4 files (69 MB) plus a 4.4 MB `hero.jpg`. The hero video alone is 8.6–9.5 MB, so LCP and total weight will stay high until Phase 4 re-encodes media.
- The concept covers had baked-in titles and "In Progress" badges that clashed with the HTML badges and titles. Fixed in Phase 1.
- Section anchors (`#origin`, `#work`, `#videos`, `#hackathons`, `#art`, `#contact`) had no scroll margin, so the fixed header covered the top of target sections. Fixed in Phase 1.
- The header was transparent at the top of the page and only got a backdrop after 24 px of scroll. Fixed in Phase 1.
