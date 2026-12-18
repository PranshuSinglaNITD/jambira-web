"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, Snowflake, ArrowRight, ShieldCheck } from "lucide-react";
import { FLAVORS, BRAND_INFO, getWhatsAppUrl } from "@/config/brand";
import FizzCanvas from "@/components/FizzCanvas";

const HERO_MOODS = FLAVORS.slice(0, 5);

export default function HeroSection() {
  const [activeMood, setActiveMood] = useState(HERO_MOODS[0]);
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [7, -7]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-7, 7]), { stiffness: 180, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      className={`relative min-h-[100svh] overflow-hidden bg-gradient-to-br from-[#F3FAF7] via-[#E3F5EE] to-[#FFF9E6] pt-24 pb-16 transition-colors duration-700 sm:pt-28 sm:pb-20 dark:bg-gradient-to-br dark:${activeMood.bgGradient}`}
    >
      {/* Dynamic Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-[360px] w-[360px] rounded-full opacity-35 blur-[110px] transition-all duration-700 sm:h-[520px] sm:w-[520px] dark:opacity-100"
        style={{ backgroundColor: activeMood.glow }}
      />

      {/* Live Carbonation Bubbles */}
      <FizzCanvas accentColor={activeMood.accent} />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Kinetic Brand Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#00473E]/15 bg-white/80 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-[#00473E] shadow-sm backdrop-blur-md sm:px-4 sm:text-xs dark:border-white/15 dark:bg-white/10 dark:text-white"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D97706] dark:text-[#FFC107]" />
            <span>HAR SIP MEIN TAZAAGI • 180ML GLASS BOTTLE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#00473E] sm:mt-6 sm:text-6xl lg:text-7xl dark:text-white"
          >
            Pop Open{" "}
            <span
              className="bg-clip-text text-transparent transition-all duration-500"
              style={{
                backgroundImage: `linear-gradient(120deg, #D97706, ${activeMood.accent})`,
              }}
            >
              Pure Fizz.
            </span>
            <br />
            Taste the Chill.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-[#052922]/80 sm:mt-5 sm:text-lg dark:text-white/80"
          >
            From icy <strong className="text-[#00473E] dark:text-white">Mint Mojito</strong> to tangy{" "}
            <strong className="text-[#00473E] dark:text-white">Green Apple</strong> and rich{" "}
            <strong className="text-[#00473E] dark:text-white">Black Currant</strong>—JAMBIRA™ brings
            10+ bold, ice-cold glass bottle sodas crafted in Punjab by{" "}
            {BRAND_INFO.companyName}.
          </motion.p>

          {/* Responsive CTAs (Full width stacked on small phones, row on sm+) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              href="/flavors"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#00473E] px-7 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-xl transition hover:scale-[1.03] sm:w-auto dark:bg-[#FFC107] dark:text-[#00473E]"
            >
              Explore 10 Flavours
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href={getWhatsAppUrl("Hi Aggarwal Soda team! I'd like dealership / bulk rate details for Jambira.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#00473E]/25 bg-white/75 px-7 py-3.5 text-sm font-bold text-[#00473E] backdrop-blur-md transition hover:bg-white sm:w-auto dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
            >
              Partner as Distributor
            </a>
          </motion.div>

          {/* Live Theme Mood Switcher */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-8 sm:mt-10"
          >
            <p className="mb-2.5 text-xs font-bold uppercase tracking-widest text-[#00473E]/60 dark:text-white/60">
              Preview Flavour Vibe:{" "}
              <span className="text-[#00473E] dark:text-white">{activeMood.name}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {HERO_MOODS.map((flavor) => {
                const isActive = flavor.slug === activeMood.slug;
                return (
                  <button
                    key={flavor.slug}
                    type="button"
                    onClick={() => setActiveMood(flavor)}
                    className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
                      isActive
                        ? "scale-105 border-[#00473E] bg-[#00473E] text-white shadow-md dark:border-white dark:bg-white dark:text-[#03130F]"
                        : "border-[#00473E]/15 bg-white/70 text-[#00473E] hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/15"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: flavor.accent }}
                    />
                    {flavor.name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right: Hero Showcase Visual */}
        <div className="relative flex justify-center lg:col-span-5">
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full max-w-[340px] sm:max-w-[420px]"
          >
            <div
              className="absolute -inset-3 rounded-[2.2rem] opacity-40 blur-2xl transition-colors duration-700 dark:opacity-60"
              style={{ backgroundColor: activeMood.accent }}
            />

            <div className="animate-float relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-[#00473E]/15 bg-black/20 shadow-2xl dark:border-white/25">
              <Image
                src="/images/mint-mojito-hero.jpg"
                alt="JAMBIRA 180ml Mint Mojito chilled glass bottle splashing with ice and fresh mint"
                fill
                priority
                sizes="(max-width: 640px) 340px, 420px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-white/20 bg-black/60 px-3.5 py-2.5 backdrop-blur-md sm:px-4 sm:py-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFC107]">
                    Signature Glass Pack
                  </p>
                  <p className="font-display text-xs font-bold text-white sm:text-sm">
                    JAMBIRA Mint Mojito • 180ml
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-300 sm:text-[11px]">
                  52 kcal
                </span>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-8 hidden items-center gap-2 rounded-2xl border border-[#00473E]/15 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex dark:border-white/20 dark:bg-[#03130F]/85"
            >
              <Snowflake className="h-5 w-5 text-cyan-600 dark:text-cyan-300" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-[#00473E] dark:text-white">Serve Ice Cold</p>
                <p className="text-[#052922]/60 dark:text-white/60">High-Fizz Glass Seal</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 bottom-24 hidden items-center gap-2 rounded-2xl border border-[#00473E]/15 bg-white/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex dark:border-white/20 dark:bg-[#03130F]/85"
            >
              <ShieldCheck className="h-5 w-5 text-[#D97706] dark:text-[#FFC107]" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-[#00473E] dark:text-white">FSSAI Certified</p>
                <p className="text-[#052922]/60 dark:text-white/60">{BRAND_INFO.fssai}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}