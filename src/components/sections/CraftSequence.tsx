"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CRAFT_STAGES } from "@/data/restaurant";

gsap.registerPlugin(ScrollTrigger);

export function CraftSequence() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: "top top",
          end: "+=2400",
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              CRAFT_STAGES.length - 1,
              Math.floor(self.progress * CRAFT_STAGES.length)
            );
            setActiveIndex(idx);
          },
        });
      }
    );

    return () => mm.revert();
  }, []);

  const currentStage = CRAFT_STAGES[activeIndex];

  return (
    <section
      ref={containerRef}
      className="relative border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]/20"
    >
      {/* Desktop Pinned Split-Screen */}
      <div className="hidden lg:flex min-h-screen items-center">
        <div className="mx-auto w-full max-w-[1440px] px-12 grid grid-cols-12 gap-12 items-center">
          {/* Left Stage Copy */}
          <div className="col-span-6 space-y-8">
            <div className="flex items-center justify-between border-b border-[rgba(244,238,229,0.12)] pb-4">
              <div className="flex items-center gap-3">
                <span className="micro-label text-[#E6A87C]">(03)</span>
                <span className="micro-label text-[#9A8E82]">
                  CULINARY CRAFT
                </span>
              </div>
              <span className="micro-label text-[#F4EEE5]">
                {currentStage.index}/04
              </span>
            </div>

            <div className="flex items-baseline gap-6">
              <span className="font-serif text-[7.5rem] leading-none outline-numeral select-none">
                {currentStage.index}
              </span>
              <span className="micro-label text-[#E6A87C]">
                {currentStage.label}
              </span>
            </div>

            <h2 className="font-serif text-5xl font-normal leading-[1.08] text-[#F4EEE5]">
              {currentStage.title}{" "}
              <span className="italic text-[#E6A87C]">
                {currentStage.italicWord}
              </span>
            </h2>

            <p className="max-w-md text-base leading-relaxed text-[#9A8E82]">
              {currentStage.description}
            </p>

            {/* Step Indicator Pills */}
            <div className="flex items-center gap-2 pt-2">
              {CRAFT_STAGES.map((stage, idx) => (
                <button
                  key={stage.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View craft stage ${stage.index}: ${stage.label}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-10 bg-[#E6A87C]"
                      : "w-3 bg-[rgba(244,238,229,0.2)] hover:bg-[rgba(244,238,229,0.4)]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Arch-Masked Photo */}
          <div className="col-span-6 flex justify-end">
            <div className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden arch-mask border border-[rgba(244,238,229,0.16)] bg-[#15100D]">
              {CRAFT_STAGES.map((stage, idx) => (
                <Image
                  key={stage.index}
                  src={stage.image}
                  alt={stage.imageAlt}
                  fill
                  sizes="460px"
                  className={`object-cover transition-opacity duration-500 ${
                    idx === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0908]/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Stacked Layout */}
      <div className="lg:hidden mx-auto max-w-[720px] px-5 py-20 space-y-12">
        <div className="flex items-center gap-3">
          <span className="micro-label text-[#E6A87C]">(03)</span>
          <span className="micro-label text-[#9A8E82]">CULINARY CRAFT</span>
        </div>

        <div className="space-y-12">
          {CRAFT_STAGES.map((stage) => (
            <article
              key={stage.index}
              className="space-y-5 border-b border-[rgba(244,238,229,0.12)] pb-10 last:border-b-0"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden arch-mask border border-[rgba(244,238,229,0.14)]">
                <Image
                  src={stage.image}
                  alt={stage.imageAlt}
                  fill
                  sizes="(max-width: 768px) 92vw, 680px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-baseline justify-between">
                <span className="micro-label text-[#E6A87C]">{stage.label}</span>
                <span className="font-serif text-3xl outline-numeral">
                  {stage.index}/04
                </span>
              </div>
              <h2 className="font-serif text-3xl font-normal text-[#F4EEE5]">
                {stage.title}{" "}
                <span className="italic text-[#E6A87C]">
                  {stage.italicWord}
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-[#9A8E82]">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
