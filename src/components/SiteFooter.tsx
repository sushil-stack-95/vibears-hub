import React from "react";
import Link from "next/link";
import { Mail, ArrowUpRight, ShieldCheck } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { PLATFORMS, SITE_CONFIG } from "@/lib/site-data";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E8E5DF] bg-[#F4F2ED]/80">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="h-9 w-9" />
              <span className="font-display text-lg font-bold tracking-tight text-[#141518]">
                Vibears<span className="text-[#E11D48]">.in</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#5B616B]">
              A curated, family-friendly digital ecosystem uniting multilingual poetry,
              sacred literature, wholesome kids stories, and lightweight home utility apps.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#DFDBD3] bg-white px-3.5 py-2 text-[13px] font-medium text-[#141518] transition-colors hover:border-[#141518]/30"
              >
                <Mail className="h-3.5 w-3.5 text-[#5B616B]" />
                {SITE_CONFIG.email}
              </a>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5B616B]">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              Family-safe &amp; transparent publishing hub
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-[#141518]">
              Platforms
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PLATFORMS.map((platform) => (
                <li key={platform.id}>
                  <Link
                    href={`/platforms/${platform.id}`}
                    className="group inline-flex items-center gap-1 text-[14px] text-[#5B616B] transition-colors hover:text-[#141518]"
                  >
                    {platform.name}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-[#141518]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#5B616B]">
              <li>
                <Link href="/" className="transition-colors hover:text-[#141518]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/journal" className="transition-colors hover:text-[#141518]">
                  Journal
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#141518]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="transition-colors hover:text-[#141518]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#141518]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-[0.08em] text-[#141518]">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#5B616B]">
              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-[#141518]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-[#141518]">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="transition-colors hover:text-[#141518]">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/data-deletion" className="transition-colors hover:text-[#141518]">
                  Data Deletion
                </Link>
              </li>
              <li>
                <a
                  href="/ads.txt"
                  className="transition-colors hover:text-[#141518]"
                >
                  ads.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E1DDD4] pt-6 text-[13px] text-[#5B616B] sm:flex-row sm:items-center">
          <p>&copy; {year} Vibears.in. All rights reserved.</p>
          <p>
            Culture, Poetry, Learning &amp; Smart Apps &middot; Operated independently with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
