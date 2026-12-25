import React from "react";

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "w-9 h-9" }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="brand-bg" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#141518" />
          <stop offset="100%" stopColor="#3B3E47" />
        </linearGradient>
        <linearGradient id="brand-accent" x1="40" y1="10" x2="56" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FB7185" />
          <stop offset="52%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#brand-bg)" />
      <path
        d="M17.5 19.5L28.8 46.5H35.2L46.5 19.5H39.6L32 38.4L24.4 19.5H17.5Z"
        fill="#FAF9F6"
      />
      <circle cx="48" cy="16" r="5" fill="url(#brand-accent)" />
    </svg>
  );
}
