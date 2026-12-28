"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Expand, X, ZoomIn, ImageOff } from "lucide-react";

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
  const [imgError, setImgError] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  // Reset error state if parent switches image src (e.g., model tabs)
  useEffect(() => {
    setImgError(false);
  }, [src]);

  // Lock background scroll & close on Escape while lightbox is open
  useEffect(() => {
    if (!zoomed) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [zoomed]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-160, 160], [7, -7]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-160, 160], [-7, 7]), {
    stiffness: 220,
    damping: 22,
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

  const baseTilt =
    tiltDirection === "right" ? "rotate-[1.4deg]" : "-rotate-[1.4deg]";
  const backTilt =
    tiltDirection === "right" ? "-rotate-[3.2deg]" : "rotate-[3.2deg]";

  const showFooter = Boolean(captionTitle || captionSub);

  return (
    <>
      <motion.div
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ type: "spring", stiffness: 170, damping: 20 }}
        style={{ perspective: 1000 }}
        className={`group relative mx-auto w-full ${maxWidthClass}`}
      >
        {/* Dynamic Glow Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-[2.4rem] opacity-25 blur-2xl transition-all duration-500 group-hover:scale-105 group-hover:opacity-55"
          style={{ backgroundColor: accentColor }}
        />

        {/* Layered Offset Backing Card (Ocean Teal + Citrus Gold Border) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[2rem] border-2 border-[#FFC107]/45 bg-[#043640]/35 transition-transform duration-500 ${backTilt} group-hover:scale-[1.03] group-hover:rotate-0`}
        />

        {/* 3D Interactive Popping Photo Frame */}
        <motion.button
          type="button"
          onClick={() => !imgError && setZoomed(true)}
          aria-label={`View full size: ${captionTitle || alt}`}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className={`relative block w-full cursor-pointer overflow-hidden rounded-[2rem] border-2 border-white/30 bg-[#043640] text-left shadow-[0_22px_50px_-14px_rgba(2,28,34,0.55)] transition-transform duration-500 active:scale-[0.985] ${baseTilt} group-hover:rotate-0 group-hover:-translate-y-2`}
        >
          {/* Floating Top-Left Pop Badge */}
          {badge && (
            <span
              className="absolute top-3.5 left-3.5 z-20 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#043640] shadow-lg"
              style={{ backgroundColor: accentColor }}
            >
              {badge}
            </span>
          )}

          {/* Top-Right Expand Pill */}
          {!imgError && (
            <span className="absolute top-3.5 right-3.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#043640]/75 text-white shadow-md backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:border-[#FFC107] group-hover:bg-[#FFC107] group-hover:text-[#043640]">
              <Expand className="h-3.5 w-3.5" />
            </span>
          )}

          {/* Diagonal Glass Sheen Sweep on Hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />

          {/* Image or Graceful Missing-Asset Fallback */}
          {imgError ? (
            <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#044D5A] to-[#032D36] px-6 text-center text-cyan-100/80">
              <ImageOff className="h-8 w-8 text-[#FFC107]" />
              <p className="font-display text-sm font-bold text-white">
                {captionTitle || badge || "JAMBIRA Visual"}
              </p>
              <p className="text-[11px] text-cyan-200/70">
                Add <code className="text-[#FFC107]">{src}</code> inside{" "}
                <code>public/</code>
              </p>
            </div>
          ) : (
            <div className="relative overflow-hidden bg-[#032D36]">
              <Image
                src={src}
                alt={alt}
                width={width}
                height={height}
                priority={priority}
                sizes="(max-width: 640px) 85vw, 380px"
                onError={() => setImgError(true)}
                className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          )}

          {/* High-Contrast Caption Footer (Works cleanly with captionTitle, captionSub, or both) */}
          {showFooter && (
            <div className="flex items-center justify-between gap-3 border-t border-white/15 bg-[#032E37] px-4 py-3 text-white">
              <div className="min-w-0">
                {captionTitle && (
                  <p className="truncate font-display text-sm font-extrabold text-white">
                    {captionTitle}
                  </p>
                )}
                {captionSub && (
                  <p
                    className={`truncate text-xs ${
                      captionTitle
                        ? "text-cyan-100/80"
                        : "font-semibold text-cyan-50/90"
                    }`}
                  >
                    {captionSub}
                  </p>
                )}
              </div>

              {!imgError && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFC107] transition group-hover:bg-[#FFC107] group-hover:text-[#043640]">
                  <ZoomIn className="h-3 w-3" />
                  Zoom
                </span>
              )}
            </div>
          )}
        </motion.button>
      </motion.div>

      {/* Portal Lightbox Modal (Never clipped by parent overflow/transforms) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {zoomed && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={captionTitle || alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setZoomed(false)}
                className="fixed inset-0 z-[120] flex items-center justify-center bg-[#021C22]/92 p-3 backdrop-blur-md sm:p-6"
              >
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 280, damping: 25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/25 bg-[#043640] shadow-2xl"
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-3 border-b border-white/15 bg-[#03262E] px-4 py-3">
                    <div className="min-w-0">
                      {badge && (
                        <p className="truncate text-[10px] font-extrabold uppercase tracking-widest text-[#FFC107]">
                          {badge}
                        </p>
                      )}
                      <p className="truncate font-display text-sm font-extrabold text-white">
                        {captionTitle || alt}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setZoomed(false)}
                      aria-label="Close full-size preview"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#FFC107] hover:text-[#043640]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Full-Clarity Image Stage */}
                  <div className="flex flex-1 items-center justify-center overflow-auto bg-[#02171C] p-2 sm:p-4">
                    <Image
                      src={src}
                      alt={alt}
                      width={width}
                      height={height}
                      sizes="(max-width: 768px) 95vw, 672px"
                      className="block max-h-[78svh] w-auto max-w-full rounded-xl object-contain"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}