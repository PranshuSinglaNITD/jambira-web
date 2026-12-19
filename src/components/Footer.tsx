import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { BRAND_INFO } from "@/config/brand";
import JambiraLogo from "@/components/JambiraLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-alt)] pt-14 pb-10 text-[var(--text-muted)] transition-colors duration-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <JambiraLogo className="h-12 w-auto" showSubtext />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Har Sip Mein Tazaagi! Authentic 180ml chilled glass-bottle flavoured sodas
            crafted in Punjab for everyday refreshment, family gatherings, and celebrations.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-semibold text-[var(--accent-emerald)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              FSSAI Lic: {BRAND_INFO.fssai}
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 font-medium text-[var(--text-muted)]">
              CIN: {BRAND_INFO.cin}
            </span>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-main)]">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm font-medium">
            <li><Link href="/" className="hover:text-[var(--text-main)]">Home</Link></li>
            <li><Link href="/flavors" className="hover:text-[var(--text-main)]">All Flavours</Link></li>
            <li><Link href="/our-story" className="hover:text-[var(--text-main)]">Our Story</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--text-main)]">Contact & Suggestions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-main)]">
            Reach Us
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              <a href={`tel:+${BRAND_INFO.phoneRaw}`} className="font-medium text-[var(--text-main)] hover:underline">
                +91 {BRAND_INFO.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              <a href={`mailto:${BRAND_INFO.email}`} className="break-all font-medium text-[var(--text-main)] hover:underline">
                {BRAND_INFO.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              <span>{BRAND_INFO.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-[var(--border-subtle)] px-4 pt-6 text-xs text-[var(--text-subtle)] sm:flex-row sm:px-6 lg:px-8">
        <p>© 2026 {BRAND_INFO.companyName} All rights reserved.</p>
        <p>Crafted in Mudki, Ferozepur (Punjab)</p>
      </div>
    </footer>
  );
}