import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck } from "lucide-react";
import { BRAND_INFO } from "@/config/brand";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020E0B] pt-16 pb-10 text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFC107] font-display text-2xl font-extrabold text-[#00473E]">
              J
            </span>
            <div>
              <h3 className="font-display text-xl font-extrabold text-white">
                {BRAND_INFO.brandName}™
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#FFC107]">
                {BRAND_INFO.companyName}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
            Har Sip Mein Tazaagi! Authentic 180ml chilled glass-bottle flavoured sodas
            crafted in Punjab for unbeatable refreshment at every gathering, shop, and celebration.
          </p>
          <div className="mt-5 inline-flex flex-wrap items-center gap-3 text-xs text-emerald-300/80">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1">
              <ShieldCheck className="h-3.5 w-3.5" />
              FSSAI Lic: {BRAND_INFO.fssai}
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              CIN: {BRAND_INFO.cin}
            </span>
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Explore
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-[#FFC107]">Home</Link></li>
            <li><Link href="/flavors" className="hover:text-[#FFC107]">All Flavours</Link></li>
            <li><Link href="/our-story" className="hover:text-[#FFC107]">Our Story</Link></li>
            <li><Link href="/franchise" className="hover:text-[#FFC107]">Distributorship</Link></li>
            <li><Link href="/bulk-orders" className="hover:text-[#FFC107]">Events & Bulk Crates</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Contact Us
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
              <a href={`tel:+${BRAND_INFO.phoneRaw}`} className="hover:text-white">
                +91 {BRAND_INFO.phone}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
              <a href={`mailto:${BRAND_INFO.email}`} className="break-all hover:text-white">
                {BRAND_INFO.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC107]" />
              <span>{BRAND_INFO.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-2 border-t border-white/10 px-5 pt-6 text-xs text-white/45 sm:flex-row md:px-8">
        <p>© {new Date().getFullYear()} {BRAND_INFO.companyName}. All rights reserved.</p>
        <p>Crafted in Mudki, Ferozepur (Punjab)</p>
      </div>
    </footer>
  );
}