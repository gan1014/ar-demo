"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { RESTAURANT } from "@/data/restaurant";

const STAGES = ["Soaking", "Layering", "Simmering", "Serving"];

interface IntroPreloaderProps {
  onComplete: () => void;
}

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
  const archPathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const [count, setCount] = useState(1);
  const [stageIndex, setStageIndex] = useState(0);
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
      yPercent: -100,
      duration: 0.65,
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
      const counterObj = { val: 1 };

      if (archPathRef.current) {
        const length = archPathRef.current.getTotalLength();
        gsap.set(archPathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(archPathRef.current, {
          strokeDashoffset: 0,
          duration: 1.9,
          ease: "power2.inOut",
        });
      }

      if (dotRef.current) {
        gsap.fromTo(
          dotRef.current,
          { scale: 0, opacity: 0, transformOrigin: "center" },
          { scale: 1, opacity: 1, duration: 0.5, delay: 0.15, ease: "back.out(2)" }
        );
      }

      gsap.to(counterObj, {
        val: 100,
        duration: 2.0,
        ease: "power2.out",
        onUpdate: () => {
          const current = Math.round(counterObj.val);
          setCount(current);
          if (current < 26) setStageIndex(0);
          else if (current < 55) setStageIndex(1);
          else if (current < 84) setStageIndex(2);
          else setStageIndex(3);
        },
        onComplete: () => {
          gsap.delayedCall(0.18, finishIntro);
        },
      });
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
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0C0908] px-6 py-7 sm:px-10 sm:py-9 text-[#F4EEE5]"
    >
      {/* Top Row */}
      <div className="flex items-center justify-between">
        <span className="font-serif text-xl sm:text-2xl italic text-[#F4EEE5]">
          {RESTAURANT.shortName}
        </span>
        <div className="flex items-center gap-5">
          <span className="hidden sm:inline micro-label text-[#9A8E82]">
            Pallikaranai · Chennai
          </span>
          <button
            type="button"
            onClick={finishIntro}
            className="micro-label rounded-full border border-[rgba(244,238,229,0.22)] px-4 py-2 text-[#F4EEE5] hover:border-[#E6A87C] hover:text-[#E6A87C] transition-colors"
          >
            Skip Intro
          </button>
        </div>
      </div>

      {/* Center Arch Draw */}
      <div className="flex items-center justify-center">
        <svg
          width="150"
          height="210"
          viewBox="0 0 150 210"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          <path
            ref={archPathRef}
            d="M 15 198 L 15 80 C 15 38 42 12 75 12 C 108 12 135 38 135 80 L 135 198 Z"
            stroke="#E6A87C"
            strokeWidth="1.2"
          />
          <circle ref={dotRef} cx="75" cy="94" r="3.5" fill="#E6A87C" />
        </svg>
      </div>

      {/* Bottom Row */}
      <div className="flex items-end justify-between">
        <div>
          <span className="micro-label text-[#9A8E82] block mb-1">
            Kitchen Craft
          </span>
          <p className="font-serif text-2xl sm:text-3xl italic text-[#E6A87C]">
            {STAGES[stageIndex]}...
          </p>
        </div>
        <div className="font-serif text-5xl sm:text-7xl font-normal tracking-tight text-[#F4EEE5] tabular-nums">
          {String(count).padStart(3, "0")}
        </div>
      </div>
    </div>
  );
}
