# Ordering Integration Plan — AR Minar Family Restaurant

> **Hero Protection:** `src/components/sections/HeroSection.tsx`, `AtmosphericFog.tsx`, and all hero styles, copy, and timelines remain **100% unchanged**.

## 1. Customer Ordering Journey

`Premium Homepage (/)` → `Start Ordering` CTA (Navbar / MenuSection / Footer) → `/order` (Dedicated Ordering Experience: Category Filter + Search + Dietary Filter + Product Cards + Customizer Modal) → `Cart Drawer` (Persistent `localStorage` cart + Quantity/Remove + Checkout Form) → `POST /api/orders` (Server-authoritative pricing, `0% GST`, Zod/input validation, duplicate-submission guard, `.data/orders.json` persistence) → `/order/confirmation/[id]` (Real backend-verified Order Confirmation & Summary).

## 2. Data & Pricing Integrity

- **Single Source of Truth:** Reuse `MENU_CATEGORIES` and `MENU_ITEMS` from `src/data/menu.ts` (all 26 Pallikaranai dishes, exact INR prices, zero invented dishes or prices).
- **Optional Portions / Add-ons:** Only use dishes' exact base prices from `src/data/menu.ts` (default `Regular` portion at `item.priceInr`) so no unverified variant or addon prices are invented.
- **0% GST Policy:** `subtotal === total_amount`, `gst_amount = 0`.
- **Honest Checkout & Payment Status:** Support `Takeaway (Counter Pickup)` and `Delivery (Pallikaranai & Nearby)` (with `Pay at Counter / Cash on Delivery` or `UPI on Counter/Delivery` marked clearly as `pending` payment—never claiming online card/UPI gateway processing without a real payment provider).

## 3. Architecture & Files to Create / Modify

1. `src/types/ordering.ts` — Adapted TypeScript types (`CartItem`, `OrderType`, `OrderRecord`, `PublicOrderSummary`).
2. `src/lib/format.ts` — Reused `formatINR` helper.
3. `src/context/CartContext.tsx` — Client cart provider with `localStorage` persistence (`arminar_cart_v1`), deduplication by `menuItemId + notes`, quantity bounds (`1–20`), and drawer state.
4. `src/app/api/orders/route.ts` — `POST /api/orders` with server-side price lookup from `MENU_ITEMS`, input validation, idempotency/duplicate-submit guard, and persistence to `.data/orders.json`.
5. `src/app/api/orders/[id]/route.ts` — `GET /api/orders/[id]` to fetch real persisted order summaries for confirmation & order lookup.
6. `src/components/ordering/DishDetailModal.tsx` — Adapted from `DishCustomizerSheet` in AR Minar's `#0C0908` / `#15100D` / `#E6A87C` / `#F4EEE5` editorial aesthetic (photo, description, quantity, kitchen notes, live total, Add to Cart).
7. `src/components/ordering/CartDrawer.tsx` — Adapted from `CartDrawer` with empty state, quantity `+`/`-`, remove, `0% GST` breakdown, and checkout form (`Takeaway` / `Delivery`, name, phone, address, notes).
8. `src/app/order/page.tsx` — Dedicated `/order` ordering page with category tabs, live search, Veg-only filter, product cards with dish images, and floating cart bar on mobile.
9. `src/app/order/confirmation/[id]/page.tsx` — Server/client-verified confirmation page displaying the real persisted order reference, items, quantities, total (`0% GST`), and status.
10. **Minimal integration touches in existing layout:** Add `CartProvider` + `CartDrawer` in `src/app/layout.tsx` (or a client shell) and add `Start Ordering` CTA in `Navbar.tsx`, `MenuSection.tsx`, and `Footer.tsx` **without modifying `HeroSection.tsx`**.
