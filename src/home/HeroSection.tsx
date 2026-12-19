"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play } from "lucide-react";
import { BRAND_INFO } from "@/config/brand";
import FizzCanvas from "@/components/FizzCanvas";
import PopPhotoCard from "@/components/PopPhotoCard";

export default function HeroSection() {
  return (
    <section className="bg-[var(--bg-main)] transition-colors duration-300">
      {/* 1. FULL-WIDTH LANDSCAPE STOREFRONT BANNER (Uncropped + smooth bottom fade) */}
      <div className="relative w-full overflow-hidden bg-[var(--bg-main)]">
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

          {/* Smooth bottom fade into page background (adapts to Light & Dark mode) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-36 lg:h-48"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--bg-main) 55%, transparent) 60%, var(--bg-main) 100%)",
            }}
          />
        </motion.div>
      </div>

      {/* 2. MAIN HERO CONTENT STARTING BELOW — Copy on Left, Main Bottle on Right */}
      <div className="relative overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
        {/* Subtle Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[15%] h-80 w-80 rounded-full bg-[#22C55E]/15 blur-[110px] dark:bg-[#22C55E]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[10%] h-80 w-80 rounded-full bg-[#FFC107]/15 blur-[110px] dark:bg-[#FFC107]/20"
        />

        <FizzCanvas accentColor="#22C55E" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Brand Copy, CTAs & Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5 }}
              className="text-center lg:col-span-7 lg:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 text-[11px] font-bold tracking-wide text-[var(--accent-text)] shadow-sm sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>HAR SIP MEIN TAZAAGI • MOJITO • MASALA SODA • REFRESHERS</span>
              </div>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[var(--text-main)] sm:text-6xl lg:text-7xl">
                Pop Open{" "}
                <span className="bg-gradient-to-r from-[#D97706] via-[#FFC107] to-[#16A34A] bg-clip-text text-transparent">
                  Pure Fizz.
                </span>
                <br />
                Taste the Chill.
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-lg lg:mx-0">
                Fresh. Fruity. Feel Alive! Discover{" "}
                <strong className="text-[var(--text-main)]">30 chilled flavours</strong>{" "}
                across refreshing Mojitos, chatpata Masala Sodas, and fruity Refreshers
                crafted by {BRAND_INFO.companyName}
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
                <Link
                  href="/flavors"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00473E] px-7 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-lg transition active:scale-[0.98] hover:scale-[1.03] sm:w-auto dark:bg-[#FFC107] dark:text-[#00473E]"
                >
                  Explore All 30 Flavours
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <a
                  href="#reels"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-7 py-3.5 text-sm font-bold text-[var(--text-main)] shadow-sm transition active:scale-[0.98] hover:opacity-90 sm:w-auto"
                >
                  <Play className="h-4 w-4 fill-current text-[var(--accent-text)]" />
                  Watch Facebook Reels
                </a>
              </div>

              {/* Clean Compact Stats */}
              <div className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-[var(--border-subtle)] pt-6 lg:mx-0">
                <div>
                  <p className="font-display text-2xl font-extrabold text-[var(--accent-text)] sm:text-3xl">
                    30
                  </p>
                  <p className="text-xs font-semibold text-[var(--text-subtle)]">
                    Flavours
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-[var(--accent-emerald)] sm:text-3xl">
                    3
                  </p>
                  <p className="text-xs font-semibold text-[var(--text-subtle)]">
                    Drink Ranges
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-[var(--text-main)] sm:text-3xl">
                    180ml
                  </p>
                  <p className="text-xs font-semibold text-[var(--text-subtle)]">
                    Glass Bottle
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Main Bottle Showcase */}
            <div className="flex justify-center lg:col-span-5">
              <PopPhotoCard
                src="/images/mint-mojito-hero.jpg"
                alt="JAMBIRA 180ml Mint Mojito chilled glass bottle"
                width={960}
                height={1280}
                accentColor="#22C55E"
                badge="Signature 180ml"
                captionTitle="JAMBIRA Mint Mojito"
                captionSub="FSSAI Certified • Tap photo to zoom"
                tiltDirection="right"
                maxWidthClass="max-w-[290px] sm:max-w-[360px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}