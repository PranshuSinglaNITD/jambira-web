"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Store,
  Truck,
  ShoppingBag,
} from "lucide-react";
import { BUSINESS_MODELS, getWhatsAppUrl } from "@/config/brand";

const MODEL_ICONS = {
  cafe: Store,
  cart: ShoppingBag,
  franchise: Truck,
} as const;

export default function DealershipBanner() {
  const [selectedId, setSelectedId] = useState<"cafe" | "cart" | "franchise">(
    "cafe"
  );

  const activeModel =
    BUSINESS_MODELS.find((m) => m.id === selectedId) || BUSINESS_MODELS[0];

  return (
    <section className="relative overflow-x-clip bg-[#F2FCFD] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-[#00A8B5]/25 bg-gradient-to-br from-[#044D5A] via-[#066575] to-[#008C9E] p-6 text-white shadow-2xl sm:rounded-[2.5rem] sm:p-10 lg:p-14">
        {/* Subtle Ambient Citrus & Aqua Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FFC107]/20 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-[100px]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Headline, Model Switcher & Primary CTAs */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FFC107] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              Partner With Aggarwal Soda Pvt. Ltd.
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Start Your Own{" "}
              <span className="text-[#FFC107]">JAMBIRA Business.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-cyan-50/90 sm:text-base">
              Pick a format below to compare setup investment, daily targets,
              and estimated payback before exploring the full breakdown.
            </p>

            {/* Interactive Format Tabs */}
            <div
              role="tablist"
              aria-label="JAMBIRA Business Models"
              className="mt-6 flex flex-wrap gap-2"
            >
              {BUSINESS_MODELS.map((model) => {
                const Icon = MODEL_ICONS[model.id];
                const isActive = model.id === selectedId;
                return (
                  <button
                    key={model.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(model.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold transition-all active:scale-[0.98] sm:text-sm ${
                      isActive
                        ? "bg-[#FFC107] text-[#043640] shadow-lg"
                        : "border border-white/25 bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {model.name.replace("JAMBIRA ", "")}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/cafe-model"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC107] px-7 py-3.5 text-sm font-extrabold text-[#043640] shadow-xl transition active:scale-[0.98] hover:scale-[1.02] sm:w-auto"
              >
                Explore All 3 Models
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href={getWhatsAppUrl(activeModel.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-black/20 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15 sm:w-auto"
              >
                Enquire on WhatsApp
                <ArrowUpRight className="h-4 w-4 text-[#FFC107]" />
              </a>
            </div>
          </div>

          {/* RIGHT: Live Warm-Cream Preview Card for Selected Model */}
          <div className="min-w-0 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeModel.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.22 }}
                className="rounded-3xl border border-[#FFC107]/45 bg-[#FFFDF2] p-5 text-[#043640] shadow-xl sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E0F7FA] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#065A69]">
                    {activeModel.badge}
                  </span>
                  <span className="text-xs font-bold text-[#B45309]">
                    Est. Payback: {activeModel.payback}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#043640] sm:text-3xl">
                  {activeModel.name}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-[#1B5965] sm:text-sm">
                  {activeModel.tagline}
                </p>

                {/* 2 Key Metric Boxes */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-[#065A69]/15 bg-white p-3.5 shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#487E89]">
                      Investment
                    </p>
                    <p className="mt-1 font-display text-xl font-extrabold text-[#B45309] sm:text-2xl">
                      {activeModel.investment}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#065A69]/15 bg-white p-3.5 shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#487E89]">
                      {activeModel.secondStatLabel}
                    </p>
                    <p className="mt-1 font-display text-lg font-extrabold text-[#043640] sm:text-xl">
                      {activeModel.secondStatValue}
                    </p>
                  </div>
                </div>

                {/* Top 2 Highlights */}
                <ul className="mt-5 space-y-2 border-t border-[#065A69]/10 pt-4">
                  {activeModel.highlights.slice(0, 2).map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs font-medium text-[#1B5965] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008C9E]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-4 text-[11px] leading-snug text-[#487E89]">
                  {activeModel.disclaimer}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}