# Gallery Motion Implementation Report

**Reference Analysis:** [GALLERY_REFERENCE_MOTION_ANALYSIS.md](file:///D:/AR_MINAR_PREMIUM/docs/GALLERY_REFERENCE_MOTION_ANALYSIS.md)  
**Modified File:** [GallerySection.tsx](file:///D:/AR_MINAR_PREMIUM/src/components/sections/GallerySection.tsx)

---

## 1. Animation Technique Selected & Why

- **Staggered-Height Horizontal Filmstrip + Seamless GSAP Drift:** Matches the reference video's side-by-side vertical panels with alternating heights and time-of-day captions (`07:15`–`00:15`), gliding continuously right-to-left (`xPercent: -50`, `46s` linear loop) without trapping the visitor in another pinned section.
- **Scroll-Linked Counter-Parallax:** Odd and even panels translate subtly in opposite vertical directions (`-26px` / `+22px`) via GSAP `ScrollTrigger` (`scrub: true`) as the user scrolls past.
- **Interactive Controls:** Drift pauses cleanly on hover and whenever the Lightbox modal is open; all 6 existing `GALLERY_ITEMS` photos and keyboard-accessible Lightbox (`Escape`, `ArrowLeft`, `ArrowRight`) remain intact.

## 2. Desktop & Mobile Behaviour

- **Desktop (`1920×1080`, `1440×900`, `1280×800`):** Full-bleed continuous horizontal filmstrip with staggered vertical offsets and `0` horizontal page overflow.
- **Mobile (`390×844`):** Touch-snap horizontal rail (`overflow-x-auto snap-x snap-mandatory`) with `0` horizontal page overflow.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Continuous drift and parallax are disabled (`driftStopped: true`).

## 3. Verification Results

- `npm run lint` (`eslint`): **Passed** (0 errors, 0 warnings).
- `npm run build` (`next build`): **Passed** cleanly with exit code `0`.
- **Playwright Verification:** `heroUnchanged: true`, `horizontalDriftActive: true`, `lightboxOpened: true`, `driftStopped: true`, `overflowX: false` across all viewports, `0` console/page errors.
- **Artifacts:** Screenshots and WebM recording saved under `D:\AR_MINAR_PREMIUM\.data\gallery-shots\`.

## 4. Remaining Limitations
- `C:` drive had low free space (`~19 MB`), so verification screenshots and the WebM recording were saved to `D:\AR_MINAR_PREMIUM\.data\gallery-shots\` (gitignored).
