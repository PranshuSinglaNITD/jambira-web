"use client";

import { useEffect, useRef } from "react";

interface FizzCanvasProps {
  accentColor?: string;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  speedY: number;
  vx: number;
  wobble: number;
  wobbleSpeed: number;
  opacity: number;
}

export default function FizzCanvas({
  accentColor = "#FFFFFF",
}: FizzCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    let animationId: number | null = null;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let bubbles: Bubble[] = [];

    const pointer = { x: -9999, y: -9999, active: false };

    const createBubbles = (w: number, h: number): Bubble[] => {
      const area = w * h;
      const isCompact = w < 768;
      // Scale bubble density smoothly by section area instead of hardcoded screen width
      const count = Math.max(
        14,
        Math.min(isCompact ? 28 : 58, Math.round(area / 22000))
      );

      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 4.2 + 1.4,
        speedY: Math.random() * 0.95 + 0.3,
        vx: 0,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: Math.random() * 0.018 + 0.012,
        opacity: Math.random() * 0.34 + 0.14,
      }));
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (const b of bubbles) {
        if (animate) {
          b.y -= b.speedY;
          b.wobble += b.wobbleSpeed;

          // Subtle cursor fizz push on desktop pointers
          if (pointer.active) {
            const dx = b.x - pointer.x;
            const dy = b.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const radius = 110;
            if (distSq > 0 && distSq < radius * radius) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 0.65;
              b.vx += (dx / dist) * force;
              b.y += (dy / dist) * force * 0.4;
            }
          }

          b.vx *= 0.94;
          b.x += Math.sin(b.wobble) * 0.45 + b.vx;

          if (b.y < -b.r - 8) {
            b.y = height + b.r + Math.random() * 18;
            b.x = Math.random() * width;
            b.vx = 0;
          }
          if (b.x < -12) b.x = width + 12;
          if (b.x > width + 12) b.x = -12;
        }

        // Soft translucent bubble fill
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = accentColor;
        ctx.globalAlpha = b.opacity * 0.22;
        ctx.fill();

        // Crisp rim
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = b.opacity;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Specular glassy highlight
        ctx.beginPath();
        ctx.arc(
          b.x - b.r * 0.32,
          b.y - b.r * 0.32,
          Math.max(0.6, b.r * 0.26),
          0,
          Math.PI * 2
        );
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = Math.min(0.85, b.opacity + 0.24);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bubbles = createBubbles(width, height);
      if (prefersReducedMotion) {
        drawFrame(false);
      }
    };

    const startLoop = () => {
      if (prefersReducedMotion || animationId !== null || !isVisible) return;
      const tick = () => {
        if (!isVisible) {
          animationId = null;
          return;
        }
        drawFrame(true);
        animationId = requestAnimationFrame(tick);
      };
      animationId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
    };

    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Pause animation automatically when scrolled out of viewport
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    const handlePointerMove = (e: MouseEvent) => {
      if (!isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    if (hasFinePointer && !prefersReducedMotion) {
      window.addEventListener("mousemove", handlePointerMove, { passive: true });
      window.addEventListener("mouseout", handlePointerLeave);
    }

    if (!prefersReducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseout", handlePointerLeave);
    };
  }, [accentColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}