"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { label: "Menu", href: "/#menu" },
  { label: "Story", href: "/#story" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Visit", href: "/#visit" },
  { label: "Contact", href: "/#contact" },
];

function computeIstOpenStatus(): boolean {
  try {
    const now = new Date();
    const istHourStr = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false,
    }).format(now);
    const hour = parseInt(istHourStr, 10);
    // Open 7:00 AM (7) through 1:00 AM next day (hour 0 is 12 AM - 1 AM)
    return hour >= 7 || hour < 1;
  } catch {
    return true;
  }
}

export function Navbar() {
  const { totalItems, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isOpenNow, setIsOpenNow] = useState<boolean | null>(null);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      setIsOpenNow(computeIstOpenStatus());
    }, 0);
    const interval = setInterval(() => {
      setIsOpenNow(computeIstOpenStatus());
    }, 60_000);

    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      clearTimeout(initTimer);
      clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0C0908]/88 backdrop-blur-md border-b border-[rgba(244,238,229,0.12)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <Link
            href="/#home"
            className="flex items-baseline gap-2.5 group"
            aria-label="AR Minar Family Restaurant Home"
          >
            <span className="font-serif text-2xl italic tracking-tight text-[#F4EEE5] transition-colors group-hover:text-[#E6A87C]">
              {RESTAURANT.shortName}
            </span>
            <span className="hidden sm:inline-block micro-label text-[#9A8E82]">
              Pallikaranai
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="micro-label text-[#F4EEE5]/80 hover:text-[#E6A87C] transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Status & CTA */}
          <div className="flex items-center gap-4">
            <div
              className="hidden md:flex items-center gap-2 rounded-full border border-[rgba(244,238,229,0.12)] bg-[#15100D]/80 px-3.5 py-1.5"
              title="Kitchen hours: 7:00 AM – 1:00 AM IST"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isOpenNow === false
                    ? "bg-[#9A8E82]"
                    : "bg-[#E6A87C] animate-pulse"
                }`}
              />
              <span className="micro-label text-[#F4EEE5]/90">
                {isOpenNow === null
                  ? "7 AM – 1 AM IST"
                  : isOpenNow
                  ? "Open Now · Till 1 AM"
                  : "Opens 7:00 AM IST"}
              </span>
            </div>

            {totalItems > 0 && (
              <button
                type="button"
                onClick={openDrawer}
                aria-label="Open order cart"
                className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E6A87C] px-1 text-[10px] font-semibold text-[#0C0908] tabular-nums">
                  {totalItems}
                </span>
              </button>
            )}

            <Link
              href="/order"
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#F4EEE5] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C]"
            >
              Start Ordering
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.16)] text-[#F4EEE5] hover:border-[#E6A87C]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#0C0908]/98 backdrop-blur-lg lg:hidden flex flex-col justify-between px-6 pt-24 pb-10"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-2 border-t border-[rgba(244,238,229,0.12)] pt-6">
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between py-3.5 border-b border-[rgba(244,238,229,0.08)]"
              >
                <span className="font-serif text-3xl text-[#F4EEE5]">
                  {item.label}
                </span>
                <span className="micro-label text-[#9A8E82]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-[#9A8E82]">
              <span>{RESTAURANT.location.neighborhood}, Chennai</span>
              <span>{RESTAURANT.hours.display}</span>
            </div>
            <Link
              href="/order"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-[#F4EEE5] py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0C0908]"
            >
              Start Ordering
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
