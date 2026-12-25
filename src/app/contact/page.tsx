import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Mail, Clock, ShieldCheck, Globe } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact the Vibears.in team at support@sushilkumar.tech for platform feedback, technical support, content corrections, or general inquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Vibears.in",
    description:
      "Contact the Vibears.in team at support@sushilkumar.tech for platform feedback, technical support, content corrections, or general inquiries.",
    url: `${SITE_CONFIG.url}/contact`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Contact Vibears.in" }],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: "Contact Us | Vibears.in",
        url: `${SITE_CONFIG.url}/contact`,
        mainEntity: {
          "@type": "Organization",
          name: "Vibears.in",
          email: SITE_CONFIG.email,
          url: SITE_CONFIG.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_CONFIG.url}/contact` },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-2xl">
        <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
          <Link href="/" className="hover:text-[#141518]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#141518]">Contact</span>
        </nav>

        <h1 className="mt-5 font-display text-[34px] font-extrabold leading-tight tracking-tight text-[#141518] sm:text-[46px]">
          Let&apos;s stay in touch.
        </h1>
        <p className="mt-4 text-[16.5px] leading-[1.7] text-[#4F555F]">
          Have a question about Vibears Shayari, Divya Granth, Bal Kadam, or HomePulse? Reach out
          anytime for feedback, technical help, content corrections, or partnership inquiries.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-700">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-[17px] font-bold text-[#141518]">
              Direct Email Support
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#5B616B]">
              The fastest way to reach the Vibears team for all ecosystem platforms.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="mt-3 inline-block font-semibold text-[#141518] underline decoration-[#DCD7CE] underline-offset-4 hover:decoration-[#141518]"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          <div className="rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
              <Clock className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-[17px] font-bold text-[#141518]">
              Response Time
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#5B616B]">
              We review every incoming note and typically reply within 1–2 business days (IST).
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-[17px] font-bold text-[#141518]">
              Corrections &amp; Safety
            </h2>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#5B616B]">
              Notice an inaccurate attribution, broken link, or safety concern? Please include the
              page URL so we can investigate promptly.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E8E5DF] bg-[#F4F2ED]/80 p-6">
            <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#141518]">
              <Globe className="h-4 w-4 text-[#5B616B]" />
              Ecosystem Hub
            </div>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#5B616B]">
              vibears.in &middot; Serving readers across India and worldwide.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
