import { Catalog } from "@/components/product/Catalog";

export default function ShopPage() {
  return <><section className="bg-brand-green text-brand-cream py-16 sm:py-24"><div className="container-luxury"><p className="text-brand-gold uppercase tracking-[0.25em] text-xs">The jewelry edit</p><h1 className="font-heading text-5xl sm:text-7xl mt-4">Find your kind of radiance.</h1><p className="mt-5 max-w-xl text-brand-cream/80 leading-relaxed">Explore a preview of our jewelry categories, inspired by personal expression and thoughtful craftsmanship.</p></div></section><Catalog /></>;
}
