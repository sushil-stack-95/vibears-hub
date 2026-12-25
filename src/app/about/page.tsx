import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, BookOpen, HeartHandshake, Sparkles } from "lucide-react";
import { ECOSYSTEM_PILLARS, PLATFORMS, SITE_CONFIG } from "@/lib/site-data";
import { PlatformIcon } from "@/components/PlatformIcon";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vibears.in — our mission, editorial standards, and four family-safe platforms for poetry, sacred texts, kids stories, and home apps.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Vibears.in",
    description:
      "Learn about Vibears.in — our mission, editorial standards, and four family-safe platforms for poetry, sacred texts, kids stories, and home apps.",
    url: `${SITE_CONFIG.url}/about`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "About Vibears.in" }],
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "About Us | Vibears.in",
        url: `${SITE_CONFIG.url}/about`,
        description:
          "Learn about Vibears.in — our mission, editorial standards, and four family-safe platforms.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "About Us", item: `${SITE_CONFIG.url}/about` },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
          <Link href="/" className="hover:text-[#141518]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#141518]">About Us</span>
        </nav>

        <h1 className="mt-5 font-display text-[34px] font-extrabold leading-tight tracking-tight text-[#141518] sm:text-[46px]">
          Building calm, enduring corners of the web.
        </h1>
        <p className="mt-5 text-[17px] leading-[1.75] text-[#4F555F]">
          Vibears.in is an independent digital publishing and web utility hub dedicated to
          bringing cultural richness, timeless wisdom, wholesome children&apos;s stories, and
          practical household software together under one welcoming roof.
        </p>
      </div>

      <div className="mt-12 grid gap-8 rounded-[30px] border border-[#E8E5DF] bg-white p-7 card-elevated sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#141518]">Our Mission</h2>
          <div className="mt-4 space-y-4 text-[15.5px] leading-[1.8] text-[#4F555F]">
            <p>
              Modern digital life often forces a trade-off between convenience and calm. Reading
              sites become overloaded with pop-ups, children&apos;s spaces feel noisy and rushed,
              and simple utility apps bury everyday needs beneath unnecessary complexity.
            </p>
            <p>
              We created Vibears.in to offer a quieter alternative. Every platform featured on our
              hub is designed around three guiding commitments: respect the reader&apos;s time,
              keep interfaces effortless on mobile and desktop screens, and maintain family-safe
              editorial standards that visitors can trust.
            </p>
            <p>
              Whether you visit <strong className="text-[#141518]">Vibears Shayari</strong> to
              discover multilingual poetry and craft a 10-second verse reel, pause with{" "}
              <strong className="text-[#141518]">Divya Granth</strong> for sacred reflection,
              explore gentle stories on <strong className="text-[#141518]">Bal Kadam</strong>, or
              organize daily routines through{" "}
              <strong className="text-[#141518]">HomePulse</strong>, each destination shares the
              same focus on clarity and authenticity.
            </p>
          </div>
        </div>

        <div className="grid gap-5 border-t border-[#EFECE6] pt-8 sm:grid-cols-2">
          {ECOSYSTEM_PILLARS.map((pillar, i) => {
            const icons = [Sparkles, ShieldCheck, BookOpen, HeartHandshake];
            const Icon = icons[i];
            return (
              <div key={pillar.title} className="rounded-2xl border border-[#ECE8E0] bg-[#FAF9F6] p-5">
                <Icon className="h-5 w-5 text-[#141518]" />
                <h3 className="mt-3 font-display text-[16.5px] font-bold text-[#141518]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#5B616B]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold text-[#141518]">
          Platforms in the Vibears Hub
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {PLATFORMS.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-4 rounded-2xl border border-[#E8E5DF] bg-white p-5 card-elevated-hover"
            >
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                style={{
                  background: `linear-gradient(135deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                }}
              >
                <PlatformIcon id={platform.id} className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-[16.5px] font-bold text-[#141518]">
                    {platform.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8A8F98] transition-colors group-hover:text-[#141518]" />
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#5B616B]">
                  {platform.shortTagline}
                </p>
                <p className="mt-2 text-[12px] font-semibold" style={{ color: platform.accentHex }}>
                  {platform.subdomain}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-[#E8E5DF] bg-[#F4F2ED]/80 p-7 sm:p-9">
        <h2 className="font-display text-2xl font-bold text-[#141518]">
          Editorial Standards &amp; Advertising Transparency
        </h2>
        <p className="mt-3 text-[15px] leading-[1.8] text-[#4F555F]">
          All essays, platform guides, and policy documents published directly on{" "}
          <strong className="text-[#141518]">vibears.in</strong> are written and reviewed for
          originality, clarity, and accuracy. To keep our content and lightweight web tools free
          for everyone, we may display family-safe advertisements through partners such as Google
          AdSense. Advertising never alters our editorial recommendations, and we disclose our
          publisher relationship publicly in{" "}
          <a href="/ads.txt" className="font-semibold text-[#141518] underline underline-offset-2">
            ads.txt
          </a>{" "}
          and our{" "}
          <Link
            href="/privacy-policy"
            className="font-semibold text-[#141518] underline underline-offset-2"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#141518] px-5 py-2.5 text-[14px] font-semibold text-[#FAF9F6] hover:bg-[#2A2D34]"
          >
            Get in touch
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-[#DCD7CE] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#141518]"
          >
            {SITE_CONFIG.email}
          </a>
        </div>
      </section>
    </div>
  );
}
