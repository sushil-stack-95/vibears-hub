import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Mail, Trash2, ShieldCheck, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "User Data Deletion Instructions",
  description:
    "How to request deletion of your personal data from Vibears.in and connected Vibears apps, including Facebook/Meta login removal steps and support contact.",
  alternates: { canonical: "/data-deletion" },
  openGraph: {
    title: "User Data Deletion Instructions | Vibears.in",
    description:
      "Step-by-step instructions to remove your account, saved data, or connected Facebook/Meta login data across Vibears.in apps.",
    url: `${SITE_CONFIG.url}/data-deletion`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Vibears.in User Data Deletion Instructions",
      },
    ],
  },
};

const MAILTO_HREF = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
  "Data Deletion Request — Vibears"
)}&body=${encodeURIComponent(
  "Hello Vibears Support Team,\n\nI would like to request deletion of my personal data.\n\nApp / Platform name (e.g., Vibears Shayari / Divya Granth / Bal Kadam / HomePulse): \nRegistered Email or User ID: \nLogin method (e.g., Email / Google / Facebook): \nAdditional details (optional): \n\nThank you."
)}`;

export default function DataDeletionPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "User Data Deletion Instructions | Vibears.in",
        url: `${SITE_CONFIG.url}/data-deletion`,
        description:
          "Instructions for requesting deletion of personal data from Vibears.in and connected Vibears apps.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Data Deletion",
            item: `${SITE_CONFIG.url}/data-deletion`,
          },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
        <Link href="/" className="hover:text-[#141518]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141518]">Data Deletion</span>
      </nav>

      <header className="mt-5 border-b border-[#E8E5DF] pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1 text-[12px] font-semibold text-emerald-800">
          <ShieldCheck className="h-3.5 w-3.5" />
          Privacy &amp; Meta Compliance
        </div>
        <h1 className="mt-4 font-display text-[32px] font-extrabold leading-tight tracking-tight text-[#141518] sm:text-[42px]">
          User Data Deletion Instructions
        </h1>
        <p className="mt-3 text-[15.5px] leading-relaxed text-[#4F555F]">
          Applies to <strong className="text-[#141518]">vibears.in</strong> and connected Vibears
          ecosystem apps (<strong className="text-[#141518]">Vibears Shayari</strong>,{" "}
          <strong className="text-[#141518]">Divya Granth</strong>,{" "}
          <strong className="text-[#141518]">Bal Kadam</strong>, and{" "}
          <strong className="text-[#141518]">HomePulse</strong>).
        </p>
        <p className="mt-2 text-[13.5px] text-[#5B616B]">
          Last updated: December 31, 2026
        </p>
      </header>

      {/* Quick Action Banner */}
      <div className="mt-8 rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-700">
            <Trash2 className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#141518]">
              Request data deletion by email
            </h2>
            <p className="mt-1 text-[14px] leading-relaxed text-[#5B616B]">
              Send your request directly to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#141518] underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              — we confirm receipt within 48 hours.
            </p>
          </div>
        </div>
        <a
          href={MAILTO_HREF}
          className="mt-5 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#141518] px-5 py-3 text-[14px] font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2D34] sm:mt-0"
        >
          <Mail className="h-4 w-4" />
          Send Request
        </a>
      </div>

      <div className="mt-12 space-y-10 text-[15.5px] leading-[1.82] text-[#3F444D]">
        <section>
          <h2 className="font-display text-2xl font-bold text-[#141518]">
            Option 1: Submit a Deletion Request via Email
          </h2>
          <p className="mt-3">
            If you created an account, signed in using a social provider (such as Facebook/Meta or
            Google), or shared personal details with any Vibears app, follow these steps:
          </p>
          <ol className="mt-4 list-decimal space-y-2.5 pl-6">
            <li>
              Email{" "}
              <a
                href={MAILTO_HREF}
                className="font-semibold text-[#141518] underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              with the subject line{" "}
              <code className="rounded bg-[#F1EEE8] px-1.5 py-0.5 text-[13.5px]">
                Data Deletion Request — Vibears
              </code>
              .
            </li>
            <li>
              Include the <strong className="text-[#141518]">app/subdomain name</strong> (for
              example, Vibears Shayari, Divya Granth, Bal Kadam, or HomePulse).
            </li>
            <li>
              Include the <strong className="text-[#141518]">email address, phone number, or user ID</strong>{" "}
              associated with your account so we can verify ownership and locate your records.
            </li>
            <li>
              If you used <strong className="text-[#141518]">Facebook / Meta Login</strong>, mention
              that in your email so we also purge any linked OAuth identifiers or tokens.
            </li>
          </ol>

          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#E8E5DF] bg-[#F4F2ED]/80 p-4 text-[14.5px]">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5B616B]" />
            <p>
              <strong className="text-[#141518]">Processing timeline:</strong> We acknowledge your
              request within <strong className="text-[#141518]">48 business hours</strong> and
              permanently delete verified account and personal records within{" "}
              <strong className="text-[#141518]">7 to 30 days</strong>, sending a final
              confirmation email once completed.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-[#141518]">
            Option 2: Remove Vibears Access from Facebook / Meta
          </h2>
          <p className="mt-3">
            If you connected a Vibears app using your Facebook account, you can immediately revoke
            app access and request removal of Facebook-linked permissions from your Facebook
            settings:
          </p>
          <ol className="mt-4 list-decimal space-y-2.5 pl-6">
            <li>Open your Facebook account and go to <strong className="text-[#141518]">Settings &amp; Privacy → Settings</strong>.</li>
            <li>Navigate to <strong className="text-[#141518]">Apps and Websites</strong> (or <strong className="text-[#141518]">Security and Login → Apps and Websites</strong>).</li>
            <li>Locate the connected <strong className="text-[#141518]">Vibears</strong> app in your active list.</li>
            <li>Click <strong className="text-[#141518]">Remove</strong> to revoke future access and stop data sharing.</li>
            <li>Optionally email <a href={`mailto:${SITE_CONFIG.email}`} className="font-medium text-[#141518] underline underline-offset-2">{SITE_CONFIG.email}</a> if you also want previously stored records purged from our servers.</li>
          </ol>
          <p className="mt-4">
            <a
              href="https://www.facebook.com/settings?tab=applications"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#141518] underline decoration-[#DCD7CE] underline-offset-4 hover:decoration-[#141518]"
            >
              Open Facebook Apps &amp; Websites Settings
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-[#141518]">
            Option 3: Clear Local Browser Data (No Account Needed)
          </h2>
          <p className="mt-3">
            Many features on <strong className="text-[#141518]">vibears.in</strong> and our web
            platforms work without creating an account — items such as saved favorites or reading
            preferences are stored directly in your browser&apos;s local storage or cookies. To
            delete that data immediately:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Open your browser settings → <strong className="text-[#141518]">Privacy &amp; Security → Clear browsing data</strong>.</li>
            <li>Clear <strong className="text-[#141518]">Cookies and site data</strong> for <code className="rounded bg-[#F1EEE8] px-1.5 py-0.5 text-[13.5px]">vibears.in</code> and its subdomains.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-[#141518]">
            What Data Is Deleted &amp; Exceptions
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E8E5DF] bg-white p-5">
              <h3 className="font-display text-[16px] font-bold text-[#141518]">
                Permanently removed
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14.5px] text-[#4F555F]">
                <li>Account profile details (name, email, avatar)</li>
                <li>OAuth / social login identifiers and tokens</li>
                <li>User-saved bookmarks, preferences, or history</li>
                <li>Support email threads (after resolution)</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-[#E8E5DF] bg-[#FAF9F6] p-5">
              <h3 className="font-display text-[16px] font-bold text-[#141518]">
                Limited exceptions
              </h3>
              <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-[14.5px] text-[#4F555F]">
                <li>Anonymized aggregate analytics (non-personal)</li>
                <li>Security logs required to prevent fraud or abuse</li>
                <li>Transaction records strictly required by tax/law</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#141518]">Related Policies &amp; Support</h2>
          <p className="mt-2 text-[14.5px] text-[#5B616B]">
            Learn more about how Vibears handles privacy, cookies, and data protection rights
            (including India&apos;s DPDP Act and GDPR).
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141518] px-5 py-2.5 text-[13.5px] font-semibold text-[#FAF9F6] hover:bg-[#2A2D34]"
            >
              Privacy Policy
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/terms"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD7CE] bg-[#FAF9F6] px-5 py-2.5 text-[13.5px] font-semibold text-[#141518] hover:bg-white"
            >
              Terms of Service
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD7CE] bg-[#FAF9F6] px-5 py-2.5 text-[13.5px] font-semibold text-[#141518] hover:bg-white"
            >
              Contact Support
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}
