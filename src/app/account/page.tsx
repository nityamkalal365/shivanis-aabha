"use client";
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

export default function AccountPage() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let active = true;
    client.auth.getSession().then(({ data }) => { if (active) { setUser(data.session?.user ?? null); setLoading(false); } });
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => { setUser(session?.user ?? null); setLoading(false); });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true); setMessage("");
    try {
      const result = mode === "signin" ? await supabase.auth.signInWithPassword({ email, password }) : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/account` } });
      if (result.error) setMessage(result.error.message);
      else if (mode === "signup" && !result.data.session) setMessage("If registration is available for this email, check your inbox for a confirmation link.");
      else setMessage("You are signed in.");
      setPassword("");
    } catch { setMessage("Unable to connect. Please try again."); }
    finally { setBusy(false); }
  }
  return <div className="container-luxury-narrow py-16"><p className="text-xs uppercase tracking-[0.2em] text-brand-gold">Your account</p><h1 className="font-heading text-5xl text-brand-green mt-3">Welcome to Aabha</h1><p className="mt-4 text-sm text-brand-charcoal-muted">Guest lists stay on this device and are separate from your account lists.</p>
    {!supabase ? <p className="mt-8 border border-brand-cream-dark p-5">Account sign-in is not configured yet. You can continue browsing as a guest.</p> : loading ? <p className="mt-8">Loading account…</p> : user ? <div className="mt-8 space-y-4"><p>Signed in as {user.email}</p><button className="btn btn-secondary" onClick={async () => { if (!supabase) return; const { error } = await supabase.auth.signOut(); setMessage(error ? error.message : "Signed out."); }}>Sign out</button></div> : <form onSubmit={submit} className="mt-8 max-w-md space-y-5"><label className="block text-sm">Email<input className="block w-full mt-2 border border-brand-cream-dark bg-brand-cream-surface p-3" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label><label className="block text-sm">Password<input className="block w-full mt-2 border border-brand-cream-dark bg-brand-cream-surface p-3" type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} minLength={6} required value={password} onChange={e => setPassword(e.target.value)} /></label><button className="btn btn-primary" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}</button><button type="button" className="block text-sm text-brand-green underline" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(""); }}>{mode === "signin" ? "Create an account" : "Already have an account? Sign in"}</button></form>}
    <p role="status" className="mt-5 text-sm text-brand-charcoal-muted">{message}</p>
  </div>;
}
