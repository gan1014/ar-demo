"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SIGNATURE_SHOWCASE } from "@/data/menu";
import { FramedEyebrow, RevealBlock } from "@/components/ui/EditorialReveal";

gsap.registerPlugin(ScrollTrigger);

export function SignatureShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]/20 overflow-hidden"
    >
      {/* Desktop Pinned Horizontal Track */}
      <div className="hidden lg:flex h-screen items-center">
        <div
          ref={trackRef}
          className="flex h-full items-stretch will-change-transform"
        >
          {/* Intro Column */}
          <div className="flex w-[420px] shrink-0 flex-col justify-between border-r border-[rgba(244,238,229,0.12)] px-12 py-24">
            <RevealBlock>
              <FramedEyebrow>(04) SIGNATURE PLATES</FramedEyebrow>
            </RevealBlock>

            <div className="space-y-5">
              <RevealBlock delay={0.08}>
                <h2 className="font-serif text-5xl font-normal leading-[1.06] text-[#F4EEE5]">
                  Five kitchens,{" "}
                  <span className="italic text-[#E6A87C]">one table.</span>
                </h2>
              </RevealBlock>
              <RevealBlock delay={0.14}>
                <p className="text-sm leading-relaxed text-[#9A8E82]">
                  From copper-deg dum biryani to smoky live-charcoal grills and
                  hand-tossed Madurai parotta—scroll across our signature plates.
                </p>
              </RevealBlock>
            </div>

            <span className="micro-label text-[#9A8E82]">
              Scroll horizontally →
            </span>
          </div>

          {/* Dish Columns */}
          {SIGNATURE_SHOWCASE.map((dish) => (
            <article
              key={dish.number}
              data-cursor="Taste"
              className="flex w-[400px] shrink-0 flex-col justify-between border-r border-[rgba(244,238,229,0.12)] px-10 py-24 transition-colors hover:bg-[#15100D]/60"
            >
              <div className="flex items-center justify-between">
                <span className="micro-label text-[#9A8E82]">
                  N° {dish.number} · {dish.category}
                </span>
                <span className="font-serif text-xl italic text-[#E6A87C]">
                  ₹{dish.priceInr}
                </span>
              </div>

              {/* Circular Plated Dish */}
              <div className="relative mx-auto my-6 h-56 w-56 overflow-hidden rounded-full border border-[rgba(244,238,229,0.16)] bg-[#15100D]">
                <Image
                  src={dish.image}
                  alt={dish.imageAlt}
                  fill
                  sizes="224px"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="space-y-2.5">
                <h3 className="font-serif text-3xl font-normal text-[#F4EEE5]">
                  {dish.title}{" "}
                  <span className="italic text-[#E6A87C]">
                    {dish.italicAccent}
                  </span>
                </h3>
                <p className="text-sm leading-relaxed text-[#9A8E82]">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}

          {/* Closing CTA Column */}
          <div className="flex w-[380px] shrink-0 flex-col items-start justify-center px-12 py-24 space-y-6">
            <span className="micro-label text-[#E6A87C]">FULL SELECTION</span>
            <h3 className="font-serif text-4xl font-normal text-[#F4EEE5] leading-tight">
              Explore all 6{" "}
              <span className="italic text-[#E6A87C]">categories.</span>
            </h3>
            <Link
              href="/#menu"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F4EEE5] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C]"
            >
              Jump to Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Horizontal Touch Rail */}
      <div className="lg:hidden py-20 space-y-8">
        <div className="px-5 sm:px-8 space-y-3">
          <div className="flex items-center gap-3">
            <span className="micro-label text-[#E6A87C]">(04)</span>
            <span className="micro-label text-[#9A8E82]">SIGNATURE PLATES</span>
          </div>
          <h2 className="font-serif text-4xl font-normal text-[#F4EEE5]">
            Five kitchens,{" "}
            <span className="italic text-[#E6A87C]">one table.</span>
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 pb-4 no-scrollbar">
          {SIGNATURE_SHOWCASE.map((dish) => (
            <article
              key={dish.number}
              className="w-[290px] sm:w-[320px] shrink-0 snap-start border border-[rgba(244,238,229,0.12)] bg-[#15100D]/50 p-6 flex flex-col justify-between space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="micro-label text-[#9A8E82]">
                  N° {dish.number}
                </span>
                <span className="font-serif text-lg italic text-[#E6A87C]">
                  ₹{dish.priceInr}
                </span>
              </div>

              <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-full border border-[rgba(244,238,229,0.16)]">
                <Image
                  src={dish.image}
                  alt={dish.imageAlt}
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-normal text-[#F4EEE5]">
                  {dish.title}{" "}
                  <span className="italic text-[#E6A87C]">
                    {dish.italicAccent}
                  </span>
                </h3>
                <p className="text-xs leading-relaxed text-[#9A8E82]">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
