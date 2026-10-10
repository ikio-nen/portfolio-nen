# Freebuff build prompt — Ikio's portfolio (Ericode style)

Paste this whole prompt into Freebuff (DeepSeek V4.1 Flash). It is self-contained: template reference, asset inventory, all copy, site map, and build rules. Run it inside the folder that contains `./assets/` (the curated, web-ready asset pack shipped with this prompt).

---

## 1. Mission

Build a **coded static portfolio website** (plain `index.html` + `style.css` + `script.js`, no build step, no frameworks, no paid dependencies) in the visual language of the **Ericode** Framer template — a dark brutalist developer portfolio.

Reference:
- Template page: https://www.framertemplates.com/ericode-dark-portfolio-for-developers-framer-template/
- Template screenshot (fetch it and study the layout): https://www.framertemplates.com/wp-content/uploads/ericode-screenshot.webp

You are NOT building a Framer project. You are recreating Ericode's look and structure as hand-written static code: dark brutalist, sharp corners (no rounded cards), monospace labels, huge condensed headlines, thin grid lines / borders, one accent color used sparingly.

## 2. Design tokens (Ericode language)

- Background: near-black `#0a0a0b`; panels `#111113`; text off-white `#f2f0ea`; muted gray `#8a8a93`.
- Accent: Kaizo red-orange `#e8491d` (sampled from the Kaizo brand card in assets) — use for links, hovers, small labels, never large fills.
- Type: headlines — a big condensed grotesk (Google Fonts: `Archivo` Black or `Space Grotesk` Bold, uppercase, tight tracking). Body — `Inter` or system. Code/labels — `JetBrains Mono` uppercase small.
- Brutalist details: 1px borders `#26262b`, visible grid lines, section numbers like `01 / WORK`, sharp edges everywhere, generous whitespace, no shadows, no gradients.
- Fully responsive: desktop, tablet, phone. Mobile nav collapses to a simple menu.

## 3. Assets — provided locally in `./assets/` (curated, web-ready)

Do NOT download anything from Google Drive. Every file below is already in `./assets/`, compressed for the web (720p H.264, ≤10 MB each) with a matching poster JPG. Use the exact filenames.

- `hero.jpg` — portrait of Ikio: young man with glasses, dark wavy hair, black leather jacket, warm indoor light. Hero image, cropped square-ish, 1px border. Do NOT stretch or filter it.
- `kaizo-card.png` — official Kaizo brand card: "kaizo" wordmark in cream with red-orange speech-bubble dot, "VIDEO AGENCY / SINCE 2024", dark charcoal grid background with camera line-art. Kaizo section header image.
- `showreel-1.mp4` (+ `showreel-1.jpg` poster) — "Jodias presents": bold red motion-graphics intro with film/bullet imagery.
- `showreel-2.mp4` (+ `showreel-2.jpg` poster) — "LUX MONARCH": red/black poster-style animation, crowned figure.
- `showreel-3.mp4` (+ `showreel-3.jpg` poster) — black-and-white minimalist space animation, lone figure on a monolith.
- `showreel-4.mp4` (+ `showreel-4.jpg` poster) — "DRIFT?" meme edit: kinetic captioned film scene, meme-adjacent cut style.
- `showreel-5.mp4` (+ `showreel-5.jpg` poster) — anime edit: Demon Slayer (Zenitsu) cut with glowing "SHOOT THE LIGHTS OUT" kinetic typography.
- `hardware-tft.mp4` (+ `hardware-tft.jpg` poster) — ESP32 touch-TFT demo footage from the SealDeal hackathon terminal: the working touchscreen. Use on the Solhustle detail page as "hardware prototype" media.
- `hardware-build.mp4` (+ `hardware-build.jpg` poster) — ESP32 + breadboard build shot. Same use as above.
- `kaizo-site.mp4` (+ `kaizo-site.jpg` poster) — screen walkthrough of the Kaizo studio website. Optional in the Kaizo section.
- `stage-pitch.mp4` (+ `stage-pitch.jpg` poster) — Ikio pitching on stage with a mic. Use `stage-pitch.jpg` in the About section ("I pitch" strip); the video itself is optional.

Showreel grid: `showreel-1` through `showreel-5`, click-to-play, each with its poster.

### Asset rules
- Posters first: every `<video>` gets its `poster` JPG; videos load on click/interaction, never autoplay.
- Keep the brutalist language: sharp 1px borders on media, no rounded video cards.

## 4. Copy — use verbatim, do not rewrite or invent

**Hero:**
- Name: `Ikio` (formal alternative: Saswata Howladar — use "Ikio" everywhere except the footer, which may carry the full name)
- Headline: `Ikio — I build things that survive contact with real users: hackathon winners, SIH systems, and a video studio.`
- Sub: `Second-year CSE @ HETC. I like ideas that are demo-able, honest, and weird enough to win.`
- CTAs: `See the work` (scroll to work) + `GitHub` (https://github.com/ikio-nen)

**About:**
`I'm a second-year CSE student at Hooghly Engineering & Technology College who ships: hackathon builds (HUNCHFALL, KAVACH, Solhustle), SIH 2026 systems, and Kaizo — my video editing studio. I do research, ideas, pitch decks, and the build itself. My standard for demos: nothing simulated, presented as real.`

**Projects** (each gets a card on the home page + its own detail page with fields: overview, challenge, tech stack, links, next-project link):

1. **HUNCHFALL** — Autonomous Polymarket paper-trading agent. Paper-only — real money never touched. Live CLOB prices, typed decision model, deterministic policy gate, public audit trail. "Don't trust our AI. Grade it." Built with team dead Wallets; my role: backend + pitch. → https://github.com/ikio-nen/hunchfall
2. **KAVACH** — SIH 2026 (SIH26188). Fail-closed AI decision-assist for border document verification: "Officers decide; the AI assists." Deterministic ICAO/MRZ checks outrank AI guesses; every detector explains itself in plain language. Python + FastAPI, RapidOCR, OpenCV forensics. → https://github.com/ikio-nen/sih26188-kavach
3. **Solhustle** — Solana freelance escrow: post the job, lock the money, ship the work, get paid. Post → Fund → Deliver → Verify → Release, priced in dollars, settled in SOL. Live. → https://github.com/ikio-nen/Solhustle · live at https://solhustle.xyz
4. **Kaizo** — My video editing studio (est. 2024). Showreels, event aftermovies, edits that make demos look expensive. Brand colors: red, charcoal black, amber.

**Contact / footer:**
- GitHub: https://github.com/ikio-nen
- Email: `saswatahowladar@gmail.com` (as a `mailto:` link)
- Line: `Based near Bandel, West Bengal — open to hackathons, collabs, and freelance video work.`
- A simple contact block (email + GitHub; do NOT wire a real form backend).

## 5. Site map

- `index.html` — sticky brutalist nav (IKIO logo-text left; links: Work, About, Kaizo, Contact) → hero (portrait + headline + CTAs + mono labels like `// portfolio v1.0`) → `01 / SELECTED WORK` (4 project cards in a sharp grid; each card: index number, title, one-line description, tech tags, → detail page) → `02 / ABOUT` (bio + stage thumbnail + mono stat strip: `4 projects / 1 SIH system / 1 video studio`) → `03 / KAIZO` (brand card image + 4-video showreel grid, click-to-play) → `04 / CONTACT` (big `LET'S BUILD` headline, email link `saswatahowladar@gmail.com`, GitHub link, location line) → footer (© 2026 Ikio · "Built by hand, no templates were harmed").
- `projects/<slug>.html` — one detail page per project: big title, mono meta row (role / stack / year), overview, challenge, tech stack tags, link buttons, cover media (use Kaizo card / esp32 thumbs / showreel stills where fitting; pure-code projects get a typographic cover, not a fake screenshot), `← prev / next →` project navigation.
- `404.html` — brutalist custom 404 in the same language.

## 6. Honesty rules (non-negotiable)

- HUNCHFALL is a **paper-trading** project. Its page must carry the line `paper prediction · no trade placed` — never imply real money.
- Never invent metrics, users, revenue, or awards. If a fact isn't in section 4, don't add one — use the link instead.
- No lorem ipsum, no stock photos, no placeholder images. Every visual comes from the Drive folder or is pure CSS/type.
- Kaizo brand colors (red/charcoal/amber) appear in the Kaizo section; the rest of the site stays Ericode monochrome + the single red-orange accent.

## 7. Done criteria

- [ ] All pages render with zero console errors; responsive at 390px, 768px, 1440px.
- [ ] Every video is the provided web-ready file (720p, ≤10 MB), poster set, click-to-play. Do not re-encode.
- [ ] All 4 project detail pages exist with working prev/next nav.
- [ ] No external requests except Google Fonts.
- [ ] Build output in `./portfolio-ericode/` — do NOT push to any git remote; just report the folder path when done.
