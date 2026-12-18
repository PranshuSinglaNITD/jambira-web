"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PhoneCall, ArrowUpRight, Store } from "lucide-react";
import { BRAND_INFO, getWhatsAppUrl } from "@/config/brand";

export default function DealershipBanner() {
  return (
    <section className="bg-[#F3FAF7] px-4 py-14 transition-colors duration-300 sm:px-6 sm:py-20 lg:px-8 dark:bg-[#03130F]">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-[#FFC107]/30 bg-[#00473E] p-8 sm:p-14"
      >
        {/* Decorative Yellow Corner Sweep (echoing your visiting card) */}
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#FFC107]/20 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFC107]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFC107]">
              <Store className="h-3.5 w-3.5" />
              Distributors • Retailers • Wedding & Event Crates
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
              Bring JAMBIRA™ to Your City & Storefront.
            </h2>
            <p className="mt-4 max-w-2xl text-base text-emerald-100/80">
              High repeat demand, attractive retailer & distributor margins, and fast
              dispatch directly from {BRAND_INFO.companyName}, Ferozepur (Punjab).
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <a
              href={getWhatsAppUrl("Hello Aggarwal Soda Pvt. Ltd.! I want to apply for Jambira dealership / distributorship.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#FFC107] px-6 py-4 text-sm font-extrabold text-[#00473E] shadow-lg transition hover:scale-[1.02]"
            >
              WhatsApp for Dealership
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/franchise"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4 text-[#FFC107]" />
              Call +91 {BRAND_INFO.phone}
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}