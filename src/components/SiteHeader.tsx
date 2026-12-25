"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark } from "./BrandMark";

const NAV_LINKS = [
  { label: "Platforms", href: "/#platforms" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "glass-nav border-b border-[#E8E5DF] shadow-[0_1px_12px_rgba(20,21,24,0.04)]"
          : "bg-[#FAF9F6]/90 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141518] rounded-xl"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col leading-none">
            <span className="font-display text-[17px] font-bold tracking-tight text-[#141518]">
              Vibears<span className="text-[#E11D48]">.in</span>
            </span>
            <span className="mt-0.5 text-[11px] font-medium tracking-wide text-[#5B616B]">
              Digital Ecosystem
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[14px] font-medium text-[#464B54] transition-colors hover:bg-[#141518]/[0.05] hover:text-[#141518] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141518]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/#platforms"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141518] px-4 py-2 text-[13.5px] font-semibold text-[#FAF9F6] shadow-sm transition-all hover:bg-[#2A2D34] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141518] focus-visible:ring-offset-2"
          >
            Explore Apps
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E5DF] bg-white text-[#141518] shadow-xs transition-colors hover:bg-[#F3F1EC] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#E8E5DF] bg-[#FAF9F6] px-5 pb-6 pt-3 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-3 text-[15px] font-medium text-[#2A2D34] transition-colors hover:bg-white hover:text-[#141518]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-[#E8E5DF] pt-4">
            <Link
              href="/#platforms"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#141518] px-5 py-3 text-[14px] font-semibold text-[#FAF9F6]"
            >
              Explore Our 4 Platforms
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
