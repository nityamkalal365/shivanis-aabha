import React from "react";
import Link from "next/link";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function Hero() {
  return (
    <section
      aria-label="Hero Introduction"
      className="relative overflow-hidden py-14 sm:py-20 lg:py-24 border-b border-brand-cream-dark/60 bg-[#eee8db]"
    >
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Text Content Column */}
          <div className="hero-intro lg:col-span-7 space-y-7 sm:space-y-9 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-cream-surface border border-brand-gold/30 rounded-xs shadow-luxury-sm">
              <span className="text-brand-gold text-xs" aria-hidden="true">
                ✦
              </span>
              <span className="text-[11px] uppercase tracking-[0.22em] text-brand-green font-semibold">
                Handmade &bull; Customized Jewelry &bull; India
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-brand-green font-light tracking-tight leading-[0.98]">
                Jewelry with a little more{" "}
                <span className="italic font-normal text-brand-gold">
                  meaning.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-brand-charcoal-muted leading-relaxed max-w-xl mx-auto lg:mx-0">
                Discover jewelry made to reflect your story. Explore thoughtful
                designs and find a piece that feels like you.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link href="/shop" className="btn btn-primary w-full sm:w-auto">
                Explore the Shop
              </Link>
              <a href="#featured" className="btn btn-secondary w-full sm:w-auto">
                Featured Designs
              </a>
            </div>

            {/* Key Brand Attributes (Confirmed only) */}
            <div className="pt-6 border-t border-brand-cream-dark/80 grid grid-cols-3 gap-4 text-center lg:text-left">
              <div>
                <span className="font-heading text-lg sm:text-xl text-brand-green block font-medium">
                  Made to Order
                </span>
                <span className="text-[11px] text-brand-charcoal-light tracking-wide block uppercase">
                  Crafted individually
                </span>
              </div>
              <div>
                <span className="font-heading text-lg sm:text-xl text-brand-green block font-medium">
                  Custom Sizing
                </span>
                <span className="text-[11px] text-brand-charcoal-light tracking-wide block uppercase">
                  Tailored proportions
                </span>
              </div>
              <div>
                <span className="font-heading text-lg sm:text-xl text-brand-green block font-medium">
                  Handmade
                </span>
                <span className="text-[11px] text-brand-charcoal-light tracking-wide block uppercase">
                  Artisan in India
                </span>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="hero-art lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative gold luxury frame */}
              <div className="absolute -inset-2.5 border border-brand-gold/30 rounded-xs pointer-events-none hidden sm:block" />

              <div className="relative rounded-xs overflow-hidden shadow-luxury">
                <PlaceholderImage
                  category="Hero"
                  alt="Editorial jewelry preview placeholder for SHIVANI'S AABHA"
                  aspectRatio="4/5"
                  label="Shivani's Aabha Atelier"
                />

                {/* Overlay floating badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-brand-cream-surface/95 backdrop-blur-xs border border-brand-cream-dark p-4 rounded-xs shadow-luxury-sm">
                  <div className="flex items-center justify-between">
                    <div>
                <span className="text-[10px] uppercase tracking-widest text-brand-gold font-semibold block">
                        A glimpse of the collection
                      </span>
                      <span className="font-heading text-base text-brand-green font-normal">
                        Bespoke Commission Gallery
                      </span>
                    </div>
                    <Link
                      href="/contact"
                      className="text-xs uppercase tracking-wider text-brand-green font-medium hover:text-brand-gold transition-colors"
                    >
                      Inquire &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
