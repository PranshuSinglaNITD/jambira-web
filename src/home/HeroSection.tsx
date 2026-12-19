"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { FLAVORS, BRAND_INFO, getWhatsAppUrl } from "@/config/brand";
import FizzCanvas from "@/components/FizzCanvas";

const HERO_MOODS = FLAVORS.slice(0, 5);

export default function HeroSection() {
  const [activeMood, setActiveMood] = useState(HERO_MOODS[0]);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-[var(--bg-main)] pt-24 pb-16 transition-colors duration-300">
      <div
        className="pointer-events-none absolute -top-20 right-[8%] h-[420px] w-[420px] rounded-full opacity-20 blur-[120px] transition-colors duration-700 dark:opacity-35"
        style={{ backgroundColor: activeMood.accent }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-[5%] h-[320px] w-[320px] rounded-full opacity-15 blur-[110px] transition-colors duration-700"
        style={{ backgroundColor: "#FFC107" }}
      />

      <FizzCanvas accentColor={activeMood.accent} />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-bold tracking-wide text-[var(--text-main)] shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            HAR SIP MEIN TAZAAGI • 180ML GLASS BOTTLE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[var(--text-main)] sm:text-6xl lg:text-7xl"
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
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg"
          >
            From icy <strong className="text-[var(--text-main)]">Mint Mojito</strong> to tangy{" "}
            <strong className="text-[var(--text-main)]">Green Apple</strong> and rich{" "}
            <strong className="text-[var(--text-main)]">Black Currant</strong>—JAMBIRA™ crafts
            10 bold, chilled glass-bottle sodas in Punjab by {BRAND_INFO.companyName}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              href="/flavors"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00473E] px-7 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-lg transition hover:scale-[1.02] sm:w-auto dark:bg-[#FFC107] dark:text-[#00473E]"
            >
              Explore 10 Flavours
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href={getWhatsAppUrl("Hi JAMBIRA team! I want to order JAMBIRA bottles for a party / gathering.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-7 py-3.5 text-sm font-bold text-[var(--text-main)] transition hover:opacity-90 sm:w-auto"
            >
              Order for Parties
            </a>
          </motion.div>

          {/* Flavour Mood Switcher */}
          <div className="mt-9">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-widest text-[var(--text-subtle)]">
              Flavour Mood: <span className="text-[var(--text-main)]">{activeMood.name}</span>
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
                        ? "border-[#00473E] bg-[#00473E] text-white shadow-sm dark:border-white dark:bg-white dark:text-[#03130F]"
                        : "border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)]"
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
          </div>
        </div>

        {/* Natural-Proportion Hero Bottle Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative flex justify-center lg:col-span-5"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
            <div
              className="absolute -inset-3 rounded-[2.2rem] opacity-25 blur-2xl transition-colors duration-700 dark:opacity-45"
              style={{ backgroundColor: activeMood.accent }}
            />

            <div className="animate-float relative overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl">
              <Image
                src="/images/mint-mojito-hero.jpg"
                alt="JAMBIRA 180ml Mint Mojito chilled glass bottle"
                width={960}
                height={1280}
                priority
                className="block h-auto w-full"
              />

              <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-text)]">
                    Signature Glass Pack
                  </p>
                  <p className="font-display text-sm font-bold text-[var(--text-main)]">
                    JAMBIRA Mint Mojito • 180ml
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent-emerald)]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  FSSAI
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}