"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PartyPopper, ArrowUpRight, MessageSquareHeart } from "lucide-react";
import { getWhatsAppUrl } from "@/config/brand";

export default function DealershipBanner() {
  return (
    <section className="bg-[var(--bg-main)] px-4 py-14 transition-colors duration-300 sm:px-6 sm:py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-[#FFC107]/30 bg-[#00473E] p-8 text-white sm:p-14"
      >
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#FFC107]/20 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFC107]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFC107]">
              <PartyPopper className="h-3.5 w-3.5" />
              Weddings • Birthdays • House Parties • Family Gatherings
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
              Make Every Celebration Extra Chilled with JAMBIRA™.
            </h2>
            <p className="mt-4 max-w-2xl text-base text-emerald-100/85">
              Planning a wedding, birthday, or college get-together? Mix and match crates
              across all 10 refreshing glass-bottle flavours so every guest finds their favourite sip.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <a
              href={getWhatsAppUrl("Hi JAMBIRA team! I want to order mixed-flavour crates for an upcoming party / celebration.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFC107] px-6 py-4 text-sm font-extrabold text-[#00473E] shadow-lg transition hover:scale-[1.02]"
            >
              Order Party Crates
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <MessageSquareHeart className="h-4 w-4 text-[#FFC107]" />
              Suggest a New Flavour
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}