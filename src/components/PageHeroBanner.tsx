"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import FizzCanvas from "@/components/FizzCanvas";

interface PageHeroBannerProps {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  imageSrc?: string;
}

export default function PageHeroBanner({
  badge,
  title,
  highlight,
  description,
  imageSrc = "/images/jambira-stall-bg.jpg",
}: PageHeroBannerProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-gradient-to-br from-[#EAF9F2] via-[#F7FDFA] to-[#FFFBEB] py-10 transition-colors duration-300 sm:py-14 dark:from-[#031A14] dark:via-[#05241C] dark:to-[#041712]">
      <FizzCanvas accentColor="#FFC107" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Clean Stall Image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[270px] sm:max-w-[320px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#FFC107]/30 to-[#38BDF8]/30 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[1.8rem] border border-white/35 bg-[#041812] shadow-2xl dark:border-white/15">
                <Image
                  src={imageSrc}
                  alt="JAMBIRA Soda Stall"
                  width={800}
                  height={1000}
                  priority
                  sizes="(max-width: 640px) 270px, 320px"
                  className="block h-auto w-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Clean Modern Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)] shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {badge}
            </span>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-[var(--text-main)] sm:text-5xl lg:text-6xl">
              {title}{" "}
              <span className="bg-gradient-to-r from-[#D97706] via-[#FFC107] to-[#16A34A] bg-clip-text text-transparent">
                {highlight}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-lg lg:mx-0">
              {description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}