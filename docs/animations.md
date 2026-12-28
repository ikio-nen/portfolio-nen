# Motion system
Easing: power3.out for entrances, power2.inOut for morphs. UI 0.25s, reveals 0.7s, stagger 0.05s.
## Preloader
Lime counter 0-100 tied to hero poster/video readiness, then a clip-path wipe into the hero.
Cap 2.5s, once per session, skip for reduced motion, never trap the page if loading fails.
## Scroll
- Hero frame morphs with clip-path (scrub).
- Portrait frame scales to full bleed (pin, desktop only).
- Coverflow: centre scale 1, sides 0.8 with rotateY; drag, swipe, arrows.
- Bento: tilt up to 6 degrees, pointer devices only.
- Art wall: horizontal scrub; native swipe on mobile.
- Nav hides on scroll down, returns on scroll up.
## Rules
Animate transform, opacity, clip-path. Use gsap.matchMedia. No scroll hijacking.
Use the owner's animation starter pack where it fits; do not stack two libraries for one job.
