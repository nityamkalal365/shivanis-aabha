import React from "react";

export function BrandStory() {
  return (
    <section
      id="brand-story"
      aria-label="About the Brand"
      className="py-16 sm:py-24 border-b border-brand-cream-dark/60 bg-brand-cream"
    >
      <div className="container-luxury">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.25em] text-brand-gold font-semibold">
                Atelier Philosophy
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-brand-green font-light tracking-tight leading-[1.15]">
                Handmade by Design,{" "}
                <span className="italic font-normal text-brand-gold">
                  Customized for You
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-brand-charcoal-muted leading-relaxed">
              <p>
                SHIVANI&apos;S AABHA was established in India around a singular
                creative philosophy: jewelry should feel deeply personal,
                deliberate, and enduring.
              </p>
              <p>
                As an independent handmade jewelry brand, we focus on made-to-order
                craftsmanship. Rather than maintaining vast, impersonal warehouses,
                our designs are shaped with intention. This approach gives us the
                flexibility to accommodate custom sizing, dimensional adaptations,
                and personalized styling for each patron.
              </p>
              <p>
                From initial proportioning to final finishing, every silhouette
                reflects human dedication, refined editorial balance, and a quiet,
                contemporary luxury.
              </p>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-brand-green font-semibold">
                <span className="w-8 h-[1px] bg-brand-gold" />
                <span>Shivani&apos;s Aabha &bull; Handmade in India</span>
              </div>
            </div>
          </div>

          {/* Right Pillars Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-brand-cream-surface border border-brand-cream-dark p-6 sm:p-7 rounded-xs shadow-luxury-sm hover:border-brand-gold/40 transition-colors">
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold block mb-1">
                Pillar 01
              </span>
              <h3 className="font-heading text-xl text-brand-green font-normal mb-2">
                Individual Made-to-Order Craft
              </h3>
              <p className="text-xs sm:text-sm text-brand-charcoal-muted leading-relaxed">
                Each piece is created to order, allowing thoughtful craftsmanship,
                focused attention to detail, and a tailored finish for every client.
              </p>
            </div>

            <div className="bg-brand-cream-surface border border-brand-cream-dark p-6 sm:p-7 rounded-xs shadow-luxury-sm hover:border-brand-gold/40 transition-colors">
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold block mb-1">
                Pillar 02
              </span>
              <h3 className="font-heading text-xl text-brand-green font-normal mb-2">
                Personalized Sizing &amp; Fitting
              </h3>
              <p className="text-xs sm:text-sm text-brand-charcoal-muted leading-relaxed">
                Necklace drops, choker collars, and bracelet circumferences can
                be adjusted upon request, ensuring your jewelry wears with ease
                and elegance.
              </p>
            </div>

            <div className="bg-brand-cream-surface border border-brand-cream-dark p-6 sm:p-7 rounded-xs shadow-luxury-sm hover:border-brand-gold/40 transition-colors">
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold block mb-1">
                Pillar 03
              </span>
              <h3 className="font-heading text-xl text-brand-green font-normal mb-2">
                Modern Editorial Sensibility
              </h3>
              <p className="text-xs sm:text-sm text-brand-charcoal-muted leading-relaxed">
                Contemporary proportions meet the gentle warmth of handmade
                jewelry, creating versatile pieces suited for celebration and
                everyday moments alike.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
