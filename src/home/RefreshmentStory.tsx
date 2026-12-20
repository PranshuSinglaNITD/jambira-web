"use client";

import { motion } from "framer-motion";
import { Snowflake, Sparkles, Award, GlassWater } from "lucide-react";
import PopPhotoCard from "@/components/PopPhotoCard";

const PILLARS = [
  {
    icon: GlassWater,
    title: "Glass & Food-Grade Safe Packs",
    desc: "Hygienic 180ml glass bottles and certified food-grade plastic packaging keep every flavour pure, sealed, and sharply carbonated.",
  },
  {
    icon: Snowflake,
    title: "Instant Cooling Experience",
    desc: "Balanced fizz and refreshing fruit profiles built specifically for intense Indian summers.",
  },
  {
    icon: Sparkles,
    title: "Real Taste, Real Fun",
    desc: "Consistent, vibrant taste across every batch—loved equally by kids, families, and youth.",
  },
  {
    icon: Award,
    title: "Hygienic Punjab Bottling",
    desc: "Produced under strict FSSAI quality standards at Aggarwal Soda Pvt. Ltd., Mudki.",
  },
];

export default function RefreshmentStory() {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-alt)] py-16 transition-colors duration-300 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="flex justify-center lg:col-span-5">
          <PopPhotoCard
            src="/images/summer-promo.jpg"
            alt="JAMBIRA refreshing summer drink promotion"
            width={900}
            height={1200}
            accentColor="#38BDF8"
            badge="Summer Essential"
            tiltDirection="right"
            maxWidthClass="max-w-[360px]"
          />
        </div>

        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent-text)]">
            Why Everyone Picks JAMBIRA™
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[var(--text-main)] sm:text-5xl">
            Crafted for Instant{" "}
            <span className="text-[var(--accent-text)]">Summer Relief.</span>
          </h2>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00473E] text-[#FFC107] sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[var(--text-main)] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}