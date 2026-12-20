"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, GlassWater, MapPin, ArrowRight } from "lucide-react";
import { BRAND_INFO } from "@/config/brand";
import PageHeroBanner from "@/components/PageHeroBanner";
import PopPhotoCard from "@/components/PopPhotoCard";

const MILESTONES = [
  {
    step: "01",
    title: "Born in Punjab’s Heartland",
    desc: "Crafted by Aggarwal Soda Pvt. Ltd. in Mudki, District Ferozepur—built on a family passion for authentic, high-fizz refreshment.",
  },
  {
    step: "02",
    title: "Glass & Food-Grade Plastic",
    desc: "Served in classic 180ml glass bottles and safe, food-grade plastic packaging—engineered to lock in crisp fizz, protect purity, and chill fast.",
  },
  {
    step: "03",
    title: "30 Bold Crowd-Pleasers",
    desc: "Spanning refreshing Mojitos, chatpata Masala Sodas, and fruity Refreshers—every recipe is tuned for instant summer satisfaction.",
  },
  {
    step: "04",
    title: "Hygienic Bottling You Can Trust",
    desc: "Every single batch goes through strict FSSAI-certified quality checks so every chilled sip tastes just right.",
  },
];

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] pb-20 transition-colors duration-300">
      <PageHeroBanner
        badge="Family Craft • Modern Fizz"
        title="The Glowing Story Behind"
        highlight="JAMBIRA™."
        description="Bringing back the pure joy of popping open an ice-cold glass soda—crafted with modern hygiene, vibrant flavours, and honest Punjab hospitality."
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-[var(--text-main)] sm:text-4xl">
              The Secret Ingredient is Always Love.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
              Great drinks bring people together. At{" "}
              <strong className="text-[var(--text-main)]">{BRAND_INFO.companyName}</strong>,
              every chilled bottle of JAMBIRA™ is designed to turn ordinary afternoons,
              roadside stops, and family celebrations into instant moments of refreshment.
            </p>

            <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-[var(--accent-emerald)]">
                <ShieldCheck className="h-4 w-4" />
                FSSAI Certified ({BRAND_INFO.fssai})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-[var(--text-main)]">
                <MapPin className="h-4 w-4 text-[var(--accent-text)]" />
                Mudki, Ferozepur (Punjab)
              </span>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-6">
            <PopPhotoCard
              src="/images/j-neon-sign.jpg"
              alt="JAMBIRA glowing J-shaped citrus glass emblem"
              width={900}
              height={1200}
              accentColor="#FFC107"
              badge="Signature Emblem"
              captionTitle="Our Glowing J Mark"
              captionSub="Fresh fizz, citrus energy & chilled hospitality."
              tiltDirection="right"
              maxWidthClass="max-w-[350px]"
            />
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-center font-display text-3xl font-extrabold text-[var(--text-main)] sm:text-4xl">
            How Every Bottle Comes Together
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-sm"
              >
                <span className="font-display text-3xl font-extrabold text-[var(--accent-text)]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[var(--text-main)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-[#00473E] p-8 text-center text-white sm:flex-row sm:p-10 sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
              Have a New Flavour Idea in Mind?
            </h3>
            <p className="mt-1 text-sm text-emerald-100/85">
              Tell us what chilled flavour you want JAMBIRA™ to craft next.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FFC107] px-6 py-3.5 text-sm font-extrabold text-[#00473E] transition hover:scale-105"
          >
            <GlassWater className="h-4 w-4" />
            Share Your Suggestion
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}