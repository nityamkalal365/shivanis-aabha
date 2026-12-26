"use client";
import { addToCart, retryShopping, toggleWishlist, useShopping } from "@/lib/shopping";

export function ShoppingActions({ id }: { id: string }) {
  const { wishlist, status, error } = useShopping();
  const saved = wishlist.includes(id);
  return <div><div className="flex flex-wrap gap-3"><button type="button" className="btn btn-primary" disabled={status !== "ready"} onClick={() => void addToCart(id)}>Add sample to bag</button><button type="button" className="btn btn-secondary" disabled={status !== "ready"} aria-pressed={saved} onClick={() => void toggleWishlist(id)}>{saved ? "Remove from wishlist" : "Save to wishlist"}</button></div><p role="status" className="mt-2 text-sm text-brand-charcoal-muted">{status === "loading" ? "Loading your lists…" : status === "saving" ? "Saving…" : error}</p>{status === "error" && <button type="button" onClick={retryShopping} className="text-sm text-brand-green underline">Retry</button>}</div>;
}
