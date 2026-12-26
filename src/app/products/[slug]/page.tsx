import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MOCK_FEATURED_PRODUCTS } from "@/data/mockProducts";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ProductCard } from "@/components/product/ProductCard";
import { ShoppingActions } from "@/components/product/ShoppingActions";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return MOCK_FEATURED_PRODUCTS.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = MOCK_FEATURED_PRODUCTS.find((item) => item.slug === slug);
  return product ? { title: `${product.name} | Sample design`, description: `Preview of ${product.name}. Product details and price are sample data.` } : {};
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = MOCK_FEATURED_PRODUCTS.find((item) => item.slug === slug);
  if (!product) notFound();
  const related = MOCK_FEATURED_PRODUCTS.filter((item) => item.id !== product.id && item.categorySlug === product.categorySlug);
  return <div className="container-luxury py-10 sm:py-16">
    <nav aria-label="Breadcrumb" className="text-xs text-brand-charcoal-muted mb-8"><Link href="/shop" className="hover:underline">Shop</Link><span aria-hidden="true"> / </span><Link href={`/shop/${product.categorySlug}`} className="hover:underline">{product.category}</Link><span aria-hidden="true"> / </span><span aria-current="page">{product.name}</span></nav>
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
      <PlaceholderImage category={product.category} label={product.name} alt={`Sample image placeholder for ${product.name}`} />
      <div className="lg:sticky lg:top-28 space-y-6">
        <p className="text-xs uppercase tracking-[0.22em] text-brand-gold">{product.category} · {product.tag}</p>
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-brand-green">{product.name}</h1>
        <p className="font-heading text-3xl text-brand-green">{product.priceDisplay} <span className="font-body text-xs text-brand-charcoal-muted">sample estimate</span></p>
        <p className="text-brand-charcoal-muted leading-relaxed">{product.shortDescription}</p>
        <div className="border border-brand-cream-dark bg-brand-cream-surface p-5 text-sm leading-relaxed text-brand-charcoal-muted"><strong className="text-brand-green">Preview design.</strong> This product, image and price are examples; availability, materials and final pricing have not been confirmed.</div>
        <p className="text-sm leading-relaxed text-brand-charcoal-muted">{product.isCustomizable ? "This sample illustrates a customizable design. Details will be confirmed with the brand." : "Product details will be confirmed with the brand."}</p>
        <ShoppingActions id={product.id} />
        <Link href={`/shop/${product.categorySlug}`} className="text-sm text-brand-green underline underline-offset-4 block">Explore {product.category}</Link>
        <p className="text-xs text-brand-charcoal-muted">Online ordering and customization inquiries are coming soon.</p>
      </div>
    </div>
    {related.length > 0 && <section className="mt-20"><h2 className="font-heading text-3xl text-brand-green mb-7">More to explore</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{related.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}
  </div>;
}
