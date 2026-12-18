"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Snowflake, Sparkles, Award, GlassWater } from "lucide-react";

const PILLARS = [
  {
    icon: GlassWater,
    title: "180ml Chilled Glass Bottle",
    desc: "Glass preserves carbonation sharper and stays colder longer than ordinary plastic bottles.",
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#03130F] via-[#052922] to-[#03130F] py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 md:px-8">
        {/* Left: Summer Promo Photo */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
            <Image
              src="/images/summer-promo.jpg"
              alt="JAMBIRA refreshing summer drink promotion"
              fill
              className="object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Right: 4 Animated Brand Pillars */}
        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFC107]">
            Why Everyone Picks JAMBIRA™
          </span>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">
            Crafted for Instant{" "}
            <span className="text-[#FFC107]">Summer Relief.</span>
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition hover:border-[#FFC107]/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFC107]/15 text-[#FFC107]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">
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