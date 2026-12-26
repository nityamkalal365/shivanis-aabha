import React from "react";
import Link from "next/link";

export function ClosingCta() {
  return (
    <section
      aria-label="Collection Call to Action"
      className="relative py-20 sm:py-28 bg-brand-green text-brand-cream overflow-hidden"
    >
      {/* Decorative background framing */}
      <div
        className="absolute inset-0 bg-radial from-brand-gold/10 via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

      <div className="container-luxury relative z-10 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 text-brand-gold text-xs uppercase tracking-[0.28em] font-medium">
            <span aria-hidden="true">&#10022;</span>
            <span>Handmade &bull; Made to Order</span>
            <span aria-hidden="true">&#10022;</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-[1.15]">
            Discover Jewelry Created Around{" "}
            <span className="italic font-normal text-brand-gold">
              Your Expression
            </span>
          </h2>

          <p className="text-sm sm:text-base text-brand-cream/80 leading-relaxed max-w-xl mx-auto">
            From customized necklace lengths to tailored bracelet sizing, each
            SHIVANI&apos;S AABHA design is handcrafted individually to honor your
            distinct style.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#categories" className="btn btn-gold w-full sm:w-auto">
              Explore Collections
            </a>
            <Link
              href="/contact"
              className="btn bg-transparent border border-brand-cream text-brand-cream hover:bg-brand-cream hover:text-brand-green w-full sm:w-auto transition-all"
            >
              Inquire Custom Fit
            </Link>
          </div>

          <p className="text-[11px] uppercase tracking-[0.2em] text-brand-gold/70 pt-6">
            SHIVANI&apos;S AABHA &bull; Handcrafted in India
          </p>
        </div>
      </div>
    </section>
  );
}
