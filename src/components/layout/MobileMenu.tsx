"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { CloseIcon, SearchIcon, WishlistIcon } from "./Icons";
import { useShopping } from "@/lib/shopping";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const shopLinks = [
  { label: "Shop All Jewelry", href: "/shop" },
  { label: "Necklaces & Chokers", href: "/shop/necklaces" },
  { label: "Heritage Earrings", href: "/shop/earrings" },
  { label: "Bangles & Kadas", href: "/shop/bangles" },
  { label: "Bridal Collection", href: "/shop/bridal" },
];

const brandLinks = [
  { label: "About SHIVANI'S AABHA", href: "/about" },
  { label: "Artisan Heritage", href: "/craftsmanship" },
  { label: "Bespoke Jewelry", href: "/bespoke" },
  { label: "Customer Inquiries [Coming Soon]", href: "#" },
];

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { wishlist } = useShopping();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape key press and manage body overflow
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    // Focus the close button when opened
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-50 lg:hidden"
    >
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-brand-charcoal/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in drawer */}
      <div
        ref={drawerRef}
        className="fixed inset-y-0 left-0 w-full max-w-xs sm:max-w-sm bg-brand-cream-surface border-r border-brand-cream-dark p-6 z-10 flex flex-col justify-between overflow-y-auto shadow-luxury animate-in slide-in-from-left duration-300"
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-6 border-b border-brand-cream-dark">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.25em] text-brand-gold uppercase block">
                Atelier
              </span>
              <span className="font-heading text-xl text-brand-green tracking-[0.16em] uppercase">
                Shivani&apos;s Aabha
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="p-2 text-brand-charcoal hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-xs transition-colors"
              aria-label="Close navigation menu"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Search Trigger in Mobile Drawer */}
          <div className="mt-5">
            <Link
              href="/search"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2.5 bg-brand-cream/80 border border-brand-cream-dark text-brand-charcoal-muted hover:text-brand-green rounded-xs text-xs tracking-wider uppercase transition-colors"
            >
              <SearchIcon className="w-4 h-4 text-brand-gold" />
              <span>Search collections...</span>
            </Link>
          </div>

          {/* Primary Shop Navigation */}
          <nav aria-label="Mobile Shop Categories" className="mt-6 space-y-1">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-charcoal-light px-2 block mb-2">
              Collections
            </span>
            {shopLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="block px-2 py-2 font-heading text-lg sm:text-xl text-brand-charcoal hover:text-brand-green hover:translate-x-1 transition-all duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Editorial / Brand Navigation */}
          <div className="mt-6 pt-6 border-t border-brand-cream-dark">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-charcoal-light px-2 block mb-2">
              The Brand
            </span>
            <nav aria-label="Mobile Brand Links" className="space-y-1">
              {brandLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className="block px-2 py-1.5 text-xs uppercase tracking-[0.14em] text-brand-charcoal hover:text-brand-green transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Wishlist Link */}
          <div className="mt-6 pt-6 border-t border-brand-cream-dark">
            <Link
              href="/wishlist"
              onClick={onClose}
              className="flex items-center gap-2.5 px-2 py-2 text-xs uppercase tracking-[0.14em] text-brand-charcoal hover:text-brand-green transition-colors"
            >
              <WishlistIcon className="w-4 h-4 text-brand-gold" />
              <span>Wishlist ({wishlist.length} Saved)</span>
            </Link>
            <Link href="/account" onClick={onClose} className="block px-2 py-2 text-xs uppercase tracking-[0.14em] text-brand-charcoal">Account</Link>
          </div>
        </div>

        {/* Drawer Footer Information */}
        <div className="mt-8 pt-6 border-t border-brand-cream-dark text-center space-y-2">
          <p className="font-heading italic text-xs text-brand-charcoal-muted">
            Modern Editorial Luxury with Indian Artisan Warmth
          </p>
          <p className="text-[10px] tracking-widest uppercase text-brand-charcoal-light">
            Handmade in India &bull; Storefront in Development
          </p>
        </div>
      </div>
    </div>
  );
}
