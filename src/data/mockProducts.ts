export interface Product {
  id: string;
  slug: string;
  name: string;
  category: "Earrings" | "Necklaces" | "Bracelets";
  categorySlug: "earrings" | "necklaces" | "bracelets";
  priceDisplay: string;
  price: number;
  tag: string;
  isCustomizable: boolean;
  shortDescription: string;
}

/**
 * Temporary mock dataset for storefront development and layout preview.
 * Note: These are sample design placeholders and do not represent verified inventory or finalized pricing.
 */
export const MOCK_FEATURED_PRODUCTS: Product[] = [
  {
    id: "prod-01",
    slug: "aabha-statement-choker",
    name: "Aabha Statement Choker",
    category: "Necklaces",
    categorySlug: "necklaces",
    priceDisplay: "₹18,500",
    price: 18500,
    tag: "Made to Order",
    isCustomizable: true,
    shortDescription: "Balanced architectural choker with customizable collar circumference.",
  },
  {
    id: "prod-02",
    slug: "aura-filigree-drops",
    name: "Aura Filigree Drops",
    category: "Earrings",
    categorySlug: "earrings",
    priceDisplay: "₹8,200",
    price: 8200,
    tag: "Handmade",
    isCustomizable: true,
    shortDescription: "Lightweight drop earrings with delicate openwork articulation.",
  },
  {
    id: "prod-03",
    slug: "devi-sculpted-kada",
    name: "Devi Sculpted Kada",
    category: "Bracelets",
    categorySlug: "bracelets",
    priceDisplay: "₹14,000",
    price: 14000,
    tag: "Custom Sizing",
    isCustomizable: true,
    shortDescription: "Hand-shaped open cuff bracelet tailored to individual wrist dimensions.",
  },
  {
    id: "prod-04",
    slug: "suhana-tiered-chandbali",
    name: "Suhana Tiered Chandbali",
    category: "Earrings",
    categorySlug: "earrings",
    priceDisplay: "₹12,400",
    price: 12400,
    tag: "Made to Order",
    isCustomizable: true,
    shortDescription: "Tiered crescent earrings with refined movement and custom drop length.",
  },
];

export interface CategoryInfo {
  id: string;
  title: string;
  slug: "earrings" | "necklaces" | "bracelets";
  description: string;
  itemCountLabel: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "cat-earrings",
    title: "Earrings",
    slug: "earrings",
    description: "Drops, studs, and statement chandeliers balanced for effortless all-day grace.",
    itemCountLabel: "Customizable Styles",
  },
  {
    id: "cat-necklaces",
    title: "Necklaces",
    slug: "necklaces",
    description: "Chokers, collar pieces, and layered silhouettes tailored to your neckline.",
    itemCountLabel: "Made-to-Order Lengths",
  },
  {
    id: "cat-bracelets",
    title: "Bracelets",
    slug: "bracelets",
    description: "Sculpted kadas, cuffs, and delicate wrist adornments with bespoke fit options.",
    itemCountLabel: "Custom Wrist Sizing",
  },
];
