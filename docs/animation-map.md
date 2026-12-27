# Animation Map — `annnimate-starter-pack`

Source pack verified locally at: `F:\jodiac portfolio\annnimate-starter-pack\annnimate-starter-pack` (21 free GSAP components).

Mapped strictly against **`DESIGN-GUIDE.md`** motion rules (`transform` & `opacity` only, no scroll hijacking, no endless floating, `prefers-reduced-motion` shows final state immediately, pack components used before writing custom motion).

## Assigned to `ikionen.pages.dev` Slots

| Slot (`DESIGN-GUIDE.md`) | Starter Pack Component | Needs | How It Is Used |
| --- | --- | --- | --- |
| **Hero entrance** (<900ms, showpiece) | `text-reveal` | `gsap`, `ScrollTrigger`, `SplitText` | Two-line Bebas Neue hero name (`paper`, then `rose`) reveals cleanly from line masks in under 900ms. |
| **Section titles** (short reveal once) | `dual-scramble` | `gsap`, `ScrambleTextPlugin`, `ScrollTrigger` | Crisp one-shot haldi → paper/ink scramble settle on section headings (`Work`, `Videos`, `Hackathons`, `GitHub`, `Contact`). |
| **Sticky header compaction** | `floating-navbar` | `gsap`, `ScrollTrigger`, `CustomEase` | Solid ink sticky bar stays clean and compact on scroll; no blur/glow gimmicks. |
| **Work / GitHub index interaction** | `hover-index` | `gsap`, `CustomEase` | Pointer-driven lift + preview reveal across the GitHub repos row list (`lift 4px` / directional highlight). |
| **Video grid entrance** (batch reveal once, stagger `0.06s`) | `image-fly-in` *(batch pattern / ScrollTrigger)* — *simple `opacity` + `y` batch* | `gsap`, `ScrollTrigger` | Reveals each stamp-framed video row once with `0.06s` stagger; zero movement after settle. |
| **Video tap-to-play / expand** | `feature-dialog` | `gsap`, `CustomEase` | Optional scale/fade expand dialog with Escape & focus trap when opening a reel; inline tap-to-play swaps poster to `<video controls preload="none" playsinline>` cleanly. |
| **Section rule divider** (subtle interactive touch) | `elastic-divider` | `gsap` | Optional 1px hairline between major ink/paper section rhythm transitions — static unless swept by pointer. |
| **Mobile navigation** | `multi-level-drawer-menu` | `gsap` | Accessible slide drawer for phone nav (`Work`, `Videos`, `Contact`) with Escape & focus handling. |
| **Tech / Skills strip (Hackathons / About)** | `magnetic-tag-cloud` | `gsap`, `Draggable`, `CustomEase` | Already adapted in `src/components/annnimate/MagneticTagCloud.tsx` (optional keep; static under reduced motion). |

## Not Used (Preserved from Pack for Future Pages)

| Component | Reason Omitted on Landing Page |
| --- | --- |
| `accordion` | No FAQ accordion specified in `DESIGN-GUIDE.md`. |
| `ascii-overlay` | Requires `three.js` and conflicts with crisp supplied-art rule ("one artwork per section"). |
| `curtain-slider` | Full-bleed slider conflicts with uniform stamp-frame video grid rule. |
| `diagonal-gallery` | Diagonal layout conflicts with strict CSS Grid row alignment rule. |
| `echo-headline` | Heavy scroll-linked 3D slab conflicts with restrained motion budget. |
| `gooey-preloader` | Not requested in `DESIGN-GUIDE.md`; hero must appear cleanly under 900ms. |
| `pricing` | Not a SaaS pricing page. |
| `process-rail` | Heavy scroll-drawn path; optional inside project detail pages only. |
| `rotating-words` | Avoids endless hero motion. |
| `scale-slider` | Horizontal thrown strip breaks row-aligned video grid rule. |
| `split-flap-board` | Optional mechanical accent for Devfolio numbers if approved. |
| `stacking-cards` | Pinned scroll hijacking conflicts with `DESIGN-GUIDE.md` ("no scroll hijacking"). |
