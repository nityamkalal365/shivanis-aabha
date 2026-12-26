import React from "react";
import { MOCK_FEATURED_PRODUCTS } from "@/data/mockProducts";
import { ProductCard } from "@/components/product/ProductCard";

export function FeaturedSection() {
  return (
    <section
      id="featured"
      aria-label="Featured Jewelry Collection"
      className="py-16 sm:py-24 border-b border-brand-cream-dark/60 bg-brand-cream-surface/60"
    >
      <div className="container-luxury">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3">
            <span className="text-[11px] uppercase tracking-[0.25em] text-brand-gold font-semibold">
              Selected Creations
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-brand-green font-light tracking-tight">
              A little something to love
            </h2>
            <p className="text-sm text-brand-charcoal-muted max-w-lg leading-relaxed">
              A curated preview of our made-to-order creations, illustrating
              sculptural proportion and custom sizing capabilities.
            </p>
          </div>

          <div className="self-start md:self-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 text-xs text-brand-charcoal bg-brand-cream border border-brand-cream-dark rounded-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
              <span>Sample Catalog [Preview]</span>
            </span>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {MOCK_FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Development & Bespoke Notice */}
        <div className="mt-12 p-8 sm:p-10 bg-brand-green text-brand-cream rounded-xs text-center space-y-3">
          <p className="font-heading text-2xl sm:text-3xl">
            Looking for a specific dimension or design adaptation?
          </p>
          <p className="text-sm text-brand-cream/80 max-w-xl mx-auto leading-relaxed">
            As a customized jewelry brand, we tailor necklace circumferences,
            earring drops, and kada diameters to your exact measurement.{" "}
            <a
              href="/contact"
              className="text-brand-gold underline underline-offset-2 font-medium transition-colors"
            >
              Inquire about custom commissions &rarr;
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
