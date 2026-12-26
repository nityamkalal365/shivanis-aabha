"use client";

import { useSyncExternalStore } from "react";
import { MOCK_FEATURED_PRODUCTS } from "@/data/mockProducts";
import { supabase } from "@/lib/supabase";

type State = { wishlist: string[]; cart: Record<string, number>; status: "loading" | "ready" | "saving" | "error"; account: boolean; error: string };
const key = "aabha-shopping-v1";
const empty: State = { wishlist: [], cart: {}, status: "loading", account: false, error: "" };
const valid = new Set(MOCK_FEATURED_PRODUCTS.map((p) => p.id));
let current = empty;
let initialized = false;
let userId: string | null = null;
let generation = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
const setState = (state: State) => { current = state; emit(); };

function readGuest(): State {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    return { ...empty, status: "ready", wishlist: Array.isArray(raw?.wishlist) ? [...new Set<string>(raw.wishlist.filter((id: unknown): id is string => typeof id === "string" && valid.has(id)))] : [], cart: Object.fromEntries(Object.entries(raw?.cart && typeof raw.cart === "object" ? raw.cart : {}).filter((entry): entry is [string, number] => valid.has(entry[0]) && typeof entry[1] === "number" && Number.isInteger(entry[1]) && entry[1] > 0 && entry[1] <= 99)) };
  } catch { return { ...empty, status: "ready" }; }
}

async function load(id: string | null) {
  const request = ++generation;
  userId = id;
  if (!id || !supabase) { setState(readGuest()); return; }
  setState({ ...empty, account: true });
  try {
    const { data, error } = await supabase.from("shopping_items").select("list_type,product_id,quantity").eq("user_id", id);
    if (request !== generation) return;
    if (error) throw error;
    const cart: Record<string, number> = {};
    const wishlist: string[] = [];
    for (const item of data ?? []) {
      if (!valid.has(item.product_id)) continue;
      if (item.list_type === "cart" && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99) cart[item.product_id] = item.quantity;
      if (item.list_type === "wishlist") wishlist.push(item.product_id);
    }
    setState({ cart, wishlist, account: true, status: "ready", error: "" });
  } catch {
    if (request === generation) setState({ ...empty, account: true, status: "error", error: "Unable to load your account lists. Please try again." });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!initialized) {
    initialized = true;
    if (supabase) {
      supabase.auth.onAuthStateChange((event, session) => {
        if (event === "INITIAL_SESSION" || event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") {
          const id = session?.user.id ?? null;
          if (event !== "INITIAL_SESSION" && id === userId && current.status !== "loading") return;
          setTimeout(() => { void load(id); }, 0);
        }
      });
    } else void load(null);
    window.addEventListener("storage", (event) => { if (!userId && (event.key === key || event.key === null)) setState(readGuest()); });
  }
  return () => { listeners.delete(listener); };
}

export function useShopping() { return useSyncExternalStore(subscribe, () => current, () => empty); }
export function retryShopping() { void load(userId); }

async function change(list: "cart" | "wishlist", id: string, quantity: number) {
  if (!valid.has(id) || current.status !== "ready") return false;
  const snapshot = current;
  const next: State = { ...snapshot, cart: { ...snapshot.cart }, wishlist: [...snapshot.wishlist], error: "" };
  if (list === "cart") { if (quantity <= 0) delete next.cart[id]; else next.cart[id] = Math.min(99, Math.floor(quantity)); }
  else next.wishlist = quantity ? [...new Set([...next.wishlist, id])] : next.wishlist.filter((item) => item !== id);
  if (!userId || !supabase) {
    try { localStorage.setItem(key, JSON.stringify({ cart: next.cart, wishlist: next.wishlist })); setState(next); return true; }
    catch { setState({ ...snapshot, error: "Could not save your list on this device." }); return false; }
  }
  const idAtStart = userId;
  const request = generation;
  setState({ ...snapshot, status: "saving", error: "" });
  try {
    const query = supabase.from("shopping_items");
    const result = quantity <= 0 ? await query.delete().eq("user_id", idAtStart).eq("list_type", list).eq("product_id", id) : await query.upsert({ user_id: idAtStart, list_type: list, product_id: id, quantity: list === "wishlist" ? 1 : Math.min(99, Math.floor(quantity)) });
    if (request !== generation) return false;
    if (result.error) throw result.error;
    setState(next);
    return true;
  } catch {
    if (request === generation) setState({ ...snapshot, error: "Could not save your change. Please try again." });
    return false;
  }
}
export function toggleWishlist(id: string) { return change("wishlist", id, current.wishlist.includes(id) ? 0 : 1); }
export function setQuantity(id: string, quantity: number) { return change("cart", id, quantity); }
export function addToCart(id: string) { return setQuantity(id, (current.cart[id] || 0) + 1); }
export async function moveToCart(id: string) { if (await addToCart(id)) await change("wishlist", id, 0); }
