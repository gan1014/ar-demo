"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isDesktopFine =
      window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!isDesktopFine || prefersReduced) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const customTarget = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest("a, button") as HTMLElement | null;

      if (customTarget) {
        setLabel(customTarget.dataset.cursor || "");
      } else if (interactive) {
        setLabel("");
      } else {
        setLabel(null);
      }
    };

    const handleLeave = () => setIsVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!isVisible) return null;

  const isHovering = label !== null;
  const hasText = Boolean(label && label.length > 0);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] hidden lg:block"
    >
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-[#E6A87C] transition-opacity duration-200"
        style={{ opacity: hasText ? 0 : 1 }}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center ${
          hasText
            ? "h-16 w-16 bg-[#F4EEE5] border-[#F4EEE5] text-[#0C0908]"
            : isHovering
            ? "h-10 w-10 border-[#E6A87C]/70 bg-[#E6A87C]/10"
            : "h-7 w-7 border-[#F4EEE5]/35 bg-transparent"
        }`}
      >
        {hasText && (
          <span className="text-[10px] font-medium uppercase tracking-[0.14em]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
