# Playtest report & fixes — `https://ikionen.pages.dev/`

Playtest date: **2026-12-27** · Source repo: `F:\portfolio nen\portfolio-nen` (base commit `6a45888`)
Status: fixes are **in the working tree only** — nothing was committed, pushed or deployed.

## 0. Scope & method

- Live site loaded in headless Chromium (Playwright 1.62) at desktop `1440×900` and mobile `390×844` (touch emulation).
- Page loads were read-only. The contact form was tested with a mocked `/api/contact` route so no real rows were written to D1.
- Checked: home sections, nav (desktop floating navbar + mobile drawer), command palette (Cmd/Ctrl+K), work grid, all 10 project slugs, `/projects/nope`, unknown routes, `/admin`, FAQ accordion, Collab Scopes pricing, videos (curtain slider, scale slider, quick chips, inline play, theater modal, Escape), contact form validation, footer links and all bootstrap external URLs.
- After the fixes, the production build was served locally (`vite preview`, API responses mocked from the live `/api/bootstrap` snapshot) and the changed behaviour was re-tested at both viewports.

Legend: **Fixed** = changed in this repo and re-tested locally · **Action** = needs Cloudflare/D1/deploy · **Idea** = not implemented, sample code below.

---

## 1. What was broken and what changed

| # | Area | Before (observed) | After (verified locally) | Files |
| --- | --- | --- | --- | --- |
| 1 | **Fonts – console spam** | Every page load: `Failed to decode downloaded font: /fonts/Switzer-Variable.woff2` + `OTS parsing error` repeated. 20 pack CSS files declared `@font-face` for `'Switzer'` and `'Geist Serif'` pointing at `/fonts/*`, which does not exist in `public/`. The SPA fallback answered those requests with `index.html` (`200 text/html`), so the browser tried to parse HTML as a font. | Removed the broken `@font-face` blocks and mapped the families to the site fonts (`Switzer → Mukta`, `Geist Serif → Bebas Neue`). Local build: **0 font warnings/errors** (only GPU perf notices from Three.js remained). | `src/components/annnimate/*/*.css` (20 files) |
| 2 | **Home has no `<h1>`** | `h1count: 0`. The name was two `<div>`s with `TextReveal`. | `TextReveal` accepts an `as` prop (renders a `<span>` inside, valid inside headings) and the hero name is an `<h1>` with `SASWATA HOWLADAR`. Local: `h1count: 1`. | `src/pages/HomePage.tsx`, `src/components/annnimate/text-reveal/text-reveal.jsx`, `annnimate.d.ts` |
| 3 | **Command palette section links dead** | 6 of 8 "Sections" pointed to ids that do not exist (`/#origin`, `/#pipeline`, `/#devfolio`, `/#kaizo`, `/#wall`, `/#sound`). Clicking "03 / System Pipeline" closed the palette and left `scrollY = 0`, hash empty. | Targets now match the real section ids (`#hero`, `#work`, `#videos`, `#hackathons`, `#github`, `#art`, `#collab`, `#contact`), labels updated, and `go()` navigates to `/#id` then scrolls. Local: palette closes and lands on `#videos` (top 64px), `#github`, `#hero`, `#contact`. | `src/components/site/CommandPalette.tsx` |
| 4 | **Pricing copy, SR text, dead CTAs** | Visible `EST 1 days` on Hackathon; screen-reader text `EST 2 est. days (sprint)` while the `EST` prefix was also read separately (duplicate "EST") and the rolling digits were not hidden; `EST 0 1 2 … 9 days days` present in the DOM text; **Request Reel / Start a Build / Team Up were `<button>`s with no handler** (dead). | Unit is now pluralised per plan and per period (`1 day` / `3 days` both faces of the roll); SR sentence is `EST 2 days (sprint)` / `EST 3 days (full scope)`; currency + digit reels are `aria-hidden`; CTA renders as an `<a class="prc_cta" href="mailto:…?subject=…">` when `plan.ctaHref` is set (all three plans pass a prefilled mailto). Local toggle test: `aria-checked=true`, chip "Full Scope", SR `EST 5/10/3 days (full scope)`, Hackathon period roll `day → days`, CTA 306×48 flex anchor. | `src/components/annnimate/pricing/pricing.jsx`, `src/pages/HomePage.tsx`, `src/styles/globals.css`, `annnimate.d.ts` |
| 5 | **Wrong project covers** | Solhustle, KAVACH, HUNCHFALL, Jodiac Outreach v2 and AutoShorts (all `In Progress`) used unrelated Indian stamp / poster art from `/assets/art/…` as their cover in the Work grid, the GitHub hover list and as a giant letterboxed cover on their detail pages — while the section note says "Real screenshots for verified live sites only". | Added 5 branded concept-cover SVGs under `public/assets/projects/` and `src/lib/covers.ts` (`projectCover()`). A project shows its concept cover only while the CMS `image_path` is empty or still points into `/assets/art/`; a real CMS screenshot always wins. Applied in the Work grid, GitHub rows and ProjectDetailPage. Local: all 9 covers load, `/projects/solhustle` shows `SOLHUSTLE` concept cover, `/projects/kaizo` keeps its real card. | `public/assets/projects/*.svg` (new), `src/lib/covers.ts` (new), `HomePage.tsx`, `ProjectDetailPage.tsx` |
| 6 | **Floating "Menu" button on desktop + low-contrast drawer** | Red `Menu ☰` toggle (`position:fixed; bottom:18px; right:18px`) sat on top of content on every desktop page next to the normal top navbar. In desktop tests the drawer's second-level panel never became visible after clicking a primary item. Drawer labels used `--mldm-grey: #9a9a96` on `#EFE6D2` paper (≈ 2.4:1 contrast). | Toggle is hidden at `≥768px` (desktop keeps the floating navbar; the drawer is now the phone menu as intended). Drawer panel gets `--mldm-grey: #514b42` (≈ 6:1 on paper). Local: desktop `display: none`; mobile toggle still opens the drawer. | `src/styles/globals.css` |
| 7 | **Drawer dead links + misleading sub-links** | `href="#"` on "Explore all" (both panels) and on both cards ("MERLIN — Falacy Labs", "Devfolio · Top 9%"). Tapping "Work → MERLIN" on mobile only scrolled to `#work`. | Drawer now accepts `{ label, href }` sublist items; "Work" sublinks are real project URLs (`/projects/merlin`, `/lumos`, `/jodiac`, `/arambh-health`, `/solhustle`, `/kavach`); cards link to `/projects/merlin` and `/#hackathons`; both "Explore all" links go to `/#work`; every click closes the menu. Local mobile test: panel 2 renders six 44px anchors; tapping MERLIN navigates to `/projects/merlin` (`h1 = MERLIN`) and the drawer closes. | `src/components/annnimate/multi-level-drawer-menu/multi-level-drawer-menu.jsx`, `src/components/site/Header.tsx`, `annnimate.d.ts` |
| 8 | **Navbar logo `href="#"`** | Logo link jumped to the top with a dangling `#` hash. | `FloatingNavbar` has `logoHref` (default `/`); Header passes `/`. Local: `href="/"`. | `floating-navbar.jsx`, `Header.tsx`, `annnimate.d.ts` |
| 9 | **Fake links on the tag cloud** | The 13 Magnetic Tag Cloud tags rendered as `<a href="#">` (no jump because the pack prevents default, but they are announced as links and look clickable). | Tags without `href` render as `<span class="mtc_tag">`; tags with a real `href` still render as links. Local: `a[href="#"]` count on home = 0. | `magnetic-tag-cloud/magnetic-tag-cloud.jsx` |
| 10 | **Contact email accepted then rejected by server** | `not-an-email` passed client checks and only failed after the network round-trip (server regex). | Client applies the same rule as the Worker before `fetch`. Local: invalid email → message "Enter a valid email address, for example you@domain.com." with **0** `/api/contact` requests; valid email sends exactly one POST with trimmed fields. | `src/components/site/ContactConsole.tsx` |
| 11 | **`/admin` leaked internal setup command** | Public sign-in screen said `ADMIN_TOKEN is not set. Run npx wrangler secret put ADMIN_TOKEN`. | Message is now visitor-safe ("CMS sign-in is not configured yet. The site owner must set the `ADMIN_TOKEN` secret and redeploy."). The real fix is still Action §2.1. | `src/pages/AdminPage.tsx` |
| 12 | **Small tap targets in the mobile drawer** | Primary rows were 27px tall and footer links 23px tall. | On `≤767px`, primary/sub links and Explore/footer links are at least 44px tall. Local mobile: primary 44px, all links 44px. | `src/styles/globals.css` |

### Checked and confirmed working (no change needed)

- Work grid: 10 published projects, cards reveal on scroll (`ScrollTrigger.batch`), no broken images (124 images on home before; 0 broken), raw view count live.
- All 10 project detail pages render (`/projects/<slug>`), Previous/Next navigation and "Back to work index" (`/#work`) work; `/projects/nope` shows "Missing project."; unknown routes show the custom 404 page.
- Videos: inline "Play …" on a stamp card mounts `<video controls preload="none" playsinline>` and shows one close button; only one clip plays at a time; "Play “Showreel 0X”" opens the theater modal with title, video, close button and Escape close; Curtain slider arrows change the active slide; all 8 media items are shown (`Showing 8 videos`, no "Show more" because there is no 9th item).
- FAQ: 4 accordion buttons toggle (`aria-expanded`, answer height 133px).
- Command palette project search works (typing `merlin` filters to MERLIN, clicking goes to `/projects/merlin`).
- Footer links (GitHub, Source, Email, `/admin CMS`) and "↑ Top" work. All bootstrap links return HTTP 200: `merlin.745482.xyz`, `lumos.745482.322.xyz` was a typo in my notes — the real `lumos.745482.xyz`, `jodiac.pages.dev`, `arambh-health-application.vercel.app`, and repos `Arambh-Health-application`, `Solhustle`, `webapp-solhustle`, `buiness_jodiac`, `jodiac_portfolio`, `kaizo`, `lumos`, `n8n-cloud-video`. (`github.com/ikio-nen/hunchfall` and `…/sih26188-kavach` return 404 but are **not** linked from the site.)
- Mobile `390px`: no horizontal overflow (`scrollWidth == innerWidth == 390`), all sections present, all 10 work cards visible.
- Contact form empty-submit shows the inline validation error and sends nothing.

---

## 2. Actions for the site owner (cannot be done from source alone)

### 2.1 Set `ADMIN_TOKEN` for the live CMS

`/admin` on `ikionen.pages.dev` returns "ADMIN_TOKEN is not set" and `/api/admin/login` answers `503`. The Pages project (`ikionen`) is missing the secret.

- Cloudflare dashboard → **Workers & Pages → ikionen → Settings → Variables and Secrets → Add → Secret** → name `ADMIN_TOKEN`, value = a long random string. Then redeploy.
- Or with Wrangler (Pages project):

```powershell
# from F:\portfolio nen\portfolio-nen
npx wrangler pages secret put ADMIN_TOKEN --project-name ikionen
npm run build
npx wrangler pages deploy dist --project-name ikionen
```

Check afterwards: `https://ikionen.pages.dev/api/admin/session` should return `"configured": true` (it returns 200 JSON, no secret shown).

### 2.2 Deploy the fixes in this repo

The changes are uncommitted in `F:\portfolio nen\portfolio-nen` (`git status` shows the modified files; `npm run typecheck` and `npm run build` pass). Deploy with your normal flow (Git push that triggers Pages, or `npx wrangler pages deploy dist --project-name ikionen` after `npm run build`).

### 2.3 Clean the D1 `image_path` rows (recommended, optional after fix #5)

The UI no longer shows the wrong art while these rows point to `/assets/art/…`, but the database itself should be corrected before you edit projects through the CMS. Back up first (`npm run db:export`) and run against remote, or edit each project in `/admin` after §2.1:

```sql
-- migrations/0003_fix_in_progress_covers.sql (documentation; not applied)
UPDATE projects SET image_path = '/assets/projects/solhustle.svg'       WHERE slug = 'solhustle';
UPDATE projects SET image_path = '/assets/projects/kavach.svg'          WHERE slug = 'kavach';
UPDATE projects SET image_path = '/assets/projects/hunchfall.svg'       WHERE slug = 'hunchfall';
UPDATE projects SET image_path = '/assets/projects/jodiac-outreach.svg' WHERE slug = 'jodiac-outreach';
UPDATE projects SET image_path = '/assets/projects/autoshorts.svg'      WHERE slug = 'autoshorts';
```

```powershell
npx wrangler d1 execute portfolio-db --remote --file=migrations/0003_fix_in_progress_covers.sql
```

Once a row no longer starts with `/assets/art/`, `projectCover()` uses the database value as-is, so you can replace any concept cover with a real screenshot later without touching code.

---

## 3. Ideas to make it better (with samples)

### 3.1 High impact

**A. Per-page SEO + social cards.** `index.html` has a title/description only: no canonical, Open Graph, Twitter card, JSON-LD, and every `/projects/*` page keeps the home title (verified: title stays `Saswata Howladar — aka IKIO` on `/projects/solhustle`).

```tsx
// src/lib/usePageMeta.ts
import { useEffect } from "react";

export function usePageMeta(title: string, description: string, url?: string) {
  useEffect(() => {
    document.title = title;
    const set = (selector: string, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr.startsWith("og:") || attr.startsWith("twitter:") ? "property" : "name", attr);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };
    set('meta[name="description"]', "description", description);
    set('meta[property="og:title"]', "og:title", title);
    set('meta[property="og:description"]', "og:description", description);
    set('meta[property="og:type"]', "og:type", "website");
    if (url) set('meta[property="og:url"]', "og:url", url);
    return () => { /* optional: restore defaults */ };
  }, [title, description, url]);
}
```

```tsx
// ProjectDetailPage.tsx (after `project` is found)
usePageMeta(
  `${project.title} — Saswata Howladar (IKIO)`,
  project.summary,
  `https://ikionen.pages.dev/projects/${project.slug}`
);
```

Also add to `index.html`:

```html
<link rel="canonical" href="https://ikionen.pages.dev/" />
<meta property="og:site_name" content="Saswata Howladar — aka IKIO" />
<meta property="og:image" content="https://ikionen.pages.dev/assets/sites/merlin.png" />
<meta name="twitter:card" content="summary_large_image" />
```

**B. Image and JavaScript weight.** `public/assets` is **81 MB**. `hero.jpg` alone is **4.3 MB** and is used as the hero background; `jodiac.png` 1.3 MB, `kaizo-card.png` 896 KB, `site-waves-bwgold.jpg` 963 KB. The `three` chunk is 529 KB (used only for the decorative hero ASCII overlay) and the main bundle 648 KB. The hero art is the LCP element on phones.

```powershell
# Convert the hero and big PNGs to WebP (keep originals in git history)
npx --yes sharp-cli -i public/assets/hero.jpg -o public/assets/hero.webp webp --quality 78 --effort 5
npx --yes sharp-cli -i public/assets/sites/jodiac.png -o public/assets/sites/jodiac.webp webp --quality 80
```

```html
<!-- index.html -->
<link rel="preload" as="image" href="/assets/hero.webp" fetchpriority="high" />
```

```tsx
// HomePage.tsx — never ship Three.js to phones or reduced-motion users
import { lazy, Suspense } from "react";
const AsciiOverlay = lazy(() => import("@/components/annnimate/ascii-overlay/ascii-overlay"));
const showAscii = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.innerWidth >= 1024;
// …
{showAscii && (
  <Suspense fallback={null}>
    <AsciiOverlay image={HERO_DRAGON} cellSize={24} opacity={0.4} scroll whitening={0.18} threshLow={0.5} threshHigh={0.86} />
  </Suspense>
)}
```

Add `loading="lazy" decoding="async"` to Work-grid and art-wall images (keep the hero eager), and explicit `width`/`height` to stop layout shift.

**C. Long smooth-scroll jumps are slow.** The page is ~28 000 px tall. "↑ Top" from the footer was still at `y = 4875` 1.8 s after the click, and some palette jumps were still in flight at 1.7 s. Use instant jumps for long distances:

```ts
export function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const far = Math.abs(el.getBoundingClientRect().top) > window.innerHeight * 2;
  el.scrollIntoView({ behavior: far ? "auto" : "smooth", block: "start" });
}
```

Use it in `ScrollManager` and the palette's `go()`; for "↑ Top" use `window.scrollTo({ top: 0, behavior: "auto" })` when `scrollY > 2 * innerHeight`.

**D. Video files.** Eight MP4s are 8–9.5 MB each (3.4–9.5 MB; ~60 MB total). They stream on demand (`preload="none"`), but phones will buffer. Re-encode with fast-start:

```powershell
ffmpeg -i showreel-1.mp4 -c:v libx264 -crf 27 -preset slow -movflags +faststart -c:a aac -b:a 128k showreel-1.webm.mp4
```

### 3.2 Accessibility & interaction

**E. Keyboard access for the palette.** It opens with Ctrl/⌘K and closes with Escape, but list items are mouse-only (`button`s with no arrow-key handling) and focus stays on the input.

```tsx
const [active, setActive] = useState(0);
const items = [...filteredProjects.map(p => `/projects/${p.slug}`), ...filteredSections.map(s => s.href), "/admin"];
// on the dialog:
onKeyDown={(e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); setActive(i => Math.min(i + 1, items.length - 1)); }
  if (e.key === "ArrowUp")   { e.preventDefault(); setActive(i => Math.max(i - 1, 0)); }
  if (e.key === "Enter" && items[active]) go(items[active]);
}}
```
Add `role="combobox" aria-expanded="true" aria-controls="palette-list"` on the input, `role="listbox"` / `role="option" aria-selected` on the rows, and a visible `data-active` highlight. Also consider a small "⌘K" button in the footer — the shortcut is currently undiscoverable on touch.

**F. Dialogs: remove the closed drawer's `role="dialog"`, trap focus, and return focus.** `#mldm_overlay` is always in the DOM with `role="dialog" aria-modal="true"` (hidden via `aria-hidden` + `inert`); the palette and video modal add two more `role="dialog"`s. Scope `role`/`aria-modal` to the open state and store the opener to restore focus on close:

```tsx
// CommandPalette.tsx
const openerRef = useRef<HTMLElement | null>(null);
useEffect(() => {
  if (!open) return;
  openerRef.current = document.activeElement as HTMLElement | null;
  return () => openerRef.current?.focus();
}, [open]);
```

**G. Skip link + focus-visible.** Add at the top of `Shell` in `App.tsx`:

```tsx
<a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-[#E8AD2F] focus:text-[#0E0C0B] focus:px-4 focus:py-2">
  Skip to work
</a>
```
Also give the mobile drawer's toggle button a larger hit area (currently 107×40) and keep it off content with `padding-bottom: env(safe-area-inset-bottom)`.

**H. Button/CTA consistency.** Pricing CTAs now open the user's mail client. If you prefer keeping people on-site, link to the contact form with a prefilled topic (`ContactConsole` can read `?topic=` via `useSearchParams` and call `setTopic`), and keep mailto as a secondary link.

**I. Content polish.**
- Pricing toggle labels "Sprint / Full Scope" show estimates 2/4/1 days vs 5/10/3 days — "Sprint" for a 1–2 day hackathon ask reads slightly odd; consider "Quick pass" / "Full scope" (or ranges like "1–2 days").
- FAQ answer #2 says "Four builds return verified HTTP 200"; `docs/links-check.md` still lists only the original 4-row table — add the GitHub repo URLs you now link (all checked 200) and note that `hunchfall`/`sih26188-kavach` are intentionally unlinked (404).
- Add `loading="lazy"` to the 20+ art-wall images in `FLY_IN_IMAGES` / `ART_DIAGONAL`.

### 3.3 Robustness & ops

**J. Regression check for anchors and palette targets.** One small Playwright check prevents broken section links from returning:

```ts
// tests/smoke.spec.ts
import { test, expect } from "@playwright/test";
test("palette sections scroll to real ids", async ({ page }) => {
  await page.goto("/");
  for (const id of ["hero", "work", "videos", "hackathons", "github", "art", "collab", "contact"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await page.keyboard.press("Control+k");
  expect(await page.locator("a[href='#']").count()).toBe(0);
});
```

**K. Security headers & caching (`public/_headers`).** Pages serves static assets through Cloudflare; add long-cache for hashed bundles and basic headers:

```text
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/index.html
  Cache-Control: no-cache
/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
```

**L. Admin hardening.** `/api/admin/login` has no rate limit. Add a small in-memory/DB throttle per IP (e.g. 5 attempts / 5 min) or a Cloudflare WAF rate-limit rule on `/api/admin/login`. `/admin` is linked in the public footer — fine to keep, but it is indexable; add `<meta name="robots" content="noindex">` on `/admin` or a `Disallow: /admin` in `public/robots.txt`.

**M. Contact form spam.** The form writes straight to D1. If bots find `/api/contact`, add a honeypot field + minimum time-on-form check, or Cloudflare Turnstile (already on Cloudflare). Keep server-side length limits (already present: name ≤ 100, email ≤ 160, message ≤ 2000).

---

## 4. Evidence: before → after (local build, mocked API)

| Check | Before (live) | After (local preview) |
| --- | --- | --- |
| Home `<h1>` | 0 | 1 (`SASWATA HOWLADAR`) |
| Font console warnings on home | repeated `Switzer-Variable.woff2` + OTS errors | none (only 4 WebGL GPU perf notices) |
| Broken images on home | 0 / 124 | 0 (KAVACH SVG fixed after an XML `&lt;` escape) |
| Work-grid covers for in-progress projects | `/assets/art/indian-artworks/…` | `/assets/projects/{solhustle,kavach,hunchfall,jodiac-outreach,autoshorts}.svg`, all loaded |
| Detail `/projects/solhustle` | stamp art, giant black letterbox | concept cover, `h1 = Solhustle`, single `<h1>` |
| Palette section click ("03 / System Pipeline" → "03 / Kaizo Reels") | palette closes, `scrollY = 0`, no hash | `/#videos` → `#videos` top = 64px; `#github`, `#hero`, `#contact` all resolve |
| Pricing sprint text | `EST 1 days`, SR `EST 2 est. days (sprint)`, digits in DOM | SR `EST 1 day (sprint)` / `EST 2 days (sprint)` …; roll faces `day` + `days` |
| Pricing CTA elements | 3 `<button>` with no handler | 3 `<a class="prc_cta" href="mailto:…?subject=…">` (306×48, paper bg) |
| Desktop floating Menu toggle | visible bottom-right on every page | `display: none` (mobile only) |
| Mobile drawer open | labels grey `#9a9a96`; Explore/cards `href="#"`; MERLIN sublink only scrolled to `#work` | labels `#514b42`; Explore `/ #work`, cards `/projects/merlin` + `/#hackathons`, sublinks `/projects/<slug>`, all 44px; tap MERLIN → `/projects/merlin`, drawer closed |
| Footer logo `href` | `#` | `/` |
| `a[href="#"]` on home | 13 (tag cloud) + 1 (logo) + drawer links | 0 |
| Contact invalid email `not-an-email` | sent to server, server replied `400 Enter a valid email address.` | client message, 0 requests |
| Contact valid email | (not sent live) | 1 POST `/api/contact` with `{"name":"Test User","email":"test@example.com","topic":"general","message":"hello there"}` (mocked 400 response shown in status, as expected) |

Not verified: behaviour on the deployed live site (nothing was deployed), a real D1 write from the contact form, admin login with a real token (no secret exists locally or remotely yet), real iOS/Android hardware (touch was emulated), Firefox/Safari.

## 5. Local commands

```powershell
cd "F:\portfolio nen\portfolio-nen"
npm run typecheck        # tsc app + worker: passes
npm run build            # vite build: passes (chunk-size warning for three 529 kB / index 648 kB)
npx vite preview --port 4173 --host 127.0.0.1   # static check; /api needs the worker or mocks
# or full worker + local D1:
npm run db:migrate:local
npm run dev:worker       # build then wrangler dev on 127.0.0.1:8787
```

To see the CMS locally, add `ADMIN_TOKEN=local-dev-secret` to `.dev.vars` (git-ignored) and sign in at `http://127.0.0.1:8787/admin`.

## 6. Files changed in this pass

- `src/components/annnimate/*/*.css` — removed broken `@font-face` blocks, mapped families to Mukta / Bebas Neue (20 files)
- `src/components/annnimate/text-reveal/text-reveal.jsx` — `as` prop, `<span>` inner
- `src/components/annnimate/pricing/pricing.jsx` — plural units, SR sentence, CTA anchor
- `src/components/annnimate/multi-level-drawer-menu/multi-level-drawer-menu.jsx` — real hrefs, `{label, href}` sublinks, close on click
- `src/components/annnimate/magnetic-tag-cloud/magnetic-tag-cloud.jsx` — span when no href
- `src/components/annnimate/floating-navbar/floating-navbar.jsx` — `logoHref`
- `src/components/annnimate/annnimate.d.ts` — prop types for the above
- `src/components/site/CommandPalette.tsx` — real section ids + hash navigation
- `src/components/site/Header.tsx` — project hrefs, card hrefs, `logoHref="/"`
- `src/components/site/ContactConsole.tsx` — client email check
- `src/pages/HomePage.tsx` — `<h1>`, cover helper, CTA hrefs
- `src/pages/ProjectDetailPage.tsx` — cover helper
- `src/pages/AdminPage.tsx` — visitor-safe unconfigured message
- `src/lib/covers.ts` — new: concept-cover map + `projectCover()`
- `public/assets/projects/*.svg` — new: 5 concept covers
- `src/styles/globals.css` — drawer mobile-only toggle, contrast var, 44px targets, CTA anchor layout
- `docs/PLAYTEST-FIXES.md` — this file
