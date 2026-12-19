"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, ExternalLink, Sparkles, ArrowRight, Eye } from "lucide-react";
import { FACEBOOK_REELS } from "@/config/brand";

const REEL_VISUALS: Record<
  string,
  { cover: string; accent: string; tag: string; desc: string }
> = {
  "reel-1": {
    cover: "/images/lineup-wood-6.jpg",
    accent: "#FFC107",
    tag: "Fresh Pour",
    desc: "Watch chilled fizz poured straight over ice at Jambira Talwandi Bhai.",
  },
  "reel-2": {
    cover: "/images/lineup-splash-6.jpg",
    accent: "#38BDF8",
    tag: "Litchi Splash",
    desc: "Cool mist, vibrant colour, and pure fruity refreshment in every glass.",
  },
  "reel-3": {
    cover: "/images/mint-mojito-hero.jpg",
    accent: "#22C55E",
    tag: "Fan Favourite",
    desc: "Ice-cold fizzy blends crafted for instant chill on hot Punjab days.",
  },
};

export default function ReelsShowcase() {
  return (
    <section
      id="reels"
      className="relative bg-[var(--bg-main)] py-16 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
              <Play className="h-3.5 w-3.5 fill-current" />
              Jambira Talwandi Bhai • Facebook Reels
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[var(--text-main)] sm:text-5xl">
              Watch the Fizz{" "}
              <span className="text-[var(--accent-emerald)]">In Action.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              See real pours, icy splashes, and chilled JAMBIRA™ drinks straight from
              our Facebook Reels. Tap any card to watch full-screen on Facebook.
            </p>
          </div>

          <Link
            href="/flavors"
            className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-3 text-sm font-bold text-[var(--text-main)] shadow-sm transition hover:bg-[#00473E] hover:text-[#FFC107] dark:hover:bg-[#FFC107] dark:hover:text-[#00473E]"
          >
            <Sparkles className="h-4 w-4 text-[var(--accent-text)] group-hover:text-current" />
            Browse All 30 Flavours
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Large Vertical Reel Cards */}
        <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {FACEBOOK_REELS.map((reel, idx) => {
            const visual = REEL_VISUALS[reel.id] || {
              cover: "/images/mint-mojito-hero.jpg",
              accent: "#FFC107",
              tag: "Facebook Reel",
              desc: "Tap to watch this chilled JAMBIRA™ reel on Facebook.",
            };

            return (
              <motion.a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative mx-auto block aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-[2rem] border-2 border-[var(--border-subtle)] bg-[#041812] shadow-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#FFC107]/70 hover:shadow-2xl sm:aspect-[9/13] sm:max-w-none"
              >
                {/* Cover Artwork */}
                <Image
                  src={visual.cover}
                  alt={`${reel.title} — ${reel.subtitle}`}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 32vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Cinematic Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#02100C] via-[#02100C]/35 to-[#02100C]/65 transition-opacity duration-300 group-hover:via-[#02100C]/25" />

                {/* Top Bar: Category Pill + View Count */}
                <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#03130F] shadow-md"
                    style={{ backgroundColor: visual.accent }}
                  >
                    {visual.tag}
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                    <Eye className="h-3.5 w-3.5 text-[#FFC107]" />
                    {reel.views}
                  </span>
                </div>

                {/* Centered Animated Play Button */}
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                  <div className="relative flex h-20 w-20 items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full opacity-40 blur-md transition-transform duration-500 group-hover:scale-125"
                      style={{ backgroundColor: visual.accent }}
                    />
                    <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/80 bg-black/55 text-white shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#FFC107] group-hover:bg-[#FFC107] group-hover:text-[#00473E]">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </span>
                  </div>
                </div>

                {/* Bottom Video Details & Action */}
                <div className="absolute inset-x-4 bottom-4 z-10 rounded-2xl border border-white/15 bg-black/60 p-4 backdrop-blur-md">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFC107]">
                        {reel.subtitle}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-extrabold text-white">
                        {reel.title}
                      </h3>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-md transition-transform group-hover:scale-105">
                      <ExternalLink className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/80">
                    {visual.desc}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFC107]">
                    Watch Reel on Facebook
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}