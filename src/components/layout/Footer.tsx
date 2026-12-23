"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";

interface PolaroidItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** Desktop horizontal position (%) */
  leftPct: number;
  /** Resting rotation in degrees */
  restRotate: number;
  /** Resting vertical tuck (px) — positive pushes down behind the footer shelf */
  restY: number;
  /** Resting z-index */
  restZ: number;
  /** Hover rotation in degrees */
  hoverRotate: number;
  /** Slight height variation for organic Polaroid stack feel */
  tall?: boolean;
}

const POLAROID_CARDS: PolaroidItem[] = [
  {
    id: "curry-feast",
    src: "/images/footer/curry-feast.jpg",
    alt: "Copper handi curries, jeera rice and tandoori roti",
    caption: "Copper Handi Curries",
    leftPct: 1.5,
    restRotate: -7,
    restY: 42,
    restZ: 12,
    hoverRotate: -2,
  },
  {
    id: "dosa-platter",
    src: "/images/footer/dosa-platter.jpg",
    alt: "Crispy golden dosa with sambar and fresh chutneys",
    caption: "Golden Crispy Dosa",
    leftPct: 12.5,
    restRotate: 5,
    restY: 68,
    restZ: 10,
    hoverRotate: 1.5,
    tall: true,
  },
  {
    id: "tandoori-grill",
    src: "/images/footer/tandoori-grill.jpg",
    alt: "Charcoal-grilled tandoori chicken with mint chutney",
    caption: "Charcoal Tandoori",
    leftPct: 43,
    restRotate: -4,
    restY: 60,
    restZ: 14,
    hoverRotate: 1,
    tall: true,
  },
  {
    id: "chicken-65",
    src: "/images/footer/chicken-65.jpg",
    alt: "Crispy Chicken 65 tossed with curry leaves and green chillies",
    caption: "Crispy Chicken 65",
    leftPct: 53.5,
    restRotate: 6,
    restY: 38,
    restZ: 19,
    hoverRotate: -1.5,
  },
  {
    id: "banana-leaf-meals",
    src: "/images/footer/banana-leaf-meals.jpg",
    alt: "Traditional South Indian banana leaf feast with brass bowls",
    caption: "Banana Leaf Feast",
    leftPct: 65,
    restRotate: -5,
    restY: 54,
    restZ: 15,
    hoverRotate: 2,
  },
  {
    id: "fried-rice-wok",
    src: "/images/footer/fried-rice-wok.jpg",
    alt: "High-flame wok fried rice and chilli chicken",
    caption: "Wok Fried Rice",
    leftPct: 76,
    restRotate: 7,
    restY: 36,
    restZ: 17,
    hoverRotate: -1,
  },
  {
    id: "idli-sambar",
    src: "/images/footer/idli-sambar.jpg",
    alt: "Steamed idlis with aromatic sambar and chutneys",
    caption: "Morning Idli & Sambar",
    leftPct: 86,
    restRotate: -3.5,
    restY: 50,
    restZ: 13,
    hoverRotate: 1.5,
  },
];

export function Footer() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const toggleMobileCard = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <footer className="relative bg-[#0C0908] text-[#F4EEE5] pt-20 sm:pt-28 overflow-x-clip border-t border-[rgba(244,238,229,0.1)]">
      {/* Upper Editorial Header Row */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 pb-12 lg:pb-16">
          <div className="max-w-xl">
            <h2 className="font-sans text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4EEE5]">
              Drop by for warm dum.
              <br />
              <span className="text-[#F4EEE5]/95">Until 1:00 AM.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#9A8E82] lg:pt-2">
            Share a steaming copper handi, tear into flaky Madurai parotta, or
            gather the family over charcoal grills after midnight. It&apos;s the
            warmth of togetherness, it&apos;s ours and yours, it&apos;s our
            kitchen on Velachery Main Road.
          </p>
        </div>

        {/* Desktop Interactive Polaroid + Address Card Cluster */}
        <div
          className="hidden md:block relative h-[250px] lg:h-[285px] w-full select-none"
          onMouseLeave={() => setActiveId(null)}
        >
          {/* Dark Contact & Address Card (center-left, matching video) */}
          <a
            href={RESTAURANT.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="MAP"
            onMouseEnter={() => setActiveId("address-card")}
            onFocus={() => setActiveId("address-card")}
            style={{
              left: "23%",
              zIndex: activeId === "address-card" ? 50 : 18,
              transform:
                activeId === "address-card"
                  ? "translate3d(0, -44px, 0) rotate(0deg) scale(1.06)"
                  : "translate3d(0, 34px, 0) rotate(-1.5deg) scale(1)",
            }}
            className="group absolute bottom-0 w-[250px] lg:w-[275px] rounded-[4px] border border-[rgba(244,238,229,0.14)] bg-[#14100E] p-6 lg:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#E6A87C]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6A87C]"
          >
            <div className="flex items-start justify-between gap-2 mb-4">
              <span className="micro-label text-[#E6A87C]">Pallikaranai</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9A8E82] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E6A87C]" />
            </div>
            <p className="text-[13px] lg:text-sm font-medium leading-relaxed text-[#F4EEE5]">
              {RESTAURANT.location.addressLine1}
              <br />
              {RESTAURANT.location.pincode}{" "}
              {RESTAURANT.location.city}, India
            </p>
            <p className="mt-2.5 text-[13px] lg:text-sm font-medium text-[#F4EEE5]/90 tabular-nums">
              {RESTAURANT.contact.phoneDisplay}
            </p>
          </a>

          {/* 7 Interactive Polaroid Photo Cards */}
          {POLAROID_CARDS.map((card) => {
            const isHovered = activeId === card.id;
            const isDimmed = activeId !== null && !isHovered;

            return (
              <button
                key={card.id}
                type="button"
                data-cursor="VIEW"
                aria-label={card.caption}
                onMouseEnter={() => setActiveId(card.id)}
                onFocus={() => setActiveId(card.id)}
                onClick={() => toggleMobileCard(card.id)}
                style={{
                  left: `${card.leftPct}%`,
                  zIndex: isHovered ? 50 : card.restZ,
                  transform: isHovered
                    ? `translate3d(0, -108px, 0) rotate(${card.hoverRotate}deg) scale(1.13)`
                    : `translate3d(0, ${card.restY}px, 0) rotate(${card.restRotate}deg) scale(1)`,
                }}
                className={`group absolute bottom-0 origin-bottom cursor-pointer rounded-[2px] bg-[#F7F3EC] p-2 pb-7 shadow-[0_20px_50px_rgba(0,0,0,0.72)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6A87C] ${
                  card.tall
                    ? "w-[162px] lg:w-[192px]"
                    : "w-[155px] lg:w-[184px]"
                } ${isDimmed ? "brightness-75" : "brightness-100"}`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#15100D] ${
                    card.tall ? "aspect-[3/4]" : "aspect-[4/4.3]"
                  }`}
                >
                  <Image
                    src={card.src}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 170px, 200px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 block text-left text-[10px] font-medium uppercase tracking-[0.1em] text-[#2A211C] truncate">
                  {card.caption}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile / Small Screen Polaroid Rail + Address Card */}
        <div className="md:hidden space-y-6 pb-8">
          <a
            href={RESTAURANT.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-[4px] border border-[rgba(244,238,229,0.14)] bg-[#14100E] p-5 shadow-xl"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="micro-label text-[#E6A87C]">Pallikaranai</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E6A87C]" />
            </div>
            <p className="text-sm font-medium leading-relaxed text-[#F4EEE5]">
              {RESTAURANT.location.addressLine1},{" "}
              {RESTAURANT.location.pincode} {RESTAURANT.location.city}
            </p>
            <p className="mt-1.5 text-sm text-[#9A8E82]">
              {RESTAURANT.contact.phoneDisplay}
            </p>
          </a>

          <div className="flex gap-4 overflow-x-auto pt-8 pb-4 px-2 no-scrollbar snap-x">
            {POLAROID_CARDS.map((card) => {
              const isActive = activeId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => toggleMobileCard(card.id)}
                  style={{
                    transform: isActive
                      ? "translateY(-18px) rotate(0deg) scale(1.05)"
                      : `rotate(${card.restRotate * 0.55}deg)`,
                  }}
                  className="snap-center shrink-0 w-[148px] rounded-[2px] bg-[#F7F3EC] p-1.5 pb-5 shadow-2xl transition-transform duration-300"
                >
                  <div className="relative aspect-[3/3.6] w-full overflow-hidden bg-[#15100D]">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  </div>
                  <span className="mt-1.5 block text-left text-[9px] font-medium uppercase tracking-[0.08em] text-[#2A211C] truncate">
                    {card.caption}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lower Charcoal Footer Shelf (z-30 sits in front of tucked Polaroid bottoms) */}
      <div className="relative z-30 bg-[#181412] border-t border-[rgba(244,238,229,0.08)]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
            {/* Left Brand Emblem + "Slow. Dum." Statement */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:gap-16">
              <Link
                href="/#home"
                aria-label="Back to top"
                className="inline-flex w-fit items-center gap-3 group"
              >
                {/* Minimal AR Minar Arch / Handi Outline Emblem */}
                <svg
                  width="26"
                  height="30"
                  viewBox="0 0 26 30"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-[#F4EEE5] transition-colors group-hover:text-[#E6A87C]"
                  aria-hidden="true"
                >
                  <path
                    d="M13 2C13 2 5 8.5 5 16.5C5 21.5 8.5 26 13 28C17.5 26 21 21.5 21 16.5C21 8.5 13 2 13 2Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 17.5C9 15 11 13 13 11.5C15 13 17 15 17 17.5C17 19.7 15.2 21.5 13 21.5C10.8 21.5 9 19.7 9 17.5Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </Link>

              <div className="space-y-3">
                <p className="font-serif text-[clamp(2.8rem,5.4vw,4.8rem)] font-normal leading-[0.92] tracking-[-0.02em] select-none">
                  <span className="text-[#F4EEE5]">AR </span>
                  <span className="italic text-[#E6A87C]">Minar</span>
                </p>
                <p className="text-[11px] text-[#9A8E82]">
                  © 2026 {RESTAURANT.name}. {RESTAURANT.pricingNote}.
                </p>
              </div>
            </div>

            {/* Right 3 Navigation Columns (Matching Video Structure) */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
              <div>
                <p className="micro-label text-[#786D63] mb-4">AR MINAR</p>
                <ul className="space-y-2.5 text-sm font-medium text-[#F4EEE5]/90">
                  <li>
                    <Link
                      href="/#home"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#story"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Story &amp; Craft
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#menu"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Menu (INR)
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#gallery"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Gallery
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/order"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Order Online
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="micro-label text-[#786D63] mb-4">KITCHEN</p>
                <ul className="space-y-2.5 text-sm font-medium text-[#F4EEE5]/90">
                  <li>
                    <Link
                      href="/#menu"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Dum Biryani
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#menu"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Charcoal Grills
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#menu"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Morning Tiffin
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#menu"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Family Buckets
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#faq"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="micro-label text-[#786D63] mb-4">VISIT US</p>
                <ul className="space-y-2.5 text-sm font-medium text-[#F4EEE5]/90">
                  <li>
                    <a
                      href={RESTAURANT.location.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Google Maps
                    </a>
                  </li>
                  <li>
                    <a
                      href={RESTAURANT.contact.phoneHref}
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Call Desk
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${RESTAURANT.contact.email}`}
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Email Us
                    </a>
                  </li>
                  <li>
                    <Link
                      href="/privacy"
                      className="hover:text-[#E6A87C] transition-colors"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
