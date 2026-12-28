"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import {
  FLAVORS,
  FLAVOR_CATEGORIES,
  type FlavorCategory,
} from "@/config/brand";
import PopPhotoCard from "@/components/PopPhotoCard";

export default function LineupShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<FlavorCategory>("Mojito");

  const activeMeta = FLAVOR_CATEGORIES.find((c) => c.id === activeCategory)!;
  const categoryFlavors = FLAVORS.filter((f) => f.category === activeCategory);
  // Show top 3 highlights + 1 dedicated "See All" CTA tile to keep homepage tight
  const previewFlavors = categoryFlavors.slice(0, 3);
  const remainingCount = Math.max(categoryFlavors.length - 3, 0);

  return (
    <section className="relative overflow-x-clip bg-[#F2FCFD] py-14 text-[#043640] sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Copy & Direct CTA */}
          <div className="min-w-0 lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#065A69]/15 bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#008B99] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              Sip Freshness, Feel the Joy
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#043640] sm:text-5xl">
              Three Signature Ranges. <br />
              <span className="text-[#008C9E]">30 Chilled Flavours.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#1B5965] sm:text-base">
              Pick your vibe—cool minty{" "}
              <strong className="text-[#043640]">Mojitos</strong>, chatpata desi{" "}
              <strong className="text-[#043640]">Masala Sodas</strong>, or pure
              fruity <strong className="text-[#043640]">Refreshers</strong>.
              Crafted for crisp, instant refreshment in every sip.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
              <Link
                href="/flavors"
                className="group inline-flex items-center gap-2 rounded-full bg-[#043640] px-6 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-lg transition hover:scale-[1.02] hover:bg-[#065A69]"
              >
                Explore Full 30-Flavour Menu
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* RIGHT: Official Aqua Pedestal Lineup Photo */}
          <div className="flex justify-center lg:col-span-6">
            <PopPhotoCard
              src="/images/lineup-pedestal.jpg"
              alt="JAMBIRA 180ml chilled flavoured soda bottle lineup"
              width={1080}
              height={1440}
              accentColor="#00A8B5"
              badge="180ml Chilled Range"
              captionTitle="30 Official JAMBIRA Flavours"
              captionSub="Tap poster to zoom"
              tiltDirection="left"
              maxWidthClass="max-w-[300px] sm:max-w-[350px]"
            />
          </div>
        </div>

        {/* Interactive Range Switcher (Compact 4-Tile Strip) */}
        <div className="mt-14">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div
              role="tablist"
              aria-label="JAMBIRA Flavour Ranges"
              className="flex flex-wrap gap-2"
            >
              {FLAVOR_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory;
                const count = FLAVORS.filter(
                  (f) => f.category === cat.id
                ).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm ${
                      isActive
                        ? "bg-[#043640] text-[#FFC107] shadow-md"
                        : "border border-[#065A69]/15 bg-white text-[#043640] hover:border-[#00A8B5]"
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-semibold text-[#487E89] sm:text-sm">
              {activeMeta.subtitle}
            </p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
            >
              {previewFlavors.map((flavor) => (
                <Link
                  key={flavor.slug}
                  href={`/flavors?cat=${encodeURIComponent(flavor.category)}`}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#065A69]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00A8B5] hover:shadow-lg"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-45"
                    style={{ backgroundColor: flavor.accent }}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#043640]"
                        style={{ backgroundColor: flavor.accent }}
                      >
                        {flavor.category}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#487E89] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#008C9E]" />
                    </div>

                    <h3 className="mt-3 font-display text-lg font-extrabold text-[#043640]">
                      {flavor.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#1B5965]">
                      {flavor.tagline}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-[#065A69]/10 pt-3 text-[11px] font-semibold text-[#008B99]">
                    {flavor.notes}
                  </p>
                </Link>
              ))}

              {/* 4th Card: High-Contrast Funnel Tile into Filtered /flavors */}
              <Link
                href={`/flavors?cat=${encodeURIComponent(activeCategory)}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#FFC107]/50 bg-gradient-to-br from-[#044D5A] to-[#008C9E] p-5 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#FFC107] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#043640]">
                    +{remainingCount} More {activeMeta.label}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-white">
                    See All {categoryFlavors.length} {activeMeta.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-cyan-50/90">
                    Browse tasting notes or try the interactive Craving Picker
                    on our full menu page.
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#FFC107]">
                  Open {activeMeta.label} Menu
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}