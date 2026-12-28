"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Phone, Store } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BRAND_INFO, getWhatsAppUrl } from "@/config/brand";
import JambiraLogo from "@/components/JambiraLogo";

const NAV_LINKS = [
  { label: "Home", href: "/", highlight: false },
  { label: "Flavours", href: "/flavors", highlight: false },
  { label: "Cafe Model", href: "/cafe-model", highlight: true },
  { label: "Our Story", href: "/our-story", highlight: false },
  { label: "Contact", href: "/contact", highlight: false },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close mobile drawer automatically on any route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Add subtle elevation & tighter backdrop once scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const whatsappHref = getWhatsAppUrl(
    "Hi JAMBIRA team! I wanted to connect regarding JAMBIRA drinks."
  );

  return (
    <header
      className={`sticky top-0 z-50 border-b text-white backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "border-[#FFC107]/25 bg-[#03343E]/96 shadow-xl"
          : "border-white/15 bg-[#043D48]/92 shadow-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Top-Left Brand Mark */}
        <Link
          href="/"
          aria-label="JAMBIRA Home"
          className="shrink-0 transition-transform hover:scale-[1.03]"
        >
          <JambiraLogo className="h-10 w-auto sm:h-11" />
        </Link>

        {/* Center Desktop Navigation Pills with Sliding Active Indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/15 bg-[#02262E]/70 p-1 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
                  active
                    ? "text-[#043640]"
                    : "text-cyan-50/90 hover:text-[#FFC107]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#FFC107] shadow-sm"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {item.highlight && !active && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#FFC107]"
                    />
                  )}
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right Desktop Actions (Call + Gold WhatsApp CTA) */}
        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <a
            href={`tel:+${BRAND_INFO.phoneRaw}`}
            aria-label={`Call JAMBIRA at +91 ${BRAND_INFO.phone}`}
            title={`Call +91 ${BRAND_INFO.phone}`}
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[#FFC107] transition hover:border-[#FFC107] hover:bg-white/15 lg:inline-flex"
          >
            <Phone className="h-4 w-4" />
          </a>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FFC107] px-5 py-2.5 text-sm font-extrabold text-[#043640] shadow-md transition active:scale-[0.98] hover:scale-[1.03] hover:bg-[#ffd043]"
          >
            WhatsApp Us
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Right Cluster: Direct WhatsApp Pill + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#FFC107] px-3.5 py-2 text-xs font-extrabold text-[#043640] shadow-sm active:scale-95"
          >
            WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close Menu" : "Open Menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white active:scale-95"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/15 bg-[#032D36] md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-1.5 px-4 py-4"
            >
              {NAV_LINKS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-bold transition ${
                      active
                        ? "bg-[#FFC107] text-[#043640]"
                        : "text-white/95 hover:bg-white/10"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {item.highlight && (
                        <Store
                          className={`h-4 w-4 ${
                            active ? "text-[#043640]" : "text-[#FFC107]"
                          }`}
                        />
                      )}
                      {item.label}
                    </span>
                    {item.highlight && !active && (
                      <span className="rounded-full bg-[#FFC107]/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#FFC107]">
                        Business
                      </span>
                    )}
                  </Link>
                );
              })}

              {/* Direct Call & WhatsApp Row */}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/15 pt-3">
                <a
                  href={`tel:+${BRAND_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-xs font-bold text-white active:scale-[0.98]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#FFC107]" />
                  Call Us
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#FFC107] px-3 py-3 text-xs font-extrabold text-[#043640] active:scale-[0.98]"
                >
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}