import React from "react";

interface PlaceholderImageProps {
  category?: "Earrings" | "Necklaces" | "Bracelets" | "Hero" | "General";
  alt: string;
  aspectRatio?: "4/5" | "3/4" | "16/10" | "1/1";
  label?: string;
  className?: string;
}

export function PlaceholderImage({
  category = "General",
  alt,
  aspectRatio = "4/5",
  label,
  className = "",
}: PlaceholderImageProps) {
  const aspectClass =
    aspectRatio === "4/5"
      ? "aspect-[4/5]"
      : aspectRatio === "3/4"
      ? "aspect-[3/4]"
      : aspectRatio === "16/10"
      ? "aspect-[16/10]"
      : "aspect-square";

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full ${aspectClass} overflow-hidden bg-gradient-to-b from-[#FDFBF7] to-[#F2EBDC] border border-brand-cream-dark/80 flex flex-col items-center justify-center p-6 text-center select-none transition-all duration-300 ${className}`}
    >
      {/* Decorative luxury corners */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-brand-gold/40" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-brand-gold/40" />
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-brand-gold/40" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-brand-gold/40" />

      {/* Subtle background radial glow */}
      <div
        className="absolute inset-0 bg-radial from-brand-gold/5 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Category-specific Vector Silhouette */}
      <div className="relative z-10 flex flex-col items-center justify-center text-brand-green/80 group-hover:scale-105 transition-transform duration-500">
        {category === "Earrings" && (
          <svg
            className="w-16 h-16 sm:w-20 sm:h-20 text-brand-green/75"
            viewBox="0 0 80 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            {/* Left earring */}
            <circle cx="28" cy="18" r="3.5" />
            <path d="M28 21.5v8" />
            <path d="M20 36c0-4.4 3.6-8 8-8s8 3.6 8 8v14c0 4.4-3.6 8-8 8s-8-3.6-8-8V36z" />
            <circle cx="28" cy="43" r="3" strokeDasharray="1.5 1.5" />
            <path d="M28 58v5" />
            <circle cx="28" cy="65" r="1.5" fill="currentColor" />

            {/* Right earring */}
            <circle cx="52" cy="18" r="3.5" />
            <path d="M52 21.5v8" />
            <path d="M44 36c0-4.4 3.6-8 8-8s8 3.6 8 8v14c0 4.4-3.6 8-8 8s-8-3.6-8-8V36z" />
            <circle cx="52" cy="43" r="3" strokeDasharray="1.5 1.5" />
            <path d="M52 58v5" />
            <circle cx="52" cy="65" r="1.5" fill="currentColor" />
          </svg>
        )}

        {category === "Necklaces" && (
          <svg
            className="w-16 h-16 sm:w-20 sm:h-20 text-brand-green/75"
            viewBox="0 0 80 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            {/* Outer necklace arc */}
            <path d="M16 22C16 46 26 62 40 62C54 62 64 46 64 22" />
            {/* Inner choker arc */}
            <path d="M24 24C24 40 31 52 40 52C49 52 56 40 56 24" />
            {/* Articulated pendant centerpiece */}
            <path d="M40 52v12" />
            <polygon points="40,64 44,70 40,76 36,70" />
            <circle cx="40" cy="70" r="1.5" fill="currentColor" />
            {/* Decorative station accents */}
            <circle cx="28" cy="38" r="1.5" fill="currentColor" />
            <circle cx="52" cy="38" r="1.5" fill="currentColor" />
          </svg>
        )}

        {category === "Bracelets" && (
          <svg
            className="w-16 h-16 sm:w-20 sm:h-20 text-brand-green/75"
            viewBox="0 0 80 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            {/* Kada / Bracelet ellipse with open terminal */}
            <path d="M26 22C16 32 16 48 26 58C36 68 52 68 62 58C72 48 72 32 62 22" />
            {/* Inner rim */}
            <path d="M30 26C22 34 22 46 30 54C38 62 50 62 58 54C66 46 66 34 58 26" />
            {/* Sculpted terminal motifs */}
            <circle cx="26" cy="22" r="3.5" />
            <circle cx="62" cy="22" r="3.5" />
            <circle cx="26" cy="22" r="1" fill="currentColor" />
            <circle cx="62" cy="22" r="1" fill="currentColor" />
          </svg>
        )}

        {(category === "Hero" || category === "General") && (
          <svg
            className="w-16 h-16 sm:w-20 sm:h-20 text-brand-green/75"
            viewBox="0 0 80 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            aria-hidden="true"
          >
            {/* Faceted jewel / emblem silhouette */}
            <polygon points="40,14 62,30 54,64 26,64 18,30" />
            <polygon points="40,14 40,64 54,64 62,30" strokeDasharray="2 2" />
            <polygon points="40,14 40,64 26,64 18,30" strokeDasharray="2 2" />
            <line x1="18" y1="30" x2="62" y2="30" />
            <circle cx="40" cy="30" r="3" fill="currentColor" />
          </svg>
        )}
      </div>

      {/* Label and development placeholder indicator */}
      <div className="relative z-10 mt-4 space-y-1">
        <span className="font-heading text-sm sm:text-base text-brand-green tracking-wider uppercase block font-medium">
          {label || category}
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold block">
          Design Preview [Placeholder]
        </span>
      </div>
    </div>
  );
}
