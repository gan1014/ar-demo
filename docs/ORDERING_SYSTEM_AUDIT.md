# Ordering System Audit — `D:\ar-main` vs `D:\AR_MINAR_PREMIUM`

## 1. Executive Summary: Which Parts from `D:\ar-main` Are Useful for Ordering

| Component / Module in `D:\ar-main` | Useful? | Decision & Rationale |
|---|---|---|
| `src/types/restaurant.ts` (`CartItem`, `OrderType`, `Order`, `PublicOrderSummary`, `MenuVariant`, `MenuAddon`) | **Yes (Adapt)** | Clean, well-typed domain model for cart items, order modes (`dine_in`, `takeaway`, `delivery`), and order summaries. |
| `src/lib/format.ts` (`formatINR`, `cartItemUnitTotal`) | **Yes (Reuse)** | Safe INR currency formatting (`en-IN`) and per-item unit+addon calculation. |
| `src/components/DishCustomizerSheet.tsx` | **Yes (Adapt)** | Useful portion variant, optional add-on, quantity, kitchen notes, and live price-update UX; needs restyling to AR Minar Premium's dark obsidian/ivory/saffron design system. |
| `src/components/CartDrawer.tsx` | **Yes (Adapt)** | Useful cart item list, `+`/`-` quantity controls, remove item, empty state, order mode selector, and checkout form; must change GST from `5%` to `0%` and remove fake "paid" assumptions for card/UPI. |
| `src/pages/OrderPage.tsx` | **Yes (Adapt)** | Useful category filtering, live search, dietary (`vegOnly`) filter, and order-lookup tab; will be adapted to `/order` Next.js App Router page using AR Minar Premium's `src/data/menu.ts`. |
| `src/components/LiveOrderTracker.tsx` | **Yes (Adapt)** | Clean order confirmation & summary card (`order_number`, items, totals, status). |
| `server.ts` (`POST /api/orders`, `GET /api/orders/:id`) | **Pattern Only** | Server-side authoritative price calculation & Zod validation are essential and will be ported to Next.js Route Handlers (`/api/orders`, `/api/orders/[id]`). Express + WebSocket (`ws`) itself cannot run inside Next.js App Router. |
| `server/store.ts` | **No (In-Memory Only + Wrong Location)** | Uses volatile in-memory arrays and Mount Road copy. Replaced by `AR_MINAR_PREMIUM`'s Pallikaranai menu (`src/data/menu.ts`) + file-backed JSON store (`.data/orders.json`) for reliable local demo persistence. |
| `supabase/schema.sql` | **Reference Only** | No Supabase client or credentials are configured in either project (`package.json` / `.env.example`). |
| `pages/ManagerDashboard.tsx`, `ManagerLogin.tsx`, `lib/google-sheets.ts` | **No (Excluded)** | Admin/back-office & Google Sheets sync require separate credentials and are outside customer ordering scope. |

---

## 2. Detailed Audit of `D:\ar-main`

- **Menu & Categories:** 8 seed dishes across 7 categories (`Biryani`, `Starters`, `Tandoori`, `Curries`, `Breads`, `Desserts`, `Beverages`).
- **Product Details & Customisation:** `DishCustomizerSheet.tsx` supports optional `variants` (e.g., Regular / Jumbo / Family Bucket), `addons` (e.g., Extra Onion Raita), `quantity` (`1–30`), and `notes`.
- **Cart & Checkout:** Client-side React state (in `App.tsx`) + `CartDrawer.tsx` supporting `dine_in` (tables 1–8), `takeaway`, and `delivery` (requires `delivery_address >= 5 chars`), plus `customer_name`, `customer_phone`, `special_instructions`, and `payment_method` (`upi`, `card`, `cash`, `counter`).
- **Backend & Database Reality Check:** Despite `supabase/schema.sql` existing in the repo, `D:\ar-main` has **no Supabase dependency or connection**—all orders are stored in memory in `server/store.ts` and lost on server restart. Also, `server.ts` hardcodes `5% GST` (`gstAmount = subtotal * 0.05`).

## 3. Detailed Audit of `D:\AR_MINAR_PREMIUM`

- **Architecture:** Next.js 16.5.3 (App Router + Turbopack, `cacheComponents: true`), React 19, Tailwind CSS v4, GSAP + ScrollTrigger, Lenis, `lucide-react`.
- **Homepage Sections:** `IntroPreloader`, `HeroSection` (**protected**), `ManifestoSection`, `CraftSequence`, `SignatureShowcase`, `RoomReveal` (with `FrostedGlassWipe`), `HighlightsSection`, `MenuSection` (26 dishes across 6 categories in INR, `0% GST`), `GallerySection`, `CenterpieceMarquee`, `VisitAndSignup`, `FaqSection`.
- **Backend & Storage:** `/api/newsletter` validates emails and persists to `.data/newsletter-subscribers.json`. No external database or payment gateway is configured.
