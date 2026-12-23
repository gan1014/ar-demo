# Reference Effect Integration Plan — AR Minar Family Restaurant

> **Hero Protection Rule:** `src/components/sections/HeroSection.tsx`, `AtmosphericFog.tsx`, and all hero assets/timelines remain **100% unchanged**.

## Section Evaluation & Placement Table

| Website section | Proposed effect | Why it belongs there | Priority |
|---|---|---|---|
| **Hero (`#home`)** | **Unchanged (Protected)** | Already features the scroll-driven rotating turntable and procedural fog. | Protected |
| **Dining Room Reveal (`RoomReveal.tsx`)** | **Direct Reproduction:** Interactive Steamed/Frosted Glass Wipe over the expanding arch dining room portal (`"Step inside."` etched frost + `"Wipe the glass to look inside"` hint + accessible `"Clear glass"` button). | Directly mirrors the reference's candlelit interior reveal behind frosted glass; turns a passive atmosphere photo into a tactile luxury invitation into AR Minar's Pallikaranai dining hall. | **P0 (Primary)** |
| **Manifesto (`#story` — `ManifestoSection.tsx`)** | **Complementary Adaptation:** Optical blur-to-sharp (`blur(8px)` → `blur(0px)`) word-by-word scroll scrub. | Echoes the "condensation clearing into focus" visual language without repeating the wipe canvas. | **P1 (High)** |
| **Gallery (`#gallery` — `GallerySection.tsx`)** | **Complementary Polish:** Subtle warm amber rim highlight & smoother hover/lightbox transitions. | Elevates food & atmosphere frames without adding repetitive glass-wipe mechanics. | **P2 (Medium)** |
| **Craft Sequence, Showcase, Highlights, Menu, Marquee, Visit, FAQ, Footer** | **Keep intact** | Already cohesive and functional; adding frost wipe here would feel repetitive and harm readability. | No change |
