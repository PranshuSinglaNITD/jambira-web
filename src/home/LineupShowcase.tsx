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
        y: 30,
        opacity: 0,
        duration: 0.6,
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
      className="relative bg-[var(--bg-main)] py-16 transition-colors duration-300 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent-text)]">
              Thanda Thanda Mast Maza
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-[var(--text-main)] sm:text-5xl">
              One Bottle. <br />
              <span className="text-[var(--accent-emerald)]">
                Ten Unforgettable Moods.
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Whether it’s a chilled Green Apple after college, a crisp Mint Mojito at a
              family celebration, or classic Cola & Orange on a hot Punjab afternoon—every
              180ml JAMBIRA™ bottle locks in sharp sparkle from first pop to last drop.
            </p>
            <Link
              href="/flavors"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3 text-sm font-bold text-[var(--text-main)] shadow-sm transition hover:bg-[#00473E] hover:text-[#FFC107] dark:hover:bg-[#FFC107] dark:hover:text-[#00473E]"
            >
              View Full Flavour Catalog
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Full Uncropped Natural-Ratio Poster Frame */}
          <div className="flex justify-center lg:col-span-6">
            <div className="group w-full max-w-[380px] overflow-hidden rounded-[2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl">
              <Image
                src="/images/lineup-wood-6.jpg"
                alt="JAMBIRA 6 Delicious Flavours lineup including Green Apple, Pineapple, Strawberry, Black Currant, Orange, and Cola"
                width={720}
                height={1280}
                className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>

        {/* 10-Flavour Cards */}
        <div className="flavor-grid mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {FLAVORS.map((flavor) => (
            <div
              key={flavor.slug}
              className="flavor-card group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-45"
                style={{ backgroundColor: flavor.accent }}
              />
              <span
                className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black"
                style={{ backgroundColor: flavor.accent }}
              >
                {flavor.badge}
              </span>
              <h3 className="mt-3 font-display text-lg font-extrabold text-[var(--text-main)] sm:text-xl">
                {flavor.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {flavor.tagline}
              </p>
              <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-[11px] font-medium text-[var(--text-subtle)]">
                {flavor.notes}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}