import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import { AnnouncementBar, Header, Footer } from "@/components/layout";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SHIVANI'S AABHA | Premium Handmade Jewelry",
    template: "%s | SHIVANI'S AABHA",
  },
  description:
    "Handcrafted artisanal luxury jewelry celebrating Indian heritage with modern editorial elegance. Discover bespoke necklaces, earrings, bangles, and bridal treasures.",
  keywords: [
    "handmade jewelry",
    "artisan jewelry India",
    "luxury jewelry",
    "heritage gold jewelry",
    "bridal jewelry",
    "Shivani's Aabha",
  ],
  authors: [{ name: "SHIVANI'S AABHA" }],
  creator: "SHIVANI'S AABHA",
  openGraph: {
    title: "SHIVANI'S AABHA | Premium Handmade Jewelry",
    description:
      "Handcrafted artisanal luxury jewelry celebrating Indian heritage with modern editorial elegance.",
    type: "website",
    locale: "en_IN",
    siteName: "SHIVANI'S AABHA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${lato.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-cream text-brand-charcoal font-body selection:bg-brand-gold/25 selection:text-brand-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-green focus:text-brand-cream focus:shadow-lg focus:rounded-sm"
        >
          Skip to main content
        </a>
        <AnnouncementBar />
        <Header />
        <main id="main-content" className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
