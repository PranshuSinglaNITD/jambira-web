"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getWhatsAppUrl } from "@/config/brand";
import ThemeToggle from "@/components/ThemeToggle";
import JambiraLogo from "@/components/JambiraLogo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Flavours", href: "/flavors" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-xl transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Top-Left Glowing J Symbol */}
        <Link href="/" aria-label="JAMBIRA Home" className="shrink-0">
          <JambiraLogo className="h-11 w-auto sm:h-12" />
        </Link>

        {/* Center Modern Pill Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-1 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#00473E] text-[#FFC107] shadow-sm dark:bg-[#FFC107] dark:text-[#00473E]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <ThemeToggle />
          <a
            href={getWhatsAppUrl("Hi JAMBIRA team! I wanted to connect regarding JAMBIRA drinks.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#00473E] px-5 py-2.5 text-sm font-bold text-[#FFC107] shadow-sm transition hover:scale-[1.03] dark:bg-[#FFC107] dark:text-[#00473E]"
          >
            WhatsApp Us
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--text-main)]"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-card)] md:hidden"
          >
            <div className="flex flex-col gap-1.5 px-4 py-4">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-semibold ${
                      active
                        ? "bg-[#00473E] text-[#FFC107] dark:bg-[#FFC107] dark:text-[#00473E]"
                        : "text-[var(--text-main)] hover:bg-black/5 dark:hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={getWhatsAppUrl("Hi JAMBIRA team! I wanted to connect regarding JAMBIRA drinks.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00473E] px-4 py-3 text-sm font-bold text-[#FFC107] dark:bg-[#FFC107] dark:text-[#00473E]"
              >
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}