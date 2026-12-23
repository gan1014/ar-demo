# Development Plan — AR Minar Family Restaurant

## 1. Sitemap & Section Hierarchy

- `/` — Complete single-page editorial experience with deep-linked sections + `/privacy` policy route:
  1. **Cinematic Opening Preloader** (Arch draw, culinary stage words, `001–100` counter, Skip button, reduced-motion aware)
  2. **Sticky Editorial Navigation** (Wordmark, `Menu`, `Story`, `Gallery`, `Visit`, `Contact`, live IST Open/Closed indicator, `Explore Menu` pill CTA, mobile drawer)
  3. **Hero Section (`#home`)** (Biryani hero visual on dark stone pedestal with floating aromatic garnishes, letter-by-letter title reveal, supporting copy, Menu & Visit CTAs)
  4. **Manifesto / Introduction (`#story`)** (Scroll-scrubbed word-by-word reveal + rotating Chennai seal)
  5. **Culinary Craft Pinned Story (`01/04 – 04/04`)** (Arch-masked photography + outline numerals)
  6. **Signature Food Showcase** (Pinned horizontal scroll on desktop, touch rail on mobile: Biryani, Grills, Chinese, Ghee Rice, Parotta)
  7. **Arch-Masked Dining Room Reveal** (Expanding arch portal into restaurant atmosphere)
  8. **Experience & Highlights (`In Numbers / Craft`)** (Arch detail photo + 2×2 hairline grid)
  9. **Interactive Menu Explorer (`#menu`)** (Category tabs: Biryani, Grills, Chinese, Ghee Rice, Parotta, Sides & Beverages; INR `₹` demo pricing; 0% GST note; no cart/ordering)
  10. **Food & Restaurant Gallery (`#gallery`)** (Curated asymmetrical editorial layout + lightbox modal)
  11. **Centerpiece Marquee Callout** (Floating Biryani dish + outlined scrolling marquee)
  12. **Location, Hours & Email Signup (`#visit`, `#contact`)** (Verified Pallikaranai address, 7:00 AM – 1:00 AM daily hours, Google Maps directions CTA, public email signup with `/api/newsletter` route)
  13. **Good to Know (FAQ Accordion)**
  14. **Editorial Footer** (4-column verified info + oversized italic wordmark `AR Minar`)

## 2. Technology Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + CSS custom properties design tokens
- **Typography:** `Cormorant_Garamond` (Display Serif, 400/500/600 + Italic) & `Plus_Jakarta_Sans` (UI Sans) via `next/font/google`
- **Motion:** GSAP (`gsap` + `ScrollTrigger`) + Lenis (`lenis`) with `prefers-reduced-motion` support and clean React `useEffect` / `gsap.context()` cleanup
- **Icons:** `lucide-react`

## 3. Architecture

- `src/data/restaurant.ts` — Centralised verified business info, hours, SEO metadata, and editable copy
- `src/data/menu.ts` — Centralised menu categories & items with INR demo pricing
- `src/components/layout/` — `Navbar`, `Footer`, `CustomCursor`, `SmoothScrollProvider`
- `src/components/sections/` — Dedicated section components (`IntroPreloader`, `HeroSection`, `ManifestoSection`, `CraftSequence`, `SignatureShowcase`, `RoomReveal`, `HighlightsSection`, `MenuSection`, `GallerySection`, `CenterpieceMarquee`, `VisitAndSignup`, `FaqSection`)
- `src/app/api/newsletter/route.ts` — Honest, validation-backed public email signup endpoint
