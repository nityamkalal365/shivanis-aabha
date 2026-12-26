"use client";

import { useState } from "react";

interface AnnouncementBarProps {
  message?: string;
  subMessage?: string;
}

export function AnnouncementBar({
  message = "SHIVANI'S AABHA • Premium Handmade Jewelry in India",
  subMessage = "Made-to-Order Artisan Collections",
}: AnnouncementBarProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Store Announcement"
      className="relative bg-brand-green text-brand-cream border-b border-brand-green-hover/40 px-4 py-2 sm:py-2.5 transition-all duration-300"
    >
      <div className="container-luxury flex items-center justify-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[11px] sm:text-xs tracking-[0.14em] sm:tracking-[0.18em] uppercase font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="text-brand-gold text-[10px]" aria-hidden="true">
              ✦
            </span>
            <span>{message}</span>
          </span>
          {subMessage && (
            <span className="hidden md:inline-flex items-center gap-1.5 text-brand-cream-muted">
              <span className="text-brand-gold/60 text-[8px]" aria-hidden="true">
                •
              </span>
              <span>{subMessage}</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsVisible(false)}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-1 text-brand-cream/70 hover:text-brand-cream focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded-xs transition-colors"
          aria-label="Dismiss announcement"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </aside>
  );
}
