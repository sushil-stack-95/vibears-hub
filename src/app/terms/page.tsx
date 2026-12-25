import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Review the Terms of Service governing your use of Vibears.in, our editorial journal, and links across the Vibears digital ecosystem.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | Vibears.in",
    description:
      "Review the Terms of Service governing your use of Vibears.in, our editorial journal, and links across the Vibears digital ecosystem.",
    url: `${SITE_CONFIG.url}/terms`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vibears.in Terms of Service" }],
  },
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
        <Link href="/" className="hover:text-[#141518]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141518]">Terms of Service</span>
      </nav>

      <header className="mt-5 border-b border-[#E8E5DF] pb-8">
        <h1 className="font-display text-[34px] font-extrabold tracking-tight text-[#141518] sm:text-[42px]">
          Terms of Service
        </h1>
        <p className="mt-3 text-[14.5px] text-[#5B616B]">
          Last updated: {SITE_CONFIG.lastUpdated} &middot; Applies to{" "}
          <strong className="text-[#141518]">vibears.in</strong>
        </p>
      </header>

      <div className="mt-10 space-y-8 text-[15.5px] leading-[1.82] text-[#3F444D]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            1. Acceptance of Terms
          </h2>
          <p className="mt-3">
            By accessing or using <strong className="text-[#141518]">vibears.in</strong>, you agree
            to be bound by these Terms of Service and our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-[#141518] underline underline-offset-2"
            >
              Privacy Policy
            </Link>
            . If you do not agree with any part of these terms, please discontinue use of the site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            2. Scope of the Hub
          </h2>
          <p className="mt-3">
            Vibears.in serves as the main directory, informational hub, and editorial journal for
            the Vibears family-friendly digital ecosystem, connecting visitors to Vibears Shayari,
            Divya Granth, Bal Kadam, and HomePulse. We may update, expand, pause, or refine content
            and platform listings at any time to keep the ecosystem accurate and helpful.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            3. Acceptable Use
          </h2>
          <p className="mt-3">When browsing Vibears.in, you agree not to:</p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Use the website in any way that violates applicable local or international law.</li>
            <li>
              Attempt to disrupt, scrape abusively, reverse engineer, or overload the server or
              network infrastructure serving Vibears.in.
            </li>
            <li>
              Misrepresent our editorial essays, brand marks, or content as your own or redistribute
              substantial portions commercially without prior written permission.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            4. Intellectual Property
          </h2>
          <p className="mt-3">
            Unless otherwise attributed, the visual design, layout, original journal essays, brand
            assets, and software powering Vibears.in are owned by Vibears.in or its licensed
            contributors. Classical public-domain verses or referenced works retain their respective
            historical attribution. Brief quotations with clear credit and a link back to the
            original page are generally welcomed.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            5. Advertisements &amp; Third-Party Links
          </h2>
          <p className="mt-3">
            To keep our content free to access, Vibears.in may display third-party advertisements
            (such as Google AdSense) and include links to external resources or sibling platforms.
            We do not endorse or assume responsibility for external third-party products, websites,
            or policies beyond our direct control.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            6. Disclaimer of Warranties &amp; Limitation of Liability
          </h2>
          <p className="mt-3">
            All content on Vibears.in is provided on an &ldquo;as is&rdquo; and &ldquo;as
            available&rdquo; basis for general informational, cultural, and educational purposes.
            While we strive for accuracy and uninterrupted uptime, we make no guarantees that every
            page will always be error-free or uninterrupted. To the fullest extent permitted by law,
            Vibears.in shall not be liable for any indirect, incidental, or consequential damages
            arising from use of the site or reliance on its content.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            7. Changes &amp; Contact
          </h2>
          <p className="mt-3">
            We may revise these Terms of Service occasionally. Continued use of Vibears.in after
            updates are published constitutes acceptance of the revised terms. Questions about these
            terms may be sent to{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold text-[#141518] underline underline-offset-2"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
