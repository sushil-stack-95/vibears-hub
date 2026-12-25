import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  BookOpenText,
} from "lucide-react";
import { JOURNAL_ARTICLES, PLATFORMS, SITE_CONFIG, type PlatformId } from "@/lib/site-data";
import { PLATFORM_DETAILS } from "@/lib/platform-details";
import { PlatformIcon } from "@/components/PlatformIcon";
import { FaqAccordion } from "@/components/FaqAccordion";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PLATFORMS.map((platform) => ({ id: platform.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const detail = PLATFORM_DETAILS[id as PlatformId];
  if (!detail) return { title: "Platform Not Found" };

  return {
    title: detail.seoTitle,
    description: detail.seoDescription,
    alternates: { canonical: `/platforms/${detail.id}` },
    openGraph: {
      type: "website",
      title: `${detail.seoTitle} | Vibears.in`,
      description: detail.seoDescription,
      url: `${SITE_CONFIG.url}/platforms/${detail.id}`,
      images: [
        {
          url: detail.screenshot,
          width: 1200,
          height: 675,
          alt: detail.screenshotAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${detail.seoTitle} | Vibears.in`,
      description: detail.seoDescription,
      images: [detail.screenshot],
    },
  };
}

export default async function PlatformDetailPage({ params }: PageProps) {
  const { id } = await params;
  const platform = PLATFORMS.find((item) => item.id === id);
  const detail = PLATFORM_DETAILS[id as PlatformId];

  if (!platform || !detail) notFound();

  const relatedArticle = JOURNAL_ARTICLES.find((a) => a.slug === detail.relatedArticleSlug);
  const otherPlatforms = PLATFORMS.filter((p) => p.id !== platform.id);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: platform.name,
        url: platform.url,
        applicationCategory: detail.appCategory,
        operatingSystem: "Any (Web Browser)",
        description: detail.seoDescription,
        image: `${SITE_CONFIG.url}${detail.screenshot}`,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        publisher: {
          "@type": "Organization",
          name: "Vibears.in",
          url: SITE_CONFIG.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Platforms", item: `${SITE_CONFIG.url}/#platforms` },
          {
            "@type": "ListItem",
            position: 3,
            name: platform.name,
            item: `${SITE_CONFIG.url}/platforms/${platform.id}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: detail.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO + SCREENSHOT SHOWCASE */}
      <section className={`border-b border-[#E8E5DF] bg-gradient-to-b ${platform.softSurface}`}>
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14">
          <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
            <Link href="/" className="hover:text-[#141518]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/#platforms" className="hover:text-[#141518]">
              Platforms
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#141518]">{platform.name}</span>
          </nav>

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm"
                  style={{
                    background: `linear-gradient(135deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                  }}
                >
                  <PlatformIcon id={platform.id} className="h-6 w-6" />
                </div>
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-0.5 text-[11.5px] font-semibold ${platform.badgeBg} ${platform.badgeText}`}
                  >
                    {platform.category}
                  </span>
                  <p className="mt-0.5 text-[12.5px] font-medium text-[#5B616B]">
                    {platform.subdomain}
                  </p>
                </div>
              </div>

              <h1 className="mt-6 font-display text-[34px] font-extrabold leading-[1.1] tracking-tight text-[#141518] sm:text-[46px]">
                {platform.name}
              </h1>
              <p className="mt-2 font-serif-accent text-[23px] italic leading-snug text-[#2E3239] sm:text-[26px]">
                {detail.heroHeadline}
              </p>
              <p className="mt-4 text-[16px] leading-[1.72] text-[#4F555F]">
                {detail.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141518] px-6 py-3.5 text-[14.5px] font-semibold text-[#FAF9F6] shadow-sm transition-all hover:bg-[#2A2D34] hover:-translate-y-0.5 hover:shadow-md"
                >
                  Open Live App
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCD7CE] bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#141518] transition-colors hover:bg-[#F7F5F0]"
                >
                  Explore Details
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-5 text-[13px] text-[#5B616B]">
                Free to access &middot; Mobile &amp; desktop browser friendly &middot; Ideal for{" "}
                <strong className="text-[#141518]">{platform.audience}</strong>
              </p>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-[28px] border border-[#E6E2DA] bg-white p-2.5 card-elevated sm:p-3">
                <img
                  src={detail.screenshot}
                  alt={detail.screenshotAlt}
                  width={1200}
                  height={675}
                  className="h-auto w-full rounded-[20px] object-cover"
                />
                <figcaption className="px-2 pb-1 pt-3 text-center text-[12.5px] leading-relaxed text-[#5B616B]">
                  {detail.screenshotCaption}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW + IDEAL FOR */}
      <section id="overview" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#5B616B]">
              <Sparkles className="h-3.5 w-3.5" style={{ color: platform.accentHex }} />
              Platform Overview
            </span>
            <h2 className="mt-3 font-display text-[28px] font-bold tracking-tight text-[#141518] sm:text-[34px]">
              About {platform.name}
            </h2>
            <div className="mt-5 space-y-4 text-[16px] leading-[1.82] text-[#444A54]">
              {detail.overviewParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated sm:p-7">
              <h3 className="font-display text-lg font-bold text-[#141518]">
                What readers use it for
              </h3>
              <ul className="mt-4 space-y-3">
                {detail.useCases.map((useCase) => (
                  <li
                    key={useCase}
                    className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-[#444A54]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: platform.accentHex }}
                    />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-[#EFECE6] bg-[#FAF9F6] p-4">
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-[#5B616B]">
                  {platform.sampleLabel}
                </p>
                <p className="mt-1 font-serif-accent text-[20px] italic leading-snug text-[#141518]">
                  &ldquo;{platform.sampleText}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KEY FEATURES GRID */}
      <section className="border-y border-[#E8E5DF] bg-white/75 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#5B616B]">
              Key Highlights
            </span>
            <h2 className="mt-3 font-display text-[28px] font-bold tracking-tight text-[#141518] sm:text-[34px]">
              Features crafted inside {platform.name}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {detail.highlights.map((feature, index) => (
              <div
                key={feature.title}
                className="rounded-3xl border border-[#E8E5DF] bg-[#FAF9F6] p-6 transition-colors hover:bg-white"
              >
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[13px] font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                  }}
                >
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-display text-[17px] font-bold text-[#141518]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5B616B]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO GET STARTED */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#5B616B]">
            Quick Start
          </span>
          <h2 className="mt-3 font-display text-[28px] font-bold tracking-tight text-[#141518] sm:text-[34px]">
            How to explore {platform.name}
          </h2>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {detail.howToUse.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated"
            >
              <p
                className="font-display text-3xl font-extrabold"
                style={{ color: platform.accentHex }}
              >
                {item.step}
              </p>
              <h3 className="mt-3 font-display text-[18px] font-bold text-[#141518]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5B616B]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PLATFORM FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-16 sm:px-8 sm:pb-20">
        <div className="text-center">
          <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#5B616B]">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-[28px] font-bold tracking-tight text-[#141518] sm:text-[34px]">
            Common questions about {platform.name}
          </h2>
        </div>
        <div className="mt-8">
          <FaqAccordion items={detail.faqs} />
        </div>
      </section>

      {/* RELATED JOURNAL ESSAY */}
      {relatedArticle && (
        <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-20">
          <Link
            href={`/journal/${relatedArticle.slug}`}
            className="group flex flex-col items-start justify-between gap-6 rounded-[28px] border border-[#E8E5DF] bg-white p-7 card-elevated card-elevated-hover sm:flex-row sm:items-center sm:p-8"
          >
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5B616B]">
                <BookOpenText className="h-3.5 w-3.5" style={{ color: platform.accentHex }} />
                Related Journal Essay
              </span>
              <h2 className="mt-2 font-display text-[21px] font-bold text-[#141518] transition-colors group-hover:text-[#E11D48] sm:text-[24px]">
                {relatedArticle.title}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5B616B]">
                {relatedArticle.excerpt}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DCD7CE] bg-[#FAF9F6] px-5 py-2.5 text-[13.5px] font-semibold text-[#141518] transition-colors group-hover:border-[#141518]">
              Read essay
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </section>
      )}

      {/* OTHER PLATFORMS */}
      <section className="border-t border-[#E8E5DF] bg-[#F4F2ED]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold text-[#141518] sm:text-3xl">
              Explore more Vibears platforms
            </h2>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141518] hover:text-[#E11D48]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Hub
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {otherPlatforms.map((other) => (
              <Link
                key={other.id}
                href={`/platforms/${other.id}`}
                className="group flex flex-col justify-between rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated card-elevated-hover"
              >
                <div>
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${other.gradientFrom}, ${other.gradientTo})`,
                    }}
                  >
                    <PlatformIcon id={other.id} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#141518] group-hover:text-[#E11D48]">
                    {other.name}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5B616B]">
                    {other.shortTagline}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-[#141518]">
                  View details &amp; preview
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
