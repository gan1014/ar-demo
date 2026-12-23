# Visit Section Reference Analysis

**Reference Video:** `C:\Users\Ganesh\Downloads\WhatsApp Video 2026-12-23 at 1.05.00 PM.mp4`  
**Specs:** `848 × 478`, `~30 fps`, duration `52.20 s` (inspected across extracted `1 fps` frames `v_001`–`v_052`).

---

## 1. Visual & Typographic Observations

1. **Architectural Corner-Node Eyebrow Framing (`v_012`, `v_018`, `v_030`, `v_046`):**
   - Section eyebrows (*"Schedule"*, *"International Food"*, *"Gallery"*, *"BOOK IT TODAY"*) sit inside a crisp hairline rectangular frame accented with four small circular corner anchor dots (`•`), giving each section an intentional, typeset architectural header.
2. **Word & Line-Masked Typography Entrances:**
   - Headlines enter cleanly via upward masked reveals (`y` + `opacity` with `overflow-hidden` line clips) and restrained stagger (`~0.06s–0.09s`), paired with bold weight contrast and generous vertical spacing.
   - No bounce, overshoot, or decorative floating text is used; alignment stays locked to a strict grid during motion.
3. **Scroll-Linked Continuity:**
   - Vertical transitions connect sections cleanly along shared grid axes without abrupt empty gaps.
4. **Contact / Reservation & Form Split Composition (`v_046`–`v_049`):**
   - **Left column:** Framed eyebrow + bold headline + structured info blocks with solid icon badges (`Phone`, `Address`, `Hours`) and clear vertical rhythm.
   - **Right column:** Clean, aligned form with crisp uppercase/sans labels above hairline-bordered inputs, a prominent full-width submit button, and understated legal/privacy copy beneath.

---

## 2. Adaptation to AR Minar (`ManifestoSection` → `VisitAndSignup`)

- **Placement:** Position `VisitAndSignup` (`#visit`, `#contact`) immediately after `ManifestoSection` (`#story`) so the statement *"True biryani cannot be rushed. We seal every copper handi over glowing embers so Chennai families gather well past midnight."* flows directly into `(VISIT) PALLIKARANAI, CHENNAI`.
- **Transition:** Add a scroll-scrubbed vertical hairline connector drawing downward from the Manifesto's rotating Chennai seal into the Visit section's corner-node eyebrow frame, followed by synchronized line-masked headline reveals and staggered info/form entrances.
- **Brand Preservation:** Retain AR Minar's `#0C0908` / `#15100D` / `#F4EEE5` / `#E6A87C` / `#9A8E82` editorial palette, `Cormorant Garamond` + `Plus Jakarta Sans` typography, verified Pallikaranai copy, `/api/newsletter` endpoint, and `/privacy` route.
