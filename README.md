# Saswata Howladar — aka IKIO (Portfolio v2)

Dark obsidian (`#000000`) portfolio with **bone white (`#F5F5F0`) & antique gold (`#D4AF37`)** animated background art, **Ethiack-style interactive UX** (`console.log` telemetry rail, `[ ⌘K ]` command palette, hover-index work list, interactive pipeline rail), a custom **Japanese Katana + Cuban-link Rap Chains loader**, **GSAP motion**, and a full **Cloudflare D1 CMS at `/admin` (NO R2)**.

## Stack

- **Frontend:** Vite + React 19 + TypeScript + Tailwind CSS v4 + GSAP
- **Backend:** Cloudflare Worker (`worker/index.ts`) + Workers Static Assets (`./dist`)
- **Database:** Cloudflare D1 (`portfolio-db`, text/links/repo paths only — **no R2 bucket**)

## Verified Live Sites & Credits (`2026-12-27`)

- **MERLIN** (`https://merlin.745482.xyz`) — Made with Falacy Labs · `LIVE`
- **lumos.** (`https://lumos.745482.xyz`) — Made with Falacy Labs · `LIVE`
- **Jodiac Studio** (`https://jodiac.pages.dev`) — Ikio / Jodiac · `LIVE`
- **Arambh Health** (`https://arambh-health-application.vercel.app`) — Ikio × Team Nivox (SIH team) · `LIVE`
- **Solhustle** — Ikio × Team Mentalist · `In Progress` (`solhustle.xyz` returned `404`; Vercel preview auth-gated)
- **KAVACH (SIH26188)** — Ikio × Team Nivox (SIH team) · `In Progress`
- **HUNCHFALL** — Team dead Wallets · Ikio · `In Progress` (`paper prediction · no trade placed`)

See [docs/links-check.md](docs/links-check.md) for the HTTP verification log.

## Storage Limits & No-R2 Policy

- **D1 Free:** 500 MB per database (this portfolio's text data is < 1 MB).
- **Workers Static Assets Free:** 20,000 files per version, 25 MiB max per file.
- **No R2:** Images and videos live inside `public/assets/`. The `/admin` CMS stores `image_path` strings only and never fakes runtime uploads.

## Local Development

```powershell
npm install
npm run types
npm run db:migrate:local
npm run typecheck
npm run build
npx wrangler dev
```

To test `/admin` locally, add `ADMIN_TOKEN=your-local-secret` to `.dev.vars` (git-ignored).

## Database Backup & Deploy (Only When Approved)

```powershell
npm run db:export          # exports remote D1 to backup.sql
npm run db:migrate:remote  # applies migrations to remote D1
npm run deploy             # builds dist/ and deploys via Wrangler
```
