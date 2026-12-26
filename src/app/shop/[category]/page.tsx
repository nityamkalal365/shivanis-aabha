import { notFound } from "next/navigation";
import { Catalog } from "@/components/product/Catalog";
import { CATEGORIES } from "@/data/mockProducts";

export function generateStaticParams() { return CATEGORIES.map(({ slug }) => ({ category: slug })); }
export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const info = CATEGORIES.find((item) => item.slug === category);
  if (!info) notFound();
  return <><section className="bg-brand-green text-brand-cream py-16 sm:py-24"><div className="container-luxury"><p className="text-brand-gold uppercase tracking-[0.25em] text-xs">Explore the collection</p><h1 className="font-heading text-5xl sm:text-7xl mt-4">{info.title}</h1><p className="mt-5 max-w-xl text-brand-cream/80 leading-relaxed">{info.description}</p></div></section><Catalog category={category} /></>;
}
