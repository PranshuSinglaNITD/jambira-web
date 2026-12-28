"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  GlassWater,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Lightbulb,
  Award,
  Leaf,
  HeartHandshake,
  Globe,
  Store,
  Phone,
  Building2,
  CheckCircle2,
  MessageSquareHeart,
  Droplets,
} from "lucide-react";
import { BRAND_INFO, FLAVORS, getWhatsAppUrl } from "@/config/brand";
import PageHeroBanner from "@/components/PageHeroBanner";
import PopPhotoCard from "@/components/PopPhotoCard";
import FizzCanvas from "@/components/FizzCanvas";

const MISSION_VISION = {
  mission: {
    eyebrow: "Our Purpose Today",
    heading: "Our Mission",
    quote:
      "To craft refreshing beverages of consistent quality and great taste. At JAMBIRA, we combine innovation, strict hygiene and dependable service to build lasting relationships with our customers. We are committed to bringing freshness and joy to every occasion, so that every bottle delivers a taste people love and trust. As we grow, we aim to make JAMBIRA a favourite choice in every home.",
    values: [
      {
        icon: Lightbulb,
        label: "Innovation",
        note: "30 vibrant recipes crafted for Indian palates",
      },
      {
        icon: Award,
        label: "Quality",
        note: "Consistent fizz, clarity & FSSAI-checked batches",
      },
      {
        icon: Leaf,
        label: "Sustainability",
        note: "Reusable classic glass & responsible packaging",
      },
      {
        icon: HeartHandshake,
        label: "Customer Satisfaction",
        note: "Dependable taste families return to daily",
      },
    ],
  },
  vision: {
    eyebrow: "Where We Are Headed",
    heading: "Our Vision",
    quote:
      "To become one of the most trusted and loved beverage brands, known for quality, great taste and innovation. At JAMBIRA, we aspire to refresh every home and every celebration with drinks that bring people together. We will keep improving our products, introducing exciting new flavours and growing into new markets, while caring for our customers and the environment at every step.",
    values: [
      {
        icon: Sparkles,
        label: "New Flavours",
        note: "Expanding Mojitos, Masala Sodas & Refreshers",
      },
      {
        icon: Globe,
        label: "Market Expansion",
        note: "Growing Cafe, Cart & Distributor footprints",
      },
      {
        icon: Leaf,
        label: "Eco Care",
        note: "Mindful bottling & cleaner operations at scale",
      },
      {
        icon: HeartHandshake,
        label: "Brand Loyalty",
        note: "Earning trust one chilled bottle at a time",
      },
    ],
  },
} as const;

const MILESTONES = [
  {
    step: "01",
    title: "Born in Punjab’s Heartland",
    desc: "Founded by Aggarwal Soda Pvt. Ltd. in Mudki, District Ferozepur—built on genuine Punjab hospitality and crisp, high-fizz refreshment.",
  },
  {
    step: "02",
    title: "Purified Base & Bold Extracts",
    desc: "Crafted with purified water, balanced carbonation, and punchy citrus, mint, and masala profiles tuned for peak Indian summers.",
  },
  {
    step: "03",
    title: "180ml Glass & Food-Grade PET",
    desc: "Sealed in classic returnable glass bottles and certified food-grade plastic packs so every sip stays sharply carbonated and chills fast.",
  },
  {
    step: "04",
    title: "FSSAI-Checked Quality Control",
    desc: "Produced under strict hygienic standards (FSSAI 1212262410081) so every single bottle tastes the same from first pop to last drop.",
  },
] as const;

const QUALITY_PROMISES = [
  "Direct bottling & dispatch from Mudki, District Ferozepur",
  "30 official flavours spanning Mojito, Masala Soda & Refreshers",
  "Classic 180ml glass & easy-carry food-grade PET options",
  "Transparent compliance with verified FSSAI & Corporate CIN",
] as const;

export default function OurStoryPage() {
  const [activeTab, setActiveTab] = useState<"mission" | "vision">("mission");
  const currentStatement = MISSION_VISION[activeTab];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BRAND_INFO.companyName} ${BRAND_INFO.address}`
  )}`;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F2FCFD] text-[#043640]">
      {/* 1. AQUA-TEAL STORY HERO WITH STATS & JUMP ACTIONS */}
      <PageHeroBanner
        badge="Family Craft • Modern Fizz"
        breadcrumbLabel="Our Story"
        title="The Glowing Story Behind"
        highlight="JAMBIRA."
        description="Bringing back the pure joy of popping open an ice-cold bottle—crafted in Punjab with modern hygiene, 30 vibrant flavours, and honest hospitality."
        imageSrc="/images/j-neon-sign.jpg"
        imageAlt="JAMBIRA glowing J-shaped citrus glass emblem"
        imageBadge="Signature Emblem"
        stats={[
          { value: String(FLAVORS.length), label: "Bold Flavours" },
          { value: "180ml", label: "Glass & PET" },
          { value: "Punjab", label: "Mudki Plant" },
        ]}
      >
        <a
          href="#mission-vision"
          className="inline-flex items-center gap-2 rounded-full bg-[#FFC107] px-6 py-3 text-sm font-extrabold text-[#043640] shadow-lg transition hover:scale-[1.02] hover:bg-[#ffd043]"
        >
          Our Mission &amp; Vision
          <ArrowRight className="h-4 w-4" />
        </a>
        <Link
          href="/flavors"
          className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#043640]/40 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15"
        >
          Explore 30 Flavours
        </Link>
      </PageHeroBanner>

      {/* 2. INTERACTIVE MISSION & VISION SHOWCASE (Crisp Ice-White Band) */}
      <section
        id="mission-vision"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Interactive Switcher + Official Statement + 4 Value Cards */}
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#065A69]/15 bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#008B99] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              What Drives Aggarwal Soda Pvt. Ltd.
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#043640] sm:text-5xl">
              Sip Freshness,{" "}
              <span className="text-[#008C9E]">Feel the Joy.</span>
            </h2>

            {/* Mission / Vision Tabs */}
            <div
              role="tablist"
              aria-label="JAMBIRA Mission and Vision"
              className="mt-6 inline-flex rounded-full border border-[#065A69]/15 bg-white p-1 shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "mission"}
                onClick={() => setActiveTab("mission")}
                className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                  activeTab === "mission"
                    ? "bg-[#043640] text-[#FFC107] shadow-md"
                    : "text-[#043640] hover:text-[#008C9E]"
                }`}
              >
                Our Mission
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "vision"}
                onClick={() => setActiveTab("vision")}
                className={`rounded-full px-5 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                  activeTab === "vision"
                    ? "bg-[#043640] text-[#FFC107] shadow-md"
                    : "text-[#043640] hover:text-[#008C9E]"
                }`}
              >
                Our Vision
              </button>
            </div>

            {/* Animated Statement + 4 Pillars */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="mt-6"
              >
                {/* Warm-Cream Quote Panel */}
                <div className="rounded-3xl border border-[#FFC107]/50 bg-[#FFFDF2] p-5 shadow-md sm:p-7">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#B45309]">
                    {currentStatement.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-[#043640]">
                    {currentStatement.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed font-medium text-[#1B5965] sm:text-base">
                    &ldquo;{currentStatement.quote}&rdquo;
                  </p>
                </div>

                {/* 4 Official Value Badges */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {currentStatement.values.map((val) => {
                    const Icon = val.icon;
                    return (
                      <div
                        key={val.label}
                        className="flex items-start gap-3.5 rounded-2xl border border-[#065A69]/12 bg-white p-4 shadow-xs transition hover:border-[#00A8B5] hover:shadow-md"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#043640] text-[#FFC107]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-extrabold text-[#043640]">
                            {val.label}
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-[#487E89]">
                            {val.note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Official Mission & Vision Brochure Poster */}
          <div className="flex justify-center lg:col-span-5">
            <PopPhotoCard
              src="/images/mission-vision.jpg"
              alt="JAMBIRA Official Mission and Vision brochure"
              width={1080}
              height={1440}
              accentColor="#FFC107"
              badge="Official Charter"
              captionTitle="Our Mission & Vision"
              captionSub="Tap poster to inspect full brochure"
              tiltDirection="right"
              maxWidthClass="max-w-[300px] sm:max-w-[360px]"
            />
          </div>
        </div>
      </section>

      {/* 3. HOW EVERY BOTTLE COMES TOGETHER (Contrasting Ocean Aqua-Teal Band) */}
      <section className="relative overflow-x-clip bg-gradient-to-br from-[#008F9F] via-[#007D8F] to-[#055866] py-14 text-white sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#FFC107]/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-cyan-200/20 blur-[110px]"
        />

        <FizzCanvas accentColor="#FFFFFF" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#043640]/40 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFC107] backdrop-blur-md">
              <Droplets className="h-3.5 w-3.5" />
              From Mudki To Every Celebration
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white drop-shadow-sm sm:text-5xl">
              How Every Bottle{" "}
              <span className="text-[#FFC107]">Comes Together.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cyan-50/90 sm:text-base">
              Four simple standards behind every chilled 180ml JAMBIRA bottle
              that leaves our plant.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {MILESTONES.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-3xl border border-[#FFC107]/45 bg-[#FFFDF2] p-6 text-[#043640] shadow-xl transition hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#043640] font-display text-sm font-extrabold text-[#FFC107]">
                      {item.step}
                    </span>
                    <span className="h-1.5 w-10 rounded-full bg-[#00A8B5]/30" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-extrabold leading-snug text-[#043640]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#1B5965] sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VERIFIED PLANT CREDENTIALS + DUAL CONVERSION CTA (Ice-White Band) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Plant & Compliance Card */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-[2.2rem] border border-[#065A69]/15 bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F7FA] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#065A69]">
              <Building2 className="h-3.5 w-3.5 text-[#008C9E]" />
              Official Manufacturer
            </span>

            <h2 className="mt-3 font-display text-2xl font-extrabold text-[#043640] sm:text-4xl">
              {BRAND_INFO.companyName}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#1B5965] sm:text-base">
              Great drinks bring people together. Every chilled bottle of
              JAMBIRA is bottled in Punjab to turn everyday afternoons, roadside
              stops, and family gatherings into instant moments of refreshment.
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {QUALITY_PROMISES.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs font-semibold text-[#1B5965] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#008C9E]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Clickable Compliance & Location Bar */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#008C9E]/25 bg-[#F2FCFD] px-3.5 py-1.5 font-extrabold text-[#065A69]">
                <ShieldCheck className="h-4 w-4 text-[#008C9E]" />
                FSSAI: {BRAND_INFO.fssai}
              </span>
              <span className="break-all rounded-full border border-[#065A69]/15 bg-[#F2FCFD] px-3.5 py-1.5 font-bold text-[#1B5965]">
                CIN: {BRAND_INFO.cin}
              </span>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC107]/50 bg-[#FFFDF2] px-3.5 py-1.5 font-extrabold text-[#B45309] transition hover:bg-[#FFC107] hover:text-[#043640]"
              >
                <MapPin className="h-3.5 w-3.5" />
                Open Mudki Plant on Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <PopPhotoCard
              src="/images/company-card.jpg"
              alt="Aggarwal Soda Pvt. Ltd. official business card"
              width={1200}
              height={750}
              accentColor="#00A8B5"
              badge="Mudki, Punjab"
              captionTitle={BRAND_INFO.companyName}
              captionSub="Tap card to zoom contact details"
              tiltDirection="left"
              maxWidthClass="max-w-[340px] sm:max-w-[400px]"
            />
          </div>
        </div>

        {/* Bottom Dual Conversion Banner (Replaces Old #00473E Box) */}
        <div className="relative mt-12 overflow-hidden rounded-[2.2rem] border border-[#00A8B5]/30 bg-gradient-to-br from-[#044D5A] via-[#066575] to-[#008C9E] p-7 text-white shadow-2xl sm:mt-16 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#FFC107]/20 blur-[100px]"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FFC107]">
                <GlassWater className="h-3.5 w-3.5" />
                Taste It Or Build With Us
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white sm:text-4xl">
                Ready to Taste All 30 Flavours — Or Open a JAMBIRA Outlet?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-cyan-50/90 sm:text-base">
                Browse our complete chilled lineup, explore the Cafe &amp; Cart
                business models, or drop us a flavour suggestion directly.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap lg:flex-col">
              <Link
                href="/flavors"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFC107] px-7 py-3.5 text-sm font-extrabold text-[#043640] shadow-xl transition hover:scale-[1.02] hover:bg-[#ffd043]"
              >
                Explore All 30 Flavours
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/cafe-model"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-[#043640]/40 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                <Store className="h-4 w-4 text-[#FFC107]" />
                View Cafe &amp; Cart Models
              </Link>

              <div className="flex items-center justify-center gap-4 pt-1 text-xs font-bold text-cyan-100/90">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 hover:text-[#FFC107] hover:underline"
                >
                  <MessageSquareHeart className="h-3.5 w-3.5 text-[#FFC107]" />
                  Suggest a Flavour
                </Link>
                <span className="text-white/30">•</span>
                <a
                  href={getWhatsAppUrl(
                    "Hi JAMBIRA team! I just read your story and wanted to connect."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFC107] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FFC107]" />
                  WhatsApp Team
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}