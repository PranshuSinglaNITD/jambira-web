"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Expand, X } from "lucide-react";

interface PopPhotoCardProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  accentColor?: string;
  badge?: string;
  captionTitle?: string;
  captionSub?: string;
  tiltDirection?: "left" | "right";
  priority?: boolean;
  maxWidthClass?: string;
}

export default function PopPhotoCard({
  src,
  alt,
  width,
  height,
  accentColor = "#FFC107",
  badge,
  captionTitle,
  captionSub,
  tiltDirection = "right",
  priority = false,
  maxWidthClass = "max-w-[380px]",
}: PopPhotoCardProps) {
  const [zoomed, setZoomed] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-160, 160], [8, -8]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-160, 160], [-8, 8]), {
    stiffness: 220,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const baseTilt = tiltDirection === "right" ? "rotate-[1.5deg]" : "-rotate-[1.5deg]";
  const backTilt = tiltDirection === "right" ? "-rotate-[3.5deg]" : "rotate-[3.5deg]";

  return (
    <>
      <motion.div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
        style={{ perspective: 1000 }}
        className={`group relative mx-auto w-full ${maxWidthClass}`}
      >
        {/* Dynamic Glow Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[2.4rem] opacity-30 blur-2xl transition-all duration-500 group-hover:scale-105 group-hover:opacity-60"
          style={{ backgroundColor: accentColor }}
        />

        {/* Layered Offset Backing Card (Fans out on hover) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[2rem] border-2 border-[#FFC107]/40 bg-[#00473E]/30 transition-transform duration-500 ${backTilt} group-hover:scale-[1.03] group-hover:rotate-0`}
        />

        {/* 3D Interactive Popping Photo Frame */}
        <motion.button
          type="button"
          onClick={() => setZoomed(true)}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className={`relative block w-full cursor-pointer overflow-hidden rounded-[2rem] border-2 border-white/25 bg-[var(--bg-card)] text-left shadow-[0_22px_50px_-12px_rgba(0,0,0,0.45)] transition-transform duration-500 ${baseTilt} group-hover:rotate-0 group-hover:-translate-y-2`}
        >
          {/* Floating Pop Badge */}
          {badge && (
            <span
              className="absolute top-3.5 left-3.5 z-20 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#03130F] shadow-lg"
              style={{ backgroundColor: accentColor }}
            >
              {badge}
            </span>
          )}

          {/* Expand Hint Pill */}
          <span className="absolute top-3.5 right-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white opacity-80 backdrop-blur-md transition group-hover:scale-110 group-hover:opacity-100">
            <Expand className="h-3.5 w-3.5" />
          </span>

          {/* Diagonal Glass Sheen Sweep on Hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />

          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {captionTitle && (
            <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3">
              <p className="font-display text-sm font-extrabold text-[var(--text-main)]">
                {captionTitle}
              </p>
              {captionSub && (
                <p className="text-xs text-[var(--text-subtle)]">{captionSub}</p>
              )}
            </div>
          )}
        </motion.button>
      </motion.div>

      {/* Click-to-Pop Lightbox Modal */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-lg overflow-hidden rounded-3xl border border-white/20 bg-black shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-[#FFC107] hover:text-[#00473E]"
              >
                <X className="h-5 w-5" />
              </button>
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                className="block max-h-[88vh] w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}