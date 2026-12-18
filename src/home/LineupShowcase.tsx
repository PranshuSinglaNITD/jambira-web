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
        y: 45,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".flavor-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#03130F] py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Top Row: Heading + Real 6-Flavour Lineup Poster */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FFC107]">
              Thanda Thanda Mast Maza
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              One Bottle. <br />
              <span className="text-emerald-400">Ten Unforgettable Moods.</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/70">
              Whether it’s a chilled Green Apple after college, a crisp Mint Mojito at a
              family celebration, or classic Cola & Orange on a hot Punjab afternoon—every
              180ml JAMBIRA™ bottle locks in sharp sparkle from first pop to last drop.
            </p>
            <Link
              href="/flavors"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#FFC107]/40 bg-[#FFC107]/10 px-6 py-3 text-sm font-bold text-[#FFC107] transition hover:bg-[#FFC107] hover:text-[#00473E]"
            >
              View Full Flavour Catalog
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="group relative aspect-[4/5] max-h-[540px] w-full overflow-hidden rounded-[2rem] border border-white/15 bg-white/5 shadow-2xl">
              <Image
                src="/images/lineup-wood-6.jpg"
                alt="JAMBIRA 6 Delicious Flavours lineup including Green Apple, Pineapple, Strawberry, Black Currant, Orange, and Cola"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Interactive 10-Flavour Grid */}
        <div className="flavor-grid mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {FLAVORS.map((flavor) => (
            <div
              key={flavor.slug}
              className="flavor-card group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:bg-white/[0.07]"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-25 blur-2xl transition-opacity group-hover:opacity-55"
                style={{ backgroundColor: flavor.accent }}
              />
              <span
                className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black"
                style={{ backgroundColor: flavor.accent }}
              >
                {flavor.badge}
              </span>
              <h3 className="mt-3 font-display text-xl font-extrabold text-white">
                {flavor.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                {flavor.tagline}
              </p>
              <p className="mt-4 border-t border-white/10 pt-3 text-[11px] font-medium text-white/50">
                {flavor.notes}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}