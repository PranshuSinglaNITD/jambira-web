import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "JAMBIRA™ Flavoured Soda | Har Sip Mein Tazaagi — Aggarwal Soda Pvt. Ltd.",
  description:
    "Discover JAMBIRA 180ml chilled glass bottle flavoured sodas crafted by Aggarwal Soda Pvt. Ltd., Mudki (Ferozepur, Punjab). Explore 10+ refreshing flavours & dealership opportunities.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3FAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#03130F" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${jakarta.variable}`}
    >
      <body className="bg-[#F3FAF7] text-[#052922] antialiased transition-colors duration-300 selection:bg-[#FFC107] selection:text-[#00473E] dark:bg-[#03130F] dark:text-white">
        <ThemeProvider>
          <SmoothScroll>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}