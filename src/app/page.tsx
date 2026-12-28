import type { Metadata } from "next";
import { BRAND_INFO } from "@/config/brand";
import HeroSection from "@/home/HeroSection";
import FlavorMarquee from "@/home/FlavorMarquee";
import ReelsShowcase from "@/home/ReelsShowcase";
import RefreshmentStory from "@/home/RefreshmentStory";
import LineupShowcase from "@/home/LineupShowcase";
import DealershipBanner from "@/home/DealershipBanner";

export const metadata: Metadata = {
  title:
    "JAMBIRA Flavoured Soda | 30 Chilled Flavours & Cafe Model — Aggarwal Soda Pvt. Ltd.",
  description:
    "Sip Freshness, Feel the Joy! Explore 30 chilled JAMBIRA Mojitos, Masala Sodas, and Refreshers, watch real pours, or start a JAMBIRA Cafe, Cart, or Franchise.",
  openGraph: {
    title: "JAMBIRA Flavoured Soda | Sip Freshness, Feel the Joy!",
    description:
      "30 chilled flavours in 180ml glass & food-grade PET packs by Aggarwal Soda Pvt. Ltd., Mudki (Punjab). Explore flavours or partner with our Cafe & Cart models.",
    type: "website",
    images: [
      {
        url: "/images/jambira-outlet-bg.jpg",
        width: 1920,
        height: 1080,
        alt: "JAMBIRA Flavoured Soda storefront and seating plaza",
      },
    ],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: `JAMBIRA — ${BRAND_INFO.companyName}`,
  description:
    "Manufacturer of 30 chilled flavoured sodas across Mojito, Masala Soda, and Refreshers ranges, plus JAMBIRA Cafe, Cart, and Franchise business models.",
  telephone: `+${BRAND_INFO.phoneRaw}`,
  email: BRAND_INFO.email,
  image: "/images/jambira-outlet-bg.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Talwandi Faridkot Road, Opp. Dhaliwal Farm, Mudki",
    addressLocality: "Ferozepur",
    addressRegion: "Punjab",
    addressCountry: "IN",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* 1. Ocean Aqua-Teal Storefront + Signature Mint Mojito Hero */}
      <HeroSection />

      {/* 2. Citrus Gold Clickable 30-Flavour Ticker */}
      <FlavorMarquee />

      {/* 3. Ice-White Live Reels Showcase & In-Site 9:16 Player */}
      <ReelsShowcase />

      {/* 4. Ocean Aqua-Teal Quality Pillars & Bottle Specs */}
      <RefreshmentStory />

      {/* 5. Ice-White Interactive 3-Range Preview (Mojito / Masala / Refreshers) */}
      <LineupShowcase />

      {/* 6. Interactive Cafe / Cart / Franchise Preview Card (Tightened gap above) */}
      <div className="-mt-8 bg-[#F2FCFD] sm:-mt-12">
        <DealershipBanner />
      </div>
    </>
  );
}