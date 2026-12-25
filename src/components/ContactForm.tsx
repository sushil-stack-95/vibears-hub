"use client";

import React, { useState } from "react";
import { Send, Check, Copy, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Feedback");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Vibears.in] ${topic} — ${name.trim() || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="rounded-3xl border border-[#E8E5DF] bg-white p-6 card-elevated sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E5DF] pb-5">
        <div>
          <h2 className="font-display text-xl font-bold text-[#141518]">Send us a message</h2>
          <p className="mt-1 text-[14px] text-[#5B616B]">
            Your email app will open pre-filled so your note reaches us directly.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-2 rounded-full border border-[#E8E5DF] bg-[#FAF9F6] px-3.5 py-2 text-[13px] font-medium text-[#141518] transition-colors hover:bg-[#F1EEE8]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Copied email
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#5B616B]" />
              Copy {SITE_CONFIG.email}
            </>
          )}
        </button>
      </div>

      {submitted && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-[14px] text-emerald-900">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <p>
            Thanks for reaching out! If your email client did not open automatically, please write
            directly to{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="font-semibold underline underline-offset-2"
            >
              {SITE_CONFIG.email}
            </a>
            .
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-[13.5px] font-medium text-[#141518]">
              Full Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-[#DFDBD3] bg-[#FAF9F6] px-4 py-3 text-[14.5px] text-[#141518] placeholder:text-[#8A8F98] transition-colors focus:border-[#141518] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-[13.5px] font-medium text-[#141518]">
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-[#DFDBD3] bg-[#FAF9F6] px-4 py-3 text-[14.5px] text-[#141518] placeholder:text-[#8A8F98] transition-colors focus:border-[#141518] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-[13.5px] font-medium text-[#141518]">
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-[#DFDBD3] bg-[#FAF9F6] px-4 py-3 text-[14.5px] text-[#141518] transition-colors focus:border-[#141518] focus:bg-white focus:outline-none"
          >
            <option>General Feedback</option>
            <option>Vibears Shayari Support</option>
            <option>Divya Granth Support</option>
            <option>Bal Kadam Support</option>
            <option>HomePulse Support</option>
            <option>Content Correction or Copyright</option>
            <option>Partnership or Press Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-[13.5px] font-medium text-[#141518]">
            Message
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us how we can help..."
            className="mt-1.5 w-full resize-y rounded-xl border border-[#DFDBD3] bg-[#FAF9F6] px-4 py-3 text-[14.5px] text-[#141518] placeholder:text-[#8A8F98] transition-colors focus:border-[#141518] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141518] px-6 py-3.5 text-[14.5px] font-semibold text-[#FAF9F6] shadow-sm transition-all hover:bg-[#2A2D34] hover:shadow-md sm:w-auto"
        >
          <Send className="h-4 w-4" />
          Open Email &amp; Send
        </button>
      </form>
    </div>
  );
}
