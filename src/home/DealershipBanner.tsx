"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight, MessageSquareHeart } from "lucide-react";
import { getWhatsAppUrl } from "@/config/brand";

export default function DealershipBanner() {
  return (
    <section className="bg-[var(--bg-main)] px-4 py-14 transition-colors duration-300 sm:px-6 sm:py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.2rem] border border-[#FFC107]/30 bg-[#00473E] p-7 text-white sm:p-14"
      >
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#FFC107]/20 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFC107]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFC107]">
              <Sparkles className="h-3.5 w-3.5" />
              Fresh. Fruity. Feel Alive!
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
              Pure Flavour. Pure Refreshment.
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-emerald-100/85 sm:text-base">
              Tried our Shikanji Mint Masala, Paan Mojito, or Kala Khatta Fresh? Tell us
              your favourite JAMBIRA™ drink or suggest the next flavour you’d love to sip.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFC107] px-6 py-4 text-sm font-extrabold text-[#00473E] shadow-lg transition hover:scale-[1.02]"
            >
              <MessageSquareHeart className="h-4 w-4" />
              Suggest a Flavour
            </Link>
            <a
              href={getWhatsAppUrl("Hi JAMBIRA team! I wanted to connect regarding JAMBIRA flavours.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/20"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4 text-[#FFC107]" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}