"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppUrl } from "@/config/brand";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Flavours", href: "/flavors" },
  { label: "Our Story", href: "/our-story" },
  { label: "Franchise", href: "/franchise" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#00473E]/10 bg-[#F3FAF7]/85 py-3 backdrop-blur-xl shadow-md dark:border-white/10 dark:bg-[#03130F]/85"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFC107] to-[#FF8A00] font-display text-2xl font-extrabold text-[#00473E] shadow-lg shadow-[#FFC107]/25 transition-transform group-hover:rotate-6">
            J
          </div>
          <div className="leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#00473E] sm:text-xl dark:text-white">
              JAMBIRA<sup className="text-[10px] text-[#D97706] dark:text-[#FFC107]">™</sup>
            </span>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#00473E]/70 dark:text-emerald-300/80">
              Flavoured Soda
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-[#052922]/80 transition hover:text-[#00473E] dark:text-white/80 dark:hover:text-[#FFC107]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <a
            href={getWhatsAppUrl("Hi Jambira team! I'm interested in dealership / bulk pricing.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[#00473E] px-5 py-2.5 text-sm font-bold text-[#FFC107] shadow-lg transition hover:scale-105 dark:bg-[#FFC107] dark:text-[#00473E]"
          >
            <Sparkles className="h-4 w-4" />
            Become a Dealer
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Controls (Theme Toggle + Hamburger) */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00473E]/15 bg-[#00473E]/5 text-[#00473E] dark:border-white/15 dark:bg-white/10 dark:text-white"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 mt-3 rounded-2xl border border-[#00473E]/15 bg-white/95 p-4 shadow-2xl backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#041E18]/95"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3.5 py-3 text-base font-semibold text-[#00473E] hover:bg-[#00473E]/5 dark:text-white/90 dark:hover:bg-white/10 dark:hover:text-[#FFC107]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={getWhatsAppUrl("Hi Jambira team! I want to inquire about dealership.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00473E] px-4 py-3.5 text-sm font-bold text-[#FFC107] dark:bg-[#FFC107] dark:text-[#00473E]"
              >
                Dealership on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}