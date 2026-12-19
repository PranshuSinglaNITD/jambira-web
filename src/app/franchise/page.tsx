"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Store, TrendingUp, Truck, ArrowUpRight, Calculator } from "lucide-react";
import { BRAND_INFO, getWhatsAppUrl } from "@/config/brand";

const BENEFITS = [
  {
    icon: Store,
    title: "Fast-Moving 180ml Pack",
    desc: "Pocket-friendly price point drives high daily repeat sales across kirana stores, cafes, dhabas, and schools.",
  },
  {
    icon: TrendingUp,
    title: "Attractive Trade Margins",
    desc: "Direct-from-plant pricing gives both area distributors and local retailers healthy per-crate earnings.",
  },
  {
    icon: Truck,
    title: "Reliable Punjab Dispatch",
    desc: "Consistent stock replenishment directly from Aggarwal Soda Pvt. Ltd., Mudki (Ferozepur).",
  },
];

export default function FranchisePage() {
  const [monthlyCrates, setMonthlyCrates] = useState(200);
  const [marginPerCrate, setMarginPerCrate] = useState(45);

  const estimatedMonthlyProfit = monthlyCrates * marginPerCrate;
  const estimatedAnnualProfit = estimatedMonthlyProfit * 12;

  return (
    <div className="min-h-screen bg-[#F4FAF7] pt-28 pb-20 transition-colors duration-300 dark:bg-[#03130F]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Visiting Card Visual */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#00473E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#00473E] dark:bg-[#FFC107]/15 dark:text-[#FFC107]">
              <Store className="h-3.5 w-3.5" />
              B2B Distributorship & Retail Partners
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-[#00473E] sm:text-5xl dark:text-white">
              Grow Your Beverage Business with{" "}
              <span className="text-[#D97706] dark:text-[#FFC107]">JAMBIRA™.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#052922]/75 dark:text-white/75">
              We are appointing district distributors, stockists, and retail partners across
              Punjab and neighbouring regions. Partner directly with {BRAND_INFO.companyName}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(
                  `Hello Aggarwal Soda Pvt. Ltd.! I want to apply for JAMBIRA distributorship (est. ${monthlyCrates} crates/month).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#00473E] px-6 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-lg transition hover:scale-[1.02] dark:bg-[#FFC107] dark:text-[#00473E]"
              >
                Apply on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-[#00473E]/20 bg-white px-6 py-3.5 text-sm font-bold text-[#00473E] transition hover:bg-[#00473E]/5 dark:border-white/20 dark:bg-white/5 dark:text-white"
              >
                Send Direct Mail Inquiry
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#00473E]/15 shadow-2xl dark:border-[#FFC107]/30">
              <Image
                src="/images/company-card.jpg"
                alt="Aggarwal Soda Pvt. Ltd. official business card"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* 3 Partner Pillars */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-3xl border border-[#00473E]/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#00473E] text-[#FFC107] dark:bg-[#FFC107]/15">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#00473E] dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#052922]/75 dark:text-white/70">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Distributor Earnings Estimator */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-[2.2rem] border border-[#00473E]/15 bg-white p-6 shadow-xl sm:p-10 dark:border-white/10 dark:bg-white/[0.04]"
        >
          <div className="flex items-center gap-2.5 text-[#00473E] dark:text-[#FFC107]">
            <Calculator className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-widest">
              Interactive Distributor Estimator
            </span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#00473E] sm:text-3xl dark:text-white">
            Estimate Your Potential Monthly Volume
          </h2>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div>
                <div className="flex justify-between text-sm font-bold text-[#00473E] dark:text-white">
                  <span>Monthly Crates Sold</span>
                  <span className="text-[#D97706] dark:text-[#FFC107]">{monthlyCrates} crates</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={1500}
                  step={25}
                  value={monthlyCrates}
                  onChange={(e) => setMonthlyCrates(Number(e.target.value))}
                  className="mt-3 w-full accent-[#00473E] dark:accent-[#FFC107]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm font-bold text-[#00473E] dark:text-white">
                  <span>Assumed Margin per Crate (₹)</span>
                  <span className="text-[#D97706] dark:text-[#FFC107]">₹{marginPerCrate}</span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={100}
                  step={5}
                  value={marginPerCrate}
                  onChange={(e) => setMarginPerCrate(Number(e.target.value))}
                  className="mt-3 w-full accent-[#00473E] dark:accent-[#FFC107]"
                />
              </div>
              <p className="text-xs text-[#052922]/60 dark:text-white/50">
                *Illustrative estimate only. Actual trade margins depend on crate pack size,
                territory, and order volume—contact us for the official rate sheet.
              </p>
            </div>

            <div className="flex flex-col justify-center rounded-2xl bg-[#00473E] p-6 text-white lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FFC107]">
                Estimated Monthly Gross Margin
              </p>
              <p className="mt-2 font-display text-4xl font-extrabold">
                ₹{estimatedMonthlyProfit.toLocaleString("en-IN")}
              </p>
              <p className="mt-4 border-t border-white/15 pt-4 text-sm text-emerald-100/80">
                Annualized projection:{" "}
                <strong className="text-white">
                  ₹{estimatedAnnualProfit.toLocaleString("en-IN")} / yr
                </strong>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}