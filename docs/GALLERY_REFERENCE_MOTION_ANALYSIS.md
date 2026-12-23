# Gallery Reference Motion Analysis

**Reference Video:** Uploaded 11-second handheld recording of a minimalist restaurant webpage (`00:00`–`00:11`).

---

## 1. Visual & Motion Observations

1. **Header Composition:**
   - Top-left: Large, bold display headline across two lines.
   - Top-right: Concise editorial subtext aligned to the right side of the header (*"Left to right, open to close..."*).
2. **Staggered-Height Horizontal Filmstrip:**
   - Five vertical rectangular photo panels sit side by side across the full width of the viewport.
   - Panels alternate in height and vertical offset (e.g., Panel 3 rises taller toward the header while Panel 2 and Panel 4 sit slightly lower), creating an editorial rhythm rather than a rigid uniform grid.
   - Each frame carries a subtle timestamp and short title left-aligned directly below the image (`07:20 First pour`, `09:10 Table nine`, `10:45 Second breakfast`, `12:30 Still breakfast`).
3. **Motion Behaviour:**
   - Across the 11-second clip (`00:00` → `00:11`), the horizontal strip glides slowly and continuously from right to left at a calm, unhurried pace—allowing each photograph to feel alive without abrupt cuts, jumps, or aggressive scroll-trapping.
   - Left and right outer edges crop naturally at the viewport boundary, reinforcing the feeling of a continuous brand filmstrip.

---

## 2. Adaptation Strategy for AR Minar (`(07) GALLERY & MOMENTS`)

- **Preserve Identity & Photos:** Keep `(07) GALLERY & MOMENTS`, `From copper deg to late-night table.`, and all 6 existing `GALLERY_ITEMS` photos in `src/data/menu.ts`.
- **Desktop Motion:**
  - Replace the static 3-column grid with a **full-bleed horizontal filmstrip** of staggered-height vertical panels (`aspect-[3/4]` / `aspect-[4/5]` / `aspect-[5/6]`) with left-aligned kitchen service timestamps (`07:15`, `12:30`, `17:45`, `20:15`, `22:30`, `00:15` — matching AR Minar's `7:00 AM – 1:00 AM` hours).
  - Animate with a **smooth, GPU-composited GSAP horizontal drift** (`xPercent: -50`, seamless duplicated track, `linear` ease, `42s` loop) that **pauses smoothly on hover/focus or when the lightbox is open**, paired with a **subtle GSAP `ScrollTrigger` parallax** (`scrub` vertical offset between odd/even staggered panels) as the visitor scrolls past—zero scroll pinning or trapping.
- **Mobile Adaptation (`< 1024px`):**
  - Convert to a **touch-friendly horizontal snap rail** (`overflow-x-auto snap-x snap-mandatory`) with staggered vertical offsets and tap-to-inspect lightbox, preventing horizontal page overflow.
- **Accessibility:** Under `prefers-reduced-motion: reduce`, disable continuous drift and parallax so all frames remain stationary, clickable, and keyboard-accessible.
