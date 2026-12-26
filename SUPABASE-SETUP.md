# Supabase setup

Create a Supabase project, then add its project URL and publishable key to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Use only the publishable (or legacy anon) key, never a secret or service-role key. Restart the development server after changing environment variables. Enable email/password authentication and configure the site URL and allowed redirect URLs in Supabase Auth, including `http://localhost:3001/account` for the current local preview and the eventual production URL. Confirm email delivery settings before launch.

Authentication uses a browser-only Supabase client. Guest lists stay on the device; signed-in lists use the `shopping_items` table and remain separate from guest lists. The catalog and prices are samples. Checkout is a preview, with no payment or order record. Verify account isolation and the complete live ordering workflow before launch.

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` to the recipient's country code and number as digits only. The current number is temporary; replace it with the owner's business number before launch. Restart the development server after changing it. Customers see the complete sample message and choose whether to send it in WhatsApp.
