"use client";

import Link from "next/link";
import { useState } from "react";
import { useShopping } from "@/lib/shopping";
import { MOCK_FEATURED_PRODUCTS } from "@/data/mockProducts";

const field = "mt-2 block w-full border border-brand-cream-dark bg-brand-cream-surface p-3 text-brand-charcoal";

export default function CheckoutPage() {
  const { cart, status, error, account } = useShopping();
  const [message, setMessage] = useState("");
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const whatsappUrl = number && /^\d{8,15}$/.test(number) && message ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
  const products = MOCK_FEATURED_PRODUCTS.filter((p) => cart[p.id]);
  const subtotal = products.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  return <div className="container-luxury py-12 sm:py-16">
    <p className="text-xs uppercase tracking-[0.2em] text-brand-gold">Storefront preview</p>
    <h1 className="font-heading text-5xl text-brand-green mt-3">Checkout preview</h1>
    <div className="mt-6 border border-brand-gold/40 bg-brand-cream-surface p-5 text-sm leading-relaxed"><strong>Preview only.</strong> Products and prices are examples. No order will be created and no payment will be collected. Delivery information is not saved by this site; if you choose to open WhatsApp, it will be included in the message for you to review before sending.</div>
    {status === "loading" || status === "saving" ? <p className="mt-8" role="status">Loading your bag…</p> : status === "error" ? <p className="mt-8" role="alert">{error}</p> : products.length === 0 ? <div className="mt-8"><p>Your {account ? "account " : ""}bag is empty.</p><Link href="/shop" className="btn btn-primary mt-6">Explore the shop</Link></div> : <div className="grid lg:grid-cols-2 gap-12 mt-10">
      <form onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const value = (key: string) => String(data.get(key) || "").trim(); const items = products.map((p) => `- ${p.name} × ${cart[p.id]} (${p.priceDisplay} each, sample estimate)`).join("\n"); setMessage(`SAMPLE INQUIRY — not an order\n\n${items}\nSample subtotal: ${new Intl.NumberFormat("en-IN", {style:"currency", currency:"INR", maximumFractionDigits:0}).format(subtotal)}\nShipping and final prices to be confirmed.\n\nName: ${value("name")}\nPhone: ${value("phone")}\n${value("email") ? `Email: ${value("email")}\n` : ""}Address: ${value("address")}\nCity: ${value("city")}\nState: ${value("state")}\nPIN: ${value("pin")}\nCountry: India`); }} className="space-y-5"><div><h2 className="font-heading text-3xl text-brand-green">Delivery details</h2><p className="text-sm text-brand-charcoal-muted mt-2">India only · guest checkout available</p></div>
        <label className="block text-sm">Full name<input className={field} name="name" autoComplete="name" required maxLength={120} onChange={() => setMessage("")} /></label>
        <label className="block text-sm">Phone number<input className={field} name="phone" type="tel" autoComplete="tel-national" inputMode="numeric" pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" required onChange={() => setMessage("")} /></label>
        <label className="block text-sm">Email <span className="text-brand-charcoal-muted">(optional)</span><input className={field} name="email" type="email" autoComplete="email" onChange={() => setMessage("")} /></label>
        <label className="block text-sm">Address<input className={field} name="address" autoComplete="address-line1" required maxLength={200} onChange={() => setMessage("")} /></label>
        <div className="grid sm:grid-cols-2 gap-5"><label className="block text-sm">City<input className={field} name="city" autoComplete="address-level2" required maxLength={100} onChange={() => setMessage("")} /></label><label className="block text-sm">State or union territory<input className={field} name="state" autoComplete="address-level1" required maxLength={100} onChange={() => setMessage("")} /></label></div>
        <label className="block text-sm">PIN code<input className={field} name="pin" autoComplete="postal-code" inputMode="numeric" pattern="[1-9][0-9]{5}" title="Enter a 6-digit Indian PIN code" required onChange={() => setMessage("")} /></label>
        <p className="text-sm text-brand-charcoal-muted">Country: India</p><button type="submit" className="btn btn-secondary">Prepare sample message</button>
        {message && <div className="border border-brand-cream-dark p-4 text-sm space-y-4"><p>Review your sample inquiry below. Opening WhatsApp shares these details with WhatsApp and the recipient; you choose whether to send it there.</p><pre className="whitespace-pre-wrap break-words font-body">{message}</pre>{whatsappUrl ? <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open WhatsApp</a> : <p>WhatsApp is not configured yet.</p>}</div>}
      </form>
      <aside className="bg-brand-cream-surface border border-brand-cream-dark p-6 sm:p-8 h-fit"><h2 className="font-heading text-3xl text-brand-green">Order preview</h2><ul className="mt-6 divide-y divide-brand-cream-dark">{products.map((p) => <li key={p.id} className="py-4 flex justify-between gap-4 text-sm"><span>{p.name} × {cart[p.id]}</span><span>{new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(p.price * cart[p.id])}</span></li>)}</ul><div className="border-t border-brand-cream-dark pt-5"><p className="flex justify-between font-medium"><span>Sample subtotal</span><span>{new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(subtotal)}</span></p><p className="mt-3 text-sm text-brand-charcoal-muted">Shipping and final pricing are not yet available.</p><p className="mt-5 text-sm text-brand-charcoal-muted">Payment is not available in this preview.</p></div><Link href="/cart" className="inline-block mt-6 text-sm text-brand-green underline underline-offset-4">Return to bag</Link></aside>
    </div>}
  </div>;
}
