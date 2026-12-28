"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Store,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Phone,
  Sparkles,
  MapPin,
  Home,
  ChevronRight,
  ShoppingBag,
  Truck,
  SlidersHorizontal,
  ArrowDown,
  Building2,
  ShieldCheck,
  Send,
} from "lucide-react";
import { BRAND_INFO, BUSINESS_MODELS, getWhatsAppUrl } from "@/config/brand";
import FizzCanvas from "@/components/FizzCanvas";
import PopPhotoCard from "@/components/PopPhotoCard";

type ModelId = "cafe" | "cart" | "franchise";

const MODEL_META: Record<
  ModelId,
  {
    icon: typeof Store;
    shortName: string;
    bestFor: string;
    footprint: string;
  }
> = {
  cafe: {
    icon: Store,
    shortName: "Cafe Model",
    bestFor: "Markets, malls, colleges & high-footfall streets",
    footprint: "Compact takeaway counter",
  },
  cart: {
    icon: ShoppingBag,
    shortName: "Cart Model",
    bestFor: "Evening bazaars, parks, fairs & busy chowks",
    footprint: "Mobile ready-to-roll cart",
  },
  franchise: {
    icon: Truck,
    shortName: "Franchise + Pickup",
    bestFor: "City-wide retail supply + flagship counter sales",
    footprint: "Flagship kiosk + pickup vehicle",
  },
};

const SPACE_OPTIONS = [
  "Shop / Spot Ready",
  "Shortlisting Location",
  "Existing Distributor / Retailer",
] as const;

export default function CafeModelPage() {
  const cafeModel = BUSINESS_MODELS[0];

  // Default deep-dive to Cart so scrolling below the Cafe Hero shows fresh content immediately
  const [selectedId, setSelectedId] = useState<ModelId>("cart");

  // Interactive Payback Estimator states (anchored proportionally to official brochure baselines)
  const [cafePacePct, setCafePacePct] = useState<number>(100);
  const [cartCrates, setCartCrates] = useState<number>(20);
  const [franchiseCrates, setFranchiseCrates] = useState<number>(30);

  // Fast-Track WhatsApp Lead Builder states
  const [enquiryModelId, setEnquiryModelId] = useState<ModelId>("cafe");
  const [city, setCity] = useState<string>("");
  const [spaceStatus, setSpaceStatus] = useState<string>(SPACE_OPTIONS[0]);

  const activeModel =
    BUSINESS_MODELS.find((m) => m.id === selectedId) || cafeModel;
  const enquiryModel =
    BUSINESS_MODELS.find((m) => m.id === enquiryModelId) || cafeModel;

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BRAND_INFO.companyName} ${BRAND_INFO.address}`
  )}`;

  // Proportional estimate strictly anchored to brochure figures:
  // Cafe: 100% target pace = 30 days* | Cart: 20 crates/day = 60 days* | Franchise: 30 crates/day = 165 days*
  const estimatedDays =
    selectedId === "cafe"
      ? Math.max(18, Math.round(30 * (100 / cafePacePct)))
      : selectedId === "cart"
        ? Math.max(25, Math.round(60 * (20 / cartCrates)))
        : Math.max(60, Math.round(165 * (30 / franchiseCrates)));

  const buildQualifiedWhatsAppUrl = () => {
    const cleanCity = city.trim() || "Not specified yet";
    const msg = [
      `Hi ${BRAND_INFO.companyName} team!`,
      `I want complete setup details for the ${enquiryModel.name} (${enquiryModel.investment}).`,
      `• City / Area: ${cleanCity}`,
      `• Current Status: ${spaceStatus}`,
      `Please share requirements and next steps.`,
    ].join("\n");
    return getWhatsAppUrl(msg);
  };

  const selectAndInspect = (id: ModelId) => {
    setSelectedId(id);
    setEnquiryModelId(id);
    const el = document.getElementById("model-deep-dive");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F2FCFD] text-[#043640]">
      {/* 1. AQUA-TEAL FLAGSHIP CAFE MODEL HERO */}
      <section className="relative overflow-x-clip overflow-y-hidden border-b border-white/15 bg-gradient-to-br from-[#008F9F] via-[#007D8F] to-[#055866] py-10 text-white sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[18%] h-80 w-80 rounded-full bg-[#FFC107]/22 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[8%] h-72 w-72 rounded-full bg-cyan-200/20 blur-[110px]"
        />

        <FizzCanvas accentColor="#FFFFFF" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Breadcrumb, Headline, Warm-Cream Stat Cards & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="min-w-0 lg:col-span-7"
            >
              {/* Breadcrumb */}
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
                <span className="text-[#FFC107]">Cafe &amp; Business Models</span>
              </nav>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#043640]/40 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFC107] backdrop-blur-md sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                Sip Freshness, Feel the Joy • Business Opportunity
              </span>

              <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white drop-shadow-sm sm:text-6xl">
                JAMBIRA <span className="text-[#FFC107]">Cafe Model</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-cyan-50/95 sm:text-lg">
                Start your own compact takeaway &amp; pick-up JAMBIRA beverage
                counter—serving all 30 chilled flavours with direct supply from{" "}
                <strong className="text-white">{BRAND_INFO.companyName}</strong>
              </p>

              {/* 3 Warm-Cream Stat Cards Matching the Official Cafe Poster */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-4 text-[#043640] shadow-lg">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#008B99]">
                    <Store className="h-4 w-4 shrink-0" />
                    Low Investment
                  </div>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#B45309]">
                    {cafeModel.investment}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#1B5965]">
                    Compact Easy-to-Start Setup
                  </p>
                </div>

                <div className="rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-4 text-[#043640] shadow-lg">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#008B99]">
                    <TrendingUp className="h-4 w-4 shrink-0" />
                    Daily Sales &amp; ROI
                  </div>
                  <p className="mt-2 font-display text-xl font-extrabold leading-tight text-[#043640]">
                    High Daily Sales
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#1B5965]">
                    Strong Margin Opportunity
                  </p>
                </div>

                <div className="rounded-2xl border border-[#FFC107]/45 bg-[#FFFDF2] p-4 text-[#043640] shadow-lg">
                  <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#008B99]">
                    <Clock className="h-4 w-4 shrink-0" />
                    Est. Recovery
                  </div>
                  <p className="mt-2 font-display text-2xl font-extrabold text-[#B45309]">
                    30 Days*
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#1B5965]">
                    Rapid Break-Even Target
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[11px] text-cyan-100/80">
                {cafeModel.disclaimer}
              </p>

              {/* Primary CTAs */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={getWhatsAppUrl(cafeModel.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC107] px-7 py-3.5 text-sm font-extrabold text-[#043640] shadow-xl transition active:scale-[0.98] hover:scale-[1.02] sm:w-auto"
                >
                  Enquire on WhatsApp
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
                  href="#compare-models"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-extrabold text-[#FFC107] transition hover:bg-white/10 sm:w-auto"
                >
                  Compare All 3 Models
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>

            {/* RIGHT: Official Cafe Model Popping Brochure */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="flex flex-col items-center lg:col-span-5"
            >
              <PopPhotoCard
                src={cafeModel.image}
                alt="JAMBIRA Cafe Model official brochure"
                width={cafeModel.width}
                height={cafeModel.height}
                accentColor="#FFC107"
                badge="Flagship Cafe"
                captionTitle="JAMBIRA Takeaway & Pick-Up Cafe"
                captionSub="Tap poster to inspect full brochure"
                tiltDirection="right"
                priority
                maxWidthClass="max-w-[300px] sm:max-w-[360px]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. AT-A-GLANCE 3-MODEL COMPARISON MATRIX (Crisp Ice-White Band) */}
      <section
        id="compare-models"
        className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8"
      >
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#065A69]/15 bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#008B99] shadow-xs">
            Side-by-Side Comparison
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#043640] sm:text-5xl">
            Pick the Format That Fits{" "}
            <span className="text-[#008C9E]">Your Budget.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#1B5965] sm:text-base">
            Compare all three official JAMBIRA business models at a glance. Tap
            any format to open its full brochure and payback estimator below.
          </p>
        </div>

        {/* 3 Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {BUSINESS_MODELS.map((model) => {
            const meta = MODEL_META[model.id];
            const Icon = meta.icon;
            const isSelected = model.id === selectedId;
            const isFeatured = model.id === "cafe";

            return (
              <div
                key={model.id}
                className={`relative flex flex-col justify-between rounded-3xl border-2 p-6 transition-all duration-300 ${
                  isSelected
                    ? "border-[#008C9E] bg-white shadow-xl -translate-y-1"
                    : "border-[#065A69]/12 bg-white/90 shadow-sm hover:-translate-y-1 hover:border-[#00A8B5]/60 hover:shadow-lg"
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3 right-5 rounded-full bg-[#FFC107] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#043640] shadow-sm">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#043640] text-[#FFC107] shadow-sm">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#E0F7FA] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#065A69]">
                      {model.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#043640]">
                    {model.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#487E89]">
                    {meta.footprint}
                  </p>

                  {/* Core Numbers Box */}
                  <div className="mt-5 space-y-2.5 rounded-2xl border border-[#FFC107]/40 bg-[#FFFDF2] p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#487E89]">
                        Investment
                      </span>
                      <span className="font-display text-lg font-extrabold text-[#B45309]">
                        {model.investment}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 border-t border-[#065A69]/10 pt-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#487E89]">
                        {model.secondStatLabel}
                      </span>
                      <span className="text-xs font-extrabold text-[#043640]">
                        {model.secondStatValue}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 border-t border-[#065A69]/10 pt-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#487E89]">
                        Est. Payback
                      </span>
                      <span className="text-xs font-extrabold text-[#008C9E]">
                        {model.payback}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#1B5965]">
                    <strong className="text-[#043640]">Best for:</strong>{" "}
                    {meta.bestFor}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => selectAndInspect(model.id)}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold transition active:scale-[0.98] sm:text-sm ${
                    isSelected
                      ? "bg-[#043640] text-[#FFC107] shadow-md"
                      : "border border-[#065A69]/20 bg-[#F2FCFD] text-[#043640] hover:bg-[#043640] hover:text-[#FFC107]"
                  }`}
                >
                  {isSelected
                    ? `Viewing ${meta.shortName}`
                    : `Inspect ${meta.shortName}`}
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. INTERACTIVE MODEL DEEP-DIVE + BROCHURE-ANCHORED PAYBACK ESTIMATOR */}
      <section
        id="model-deep-dive"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8"
      >
        {/* Switcher Pills */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#008B99]">
              Detailed Breakdown &amp; Estimator
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#043640] sm:text-4xl">
              Explore Each Model Up Close
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select JAMBIRA Business Model"
            className="flex flex-wrap justify-center gap-2"
          >
            {BUSINESS_MODELS.map((model) => {
              const Icon = MODEL_META[model.id].icon;
              const active = model.id === selectedId;
              return (
                <button
                  key={model.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedId(model.id);
                    setEnquiryModelId(model.id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-extrabold transition-all active:scale-[0.98] sm:px-5 sm:text-sm ${
                    active
                      ? "bg-[#043640] text-[#FFC107] shadow-md"
                      : "border border-[#065A69]/15 bg-white text-[#043640] hover:border-[#00A8B5]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {MODEL_META[model.id].shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Deep-Dive White Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModel.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="mt-8 grid grid-cols-1 items-start gap-8 rounded-[2rem] border border-[#065A69]/15 bg-white p-5 shadow-xl sm:p-9 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left: Official Brochure Visual */}
            <div className="flex justify-center lg:col-span-5">
              <PopPhotoCard
                src={activeModel.image}
                alt={`${activeModel.name} official brochure`}
                width={activeModel.width}
                height={activeModel.height}
                accentColor={activeModel.accent}
                badge={activeModel.badge}
                captionTitle={activeModel.name}
                captionSub="Tap poster to zoom full brochure"
                tiltDirection="left"
                maxWidthClass="max-w-[290px] sm:max-w-[350px]"
              />
            </div>

            {/* Right: Model Details + Interactive Payback Scenario Slider */}
            <div className="min-w-0 lg:col-span-7">
              <span className="inline-block rounded-full bg-[#E0F7FA] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#065A69]">
                {activeModel.badge}
              </span>

              <h3 className="mt-3 font-display text-3xl font-extrabold text-[#043640] sm:text-4xl">
                {activeModel.name}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#1B5965] sm:text-base">
                {activeModel.tagline}
              </p>

              {/* 3 Warm-Cream Core Figures */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#FFC107]/40 bg-[#FFFDF2] p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#487E89]">
                    Investment
                  </p>
                  <p className="mt-1 font-display text-xl font-extrabold text-[#B45309]">
                    {activeModel.investment}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#FFC107]/40 bg-[#FFFDF2] p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#487E89]">
                    {activeModel.secondStatLabel}
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-[#043640]">
                    {activeModel.secondStatValue}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#FFC107]/40 bg-[#FFFDF2] p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#487E89]">
                    Brochure Payback
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-[#008C9E]">
                    {activeModel.payback}
                  </p>
                </div>
              </div>

              {/* Interactive Payback Pace Estimator (Scaled proportionally from official brochure baseline) */}
              <div className="mt-6 rounded-2xl border border-[#00A8B5]/25 bg-[#F2FCFD] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#065A69]">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#008C9E]" />
                    Interactive Payback Pace Estimator
                  </span>
                  <span className="rounded-full bg-[#043640] px-3 py-1 font-display text-xs font-extrabold text-[#FFC107]">
                    ~{estimatedDays} Days*
                  </span>
                </div>

                {selectedId === "cafe" && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-bold text-[#1B5965]">
                      <label htmlFor="cafe-pace-slider">
                        Daily Footfall vs. Target Pace
                      </label>
                      <span className="font-extrabold text-[#043640]">
                        {cafePacePct}%{" "}
                        {cafePacePct === 100
                          ? "(Brochure Baseline)"
                          : cafePacePct < 100
                            ? "(Conservative)"
                            : "(High-Footfall Spot)"}
                      </span>
                    </div>
                    <input
                      id="cafe-pace-slider"
                      type="range"
                      min={50}
                      max={150}
                      step={10}
                      value={cafePacePct}
                      onChange={(e) => setCafePacePct(Number(e.target.value))}
                      className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#065A69]/20 accent-[#008C9E]"
                    />
                    <div className="mt-1 flex justify-between text-[10px] font-semibold text-[#487E89]">
                      <span>50% (Slower start)</span>
                      <span>100% (30 Days*)</span>
                      <span>150% (Peak season)</span>
                    </div>
                  </div>
                )}

                {selectedId === "cart" && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-bold text-[#1B5965]">
                      <label htmlFor="cart-crates-slider">
                        Estimated Daily Sales Volume
                      </label>
                      <span className="font-extrabold text-[#043640]">
                        {cartCrates} Crates / Day{" "}
                        {cartCrates === 20 ? "(Brochure Target)" : ""}
                      </span>
                    </div>
                    <input
                      id="cart-crates-slider"
                      type="range"
                      min={10}
                      max={40}
                      step={2}
                      value={cartCrates}
                      onChange={(e) => setCartCrates(Number(e.target.value))}
                      className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#065A69]/20 accent-[#008C9E]"
                    />
                    <div className="mt-1 flex justify-between text-[10px] font-semibold text-[#487E89]">
                      <span>10 Crates/day</span>
                      <span>20 Crates (60 Days*)</span>
                      <span>40 Crates/day</span>
                    </div>
                  </div>
                )}

                {selectedId === "franchise" && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-bold text-[#1B5965]">
                      <label htmlFor="franchise-crates-slider">
                        Estimated Daily Sales + Distribution Volume
                      </label>
                      <span className="font-extrabold text-[#043640]">
                        {franchiseCrates} Crates / Day{" "}
                        {franchiseCrates === 30 ? "(Brochure Target)" : ""}
                      </span>
                    </div>
                    <input
                      id="franchise-crates-slider"
                      type="range"
                      min={15}
                      max={60}
                      step={3}
                      value={franchiseCrates}
                      onChange={(e) =>
                        setFranchiseCrates(Number(e.target.value))
                      }
                      className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#065A69]/20 accent-[#008C9E]"
                    />
                    <div className="mt-1 flex justify-between text-[10px] font-semibold text-[#487E89]">
                      <span>15 Crates/day</span>
                      <span>30 Crates (165 Days*)</span>
                      <span>60 Crates/day</span>
                    </div>
                  </div>
                )}

                <p className="mt-3 text-[11px] leading-relaxed text-[#487E89]">
                  {activeModel.disclaimer} Scaled proportionally for planning
                  only; actual timelines vary by rent, season, staff, and local
                  demand.
                </p>
              </div>

              {/* Key Highlights */}
              <ul className="mt-6 space-y-2.5">
                {activeModel.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#1B5965]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008C9E]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Direct Actions */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={getWhatsAppUrl(activeModel.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#043640] px-7 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-lg transition hover:scale-[1.02] hover:bg-[#065A69] sm:w-auto"
                >
                  Enquire About {MODEL_META[activeModel.id].shortName}
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-full border border-[#065A69]/20 bg-[#F2FCFD] px-6 py-3.5 text-sm font-bold text-[#043640] transition hover:border-[#008C9E] sm:w-auto"
                >
                  Send Email Enquiry
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 4. FAST-TRACK PARTNER ENQUIRY BUILDER + DIRECT OFFICE BAND */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.2rem] border border-[#00A8B5]/30 bg-gradient-to-br from-[#044D5A] via-[#066575] to-[#008C9E] p-6 text-white shadow-2xl sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FFC107]/20 blur-[100px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left: Office Info & Direct Trust Credentials */}
            <div className="min-w-0 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FFC107]">
                <Building2 className="h-3.5 w-3.5" />
                Direct From Manufacturer
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Ready to Launch in{" "}
                <span className="text-[#FFC107]">Your City?</span>
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-cyan-50/90">
                Skip back-and-forth messages. Pick your model and city on the
                right to send a pre-filled inquiry straight to our franchise
                desk on WhatsApp—or visit us in Mudki.
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-white/15 bg-[#03343E]/60 p-4 text-xs text-cyan-50/90 backdrop-blur-sm">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition hover:text-[#FFC107]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                  <span>
                    <strong className="block text-white">
                      {BRAND_INFO.companyName}
                    </strong>
                    {BRAND_INFO.address}
                  </span>
                </a>

                <div className="flex flex-wrap items-center gap-2 border-t border-white/15 pt-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-[#7EF9FF]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#FFC107]" />
                    FSSAI: {BRAND_INFO.fssai}
                  </span>
                  <a
                    href={`tel:+${BRAND_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[#FFC107] px-3 py-1 text-[11px] font-extrabold text-[#043640]"
                  >
                    <Phone className="h-3 w-3" />
                    +91 {BRAND_INFO.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Warm-Cream Fast-Track WhatsApp Builder */}
            <div className="min-w-0 lg:col-span-7">
              <div className="rounded-3xl border border-[#FFC107]/45 bg-[#FFFDF2] p-5 text-[#043640] shadow-xl sm:p-7">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#008B99]">
                  60-Second Inquiry Builder (Zero Login)
                </p>
                <h3 className="mt-1 font-display text-xl font-extrabold text-[#043640] sm:text-2xl">
                  Request Setup Details on WhatsApp
                </h3>

                {/* Step 1: Model Picker */}
                <div className="mt-5">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#487E89]">
                    1. Which model interests you?
                  </label>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {BUSINESS_MODELS.map((model) => {
                      const active = enquiryModelId === model.id;
                      return (
                        <button
                          key={model.id}
                          type="button"
                          onClick={() => setEnquiryModelId(model.id)}
                          className={`rounded-xl border px-3 py-2.5 text-left transition ${
                            active
                              ? "border-[#043640] bg-[#043640] text-white shadow-sm"
                              : "border-[#065A69]/15 bg-white text-[#043640] hover:border-[#008C9E]"
                          }`}
                        >
                          <p
                            className={`text-xs font-extrabold ${
                              active ? "text-[#FFC107]" : "text-[#043640]"
                            }`}
                          >
                            {MODEL_META[model.id].shortName}
                          </p>
                          <p
                            className={`text-[11px] font-semibold ${
                              active ? "text-cyan-100" : "text-[#487E89]"
                            }`}
                          >
                            {model.investment}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: City / Area Input */}
                <div className="mt-4">
                  <label
                    htmlFor="partner-city"
                    className="block text-xs font-extrabold uppercase tracking-wider text-[#487E89]"
                  >
                    2. Your City / Town
                  </label>
                  <input
                    id="partner-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Ferozepur, Moga, Ludhiana, Bathinda..."
                    className="mt-2 w-full rounded-xl border border-[#065A69]/20 bg-white px-4 py-3 text-base text-[#043640] placeholder:text-[#487E89]/70 focus:border-[#008C9E] focus:outline-none focus:ring-2 focus:ring-[#00A8B5]/25 sm:text-sm"
                  />
                </div>

                {/* Step 3: Space Status */}
                <div className="mt-4">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#487E89]">
                    3. Space / Setup Status
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SPACE_OPTIONS.map((opt) => {
                      const active = spaceStatus === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSpaceStatus(opt)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                            active
                              ? "border-[#008C9E] bg-[#E0F7FA] text-[#043640]"
                              : "border-[#065A69]/15 bg-white text-[#1B5965] hover:border-[#00A8B5]"
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit via WhatsApp */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={buildQualifiedWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC107] px-7 py-3.5 text-sm font-extrabold text-[#043640] shadow-lg transition active:scale-[0.98] hover:scale-[1.02] hover:bg-[#ffd043] sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Send Pre-Filled WhatsApp Inquiry
                    <ArrowUpRight className="h-4 w-4" />
                  </a>

                  <span className="text-[11px] font-medium text-[#487E89]">
                    Opens WhatsApp directly with your details filled in.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}