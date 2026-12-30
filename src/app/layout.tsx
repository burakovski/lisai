import type { Metadata } from "next";
import { Cormorant_Garamond, Inter_Tight } from "next/font/google";
import { CookieConsent } from "@/components/cookie-consent";
import { Footer } from "@/components/footer";
import { SiteClosing } from "@/components/site-closing";
import { Header } from "@/components/header";
import { Messengers } from "@/components/messengers";
import { PageTransition } from "@/components/page-transition";
import { site } from "@/data/site";
import { CartProvider } from "@/lib/cart";
import "./globals.css";

/** Human Interest uses Overused Grotesk — no Cyrillic; Inter Tight is the closest OFL match. */
const sans = Inter_Tight({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const display = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
});

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/logo/fav.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${sans.variable} ${display.variable} ${serif.variable} h-full`}
    >
      <body className="relative flex min-h-full flex-col antialiased">
        <CartProvider>
          <Header />
          <PageTransition>
            <main className="flex-1">{children}</main>
          </PageTransition>
          <SiteClosing />
          <Footer />
          <Messengers />
          <CookieConsent />
        </CartProvider>
      </body>
    </html>
  );
}
