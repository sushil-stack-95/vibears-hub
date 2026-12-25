import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 py-28 text-center sm:px-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E8E5DF] bg-white text-[#141518] card-elevated">
        <Compass className="h-7 w-7 text-[#E11D48]" />
      </div>
      <p className="mt-6 text-[12.5px] font-semibold uppercase tracking-[0.14em] text-[#5B616B]">
        Error 404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#141518] sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-[#5B616B]">
        The page you are looking for may have moved or no longer exists. Head back to the Vibears
        ecosystem hub to explore our platforms and journal.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#141518] px-6 py-3 text-[14px] font-semibold text-[#FAF9F6] transition-colors hover:bg-[#2A2D34]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-[#DCD7CE] bg-white px-6 py-3 text-[14px] font-semibold text-[#141518] transition-colors hover:bg-[#F7F5F0]"
        >
          Contact Support
        </Link>
      </div>
    </section>
  );
}
