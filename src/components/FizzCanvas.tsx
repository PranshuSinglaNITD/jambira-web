"use client";

import { useEffect, useRef } from "react";

interface FizzCanvasProps {
  accentColor?: string;
}

export default function FizzCanvas({ accentColor = "#FFC107" }: FizzCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const isMobile = window.innerWidth < 768;
    const bubbleCount = isMobile ? 24 : 55;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const bubbles = Array.from({ length: bubbleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 4.5 + 1.5,
      speedY: Math.random() * 1.1 + 0.35,
      wobble: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.4 + 0.12,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const b of bubbles) {
        b.y -= b.speedY;
        b.wobble += 0.02;
        const xOffset = Math.sin(b.wobble) * 0.6;
        b.x += xOffset;

        if (b.y < -10) {
          b.y = canvas.height + 10;
          b.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = accentColor;
        ctx.globalAlpha = b.opacity;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // tiny specular highlight
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = b.opacity + 0.15;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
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