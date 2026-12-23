"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { MENU_ITEMS } from "@/data/menu";
import { RESTAURANT } from "@/data/restaurant";
import { AtmosphericFog } from "./AtmosphericFog";

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
}

interface HeroDishConfig {
  menuId: string;
  image: string;
  titleMain: string;
  titleAccent: string;
  categoryLabel: string;
}

const HERO_DISH_CONFIGS: HeroDishConfig[] = [
  {
    menuId: "mutton-dum-biryani",
    image: "/images/dish-biryani.jpg",
    titleMain: "Mutton Dum",
    titleAccent: "Biryani,",
    categoryLabel: "Copper Deg Classic",
  },
  {
    menuId: "full-alfaham",
    image: "/images/dish-grill.jpg",
    titleMain: "Charcoal",
    titleAccent: "Al-Faham,",
    categoryLabel: "Live Ember Grill",
  },
  {
    menuId: "schezwan-chicken-rice",
    image: "/images/dish-chinese.jpg",
    titleMain: "Schezwan",
    titleAccent: "Wok Rice,",
    categoryLabel: "High-Flame Chinese",
  },
  {
    menuId: "ghee-rice-mutton-chukka",
    image: "/images/dish-ghee-rice.jpg",
    titleMain: "Malabar",
    titleAccent: "Ghee Rice,",
    categoryLabel: "Pure Cow Ghee",
  },
  {
    menuId: "flaky-bun-parotta",
    image: "/images/dish-parotta.jpg",
    titleMain: "Madurai Bun",
    titleAccent: "Parotta,",
    categoryLabel: "Hand-Tossed Tawa",
  },
  {
    menuId: "chicken-dum-biryani",
    image: "/images/hero-biryani.jpg",
    titleMain: "Royal Chicken",
    titleAccent: "Dum Biryani.",
    categoryLabel: "Saffron & Ghee",
  },
];

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const scrollProgressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tableAngle, setTableAngle] = useState(0);

  const dishes = useMemo(() => {
    return HERO_DISH_CONFIGS.map((cfg) => {
      const menuMatch = MENU_ITEMS.find((m) => m.id === cfg.menuId);
      return {
        ...cfg,
        name: menuMatch?.name ?? `${cfg.titleMain} ${cfg.titleAccent}`,
        priceInr: menuMatch?.priceInr ?? 250,
        description: menuMatch?.description ?? "",
        tag: menuMatch?.tag,
      };
    });
  }, []);

  const totalDishes = dishes.length;
  const stepAngle = 360 / totalDishes; // 60deg per dish

  // Initial reveal when preloader finishes
  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-init",
        { opacity: 0, y: 18, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  // Desktop pinned scroll-driven turntable
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=3000",
          pin: true,
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            const maxAngle = (totalDishes - 1) * stepAngle;
            const angle = -self.progress * maxAngle;
            setTableAngle(angle);

            const idx = Math.min(
              totalDishes - 1,
              Math.max(0, Math.round(self.progress * (totalDishes - 1)))
            );
            setActiveIndex((prev) => (prev !== idx ? idx : prev));
          },
        });

        scrollTriggerRef.current = st;
        return () => {
          st.kill();
          scrollTriggerRef.current = null;
        };
      }
    );

    return () => mm.revert();
  }, [stepAngle, totalDishes]);

  // Animate dish typography smoothly whenever activeIndex changes
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !textBlockRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".dish-sync-anim",
        { opacity: 0, y: 14, filter: "blur(7px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.45,
          stagger: 0.05,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }, textBlockRef);

    return () => ctx.revert();
  }, [activeIndex]);

  const jumpToDish = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(totalDishes - 1, targetIdx));
    const st = scrollTriggerRef.current;

    if (st && window.innerWidth >= 1024) {
      const targetProgress = clamped / (totalDishes - 1);
      const targetScroll = st.start + targetProgress * (st.end - st.start);
      window.scrollTo({ top: targetScroll, behavior: "smooth" });
    } else {
      setActiveIndex(clamped);
      setTableAngle(-clamped * stepAngle);
    }
  };

  const activeDish = dishes[activeIndex];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] lg:h-screen flex flex-col justify-between pt-24 pb-8 sm:pb-10 overflow-hidden bg-transparent border-b border-[rgba(244,238,229,0.12)]"
    >
      {/* Multi-layered procedural organic fog */}
      <AtmosphericFog scrollProgressRef={scrollProgressRef} />

      {/* Subtle foreground smoke drift across lower-left / table edge (never blocks interactions) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0C0908]/65 via-[#0C0908]/25 to-transparent z-20"
      />

      {/* Main Stage */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 flex items-center px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center w-full">
          {/* Left Editorial Dish Typography */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-7 order-2 lg:order-1">
            {/* Dish Counter & Segmented Progress Dashes */}
            <div className="hero-init flex flex-wrap items-center gap-3.5">
              <span className="micro-label text-[#E6A87C]">
                Dish {String(activeIndex + 1).padStart(2, "0")} of{" "}
                {String(totalDishes).padStart(2, "0")}
              </span>
              <div
                className="flex items-center gap-1.5"
                role="tablist"
                aria-label="Select hero dish"
              >
                {dishes.map((dish, idx) => (
                  <button
                    key={dish.menuId}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    aria-label={`Show ${dish.name}`}
                    onClick={() => jumpToDish(idx)}
                    className={`h-[3px] rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? "w-7 bg-[#E6A87C]"
                        : "w-3.5 bg-[rgba(244,238,229,0.22)] hover:bg-[rgba(244,238,229,0.48)]"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Synchronized Dish Title & Copy */}
            <div ref={textBlockRef} className="space-y-4 min-h-[190px] sm:min-h-[220px]">
              <p className="dish-sync-anim micro-label text-[#9A8E82]">
                {activeDish.categoryLabel} · Pallikaranai
              </p>

              <h1 className="dish-sync-anim font-serif text-[clamp(2.55rem,5.4vw,4.9rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#F4EEE5]">
                <span className="block">{activeDish.titleMain}</span>
                <span className="block italic text-[#E6A87C]">
                  {activeDish.titleAccent}
                </span>
              </h1>

              <p className="dish-sync-anim max-w-md text-sm sm:text-base leading-relaxed text-[#9A8E82]">
                {activeDish.description}
              </p>
            </div>

            {/* Price & CTAs */}
            <div className="hero-init flex flex-wrap items-center gap-4 pt-1">
              <div className="flex items-baseline gap-2 pr-2 border-r border-[rgba(244,238,229,0.16)]">
                <span className="font-serif text-3xl italic text-[#E6A87C] tabular-nums">
                  ₹{activeDish.priceInr}
                </span>
                <span className="micro-label text-[#9A8E82]">0% GST</span>
              </div>

              <Link
                href="/#menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#F4EEE5] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C]"
              >
                Explore Menu
                <ArrowDownRight className="h-4 w-4" />
              </Link>

              <a
                href={RESTAURANT.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,238,229,0.22)] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4EEE5] transition-colors hover:border-[#E6A87C] hover:text-[#E6A87C]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#E6A87C]" />
                Visit
              </a>
            </div>
          </div>

          {/* Desktop Right: Rotating Circular Turntable */}
          <div className="hidden lg:flex lg:col-span-6 relative h-[74vh] items-center justify-end order-1 lg:order-2">
            <div
              ref={tableRef}
              className="relative -right-[26%] h-[min(78vh,740px)] w-[min(78vh,740px)] rounded-full transition-transform duration-150 ease-out will-change-transform select-none"
              style={{
                transform: `rotate(${tableAngle}deg)`,
                boxShadow: "0 0 90px rgba(0, 0, 0, 0.88)",
              }}
            >
              {/* Ornate Black & Gold Rolling Table Surface (cropped inside scalloped rim) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full overflow-hidden border border-[rgba(230,168,124,0.35)]"
              >
                <Image
                  src="/images/hero-turntable-gold.jpg"
                  alt=""
                  fill
                  priority
                  sizes="740px"
                  className="object-cover scale-[1.09]"
                />
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at center, rgba(12,9,8,0.18) 0%, rgba(12,9,8,0.38) 65%, rgba(12,9,8,0.78) 100%)",
                  }}
                />
              </div>

              {/* 6 Plated Dishes Orbiting the Rim */}
              {dishes.map((dish, idx) => {
                // Place dish 0 at 180deg (9 o'clock focal spot)
                const baseAngleDeg = 180 + idx * stepAngle;
                const rad = (baseAngleDeg * Math.PI) / 180;
                const radiusPct = 36;
                const leftPct = Number((50 + radiusPct * Math.cos(rad)).toFixed(4));
                const topPct = Number((50 + radiusPct * Math.sin(rad)).toFixed(4));

                // Compute angular distance from 9 o'clock focal point
                const effectiveAngle =
                  (((baseAngleDeg + tableAngle) % 360) + 360) % 360;
                const distFrom180 = Math.abs(effectiveAngle - 180);
                const normalizedProximity = Math.max(
                  0,
                  1 - Math.min(distFrom180, 360 - distFrom180) / 90
                );
                const plateScale = Number(
                  (0.84 + normalizedProximity * 0.34).toFixed(4)
                );
                const plateOpacity = Number(
                  (0.52 + normalizedProximity * 0.48).toFixed(4)
                );
                const counterRotate = Number((-tableAngle).toFixed(4));

                return (
                  <button
                    key={dish.menuId}
                    type="button"
                    data-cursor="Taste"
                    aria-label={`Focus ${dish.name}`}
                    onClick={() => jumpToDish(idx)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: `translate(-50%, -50%) rotate(${counterRotate}deg) scale(${plateScale})`,
                      opacity: plateOpacity,
                    }}
                    className="group absolute h-[185px] w-[185px] xl:h-[210px] xl:w-[210px] rounded-full cursor-pointer focus:outline-none transition-[opacity] duration-150"
                  >
                    <div
                      className={`relative h-full w-full overflow-hidden rounded-full border bg-[#0C0908] transition-all duration-300 ${
                        idx === activeIndex
                          ? "border-[#E6A87C]/65 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
                          : "border-[rgba(244,238,229,0.18)] shadow-[0_14px_35px_rgba(0,0,0,0.75)]"
                      }`}
                    >
                      <Image
                        src={dish.image}
                        alt={dish.name}
                        fill
                        priority={idx < 2}
                        loading="eager"
                        sizes="210px"
                        className="object-cover"
                      />
                      {/* Soft edge vignette so dark plate blends naturally into table */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full"
                        style={{
                          boxShadow: "inset 0 0 22px rgba(12, 9, 8, 0.72)",
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet Compact Turntable Stage */}
          <div className="lg:hidden order-1 flex flex-col items-center pt-2">
            <div className="relative h-72 w-72 sm:h-80 sm:w-80 rounded-full p-7 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full overflow-hidden border border-[rgba(230,168,124,0.4)]"
              >
                <Image
                  src="/images/hero-turntable-gold.jpg"
                  alt=""
                  fill
                  sizes="320px"
                  className="object-cover scale-[1.09]"
                />
              </div>
              <div className="relative z-10 h-full w-full overflow-hidden rounded-full border border-[rgba(230,168,124,0.45)]">
                {dishes.map((dish, idx) => (
                  <Image
                    key={dish.menuId}
                    src={dish.image}
                    alt={dish.name}
                    fill
                    priority={idx === 0}
                    sizes="288px"
                    className={`object-cover transition-all duration-500 ${
                      idx === activeIndex
                        ? "opacity-100 scale-100 rotate-0"
                        : "opacity-0 scale-95 rotate-6 pointer-events-none"
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Next Plate Controls on Mobile */}
              <button
                type="button"
                aria-label="Previous dish"
                onClick={() =>
                  jumpToDish((activeIndex - 1 + totalDishes) % totalDishes)
                }
                className="absolute -left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] bg-[#0C0908]/90 text-[#F4EEE5] hover:border-[#E6A87C]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next dish"
                onClick={() => jumpToDish((activeIndex + 1) % totalDishes)}
                className="absolute -right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] bg-[#0C0908]/90 text-[#F4EEE5] hover:border-[#E6A87C]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Hint Bar */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 flex items-center justify-between text-[#9A8E82]">
        <div className="flex items-center gap-3">
          <span className="micro-label">Scroll to turn the table</span>
          <div className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous course"
              onClick={() => jumpToDish(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(244,238,229,0.16)] text-[#F4EEE5] hover:border-[#E6A87C] disabled:opacity-30"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next course"
              onClick={() => jumpToDish(activeIndex + 1)}
              disabled={activeIndex === totalDishes - 1}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(244,238,229,0.16)] text-[#F4EEE5] hover:border-[#E6A87C] disabled:opacity-30"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <span className="micro-label hidden sm:inline">
          {RESTAURANT.hours.days} · {RESTAURANT.hours.display}
        </span>
      </div>
    </section>
  );
}
