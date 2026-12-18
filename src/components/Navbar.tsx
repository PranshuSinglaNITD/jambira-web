"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppUrl } from "@/config/brand";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Flavours", href: "/flavors" },
  { label: "Our Story", href: "/our-story" },
  { label: "Franchise", href: "/franchise" },
  { label: "Bulk Orders", href: "/bulk-orders" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#03130F]/80 py-3 backdrop-blur-xl border-b border-white/10 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Brand Wordmark */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FFC107] to-[#FF8A00] text-[#00473E] font-display text-2xl font-extrabold shadow-lg shadow-[#FFC107]/25 transition-transform group-hover:rotate-6">
            J
          </div>
          <div className="leading-none">
            <span className="font-display text-xl font-extrabold tracking-tight text-white">
              JAMBIRA<sup className="text-[10px] text-[#FFC107]">™</sup>
            </span>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-300/80">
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
              className="text-sm font-medium text-white/80 transition hover:text-[#FFC107]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={getWhatsAppUrl("Hi Jambira team! I'm interested in dealership / bulk pricing.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-[#FFC107] px-5 py-2.5 text-sm font-bold text-[#00473E] shadow-lg shadow-[#FFC107]/25 transition hover:scale-105 hover:bg-[#ffd043]"
          >
            <Sparkles className="h-4 w-4" />
            Become a Dealer
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-4 mt-3 rounded-2xl border border-white/10 bg-[#041E18]/95 p-5 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-base font-semibold text-white/90 hover:bg-white/10 hover:text-[#FFC107]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={getWhatsAppUrl("Hi Jambira team! I want to inquire about dealership.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FFC107] px-4 py-3 text-sm font-bold text-[#00473E]"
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