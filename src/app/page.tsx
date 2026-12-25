import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  BookOpenText,
  ShieldCheck,
  Smartphone,
  HeartHandshake,
  Globe2,
  Clock,
} from "lucide-react";
import {
  ECOSYSTEM_PILLARS,
  FAQ_ITEMS,
  JOURNAL_ARTICLES,
  PLATFORMS,
  SITE_CONFIG,
} from "@/lib/site-data";
import { PlatformIcon } from "@/components/PlatformIcon";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.url}/#organization`,
        name: "Vibears.in",
        url: SITE_CONFIG.url,
        email: SITE_CONFIG.email,
        logo: `${SITE_CONFIG.url}/favicon.svg`,
        description: SITE_CONFIG.description,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: "Vibears.in",
        description: SITE_CONFIG.description,
        publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "ItemList",
        name: "Vibears Digital Ecosystem Platforms",
        itemListElement: PLATFORMS.map((platform, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: platform.name,
          url: platform.url,
          description: platform.shortTagline,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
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

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E8E5DF] hero-mesh">
        <div className="pointer-events-none absolute inset-0 subtle-grid opacity-55" />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DED6] bg-white/85 px-3.5 py-1.5 text-[12.5px] font-medium text-[#3A3F47] shadow-xs backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
                Vibears Digital Ecosystem &middot; Family-Safe Hub
              </div>

              <h1 className="mt-6 font-display text-[38px] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#141518] sm:text-[52px] lg:text-[58px]">
                Culture,{" "}
                <span className="font-serif-accent font-normal italic text-[1.08em] text-[#E11D48]">
                  Poetry
                </span>
                , Learning &amp; Smart Apps.
              </h1>

              <p className="mt-6 max-w-xl text-[16.5px] leading-[1.7] text-[#4F555F] sm:text-[18px]">
                Welcome to <strong className="font-semibold text-[#141518]">Vibears.in</strong> —
                one calm, modern home uniting multilingual shayari, timeless sacred texts,
                wholesome children&apos;s stories, and everyday utility tools built for real life.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#platforms"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141518] px-6 py-3.5 text-[14.5px] font-semibold text-[#FAF9F6] shadow-[0_10px_24px_-10px_rgba(20,21,24,0.45)] transition-all hover:bg-[#2A2D34] hover:-translate-y-0.5"
                >
                  Explore Platforms
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/journal"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCD7CE] bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#141518] transition-all hover:border-[#141518]/35 hover:bg-[#F7F5F0]"
                >
                  <BookOpenText className="h-4 w-4 text-[#5B616B]" />
                  Read the Journal
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E4E0D8] pt-7 sm:grid-cols-4">
                <div>
                  <p className="font-display text-2xl font-bold text-[#141518]">4</p>
                  <p className="mt-0.5 text-[12.5px] text-[#5B616B]">Live platforms</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#141518]">4+</p>
                  <p className="mt-0.5 text-[12.5px] text-[#5B616B]">Languages supported</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#141518]">100%</p>
                  <p className="mt-0.5 text-[12.5px] text-[#5B616B]">Free to explore</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#141518]">All</p>
                  <p className="mt-0.5 text-[12.5px] text-[#5B616B]">Ages welcome</p>
                </div>
              </div>
            </div>

            {/* Bento Preview Mosaic */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4 items-start">
                <div className="flex flex-col gap-4">
                  {[PLATFORMS[0], PLATFORMS[2]].map((platform, i) => (
                    <Link
                      key={platform.id}
                      href={`/platforms/${platform.id}`}
                      className={`group relative overflow-hidden rounded-3xl border border-[#E8E5DF] bg-white p-5 card-elevated card-elevated-hover ${
                        i === 1 ? "animate-float-delayed" : ""
                      }`}
                    >
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${platform.softSurface} opacity-75`}
                      />
                      <div className="relative">
                        <div className="flex items-start justify-between">
                          <div
                            className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-sm"
                            style={{
                              background: `linear-gradient(135deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                            }}
                          >
                            <PlatformIcon id={platform.id} className="h-5 w-5" />
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#8A8F98] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141518]" />
                        </div>
                        <h2 className="mt-4 font-display text-[15.5px] font-bold text-[#141518]">
                          {platform.name}
                        </h2>
                        <p className="mt-1 text-[12.5px] leading-snug text-[#5B616B]">
                          {platform.category}
                        </p>
                        <p
                          className="mt-3 text-[11.5px] font-semibold"
                          style={{ color: platform.accentHex }}
                        >
                          View details &rarr;
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="flex flex-col gap-4 sm:pt-7">
                  {[PLATFORMS[1], PLATFORMS[3]].map((platform, i) => (
                    <Link
                      key={platform.id}
                      href={`/platforms/${platform.id}`}
                      className={`group relative overflow-hidden rounded-3xl border border-[#E8E5DF] bg-white p-5 card-elevated card-elevated-hover ${
                        i === 0 ? "animate-float-slow" : ""
                      }`}
                    >
                      <div
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${platform.softSurface} opacity-75`}
                      />
                      <div className="relative">
                        <div className="flex items-start justify-between">
                          <div
                            className="flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-sm"
                            style={{
                              background: `linear-gradient(135deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                            }}
                          >
                            <PlatformIcon id={platform.id} className="h-5 w-5" />
                          </div>
                          <ArrowUpRight className="h-4 w-4 text-[#8A8F98] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141518]" />
                        </div>
                        <h2 className="mt-4 font-display text-[15.5px] font-bold text-[#141518]">
                          {platform.name}
                        </h2>
                        <p className="mt-1 text-[12.5px] leading-snug text-[#5B616B]">
                          {platform.category}
                        </p>
                        <p
                          className="mt-3 text-[11.5px] font-semibold"
                          style={{ color: platform.accentHex }}
                        >
                          View details &rarr;
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE OUR PLATFORMS */}
      <section id="platforms" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#5B616B]">
              <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
              Our Ecosystem
            </span>
            <h2 className="mt-3 font-display text-[30px] font-bold tracking-tight text-[#141518] sm:text-[40px]">
              Explore our four platforms
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#5B616B]">
              Each Vibears destination is purposefully crafted for a distinct everyday need — from
              creative poetry and sacred study to wholesome kids learning and home clarity.
            </p>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141518] transition-colors hover:text-[#E11D48]"
          >
            How we build
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PLATFORMS.map((platform) => (
            <article
              key={platform.id}
              className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-[#E8E5DF] bg-white p-7 card-elevated card-elevated-hover sm:p-8 ${platform.borderTint}`}
            >
              {/* Accent top shimmer */}
              <div
                className="absolute inset-x-0 top-0 h-1"
                style={{
                  background: `linear-gradient(90deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                }}
              />

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${platform.gradientFrom}, ${platform.gradientTo})`,
                    }}
                  >
                    <PlatformIcon id={platform.id} className="h-6 w-6" />
                  </div>
                  <div>
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${platform.badgeBg} ${platform.badgeText}`}
                    >
                      {platform.category}
                    </span>
                    <h3 className="mt-1 font-display text-[22px] font-bold text-[#141518]">
                      <Link
                        href={`/platforms/${platform.id}`}
                        className="transition-colors hover:text-[#E11D48]"
                      >
                        {platform.name}
                      </Link>
                    </h3>
                  </div>
                </div>
                <span className="hidden rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-3 py-1 text-[11.5px] font-medium text-[#5B616B] sm:inline-block">
                  {platform.subdomain}
                </span>
              </div>

              <Link
                href={`/platforms/${platform.id}`}
                className="relative mt-5 block overflow-hidden rounded-2xl border border-[#ECE8E0] bg-[#FAF9F6]"
              >
                <img
                  src={`/platforms/${platform.id}.png`}
                  alt={`${platform.name} preview screenshot`}
                  width={1200}
                  height={675}
                  loading="lazy"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </Link>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#4F555F]">
                {platform.description}
              </p>

              {/* Editorial callout */}
              <div
                className={`mt-5 rounded-2xl border border-[#ECE8E0] bg-gradient-to-br ${platform.softSurface} px-4 py-3.5`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5B616B]">
                  {platform.sampleLabel}
                </p>
                <p className="mt-1 font-serif-accent text-[19px] italic leading-snug text-[#141518]">
                  &ldquo;{platform.sampleText}&rdquo;
                </p>
              </div>

              {/* Key features */}
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {platform.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-[13.5px] leading-snug text-[#3F444D]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: platform.accentHex }}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#EFECE6] pt-6">
                <Link
                  href={`/platforms/${platform.id}`}
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#141518] underline decoration-[#DCD7CE] underline-offset-4 transition-colors hover:text-[#E11D48] hover:decoration-[#E11D48]"
                >
                  View Details &amp; Preview
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#141518] px-5 py-2.5 text-[13.5px] font-semibold text-[#FAF9F6] transition-all hover:bg-[#2A2D34] group-hover:shadow-md"
                >
                  Open App
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY VIBEARS / ABOUT US + MISSION */}
      <section
        id="about"
        className="border-y border-[#E8E5DF] bg-white/75 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#5B616B]">
                About &amp; Mission
              </span>
              <h2 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight text-[#141518] sm:text-[38px]">
                Thoughtful digital spaces made for everyday meaning.
              </h2>
              <div className="mt-6 space-y-4 text-[15.5px] leading-[1.78] text-[#4F555F]">
                <p>
                  Vibears.in started with a straightforward belief: the internet should offer more
                  than loud social feeds and cluttered directories. People still look for calm,
                  trustworthy corners of the web where they can read a heartfelt couplet, reflect
                  on timeless spiritual literature, share wholesome bedtime stories with children,
                  or simplify daily household tasks without distractions.
                </p>
                <p>
                  Our mission is to build and curate an interconnected digital ecosystem that blends
                  South Asian cultural warmth with modern, accessible web engineering. Every
                  platform listed on Vibears.in — Vibears Shayari, Divya Granth, Bal Kadam, and
                  HomePulse — is independently organized around clear typography, responsive mobile
                  design, and family-safe content standards so readers across generations feel at
                  home immediately.
                </p>
                <p>
                  Instead of burying readers in heavy downloads or confusing navigation, we keep
                  our apps fast, lightweight, and open in any browser. Whether you visit for two
                  minutes of inspiration or make one of our platforms part of your daily routine,
                  Vibears is committed to clarity, respect, and continuous improvement.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCD7CE] bg-[#FAF9F6] px-5 py-2.5 text-[14px] font-semibold text-[#141518] transition-colors hover:border-[#141518]/35 hover:bg-white"
                >
                  Read our full story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[14px] font-medium text-[#5B616B] transition-colors hover:text-[#141518]"
                >
                  Privacy &amp; Safety Standards
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {ECOSYSTEM_PILLARS.map((pillar, index) => {
                const icons = [Globe2, ShieldCheck, Smartphone, HeartHandshake];
                const Icon = icons[index];
                const colors = [
                  "bg-rose-50 text-rose-700",
                  "bg-emerald-50 text-emerald-700",
                  "bg-blue-50 text-blue-700",
                  "bg-amber-50 text-amber-700",
                ];
                return (
                  <div
                    key={pillar.title}
                    className="rounded-3xl border border-[#E8E5DF] bg-[#FAF9F6] p-6 transition-colors hover:bg-white"
                  >
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${colors[index]}`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </div>
                    <h3 className="mt-4 font-display text-[17px] font-bold text-[#141518]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5B616B]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL JOURNAL SECTION */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#5B616B]">
              Editorial Journal
            </span>
            <h2 className="mt-3 font-display text-[30px] font-bold tracking-tight text-[#141518] sm:text-[38px]">
              Notes on culture, reading &amp; calm tech
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#5B616B]">
              Original essays exploring the ideas behind our platforms — from multilingual poetry
              and sacred design to healthy children&apos;s storytelling and everyday simplicity.
            </p>
          </div>
          <Link
            href="/journal"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#141518] transition-colors hover:text-[#E11D48]"
          >
            View all essays
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {JOURNAL_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/journal/${article.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated card-elevated-hover sm:p-7"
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
                <h3 className="mt-4 font-display text-[20px] font-bold leading-snug text-[#141518] transition-colors group-hover:text-[#E11D48]">
                  {article.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5B616B]">
                  {article.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#EFECE6] pt-4 text-[13.5px] font-semibold text-[#141518]">
                <span>{article.publishedDate}</span>
                <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                  Read essay
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="text-center">
          <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#5B616B]">
            Questions &amp; Answers
          </span>
          <h2 className="mt-3 font-display text-[30px] font-bold tracking-tight text-[#141518] sm:text-[38px]">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15.5px] leading-relaxed text-[#5B616B]">
            Quick details about our ecosystem, free access, mobile support, family safety, and
            how to reach the Vibears team.
          </p>
        </div>
        <div className="mt-10">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* CLOSING CTA BAND */}
      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="relative overflow-hidden rounded-[32px] bg-[#141518] px-7 py-14 text-center text-[#FAF9F6] shadow-[0_24px_64px_-24px_rgba(20,21,24,0.45)] sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-rose-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-[28px] font-bold tracking-tight sm:text-[38px]">
              Have feedback, ideas, or a question for Vibears?
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#D0D4DC]">
              We continuously improve Vibears Shayari, Divya Granth, Bal Kadam, and HomePulse
              based on real reader feedback. Reach out anytime at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF9F6] px-6 py-3 text-[14.5px] font-semibold text-[#141518] transition-all hover:bg-white hover:-translate-y-0.5"
              >
                Contact Support
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#platforms"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-[14.5px] font-semibold text-white transition-colors hover:bg-white/15"
              >
                Browse Platforms
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
