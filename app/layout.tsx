import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { CartProvider } from "@/components/providers/CartProvider";
import { FavouritesProvider } from "@/components/providers/FavouritesProvider";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sareegamaa.in"),
  title: {
    default: "Sareegamaa | Sounds of Sarees",
    template: "%s | Sareegamaa",
  },
  description:
    "Discover Sareegamaa, a celebration of Indian textiles, traditional elegance and the timeless joy of wearing a saree.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  icons: {
    icon: [{ url: "/images/brand/logo.webp", type: "image/webp" }],
    apple: [{ url: "/images/brand/logo.webp", type: "image/webp" }],
  },
  openGraph: {
    title: "Sareegamaa | Sounds of Sarees",
    description:
      "Discover Sareegamaa, a celebration of Indian textiles, traditional elegance and the timeless joy of wearing a saree.",
    url: "https://www.sareegamaa.in",
    siteName: "Sareegamaa",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/hero/hero-saree.webp",
        width: 1200,
        height: 1400,
        alt: "Sareegamaa — Sounds of Sarees editorial drape",
      },
    ],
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
      className={`${cormorantGaramond.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-text)] antialiased">
        <FavouritesProvider>
          <CartProvider>{children}</CartProvider>
        </FavouritesProvider>
      </body>
    </html>
  );
}
