"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FLAVORS, FLAVOR_CATEGORIES, type FlavorCategory } from "@/config/brand";
import PopPhotoCard from "@/components/PopPhotoCard";

export default function LineupShowcase() {
  const [activeCategory, setActiveCategory] = useState<FlavorCategory>("Mojito");

  const activeMeta = FLAVOR_CATEGORIES.find((c) => c.id === activeCategory)!;
  const visibleFlavors = FLAVORS.filter((f) => f.category === activeCategory);

  return (
    <section className="relative bg-[var(--bg-main)] py-12 transition-colors duration-300 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent-text)]">
              Thanda Thanda Mast Maza
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-[var(--text-main)] sm:text-5xl">
              Three Signature Ranges. <br />
              <span className="text-[var(--accent-emerald)]">
                30 Chilled Flavours.
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Pick your vibe—cool minty <strong>Mojitos</strong>, chatpata desi{" "}
              <strong>Masala Sodas</strong>, or pure fruity <strong>Refreshers</strong>.
              Every flavour is built to deliver crisp, instant summer relief.
            </p>
            <Link
              href="/flavors"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3 text-sm font-bold text-[var(--text-main)] shadow-sm transition hover:bg-[#00473E] hover:text-[#FFC107] sm:mt-7 dark:hover:bg-[#FFC107] dark:hover:text-[#00473E]"
            >
              View Complete Flavour Menu
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <PopPhotoCard
              src="/images/lineup-wood-6.jpg"
              alt="JAMBIRA Flavoured Soda chilled glass bottle lineup"
              width={720}
              height={1280}
              accentColor="#22C55E"
              badge="Chilled Lineup"
              tiltDirection="left"
              maxWidthClass="max-w-[300px] sm:max-w-[350px]"
            />
          </div>
        </div>

        {/* Interactive Category Switcher (Mojito / Masala Soda / Refreshers) */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {FLAVOR_CATEGORIES.map((cat) => {
                const isActive = cat.id === activeCategory;
                const count = FLAVORS.filter((f) => f.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all sm:px-5 sm:py-2.5 sm:text-sm ${
                      isActive
                        ? "bg-[#00473E] text-[#FFC107] shadow-md dark:bg-[#FFC107] dark:text-[#00473E]"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)] hover:opacity-85"
                    }`}
                  >
                    {cat.label} ({count})
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-medium text-[var(--text-subtle)] sm:text-sm">
              {activeMeta.subtitle}
            </p>
          </div>

          {/* 2-Column Mobile / 3-Column Tablet / 4-Column Desktop Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {visibleFlavors.map((flavor) => (
              <motion.div
                key={flavor.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5"
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-45"
                  style={{ backgroundColor: flavor.accent }}
                />
                <div>
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-black sm:text-[10px]"
                    style={{ backgroundColor: flavor.accent }}
                  >
                    {flavor.category}
                  </span>
                  <h3 className="mt-2.5 font-display text-base font-extrabold text-[var(--text-main)] sm:text-lg">
                    {flavor.name}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)] sm:text-xs">
                    {flavor.tagline}
                  </p>
                </div>
                <p className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 text-[10px] font-medium text-[var(--text-subtle)] sm:text-[11px]">
                  {flavor.notes}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}