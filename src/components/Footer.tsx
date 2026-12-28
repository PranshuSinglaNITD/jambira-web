import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  Play,
  Store,
} from "lucide-react";
import { BRAND_INFO, getWhatsAppUrl } from "@/config/brand";
import JambiraLogo from "@/components/JambiraLogo";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "All 30 Flavours", href: "/flavors" },
  { label: "Cafe & Cart Model", href: "/cafe-model" },
  { label: "Our Story", href: "/our-story" },
  { label: "Contact & Suggestions", href: "/contact" },
] as const;

const QUICK_PICKS = [
  { label: "Mojito Range (9)", href: "/flavors?cat=Mojito" },
  { label: "Masala Soda Range (9)", href: "/flavors?cat=Masala%20Soda" },
  { label: "Refreshers Range (12)", href: "/flavors?cat=Refreshers" },
  { label: "Watch JAMBIRA Reels", href: "/#reels" },
] as const;

export default function Footer() {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BRAND_INFO.companyName} ${BRAND_INFO.address}`
  )}`;

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-x-clip border-t-2 border-[#FFC107]/40 bg-gradient-to-b from-[#043D48] to-[#02232A] text-cyan-100/85">
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-64 w-64 rounded-full bg-[#FFC107]/10 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:px-8">
        {/* Top Engagement Strip (Turns end-of-page scroll into action) */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:p-6">
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#FFC107]">
              Sip Freshness, Feel the Joy
            </p>
            <p className="mt-1 font-display text-lg font-extrabold text-white sm:text-xl">
              Want chilled JAMBIRA at your event, store, or own Cafe counter?
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
            <Link
              href="/cafe-model"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-extrabold text-white transition hover:border-[#FFC107] hover:bg-white/15 sm:text-sm"
            >
              <Store className="h-4 w-4 text-[#FFC107]" />
              Cafe Model
            </Link>
            <a
              href={getWhatsAppUrl(
                "Hi JAMBIRA team! I'd like to connect regarding JAMBIRA drinks or business models."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FFC107] px-5 py-2.5 text-xs font-extrabold text-[#043640] shadow-md transition hover:scale-[1.02] hover:bg-[#ffd043] sm:text-sm"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Identity & Compliance Badges */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-4">
            <Link href="/" aria-label="JAMBIRA Home" className="inline-block">
              <JambiraLogo className="h-12 w-auto" showSubtext />
            </Link>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-cyan-100/80">
              Sip Freshness, Feel the Joy! 30 chilled flavours across Mojitos,
              chatpata Masala Sodas, and fruity Refreshers crafted in Punjab by{" "}
              <strong className="text-white">{BRAND_INFO.companyName}</strong>
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-[#064F5E] px-3 py-1 font-bold text-[#7EF9FF]">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#FFC107]" />
                FSSAI Lic: {BRAND_INFO.fssai}
              </span>
              <span className="break-all rounded-full border border-white/15 bg-white/5 px-3 py-1 font-medium text-cyan-100/85">
                CIN: {BRAND_INFO.cin}
              </span>
            </div>
          </div>

          {/* Explore Pages */}
          <div className="min-w-0 lg:col-span-2">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFC107]">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 text-cyan-100/85 transition hover:translate-x-0.5 hover:text-[#FFC107]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Range & Reels Shortcuts */}
          <div className="min-w-0 lg:col-span-3">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFC107]">
              Popular Ranges
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {QUICK_PICKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-cyan-100/85 transition hover:translate-x-0.5 hover:text-[#FFC107]"
                  >
                    {item.href === "/#reels" && (
                      <Play className="h-3.5 w-3.5 fill-current text-[#FFC107]" />
                    )}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clickable Contact Info */}
          <div className="min-w-0 lg:col-span-3">
            <h4 className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#FFC107]">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                <a
                  href={`tel:+${BRAND_INFO.phoneRaw}`}
                  className="font-semibold text-white transition hover:text-[#FFC107] hover:underline"
                >
                  +91 {BRAND_INFO.phone}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="break-all font-semibold text-white transition hover:text-[#FFC107] hover:underline"
                >
                  {BRAND_INFO.email}
                </a>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed text-cyan-100/85 transition hover:text-white hover:underline"
                >
                  {BRAND_INFO.address}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-6 text-center text-xs text-cyan-200/70 sm:flex-row sm:text-left">
          <p>
            © {currentYear} {BRAND_INFO.companyName} All rights reserved.
          </p>
          <p>Crafted in Mudki, District Ferozepur (Punjab)</p>
        </div>
      </div>
    </footer>
  );
}