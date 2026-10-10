# Ikio — portfolio

Hand-coded static portfolio for Saswata "Ikio" Howladar — hackathon builds, an
SIH 2026 system, and Kaizo, a video editing studio. Dark brutalist, monochrome
with one red-orange accent.

No build step, no frameworks, no package manager. Open `index.html`.

## Pages

| Path | What's on it |
| --- | --- |
| `index.html` | Hero, `01 / SELECTED WORK` (4 cards), `02 / ABOUT` (bio + stage still + stat strip), `03 / HARDWARE`, `04 / KAIZO` (6 click-to-play clips), `05 / CONTACT` |
| `projects/hunchfall.html` | HUNCHFALL — autonomous Polymarket **paper-trading** agent. `01 / 04` |
| `projects/kavach.html` | KAVACH — SIH 2026 (SIH26188) document-verification assist. `02 / 04` |
| `projects/solhustle.html` | Solhustle — Solana freelance escrow, live at [solhustle.xyz](https://solhustle.xyz). `03 / 04` |
| `projects/kaizo.html` | Kaizo — video editing studio (est. 2024). `04 / 04` |
| `404.html` | Brutalist not-found page |

Each detail page ends with `← prev / next →` navigation that wraps around the
four projects.

## Assets

`assets/` holds the curated web-ready pack — 20 files, ~81 MB:

- `hero.jpg` — portrait
- `kaizo-card.png` — Kaizo brand card
- `showreel-1..5.mp4` + matching `.jpg` posters (05 is the Demon Slayer anime edit)
- `hardware-tft.mp4`, `hardware-build.mp4` + posters (ESP32 hardware prototype footage)
- `kaizo-site.mp4` + poster, `stage-pitch.mp4` + poster

Video is 720p H.264, ≤10 MB per clip, and is served in place — nothing is
re-encoded at runtime. Posters are set on every clip; clips are click-to-play.

## Run it locally

```sh
python3 -m http.server 8000
# then open http://127.0.0.1:8000/
```

Any static host works. For GitHub Pages: **Settings → Pages → Deploy from a
branch → `main` / `/ (root)`**. The included `.nojekyll` keeps Jekyll out of the
way, and because `404.html` sits at the root, Pages serves it for missing paths.

## Notes

- All copy is written, not generated filler — no lorem ipsum, no stock imagery,
  no invented metrics or awards.
- HUNCHFALL is paper-only. The page says so: `paper prediction · no trade placed`.
- The only external requests are Google Fonts (Archivo Black, Inter, JetBrains Mono).
- `FREBUFF_PROMPT.md` is the build brief this site was implemented against —
  design tokens, asset manifest, copy, site map, honesty rules, done criteria.

## Links

- GitHub: [@ikio-nen](https://github.com/ikio-nen)
- Email: [saswatahowladar@gmail.com](mailto:saswatahowladar@gmail.com)
- Solhustle (live): [solhustle.xyz](https://solhustle.xyz)
