"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import gsap from "gsap";
import { RESTAURANT } from "@/data/restaurant";

interface IntroPreloaderProps {
  onComplete: () => void;
}

const ORBIT_PLATES = [
  {
    id: "biryani",
    src: "/images/dish-biryani.jpg",
    alt: "Mutton Dum Biryani",
    angleDeg: 0,
  },
  {
    id: "grill",
    src: "/images/dish-grill.jpg",
    alt: "Charcoal Al-Faham",
    angleDeg: 60,
  },
  {
    id: "chinese",
    src: "/images/dish-chinese.jpg",
    alt: "Schezwan Wok Rice",
    angleDeg: 120,
  },
  {
    id: "ghee-rice",
    src: "/images/dish-ghee-rice.jpg",
    alt: "Malabar Ghee Rice",
    angleDeg: 180,
  },
  {
    id: "parotta",
    src: "/images/dish-parotta.jpg",
    alt: "Madurai Bun Parotta",
    angleDeg: 240,
  },
  {
    id: "royal-biryani",
    src: "/images/hero-biryani.jpg",
    alt: "Royal Chicken Dum Biryani",
    angleDeg: 300,
  },
];

const emptySubscribe = () => () => {};

function getShouldSkipClient(): boolean {
  if (typeof window === "undefined") return false;
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem("arminar_intro_seen") === "1";
  } catch {
    alreadySeen = false;
  }
  return prefersReduced || alreadySeen;
}

export function IntroPreloader({ onComplete }: IntroPreloaderProps) {
  const shouldSkip = useSyncExternalStore(
    emptySubscribe,
    getShouldSkipClient,
    () => false
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRingRef = useRef<HTMLDivElement>(null);
  const [dismissed, setDismissed] = useState(false);

  const finishIntro = () => {
    if (dismissed) return;
    setDismissed(true);
    try {
      sessionStorage.setItem("arminar_intro_seen", "1");
    } catch {
      // ignore storage errors
    }

    if (!containerRef.current) {
      onComplete();
      return;
    }

    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 1.04,
      duration: 0.6,
      ease: "power3.inOut",
      onComplete: () => {
        onComplete();
      },
    });
  };

  useEffect(() => {
    if (shouldSkip) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          finishIntro();
        },
      });

      // 1. Center "AR Minar" name appears first
      tl.fromTo(
        ".preloader-brand",
        { opacity: 0, scale: 0.88, y: 12, filter: "blur(8px)" },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.65,
          ease: "power3.out",
        }
      )
        // Subtle orbital guide ring fades in
        .fromTo(
          ".preloader-guide-ring",
          { opacity: 0, scale: 0.75 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
          "-=0.35"
        )
        // 2. Circular food plates pop in around the AR Minar name
        .fromTo(
          ".preloader-plate-inner",
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "back.out(1.6)",
          },
          "-=0.3"
        )
        // 3. Spin the circular ring of plates around the AR Minar name
        .to(
          orbitRingRef.current,
          {
            rotation: 360,
            duration: 2.1,
            ease: "power2.inOut",
          },
          "-=0.45"
        )
        // Counter-rotate each plate so the dishes stay upright while orbiting
        .to(
          ".preloader-plate-inner",
          {
            rotation: -360,
            duration: 2.1,
            ease: "power2.inOut",
          },
          "<"
        )
        // 4. Plates expand & fade out smoothly before Hero reveals
        .to(
          ".preloader-plate-inner",
          {
            scale: 0.75,
            opacity: 0,
            duration: 0.4,
            stagger: 0.03,
            ease: "power2.in",
          },
          "-=0.2"
        )
        .to(
          ".preloader-brand",
          {
            scale: 1.06,
            opacity: 0,
            duration: 0.35,
            ease: "power2.in",
          },
          "-=0.25"
        );
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldSkip]);

  if (shouldSkip || dismissed) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading AR Minar Family Restaurant"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0C0908] px-6 py-7 sm:px-10 sm:py-9 text-[#F4EEE5] overflow-hidden"
    >
      {/* Ambient Warm Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(230,168,124,0.14)_0%,rgba(12,9,8,0)_58%)]"
      />

      {/* Top Row */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="micro-label text-[#9A8E82]">
          Pallikaranai · Chennai
        </span>
        <button
          type="button"
          onClick={finishIntro}
          className="micro-label rounded-full border border-[rgba(244,238,229,0.22)] px-4 py-2 text-[#F4EEE5] hover:border-[#E6A87C] hover:text-[#E6A87C] transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>

      {/* Center Stage: AR Minar Name + Orbiting Circular Food Plates */}
      <div className="relative z-10 flex flex-1 items-center justify-center">
        <div className="relative flex items-center justify-center h-[300px] w-[300px] sm:h-[420px] sm:w-[420px]">
          {/* Subtle Circular Guide Ring */}
          <div
            aria-hidden="true"
            className="preloader-guide-ring absolute inset-4 sm:inset-6 rounded-full border border-[rgba(230,168,124,0.22)]"
          />

          {/* Center Brand Name */}
          <div className="preloader-brand relative z-20 text-center px-4">
            <h1 className="font-serif text-4xl sm:text-6xl italic tracking-tight text-[#F4EEE5] leading-none">
              {RESTAURANT.shortName}
            </h1>
            <p className="mt-2 micro-label text-[#E6A87C]">
              Family Restaurant
            </p>
          </div>

          {/* Rotating Orbital Ring of Circular Food Plates */}
          <div
            ref={orbitRingRef}
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
          >
            {ORBIT_PLATES.map((plate) => (
              <div
                key={plate.id}
                style={{
                  transform: `rotate(${plate.angleDeg}deg)`,
                }}
                className="absolute inset-0 flex items-start justify-center"
              >
                <div className="preloader-plate-inner -mt-2 sm:-mt-3 h-16 w-16 sm:h-24 sm:w-24 rounded-full overflow-hidden border border-[rgba(230,168,124,0.55)] bg-[#15100D] shadow-[0_14px_34px_rgba(0,0,0,0.75)]">
                  <Image
                    src={plate.src}
                    alt={plate.alt}
                    width={96}
                    height={96}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="relative z-10 flex items-center justify-between text-xs text-[#9A8E82]">
        <span className="micro-label">7:00 AM – 1:00 AM IST</span>
        <span className="font-serif italic text-base text-[#E6A87C]">
          Slow Dum · Charcoal Grills
        </span>
      </div>
    </div>
  );
}
