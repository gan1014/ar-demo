# Reference Video Analysis — AR Minar Family Restaurant

**Source Analyzed:** `C:\Users\Ganesh\Videos\Screen Recordings\Screen Recording 2026-12-23 101628.mp4`  
**Specs:** `1918 × 1024`, `30 fps`, duration `52.59 s` (inspected via extracted intro frames at `3 fps` and full-timeline frames at `0.5 fps`).

---

## 1. Visual Design Language

The reference demonstrates a dark, editorial, fine-dining aesthetic built around dramatic chiaroscuro food photography, architectural hairline grids, and high-contrast serif typography. Rather than using boxed cards, shadows, or gradients, depth is achieved through warm ambient spotlights on deep obsidian surfaces, arch-shaped image masks, and generous negative space.

## 2. Colour Palette

| Role | Hex / Value | Usage |
|---|---|---|
| Primary Background | `#0C0908` | Page canvas, preloader, hero backdrop |
| Elevated Surface | `#15100D` | Signup/reserve panel, subtle section contrast |
| Warm Ambient Glow | `rgba(120, 68, 36, 0.22)` | Radial spotlight behind hero pedestal |
| Primary Ink | `#F4EEE5` | Headings, primary body copy, active nav |
| Italic / Accent Ink | `#E6A87C` | Italicized serif emphasis words, arch stroke, active dots |
| Muted Ink | `#9A8E82` | Micro-labels, metadata, descriptions |
| Hairline Borders | `rgba(244, 238, 229, 0.12)` | Vertical background grid lines, horizontal dividers, pill borders |
| Light Pill Surface | `#F4EEE5` (ink `#0C0908`) | Primary high-contrast pill CTAs |

## 3. Typography

- **Display Serif:** High-contrast editorial serif (*Cormorant Garamond* / *Instrument Serif*), mixing upright regular (`400`) with expressive italic (`400 italic`) in `#E6A87C` for emotional anchor words.
- **Outline Numerals:** Large thin-stroke serif numerals (`01`–`04`) in the pinned craft sequence.
- **UI & Micro-Labels:** Clean geometric sans-serif (*Plus Jakarta Sans*), set at `11px–12px`, uppercase, `letter-spacing: 0.14em` for navigation, section indices `(01)`, and metadata.

## 4. Initial Viewport & Opening Sequence (`0s – 5s`)

1. **Preloader (`0s – 3.2s`):**
   - Fullscreen `#0C0908` canvas with top-left italic brand mark and top-right category tag.
   - Center: a `1px` `#E6A87C` **arch outline** draws itself smoothly around a central dot.
   - Bottom-left: culinary process words cycle in italic serif (*Soaking → Layering → Simmering → Serving*).
   - Bottom-right: oversized serif counter increments `001 → 100`.
2. **Transition into Hero (`3.2s – 4.5s`):**
   - Preloader curtain lifts/fades smoothly into the hero without layout shift.
   - Dark stone pedestal with warm radial glow settles first; hero dish (biryani platter) scales and rises smoothly into frame alongside floating aromatic garnishes (mint, spices, tomatoes).
   - Restaurant title / hero headline reveals **letter-by-letter / word-by-word** from the first letter, followed by the top navigation bar and left-side intro copy.
   - Includes a **Skip Intro** control, `prefers-reduced-motion` bypass, and session-aware replay.

## 5. Scroll Behaviour & Section Transitions

- **Smooth Scroll:** Lenis smooth scrolling synchronized with GSAP `ScrollTrigger`.
- **Pinned & Scrubbed Sections:**
  1. **Manifesto (`(02)`):** Large centered editorial quote where lines/words unblur and brighten from `0.18` opacity to `1.0` as the user scrolls, paired with a rotating circular seal.
  2. **Craft Sequence (`01/04 – 04/04`):** Pinned split-screen where left-side outline numerals and copy step through 4 stages while the right-side **arch-masked** photograph cross-transitions.
  3. **Horizontal Signature Showcase (`(04)`):** Pinned horizontal-scroll track with an intro column, vertical hairline-divided dish columns (`N° 01` + `₹` price + circular plated dish + serif title + description), and closing CTA column.
  4. **Arch-to-Full-Bleed Room Reveal (`(05)`):** Centered arch-masked dining room photograph expands on scroll while split headline text (`More than` / `just dining.`) parts outward.
  5. **In Numbers / Highlights (`(06)`):** Arch-masked detail photo on left; 2×2 hairline-bordered highlight grid on right.
  6. **Gallery & Moments (`(07)`):** 3-column editorial photo showcase expanding into an interactive lightbox gallery.
  7. **Centerpiece Marquee:** Floating dish over pedestal with giant outlined horizontal marquee text behind it.
  8. **Location & Email Signup:** Two-column split with verified Pallikaranai address/hours on left and dark-bordered signup form on right.
  9. **FAQ Accordion:** Minimal hairline rows with rotating `+` icon.
  10. **Footer:** Top CTA row, 4-column metadata grid, massive full-width italic wordmark (`AR Minar`), and bottom legal bar.

## 6. Mobile Adaptation

- Disable custom cursor and horizontal pinning on `< 1024px` viewports; convert horizontal dish track into a touch-friendly horizontal snap/scroll rail or clean stacked showcase.
- Scale display typography fluidly using `clamp()`, preserve `44×44px` minimum touch targets, and reduce parallax travel distance on mobile to prevent overflow or jank.
