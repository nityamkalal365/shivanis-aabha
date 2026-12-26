import React from "react";
import Link from "next/link";
import { CATEGORIES } from "@/data/mockProducts";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export function CategorySection() {
  return (
    <section
      id="categories"
      aria-label="Jewelry Categories"
      className="py-16 sm:py-24 border-b border-brand-cream-dark/60 bg-brand-cream"
    >
      <div className="container-luxury">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12 sm:mb-16">
          <span className="text-[11px] uppercase tracking-[0.25em] text-brand-gold font-semibold">
            Curated Categories
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-brand-green font-light tracking-tight">
            A piece for every story
          </h2>
          <p className="text-sm sm:text-base text-brand-charcoal-muted leading-relaxed">
            Explore earrings, necklaces and bracelets chosen to make everyday
            moments and celebrations feel special.
          </p>
          <div className="editorial-divider max-w-xs mx-auto pt-2">
            <span className="text-xs text-brand-gold" aria-hidden="true">&#10022;</span>
          </div>
        </div>

        {/* Categories Grid (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group bg-brand-cream-surface border border-brand-cream-dark rounded-xs overflow-hidden flex flex-col justify-between shadow-luxury-sm hover:shadow-luxury hover:border-brand-gold/50 transition-all duration-300"
            >
              {/* Category Visual */}
              <div className="relative overflow-hidden">
                <PlaceholderImage
                  category={category.title as "Earrings" | "Necklaces" | "Bracelets"}
                  alt={`Handmade ${category.title} collection placeholder`}
                  aspectRatio="4/5"
                  label={category.title}
                />
                <div className="absolute top-3 right-3 z-20">
                  <span className="inline-block px-2 py-0.5 text-[9px] uppercase tracking-wider font-semibold text-brand-green bg-brand-cream-surface/95 border border-brand-cream-dark rounded-xs">
                    {category.itemCountLabel}
                  </span>
                </div>
              </div>

              {/* Category Details */}
              <div className="p-6 flex flex-col flex-1 justify-between gap-4 text-center">
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl text-brand-green group-hover:text-brand-gold transition-colors font-normal">
                    {category.title}
                  </h3>
                  <p className="text-xs text-brand-charcoal-muted leading-relaxed max-w-xs mx-auto">
                    {category.description}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/shop/${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-medium text-brand-charcoal group-hover:text-brand-green transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded-xs px-2 py-1"
                  >
                    <span>View {category.title}</span>
                    <span
                      className="group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
