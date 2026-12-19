"use client";

import { useState, useEffect } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] py-2 backdrop-blur-xl shadow-sm"
          : "bg-transparent py-3.5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="JAMBIRA Home" className="shrink-0 py-0.5">
          <JambiraLogo className="h-11 w-auto sm:h-12" />
        </Link>

        {/* Clean Customer Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-1.5 backdrop-blur-md md:flex">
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

        {/* Right Customer CTA */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <ThemeToggle />
          <a
            href={getWhatsAppUrl("Hi JAMBIRA team! I want to order JAMBIRA chilled bottles.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#00473E] px-5 py-2.5 text-sm font-bold text-[#FFC107] shadow-md transition hover:scale-[1.03] dark:bg-[#FFC107] dark:text-[#00473E]"
          >
            Order on WhatsApp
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
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 mt-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-2xl md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-4 py-3 text-base font-semibold transition ${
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
                href={getWhatsAppUrl("Hi JAMBIRA team! I want to order JAMBIRA chilled bottles.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#00473E] px-4 py-3.5 text-sm font-bold text-[#FFC107] dark:bg-[#FFC107] dark:text-[#00473E]"
              >
                Order on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}