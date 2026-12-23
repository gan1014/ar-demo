"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_TOKENS = [
  { text: "True", accent: false },
  { text: "biryani", accent: true },
  { text: "cannot", accent: false },
  { text: "be", accent: false },
  { text: "rushed.", accent: false },
  { text: "We", accent: false },
  { text: "seal", accent: false },
  { text: "every", accent: false },
  { text: "copper", accent: true },
  { text: "handi", accent: true },
  { text: "over", accent: false },
  { text: "glowing", accent: false },
  { text: "embers", accent: false },
  { text: "so", accent: false },
  { text: "Chennai", accent: false },
  { text: "families", accent: false },
  { text: "gather", accent: false },
  { text: "well", accent: false },
  { text: "past", accent: false },
  { text: "midnight.", accent: true },
];

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".manifesto-word",
        { opacity: 0.16, filter: "blur(7px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "center 40%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        ".manifesto-bridge-line",
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "center 50%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative pt-24 sm:pt-36 pb-10 sm:pb-14 editorial-grid-lines"
    >
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8 lg:px-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="micro-label text-[#E6A87C]">(02)</span>
          <span className="micro-label text-[#9A8E82]">OUR PHILOSOPHY</span>
        </div>

        <blockquote className="font-serif text-[clamp(2rem,4.5vw,3.9rem)] font-normal leading-[1.16] tracking-[-0.015em]">
          {MANIFESTO_TOKENS.map((token, idx) => (
            <span
              key={idx}
              className={`manifesto-word inline-block mr-[0.26em] ${
                token.accent ? "italic text-[#E6A87C]" : "text-[#F4EEE5]"
              }`}
            >
              {token.text}
            </span>
          ))}
        </blockquote>

        {/* Rotating Chennai Seal */}
        <div className="mt-14 flex justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="h-full w-full animate-spin-slow"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="seal-circle"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#9A8E82"
                fontSize="9.5"
                letterSpacing="3.2"
                className="uppercase font-sans"
              >
                <textPath href="#seal-circle">
                  AR MINAR · PALLIKARANAI · CHENNAI ·
                </textPath>
              </text>
            </svg>
            <span className="absolute font-serif text-lg italic text-[#E6A87C]">
              AR
            </span>
          </div>
        </div>

        {/* Continuous Vertical Hairline Bridge into Visit Section */}
        <div className="mt-10 flex justify-center" aria-hidden="true">
          <div className="manifesto-bridge-line h-16 sm:h-20 w-px bg-gradient-to-b from-[#E6A87C]/60 to-[rgba(244,238,229,0.16)]" />
        </div>
      </div>
    </section>
  );
}
