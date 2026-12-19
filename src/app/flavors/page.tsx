"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Snowflake } from "lucide-react";
import {
  FLAVORS,
  FLAVOR_CATEGORIES,
  BRAND_INFO,
  type FlavorCategory,
} from "@/config/brand";
import PageHeroBanner from "@/components/PageHeroBanner";
import PopPhotoCard from "@/components/PopPhotoCard";

type FilterValue = "All" | FlavorCategory;

export default function FlavorsPage() {
  const [selectedCat, setSelectedCat] = useState<FilterValue>("All");

  const visibleFlavors =
    selectedCat === "All"
      ? FLAVORS
      : FLAVORS.filter((f) => f.category === selectedCat);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] pb-20 transition-colors duration-300">
      <PageHeroBanner
        badge="30 Official Flavours"
        title="Fresh. Fruity."
        highlight="Feel Alive!"
        description="Explore the complete JAMBIRA™ menu across 9 Mojitos, 9 chatpata Masala Sodas, and 12 chilled Refreshers."
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        {/* Top Visual + Nutrition Info */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-[var(--text-main)] sm:text-4xl">
              Pure Flavour, Pure Refreshment
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Whether you crave a tangy <strong>Jambira Imli Masala</strong>, cool{" "}
              <strong>Paan Mojito</strong>, or nostalgic{" "}
              <strong>Kala Khatta Fresh</strong>—every drink by {BRAND_INFO.companyName}{" "}
              is crafted to taste best ice cold.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {Object.entries(BRAND_INFO.nutritionPer100ml).map(([key, val]) => (
                <div
                  key={key}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 text-center shadow-sm"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                    {key}
                  </p>
                  <p className="mt-1 font-display text-base font-extrabold text-[var(--accent-text)]">
                    {val}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-[var(--text-subtle)]">
              Approx. per 100ml (180ml bottled range) • Tastes best when served chilled.
            </p>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <PopPhotoCard
              src="/images/lineup-splash-6.jpg"
              alt="JAMBIRA chilled flavoured soda bottles"
              width={720}
              height={1280}
              accentColor="#38BDF8"
              badge="Ice Splash Lineup"
              tiltDirection="right"
              maxWidthClass="max-w-[300px] sm:max-w-[350px]"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCat("All")}
            className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
              selectedCat === "All"
                ? "bg-[#00473E] text-[#FFC107] shadow-md dark:bg-[#FFC107] dark:text-[#00473E]"
                : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)]"
            }`}
          >
            All ({FLAVORS.length})
          </button>

          {FLAVOR_CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            const count = FLAVORS.filter((f) => f.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
                  active
                    ? "bg-[#00473E] text-[#FFC107] shadow-md dark:bg-[#FFC107] dark:text-[#00473E]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)]"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* 2-col Mobile / 3-col Desktop Flavour Cards */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleFlavors.map((flavor) => (
              <motion.div
                layout
                key={flavor.slug}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl sm:p-6"
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-45"
                  style={{ backgroundColor: flavor.accent }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-black sm:px-3 sm:py-1 sm:text-[11px]"
                      style={{ backgroundColor: flavor.accent }}
                    >
                      {flavor.category}
                    </span>
                    <span className="hidden items-center gap-1 text-xs font-semibold text-[var(--text-subtle)] sm:inline-flex">
                      <Snowflake className="h-3.5 w-3.5" />
                      Chilled
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-base font-extrabold text-[var(--text-main)] sm:mt-4 sm:text-2xl">
                    {flavor.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)] sm:mt-2 sm:text-sm">
                    {flavor.tagline}
                  </p>
                </div>

                <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-[10px] font-semibold text-[var(--accent-emerald)] sm:text-xs">
                  {flavor.notes}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Classic Bottles Visual Showcase (Pure Customer Copy) */}
        <div className="mt-16 grid items-center gap-10 rounded-[2.2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-lg sm:mt-20 sm:p-10 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <PopPhotoCard
              src="/images/lineup-classic-6.jpg"
              alt="JAMBIRA 180ml glass bottles lineup"
              width={800}
              height={1200}
              accentColor="#F97316"
              badge="180ml Glass Pack"
              tiltDirection="left"
              maxWidthClass="max-w-[290px] sm:max-w-[320px]"
            />
          </div>
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-text)]">
              Har Sip Mein Tazaagi
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[var(--text-main)] sm:text-4xl">
              Have a Favourite Flavour We Should Craft Next?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              We love hearing from JAMBIRA™ fans. Drop your honest feedback or suggest a
              new Mojito, Masala Soda, or Refresher flavour straight to our team.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00473E] px-7 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-lg transition hover:scale-[1.02] dark:bg-[#FFC107] dark:text-[#00473E]"
            >
              Share a Suggestion
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}