"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  MessageSquareHeart,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import { BRAND_INFO, getWhatsAppUrl } from "@/config/brand";
import PopPhotoCard from "@/components/PopPhotoCard";

const TOPICS = [
  "Flavour Suggestion",
  "Where to Buy",
  "Customer Feedback",
  "General Inquiry",
] as const;

type Topic = (typeof TOPICS)[number];

const PLACEHOLDERS: Record<Topic, string> = {
  "Flavour Suggestion":
    "Tell us a new Mojito, Masala Soda, or Refresher flavour you'd love JAMBIRA™ to craft next...",
  "Where to Buy":
    "Share your city or area and we'll let you know where to grab chilled JAMBIRA™ near you...",
  "Customer Feedback":
    "Tried our flavours? Tell us what you loved or what we can make even better...",
  "General Inquiry":
    "Write your question or message directly to the JAMBIRA™ team...",
};

export default function ContactSection() {
  const [topic, setTopic] = useState<Topic>("Flavour Suggestion");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [openedMail, setOpenedMail] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BRAND_INFO.companyName} ${BRAND_INFO.address}`
  )}`;

  const buildMailtoUrl = () => {
    const subject = `[JAMBIRA • ${topic}] from ${name.trim() || "Customer"}`;
    const body = [
      `Topic: ${topic}`,
      `Name: ${name.trim() || "Not provided"}`,
      `Phone: ${phone.trim() || "Not provided"}`,
      `City / Area: ${city.trim() || "Not provided"}`,
      "",
      "Message:",
      message.trim(),
    ].join("\n");

    return `mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const buildWhatsAppMessage = () => {
    const parts = [`Hi JAMBIRA™ team (${topic})`];
    if (name.trim()) parts.push(`Name: ${name.trim()}`);
    if (city.trim()) parts.push(`City: ${city.trim()}`);
    parts.push(
      message.trim() || "I would like to connect regarding JAMBIRA™ drinks."
    );
    return parts.join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailtoUrl();
    setOpenedMail(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-x-clip bg-[var(--bg-alt)] py-12 transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column: Direct Details + Popping Official Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="min-w-0 w-full lg:col-span-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--accent-text)]">
            <MessageSquareHeart className="h-3.5 w-3.5 shrink-0" />
            Contact &amp; Suggestions
          </span>

          <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[var(--text-main)] sm:text-4xl">
            Got a Flavour Idea or Feedback for Us?
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Reach out directly to our family team at{" "}
            <strong className="text-[var(--text-main)]">{BRAND_INFO.companyName}</strong>{" "}
            Suggest a new Mojito, Masala Soda, or Refresher, ask where to find JAMBIRA™
            near you, or share your experience.
          </p>

          {/* Popping Official Company Card — Properly constrained to mobile width */}
          <div className="mt-7 w-full min-w-0">
            <PopPhotoCard
              src="/images/company-card.jpg"
              alt="Aggarwal Soda Pvt. Ltd. official contact card"
              width={1200}
              height={720}
              accentColor="#FFC107"
              badge="Official Card"
              tiltDirection="left"
              maxWidthClass="max-w-full"
            />
          </div>

          {/* Clickable Contact Cards */}
          <div className="mt-7 space-y-3">
            <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 shadow-sm sm:p-4">
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="group flex min-w-0 flex-1 items-start gap-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00473E] text-[#FFC107]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                    Official Email
                  </p>
                  <p className="break-all text-xs font-bold text-[var(--text-main)] group-hover:underline sm:text-sm">
                    {BRAND_INFO.email}
                  </p>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy official email address"
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-2.5 text-xs font-bold text-[var(--text-main)] transition hover:opacity-85 sm:px-3"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-emerald)]" />
                    <span className="hidden xs:inline sm:inline">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden xs:inline sm:inline">Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={`tel:+${BRAND_INFO.phoneRaw}`}
              className="group flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#FFC107]/60 sm:p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00473E] text-[#FFC107]">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                  Customer Care
                </p>
                <p className="text-sm font-bold text-[var(--text-main)] group-hover:underline">
                  +91 {BRAND_INFO.phone}
                </p>
              </div>
            </a>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#FFC107]/60 sm:p-4"
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00473E] text-[#FFC107]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                    Location (Open in Maps)
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    {BRAND_INFO.address}
                  </p>
                </div>
              </div>
              <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-text)]" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Clean Zero-Password Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="min-w-0 w-full lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-xl sm:p-8"
          >
            {/* Topic Pills */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-subtle)]">
                Choose a Topic
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {TOPICS.map((item) => {
                  const active = topic === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTopic(item)}
                      className={`rounded-full px-3.5 py-2 text-xs font-bold transition sm:text-sm ${
                        active
                          ? "bg-[#00473E] text-[#FFC107] shadow-md dark:bg-[#FFC107] dark:text-[#00473E]"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-alt)] text-[var(--text-main)] hover:opacity-85"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Responsive Inputs */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-main)]"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setOpenedMail(false);
                  }}
                  placeholder="e.g. Rohan Sharma"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-base text-[var(--text-main)] outline-none transition focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-main)]"
                >
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-base text-[var(--text-main)] outline-none transition focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/30"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-city"
                  className="mb-1.5 block text-xs font-semibold text-[var(--text-main)]"
                >
                  City / Area (Optional)
                </label>
                <input
                  id="contact-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Ferozepur, Talwandi Bhai"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-base text-[var(--text-main)] outline-none transition focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/30"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-main)]"
              >
                Your Message or Suggestion *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setOpenedMail(false);
                }}
                placeholder={PLACEHOLDERS[topic]}
                className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-base text-[var(--text-main)] outline-none transition focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/30"
              />
            </div>

            {openedMail && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm font-medium text-[var(--accent-emerald)]"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <span>
                  Your email draft is ready! Just hit <strong>Send</strong> in your mail
                  app, or tap <strong>Send on WhatsApp</strong> below if your browser
                  didn&apos;t open a mail app.
                </span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00473E] px-6 py-3.5 text-sm font-extrabold text-[#FFC107] shadow-lg transition active:scale-[0.98] hover:opacity-95 sm:w-auto dark:bg-[#FFC107] dark:text-[#00473E]"
              >
                <Send className="h-4 w-4" />
                Send via Email App
              </button>

              <a
                href={getWhatsAppUrl(buildWhatsAppMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-alt)] px-5 py-3.5 text-sm font-bold text-[var(--text-main)] transition active:scale-[0.98] hover:opacity-85 sm:w-auto"
              >
                Send on WhatsApp
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}