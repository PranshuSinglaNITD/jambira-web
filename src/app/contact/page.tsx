import type { Metadata } from "next";
import PageHeroBanner from "@/components/PageHeroBanner";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact & Suggestions | JAMBIRA™ Flavoured Soda",
  description:
    "Suggest a new JAMBIRA™ flavour, share customer feedback, or reach Aggarwal Soda Pvt. Ltd. in Mudki, Ferozepur (Punjab).",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-alt)] transition-colors duration-300">
      <PageHeroBanner
        badge="Contact & Suggestions"
        title="Say Hello to"
        highlight="JAMBIRA™."
        description="Suggest a new chilled flavour, ask where to find JAMBIRA™ near you, or drop a message straight to our family team."
      />
      <ContactSection />
    </div>
  );
}