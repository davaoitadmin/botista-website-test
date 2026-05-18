import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://botista.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Botista — The AI Coffee Machine",
    template: "%s | Botista",
  },
  description:
    "Botista is the world's most intelligent AI coffee machine. Crafting your perfect cup with precision, personality, and a touch of genius. Experience coffee reimagined.",
  keywords: [
    "AI coffee machine",
    "Botista",
    "intelligent coffee maker",
    "smart coffee",
    "premium coffee machine",
    "automated barista",
    "AI barista",
    "luxury coffee",
    "coffee robot",
    "coffee technology",
  ],
  authors: [{ name: "Botista", url: siteUrl }],
  creator: "Botista",
  publisher: "Botista",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Botista",
    title: "Botista — The AI Coffee Machine",
    description:
      "Botista is the world's most intelligent AI coffee machine. Crafting your perfect cup with precision, personality, and a touch of genius.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Botista — The AI Coffee Machine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@botistacoffee",
    creator: "@botistacoffee",
    title: "Botista — The AI Coffee Machine",
    description:
      "The world's most intelligent AI coffee machine. Crafting your perfect cup with precision and genius.",
    images: [`${siteUrl}/og-image.png`],
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} ${cormorant.variable} h-full scroll-smooth`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#0A0A0A" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${siteUrl}/#organization`,
                  name: "Botista",
                  url: siteUrl,
                  logo: {
                    "@type": "ImageObject",
                    url: `${siteUrl}/logo.png`,
                  },
                  description:
                    "Botista creates the world's most intelligent AI coffee machines, crafting the perfect cup with precision and personality.",
                  sameAs: [
                    "https://twitter.com/botistacoffee",
                    "https://instagram.com/botistacoffee",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": `${siteUrl}/#website`,
                  url: siteUrl,
                  name: "Botista",
                  publisher: { "@id": `${siteUrl}/#organization` },
                },
                {
                  "@type": "Product",
                  name: "Botista AI Coffee Machine",
                  brand: { "@id": `${siteUrl}/#organization` },
                  description:
                    "The world's most intelligent AI coffee machine, capable of learning your preferences and crafting your perfect cup every single time.",
                  category: "Coffee Machine",
                  offers: {
                    "@type": "Offer",
                    availability: "https://schema.org/PreOrder",
                    priceCurrency: "USD",
                    seller: { "@id": `${siteUrl}/#organization` },
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
