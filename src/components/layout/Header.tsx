"use client";

import { useState } from "react";
import Link from "next/link";
import { SearchIcon, WishlistIcon, CartIcon, MenuIcon } from "./Icons";
import { MobileMenu } from "./MobileMenu";
import { useShopping } from "@/lib/shopping";

const navigationLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { wishlist, cart } = useShopping();
  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <>
      <header className="sticky top-0 z-40 bg-brand-cream/98 backdrop-blur-md border-b border-brand-cream-dark transition-all duration-300">
        <div className="container-luxury">
          <div className="flex items-center justify-between h-16 sm:h-20 lg:h-22">
            {/* Mobile: Accessible Hamburger Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 -ml-2 text-brand-charcoal hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-xs transition-colors"
                aria-expanded={isMobileMenuOpen}
                aria-label="Open navigation menu"
              >
                <MenuIcon className="w-6 h-6" />
              </button>
            </div>

            {/* Desktop: Primary Navigation Links */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-7 xl:gap-9"
            >
              {navigationLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative py-1 text-xs uppercase tracking-[0.16em] font-medium text-brand-charcoal hover:text-brand-green transition-colors duration-200 group"
                >
                  <span>{item.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-brand-gold group-hover:w-full transition-all duration-300" />
                </Link>
              ))}
              <Link href="/account" className="py-1 text-xs uppercase tracking-[0.16em] font-medium text-brand-charcoal hover:text-brand-green">Account</Link>
            </nav>

            {/* Brand Wordmark (Centered on Desktop and Mobile) */}
            <div className="text-center">
              <Link
                href="/"
                className="inline-flex flex-col items-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-xs px-2 py-1"
              >
                <span className="font-heading text-xl sm:text-2xl lg:text-3xl tracking-[0.18em] sm:tracking-[0.22em] text-brand-green uppercase font-light group-hover:text-brand-green-hover transition-colors">
                  Shivani&apos;s Aabha
                </span>
                <span className="hidden xl:block text-[9px] uppercase tracking-[0.3em] text-brand-gold font-medium mt-0.5">
                  Premium Handmade Jewelry &bull; India
                </span>
              </Link>
            </div>

            {/* Header Actions: Search, Wishlist, Cart */}
            <div className="flex items-center justify-end gap-1 sm:gap-2">
              {/* Search Trigger */}
              <Link
                href="/search"
                className="p-2 text-brand-charcoal hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-xs transition-colors"
                aria-label="Search collections"
              >
                <SearchIcon className="w-5 h-5" />
              </Link>

              {/* Wishlist Link (Hidden on very small screens to avoid overcrowding) */}
              <Link
                href="/wishlist"
                className="hidden sm:inline-flex relative p-2 text-brand-charcoal hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-xs transition-colors"
                aria-label={`Wishlist (${wishlist.length} items)`}
              >
                <WishlistIcon className="w-5 h-5" />
                <span className="sr-only">Wishlist contains {wishlist.length} items</span>
              </Link>

              {/* Cart / Bag Link */}
              <Link
                href="/cart"
                className="relative p-2 text-brand-charcoal hover:text-brand-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-xs transition-colors"
                aria-label={`Shopping bag (${cartCount} items)`}
              >
                <CartIcon className="w-5 h-5" />
                <span
                  className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-brand-green text-brand-cream text-[10px] font-semibold flex items-center justify-center leading-none"
                  aria-hidden="true"
                >
                  {cartCount}
                </span>
                <span className="sr-only">Shopping bag contains {cartCount} items</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
