import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, Calendar } from "lucide-react";
import { JOURNAL_ARTICLES, PLATFORMS, SITE_CONFIG } from "@/lib/site-data";
import { PlatformIcon } from "@/components/PlatformIcon";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((item) => item.slug === slug);
  if (!article) return { title: "Essay Not Found" };

  return {
    title: article.metaTitle,
    description: article.excerpt,
    alternates: { canonical: `/journal/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `${SITE_CONFIG.url}/journal/${article.slug}`,
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
  };
}

export default async function JournalArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = JOURNAL_ARTICLES.find((item) => item.slug === slug);
  if (!article) notFound();

  const relatedPlatform = PLATFORMS.find((p) => p.id === article.relatedPlatformId)!;
  const otherArticles = JOURNAL_ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);

  const publishedIsoMap: Record<string, string> = {
    "art-of-multilingual-shayari-digital-age": "2026-12-18",
    "reading-sacred-texts-on-modern-screens": "2026-12-14",
    "building-safe-digital-stories-for-children": "2026-12-10",
    "everyday-home-utilities-simpler-routines": "2026-12-05",
  };
  const isoDate = publishedIsoMap[article.slug] || "2026-12-26";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        image: SITE_CONFIG.ogImage,
        datePublished: isoDate,
        dateModified: "2026-12-26",
        author: {
          "@type": "Organization",
          name: "Vibears Editorial Team",
          url: SITE_CONFIG.url,
        },
        publisher: {
          "@type": "Organization",
          name: "Vibears.in",
          url: SITE_CONFIG.url,
          logo: {
            "@type": "ImageObject",
            url: `${SITE_CONFIG.url}/favicon.svg`,
          },
        },
        mainEntityOfPage: `${SITE_CONFIG.url}/journal/${article.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_CONFIG.url}/journal` },
          {
            "@type": "ListItem",
            position: 3,
            name: article.metaTitle,
            item: `${SITE_CONFIG.url}/journal/${article.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
        <Link href="/" className="hover:text-[#141518]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/journal" className="hover:text-[#141518]">
          Journal
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[#141518]">{article.category}</span>
      </nav>

      <header className="mt-6 border-b border-[#E8E5DF] pb-8">
        <div className="flex flex-wrap items-center gap-3 text-[12.5px]">
          <span className={`rounded-full border px-3 py-1 font-semibold ${article.accentClass}`}>
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#5B616B]">
            <Calendar className="h-3.5 w-3.5" />
            {article.publishedDate}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#5B616B]">
            <Clock className="h-3.5 w-3.5" />
            {article.readTime}
          </span>
        </div>

        <h1 className="mt-5 font-display text-[32px] font-extrabold leading-[1.15] tracking-tight text-[#141518] sm:text-[42px]">
          {article.title}
        </h1>
        <p className="mt-4 text-[17.5px] leading-[1.68] text-[#4F555F]">{article.excerpt}</p>
      </header>

      <div className="mt-10 space-y-9 text-[16.5px] leading-[1.82] text-[#353941]">
        {article.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-[23px] font-bold leading-snug text-[#141518]">
              {section.heading}
            </h2>
            <div className="mt-3.5 space-y-4">
              {section.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}

        <div className="rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated sm:p-7">
          <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5B616B]">
            Key Takeaway
          </p>
          <p className="mt-2 font-serif-accent text-[22px] italic leading-snug text-[#141518]">
            &ldquo;{article.takeaway}&rdquo;
          </p>
        </div>
      </div>

      {/* Related Platform Card */}
      <div className="mt-12 rounded-3xl border border-[#E8E5DF] bg-[#F4F2ED]/85 p-6 sm:p-7">
        <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#5B616B]">
          Related Vibears Platform
        </p>
        <div className="mt-4 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
              style={{
                background: `linear-gradient(135deg, ${relatedPlatform.gradientFrom}, ${relatedPlatform.gradientTo})`,
              }}
            >
              <PlatformIcon id={relatedPlatform.id} className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#141518]">
                {relatedPlatform.name}
              </h3>
              <p className="text-[14px] text-[#5B616B]">{relatedPlatform.shortTagline}</p>
            </div>
          </div>
          <a
            href={relatedPlatform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#141518] px-5 py-2.5 text-[13.5px] font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2D34]"
          >
            Open App
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* More Essays */}
      <section className="mt-14 border-t border-[#E8E5DF] pt-10">
        <h2 className="font-display text-xl font-bold text-[#141518]">Continue reading</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {otherArticles.map((other) => (
            <Link
              key={other.slug}
              href={`/journal/${other.slug}`}
              className="group rounded-2xl border border-[#E8E5DF] bg-white p-5 card-elevated-hover"
            >
              <span className="text-[12px] font-medium text-[#5B616B]">{other.category}</span>
              <h3 className="mt-1.5 font-display text-[16.5px] font-bold leading-snug text-[#141518] group-hover:text-[#E11D48]">
                {other.title}
              </h3>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#141518] hover:text-[#E11D48]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all journal essays
          </Link>
        </div>
      </section>
    </article>
  );
}
