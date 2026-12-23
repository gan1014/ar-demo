"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { FrostedGlassWipe } from "@/components/ui/FrostedGlassWipe";
import { FramedEyebrow, RevealBlock } from "@/components/ui/EditorialReveal";

gsap.registerPlugin(ScrollTrigger);

export function RoomReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLSpanElement>(null);
  const rightTextRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 35%",
            scrub: true,
          },
        });

        tl.fromTo(
          archRef.current,
          { scale: 0.84, borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px" },
          { scale: 1, borderTopLeftRadius: "14px", borderTopRightRadius: "14px", ease: "none" },
          0
        )
          .fromTo(
            leftTextRef.current,
            { x: 0 },
            { x: -32, ease: "none" },
            0
          )
          .fromTo(
            rightTextRef.current,
            { x: 0 },
            { x: 32, ease: "none" },
            0
          );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-24 sm:py-36 border-b border-[rgba(244,238,229,0.12)] overflow-hidden editorial-grid-lines"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex justify-center mb-8">
          <RevealBlock>
            <FramedEyebrow>(05) THE DINING ROOM</FramedEyebrow>
          </RevealBlock>
        </div>

        {/* Split Headline */}
        <h2 className="font-serif text-[clamp(2.4rem,6vw,5rem)] font-normal leading-none text-center mb-10 sm:mb-14">
          <span ref={leftTextRef} className="inline-block text-[#F4EEE5] mr-3">
            More than
          </span>
          <span
            ref={rightTextRef}
            className="inline-block italic text-[#E6A87C]"
          >
            just dining.
          </span>
        </h2>

        {/* Arch-to-Wide Portal with Interactive Steamed Glass Wipe */}
        <div className="mx-auto max-w-[1080px]">
          <div
            ref={archRef}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden arch-mask border border-[rgba(244,238,229,0.18)] bg-[#15100D]"
          >
            <Image
              src="/images/room-ambience.jpg"
              alt="Warmly lit family dining hall at AR Minar Family Restaurant in Pallikaranai"
              fill
              sizes="(max-width: 1200px) 94vw, 1080px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0908]/80 via-[#0C0908]/20 to-transparent" />

            {/* Interior Invitation Content Revealed Beneath the Frost */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <p className="font-serif text-2xl sm:text-4xl italic text-[#F4EEE5] drop-shadow-md max-w-xl">
                Unhurried tables for late-night Pallikaranai gatherings.
              </p>
              <p className="micro-label text-[#E6A87C] mt-3">
                {RESTAURANT.hours.days} · {RESTAURANT.hours.display} ·{" "}
                {RESTAURANT.location.neighborhood}
              </p>
              <a
                href={RESTAURANT.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[#F4EEE5] px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C]"
              >
                Visit Pallikaranai
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Interactive Steamed / Frosted Glass Canvas Overlay */}
            <FrostedGlassWipe
              imageSrc="/images/room-ambience.jpg"
              etchedTitle="Step inside"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
