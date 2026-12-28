"use client";

import { Suspense, useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Snowflake,
  Flame,
  Sparkles,
  Star,
  Shuffle,
  Search,
  X,
  Plus,
  Check,
  Store,
  MessageSquareHeart,
  ShoppingBag,
} from "lucide-react";
import {
  FLAVORS,
  FLAVOR_CATEGORIES,
  BRAND_INFO,
  getWhatsAppUrl,
  type FlavorCategory,
} from "@/config/brand";
import PageHeroBanner from "@/components/PageHeroBanner";
import PopPhotoCard from "@/components/PopPhotoCard";

type FilterValue = "All" | FlavorCategory;

const VALID_CATEGORIES = new Set<string>(FLAVOR_CATEGORIES.map((c) => c.id));

const CRAVING_MODES = [
  {
    id: "icy",
    label: "Icy & Minty",
    vibe: "Cooling chill",
    icon: Snowflake,
    accent: "#22C55E",
    slugs: [
      "mint-mojito",
      "lemon-mojito",
      "watermelon-mojito",
      "shikanji-mint-masala",
    ],
  },
  {
    id: "chatpata",
    label: "Chatpata & Tangy",
    vibe: "Spiced punch",
    icon: Flame,
    accent: "#F59E0B",
    slugs: [
      "jambira-imli-masala",
      "green-mango-masala",
      "lemon-masala",
      "cola-masala",
      "green-apple-masala",
    ],
  },
  {
    id: "fruity",
    label: "Sweet & Fruity",
    vibe: "Juicy burst",
    icon: Sparkles,
    accent: "#EC4899",
    slugs: [
      "blueberry-fresh",
      "pink-guava-fresh",
      "strawberry-mojito",
      "peach-fresh",
      "pineapple-fresh",
    ],
  },
  {
    id: "desi",
    label: "Desi Nostalgia",
    vibe: "Street classic",
    icon: Star,
    accent: "#A855F7",
    slugs: [
      "paan-mojito",
      "kala-khatta-fresh",
      "green-mango-fresh",
      "orange-masala",
      "mosambi-masala",
    ],
  },
] as const;

function FlavorsContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat");

  const [selectedCat, setSelectedCat] = useState<FilterValue>(() =>
    catParam && VALID_CATEGORIES.has(catParam)
      ? (catParam as FlavorCategory)
      : "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCravingId, setActiveCravingId] = useState<string>("icy");
  const [pickIndex, setPickIndex] = useState(0);
  const [pickedSlugs, setPickedSlugs] = useState<string[]>([]);

  // Sync category tab whenever user arrives via /flavors?cat=... links
  useEffect(() => {
    if (catParam && VALID_CATEGORIES.has(catParam)) {
      setSelectedCat(catParam as FlavorCategory);
    } else if (!catParam) {
      setSelectedCat("All");
    }
  }, [catParam]);

  const visibleFlavors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FLAVORS.filter((flavor) => {
      const matchesCat =
        selectedCat === "All" || flavor.category === selectedCat;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        flavor.name.toLowerCase().includes(q) ||
        flavor.category.toLowerCase().includes(q) ||
        flavor.tagline.toLowerCase().includes(q) ||
        flavor.notes.toLowerCase().includes(q)
      );
    });
  }, [selectedCat, searchQuery]);

  const activeCategoryMeta =
    selectedCat === "All"
      ? null
      : FLAVOR_CATEGORIES.find((c) => c.id === selectedCat) || null;

  const activeCraving =
    CRAVING_MODES.find((c) => c.id === activeCravingId) || CRAVING_MODES[0];
  const currentSlug =
    activeCraving.slugs[pickIndex % activeCraving.slugs.length];
  const recommendedFlavor =
    FLAVORS.find((f) => f.slug === currentSlug) || FLAVORS[0];

  const pickedFlavors = useMemo(
    () => FLAVORS.filter((f) => pickedSlugs.includes(f.slug)),
    [pickedSlugs]
  );

  const handleSelectCraving = (id: string) => {
    if (id === activeCravingId) {
      setPickIndex((prev) => prev + 1);
    } else {
      setActiveCravingId(id);
      setPickIndex(0);
    }
  };

  const togglePick = (slug: string) => {
    setPickedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  const buildTrayWhatsAppUrl = () => {
    const list = pickedFlavors
      .map((f, i) => `${i + 1}. ${f.name} (${f.category})`)
      .join("\n");
    const msg = `Hi JAMBIRA team! I shortlisted these flavours from your website:\n${list}\n\nPlease share availability / order details.`;
    return getWhatsAppUrl(msg);
  };

  const isRecommendedPicked = pickedSlugs.includes(recommendedFlavor.slug);

  return (
    <div
      className={`min-h-screen overflow-x-clip bg-[#F2FCFD] text-[#043640] ${
        pickedFlavors.length > 0 ? "pb-32" : "pb-20"
      }`}
    >
      {/* 1. AQUA-TEAL HERO BANNER WITH STATS & JUMP ACTIONS */}
      <PageHeroBanner
        badge="30 Official Flavours"
        breadcrumbLabel="All 30 Flavours"
        title="Fresh. Fruity."
        highlight="Feel Alive!"
        description="Explore the complete JAMBIRA lineup across 9 cool Mojitos, 9 chatpata Masala Sodas, and 12 chilled fruity Refreshers crafted in Punjab."
        imageSrc="/images/jambira-stall-bg.jpg"
        imageAlt="JAMBIRA Flavoured Soda chilled outlet menu"
        imageBadge="180ml Chilled"
        stats={[
          { value: String(FLAVORS.length), label: "Official Flavours" },
          { value: String(FLAVOR_CATEGORIES.length), label: "Drink Ranges" },
          { value: "180ml", label: "Glass & PET" },
        ]}
      >
        <a
          href="#flavour-menu"
          className="inline-flex items-center gap-2 rounded-full bg-[#FFC107] px-6 py-3 text-sm font-extrabold text-[#043640] shadow-lg transition hover:scale-[1.02] hover:bg-[#ffd043]"
        >
          Browse All 30 Drinks
          <ArrowDown className="h-4 w-4" />
        </a>
        <a
          href="#craving-picker"
          className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#043640]/40 px-5 py-3 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15"
        >
          <Sparkles className="h-4 w-4 text-[#FFC107]" />
          Help Me Pick
        </a>
      </PageHeroBanner>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
        {/* 2. INTERACTIVE CRAVING PICKER + SPLASH VISUAL */}
        <section
          id="craving-picker"
          className="scroll-mt-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          <div className="min-w-0 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#065A69]/15 bg-white px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#008B99] shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#D97706]" />
              Interactive Mood Matcher
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#043640] sm:text-4xl">
              Can&apos;t Decide?{" "}
              <span className="text-[#008C9E]">Tap Your Craving.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1B5965] sm:text-base">
              Whether you want a tangy{" "}
              <strong className="text-[#043640]">Jambira Imli Masala</strong>,
              cool <strong className="text-[#043640]">Paan Mojito</strong>, or
              nostalgic{" "}
              <strong className="text-[#043640]">Kala Khatta Fresh</strong>—tap
              a mood below and we&apos;ll pick your next chilled bottle from{" "}
              {BRAND_INFO.companyName}
            </p>

            {/* 4 Mood Tiles */}
            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {CRAVING_MODES.map((mode) => {
                const Icon = mode.icon;
                const isActive = mode.id === activeCravingId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => handleSelectCraving(mode.id)}
                    className={`group flex flex-col items-start rounded-2xl border-2 p-3.5 text-left transition-all active:scale-[0.98] ${
                      isActive
                        ? "border-[#FFC107] bg-[#043640] text-white shadow-lg"
                        : "border-[#065A69]/12 bg-white text-[#043640] shadow-xs hover:-translate-y-0.5 hover:border-[#00A8B5]"
                    }`}
                  >
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: isActive ? "#FFC107" : mode.accent }}
                    />
                    <span className="mt-2 font-display text-xs font-extrabold leading-tight sm:text-sm">
                      {mode.label}
                    </span>
                    <span
                      className={`mt-0.5 text-[10px] font-semibold ${
                        isActive ? "text-cyan-100/80" : "text-[#487E89]"
                      }`}
                    >
                      {mode.vibe}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Warm-Cream Instant Recommendation Output */}
            <AnimatePresence mode="wait">
              <motion.div
                key={recommendedFlavor.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mt-4 flex flex-col justify-between gap-4 rounded-3xl border border-[#FFC107]/50 bg-[#FFFDF2] p-5 shadow-md sm:flex-row sm:items-center"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: recommendedFlavor.accent }}
                    />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B45309]">
                      Recommended Next • {recommendedFlavor.category}
                    </span>
                  </div>

                  <p className="mt-1 font-display text-xl font-extrabold text-[#043640] sm:text-2xl">
                    {recommendedFlavor.name}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#1B5965] sm:text-sm">
                    {recommendedFlavor.tagline}
                  </p>
                  <p className="mt-1.5 text-[11px] font-bold text-[#008B99]">
                    {recommendedFlavor.notes}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => togglePick(recommendedFlavor.slug)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-extrabold transition active:scale-95 ${
                      isRecommendedPicked
                        ? "bg-[#008C9E] text-white shadow-sm"
                        : "bg-[#FFC107] text-[#043640] shadow-sm hover:bg-[#ffd043]"
                    }`}
                  >
                    {isRecommendedPicked ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Picked
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        Add to Tray
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPickIndex((prev) => prev + 1)}
                    aria-label="Shuffle another drink recommendation"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#065A69]/20 bg-white px-4 py-2.5 text-xs font-extrabold text-[#043640] transition active:scale-95 hover:border-[#008C9E]"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-[#008C9E]" />
                    Another
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Ice Splash Lineup Visual */}
          <div className="flex justify-center lg:col-span-5">
            <PopPhotoCard
              src="/images/lineup-splash-6.jpg"
              alt="JAMBIRA chilled flavoured soda bottles"
              width={720}
              height={1280}
              accentColor="#00A8B5"
              badge="Ice Splash Lineup"
              captionTitle="30 Flavours Served Ice Cold"
              captionSub="Tap photo to zoom"
              tiltDirection="right"
              maxWidthClass="max-w-[290px] sm:max-w-[350px]"
            />
          </div>
        </section>

        {/* 3. SEARCHABLE & FILTERABLE 30-FLAVOUR MENU */}
        <section id="flavour-menu" className="mt-16 scroll-mt-24 sm:mt-20">
          <div className="rounded-3xl border border-[#065A69]/15 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter JAMBIRA Flavours by Category"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCat === "All"}
                  onClick={() => setSelectedCat("All")}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm ${
                    selectedCat === "All"
                      ? "bg-[#043640] text-[#FFC107] shadow-md"
                      : "border border-[#065A69]/15 bg-[#F2FCFD] text-[#043640] hover:border-[#008C9E]"
                  }`}
                >
                  All ({FLAVORS.length})
                </button>

                {FLAVOR_CATEGORIES.map((cat) => {
                  const active = selectedCat === cat.id;
                  const count = FLAVORS.filter(
                    (f) => f.category === cat.id
                  ).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCat(cat.id)}
                      className={`rounded-full px-4 py-2 text-xs font-extrabold transition-all active:scale-[0.98] sm:px-5 sm:py-2.5 sm:text-sm ${
                        active
                          ? "bg-[#043640] text-[#FFC107] shadow-md"
                          : "border border-[#065A69]/15 bg-[#F2FCFD] text-[#043640] hover:border-[#008C9E]"
                      }`}
                    >
                      {cat.label} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Instant Flavour Search */}
              <div className="relative w-full lg:w-80">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#487E89]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Paan, Mint, Imli, Litchi..."
                  aria-label="Search flavours"
                  className="w-full rounded-full border border-[#065A69]/20 bg-[#F2FCFD] py-2.5 pr-9 pl-10 text-base font-medium text-[#043640] placeholder:text-[#487E89]/80 focus:border-[#008C9E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#00A8B5]/25 sm:text-sm"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-[#043640]/10 text-[#043640] hover:bg-[#043640] hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Active Filter Context Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#065A69]/10 pt-3.5 text-xs">
              <p className="font-semibold text-[#1B5965]">
                Showing{" "}
                <strong className="text-[#043640]">
                  {visibleFlavors.length}
                </strong>{" "}
                {visibleFlavors.length === 1 ? "flavour" : "flavours"}
                {activeCategoryMeta ? ` • ${activeCategoryMeta.subtitle}` : ""}
              </p>
              <p className="font-bold text-[#008B99]">
                Tap <span className="text-[#043640]">+ Pick</span> on any bottle
                to build your tasting tray
              </p>
            </div>
          </div>

          {/* 2-col Mobile / 3-col Desktop Flavour Cards */}
          {visibleFlavors.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-[#065A69]/15 bg-white p-10 text-center shadow-sm">
              <p className="font-display text-xl font-extrabold text-[#043640]">
                No flavours match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-2 text-sm text-[#1B5965]">
                Try searching for Mint, Masala, Mango, Guava, or reset your
                filters to see all 30 drinks.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCat("All");
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#043640] px-6 py-2.5 text-xs font-extrabold text-[#FFC107] shadow-md transition hover:bg-[#065A69]"
              >
                Show All 30 Flavours
              </button>
            </div>
          ) : (
            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-3">
              {visibleFlavors.map((flavor) => {
                const isPicked = pickedSlugs.includes(flavor.slug);

                return (
                  <div
                    key={flavor.slug}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 p-4 transition-all duration-300 sm:rounded-3xl sm:p-6 ${
                      isPicked
                        ? "border-[#008C9E] bg-[#FFFDF2] shadow-lg"
                        : "border-[#065A69]/12 bg-white shadow-sm hover:-translate-y-1 hover:border-[#00A8B5]/60 hover:shadow-xl"
                    }`}
                  >
                    {/* Top Flavour Accent Glow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-45"
                      style={{ backgroundColor: flavor.accent }}
                    />

                    {/* Crisp Top Accent Strip */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ backgroundColor: flavor.accent }}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#043640] sm:px-3 sm:py-1 sm:text-[10px]"
                          style={{ backgroundColor: flavor.accent }}
                        >
                          {flavor.category}
                        </span>

                        <button
                          type="button"
                          onClick={() => togglePick(flavor.slug)}
                          aria-pressed={isPicked}
                          aria-label={
                            isPicked
                              ? `Remove ${flavor.name} from tasting tray`
                              : `Add ${flavor.name} to tasting tray`
                          }
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold transition active:scale-95 sm:px-3 sm:text-xs ${
                            isPicked
                              ? "bg-[#043640] text-[#FFC107] shadow-xs"
                              : "border border-[#065A69]/20 bg-[#F2FCFD] text-[#043640] hover:border-[#008C9E] hover:bg-[#043640] hover:text-[#FFC107]"
                          }`}
                        >
                          {isPicked ? (
                            <>
                              <Check className="h-3 w-3" />
                              Picked
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3" />
                              Pick
                            </>
                          )}
                        </button>
                      </div>

                      <h3 className="mt-3 font-display text-base font-extrabold leading-snug text-[#043640] sm:mt-4 sm:text-2xl">
                        {flavor.name}
                      </h3>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#1B5965] sm:mt-2 sm:text-sm">
                        {flavor.tagline}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#065A69]/10 pt-3">
                      <p className="text-[10px] font-bold text-[#008B99] sm:text-xs">
                        {flavor.notes}
                      </p>
                      <Snowflake
                        aria-hidden="true"
                        className="hidden h-3.5 w-3.5 shrink-0 text-[#00A8B5]/65 sm:block"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* 4. BOTTOM CLASSIC BOTTLES + DUAL CONVERSION BANNER (Deep Aqua-Teal Contrast) */}
        <section className="relative mt-16 overflow-hidden rounded-[2.2rem] border border-[#00A8B5]/30 bg-gradient-to-br from-[#044D5A] via-[#066575] to-[#008C9E] p-6 text-white shadow-2xl sm:mt-20 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#FFC107]/20 blur-[100px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="flex justify-center lg:col-span-5">
              <PopPhotoCard
                src="/images/lineup-classic-6.jpg"
                alt="JAMBIRA 180ml glass bottles lineup"
                width={800}
                height={1200}
                accentColor="#FFC107"
                badge="180ml Glass Pack"
                captionTitle="Classic 180ml Glass Bottles"
                captionSub="Tap photo to zoom"
                tiltDirection="left"
                maxWidthClass="max-w-[280px] sm:max-w-[320px]"
              />
            </div>

            <div className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FFC107]">
                Sip Freshness, Feel the Joy
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Suggest Our Next Flavour — Or Serve All 30 at Your Own Outlet.
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cyan-50/90 sm:text-base">
                Have a flavour idea you&apos;d love to sip chilled, or want to
                stock JAMBIRA&apos;s 30-drink range at your own Cafe counter or
                Cart? Reach our team directly.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC107] px-7 py-3.5 text-sm font-extrabold text-[#043640] shadow-xl transition hover:scale-[1.02] hover:bg-[#ffd043] sm:w-auto"
                >
                  <MessageSquareHeart className="h-4 w-4" />
                  Suggest a Flavour
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/cafe-model"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-[#043640]/40 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/15 sm:w-auto"
                >
                  <Store className="h-4 w-4 text-[#FFC107]" />
                  Explore Cafe &amp; Cart Models
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* FLOATING TASTING TRAY BAR (Appears once visitor picks 1+ flavours) */}
      <AnimatePresence>
        {pickedFlavors.length > 0 && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-3xl sm:inset-x-6 sm:bottom-5"
          >
            <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border-2 border-[#FFC107]/60 bg-[#03343E]/96 p-3.5 text-white shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center sm:rounded-full sm:px-5 sm:py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFC107] text-[#043640]">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-[#FFC107]">
                    {pickedFlavors.length}{" "}
                    {pickedFlavors.length === 1 ? "Flavour" : "Flavours"}{" "}
                    Shortlisted
                  </p>
                  <p className="truncate text-xs text-cyan-100/85">
                    {pickedFlavors.map((f) => f.name).join(", ")}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPickedSlugs([])}
                  className="rounded-full border border-white/25 px-3.5 py-2 text-xs font-bold text-cyan-100 transition hover:bg-white/10"
                >
                  Clear
                </button>
                <a
                  href={buildTrayWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FFC107] px-4 py-2 text-xs font-extrabold text-[#043640] shadow-md transition hover:bg-[#ffd043] sm:flex-none"
                >
                  Ask on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FlavorsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F2FCFD]" />}>
      <FlavorsContent />
    </Suspense>
  );
}