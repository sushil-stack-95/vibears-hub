import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Vibears.in covering cookies, Google AdSense advertising disclosures, opt-out options, and your data privacy rights.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | Vibears.in",
    description:
      "Privacy Policy for Vibears.in covering cookies, Google AdSense advertising disclosures, opt-out options, and your data privacy rights.",
    url: `${SITE_CONFIG.url}/privacy-policy`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Vibears.in Privacy Policy" }],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
        <Link href="/" className="hover:text-[#141518]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141518]">Privacy Policy</span>
      </nav>

      <header className="mt-5 border-b border-[#E8E5DF] pb-8">
        <h1 className="font-display text-[34px] font-extrabold tracking-tight text-[#141518] sm:text-[42px]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-[14.5px] text-[#5B616B]">
          Effective date: {SITE_CONFIG.lastUpdated} &middot; Applies to{" "}
          <strong className="text-[#141518]">vibears.in</strong>
        </p>
      </header>

      <div className="mt-10 space-y-8 text-[15.5px] leading-[1.82] text-[#3F444D]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">1. Overview</h2>
          <p className="mt-3">
            At <strong className="text-[#141518]">Vibears.in</strong> (&ldquo;we,&rdquo;
            &ldquo;our,&rdquo; or &ldquo;us&rdquo;), protecting visitor privacy is a core priority.
            This Privacy Policy explains what information may be collected when you visit{" "}
            <strong className="text-[#141518]">https://vibears.in</strong>, how cookies and
            third-party advertising services such as Google AdSense operate, and how you can
            exercise control over your preferences.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            2. Information We Collect
          </h2>
          <p className="mt-3">
            Vibears.in is primarily an informational hub and editorial website that you can browse
            without creating an account. Depending on how you interact with the site, limited
            information may be processed:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              <strong className="text-[#141518]">Direct communications:</strong> If you email{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-[#141518] underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or use the email composer on our Contact page, we receive your name, email address,
              and message solely to respond to your inquiry.
            </li>
            <li>
              <strong className="text-[#141518]">Standard server &amp; log data:</strong> Like most
              websites, our hosting server may automatically log basic technical data such as IP
              address, browser type, operating system, referring URL, pages visited, and timestamps
              for security monitoring, reliability, and aggregate traffic analysis.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            3. Cookies &amp; Web Beacons
          </h2>
          <p className="mt-3">
            Cookies are small text files stored in your browser. Vibears.in and our authorized
            partners may use cookies or similar technologies to maintain basic site functionality,
            understand aggregate visitor engagement, remember preferences, and deliver relevant
            advertisements. You may disable or clear cookies anytime through your browser settings,
            though certain interactive or ad-related behaviors may change.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            4. Google AdSense &amp; Third-Party Advertising
          </h2>
          <p className="mt-3">
            We partner with <strong className="text-[#141518]">Google AdSense</strong> (publisher
            ID <code className="rounded bg-[#F1EEE8] px-1.5 py-0.5 text-[13.5px]">{SITE_CONFIG.adsenseClient}</code>)
            to help support free access to our platforms and editorial content.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>
              Third-party vendors, including Google, use cookies (such as the DoubleClick cookie)
              to serve ads based on a user&apos;s prior visits to Vibears.in or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to
              users based on their visit to this site and/or other sites on the Internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#141518] underline underline-offset-2"
              >
                Google Ad Settings
              </a>
              . You can also opt out of some third-party vendors&apos; uses of cookies for
              personalized advertising by visiting{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#141518] underline underline-offset-2"
              >
                www.aboutads.info
              </a>
              .
            </li>
            <li>
              For more details on how Google handles data in advertising products, review{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#141518] underline underline-offset-2"
              >
                Google&apos;s Advertising &amp; Privacy Policies
              </a>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            5. Links to Subdomains &amp; External Websites
          </h2>
          <p className="mt-3">
            Vibears.in links to our sibling ecosystem platforms — including{" "}
            <strong className="text-[#141518]">shayari.vibears.in</strong>,{" "}
            <strong className="text-[#141518]">divyagranth.vibears.in</strong>,{" "}
            <strong className="text-[#141518]">balkadam.vibears.in</strong>, and{" "}
            <strong className="text-[#141518]">homepulse.vibears.in</strong> — as well as
            occasional external references. Each connected application or third-party website may
            maintain its own supplemental privacy notices and features. We encourage visitors to
            review the applicable policy on each site they use.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            6. Children&apos;s Privacy
          </h2>
          <p className="mt-3">
            Protecting children online is especially important to us. Vibears.in does not knowingly
            collect personally identifiable information from children under the age of 13. If a
            parent or guardian believes a child has provided personal details through email or any
            related contact channel, please notify us immediately at{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-medium text-[#141518] underline underline-offset-2"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            and we will promptly delete the message.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            7. Your Rights &amp; Data Protection
          </h2>
          <p className="mt-3">
            Depending on your jurisdiction — including under India&apos;s Digital Personal Data
            Protection (DPDP) framework, the EEA/UK GDPR, or similar privacy laws — you may have the
            right to request access to, correction of, or deletion of personal information you have
            shared with us, as well as the right to withdraw consent where applicable. For
            step-by-step instructions (including Facebook/Meta login removal), visit our{" "}
            <Link
              href="/data-deletion"
              className="font-semibold text-[#141518] underline underline-offset-2"
            >
              User Data Deletion Instructions
            </Link>{" "}
            page or write to us using the contact address below.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#141518]">
            8. Policy Updates &amp; Contact Information
          </h2>
          <p className="mt-3">
            We may update this Privacy Policy periodically to reflect new platform capabilities,
            advertising disclosures, or legal requirements. Revisions take effect upon posting on
            this page with an updated effective date.
          </p>
          <div className="mt-5 rounded-2xl border border-[#E8E5DF] bg-white p-5">
            <p className="font-display font-bold text-[#141518]">Vibears.in Privacy Contact</p>
            <p className="mt-1 text-[14.5px] text-[#5B616B]">
              Email:{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#141518] underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>
        </section>
      </div>
    </article>
  );
}
