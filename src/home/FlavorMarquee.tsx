"use client";

import { FLAVORS } from "@/config/brand";

export default function FlavorMarquee() {
  const items = [...FLAVORS, ...FLAVORS];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#FFC107] py-3.5 text-[#00473E]">
      <div className="animate-marquee flex items-center gap-8">
        {items.map((flavor, idx) => (
          <div key={`${flavor.slug}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-sm font-extrabold uppercase tracking-[0.18em] sm:text-base">
              {flavor.name}
            </span>
            <span className="h-2 w-2 rounded-full bg-[#00473E]" />
          </div>
        ))}
      </div>
    </div>
  );
}