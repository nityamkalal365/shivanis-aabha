import React from "react";
import Link from "next/link";
import { Product } from "@/data/mockProducts";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group bg-brand-cream-surface border border-brand-cream-dark rounded-xs overflow-hidden flex flex-col justify-between shadow-luxury-sm hover:shadow-luxury hover:border-brand-gold/40 transition-all duration-300">
      {/* Product Image Area */}
      <div className="relative">
        <PlaceholderImage
          category={product.category}
          alt={`Preview placeholder for ${product.name}`}
          aspectRatio="4/5"
          label={product.name}
        />

        {/* Status Tag */}
        <div className="absolute top-3 left-3 z-20">
          <span className="inline-block px-2.5 py-1 text-[10px] uppercase tracking-widest font-semibold text-brand-green bg-brand-cream-surface/95 border border-brand-cream-dark rounded-xs shadow-xs">
            {product.tag}
          </span>
        </div>

        {/* Customizable Indicator Badge */}
        {product.isCustomizable && (
          <div className="absolute bottom-3 right-3 z-20">
            <span className="inline-block px-2 py-0.5 text-[9px] uppercase tracking-wider font-medium text-brand-charcoal-muted bg-brand-cream/90 border border-brand-cream-dark/60 rounded-xs">
              Custom Fit
            </span>
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-brand-gold font-semibold">
              {product.category}
            </span>
            <span className="font-heading text-lg text-brand-green font-normal">
              {product.priceDisplay}
            </span>
          </div>

          <h3 className="font-heading text-xl text-brand-charcoal group-hover:text-brand-green transition-colors font-normal">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>

          <p className="text-xs text-brand-charcoal-muted leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        {/* Card Footer / Action */}
        <div className="pt-3 border-t border-brand-cream-dark/60 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-wider text-brand-charcoal-light">
            [Sample Estimate]
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="text-xs uppercase tracking-[0.14em] font-medium text-brand-green hover:text-brand-green-hover group-hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded-xs px-1"
          >
            <span>View design</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
