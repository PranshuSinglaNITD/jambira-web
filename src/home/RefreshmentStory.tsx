"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Snowflake,
  Sparkles,
  Award,
  GlassWater,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Droplets,
} from "lucide-react";
import { BRAND_INFO } from "@/config/brand";
import FizzCanvas from "@/components/FizzCanvas";
import PopPhotoCard from "@/components/PopPhotoCard";

const PILLARS = [
  {
    step: "01",
    icon: GlassWater,
    title: "Glass & Food-Grade PET Packs",
    desc: "Sealed in classic 180ml glass and certified food-grade plastic bottles to lock in sharp fizz and chill fast.",
  },
  {
    step: "02",
    icon: Snowflake,
    title: "Built for Peak Indian Summers",
    desc: "Balanced carbonation and crisp citrus, mint, and masala profiles tuned to taste best ice cold.",
  },
  {
    step: "03",
    icon: Sparkles,
    title: "30 Consistent Crowd-Pleasers",
    desc: "Every batch across Mojitos, Masala Sodas, and Refreshers is crafted for uniform clarity and bold flavour.",
  },
  {
    step: "04",
    icon: Award,
    title: "FSSAI-Certified Punjab Bottling",
    desc: "Produced under strict hygienic standards (FSSAI 1212262410081) in Mudki, District Ferozepur.",
  },
] as const;

const SPECS = [
  { label: "Category", value: "Carbonated Flavoured Beverage" },
  { label: "Pack Size", value: "180ml Chilled Single-Serve" },
  { label: "Packaging", value: "Classic Glass & Food-Grade PET" },
  { label: "Key Base", value: "Purified Water, Sugar, CO₂ & Flavour Extracts" },
  { label: "Best Served", value: "Ice Cold — Add Lemon & Fresh Mint" },
  { label: "FSSAI License", value: "1212262410081" },
] as const;

const QUALITY_CHECKS = [
  "Refreshing fizz from first pop to last sip",
  "Sturdy, easy-to-carry bottles for home, parties, or outlets",
  "30 flavours spanning Mojito, Masala Soda & Refreshers",
  "Backed directly by Aggarwal Soda Pvt. Ltd., Punjab",
] as const;

export default function RefreshmentStory() {
  const [activeTab, setActiveTab] = useState<"pillars" | "specs">("pillars");

  return (
    <section className="relative overflow-x-clip bg-gradient-to-br from-[#008C9E] via-[#007D8F] to-[#055866] py-14 text-white sm:py-20 lg:py-24">
      {/* Subtle Ambient Citrus & Aqua Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#FFC107]/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-cyan-200/20 blur-[110px]"
      />

      <FizzCanvas accentColor="#FFFFFF" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* LEFT: Promo Visual + Verified Trust Badge */}
        <div className="flex flex-col items-center lg:col-span-5">
          <PopPhotoCard
            src="/images/summer-promo.jpg"
            alt="JAMBIRA refreshing summer drink promotion"
            width={900}
            height={1200}
            accentColor="#FFC107"
            badge="Summer Essential"
            captionTitle="Chill It. Open It. Enjoy JAMBIRA."
            captionSub="Tap poster to zoom"
            tiltDirection="right"
            maxWidthClass="max-w-[300px] sm:max-w-[360px]"
          />

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#043640]/55 px-4 py-1.5 text-xs font-bold text-cyan-50 backdrop-blur-md">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#FFC107]" />
            <span>FSSAI Certified • Lic. 1212262410081</span>
          </div>
        </div>

        {/* RIGHT: Interactive Pillars / Bottle Specs Switcher */}
        <div className="min-w-0 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#043640]/35 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFC107] backdrop-blur-md">
            <Droplets className="h-3.5 w-3.5 shrink-0" />
            Why Everyone Picks JAMBIRA
          </span>

          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white drop-shadow-sm sm:text-5xl">
            Crafted for Instant{" "}
            <span className="text-[#FFC107]">Summer Relief.</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-cyan-50/90 sm:text-base">
            Made with purified water, modern hygienic bottling, and bold Indian
            flavour blends by{" "}
            <strong className="text-white">{BRAND_INFO.companyName}</strong>
          </p>

          {/* Interactive Tab Switcher */}
          <div
            role="tablist"
            aria-label="JAMBIRA Quality Details"
            className="mt-6 inline-flex rounded-full border border-white/25 bg-[#043640]/45 p-1 backdrop-blur-md"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "pillars"}
              onClick={() => setActiveTab("pillars")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all sm:px-5 sm:text-sm ${
                activeTab === "pillars"
                  ? "bg-[#FFC107] text-[#043640] shadow-md"
                  : "text-white/90 hover:text-[#FFC107]"
              }`}
            >
              Why Choose JAMBIRA
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "specs"}
              onClick={() => setActiveTab("specs")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all sm:px-5 sm:text-sm ${
                activeTab === "specs"
                  ? "bg-[#FFC107] text-[#043640] shadow-md"
                  : "text-white/90 hover:text-[#FFC107]"
              }`}
            >
              At a Glance (Specs)
            </button>
          </div>

          {/* Tab Panels */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              {activeTab === "pillars" ? (
                <motion.div
                  key="pillars"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                >
                  {PILLARS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="group rounded-2xl border border-[#FFC107]/40 bg-[#FFFDF2] p-5 text-[#043640] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#043640] text-[#FFC107] shadow-sm transition-transform group-hover:scale-105">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span className="font-display text-sm font-extrabold text-[#008C9E]/50">
                            {item.step}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-base font-extrabold text-[#043640] sm:text-lg">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#1B5965] sm:text-sm">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="specs"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-3xl border border-[#FFC107]/45 bg-[#FFFDF2] p-5 text-[#043640] shadow-xl sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SPECS.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-[#065A69]/12 bg-white p-3.5"
                      >
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#008B99]">
                          {spec.label}
                        </p>
                        <p className="mt-1 text-xs font-bold text-[#043640] sm:text-sm">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="mt-5 grid grid-cols-1 gap-2 border-t border-[#065A69]/12 pt-4 sm:grid-cols-2">
                    {QUALITY_CHECKS.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs font-medium text-[#1B5965]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008C9E]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Direct Next-Step CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/our-story"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC107] px-6 py-3.5 text-sm font-extrabold text-[#043640] shadow-xl transition hover:scale-[1.02] sm:w-auto"
            >
              Read Our Story &amp; Mission
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/flavors"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-[#043640]/35 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15 sm:w-auto"
            >
              Explore All 30 Flavours
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}