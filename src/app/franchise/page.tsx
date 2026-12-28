"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Store,
  TrendingUp,
  Truck,
  ArrowUpRight,
  Calculator,
  Home,
  ChevronRight,
  Sparkles,
  Phone,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Send,
  Package,
  Building2,
} from "lucide-react";
import { BRAND_INFO, getWhatsAppUrl } from "@/config/brand";
import FizzCanvas from "@/components/FizzCanvas";
import PopPhotoCard from "@/components/PopPhotoCard";

const BENEFITS = [
  {
    step: "01",
    icon: Store,
    title: "Fast-Moving 180ml Format",
    desc: "Accessible single-serve pricing across 30 flavours drives repeat daily pull at kirana stores, dhabas, colleges, and cafes.",
  },
  {
    step: "02",
    icon: TrendingUp,
    title: "Direct-From-Plant Trade Margins",
    desc: "Source straight from Aggarwal Soda Pvt. Ltd. without middle layers, giving stockists and distributors healthy per-crate margins.",
  },
  {
    step: "03",
    icon: Truck,
    title: "Dependable Punjab Dispatch",
    desc: "Consistent bottling and scheduled crate replenishment directly from our Mudki (District Ferozepur) facility.",
  },
] as const;

const PARTNER_PRESETS = [
  {
    id: "retailer",
    label: "Retail / Kirana",
    crates: 100,
    margin: 40,
    note: "Ideal for busy shops, dhabas & local counters",
  },
  {
    id: "stockist",
    label: "Town Stockist",
    crates: 350,
    margin: 45,
    note: "Supplying 15–30 nearby outlets in one town",
  },
  {
    id: "distributor",
    label: "Area Distributor",
    crates: 900,
    margin: 50,
    note: "Full tehsil or district-level crate coverage",
  },
] as const;

const REQUIREMENTS = [
  "Basic dry storage space for crates (cool, shaded area)",
  "Local retail reach across kirana stores, bakeries, or dhabas",
  "GST / basic trade documentation where applicable for bulk billing",
  "Commitment to serving chilled, fresh-dated JAMBIRA stock",
] as const;

export default function FranchisePage() {
  const [partnerType, setPartnerType] = useState<string>(
    PARTNER_PRESETS[1].label
  );
  const [monthlyCrates, setMonthlyCrates] = useState<number>(350);
  const [marginPerCrate, setMarginPerCrate] = useState<number>(45);
  const [city, setCity] = useState<string>("");

  const estimatedMonthlyProfit = monthlyCrates * marginPerCrate;
  const estimatedAnnualProfit = estimatedMonthlyProfit * 12;
  const approxDailyCrates = Math.max(1, Math.round(monthlyCrates / 30));

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BRAND_INFO.companyName} ${BRAND_INFO.address}`
  )}`;

  const applyPreset = (preset: (typeof PARTNER_PRESETS)[number]) => {
    setPartnerType(preset.label);
    setMonthlyCrates(preset.crates);
    setMarginPerCrate(preset.margin);
  };

  const buildWhatsAppApplication = () => {
    const cleanCity = city.trim() || "Not specified yet";
    const msg = [
      `Hello ${BRAND_INFO.companyName} team!`,
      `I want to apply for JAMBIRA B2B Distributorship / Wholesale Supply.`,
      `• Partner Type: ${partnerType}`,
      `• City / District: ${cleanCity}`,
      `• Estimated Volume: ~${monthlyCrates} crates/month (~${approxDailyCrates}/day)`,
      `Please share the official trade rate card and territory availability.`,
    ].join("\n");
    return getWhatsAppUrl(msg);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F2FCFD] text-[#043640]">
      {/* 1. AQUA-TEAL B2B DISTRIBUTORSHIP HERO */}
      <section className="relative overflow-x-clip overflow-y-hidden border-b border-white/15 bg-gradient-to-br from-[#008F9F] via-[#007D8F] to-[#055866] py-10 text-white sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[15%] h-80 w-80 rounded-full bg-[#FFC107]/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[10%] h-72 w-72 rounded-full bg-cyan-200/20 blur-[110px]"
        />

        <FizzCanvas accentColor="#FFFFFF" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Breadcrumb, Headline, Warm-Cream Highlights & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="min-w-0 lg:col-span-7"
            >
              <nav
                aria-label="Breadcrumb"
                className="mb-4 flex items-center gap-1.5 text-xs font-bold text-cyan-100/85"
              >
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 transition hover:bg-white/10 hover:text-[#FFC107]"
                >
                  <Home className="h-3.5 w-3.5" />
                  Home
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-white/45" />
                <span className="text-[#FFC107]">
                  Distributorship &amp; Wholesale
                </span>
              </nav>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#043640]/40 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFC107] backdrop-blur-md sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                B2B Distributorship &amp; Retail Supply
              </span>

              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-6xl">
                Distribute <span className="text-[#FFC107]">JAMBIRA</span> Across
                Your Territory.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-cyan-50/95 sm:text-lg">
                We are appointing area distributors, town stockists, and retail
                partners across Punjab and neighbouring regions. Source all 30
                chilled flavours directly from{" "}
                <strong className="text-white">{BRAND_INFO.companyName}</strong>
              </p>

              {/* 3 Warm-Cream Quick Facts */}
              <div className="mt-7 grid grid-cols-3 gap-2.5 sm:max-w-lg sm:gap-3">
                <div className="rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-3.5 text-[#043640] shadow-md">
                  <p className="font-display text-xl font-extrabold text-[#B45309] sm:text-2xl">
                    30
                  </p>
                  <p className="text-[11px] font-bold text-[#1B5965] sm:text-xs">
                    SKUs / Flavours
                  </p>
                </div>
                <div className="rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-3.5 text-[#043640] shadow-md">
                  <p className="font-display text-xl font-extrabold text-[#008B99] sm:text-2xl">
                    180ml
                  </p>
                  <p className="text-[11px] font-bold text-[#1B5965] sm:text-xs">
                    Glass &amp; PET
                  </p>
                </div>
                <div className="rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-3.5 text-[#043640] shadow-md">
                  <p className="font-display text-xl font-extrabold text-[#043640] sm:text-2xl">
                    Direct
                  </p>
                  <p className="text-[11px] font-bold text-[#1B5965] sm:text-xs">
                    Plant Supply
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={buildWhatsAppApplication()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC107] px-7 py-3.5 text-sm font-extrabold text-[#043640] shadow-xl transition active:scale-[0.98] hover:scale-[1.02] hover:bg-[#ffd043] sm:w-auto"
                >
                  Apply on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={`tel:+${BRAND_INFO.phoneRaw}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-[#043640]/40 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15 sm:w-auto"
                >
                  <Phone className="h-4 w-4 text-[#FFC107]" />
                  +91 {BRAND_INFO.phone}
                </a>

                <a
                  href="#volume-estimator"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-extrabold text-[#FFC107] transition hover:bg-white/10 sm:w-auto"
                >
                  <Calculator className="h-3.5 w-3.5" />
                  Estimate Volume
                </a>
              </div>
            </motion.div>

            {/* RIGHT: Official Uncropped Visiting Card (Tap to Zoom) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="flex flex-col items-center lg:col-span-5"
            >
              <PopPhotoCard
                src="/images/company-card.jpg"
                alt="Aggarwal Soda Pvt. Ltd. official business card"
                width={1200}
                height={750}
                accentColor="#FFC107"
                badge="Official Plant"
                captionTitle={BRAND_INFO.companyName}
                captionSub="Mudki, Distt. Ferozepur • Tap to zoom"
                tiltDirection="right"
                priority
                maxWidthClass="max-w-[360px] sm:max-w-[440px]"
              />

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#043640]/55 px-4 py-1.5 text-xs font-bold text-cyan-50 backdrop-blur-md">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#FFC107]" />
                <span>FSSAI: {BRAND_INFO.fssai} • CIN Verified</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* 2. CROSS-LINK BANNER TO BRANDED OUTLETS (Prevents Confusion With /cafe-model) */}
        <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#FFC107]/45 bg-[#FFFDF2] p-5 text-[#043640] shadow-sm sm:flex-row sm:items-center sm:p-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#043640] text-[#FFC107]">
              <Building2 className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                Looking to Open a Branded Outlet Instead?
              </p>
              <p className="mt-0.5 text-sm font-bold text-[#043640]">
                Compare our JAMBIRA Cafe (₹1–2 Lakh), Cart (₹1.75 Lakh), and
                Franchise with Pickup Vehicle (₹8 Lakh) formats.
              </p>
            </div>
          </div>

          <Link
            href="/cafe-model"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#043640] px-5 py-2.5 text-xs font-extrabold text-[#FFC107] shadow-sm transition hover:bg-[#065A69] sm:text-sm"
          >
            View Cafe &amp; Cart Models
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3. THREE B2B PARTNER PILLARS */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group rounded-3xl border border-[#065A69]/12 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#00A8B5] hover:shadow-lg"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#043640] text-[#FFC107] shadow-sm transition-transform group-hover:scale-105">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-display text-sm font-extrabold text-[#008C9E]/45">
                    {item.step}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-extrabold text-[#043640]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#1B5965]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* 4. INTERACTIVE B2B VOLUME & GROSS MARGIN PLANNER + DIRECT APPLICATION */}
        <section
          id="volume-estimator"
          className="mt-14 scroll-mt-24 rounded-[2.2rem] border border-[#065A69]/15 bg-white p-6 shadow-xl sm:mt-16 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E0F7FA] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#065A69]">
                <Calculator className="h-3.5 w-3.5 text-[#008C9E]" />
                Interactive B2B Volume Planner
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#043640] sm:text-4xl">
                Estimate Your Potential Monthly Trade Volume
              </h2>
            </div>

            {/* Quick Scale Presets */}
            <div className="flex flex-wrap gap-2">
              {PARTNER_PRESETS.map((preset) => {
                const active = partnerType === preset.label;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 ${
                      active
                        ? "bg-[#043640] text-[#FFC107] shadow-md"
                        : "border border-[#065A69]/15 bg-[#F2FCFD] text-[#043640] hover:border-[#008C9E]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Sliders + City Qualification */}
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div className="rounded-2xl border border-[#065A69]/12 bg-[#F2FCFD] p-5">
                <div className="flex items-center justify-between text-sm font-bold text-[#043640]">
                  <label htmlFor="monthly-crates-slider">
                    Monthly Crates Sold
                  </label>
                  <span className="rounded-full bg-white px-3 py-0.5 font-display text-sm font-extrabold text-[#B45309] shadow-xs">
                    {monthlyCrates} crates (~{approxDailyCrates}/day)
                  </span>
                </div>
                <input
                  id="monthly-crates-slider"
                  type="range"
                  min={50}
                  max={1500}
                  step={25}
                  value={monthlyCrates}
                  onChange={(e) => setMonthlyCrates(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#065A69]/20 accent-[#008C9E]"
                />
                <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-[#487E89]">
                  <span>50 crates</span>
                  <span>500 crates</span>
                  <span>1,500 crates</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#065A69]/12 bg-[#F2FCFD] p-5">
                <div className="flex items-center justify-between text-sm font-bold text-[#043640]">
                  <label htmlFor="margin-per-crate-slider">
                    Assumed Gross Margin per Crate (₹)
                  </label>
                  <span className="rounded-full bg-white px-3 py-0.5 font-display text-sm font-extrabold text-[#008C9E] shadow-xs">
                    ₹{marginPerCrate} / crate
                  </span>
                </div>
                <input
                  id="margin-per-crate-slider"
                  type="range"
                  min={25}
                  max={100}
                  step={5}
                  value={marginPerCrate}
                  onChange={(e) => setMarginPerCrate(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#065A69]/20 accent-[#008C9E]"
                />
                <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-[#487E89]">
                  <span>₹25 (Conservative)</span>
                  <span>₹60 (Mid-range)</span>
                  <span>₹100 (Bulk tier)</span>
                </div>
              </div>

              {/* Optional City Input to Pre-Fill WhatsApp */}
              <div>
                <label
                  htmlFor="distributor-city"
                  className="block text-xs font-extrabold uppercase tracking-wider text-[#487E89]"
                >
                  Your City / District (For Territory Availability Check)
                </label>
                <input
                  id="distributor-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Ferozepur, Faridkot, Moga, Bathinda, Tarn Taran..."
                  className="mt-2 w-full rounded-xl border border-[#065A69]/20 bg-[#F2FCFD] px-4 py-3 text-base text-[#043640] placeholder:text-[#487E89]/75 focus:border-[#008C9E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A8B5]/25 sm:text-sm"
                />
              </div>

              <p className="text-xs leading-relaxed text-[#487E89]">
                *Illustrative gross-margin calculation only (does not deduct
                transport, storage, or local operating costs). Actual trade
                margins depend on pack type, order volume, and territory—request
                the official rate card on WhatsApp.
              </p>
            </div>

            {/* Right: Ocean-Teal Live Output Card */}
            <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-[#00A8B5]/30 bg-gradient-to-br from-[#044D5A] via-[#066575] to-[#008C9E] p-6 text-white shadow-xl sm:p-7 lg:col-span-5">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FFC107]">
                  <Package className="h-3.5 w-3.5" />
                  {partnerType} Projection
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-cyan-100/80">
                  Estimated Monthly Gross Margin
                </p>
                <p className="mt-1 font-display text-4xl font-extrabold text-white sm:text-5xl">
                  ₹{estimatedMonthlyProfit.toLocaleString("en-IN")}
                </p>

                <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-sm text-cyan-50/90">
                  <div className="flex items-center justify-between gap-2">
                    <span>Annualized Gross Estimate</span>
                    <strong className="font-display text-base text-[#FFC107]">
                      ₹{estimatedAnnualProfit.toLocaleString("en-IN")} / yr
                    </strong>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-cyan-100/80">
                    <span>Average Dispatch Pace</span>
                    <span className="font-bold text-white">
                      ~{approxDailyCrates} crates / day
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 space-y-2.5">
                <a
                  href={buildWhatsAppApplication()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC107] px-6 py-3.5 text-sm font-extrabold text-[#043640] shadow-lg transition active:scale-[0.98] hover:scale-[1.02] hover:bg-[#ffd043]"
                >
                  <Send className="h-4 w-4" />
                  Request Rate Card on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/30 bg-black/20 px-6 py-3 text-xs font-bold text-white transition hover:bg-white/15"
                >
                  Or Send Email Inquiry Instead
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5. WHAT WE LOOK FOR + DIRECT PLANT DETAILS */}
        <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#065A69]/12 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#008B99]">
              Simple Onboarding
            </span>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-[#043640]">
              What Helps You Start Faster
            </h3>
            <ul className="mt-5 space-y-3">
              {REQUIREMENTS.map((req) => (
                <li
                  key={req}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#1B5965]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008C9E]" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#FFC107]/45 bg-[#FFFDF2] p-6 text-[#043640] shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B45309]">
                Plant &amp; Dispatch Desk
              </span>
              <h3 className="mt-2 font-display text-2xl font-extrabold text-[#043640]">
                {BRAND_INFO.companyName}
              </h3>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-[#1B5965] hover:text-[#008C9E] hover:underline"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                <span>{BRAND_INFO.address}</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#065A69]/12 pt-4">
              <a
                href={`tel:+${BRAND_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#043640] px-5 py-2.5 text-xs font-extrabold text-[#FFC107] transition hover:bg-[#065A69]"
              >
                <Phone className="h-3.5 w-3.5" />
                +91 {BRAND_INFO.phone}
              </a>
              <span className="text-[11px] font-bold text-[#487E89]">
                CIN: {BRAND_INFO.cin}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}