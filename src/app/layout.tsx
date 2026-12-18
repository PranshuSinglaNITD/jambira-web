import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable}`}>
      <body className="bg-[#03130F] text-white antialiased selection:bg-[#FFC107] selection:text-[#00473E]">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}