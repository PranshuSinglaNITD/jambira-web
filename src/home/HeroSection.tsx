"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, Snowflake, ArrowRight, ShieldCheck } from "lucide-react";
import { FLAVORS, BRAND_INFO, getWhatsAppUrl } from "@/config/brand";
import FizzCanvas from "@/components/FizzCanvas";

const HERO_MOODS = FLAVORS.slice(0, 5); // Mint Mojito, Green Apple, Pineapple, Strawberry, Black Currant

export default function HeroSection() {
  const [activeMood, setActiveMood] = useState(HERO_MOODS[0]);
  const cardRef = useRef<HTMLDivElement>(null);

  // Subtle 3D mouse-tilt physics for the hero bottle visual
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-150, 150], [8, -8]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-150, 150], [-8, 8]), { stiffness: 180, damping: 20 });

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
      className={`relative min-h-screen overflow-hidden bg-gradient-to-br ${activeMood.bgGradient} pt-28 pb-20 transition-colors duration-700`}
    >
      {/* Dynamic Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-[520px] w-[520px] rounded-full blur-[130px] transition-all duration-700"
        style={{ backgroundColor: activeMood.glow }}
      />

      {/* Live Carbonation Bubbles */}
      <FizzCanvas accentColor={activeMood.accent} />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 md:px-8">
        {/* Left: Kinetic Brand Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFC107]" />
            <span>HAR SIP MEIN TAZAAGI • 180ML CHILLED GLASS BOTTLE</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-6 font-display text-5xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Pop Open{" "}
            <span
              className="bg-clip-text text-transparent transition-all duration-500"
              style={{
                backgroundImage: `linear-gradient(120deg, #FFC107, ${activeMood.accent}, #ffffff)`,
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
            className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            From icy <strong className="text-white">Mint Mojito</strong> to tangy{" "}
            <strong className="text-white">Green Apple</strong> and rich{" "}
            <strong className="text-white">Black Currant</strong>—JAMBIRA™ brings
            10+ bold, ice-cold glass bottle sodas crafted in Punjab by{" "}
            {BRAND_INFO.companyName}.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/flavors"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#FFC107] px-7 py-3.5 text-sm font-extrabold text-[#00473E] shadow-xl shadow-[#FFC107]/25 transition hover:scale-105"
            >
              Explore 10 Flavours
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href={getWhatsAppUrl("Hi Aggarwal Soda team! I'd like dealership / bulk rate details for Jambira.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              Partner as Distributor
            </a>
          </motion.div>

          {/* Live Theme Mood Switcher */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="mt-10"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-white/60">
              Preview Flavour Vibe: <span className="text-white">{activeMood.name}</span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {HERO_MOODS.map((flavor) => {
                const isActive = flavor.slug === activeMood.slug;
                return (
                  <button
                    key={flavor.slug}
                    onClick={() => setActiveMood(flavor)}
                    className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-all ${
                      isActive
                        ? "border-white bg-white text-[#03130F] scale-105 shadow-lg"
                        : "border-white/15 bg-white/5 text-white/80 hover:bg-white/15"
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

        {/* Right: Hero Showcase Visual (Your Best Mint Mojito Shot) */}
        <div className="relative flex justify-center lg:col-span-5">
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full max-w-[430px]"
          >
            {/* Outer Glow Ring */}
            <div
              className="absolute -inset-3 rounded-[2.2rem] opacity-60 blur-2xl transition-colors duration-700"
              style={{ backgroundColor: activeMood.accent }}
            />

            {/* Main Framed Hero Image */}
            <div className="animate-float relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/25 bg-black/30 shadow-2xl">
              <Image
                src="/images/mint-mojito-hero.jpg"
                alt="JAMBIRA 180ml Mint Mojito chilled glass bottle splashing with ice and fresh mint"
                fill
                priority
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Subtle Bottom Glass Info Bar */}
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/20 bg-black/55 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFC107]">
                    Signature Glass Pack
                  </p>
                  <p className="font-display text-sm font-bold text-white">
                    JAMBIRA Mint Mojito • 180ml
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300 border border-emerald-400/30">
                  52 kcal / 100ml
                </span>
              </div>
            </div>

            {/* Floating Badge Top-Left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-8 hidden items-center gap-2 rounded-2xl border border-white/20 bg-[#03130F]/85 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex"
            >
              <Snowflake className="h-5 w-5 text-cyan-300" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-white">Serve Ice Cold</p>
                <p className="text-white/60">High-Fizz Glass Seal</p>
              </div>
            </motion.div>

            {/* Floating Badge Bottom-Right */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 bottom-24 hidden items-center gap-2 rounded-2xl border border-white/20 bg-[#03130F]/85 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex"
            >
              <ShieldCheck className="h-5 w-5 text-[#FFC107]" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-white">FSSAI Certified</p>
                <p className="text-white/60">{BRAND_INFO.fssai}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}