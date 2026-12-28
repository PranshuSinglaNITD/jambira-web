"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FLAVORS } from "@/config/brand";

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
    >
      {FLAVORS.map((flavor) => (
        <Link
          key={`${hidden ? "dup-" : ""}${flavor.slug}`}
          href={`/flavors?cat=${encodeURIComponent(flavor.category)}`}
          tabIndex={hidden ? -1 : 0}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[#043640]/15 bg-[#FFFDF2]/85 px-3.5 py-1.5 text-[#043640] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#043640] hover:bg-[#043640] hover:text-[#FFC107] hover:shadow-md sm:px-4 sm:py-2"
        >
          {/* Flavour Colour Dot */}
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-[#043640]/15 transition-transform group-hover:scale-110 group-hover:ring-white/30"
            style={{ backgroundColor: flavor.accent }}
          />

          {/* Flavour Name */}
          <span className="font-display text-xs font-extrabold uppercase tracking-[0.14em] sm:text-sm">
            {flavor.name}
          </span>

          {/* Subtle Category Tag */}
          <span className="rounded-full bg-[#043640]/10 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#065A69] transition-colors group-hover:bg-white/15 group-hover:text-cyan-100">
            {flavor.category}
          </span>

          <ArrowUpRight className="h-3.5 w-3.5 opacity-45 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </Link>
      ))}
    </div>
  );
}

export default function FlavorMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-[#043640]/15 bg-[#FFC107] py-3 sm:py-3.5">
      {/* Soft Left & Right Edge Fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#FFC107] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#FFC107] to-transparent sm:w-20"
      />

      {/* Seamless 2-Track Marquee (pauses automatically on hover via globals.css) */}
      <div className="animate-marquee flex items-center">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  );
}