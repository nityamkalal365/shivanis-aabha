import Link from "next/link";

const shopLinks = [
  { label: "Necklaces & Chokers", href: "/shop/necklaces" },
  { label: "Heritage Earrings", href: "/shop/earrings" },
  { label: "Bangles & Kadas", href: "/shop/bangles" },
  { label: "Bridal Collection", href: "/shop/bridal" },
  { label: "Bespoke Jewelry", href: "/bespoke" },
];

const brandLinks = [
  { label: "About SHIVANI'S AABHA", href: "/about" },
  { label: "Artisan Heritage", href: "/craftsmanship" },
  { label: "Design Philosophy", href: "/philosophy" },
];

const customerSupportLinks = [
  { label: "Customer Inquiries [Coming Soon]", href: "#" },
  { label: "Jewelry Care [Placeholder]", href: "#" },
  { label: "Shipping Policy [To be published]", href: "#" },
  { label: "Returns & Exchanges [To be published]", href: "#" },
];

const legalLinks = [
  { label: "Privacy Policy [Placeholder]", href: "#" },
  { label: "Terms of Service [Placeholder]", href: "#" },
  { label: "Shipping Policy [Placeholder]", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-brand-charcoal text-brand-cream border-t border-brand-charcoal-muted/30">
      {/* Main Footer Links Grid */}
      <div className="py-14 sm:py-16">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
            {/* Brand Column (spans 2 cols on lg) */}
            <div className="lg:col-span-2 space-y-4">
              <span className="font-heading text-2xl sm:text-3xl tracking-[0.2em] uppercase text-brand-gold block font-light">
                Shivani&apos;s Aabha
              </span>
              <p className="font-heading italic text-sm text-brand-cream/80">
                Modern Editorial Luxury with Indian Artisan Warmth
              </p>
              <p className="text-xs text-brand-cream/70 leading-relaxed max-w-sm">
                A premium handmade jewelry brand in India, celebrating timeless
                artisan craftsmanship, bespoke design, and refined modern elegance.
              </p>
              <div className="pt-2 text-[11px] text-brand-gold/90 uppercase tracking-widest flex items-center gap-2">
                <span className="text-xs" aria-hidden="true">&#10022;</span>
                <span>Premium Handmade Jewelry &bull; India</span>
              </div>
            </div>

            {/* Shop Column */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-semibold">
                Shop Collections
              </h3>
              <ul className="space-y-2.5">
                {shopLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-brand-cream/70 hover:text-brand-cream hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brand Story Column */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-semibold">
                The Brand
              </h3>
              <ul className="space-y-2.5">
                {brandLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-brand-cream/70 hover:text-brand-cream hover:underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Support Column (Clearly Marked Development Placeholders) */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-semibold">
                Customer Support
              </h3>
              <ul className="space-y-2.5">
                {customerSupportLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs text-brand-cream/70 hover:text-brand-cream transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-2 text-[11px] text-brand-cream/50 leading-normal border-t border-brand-charcoal-muted/30 max-w-xs">
                <p>
                  Official contact details, customer care channels, and policies
                  will be published upon storefront launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Copyright Bar */}
      <div className="border-t border-brand-charcoal-muted/30 py-8 text-xs text-brand-cream/60">
        <div className="container-luxury flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="tracking-wider text-center md:text-left">
            &copy; {new Date().getFullYear()} SHIVANI&apos;S AABHA. All rights reserved.
          </p>

          <nav aria-label="Legal & Policies">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {legalLinks.map((policy) => (
                <li key={policy.label}>
                  <Link
                    href={policy.href}
                    className="hover:text-brand-cream transition-colors"
                  >
                    {policy.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-[11px] tracking-widest uppercase text-brand-gold/80 text-center md:text-right">
            Handmade in India &bull; Storefront in Development
          </p>
        </div>
      </div>
    </footer>
  );
}
