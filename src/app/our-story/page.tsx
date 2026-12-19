"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, GlassWater, Sparkles, MapPin, ArrowRight } from "lucide-react";
import { BRAND_INFO } from "@/config/brand";

const MILESTONES = [
  {
    step: "01",
    title: "Born in Punjab’s Heartland",
    desc: "Crafted by Aggarwal Soda Pvt. Ltd. in Mudki, District Ferozepur—built on a family passion for authentic, high-fizz refreshment.",
  },
  {
    step: "02",
    title: "Glass Over Ordinary Plastic",
    desc: "We chose classic 180ml glass bottles because glass locks in sharper carbonation, keeps flavours pure, and chills faster.",
  },
  {
    step: "03",
    title: "10 Vibrant Crowd-Pleasers",
    desc: "From crisp Mint Mojito and Green Apple to nostalgic Cola, Orange, and Black Currant—every flavour is tuned for bold summer satisfaction.",
  },
  {
    step: "04",
    title: "Hygienic Bottling You Can Trust",
    desc: "Every single batch goes through strict FSSAI-certified quality checks so every chilled sip tastes just right.",
  },
];

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] pt-28 pb-20 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
              <Sparkles className="h-3.5 w-3.5" />
              Family Craft • Modern Fizz
            </span>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-[var(--text-main)] sm:text-5xl lg:text-6xl">
              The Glowing Story Behind{" "}
              <span className="text-[var(--accent-text)]">JAMBIRA™.</span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              Great drinks bring people together. At{" "}
              <strong className="text-[var(--text-main)]">{BRAND_INFO.companyName}</strong>,
              we set out to bring back the pure joy of popping open an ice-cold glass soda—crafted
              with modern hygiene, exciting fruit flavours, and honest family hospitality.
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
          </motion.div>

          {/* Natural-Proportion Glowing J Sign Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="flex justify-center lg:col-span-6"
          >
            <div className="w-full max-w-[380px] overflow-hidden rounded-[2.2rem] border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl">
              <Image
                src="/images/j-neon-sign.jpg"
                alt="JAMBIRA glowing J-shaped citrus glass emblem"
                width={900}
                height={1200}
                priority
                className="block h-auto w-full"
              />
              <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--accent-text)]">
                  Our Signature Emblem
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-[var(--text-main)]">
                  A symbol of fresh fizz, citrus energy, and chilled hospitality.
                </p>
              </div>
            </div>
          </motion.div>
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
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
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