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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F3FAF7] via-[#E5F4EE] to-[#F3FAF7] py-16 transition-colors duration-300 sm:py-24 dark:from-[#03130F] dark:via-[#052922] dark:to-[#03130F]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto aspect-[3/4] max-w-md overflow-hidden rounded-[2rem] border border-[#00473E]/15 shadow-2xl lg:max-w-none dark:border-white/15">
            <Image
              src="/images/summer-promo.jpg"
              alt="JAMBIRA refreshing summer drink promotion"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-top"
            />
          </div>
        </motion.div>

        <div className="lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D97706] dark:text-[#FFC107]">
            Why Everyone Picks JAMBIRA™
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#00473E] sm:text-5xl dark:text-white">
            Crafted for Instant{" "}
            <span className="text-[#D97706] dark:text-[#FFC107]">Summer Relief.</span>
          </h2>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="rounded-2xl border border-[#00473E]/10 bg-white/85 p-5 shadow-sm backdrop-blur-sm transition hover:border-[#00473E]/30 sm:p-6 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-[#FFC107]/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00473E] text-[#FFC107] sm:h-12 sm:w-12 dark:bg-[#FFC107]/15">
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#00473E] sm:text-lg dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#052922]/75 dark:text-white/65">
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