import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Editorial, informational, and advertising disclaimer for Vibears.in and its connected ecosystem platforms.",
  alternates: { canonical: "/disclaimer" },
  openGraph: {
    title: "Disclaimer | Vibears.in",
    description:
      "Editorial, informational, and advertising disclaimer for Vibears.in and its connected ecosystem platforms.",
    url: `${SITE_CONFIG.url}/disclaimer`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vibears.in Disclaimer" }],
  },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
        <Link href="/" className="hover:text-[#141518]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141518]">Disclaimer</span>
      </nav>

      <header className="mt-5 border-b border-[#E8E5DF] pb-8">
        <h1 className="font-display text-[34px] font-extrabold tracking-tight text-[#141518] sm:text-[42px]">
          Disclaimer
        </h1>
        <p className="mt-3 text-[14.5px] text-[#5B616B]">
          Last updated: {SITE_CONFIG.lastUpdated} &middot; <strong className="text-[#141518]">vibears.in</strong>
        </p>
      </header>

      <div className="mt-10 space-y-8 text-[15.5px] leading-[1.82] text-[#3F444D]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            General Informational Purpose
          </h2>
          <p className="mt-3">
            The articles, platform descriptions, cultural reflections, and guides published on{" "}
            <strong className="text-[#141518]">Vibears.in</strong> are shared strictly for general
            informational, literary, educational, and everyday utility purposes. While we take great
            care to keep everything accurate and current, we cannot guarantee absolute completeness
            at every moment.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            No Professional Advice
          </h2>
          <p className="mt-3">
            Content across Vibears.in — including essays touching on spiritual heritage, parenting
            and reading habits, or household productivity — does not constitute legal, medical,
            financial, psychological, or formal academic advice. Visitors should consult qualified
            professionals whenever specialized guidance is needed.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            Advertising &amp; Editorial Independence
          </h2>
          <p className="mt-3">
            Vibears.in participates in display advertising programs such as Google AdSense to help
            sustain free public access to our hub and digital platforms. Advertisements are served
            automatically by authorized ad networks and do not represent a personal endorsement of
            any advertised product or service.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            External &amp; Ecosystem Links
          </h2>
          <p className="mt-3">
            Pages on Vibears.in link to our family-friendly sibling subdomains and occasionally to
            helpful external references. If you ever encounter a broken link, outdated description,
            or attribution concern, please let us know at{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-[#141518] underline underline-offset-2"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            so we can review and update it promptly.
          </p>
        </section>
      </div>
    </article>
  );
}
