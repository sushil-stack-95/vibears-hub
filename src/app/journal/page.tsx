import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { JOURNAL_ARTICLES, SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Editorial Journal",
  description:
    "Original essays from Vibears.in on multilingual poetry, sacred reading design, kids storytelling, and calm everyday home utility apps.",
  alternates: { canonical: "/journal" },
  openGraph: {
    title: "Editorial Journal | Vibears.in",
    description:
      "Original essays from Vibears.in on multilingual poetry, sacred reading design, kids storytelling, and calm everyday home utility apps.",
    url: `${SITE_CONFIG.url}/journal`,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "The Vibears Journal" }],
  },
};

export default function JournalIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Editorial Journal | Vibears.in",
        url: `${SITE_CONFIG.url}/journal`,
        description:
          "Original essays from Vibears.in on multilingual poetry, sacred reading design, kids storytelling, and calm everyday home utility apps.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_CONFIG.url}/journal` },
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
      <div className="max-w-2xl">
        <nav aria-label="Breadcrumb" className="text-[13px] text-[#5B616B]">
          <Link href="/" className="hover:text-[#141518]">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-[#141518]">Journal</span>
        </nav>

        <h1 className="mt-5 font-display text-[34px] font-extrabold leading-tight tracking-tight text-[#141518] sm:text-[46px]">
          The Vibears Journal
        </h1>
        <p className="mt-4 text-[16.5px] leading-[1.7] text-[#4F555F]">
          Thoughtful, original essays exploring South Asian digital poetry, sacred reading design,
          family-first storytelling, and calmer software for everyday life.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {JOURNAL_ARTICLES.map((article) => (
          <Link
            key={article.slug}
            href={`/journal/${article.slug}`}
            className="group flex flex-col justify-between rounded-3xl border border-[#E8E5DF] bg-white p-7 card-elevated card-elevated-hover"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 text-[12px]">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-semibold ${article.accentClass}`}
                >
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#5B616B]">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>
              <h2 className="mt-4 font-display text-[22px] font-bold leading-snug text-[#141518] transition-colors group-hover:text-[#E11D48]">
                {article.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5B616B]">
                {article.excerpt}
              </p>
            </div>
            <div className="mt-7 flex items-center justify-between border-t border-[#EFECE6] pt-4 text-[13.5px] font-semibold text-[#141518]">
              <span>{article.publishedDate}</span>
              <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                Read full essay
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
