# New Reference Effect Analysis — Frosted Glass Wipe Reveal

**Reference Video:** `C:\Users\Ganesh\Videos\Screen Recordings\Recording 2026-12-23 114831.mp4`  
**Specs:** `1910 × 988`, `30 fps`, duration `8.49 s` (inspected at `2 fps` across all `16` extracted frames).

---

## 1. Visual Effects Identified

### Effect A — Interactive Steamed / Frosted Glass Condensation Wipe
- **What it is:** A full-bleed warm dining room photograph is covered by a translucent frosted/steamed glass layer (`backdrop-blur` + cool-slate condensation tint) with large italic serif lettering (*"Come in"*) subtly etched into the frost.
- **How it enters (`0.0s – 2.5s`, frames `f_001`–`f_005`):** The etched italic headline reveals smoothly across the frosted glass while the interior behind it remains softly diffused.
- **Interaction & movement (`2.5s – 8.49s`, frames `f_007`–`f_016`):** As the visitor moves or drags their cursor/finger across the glass (prompted by a minimal bottom-left pill: *"Wipe the glass to look inside"*), a **soft-feathered circular brush** erases the condensation along the pointer path, revealing the sharp, warmly lit candlelit dining room underneath.
- **Depth & luxury:** Contrast between cool, diffused foreground frost and rich, warm amber interior light creates immediate tactile depth without gimmicks.
- **Static vs. animated:** The dining room photography, centered invitation copy, and CTA remain crisp and static behind the glass; the condensation layer and pointer wipe trail are interactive canvas/CSS layers.
- **Technical approach:** High-DPI HTML5 `<canvas>` overlay using `globalCompositeOperation = "destination-out"` with a soft radial-gradient brush interpolated smoothly between pointer coordinates (`pointermove` / `pointerdown` + touch), paired with an underlying `backdrop-blur` layer masked or faded as wipe coverage increases, plus a keyboard-accessible *"Clear glass"* / *"Mist glass"* control.

### Effect B — Atmospheric Blur-to-Sharp Editorial Reveal
- **What it is:** Supporting typography and transitions use subtle optical blur (`blur(8px)` → `blur(0px)`) paired with opacity rather than harsh slides.
- **Technical approach:** GPU-composited GSAP `ScrollTrigger` scrub or timeline transitions on text tokens/containers, disabled cleanly under `prefers-reduced-motion: reduce`.
