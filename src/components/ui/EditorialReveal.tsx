"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function FramedEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="relative inline-flex items-center border border-[rgba(244,238,229,0.2)] bg-[#15100D]/80 px-4 py-1.5">
      <span
        aria-hidden="true"
        className="absolute -top-[2.5px] -left-[2.5px] h-1 w-1 rounded-full bg-[#E6A87C]"
      />
      <span
        aria-hidden="true"
        className="absolute -top-[2.5px] -right-[2.5px] h-1 w-1 rounded-full bg-[#E6A87C]"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-[2.5px] -left-[2.5px] h-1 w-1 rounded-full bg-[#E6A87C]"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-[2.5px] -right-[2.5px] h-1 w-1 rounded-full bg-[#E6A87C]"
      />
      <span className="micro-label text-[#E6A87C]">{children}</span>
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Reference-inspired line/block masked upward reveal synchronized to scroll.
 */
export function RevealBlock({
  children,
  className = "",
  delay = 0,
}: RevealBlockProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !wrapperRef.current || !innerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        innerRef.current,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
