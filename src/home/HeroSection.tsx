"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Play,
  ChevronDown,
  Snowflake,
  Flame,
  CupSoda,
} from "lucide-react";
import { BRAND_INFO } from "@/config/brand";
import FizzCanvas from "@/components/FizzCanvas";
import PopPhotoCard from "@/components/PopPhotoCard";

const QUICK_RANGES = [
  {
    label: "Mojito (9)",
    href: "/flavors?cat=Mojito",
    icon: Snowflake,
    dot: "#22C55E",
  },
  {
    label: "Masala Soda (9)",
    href: "/flavors?cat=Masala%20Soda",
    icon: Flame,
    dot: "#F59E0B",
  },
  {
    label: "Refreshers (12)",
    href: "/flavors?cat=Refreshers",
    icon: CupSoda,
    dot: "#38BDF8",
  },
] as const;

export default function HeroSection() {
  return (
    <section className="overflow-x-clip bg-[#008F9F] text-white">
      {/* 1. FULL-WIDTH LANDSCAPE STOREFRONT BANNER (Uncropped + seamless vertical aqua fade) */}
      <div className="relative w-full overflow-hidden bg-[#008F9F]">
        <motion.div
          initial={{ opacity: 0, scale: 1.015 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full"
        >
          <Image
            src="/images/jambira-outlet-bg.jpg"
            alt="JAMBIRA Flavoured Soda storefront and seating plaza"
            width={1920}
            height={1080}
            priority
            sizes="100vw"
            className="block h-auto w-full"
          />

          {/* Seamless bottom fade matched 1:1 to #008F9F */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-40 lg:h-52"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, rgba(0, 143, 159, 0.55) 55%, #008F9F 100%)",
            }}
          />

          {/* Subtle Scroll Bridge Pill (Guides desktop visitors cleanly below the storefront) */}
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center sm:bottom-5">
            <a
              href="#hero-main"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#043640]/75 px-4 py-1.5 text-[11px] font-bold tracking-wide text-white shadow-lg backdrop-blur-md transition hover:border-[#FFC107] hover:bg-[#043640] sm:px-5 sm:py-2 sm:text-xs"
            >
              <span>Sip Freshness, Feel the Joy</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce text-[#FFC107]" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* 2. MAIN HERO CONTENT — Seamlessly continues from #008F9F downward */}
      <div
        id="hero-main"
        className="relative overflow-hidden bg-gradient-to-b from-[#008F9F] via-[#007D8F] to-[#055866] pt-6 pb-14 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-[15%] h-80 w-80 rounded-full bg-[#FFC107]/25 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[10%] h-80 w-80 rounded-full bg-cyan-200/20 blur-[110px]"
        />

        <FizzCanvas accentColor="#FFFFFF" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Copy, Quick Range Filters, CTAs & Interactive Warm-Cream Action Tiles */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="min-w-0 text-center lg:col-span-7 lg:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#043640]/35 px-4 py-1.5 text-[11px] font-bold tracking-wide text-[#FFC107] backdrop-blur-md sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>30 CHILLED FLAVOURS • PUNJAB&apos;S OWN FIZZ</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white drop-shadow-sm sm:text-6xl lg:text-7xl">
                Pop Open <span className="text-[#FFC107]">Pure Fizz.</span>
                <br />
                Taste the Chill.
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cyan-50/95 sm:text-lg lg:mx-0">
                Fresh. Fruity. Feel Alive! Crafted in Punjab by{" "}
                <strong className="text-white">{BRAND_INFO.companyName}</strong>{" "}
                — served ice cold in 180ml glass &amp; food-grade packs.
              </p>

              {/* Clickable Range Quick-Pills (Instant jump into filtered menu) */}
              <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
                {QUICK_RANGES.map((range) => {
                  const Icon = range.icon;
                  return (
                    <Link
                      key={range.label}
                      href={range.href}
                      className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#FFC107] hover:bg-[#043640]/60"
                    >
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: range.dot }}
                      />
                      <Icon className="h-3.5 w-3.5 text-[#FFC107]" />
                      <span>{range.label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
                <Link
                  href="/flavors"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC107] px-7 py-3.5 text-sm font-extrabold text-[#043640] shadow-xl transition active:scale-[0.98] hover:scale-[1.03] sm:w-auto"
                >
                  Explore All 30 Flavours
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href="#reels"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-[#043640]/35 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition active:scale-[0.98] hover:bg-white/15 sm:w-auto"
                >
                  <Play className="h-4 w-4 fill-current text-[#FFC107]" />
                  Watch Real Pours
                </a>
              </div>

              {/* Interactive Warm-Cream Funnel Cards (Replaces passive static boxes) */}
              <div className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-2.5 sm:gap-3 lg:mx-0">
                <Link
                  href="/flavors"
                  className="group rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-3 text-left text-[#043640] shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:p-4"
                >
                  <div className="flex items-center justify-between gap-1">
                    <p className="font-display text-2xl font-extrabold text-[#B45309] sm:text-3xl">
                      30
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-[#008B99] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-0.5 text-[11px] font-extrabold text-[#043640] sm:text-xs">
                    Flavours
                  </p>
                  <p className="hidden text-[10px] font-medium text-[#487E89] sm:block">
                    View full menu
                  </p>
                </Link>

                <Link
                  href="/cafe-model"
                  className="group rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-3 text-left text-[#043640] shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:p-4"
                >
                  <div className="flex items-center justify-between gap-1">
                    <p className="font-display text-2xl font-extrabold text-[#008B99] sm:text-3xl">
                      ₹1L+
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-[#B45309] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-0.5 text-[11px] font-extrabold text-[#043640] sm:text-xs">
                    Cafe Model
                  </p>
                  <p className="hidden text-[10px] font-medium text-[#487E89] sm:block">
                    Start your outlet
                  </p>
                </Link>

                <a
                  href="#reels"
                  className="group rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-3 text-left text-[#043640] shadow-md transition hover:-translate-y-1 hover:shadow-xl sm:p-4"
                >
                  <div className="flex items-center justify-between gap-1">
                    <p className="font-display text-2xl font-extrabold text-[#043640] sm:text-3xl">
                      180ml
                    </p>
                    <ArrowUpRight className="h-4 w-4 text-[#008B99] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-0.5 text-[11px] font-extrabold text-[#043640] sm:text-xs">
                    Chilled Fizz
                  </p>
                  <p className="hidden text-[10px] font-medium text-[#487E89] sm:block">
                    Watch reels
                  </p>
                </a>
              </div>
            </motion.div>

            {/* RIGHT: Main Bottle Showcase + Crisp Taste Tags */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="flex flex-col items-center lg:col-span-5"
            >
              <PopPhotoCard
                src="/images/mint-mojito-hero.jpg"
                alt="JAMBIRA 180ml Mint Mojito chilled bottle"
                width={960}
                height={1280}
                accentColor="#FFC107"
                badge="Signature 180ml"
                captionTitle="JAMBIRA Mint Mojito"
                captionSub="FSSAI Certified • Tap photo to zoom"
                tiltDirection="right"
                maxWidthClass="max-w-[290px] sm:max-w-[360px]"
              />

              <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px] font-bold text-cyan-50/90">
                <span className="rounded-full border border-white/20 bg-[#043640]/40 px-3 py-1 backdrop-blur-sm">
                  Fresh Mint Cooling
                </span>
                <span className="rounded-full border border-white/20 bg-[#043640]/40 px-3 py-1 backdrop-blur-sm">
                  Crisp Carbonation
                </span>
                <span className="rounded-full border border-white/20 bg-[#043640]/40 px-3 py-1 backdrop-blur-sm">
                  Serve Ice Cold
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}