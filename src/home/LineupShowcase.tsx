"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { FLAVORS } from "@/config/brand";

gsap.registerPlugin(ScrollTrigger);

export default function LineupShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".flavor-card", {
        y: 35,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".flavor-grid",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F3FAF7] py-16 transition-colors duration-300 sm:py-24 dark:bg-[#03130F]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D97706] dark:text-[#FFC107]">
              Thanda Thanda Mast Maza
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-[#00473E] sm:text-5xl dark:text-white">
              One Bottle. <br />
              <span className="text-emerald-600 dark:text-emerald-400">
                Ten Unforgettable Moods.
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#052922]/75 sm:text-base dark:text-white/70">
              Whether it’s a chilled Green Apple after college, a crisp Mint Mojito at a
              family celebration, or classic Cola & Orange on a hot Punjab afternoon—every
              180ml JAMBIRA™ bottle locks in sharp sparkle from first pop to last drop.
            </p>
            <Link
              href="/flavors"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#00473E]/25 bg-[#00473E]/10 px-6 py-3 text-sm font-bold text-[#00473E] transition hover:bg-[#00473E] hover:text-[#FFC107] dark:border-[#FFC107]/40 dark:bg-[#FFC107]/10 dark:text-[#FFC107] dark:hover:bg-[#FFC107] dark:hover:text-[#00473E]"
            >
              View Full Flavour Catalog
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative aspect-[4/5] max-h-[520px] w-full overflow-hidden rounded-[2rem] border border-[#00473E]/15 bg-white shadow-2xl dark:border-white/15 dark:bg-white/5">
              <Image
                src="/images/lineup-wood-6.jpg"
                alt="JAMBIRA 6 Delicious Flavours lineup"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* 1-col on tiny phones, 2-col on normal phones, 5-col on desktop */}
        <div className="flavor-grid mt-12 grid grid-cols-1 gap-4 xs:grid-cols-2 sm:mt-16 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {FLAVORS.map((flavor) => (
            <div
              key={flavor.slug}
              className="flavor-card group relative overflow-hidden rounded-2xl border border-[#00473E]/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-white/25 dark:hover:bg-white/[0.07]"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-45 dark:opacity-25 dark:group-hover:opacity-55"
                style={{ backgroundColor: flavor.accent }}
              />
              <span
                className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black"
                style={{ backgroundColor: flavor.accent }}
              >
                {flavor.badge}
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-[#00473E] sm:text-xl dark:text-white">
                {flavor.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#052922]/70 dark:text-white/65">
                {flavor.tagline}
              </p>
              <p className="mt-4 border-t border-[#00473E]/10 pt-3 text-[11px] font-medium text-[#052922]/55 dark:border-white/10 dark:text-white/50">
                {flavor.notes}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}