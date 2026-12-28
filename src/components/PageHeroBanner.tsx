"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ChevronRight, Home } from "lucide-react";
import FizzCanvas from "@/components/FizzCanvas";
import PopPhotoCard from "@/components/PopPhotoCard";

interface PageHeroStat {
  label: string;
  value: string;
}

interface PageHeroBannerProps {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  imageBadge?: string;
  breadcrumbLabel?: string;
  stats?: PageHeroStat[];
  children?: ReactNode;
}

export default function PageHeroBanner({
  badge,
  title,
  highlight,
  description,
  imageSrc = "/images/jambira-stall-bg.jpg",
  imageAlt = "JAMBIRA chilled flavoured soda showcase",
  imageBadge = "Sip Freshness",
  breadcrumbLabel,
  stats,
  children,
}: PageHeroBannerProps) {
  return (
    <section className="relative overflow-x-clip overflow-y-hidden border-b border-white/15 bg-gradient-to-br from-[#008F9F] via-[#007D8F] to-[#055866] py-10 text-white sm:py-14 lg:py-16">
      {/* Ambient Citrus & Aqua Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[15%] h-72 w-72 rounded-full bg-[#FFC107]/22 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[10%] h-72 w-72 rounded-full bg-cyan-200/20 blur-[110px]"
      />

      <FizzCanvas accentColor="#FFFFFF" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
          {/* LEFT (First on Mobile): Breadcrumb, Headline, Optional Stats & Action Slot */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 text-center lg:col-span-7 lg:text-left"
          >
            {/* Compact Breadcrumb Trail */}
            <nav
              aria-label="Breadcrumb"
              className="mb-4 flex items-center justify-center gap-1.5 text-xs font-bold text-cyan-100/85 lg:justify-start"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 transition hover:bg-white/10 hover:text-[#FFC107]"
              >
                <Home className="h-3.5 w-3.5" />
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-white/45" />
              <span className="truncate text-[#FFC107]">
                {breadcrumbLabel || badge}
              </span>
            </nav>

            {/* Category Badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#043640]/40 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFC107] backdrop-blur-md sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {badge}
            </span>

            {/* Main Page Title */}
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl">
              {title} <span className="text-[#FFC107]">{highlight}</span>
            </h1>

            {/* Subtitle */}
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-cyan-50/95 sm:text-lg lg:mx-0">
              {description}
            </p>

            {/* Optional Warm-Cream Quick Stat Strip */}
            {stats && stats.length > 0 && (
              <div className="mx-auto mt-6 grid max-w-lg grid-cols-3 gap-2.5 sm:gap-3 lg:mx-0">
                {stats.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] px-3 py-2.5 text-center text-[#043640] shadow-md lg:text-left"
                  >
                    <p className="font-display text-lg font-extrabold text-[#B45309] sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="text-[10px] font-bold text-[#1B5965] sm:text-xs">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Optional Page-Specific Action Buttons / Jump Pills */}
            {children && (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                {children}
              </div>
            )}
          </motion.div>

          {/* RIGHT (Second on Mobile): Interactive Tap-to-Zoom Visual */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex justify-center lg:col-span-5"
          >
            <PopPhotoCard
              src={imageSrc}
              alt={imageAlt}
              width={800}
              height={1000}
              accentColor="#FFC107"
              badge={imageBadge}
              captionSub="Tap photo to zoom"
              tiltDirection="right"
              priority
              maxWidthClass="max-w-[260px] sm:max-w-[320px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}