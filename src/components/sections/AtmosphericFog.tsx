"use client";

import { useEffect, useRef } from "react";

interface AtmosphericFogProps {
  /** 0..1 scroll progress to subtly modulate fog drift */
  scrollProgressRef?: React.MutableRefObject<number>;
}

interface FogPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  rotation: number;
  vRot: number;
  layer: 0 | 1 | 2;
}

/**
 * Renders multi-layered, organic billowing smoke/fog on a lightweight HTML5 Canvas
 * using a pre-rendered soft cloud sprite so per-frame cost is minimal.
 */
export function AtmosphericFog({ scrollProgressRef }: AtmosphericFogProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Pre-render a soft organic multi-lobe cloud sprite once offscreen
    const spriteSize = 320;
    const sprite = document.createElement("canvas");
    sprite.width = spriteSize;
    sprite.height = spriteSize;
    const sCtx = sprite.getContext("2d");
    if (!sCtx) return;

    const lobes = [
      { x: 0.5, y: 0.5, r: 0.45, a: 0.24 },
      { x: 0.38, y: 0.44, r: 0.32, a: 0.16 },
      { x: 0.62, y: 0.48, r: 0.3, a: 0.15 },
      { x: 0.48, y: 0.62, r: 0.31, a: 0.14 },
    ];

    for (const lobe of lobes) {
      const cx = lobe.x * spriteSize;
      const cy = lobe.y * spriteSize;
      const cr = lobe.r * spriteSize;
      const grad = sCtx.createRadialGradient(cx, cy, 0, cx, cy, cr);
      grad.addColorStop(0, `rgba(214, 198, 182, ${lobe.a})`);
      grad.addColorStop(0.45, `rgba(176, 152, 132, ${lobe.a * 0.45})`);
      grad.addColorStop(1, "rgba(12, 9, 8, 0)");
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(cx, cy, cr, 0, Math.PI * 2);
      sCtx.fill();
    }

    let width = 0;
    let height = 0;
    const puffs: FogPuff[] = [];

    const initPuffs = () => {
      puffs.length = 0;
      const count = width < 768 ? 12 : 20;
      for (let i = 0; i < count; i++) {
        const layer = (i % 3) as 0 | 1 | 2;
        const baseRadius =
          layer === 0
            ? Math.max(width, height) * 0.36
            : layer === 1
            ? Math.max(width, height) * 0.26
            : Math.max(width, height) * 0.2;

        puffs.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (0.14 + Math.random() * 0.22) * (layer === 2 ? 1.35 : 1) * (Math.random() > 0.25 ? 1 : -1),
          vy: (Math.random() - 0.5) * 0.12,
          radius: baseRadius * (0.75 + Math.random() * 0.5),
          alpha: layer === 0 ? 0.26 : layer === 1 ? 0.2 : 0.13,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.0008,
          layer,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initPuffs();
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let lastScroll = 0;

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle warm ember ambient under-glow on the left-center & behind turntable
      const glow = ctx.createRadialGradient(
        width * 0.65,
        height * 0.5,
        0,
        width * 0.65,
        height * 0.5,
        Math.max(width, height) * 0.55
      );
      glow.addColorStop(0, "rgba(120, 68, 36, 0.20)");
      glow.addColorStop(0.55, "rgba(62, 36, 22, 0.08)");
      glow.addColorStop(1, "rgba(12, 9, 8, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const currentScroll = scrollProgressRef?.current ?? 0;
      const scrollDelta = currentScroll - lastScroll;
      lastScroll = currentScroll;

      for (const p of puffs) {
        if (animate) {
          p.x += p.vx + scrollDelta * (p.layer + 1) * 180;
          p.y += p.vy - scrollDelta * (p.layer + 1) * 60;
          p.rotation += p.vRot;

          const pad = p.radius * 0.8;
          if (p.x > width + pad) p.x = -pad;
          if (p.x < -pad) p.x = width + pad;
          if (p.y > height + pad) p.y = -pad;
          if (p.y < -pad) p.y = height + pad;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.drawImage(sprite, -p.radius, -p.radius, p.radius * 2, p.radius * 2);
        ctx.restore();
      }
    };

    if (prefersReduced) {
      drawFrame(false);
    } else {
      const loop = () => {
        drawFrame(true);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [scrollProgressRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-95"
      />
      {/* Subtle dark edge vignette so typography stays crisp while marble veins shine through */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 65% 50%, transparent 30%, rgba(12, 9, 8, 0.36) 85%, rgba(12, 9, 8, 0.55) 100%)",
        }}
      />
    </div>
  );
}
