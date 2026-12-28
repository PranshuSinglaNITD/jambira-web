import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "JAMBIRA Flavoured Soda | Sip Freshness, Feel the Joy — Aggarwal Soda Pvt. Ltd.",
    template: "%s | JAMBIRA Flavoured Soda",
  },
  description:
    "Discover 30 chilled JAMBIRA flavoured sodas across Mojito, Masala Soda, and Refreshers ranges, plus Cafe, Cart, and Franchise models by Aggarwal Soda Pvt. Ltd., Mudki (Punjab).",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "JAMBIRA Flavoured Soda",
    title: "JAMBIRA Flavoured Soda | Sip Freshness, Feel the Joy!",
    description:
      "30 chilled flavours in 180ml glass & food-grade PET packs by Aggarwal Soda Pvt. Ltd., Mudki (Punjab). Explore flavours or start a JAMBIRA Cafe or Cart.",
    images: [
      {
        url: "/images/jambira-outlet-bg.jpg",
        width: 1920,
        height: 1080,
        alt: "JAMBIRA Flavoured Soda storefront and seating plaza",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JAMBIRA Flavoured Soda | Sip Freshness, Feel the Joy!",
    description:
      "30 chilled flavours across Mojito, Masala Soda & Refreshers plus JAMBIRA Cafe & Cart business models.",
    images: ["/images/jambira-outlet-bg.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#043D48",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const enableAnalytics = process.env.NODE_ENV === "production" && Boolean(gaId);

  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#03343E] font-sans text-[#043640] antialiased selection:bg-[#FFC107] selection:text-[#043640]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-[#FFC107] focus:px-4 focus:py-2 focus:text-xs focus:font-extrabold focus:text-[#043640] focus:shadow-lg"
        >
          Skip to main content
        </a>

        <SmoothScroll>
          <Navbar />
          <main id="main-content" className="flex-1 bg-[#F2FCFD] text-[#043640]">
            {children}
          </main>
          <Footer />
        </SmoothScroll>

        {enableAnalytics && gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}