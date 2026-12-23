"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Hand, RotateCcw, Sparkles } from "lucide-react";

interface FrostedGlassWipeProps {
  imageSrc: string;
  etchedTitle?: string;
}

export function FrostedGlassWipe({
  imageSrc,
  etchedTitle = "Step inside",
}: FrostedGlassWipeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasWiped, setHasWiped] = useState(false);
  const [isCleared, setIsCleared] = useState(false);

  const renderFrost = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, width, height);

    // Draw blurred underlying room image into frost layer if loaded
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const boxAspect = width / height;
      let drawW = width;
      let drawH = height;
      let drawX = 0;
      let drawY = 0;
      if (imgAspect > boxAspect) {
        drawW = height * imgAspect;
        drawX = (width - drawW) / 2;
      } else {
        drawH = width / imgAspect;
        drawY = (height - drawH) / 2;
      }

      ctx.save();
      ctx.filter = "blur(20px) saturate(0.85) brightness(0.75)";
      ctx.drawImage(img, drawX - 20, drawY - 20, drawW + 40, drawH + 40);
      ctx.restore();
    } else {
      ctx.fillStyle = "rgba(24, 21, 20, 0.92)";
      ctx.fillRect(0, 0, width, height);
    }

    // Cool condensation / steamed-glass tint
    const frostGrad = ctx.createLinearGradient(0, 0, 0, height);
    frostGrad.addColorStop(0, "rgba(182, 194, 202, 0.30)");
    frostGrad.addColorStop(0.5, "rgba(148, 160, 168, 0.24)");
    frostGrad.addColorStop(1, "rgba(20, 16, 14, 0.42)");
    ctx.fillStyle = frostGrad;
    ctx.fillRect(0, 0, width, height);

    // Etched italic serif invitation written in the condensation
    const fontSize = Math.max(44, Math.min(118, width * 0.11));
    ctx.save();
    ctx.font = `italic 400 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(230, 168, 124, 0.48)";
    ctx.fillText(etchedTitle, width / 2, height * 0.36);
    ctx.restore();

    setIsCleared(false);
    setHasWiped(false);
    lastPointRef.current = null;
  }, [etchedTitle]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setIsCleared(true));
      return () => cancelAnimationFrame(raf);
    }

    const img = new window.Image();
    img.src = imageSrc;
    img.onload = () => {
      imgRef.current = img;
      renderFrost();
    };
    if (img.complete) {
      imgRef.current = img;
      renderFrost();
    }

    const handleResize = () => renderFrost();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imageSrc, renderFrost]);

  const wipeAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || isCleared) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const radius = Math.max(54, Math.min(96, rect.width * 0.085));
    const prev = lastPointRef.current ?? { x, y };
    const dx = x - prev.x;
    const dy = y - prev.y;
    const dist = Math.hypot(dx, dy);
    const steps = Math.max(1, Math.ceil(dist / (radius * 0.25)));

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const px = prev.x + dx * t;
      const py = prev.y + dy * t;
      const grad = ctx.createRadialGradient(px, py, radius * 0.15, px, py, radius);
      grad.addColorStop(0, "rgba(0, 0, 0, 0.95)");
      grad.addColorStop(0.55, "rgba(0, 0, 0, 0.55)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    lastPointRef.current = { x, y };
    if (!hasWiped) setHasWiped(true);
  };

  return (
    <div className="absolute inset-0 z-10">
      <canvas
        ref={canvasRef}
        aria-label="Interactive frosted glass covering dining room view"
        onPointerEnter={(e) => {
          lastPointRef.current = null;
          wipeAt(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => wipeAt(e.clientX, e.clientY)}
        onPointerDown={(e) => {
          lastPointRef.current = null;
          wipeAt(e.clientX, e.clientY);
        }}
        onPointerLeave={() => {
          lastPointRef.current = null;
        }}
        className={`h-full w-full touch-pan-y cursor-crosshair transition-opacity duration-700 ${
          isCleared ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      />

      {/* Bottom controls bar (non-overlapping on mobile & desktop) */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-8 sm:bottom-6 z-20 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 rounded-full border border-[rgba(244,238,229,0.22)] bg-[#0C0908]/78 px-3.5 py-2 backdrop-blur-md">
          <Hand className="h-3.5 w-3.5 shrink-0 text-[#E6A87C]" />
          <span className="micro-label text-[#F4EEE5] sm:hidden">
            {isCleared ? "Cleared" : "Wipe glass"}
          </span>
          <span className="micro-label text-[#F4EEE5] hidden sm:inline">
            {isCleared
              ? "Glass cleared"
              : hasWiped
              ? "Keep wiping to reveal more"
              : "Wipe the glass to look inside"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (isCleared) {
              renderFrost();
            } else {
              setIsCleared(true);
            }
          }}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,238,229,0.24)] bg-[#0C0908]/82 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4EEE5] backdrop-blur-md transition-colors hover:border-[#E6A87C] hover:text-[#E6A87C] min-h-[40px] shrink-0"
        >
          {isCleared ? (
            <>
              <RotateCcw className="h-3.5 w-3.5 text-[#E6A87C]" />
              Mist Glass
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5 text-[#E6A87C]" />
              Clear Glass
            </>
          )}
        </button>
      </div>
    </div>
  );
}
