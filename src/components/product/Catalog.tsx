"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, MOCK_FEATURED_PRODUCTS } from "@/data/mockProducts";
import { ProductCard } from "./ProductCard";

export function Catalog({ category }: { category?: string }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [price, setPrice] = useState("all");
  const [tag, setTag] = useState("all");
  const [customizable, setCustomizable] = useState(false);
  const tags = [...new Set(MOCK_FEATURED_PRODUCTS.map((product) => product.tag))];
  const reset = () => { setQuery(""); setSort("featured"); setPrice("all"); setTag("all"); setCustomizable(false); };
  const products = MOCK_FEATURED_PRODUCTS.filter((product) =>
    (!category || product.categorySlug === category) && `${product.name} ${product.category} ${product.shortDescription}`.toLowerCase().includes(query.toLowerCase().trim()) && (tag === "all" || product.tag === tag) && (!customizable || product.isCustomizable) && (price === "all" || (price === "under" ? product.price < 10000 : price === "middle" ? product.price >= 10000 && product.price <= 15000 : product.price > 15000))
  ).sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : 0);
  return <div className="container-luxury pb-20">
    <nav aria-label="Product categories" className="flex flex-wrap gap-3 border-b border-brand-cream-dark py-6">
      {[{ title: "All jewelry", slug: "" }, ...CATEGORIES].map((item) => <Link key={item.slug} href={item.slug ? `/shop/${item.slug}` : "/shop"} aria-current={(category || "") === item.slug ? "page" : undefined} className={`px-4 py-2 text-xs uppercase tracking-wider border ${((category || "") === item.slug) ? "bg-brand-green text-brand-cream border-brand-green" : "border-brand-cream-dark hover:border-brand-green"}`}>{item.title}</Link>)}
    </nav>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-8">
      <label className="text-xs uppercase tracking-wider text-brand-charcoal-muted">Search preview catalog<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search jewelry" className="block mt-2 w-full sm:w-72 border border-brand-cream-dark bg-brand-cream-surface p-3 text-sm normal-case tracking-normal" /></label>
      <label className="text-xs uppercase tracking-wider text-brand-charcoal-muted">Sort by<select value={sort} onChange={(event) => setSort(event.target.value)} className="block mt-2 w-full border border-brand-cream-dark bg-brand-cream-surface p-3 text-sm normal-case tracking-normal"><option value="featured">Featured</option><option value="name">Name</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label>
      <label className="text-xs uppercase tracking-wider text-brand-charcoal-muted">Sample price<select value={price} onChange={(event) => setPrice(event.target.value)} className="block mt-2 w-full border border-brand-cream-dark bg-brand-cream-surface p-3 text-sm normal-case tracking-normal"><option value="all">Any price</option><option value="under">Under ₹10,000</option><option value="middle">₹10,000–₹15,000</option><option value="over">Over ₹15,000</option></select></label>
      <label className="text-xs uppercase tracking-wider text-brand-charcoal-muted">Design label<select value={tag} onChange={(event) => setTag(event.target.value)} className="block mt-2 w-full border border-brand-cream-dark bg-brand-cream-surface p-3 text-sm normal-case tracking-normal"><option value="all">All labels</option>{tags.map(value => <option key={value} value={value}>{value}</option>)}</select></label>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={customizable} onChange={(event) => setCustomizable(event.target.checked)} className="accent-brand-green" /> Customizable designs</label>
      <button type="button" onClick={reset} className="text-sm text-brand-green underline underline-offset-4 justify-self-start">Clear filters</button>
    </div>
    <p aria-live="polite" className="text-xs text-brand-charcoal-muted mb-6">{products.length} sample {products.length === 1 ? "design" : "designs"} · Prices and products are for preview only.</p>
    {products.length ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="py-12 text-brand-charcoal-muted"><p>No sample designs match these filters.</p><button onClick={reset} className="mt-3 text-brand-green underline">Clear filters</button></div>}
  </div>;
}
