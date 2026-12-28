"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Volume2,
} from "lucide-react";
import { FACEBOOK_REELS } from "@/config/brand";

const REEL_VISUALS: Record<
  string,
  {
    cover: string;
    accent: string;
    tag: string;
    desc: string;
    categoryHref: string;
  }
> = {
  "reel-1": {
    cover: "/images/lineup-wood-6.jpg",
    accent: "#FFC107",
    tag: "Fresh Pour",
    desc: "Watch chilled fizz poured straight over ice at Jambira Talwandi Bhai.",
    categoryHref: "/flavors?cat=Masala%20Soda",
  },
  "reel-2": {
    cover: "/images/lineup-splash-6.jpg",
    accent: "#38BDF8",
    tag: "Litchi Splash",
    desc: "Cool mist, vibrant colour, and pure fruity refreshment in every glass.",
    categoryHref: "/flavors?cat=Refreshers",
  },
  "reel-3": {
    cover: "/images/mint-mojito-hero.jpg",
    accent: "#22C55E",
    tag: "Fan Favourite",
    desc: "Ice-cold fizzy blends crafted for instant chill on hot Punjab days.",
    categoryHref: "/flavors?cat=Mojito",
  },
};

export default function ReelsShowcase() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const activeReel = activeIndex !== null ? FACEBOOK_REELS[activeIndex] : null;
  const activeVisual = activeReel ? REEL_VISUALS[activeReel.id] : null;

  const openReel = (idx: number) => {
    setIframeLoaded(false);
    setActiveIndex(idx);
  };

  // Lock background scroll & enable Esc / Left / Right keys while modal is open
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setIframeLoaded(false);
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % FACEBOOK_REELS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setIframeLoaded(false);
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + FACEBOOK_REELS.length) % FACEBOOK_REELS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  const showPrev = () => {
    setIframeLoaded(false);
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + FACEBOOK_REELS.length) % FACEBOOK_REELS.length
    );
  };

  const showNext = () => {
    setIframeLoaded(false);
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % FACEBOOK_REELS.length
    );
  };

  return (
    <section
      id="reels"
      className="relative overflow-x-clip bg-[#F2FCFD] py-14 text-[#043640] sm:py-20 lg:py-24"
    >
      {/* Subtle Ambient Aqua Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#00A8B5]/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#FFC107]/15 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#065A69]/15 bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#008B99] shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFC107] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F59E0B]" />
              </span>
              Jambira Talwandi Bhai • Live Reels
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#043640] sm:text-5xl">
              Watch the Fizz{" "}
              <span className="text-[#008C9E]">In Action.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1B5965] sm:text-base">
              Tap any reel to watch right here in our player—no redirects unless
              you want to follow Jambira Talwandi Bhai on Facebook.
            </p>
          </div>

          <Link
            href="/flavors"
            className="group inline-flex items-center gap-2 rounded-full bg-[#043640] px-6 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-md transition hover:scale-[1.02] hover:bg-[#065A69]"
          >
            <Sparkles className="h-4 w-4 shrink-0" />
            Browse All 30 Flavours
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile Swipe Hint */}
        <p className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[#487E89] md:hidden">
          Swipe to explore reels
          <ArrowRight className="h-3.5 w-3.5 text-[#008C9E]" />
        </p>

        {/* Mobile Snap Carousel -> Desktop 3-Column Grid */}
        <div className="mt-3 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:gap-8">
          {FACEBOOK_REELS.map((reel, idx) => {
            const visual = REEL_VISUALS[reel.id] || {
              cover: "/images/mint-mojito-hero.jpg",
              accent: "#FFC107",
              tag: "Reel",
              desc: "Tap to play this chilled JAMBIRA reel right here.",
              categoryHref: "/flavors",
            };

            return (
              <motion.div
                key={reel.id}
                role="button"
                tabIndex={0}
                onClick={() => openReel(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openReel(idx);
                  }
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="group relative aspect-[9/14] w-[78vw] max-w-[320px] shrink-0 snap-center cursor-pointer overflow-hidden rounded-[2rem] border-2 border-[#065A69]/15 bg-[#043640] text-left shadow-xl transition-all duration-400 hover:-translate-y-2 hover:border-[#FFC107] hover:shadow-2xl md:aspect-[9/13] md:w-full md:max-w-none"
              >
                {/* Cover Artwork */}
                <Image
                  src={visual.cover}
                  alt={`${reel.title} — ${reel.subtitle}`}
                  fill
                  sizes="(max-width: 768px) 78vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Ocean-Teal Cinematic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#03262E] via-[#03262E]/30 to-[#03262E]/60 transition-opacity duration-300 group-hover:via-[#03262E]/20" />

                {/* Top Bar: Tag Pill + Views */}
                <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#043640] shadow-md"
                    style={{ backgroundColor: visual.accent }}
                  >
                    {visual.tag}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#043640]/70 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    <Eye className="h-3.5 w-3.5 text-[#FFC107]" />
                    {reel.views}
                  </span>
                </div>

                {/* Centered Pulsing Play Trigger */}
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                  <div className="relative flex h-20 w-20 items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full opacity-40 blur-md transition-transform duration-500 group-hover:scale-125"
                      style={{ backgroundColor: visual.accent }}
                    />
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/85 bg-[#043640]/75 text-white shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#FFC107] group-hover:bg-[#FFC107] group-hover:text-[#043640]">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                  </div>
                </div>

                {/* Bottom Card Info */}
                <div className="absolute inset-x-3.5 bottom-3.5 z-10 rounded-2xl border border-white/20 bg-[#043640]/80 p-4 backdrop-blur-md">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-[10px] font-bold uppercase tracking-widest text-[#FFC107]">
                        {reel.subtitle}
                      </p>
                      <h3 className="mt-0.5 truncate font-display text-lg font-extrabold text-white sm:text-xl">
                        {reel.title}
                      </h3>
                    </div>

                    {/* Optional External Facebook Shortcut */}
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${reel.title} on Facebook`}
                      title="Open on Facebook"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-md transition hover:scale-105"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-cyan-50/85">
                    {visual.desc}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFC107]">
                      <Volume2 className="h-3.5 w-3.5" />
                      Tap to Play Here
                    </span>
                    <span className="text-[11px] font-bold text-cyan-200/80">
                      {idx + 1} / {FACEBOOK_REELS.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* IN-SITE 9:16 VERTICAL REELS PLAYER MODAL */}
      <AnimatePresence>
        {activeReel && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeReel.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#021C22]/90 p-3 backdrop-blur-md sm:p-6"
          >
            {/* Desktop Prev Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous reel"
              className="mr-4 hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#043640]/80 text-white transition hover:border-[#FFC107] hover:bg-[#FFC107] hover:text-[#043640] md:flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Vertical Player Shell */}
            <motion.div
              key={activeReel.id}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-[400px] flex-col overflow-hidden rounded-3xl border border-white/25 bg-[#043640] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-3 border-b border-white/15 bg-[#03262E] px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-bold uppercase tracking-widest text-[#FFC107]">
                    {activeReel.subtitle} • {activeIndex + 1}/
                    {FACEBOOK_REELS.length}
                  </p>
                  <h3 className="truncate font-display text-sm font-extrabold text-white">
                    {activeReel.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close video player"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-[#FFC107] hover:text-[#043640]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Video Stage (Native MP4 preferred; Facebook iframe fallback with loader) */}
              <div className="relative aspect-[9/16] max-h-[64svh] w-full bg-[#02171C]">
                {activeReel.videoSrc ? (
                  <video
                    key={activeReel.videoSrc}
                    src={activeReel.videoSrc}
                    poster={activeVisual?.cover}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <>
                    {!iframeLoaded && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-cyan-100">
                        <Loader2 className="h-8 w-8 animate-spin text-[#FFC107]" />
                        <p className="text-xs font-semibold">
                          Loading Facebook Reel...
                        </p>
                        <p className="text-[11px] text-cyan-200/70">
                          If your browser blocks embeds, tap{" "}
                          <strong className="text-white">Facebook</strong>{" "}
                          below.
                        </p>
                      </div>
                    )}
                    <iframe
                      key={activeReel.embedUrl || activeReel.url}
                      src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
                        activeReel.embedUrl || activeReel.url
                      )}&show_text=false&t=0`}
                      title={activeReel.title}
                      onLoad={() => setIframeLoaded(true)}
                      className="relative z-10 h-full w-full border-0"
                      scrolling="no"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </>
                )}
              </div>

              {/* Modal Footer: Controls + Flavour Funnel + Optional Facebook Launch */}
              <div className="flex items-center justify-between gap-2 border-t border-white/15 bg-[#03262E] px-3.5 py-3">
                <div className="flex items-center gap-1.5 md:hidden">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous reel"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white active:scale-95"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next reel"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white active:scale-95"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <Link
                  href={activeVisual?.categoryHref || "/flavors"}
                  onClick={() => setActiveIndex(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC107] px-3.5 py-2 text-xs font-extrabold text-[#043640] shadow transition hover:scale-[1.02]"
                >
                  See Drinks
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={activeReel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] px-3.5 py-2 text-xs font-bold text-white shadow transition hover:opacity-95"
                >
                  Facebook
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            {/* Desktop Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next reel"
              className="ml-4 hidden h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#043640]/80 text-white transition hover:border-[#FFC107] hover:bg-[#FFC107] hover:text-[#043640] md:flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}