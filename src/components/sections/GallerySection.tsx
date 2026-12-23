"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/menu";
import { FramedEyebrow, RevealBlock } from "@/components/ui/EditorialReveal";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_TIMES: Record<string, string> = {
  "gal-1": "22:30",
  "gal-2": "12:30",
  "gal-3": "20:15",
  "gal-4": "00:15",
  "gal-5": "17:45",
  "gal-6": "07:15",
};

const FRAME_STYLES = [
  { aspect: "aspect-[3/4]", offset: "lg:translate-y-4" },
  { aspect: "aspect-[4/5]", offset: "lg:-translate-y-5" },
  { aspect: "aspect-[3/4]", offset: "lg:translate-y-2" },
  { aspect: "aspect-[5/6]", offset: "lg:-translate-y-3" },
  { aspect: "aspect-[3/4]", offset: "lg:translate-y-5" },
  { aspect: "aspect-[4/5]", offset: "lg:-translate-y-2" },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const driftTweenRef = useRef<gsap.core.Tween | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Seamless GSAP horizontal filmstrip drift + subtle scroll-linked parallax
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const track = trackRef.current;
        if (!track) return;

        const tween = gsap.to(track, {
          xPercent: -50,
          duration: 46,
          ease: "none",
          repeat: -1,
        });
        driftTweenRef.current = tween;

        // Subtle scroll-linked vertical counter-parallax on staggered columns
        gsap.to(".gallery-parallax-odd", {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".gallery-parallax-even", {
          y: 22,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        return () => {
          tween.kill();
          driftTweenRef.current = null;
        };
      }
    );

    return () => mm.revert();
  }, []);

  // Pause drift smoothly when lightbox is open
  useEffect(() => {
    if (!driftTweenRef.current) return;
    if (selectedIndex !== null) {
      driftTweenRef.current.pause();
    } else {
      driftTweenRef.current.resume();
    }
  }, [selectedIndex]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  const renderPanel = (item: GalleryItem, idx: number, keyPrefix: string) => {
    const style = FRAME_STYLES[idx % FRAME_STYLES.length];
    const timeCode = SERVICE_TIMES[item.id] ?? "20:00";
    const parallaxClass =
      idx % 2 === 0 ? "gallery-parallax-even" : "gallery-parallax-odd";

    return (
      <button
        key={`${keyPrefix}-${item.id}`}
        type="button"
        onClick={() => setSelectedIndex(idx)}
        data-cursor="View"
        className={`group shrink-0 w-[260px] sm:w-[290px] lg:w-[280px] xl:w-[310px] snap-start text-left space-y-3 focus:outline-none ${style.offset} ${parallaxClass}`}
      >
        <div
          className={`relative w-full overflow-hidden border border-[rgba(244,238,229,0.14)] bg-[#15100D] transition-colors duration-500 group-hover:border-[#E6A87C]/60 ${style.aspect}`}
        >
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 640px) 260px, 310px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0908]/40 via-transparent to-transparent group-hover:opacity-50 transition-opacity duration-500" />
        </div>

        <div className="flex items-baseline gap-3 pt-0.5">
          <span className="micro-label text-[#9A8E82] tabular-nums shrink-0">
            {timeCode}
          </span>
          <h3 className="font-serif text-lg sm:text-xl font-normal text-[#F4EEE5] group-hover:text-[#E6A87C] transition-colors truncate">
            {item.title}
          </h3>
        </div>
      </button>
    );
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 sm:py-32 border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]/20 overflow-hidden"
    >
      {/* Editorial Header (matches reference left headline + right subtext) */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 mb-14 sm:mb-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4">
            <RevealBlock>
              <FramedEyebrow>(07) GALLERY &amp; MOMENTS</FramedEyebrow>
            </RevealBlock>
            <RevealBlock delay={0.08}>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#F4EEE5] leading-[1.04]">
                From copper deg{" "}
                <span className="italic text-[#E6A87C]">
                  to late-night table.
                </span>
              </h2>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.14} className="max-w-xs lg:text-right">
            <p className="text-xs sm:text-sm leading-relaxed text-[#9A8E82]">
              Morning tawa to 1:00 AM copper deg. Click any frame to inspect the
              moment.
            </p>
          </RevealBlock>
        </div>
      </div>

      {/* Desktop Full-Bleed Continuous Horizontal Filmstrip */}
      <div
        className="hidden lg:block relative py-6 overflow-hidden"
        onMouseEnter={() => driftTweenRef.current?.pause()}
        onMouseLeave={() => {
          if (selectedIndex === null) driftTweenRef.current?.resume();
        }}
      >
        <div
          ref={trackRef}
          className="flex w-max items-center gap-6 xl:gap-8 will-change-transform"
        >
          {GALLERY_ITEMS.map((item, idx) => renderPanel(item, idx, "setA"))}
          {GALLERY_ITEMS.map((item, idx) => renderPanel(item, idx, "setB"))}
        </div>
      </div>

      {/* Mobile & Tablet Touch-Snap Horizontal Rail */}
      <div className="lg:hidden flex gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 pb-4 no-scrollbar">
        {GALLERY_ITEMS.map((item, idx) => renderPanel(item, idx, "mob"))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0C0908]/95 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="micro-label text-[#E6A87C]">
                {SERVICE_TIMES[activeItem.id] ?? ""} · {activeItem.category} ·{" "}
                {(selectedIndex ?? 0) + 1} / {GALLERY_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C] hover:text-[#E6A87C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[rgba(244,238,229,0.16)] bg-[#15100D]">
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-3xl text-[#F4EEE5]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#9A8E82] mt-1">
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + GALLERY_ITEMS.length) %
                          GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Next photo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
