"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowUpRight, Snowflake } from "lucide-react";
import { FLAVORS, BRAND_INFO, getWhatsAppUrl } from "@/config/brand";

const CATEGORIES = [
  { id: "all", label: "All 10 Flavours" },
  { id: "citrus", label: "Citrus & Fresh", slugs: ["mint-mojito", "green-apple", "pineapple", "orange", "clear-lemon"] },
  { id: "berry", label: "Berry & Fruit", slugs: ["strawberry", "black-currant", "peach", "red-soda"] },
  { id: "classic", label: "Classic Fizz", slugs: ["cola", "clear-lemon", "orange"] },
];

export default function FlavorsPage() {
  const [selectedCat, setSelectedCat] = useState("all");

  const activeCategory = CATEGORIES.find((c) => c.id === selectedCat);
  const visibleFlavors =
    selectedCat === "all" || !activeCategory?.slugs
      ? FLAVORS
      : FLAVORS.filter((f) => activeCategory.slugs!.includes(f.slug));

  return (
    <div className="min-h-screen bg-[var(--bg-main)] pt-28 pb-20 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid items-center gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
              <Sparkles className="h-3.5 w-3.5" />
              180ml Chilled Glass Range
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-[var(--text-main)] sm:text-5xl lg:text-6xl">
              Refresh Your Mood,{" "}
              <span className="text-[var(--accent-emerald)]">Enjoy Every Sip.</span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
              Explore the complete JAMBIRA™ collection crafted by {BRAND_INFO.companyName}—sealed
              in 180ml glass bottles for crisp carbonation and instant summer cooling.
            </p>

            {/* Nutrition Strip */}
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
              Approx. per 100ml • Tastes best when served chilled.
            </p>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <div className="w-full max-w-[380px] overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl">
              <Image
                src="/images/lineup-splash-6.jpg"
                alt="JAMBIRA 6 exciting flavours splashing with ice"
                width={720}
                height={1280}
                priority
                className="block h-auto w-full"
              />
            </div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  active
                    ? "bg-[#00473E] text-[#FFC107] shadow-md dark:bg-[#FFC107] dark:text-[#00473E]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Animated Flavour Cards */}
        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleFlavors.map((flavor) => (
              <motion.div
                layout
                key={flavor.slug}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
                  style={{ backgroundColor: flavor.accent }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-black"
                      style={{ backgroundColor: flavor.accent }}
                    >
                      {flavor.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-subtle)]">
                      <Snowflake className="h-3.5 w-3.5" />
                      180 ml
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-extrabold text-[var(--text-main)]">
                    {flavor.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {flavor.tagline}
                  </p>
                  <p className="mt-4 text-xs font-semibold text-[var(--accent-emerald)]">
                    {flavor.notes}
                  </p>
                </div>

                <a
                  href={getWhatsAppUrl(`Hi JAMBIRA team! I'd like to get chilled bottles of ${flavor.name} (180ml).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-4 py-3 text-xs font-bold text-[var(--text-main)] transition group-hover:bg-[#00473E] group-hover:text-[#FFC107] dark:group-hover:bg-[#FFC107] dark:group-hover:text-[#00473E]"
                >
                  Ask Where to Buy / Order
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Second Uncropped Product Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 grid items-center gap-8 rounded-[2.5rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-lg sm:p-10 lg:grid-cols-12"
        >
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[340px] overflow-hidden rounded-3xl border border-[var(--border-subtle)]">
              <Image
                src="/images/lineup-classic-6.jpg"
                alt="JAMBIRA classic glass bottles lineup"
                width={800}
                height={1200}
                className="block h-auto w-full"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-text)]">
              Weddings • Birthdays • Family Packs
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[var(--text-main)] sm:text-4xl">
              Mix & Match Your Favourite Flavours for Any Celebration.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Hosting a house party, birthday, or wedding? Build a custom mix across Red,
              Cola, Peach, Orange, Strawberry, Mint Mojito, Green Apple, and Clear flavours
              chilled and ready for your guests.
            </p>
            <a
              href={getWhatsAppUrl("Hi JAMBIRA team! I want to order mixed-flavour crates for a celebration.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00473E] px-7 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-lg transition hover:scale-[1.02] dark:bg-[#FFC107] dark:text-[#00473E]"
            >
              Order Mixed Party Pack
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}